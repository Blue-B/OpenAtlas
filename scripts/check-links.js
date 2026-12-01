#!/usr/bin/env node
/* Checks every item `url` and `links[].url` in data/*.js over HTTP(S).
 * Usage: node scripts/check-links.js [categoryId ...]   (no args = all)
 *
 * Run (Node >= 22.21; the sandbox routes HTTPS through an egress proxy):
 *   NODE_USE_ENV_PROXY=1 node scripts/check-links.js
 *   NODE_USE_ENV_PROXY=1 NODE_EXTRA_CA_CERTS=/root/.ccr/ca-bundle.crt node scripts/check-links.js
 *   - NODE_USE_ENV_PROXY=1 makes fetch honor HTTPS_PROXY (Node's fetch ignores it otherwise).
 *   - NODE_EXTRA_CA_CERTS is only needed when a TLS-intercepting proxy re-signs traffic.
 *
 * Results: 2xx/3xx ok. 401/403/429 are reported as "blocked (likely bot protection)"
 * and are not failures. 404/410/5xx/other HTTP errors, DNS errors, TLS errors and
 * timeouts are failures and make the exit code 1.
 * HEAD is tried first; GET is used when HEAD returns 400/403/405/501 or fails.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.join(__dirname, '..');
const ctx = { console };
ctx.globalThis = ctx;
vm.createContext(ctx);
const load = (f) => vm.runInContext(fs.readFileSync(path.join(root, 'data', f), 'utf8'), ctx, { filename: f });
load('_core.js');
load('categories.js');
const atlas = ctx.OpenAtlas;

const TIMEOUT_MS = 15000;
const CONCURRENCY = 8;
const UA = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36';
const HEAD_FALLBACK = new Set([400, 403, 405, 501]);
const BLOCKED = new Set([401, 403, 429]);

const only = process.argv.slice(2);
const unknown = only.filter((id) => !atlas.categories.some((c) => c.id === id));
if (unknown.length) { console.error(`unknown category: ${unknown.join(', ')}`); process.exit(2); }
const cats = atlas.categories.filter((c) => !only.length || only.includes(c.id));
cats.forEach((c) => load(`${c.id}.js`));

// url -> Set of "category/itemId" that reference it
const refs = new Map();
for (const c of cats) {
  (atlas.items[c.id] || []).forEach((it, i) => {
    const where = `${c.id}/${it.id || `#${i}`}`;
    const urls = [it.url, ...(Array.isArray(it.links) ? it.links.map((l) => l && l.url) : [])];
    for (const u of urls) {
      if (typeof u !== 'string' || !u) continue;
      if (!refs.has(u)) refs.set(u, new Set());
      refs.get(u).add(where);
    }
  });
}

async function request(method, url) {
  const res = await fetch(url, {
    method,
    redirect: 'follow',
    headers: {
      'User-Agent': UA,
      Accept: 'text/html,application/xhtml+xml,*/*;q=0.8',
      'Accept-Language': 'en-US,en;q=0.9',
    },
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (method === 'GET') await res.body?.cancel().catch(() => {});
  return res.status;
}

// Network-level error -> short code (DNS, TLS, reset, timeout ...)
function errCode(e) {
  if (e && (e.name === 'TimeoutError' || e.name === 'AbortError')) return 'TIMEOUT';
  const c = (e && e.cause) || e || {};
  return c.code || (c.name && c.name !== 'Error' ? c.name : null) || c.message || e?.message || 'ERROR';
}

async function check(url) {
  try {
    const status = await request('HEAD', url);
    if (!HEAD_FALLBACK.has(status)) return status;
  } catch { /* fall back to GET */ }
  try {
    return await request('GET', url);
  } catch (e) {
    return errCode(e);
  }
}

const classify = (st) => {
  if (typeof st !== 'number') return 'failed';
  if (st < 400) return 'ok';
  return BLOCKED.has(st) ? 'blocked' : 'failed';
};

async function main() {
  const urls = [...refs.keys()];
  const results = new Map();
  let next = 0;
  const worker = async () => {
    while (next < urls.length) {
      const url = urls[next++];
      results.set(url, await check(url));
    }
  };
  await Promise.all(Array.from({ length: Math.min(CONCURRENCY, urls.length) }, worker));

  const failed = [];
  const blocked = [];
  let ok = 0;
  for (const url of urls) {
    const st = results.get(url);
    const kind = classify(st);
    if (kind === 'ok') { ok++; continue; }
    const line = (where) => `${String(st).padEnd(7)}  ${where}  ${url}`;
    for (const where of refs.get(url)) (kind === 'blocked' ? blocked : failed).push(line(where));
  }

  if (failed.length) {
    console.log('FAILED:');
    failed.forEach((l) => console.log(`  ${l}`));
  }
  if (blocked.length) {
    console.log('\nBLOCKED (likely bot protection, not counted as failures):');
    blocked.forEach((l) => console.log(`  ${l}`));
  }
  const failedUrls = urls.filter((u) => classify(results.get(u)) === 'failed').length;
  const blockedUrls = urls.filter((u) => classify(results.get(u)) === 'blocked').length;
  console.log(`\nchecked ${urls.length}, ok ${ok}, failed ${failedUrls}` + (blockedUrls ? `, blocked ${blockedUrls}` : ''));
  process.exitCode = failedUrls > 0 ? 1 : 0;
}

main();
