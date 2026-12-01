#!/usr/bin/env node
/* Validates data/*.js against the schema in CONTRIBUTING.md.
 * Usage: node scripts/validate.js [categoryId ...]   (no args = all) */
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
const only = process.argv.slice(2);
const cats = atlas.categories.filter((c) => !only.length || only.includes(c.id));
cats.forEach((c) => load(`${c.id}.js`));

const PRICING = ['free', 'freemium', 'open-source', 'credit', 'trial'];
const PLATFORMS = ['Web', 'Windows', 'macOS', 'Linux', 'iOS', 'Android', 'Docker', 'CLI'];
let errors = 0, warnings = 0;
const err = (id, m) => { errors++; console.log(`  ✗ ${id}: ${m}`); };
const warn = (id, m) => { warnings++; console.log(`  ! ${id}: ${m}`); };
const isStrArr = (a) => Array.isArray(a) && a.every((s) => typeof s === 'string' && s.trim());

for (const c of cats) {
  const items = atlas.items[c.id] || [];
  const groups = new Set(c.groups.map((g) => g.id));
  const ids = new Set();
  console.log(`\n${c.id} — ${items.length} items`);
  items.forEach((it, i) => {
    const id = it.id || `#${i}`;
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(it.id || '')) err(id, 'id must be kebab-case');
    if (ids.has(it.id)) err(id, 'duplicate id'); ids.add(it.id);
    if (!it.name) err(id, 'name missing');
    if (!/^https:\/\/\S+$/.test(it.url || '')) err(id, 'url must be https');
    if (!groups.has(it.group)) err(id, `group "${it.group}" not in ${[...groups]}`);
    if (!it.summary) err(id, 'summary missing'); else if ([...it.summary].length > 60) warn(id, `summary ${[...it.summary].length} chars (>60)`);
    if (!it.description || it.description.length < 30) err(id, 'description missing/too short');
    if (!PRICING.includes(it.pricing)) err(id, `pricing "${it.pricing}" invalid`);
    if (!isStrArr(it.tags) || it.tags.length < 2 || it.tags.length > 6) err(id, 'tags must be 2–6 strings');
    if (!Array.isArray(it.specs) || it.specs.length < 3 || it.specs.length > 6 || !it.specs.every((s) => s && s.label && s.value)) err(id, 'specs must be 3–6 {label,value}');
    if (typeof it.openSource !== 'boolean') err(id, 'openSource must be boolean');
    if (!isStrArr(it.pros) || it.pros.length < 1 || it.pros.length > 3) err(id, 'pros must be 1–3 strings');
    if (!isStrArr(it.catch) || it.catch.length < 1 || it.catch.length > 3) err(id, 'catch must be 1–3 strings');
    if (!/^\d{4}-\d{2}$/.test(it.checked || '')) err(id, 'checked must be YYYY-MM');
    if (it.platforms && !(Array.isArray(it.platforms) && it.platforms.every((p) => PLATFORMS.includes(p)))) err(id, `platforms must be from ${PLATFORMS}`);
    if (it.requirements) for (const k of ['card', 'phone', 'account']) {
      const v = it.requirements[k];
      if (!(v === true || v === false || v === null || v === undefined)) err(id, `requirements.${k} must be boolean|null`);
    }
    if (it.setup && !(Array.isArray(it.setup) && it.setup.every((s) => s && s.text))) err(id, 'setup must be [{text, code?}]');
    if (it.links && !(Array.isArray(it.links) && it.links.every((l) => l && l.label && /^https:\/\//.test(l.url)))) err(id, 'links must be [{label, https url}]');
  });
  const feat = items.filter((i) => i.featured).length;
  if (items.length && (feat < 1 || feat > 5)) warn(c.id, `${feat} featured (want 3–4)`);
}
// cross-file references: changelog + scenarios (only when validating everything)
if (!only.length) {
  for (const f of ['changelog.js', 'scenarios.js']) {
    if (fs.existsSync(path.join(root, 'data', f))) load(f);
  }
  const has = (cat, id) => (atlas.items[cat] || []).some((i) => i.id === id);
  console.log(`\nchangelog — ${(atlas.changelog || []).length} entries`);
  (atlas.changelog || []).forEach((e, i) => {
    const id = `changelog#${i}`;
    if (!/^\d{4}-\d{2}(-\d{2})?$/.test(e.date || '')) err(id, 'date must be YYYY-MM or YYYY-MM-DD');
    if (!atlas.items[e.category]) err(id, `unknown category "${e.category}"`);
    else if (e.item && !has(e.category, e.item)) err(id, `item "${e.category}/${e.item}" not found`);
    if (!e.text) err(id, 'text missing');
  });
  console.log(`\nscenarios — ${(atlas.scenarios || []).length} entries`);
  const sids = new Set();
  (atlas.scenarios || []).forEach((sc, i) => {
    const id = sc.id || `scenario#${i}`;
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(sc.id || '')) err(id, 'id must be kebab-case');
    if (sids.has(sc.id)) err(id, 'duplicate id'); sids.add(sc.id);
    if (!sc.title || !sc.blurb) err(id, 'title and blurb required');
    if (!Array.isArray(sc.items) || sc.items.length < 3) err(id, 'items must have 3+ entries');
    (sc.items || []).forEach((r) => {
      if (!has(r.category, r.id)) err(id, `item "${r.category}/${r.id}" not found`);
      if (!r.why) err(id, `why missing for ${r.id}`);
    });
  });
}
console.log(`\n${errors} error(s), ${warnings} warning(s)`);
process.exit(errors ? 1 : 0);
