/* OpenAtlas front end. Vanilla ES2020, hash routing, no build step. */
(function () {
  'use strict';

  var A = window.OpenAtlas || { categories: [], items: {}, all: function () { return []; } };
  var CATS = A.categories || [];
  var $main = document.getElementById('main');
  var BASE_TITLE = 'OpenAtlas';
  var MAX_CMP = 4;

  var PRICING = {
    'free': '무료', 'freemium': '부분 무료', 'open-source': '오픈소스', 'credit': '크레딧', 'trial': '체험판'
  };
  var SORTS = { rec: '추천순', name: '이름순', recent: '최근 확인순' };

  /* ---------- helpers ---------- */
  function el(tag, attrs) {
    var n = document.createElement(tag);
    if (attrs) for (var k in attrs) {
      var v = attrs[k];
      if (v == null || v === false) continue;
      if (k === 'class') n.className = v;
      else if (k === 'text') n.textContent = v;
      else if (k.slice(0, 2) === 'on') n.addEventListener(k.slice(2), v);
      else n.setAttribute(k, v === true ? '' : v);
    }
    for (var i = 2; i < arguments.length; i++) append(n, arguments[i]);
    return n;
  }
  function append(n, c) {
    if (c == null || c === false) return;
    if (Array.isArray(c)) c.forEach(function (x) { append(n, x); });
    else n.appendChild(typeof c === 'string' || typeof c === 'number' ? document.createTextNode(String(c)) : c);
  }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function pascal(s) { return s.replace(/(^|-)(\w)/g, function (_, __, c) { return c.toUpperCase(); }); }
  var ICON_FALLBACK = { 'message-square-lock': 'MessageSquare', 'house': 'Home', 'key-round': 'Key', 'at-sign': 'AtSign', 'shield': 'Shield', 'compass': 'Compass', 'mail-check': 'Mail', 'smartphone': 'Phone', 'notebook-pen': 'Notebook', 'send': 'ArrowUpRight', 'palette': 'Brush' };
  function icon(name) {
    var wrap = el('span', { class: 'ic', 'aria-hidden': 'true' });
    wrap.style.display = 'inline-flex';
    try {
      var L = window.lucide, key = pascal(name || ''), node = L && L.icons && (L.icons[key] || L.icons[ICON_FALLBACK[name]]);
      if (!node) return wrap;
      var kids = node[0] === 'svg' ? node[2] : node;
      var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      ['fill:none', 'stroke:currentColor', 'stroke-width:2', 'stroke-linecap:round', 'stroke-linejoin:round', 'viewBox:0 0 24 24'].forEach(function (p) { var a = p.split(':'); svg.setAttribute(a[0], a[1]); });
      svg.setAttribute('class', 'i'); svg.setAttribute('aria-hidden', 'true'); svg.setAttribute('focusable', 'false');
      (kids || []).forEach(function (c) {
        var t = document.createElementNS('http://www.w3.org/2000/svg', c[0]);
        for (var k in c[1]) t.setAttribute(k, c[1][k]);
        svg.appendChild(t);
      });
      wrap.appendChild(svg);
    } catch (e) { /* icons are optional */ }
    return wrap;
  }
  function hydrateStaticIcons(root) {
    (root || document).querySelectorAll('[data-icon]').forEach(function (s) {
      if (s.firstChild) return;
      s.appendChild(icon(s.getAttribute('data-icon')));
    });
  }
  function sectionGroups() {
    var secs = (A.sections || []).map(function (x) { return { id: x.id, name: x.name, nameEn: x.nameEn || '', cats: [] }; });
    var misc = { id: 'etc', name: secs.length ? '기타' : '분류', nameEn: '', cats: [] };
    CATS.forEach(function (c) {
      var g = secs.find(function (x) { return x.id === c.section; });
      (g || misc).cats.push(c);
    });
    if (misc.cats.length) secs.push(misc);
    return secs.filter(function (g) { return g.cats.length; });
  }
  function sectionOf(c) { return c && sectionGroups().find(function (g) { return g.cats.indexOf(c) >= 0; }); }
  function catById(id) { return CATS.find(function (c) { return c.id === id; }); }
  function catByKey(k) { return CATS.find(function (c) { return c.slug === k || c.id === k; }); }
  function itemsOf(c) { return (A.items && A.items[c.id]) || []; }
  function allItems() { return CATS.reduce(function (a, c) { return a.concat(itemsOf(c)); }, []); }
  function colorClass(c) { return 'c-' + c.color; }
  function norm(s) { return String(s == null ? '' : s).toLowerCase(); }
  function reduceMotion() { return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches); }
  function latestChecked() {
    var m = '';
    allItems().forEach(function (i) { if (i.checked && i.checked > m) m = i.checked; });
    return m || '2026-11';
  }
  function deepLink(c, it) { return location.origin + location.pathname + '#/' + c.slug + '/' + it.id; }
  function lsGet(k, d) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }
  function lsSet(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* storage may be blocked */ } }

  function toast(msg) {
    var t = document.getElementById('toast');
    t.textContent = msg; t.classList.add('show');
    clearTimeout(toast._t); toast._t = setTimeout(function () { t.classList.remove('show'); }, 1800);
  }
  function copyText(text, msg) {
    var done = function () { toast(msg || '복사했어요'); };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(done, function () { legacyCopy(text) ? done() : toast('복사하지 못했어요'); });
    } else { legacyCopy(text) ? done() : toast('복사하지 못했어요'); }
  }
  function legacyCopy(text) {
    var ta = el('textarea', { 'aria-hidden': 'true', readonly: true });
    ta.value = text; ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0';
    document.body.appendChild(ta); ta.select();
    var ok = false; try { ok = document.execCommand('copy'); } catch (e) {}
    ta.remove(); return ok;
  }

  /* ---------- deterministic contour art (hover reveal on map regions) ---------- */
  function rng(seed) { var s = seed >>> 0 || 1; return function () { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
  function contourPaths(seed, rings, cx, cy, r0, step) {
    var r = rng(seed), amp = [], ph = [], k;
    for (k = 0; k < 4; k++) { amp.push(0.05 + r() * 0.1); ph.push(r() * 6.283); }
    var out = [];
    for (var i = 0; i < rings; i++) {
      var R = r0 + i * step, d = '';
      for (var a = 0; a <= 64; a++) {
        var t = a / 64 * 6.2832, w = 1;
        for (k = 0; k < 4; k++) w += amp[k] * Math.sin((k + 2) * t + ph[k] + i * 0.12);
        var x = cx + Math.cos(t) * R * w * 1.12, y = cy + Math.sin(t) * R * w * 0.9;
        d += (a ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1);
      }
      out.push(d + 'Z');
    }
    return out;
  }
  function svgNS(tag, attrs) { var n = document.createElementNS('http://www.w3.org/2000/svg', tag); for (var k in attrs) n.setAttribute(k, attrs[k]); return n; }
  function contourSVG(seed, rings) {
    var svg = svgNS('svg', { viewBox: '0 0 400 400', 'aria-hidden': 'true', focusable: 'false', preserveAspectRatio: 'xMidYMid slice' });
    contourPaths(seed, rings, 200, 200, 22, 17).forEach(function (d, i) {
      var p = svgNS('path', { d: d, pathLength: '1' });
      p.style.setProperty('--k', i);
      svg.appendChild(p);
    });
    return svg;
  }

  /* ---------- saved + compare store ---------- */
  var store = { saved: [], cmp: [] };
  function keyOf(c, it) { return c.slug + '/' + it.id; }
  function resolve(key) {
    if (typeof key !== 'string') return null;
    var i = key.indexOf('/'); if (i < 0) return null;
    var c = catByKey(key.slice(0, i)); if (!c) return null;
    var id = key.slice(i + 1);
    var it = itemsOf(c).find(function (x) { return x.id === id; });
    return it ? { c: c, it: it, key: c.slug + '/' + it.id } : null;
  }
  function cleanKeys(arr, max) {
    var seen = {}, out = [];
    (Array.isArray(arr) ? arr : []).forEach(function (k) {
      var r = resolve(k);
      if (r && !seen[r.key]) { seen[r.key] = 1; out.push(r.key); }
    });
    return max ? out.slice(0, max) : out;
  }
  function loadStore() {
    store.saved = cleanKeys(lsGet('oa.saved', []));
    store.cmp = cleanKeys(lsGet('oa.cmp', []), MAX_CMP);
  }
  function inSaved(key) { return store.saved.indexOf(key) >= 0; }
  function inCmp(key) { return store.cmp.indexOf(key) >= 0; }
  function markSweep(key, kind) {
    $$('.item[data-key="' + key + '"] .act.' + kind).forEach(function (b) { b.classList.add('sweep'); });
  }
  function toggleSaved(key) {
    markSweep(key, 'save');
    var i = store.saved.indexOf(key);
    if (i >= 0) { store.saved.splice(i, 1); toast('저장을 뺐어요'); }
    else { store.saved.push(key); toast('저장했어요'); }
    storeChanged();
  }
  function toggleCmp(key) {
    var i = store.cmp.indexOf(key);
    if (i >= 0) store.cmp.splice(i, 1);
    else {
      if (store.cmp.length >= MAX_CMP) { toast('비교는 ' + MAX_CMP + '개까지 담을 수 있어요'); syncActs(); return; }
      markSweep(key, 'cmp');
      store.cmp.push(key);
    }
    storeChanged();
  }
  function storeChanged() {
    lsSet('oa.saved', store.saved); lsSet('oa.cmp', store.cmp);
    syncActs(); renderTray(); renderSavedLink(); syncUrl();
    if (ovl.cur && ovl.cur.id === 'cmp') renderCompare();
    if (current.view === 'saved' && current.refresh) current.refresh();
  }
  function syncActs() {
    $$('.item[data-key]').forEach(function (n) {
      var key = n.getAttribute('data-key');
      var s = n.querySelector('.act.save'), c = n.querySelector('.act.cmp');
      if (s) { var on = inSaved(key); s.classList.toggle('on', on); s.setAttribute('aria-pressed', on ? 'true' : 'false'); }
      if (c) { var on2 = inCmp(key); c.classList.toggle('on', on2); c.querySelector('input').checked = on2; }
    });
  }

  /* ---------- routing ---------- */
  function parseHash() {
    var h = location.hash.replace(/^#/, '') || '/';
    var q = '', qi = h.indexOf('?');
    if (qi >= 0) { q = h.slice(qi + 1); h = h.slice(0, qi); }
    var segs = h.split('/').filter(Boolean).map(function (s) { try { return decodeURIComponent(s); } catch (e) { return s; } });
    return { segs: segs, query: new URLSearchParams(q) };
  }
  function queryString(params) {
    var p = new URLSearchParams(params ? params.toString() : '');
    if (store.cmp.length) p.set('cmp', store.cmp.join(',')); else p.delete('cmp');
    return p.toString().replace(/%2F/gi, '/').replace(/%2C/gi, ',');
  }
  function setHash(path, params, push) {
    var qs = queryString(params);
    var url = location.pathname + location.search + '#' + path + (qs ? '?' + qs : '');
    if (url === location.pathname + location.search + location.hash) return;
    if (push) history.pushState(null, '', url); else history.replaceState(null, '', url);
  }
  function syncUrl() {
    var r = parseHash();
    r.query.delete('view');
    setHash('/' + r.segs.map(encodeURIComponent).join('/'), r.query, false);
  }
  function shareUrl() {
    return location.origin + location.pathname + '#/?cmp=' + store.cmp.join(',') + '&view=cmp';
  }

  var current = { view: null, cat: null, state: null, openId: null };
  var firstRender = true;

  function route() {
    var r = parseHash();
    if (r.query.has('cmp')) {
      var next = cleanKeys((r.query.get('cmp') || '').split(','), MAX_CMP);
      if (next.join() !== store.cmp.join()) { store.cmp = next; lsSet('oa.cmp', store.cmp); renderTray(); }
    }
    closePalette(true); hideOverlay(true);
    var run = function () { dispatch(r); };
    if (!firstRender && document.startViewTransition && !reduceMotion()) {
      try { document.startViewTransition(run); } catch (e) { run(); }
    } else run();
    if (r.query.get('view') === 'cmp' && store.cmp.length) { setTimeout(openCompare, 0); }
    syncUrl();
  }
  function dispatch(r) {
    var s0 = r.segs[0];
    if (!s0) return renderHome();
    if (s0 === 's') return renderScenario(r.segs[1]);
    if (s0 === 'saved') return renderSaved();
    var c = catByKey(s0);
    if (!c) return renderMissing();
    renderCategory(c, r.query, r.segs[1] || null);
  }

  function setTitle(t) { document.title = t ? t + ' | ' + BASE_TITLE : BASE_TITLE + ' | 무료·프라이버시 도구 색인'; }
  function updateNav(active, savedPage) {
    $$('#cat-nav a').forEach(function (a) {
      if (active && a.dataset.cat === active.id) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    var sec = active && sectionOf(active);
    $$('#cat-nav [data-sec]').forEach(function (n) {
      n.classList.toggle('is-active', !!sec && n.getAttribute('data-sec') === sec.id);
    });
    var sl = document.getElementById('saved-link');
    if (sl) { if (savedPage) sl.setAttribute('aria-current', 'page'); else sl.removeAttribute('aria-current'); }
    closeNav();
  }
  function afterRender(keepScroll) {
    if (!keepScroll) window.scrollTo(0, 0);
    if (!firstRender) $main.focus({ preventScroll: true });
    firstRender = false;
    syncActs();
  }

  /* ---------- quick search (shared by hero + palette) ---------- */
  var fuseAll = null, fuseDocs = [];
  function paletteFuse() {
    if (fuseAll !== null) return fuseAll;
    fuseDocs = allItems();
    fuseAll = window.Fuse ? new window.Fuse(fuseDocs, {
      threshold: 0.32, ignoreLocation: true, includeScore: true,
      keys: [{ name: 'name', weight: 3 }, { name: 'tags', weight: 2 }, { name: 'summary', weight: 1.5 }, { name: 'description', weight: 1 }, { name: 'specs.value', weight: 0.6 }, { name: 'specs.label', weight: 0.4 }]
    }) : false;
    return fuseAll;
  }
  function quickHits(q, limit) {
    q = q.trim(); if (!q) return [];
    var f = paletteFuse();
    return f ? f.search(q, { limit: limit || 40 }).map(function (r) { return r.item; })
      : fuseDocs.filter(function (it) { return searchText(it).indexOf(norm(q)) >= 0; }).slice(0, limit || 40);
  }
  function realQueries() {
    var cand = ['번호 없이 가입', 'WireGuard', '패스키', 'Docker', '오프라인', '광고 없음', 'OpenAI 호환', 'E2EE', '평생 무료', '셀프호스팅', '임시 메일', '비밀번호'];
    var texts = allItems().map(searchText);
    return cand.filter(function (q) { var n = norm(q); return texts.some(function (t) { return t.indexOf(n) >= 0; }); });
  }

  /* ---------- home ---------- */
  function renderHome() {
    current = { view: 'home', cat: null, state: null, openId: null };
    setTitle(''); updateNav(null);
    var total = allItems().length;
    var queries = realQueries();
    var scenarios = (A.scenarios || []).filter(function (s) { return s && s.id && s.title; });
    $main.textContent = '';

    /* hero: the search is the one bold thing */
    var input = el('input', { id: 'hero-q', class: 'hero-q', type: 'search', role: 'combobox', 'aria-label': '무료 도구 검색', 'aria-autocomplete': 'list', 'aria-expanded': 'false', 'aria-controls': 'hero-list', autocomplete: 'off', spellcheck: 'false', enterkeyhint: 'search', autocapitalize: 'off' });
    var ph = el('span', { class: 'hero-ph', 'aria-hidden': 'true' });
    var list = el('div', { class: 'hero-results', id: 'hero-list', role: 'listbox', 'aria-label': '검색 결과', hidden: true });
    var status = el('p', { class: 'sr-only', role: 'status', 'aria-live': 'polite' });
    var field = el('div', { class: 'hero-field' }, el('span', { class: 'si' }, icon('search')), input, ph, el('kbd', { 'aria-hidden': 'true', text: '/' }));
    var chips = el('div', { class: 'hero-chips' });
    if (scenarios.length) {
      chips.appendChild(el('span', { class: 'hero-chips-l', text: '이럴 때는' }));
      scenarios.slice(0, 6).forEach(function (s, i) {
        chips.appendChild(el('a', { class: 'chip', href: '#/s/' + encodeURIComponent(s.id), style: '--i:' + i }, icon(s.icon || 'compass'), s.title));
      });
    } else if (queries.length) {
      chips.appendChild(el('span', { class: 'hero-chips-l', text: '많이 찾는 말' }));
      queries.slice(0, 6).forEach(function (q, i) {
        chips.appendChild(el('button', { class: 'chip', type: 'button', style: '--i:' + i, onclick: function () { input.value = q; input.focus(); renderHeroResults(); } }, q));
      });
    }
    var hero = el('section', { class: 'hero', 'aria-labelledby': 'h1' },
      el('div', { class: 'wrap hero-in' },
        el('h1', { id: 'h1', text: '무엇을 공짜로 찾고 있나요?' }),
        el('p', { class: 'hero-ctx' }, '카드가 필요한지, 언제 회수되는지부터 적어 둔 무료 도구 색인이에요. ', el('span', { class: 'when', text: '항목 ' + total + '개, 마지막 확인 ' + latestChecked() })),
        el('div', { class: 'hero-search' }, field, list, status),
        chips));

    /* hero search behaviour */
    var sel = -1, rows = [];
    function closeHero() { list.hidden = true; input.setAttribute('aria-expanded', 'false'); input.removeAttribute('aria-activedescendant'); }
    function pick(i) {
      if (!rows.length) return;
      i = (i + rows.length) % rows.length;
      if (rows[sel]) rows[sel].setAttribute('aria-selected', 'false');
      sel = i; rows[i].setAttribute('aria-selected', 'true');
      input.setAttribute('aria-activedescendant', rows[i].id);
      rows[i].scrollIntoView({ block: 'nearest' });
    }
    function renderHeroResults() {
      var q = input.value;
      ph.hidden = !!q;
      list.textContent = ''; rows = []; sel = -1;
      if (!q.trim()) { closeHero(); status.textContent = ''; return; }
      var hits = quickHits(q, 7);
      if (!hits.length) {
        list.appendChild(el('p', { class: 'hr-empty' }, '“' + q.trim() + '”에 맞는 항목이 없어요. 영문 이름이나 태그로 다시 찾아 보세요.'));
        status.textContent = '검색 결과가 없어요';
      } else {
        hits.forEach(function (it, i) {
          var c = catById(it.category); if (!c) return;
          var a = el('a', { class: 'hr-item ' + colorClass(c), role: 'option', id: 'hr-' + i, 'aria-selected': 'false', href: '#/' + c.slug + '/' + it.id },
            el('span', { class: 'dot', 'aria-hidden': 'true' }),
            el('span', { class: 'hr-name' }, highlight(it.name, q)),
            el('span', { class: 'hr-cat', text: c.name }),
            el('span', { class: 'hr-sum' }, highlight(it.summary || '', q)));
          a.addEventListener('mousemove', function () { if (sel !== i) pick(i); });
          rows.push(a); list.appendChild(a);
        });
        status.textContent = rows.length + '개 찾았어요';
      }
      list.hidden = false; input.setAttribute('aria-expanded', 'true');
      if (rows.length) pick(0);
    }
    var ht;
    input.addEventListener('input', function () { ph.hidden = !!input.value; clearTimeout(ht); ht = setTimeout(renderHeroResults, 60); });
    input.addEventListener('focus', function () { if (input.value.trim()) renderHeroResults(); });
    input.addEventListener('blur', function () { closeHero(); });
    input.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown') { if (!list.hidden) { e.preventDefault(); pick(sel + 1); } else if (input.value.trim()) { renderHeroResults(); } }
      else if (e.key === 'ArrowUp') { if (!list.hidden) { e.preventDefault(); pick(sel - 1); } }
      else if (e.key === 'Enter') { if (!list.hidden && rows[sel]) { e.preventDefault(); location.hash = rows[sel].getAttribute('href'); } }
      else if (e.key === 'Escape') { if (!list.hidden) { e.preventDefault(); closeHero(); } else if (input.value) { e.preventDefault(); input.value = ''; ph.hidden = false; } }
    });
    list.addEventListener('mousedown', function (e) { e.preventDefault(); });

    /* rotating placeholder, real queries only */
    var pool = queries.slice(0, 8), pi = 0;
    function showPh() { ph.textContent = ''; if (pool.length) ph.appendChild(el('span', { text: '예: ' + pool[pi % pool.length] })); else ph.textContent = '이름이나 태그로 찾아요'; }
    showPh();
    if (pool.length > 1 && !reduceMotion()) {
      var timer = setInterval(function () {
        if (!ph.isConnected) { clearInterval(timer); return; }
        if (input.value || document.activeElement === input) return;
        pi++; showPh();
      }, 3200);
    }

    /* index map */
    var map = el('div', { class: 'map-all' });
    var gi = 0;
    sectionGroups().forEach(function (g) {
      var n = g.cats.length;
      var cols = n <= 4 ? Math.max(n, 1) : (n % 3 === 0 ? 3 : 4);
      var sum = g.cats.reduce(function (a, c) { return a + itemsOf(c).length; }, 0);
      var grid = el('div', { class: 'map', style: '--cols:' + cols });
      g.cats.forEach(function (c) {
        var list0 = itemsOf(c);
        var peek = list0.filter(function (x) { return x.featured; }).concat(list0.filter(function (x) { return !x.featured; })).slice(0, 3);
        var bg = el('div', { class: 'region-bg', 'aria-hidden': 'true' });
        bg.appendChild(contourSVG(31 + gi * 17, 11));
        grid.appendChild(el('a', { class: 'region ' + colorClass(c), href: '#/' + c.slug },
          bg,
          el('div', { class: 'region-top' },
            el('span', { class: 'region-pin' }, el('span', { class: 'dot', 'aria-hidden': 'true' }), icon(c.icon)),
            el('span', { class: 'region-n', text: list0.length ? list0.length + '개' : '준비 중' })),
          el('h3', { text: c.name }),
          el('p', { class: 'region-blurb', text: c.blurb }),
          el('ul', { class: 'region-peek', 'aria-label': '대표 항목' }, peek.length ? peek.map(function (x) { return el('li', null, el('span', { text: x.name })); }) : el('li', { class: 'soon', text: '곧 채워 넣어요' }))
        ));
        gi++;
      });
      map.appendChild(el('section', { class: 'map-sec', 'aria-labelledby': 'ms-' + g.id },
        el('div', { class: 'map-sec-h' },
          el('h3', { id: 'ms-' + g.id, text: g.name }),
          g.nameEn && g.nameEn !== g.name ? el('span', { class: 'en', text: g.nameEn }) : null,
          el('span', { class: 'meta', text: n + '개 분류, ' + sum + '개 항목' })),
        grid));
    });

    var sections = [
      el('section', { class: 'section', id: 'index', 'aria-labelledby': 'h-index' },
        el('div', { class: 'section-h' }, el('h2', { id: 'h-index', text: '분류별로 둘러보기' }), el('p', { text: '카드를 누르면 그 분류의 전체 목록이 열려요.' })), map)
    ];

    if (scenarios.length) {
      var row = el('div', { class: 'sc-row', role: 'list', tabindex: '-1' }, scenarios.map(function (s) {
        var names = (s.items || []).map(function (ref) { var c = catById(ref.category); return c && itemsOf(c).find(function (x) { return x.id === ref.id; }); }).filter(Boolean).slice(0, 3);
        var firstCat = s.items && s.items[0] && catById(s.items[0].category);
        return el('a', { class: 'sc-card ' + (firstCat ? colorClass(firstCat) : ''), role: 'listitem', href: '#/s/' + encodeURIComponent(s.id) },
          icon(s.icon || 'compass'),
          el('h3', { text: s.title }),
          s.blurb ? el('p', { text: s.blurb }) : null,
          names.length ? el('ul', null, names.map(function (x) { var c = catById(x.category); return el('li', { class: c ? colorClass(c) : '' }, el('span', { class: 'dot', 'aria-hidden': 'true' }), el('span', { text: x.name })); })) : null);
      }));
      sections.push(el('section', { class: 'section', 'aria-labelledby': 'h-sc' },
        el('div', { class: 'section-h' }, el('h2', { id: 'h-sc', text: '상황별로 찾기' }), el('p', { text: '하고 싶은 일에서 출발하는 추천 묶음이에요.' })), row));
    }

    var log = (A.changelog || []).filter(function (x) { return x && x.date && x.text; });
    if (log.length) {
      var expanded = false;
      var tl = el('ol', { class: 'cl', 'aria-label': '최근 바뀐 것' });
      var moreBtn = log.length > 6 ? el('button', { class: 'btn ghost cl-more', type: 'button', 'aria-expanded': 'false' }) : null;
      var drawLog = function () {
        tl.textContent = '';
        (expanded ? log : log.slice(0, 6)).forEach(function (x) {
          var c = catById(x.category), it = c && x.item ? itemsOf(c).find(function (y) { return y.id === x.item; }) : null;
          var d = x.date.replace(/-/g, '.');
          var text = it ? el('a', { href: '#/' + c.slug + '/' + it.id, text: x.text }) : el('span', { text: x.text });
          tl.appendChild(el('li', { class: 'cl-row ' + (c ? colorClass(c) : '') },
            el('time', { class: 'cl-date', datetime: x.date, text: d }),
            el('span', { class: 'dot', 'aria-hidden': 'true' }),
            el('p', { class: 'cl-text' }, text, c ? el('span', { class: 'cl-cat', text: c.name }) : null)));
        });
        if (moreBtn) { moreBtn.textContent = expanded ? '접기' : '전부 보기 (' + log.length + ')'; moreBtn.setAttribute('aria-expanded', expanded ? 'true' : 'false'); }
      };
      if (moreBtn) moreBtn.addEventListener('click', function () { expanded = !expanded; drawLog(); });
      drawLog();
      sections.push(el('section', { class: 'section', 'aria-labelledby': 'h-cl' },
        el('div', { class: 'section-h' }, el('h2', { id: 'h-cl', text: '최근 바뀐 것' }), el('p', { text: '무료 조건이 바뀌거나 서비스가 끝난 소식이에요.' })), tl, moreBtn));
    }

    $main.append(hero, el('div', { class: 'wrap' }, sections, el('div', { class: 'home-end' })));
    afterRender();
    requestAnimationFrame(function () { requestAnimationFrame(function () { hero.classList.add('is-ready'); }); });
  }

  function renderMissing() {
    current = { view: 'missing', cat: null, state: null, openId: null };
    setTitle('페이지를 찾을 수 없어요'); updateNav(null);
    $main.textContent = '';
    $main.appendChild(el('div', { class: 'wrap missing' }, el('h1', { text: '없는 주소예요' }), el('p', { text: '분류 이름이나 항목 주소가 바뀌었을 수 있어요.' }), el('p', null, el('a', { class: 'btn', href: '#/' }, '첫 화면으로'))));
    afterRender();
  }

  /* ---------- scenario + saved pages ---------- */
  function crumbs(label) {
    return el('nav', { class: 'crumb', 'aria-label': '현재 위치' }, el('a', { href: '#/' }, 'OpenAtlas'), el('span', { 'aria-hidden': 'true', text: '/' }), el('span', { text: label }));
  }
  function renderScenario(id) {
    var sc = (A.scenarios || []).find(function (s) { return s && s.id === id; });
    if (!sc) return renderMissing();
    current = { view: 'scenario', cat: null, state: null, openId: null };
    setTitle(sc.title); updateNav(null);
    var wrap = el('div', { class: 'wrap items' });
    var n = 0;
    (sc.items || []).forEach(function (ref) {
      var c = catById(ref.category), it = c && itemsOf(c).find(function (x) { return x.id === ref.id; });
      if (!it) return;
      wrap.appendChild(itemEl(c, it, '', false, reqRelevance(itemsOf(c)), { why: ref.why })); n++;
    });
    if (!n) wrap.appendChild(el('div', { class: 'empty' }, el('h2', { text: '묶음이 비어 있어요' }), el('p', { text: '이 상황에 맞는 항목을 아직 고르지 못했어요.' })));
    $main.textContent = '';
    $main.append(el('div', { class: 'wrap sub-head' }, crumbs('상황별로 찾기'),
      el('h1', null, icon(sc.icon || 'compass'), sc.title), sc.blurb ? el('p', { text: sc.blurb }) : null), wrap);
    afterRender();
  }

  function renderSaved() {
    current = { view: 'saved', cat: null, state: null, openId: null };
    setTitle('저장한 항목'); updateNav(null, true);
    var host = el('div', { class: 'wrap items' });
    function build() {
      host.textContent = '';
      var any = false;
      CATS.forEach(function (c) {
        var rs = store.saved.map(resolve).filter(function (r) { return r && r.c === c; });
        if (!rs.length) return;
        any = true;
        host.appendChild(el('h2', { class: 'grp-h ' + colorClass(c) }, el('span', { class: 'dot', 'aria-hidden': 'true' }), el('a', { href: '#/' + c.slug, text: c.name }), el('span', { class: 'n', text: rs.length + '개' })));
        var rel = reqRelevance(itemsOf(c));
        rs.forEach(function (r) { host.appendChild(itemEl(c, r.it, '', false, rel)); });
      });
      if (!any) host.appendChild(el('div', { class: 'empty' }, el('h2', { text: '저장한 항목이 없어요' }), el('p', { text: '항목 오른쪽의 별을 누르면 여기에 모여요.' }), el('a', { class: 'btn', href: '#/' }, '둘러보러 가기')));
      syncActs();
    }
    current.refresh = function () {
      var items = $$('.item', host), idx = items.findIndex(function (n) { return n.contains(document.activeElement); });
      var y = window.scrollY;
      build();
      window.scrollTo(0, y);
      if (idx >= 0) { var ni = $$('.item', host); var t = ni[Math.min(idx, ni.length - 1)]; if (t) t.querySelector('.item-toggle').focus({ preventScroll: true }); }
    };
    build();
    $main.textContent = '';
    $main.append(el('div', { class: 'wrap sub-head' }, crumbs('저장한 항목'),
      el('h1', null, icon('star'), '저장한 항목'),
      el('p', { text: '이 브라우저에만 저장돼요. 다른 기기에서는 보이지 않아요.' })), host);
    afterRender();
  }

  /* ---------- category page ---------- */
  function defaultState() { return { g: 'all', card: false, phone: false, os: false, feat: false, q: '', sort: 'rec', t: '' }; }
  function stateFromQuery(qp) {
    var s = defaultState();
    if (qp.get('g')) s.g = qp.get('g');
    s.card = qp.get('card') === '0';
    s.phone = qp.get('phone') === '0';
    s.os = qp.get('os') === '1';
    s.feat = qp.get('feat') === '1';
    s.q = qp.get('q') || '';
    s.t = qp.get('t') || '';
    if (SORTS[qp.get('sort')]) s.sort = qp.get('sort');
    return s;
  }
  function stateToQuery(s) {
    var p = new URLSearchParams();
    if (s.g !== 'all') p.set('g', s.g);
    if (s.card) p.set('card', '0');
    if (s.phone) p.set('phone', '0');
    if (s.os) p.set('os', '1');
    if (s.feat) p.set('feat', '1');
    if (s.t) p.set('t', s.t);
    if (s.q) p.set('q', s.q);
    if (s.sort !== 'rec') p.set('sort', s.sort);
    return p;
  }

  function filterItems(c, s, fuse) {
    var list = itemsOf(c).map(function (it, idx) { return { it: it, idx: idx }; });
    if (s.g !== 'all') list = list.filter(function (x) { return x.it.group === s.g; });
    if (s.card) list = list.filter(function (x) { return x.it.requirements && x.it.requirements.card === false; });
    if (s.phone) list = list.filter(function (x) { return x.it.requirements && x.it.requirements.phone === false; });
    if (s.os) list = list.filter(function (x) { return x.it.openSource === true || x.it.pricing === 'open-source'; });
    if (s.feat) list = list.filter(function (x) { return x.it.featured; });
    if (s.t) list = list.filter(function (x) { return (x.it.tags || []).indexOf(s.t) >= 0; });
    var rel = null;
    var q = s.q.trim();
    if (q) {
      var ids = {};
      if (fuse) fuse.search(q).forEach(function (r, i) { ids[r.item.id] = i; });
      else { var ql = norm(q); itemsOf(c).forEach(function (it, i) { if (searchText(it).indexOf(ql) >= 0) ids[it.id] = i; }); }
      list = list.filter(function (x) { return x.it.id in ids; });
      rel = ids;
    }
    var cmp;
    if (s.sort === 'name') cmp = function (a, b) { return a.it.name.localeCompare(b.it.name, 'ko'); };
    else if (s.sort === 'recent') cmp = function (a, b) { return (b.it.checked || '').localeCompare(a.it.checked || '') || a.idx - b.idx; };
    else cmp = function (a, b) {
      if (rel) return rel[a.it.id] - rel[b.it.id];
      return (b.it.featured ? 1 : 0) - (a.it.featured ? 1 : 0) || a.idx - b.idx;
    };
    list.sort(cmp);
    return list.map(function (x) { return x.it; });
  }
  function searchText(it) {
    return norm([it.name, it.summary, it.description, (it.tags || []).join(' '), (it.specs || []).map(function (s) { return s.label + ' ' + s.value; }).join(' ')].join(' '));
  }
  function makeFuse(list) {
    if (!window.Fuse) return null;
    return new window.Fuse(list, {
      threshold: 0.34, ignoreLocation: true, minMatchCharLength: 1,
      keys: [{ name: 'name', weight: 3 }, { name: 'tags', weight: 2 }, { name: 'summary', weight: 1.5 }, { name: 'description', weight: 1 }, { name: 'specs.value', weight: 0.6 }, { name: 'specs.label', weight: 0.4 }]
    });
  }

  function highlight(text, q) {
    var frag = document.createDocumentFragment();
    text = String(text == null ? '' : text);
    q = (q || '').trim();
    var i = q ? text.toLowerCase().indexOf(q.toLowerCase()) : -1;
    if (i < 0) { frag.appendChild(document.createTextNode(text)); return frag; }
    frag.appendChild(document.createTextNode(text.slice(0, i)));
    frag.appendChild(el('mark', { text: text.slice(i, i + q.length) }));
    frag.appendChild(document.createTextNode(text.slice(i + q.length)));
    return frag;
  }

  function renderCategory(c, qp, openId) {
    var s = stateFromQuery(qp);
    var list0 = itemsOf(c);
    if (openId && !list0.some(function (i) { return i.id === openId; })) openId = null;
    var fuse = makeFuse(list0);
    current = { view: 'cat', cat: c, state: s, openId: openId, fuse: fuse };
    setTitle(c.name + ' (' + c.nameEn + ')'); updateNav(c);

    var total = list0.length;
    var noCard = list0.filter(function (i) { return i.requirements && i.requirements.card === false; }).length;
    var noPhone = list0.filter(function (i) { return i.requirements && i.requirements.phone === false; }).length;
    var rel = reqRelevance(list0);
    if (!rel.card) s.card = false;
    if (!rel.phone) s.phone = false;

    var head = el('header', { class: 'cat-head ' + colorClass(c) },
      crumbs(c.name),
      el('div', { class: 'cat-title' }, el('span', { class: 'swatch', 'aria-hidden': 'true' }), el('h1', { text: c.name }), el('span', { class: 'en', text: c.nameEn })),
      el('p', { class: 'cat-blurb', text: c.blurb }),
      total ? el('p', { class: 'cat-stats' }, el('span', null, el('b', { text: total }), '개 항목'), rel.card ? el('span', null, '카드 없이 시작 ', el('b', { text: noCard }), '개') : null, rel.phone ? el('span', null, '전화번호 인증 없이 ', el('b', { text: noPhone }), '개') : null) : null,
      c.id === 'uncensored-ai' ? el('p', { class: 'notice', role: 'note' }, el('strong', { text: '쓰기 전에 알아 두세요. ' }),
        '이 분류의 모델과 서비스는 안전 필터를 줄이거나 없앤 거예요. 결과가 부정확하거나 불쾌할 수 있고, 법을 지켜 쓸 책임은 사용자에게 있어요. 이 사이트는 정보만 정리해요.') : null
    );

    // filter bar
    var groupBar = el('div', { class: 'f-groups' }, el('div', { class: 'f-row', role: 'group', 'aria-label': '하위 분류' }));
    var toggles = el('div', { class: 'f-row', role: 'group', 'aria-label': '조건' });
    var searchInput = el('input', { type: 'search', id: 'cat-q', placeholder: c.name + '에서 찾기', 'aria-label': c.name + '에서 찾기', autocomplete: 'off', value: s.q });
    var sortSel = el('select', { id: 'cat-sort', 'aria-label': '정렬' }, Object.keys(SORTS).map(function (k) { return el('option', { value: k, selected: k === s.sort }, SORTS[k]); }));
    var count = el('p', { class: 'f-count', 'aria-live': 'polite', 'aria-atomic': 'true' });
    var tools = el('div', { class: 'f-tools' },
      el('div', { class: 'f-search' }, el('span', { class: 'si' }, icon('search')), searchInput),
      toggles,
      el('label', { class: 'f-sort' }, '정렬', sortSel),
      count);
    var filters = el('div', { class: 'filters' }, el('div', { class: 'wrap' }, groupBar, tools));
    var itemsWrap = el('div', { class: 'wrap items ' + colorClass(c) });
    var swept = null;

    function pill(key, label, pressed, on, n) {
      var b = el('button', { class: 'pill' + (swept === key ? ' sweep' : ''), type: 'button', 'data-k': key, 'aria-pressed': pressed ? 'true' : 'false', onclick: function () { swept = key; on(); } }, label, n != null ? el('span', { class: 'n', text: n }) : null);
      return b;
    }
    function refreshBars() {
      var activeKey = document.activeElement && document.activeElement.getAttribute && document.activeElement.getAttribute('data-k');
      var gr = groupBar.firstChild; gr.textContent = '';
      gr.appendChild(pill('g:all', '전체', s.g === 'all', function () { s.g = 'all'; apply(); }, total));
      c.groups.forEach(function (g) {
        var n = list0.filter(function (i) { return i.group === g.id; }).length;
        if (!n && s.g !== g.id) return;
        gr.appendChild(pill('g:' + g.id, g.name, s.g === g.id, function () { s.g = g.id; apply(); }, n));
      });
      toggles.textContent = '';
      append(toggles, [
        rel.card ? pill('card', '카드 없이', s.card, function () { s.card = !s.card; apply(); }) : null,
        rel.phone ? pill('phone', '전화번호 없이', s.phone, function () { s.phone = !s.phone; apply(); }) : null,
        pill('os', '오픈소스', s.os, function () { s.os = !s.os; apply(); }),
        pill('feat', '추천', s.feat, function () { s.feat = !s.feat; apply(); }),
        s.t ? el('button', { class: 'pill chip-x', type: 'button', 'data-k': 'tag', 'aria-label': '태그 ' + s.t + ' 필터 해제', onclick: function () { s.t = ''; apply(); } }, '태그 ' + s.t, icon('x')) : null]);
      if (activeKey) { var again = filters.querySelector('[data-k="' + activeKey.replace(/"/g, '') + '"]'); if (again) again.focus({ preventScroll: true }); }
      swept = null;
    }
    function apply() {
      refreshBars();
      var shown = filterItems(c, s, fuse);
      count.textContent = '';
      count.append(el('b', { text: shown.length }), '개');
      renderList(shown);
      syncActs();
      setHash('/' + c.slug + (current.openId ? '/' + current.openId : ''), stateToQuery(s), false);
    }
    function renderList(shown) {
      itemsWrap.textContent = '';
      if (!shown.length) {
        itemsWrap.appendChild(el('div', { class: 'empty' },
          el('h2', { text: total ? '조건에 맞는 항목이 없어요' : '아직 항목이 없어요' }),
          el('p', { text: total ? '필터를 줄이거나 검색어를 바꿔 보세요. 조건을 많이 겹칠수록 결과가 빨리 줄어요.' : '이 분류는 채우는 중이에요. 넣고 싶은 서비스가 있다면 GitHub의 CONTRIBUTING.md를 참고해 주세요.' }),
          total ? el('button', { class: 'btn ghost', type: 'button', onclick: function () { Object.assign(s, defaultState()); searchInput.value = ''; sortSel.value = 'rec'; apply(); } }, '필터 초기화') : null));
        return;
      }
      shown.forEach(function (it) { itemsWrap.appendChild(itemEl(c, it, s.q, it.id === current.openId, rel)); });
    }
    current.pickTag = function (t) { s.t = s.t === t ? '' : t; swept = null; apply(); };

    var qTimer;
    searchInput.addEventListener('input', function () { clearTimeout(qTimer); qTimer = setTimeout(function () { s.q = searchInput.value; apply(); }, 120); });
    sortSel.addEventListener('change', function () { s.sort = sortSel.value; apply(); });

    $main.textContent = '';
    var ci = CATS.indexOf(c), prevC = CATS[ci - 1], nextC = CATS[ci + 1];
    function pagerLink(t, kind, label) {
      return el('a', { class: 'pager-link ' + kind + ' ' + colorClass(t), href: '#/' + t.slug },
        el('span', { class: 'lbl', text: label }),
        el('span', { class: 'nm' }, kind === 'prev' ? icon(t.icon) : null, t.name, kind === 'next' ? icon(t.icon) : null));
    }
    var pager = (prevC || nextC) ? el('nav', { class: 'wrap cat-pager', 'aria-label': '다른 분류로 이동' },
      prevC ? pagerLink(prevC, 'prev', '이전 분류') : null,
      nextC ? pagerLink(nextC, 'next', '다음 분류') : null) : null;
    $main.append(el('div', { class: 'wrap' }, head), filters, itemsWrap, pager);
    // deep link: make sure the item is visible
    if (openId && filterItems(c, s, fuse).every(function (i) { return i.id !== openId; })) {
      Object.assign(s, defaultState());
      searchInput.value = '';
    }
    apply();
    afterRender(!!openId);
    if (openId) {
      var node = document.getElementById('item-' + c.id + '-' + openId);
      if (node) {
        node.scrollIntoView({ block: 'start', behavior: 'auto' });
        node.classList.add('flash');
        var t = node.querySelector('.item-toggle'); if (t) t.focus({ preventScroll: true });
      }
    }
  }

  /* card/phone filters and badges only make sense where some item actually needs them */
  function reqRelevance(list) {
    function any(k) { return list.some(function (i) { return i.requirements && i.requirements[k] === true; }); }
    return { card: any('card'), phone: any('phone') };
  }

  /* ---------- item row ---------- */
  function badge(cls, text, ic) { return el('span', { class: 'badge ' + cls }, ic ? icon(ic) : null, text); }

  function itemEl(c, it, q, open, rel, opts) {
    rel = rel || { card: true, phone: false };
    opts = opts || {};
    var key = keyOf(c, it);
    var panelId = 'panel-' + c.id + '-' + it.id;
    var req = it.requirements || {};
    var onCatPage = function () { return current.view === 'cat' && current.cat === c; };
    var badges = el('div', { class: 'badges' });
    if (PRICING[it.pricing]) badges.appendChild(badge('price', PRICING[it.pricing]));
    if (rel.card && req.card === false) badges.appendChild(badge('ok', '카드 필요 없음', 'check'));
    else if (rel.card && req.card === true) badges.appendChild(badge('warn', '카드 필요', 'credit-card'));
    if (rel.phone && req.phone === true) badges.appendChild(badge('warn', '전화번호 필요', 'phone'));
    else if (rel.phone && req.phone === false) badges.appendChild(badge('ok', '전화번호 필요 없음', 'check'));
    if (it.openSource) badges.appendChild(badge('os', '오픈소스', 'code'));

    var specs = (it.specs || []).slice(0, 3);
    var toggle = el('button', { class: 'item-toggle', type: 'button', 'aria-expanded': open ? 'true' : 'false', 'aria-controls': panelId },
      el('span', { class: 'dot', 'aria-hidden': 'true' }), el('span', null, highlight(it.name, q)), el('span', { class: 'chev', 'aria-hidden': 'true' }, icon('chevron-down')));

    var tagList = (it.tags && it.tags.length) ? el('ul', { class: 'tags', 'aria-label': '태그' }, it.tags.map(function (t) {
      var pressed = current.view === 'cat' && current.state && current.state.t === t;
      return el('li', null, el('button', { class: 'tag', type: 'button', 'aria-pressed': pressed ? 'true' : 'false', title: '이 태그로 걸러 보기', onclick: function () {
        if (onCatPage() && current.pickTag) current.pickTag(t);
        else location.hash = '#/' + c.slug + '?t=' + encodeURIComponent(t);
      } }, highlight(t, q)));
    })) : null;

    var cmpInput = el('input', { type: 'checkbox', 'aria-label': it.name + ' 비교에 담기', onchange: function () { toggleCmp(key); } });
    var acts = el('div', { class: 'acts' },
      el('label', { class: 'act cmp' + (inCmp(key) ? ' on' : '') }, cmpInput, el('span', { class: 'box' }, icon('check')), '비교'),
      el('button', { class: 'act save' + (inSaved(key) ? ' on' : ''), type: 'button', 'aria-pressed': inSaved(key) ? 'true' : 'false', 'aria-label': it.name + ' 저장', title: '저장 (s)', onclick: function () { toggleSaved(key); } }, icon('star')));
    cmpInput.checked = inCmp(key);

    var row = el('div', { class: 'item-row' },
      el('div', { class: 'item-main' },
        opts.why ? el('p', { class: 'why' }, opts.why) : null,
        el('h3', null, toggle),
        el('p', { class: 'item-sum' }, highlight(it.summary || '', q)),
        tagList),
      specs.length ? el('dl', { class: 'specs-mini' }, specs.map(function (s) { return el('div', null, el('dt', { text: s.label }), el('dd', { text: s.value })); })) : el('div'),
      el('div', { class: 'item-side' }, badges, acts));
    var root = el('article', { class: 'item ' + colorClass(c), id: 'item-' + c.id + '-' + it.id, 'data-key': key, 'data-open': open ? 'true' : 'false' }, row);
    var wrap = null;
    function ensurePanel() {
      if (wrap) return;
      wrap = el('div', { class: 'panel-wrap' }, el('div', { class: 'panel-inner' }, panelEl(c, it, panelId)));
      root.appendChild(wrap);
    }
    function setOpen(v) {
      if (v) { ensurePanel(); void wrap.offsetHeight; }
      root.dataset.open = v ? 'true' : 'false';
      toggle.setAttribute('aria-expanded', v ? 'true' : 'false');
      if (onCatPage()) {
        current.openId = v ? it.id : null;
        setHash('/' + c.slug + (v ? '/' + it.id : ''), stateToQuery(current.state), false);
      }
    }
    toggle.addEventListener('click', function () {
      var willOpen = toggle.getAttribute('aria-expanded') !== 'true';
      if (willOpen) $$('.item[data-open="true"]').forEach(function (o) { if (o !== root) { o.dataset.open = 'false'; var t = o.querySelector('.item-toggle'); if (t) t.setAttribute('aria-expanded', 'false'); } });
      setOpen(willOpen);
    });
    if (open) ensurePanel();
    return root;
  }

  function codeBlock(code) {
    var btn = el('button', { class: 'copy', type: 'button', 'aria-label': '명령어 복사', onclick: function () { copyText(code, '명령어를 복사했어요'); } }, icon('copy'));
    return el('div', { class: 'code' }, el('pre', null, el('code', { text: code })), btn);
  }

  function panelEl(c, it, id) {
    var req = it.requirements || {};
    var left = el('div', null,
      it.description ? el('p', { class: 'desc', text: it.description }) : null,
      el('div', { class: 'lists' },
        (it.pros && it.pros.length) ? el('div', { class: 'pros' }, el('h4', { text: '장점' }), el('ul', null, it.pros.map(function (p) { return el('li', { text: p }); }))) : null,
        (it.catch && it.catch.length) ? el('div', { class: 'catch-box' }, el('h4', null, icon('triangle-alert'), '주의할 점'), el('ul', { class: 'catch' }, it.catch.map(function (p) { return el('li', { text: p }); }))) : null));

    var reqBadges = [];
    if (req.card === true) reqBadges.push(badge('warn', '카드 필요', 'credit-card')); else if (req.card === false) reqBadges.push(badge('ok', '카드 필요 없음', 'check'));
    if (req.phone === true) reqBadges.push(badge('warn', '전화번호 인증 필요', 'phone')); else if (req.phone === false) reqBadges.push(badge('ok', '전화번호 인증 없음', 'check'));
    if (req.account === true) reqBadges.push(badge('os', '가입 필요', 'user')); else if (req.account === false) reqBadges.push(badge('ok', '가입 없이 사용', 'check'));

    var right = el('div', null,
      (it.specs && it.specs.length) ? el('div', { class: 'side-block' }, el('h4', { text: '사양' }),
        el('table', { class: 'spec-table' }, el('tbody', null, it.specs.map(function (s) { return el('tr', null, el('th', { scope: 'row', text: s.label }), el('td', { text: s.value })); })))) : null,
      reqBadges.length ? el('div', { class: 'side-block' }, el('h4', { text: '가입 조건' }), el('div', { class: 'req-list' }, reqBadges)) : null,
      (it.platforms && it.platforms.length) ? el('div', { class: 'side-block' }, el('h4', { text: '플랫폼' }), el('div', { class: 'req-list' }, it.platforms.map(function (p) { return badge('os', p); }))) : null,
      it.license ? el('div', { class: 'side-block' }, el('h4', { text: '라이선스' }), el('p', { text: it.license })) : null,
      (it.links && it.links.length) ? el('div', { class: 'side-block' }, el('h4', { text: '링크' }),
        el('div', { class: 'links-list' }, it.links.filter(function (l) { return /^https?:\/\//.test(l.url); }).map(function (l) {
          return el('a', { href: l.url, target: '_blank', rel: 'noopener noreferrer' }, l.label, icon('arrow-up-right'));
        }))) : null);

    var setup = (it.setup && it.setup.length) ? el('div', { class: 'setup' }, el('h4', { text: '빠른 시작' }),
      el('ol', null, it.setup.map(function (st) { return el('li', null, el('span', { text: st.text }), st.code ? codeBlock(st.code) : null); }))) : null;

    var actions = el('div', { class: 'actions' },
      /^https?:\/\//.test(it.url || '') ? el('a', { class: 'btn', href: it.url, target: '_blank', rel: 'noopener noreferrer' }, '사이트 열기', icon('arrow-up-right')) : null,
      el('button', { class: 'btn ghost', type: 'button', onclick: function () { copyText(deepLink(c, it), '링크를 복사했어요'); } }, icon('link'), '링크 복사'),
      el('button', { class: 'btn ghost', type: 'button', onclick: function () { copyText(toMarkdown(c, it), '마크다운으로 복사했어요'); } }, icon('file-text'), '마크다운으로 복사'),
      it.checked ? el('span', { class: 'checked', text: '마지막 확인 ' + it.checked }) : null);

    return el('div', { class: 'panel', id: id }, el('div', { class: 'panel-grid' }, left, right), setup, actions);
  }

  function toMarkdown(c, it) {
    var L = [];
    var req = it.requirements || {};
    L.push('## ' + it.name + ' (' + c.name + ')');
    L.push('');
    if (it.summary) L.push(it.summary);
    L.push('');
    L.push('- 링크: ' + it.url);
    if (PRICING[it.pricing]) L.push('- 가격 유형: ' + PRICING[it.pricing]);
    if (req.card != null) L.push('- 카드: ' + (req.card ? '필요' : '필요 없음'));
    if (req.phone != null) L.push('- 전화번호 인증: ' + (req.phone ? '필요' : '필요 없음'));
    if (it.openSource) L.push('- 오픈소스' + (it.license ? ' (' + it.license + ')' : ''));
    if (it.platforms && it.platforms.length) L.push('- 플랫폼: ' + it.platforms.join(', '));
    (it.specs || []).forEach(function (s) { L.push('- ' + s.label + ': ' + s.value); });
    if (it.description) { L.push(''); L.push(it.description); }
    if (it.pros && it.pros.length) { L.push(''); L.push('### 장점'); it.pros.forEach(function (p) { L.push('- ' + p); }); }
    if (it.catch && it.catch.length) { L.push(''); L.push('### 주의할 점'); it.catch.forEach(function (p) { L.push('- ' + p); }); }
    if (it.setup && it.setup.length) {
      L.push(''); L.push('### 빠른 시작');
      it.setup.forEach(function (s, i) { L.push((i + 1) + '. ' + s.text); if (s.code) { L.push('   ```'); L.push('   ' + s.code.split('\n').join('\n   ')); L.push('   ```'); } });
    }
    L.push(''); L.push('마지막 확인 ' + (it.checked || '') + '. 출처: OpenAtlas ' + deepLink(c, it));
    return L.join('\n');
  }

  /* ---------- overlays: compare sheet + shortcuts ---------- */
  var ovl = { cur: null, last: null, map: {} };
  function buildOverlay(id, title, small) {
    var body = el('div', { class: 'ovl-body' }), foot = el('div', { class: 'ovl-foot' });
    var x = el('button', { class: 'ovl-x', type: 'button', 'data-close': '', 'aria-label': title + ' 닫기' }, icon('x'), el('span', { text: '닫기' }));
    var root = el('div', { class: 'ovl' + (small ? ' small' : ''), id: 'ovl-' + id, hidden: true },
      el('div', { class: 'ovl-backdrop', 'data-close': '' }),
      el('div', { class: 'ovl-box', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'ovl-t-' + id },
        el('div', { class: 'ovl-top' }, el('h2', { id: 'ovl-t-' + id, text: title }), x), body, foot));
    root.addEventListener('click', function (e) { if (e.target.closest('[data-close]')) hideOverlay(); });
    root.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); hideOverlay(); }
      else if (e.key === 'Tab') {
        var f = $$('button:not([disabled]), a[href], input, select, [tabindex="0"]', root).filter(function (n) { return n.offsetParent !== null; });
        if (!f.length) return;
        var first = f[0], last = f[f.length - 1];
        if (e.shiftKey && (document.activeElement === first || !root.contains(document.activeElement))) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    document.body.appendChild(root);
    var o = { id: id, root: root, body: body, foot: foot, closeBtn: x };
    ovl.map[id] = o;
    return o;
  }
  function showOverlay(o) {
    closePalette(true);
    if (ovl.cur && ovl.cur !== o) hideOverlay(true);
    if (!ovl.cur) ovl.last = document.activeElement;
    ovl.cur = o; o.root.hidden = false; document.body.classList.add('lock');
    var f = o.root.querySelector('[data-autofocus]') || o.closeBtn;
    f.focus({ preventScroll: true });
  }
  function hideOverlay(silent) {
    var o = ovl.cur; if (!o) return;
    o.root.hidden = true; ovl.cur = null; document.body.classList.remove('lock');
    if (!silent && ovl.last && ovl.last.focus && document.contains(ovl.last)) try { ovl.last.focus(); } catch (e) {}
  }

  function openCompare() {
    if (!ovl.map.cmp) buildOverlay('cmp', '비교하기');
    if (!store.cmp.length) { toast('비교할 항목을 먼저 담아 주세요'); return; }
    renderCompare();
    showOverlay(ovl.map.cmp);
  }
  function cellText(v) { return v == null || v === '' ? null : v; }
  function renderCompare() {
    var o = ovl.map.cmp;
    var entries = store.cmp.map(resolve).filter(Boolean);
    if (!entries.length) { hideOverlay(); return; }
    var tri = function (v, yes, no) { return v === true ? yes : v === false ? no : null; };
    var rows = [
      ['가격 유형', function (r) { return PRICING[r.it.pricing] || null; }],
      ['카드', function (r) { return tri(r.it.requirements && r.it.requirements.card, '필요', '필요 없음'); }],
      ['전화번호', function (r) { return tri(r.it.requirements && r.it.requirements.phone, '인증 필요', '인증 없음'); }],
      ['오픈소스', function (r) { var os = r.it.openSource === true || r.it.pricing === 'open-source'; return os ? '예' + (r.it.license ? ' (' + r.it.license + ')' : '') : (r.it.openSource === false ? '아니요' : null); }]
    ];
    var labels = [];
    entries.forEach(function (r) { (r.it.specs || []).forEach(function (s) { if (labels.indexOf(s.label) < 0) labels.push(s.label); }); });
    labels.forEach(function (lb) {
      rows.push([lb, function (r) { var s = (r.it.specs || []).find(function (x) { return x.label === lb; }); return s ? s.value : null; }]);
    });
    rows.push(['주의할 점', function (r) { return (r.it.catch && r.it.catch[0]) || null; }, 'catch']);

    var thead = el('tr', null, el('th', { scope: 'col' }, el('span', { class: 'sr-only', text: '항목' })), entries.map(function (r) {
      return el('th', { scope: 'col', class: colorClass(r.c) },
        el('div', { class: 'cmp-name' }, el('span', { class: 'dot', 'aria-hidden': 'true' }), el('a', { href: '#/' + r.c.slug + '/' + r.it.id, text: r.it.name })),
        el('div', { class: 'cmp-cat', text: r.c.name }),
        el('button', { class: 'cmp-rm', type: 'button', 'aria-label': r.it.name + ' 비교에서 빼기', onclick: function () { toggleCmp(r.key); } }, '빼기'));
    }));
    var tbody = el('tbody', null, rows.map(function (rw) {
      return el('tr', { class: rw[2] || '' }, el('th', { scope: 'row', text: rw[0] }), entries.map(function (r) {
        var v = cellText(rw[1](r));
        return v ? el('td', { text: v }) : el('td', { class: 'blank' }, el('span', { class: 'sr-only', text: '정보 없음' }));
      }));
    }));
    o.body.textContent = '';
    o.body.appendChild(el('table', { class: 'cmp-table' }, el('caption', { class: 'sr-only', text: '선택한 항목 비교표' }), el('thead', null, thead), tbody));
    o.foot.textContent = '';
    o.foot.append(
      el('button', { class: 'btn ghost', type: 'button', onclick: function () { copyText(shareUrl(), '비교 링크를 복사했어요'); } }, icon('link'), '비교 링크 복사'),
      el('button', { class: 'btn ghost', type: 'button', onclick: function () { store.cmp = []; storeChanged(); } }, '모두 빼기'));
  }

  function openShortcuts() {
    if (!ovl.map.kb) {
      var o = buildOverlay('kb', '단축키', true);
      var items = [['검색 열기', ['/']], ['다음 항목', ['j']], ['이전 항목', ['k']], ['항목 열고 닫기', ['o']], ['저장하기', ['s']], ['비교에 담기', ['c']], ['단축키 보기', ['?']], ['닫기', ['Esc']]];
      o.body.appendChild(el('dl', { class: 'kb-list' }, items.map(function (x) { return el('div', null, el('dt', null, x[1].map(function (k) { return el('kbd', { text: k }); })), el('dd', { text: x[0] })); })));
      o.body.appendChild(el('p', { class: 'hero-ctx', style: 'padding:0 20px 20px;font-size:14px' }, '입력창에 글을 쓰는 중에는 단축키가 동작하지 않아요.'));
    }
    showOverlay(ovl.map.kb);
  }

  /* ---------- compare tray + saved link ---------- */
  function renderTray() {
    var t = document.getElementById('tray'); if (!t) return;
    var entries = store.cmp.map(resolve).filter(Boolean);
    document.body.classList.toggle('has-tray', entries.length > 0);
    t.hidden = !entries.length;
    var names = t.querySelector('.tray-names'), cnt = t.querySelector('.tray-count'), go = t.querySelector('.tray-go');
    names.textContent = '';
    entries.forEach(function (r) {
      names.appendChild(el('span', { class: 'tray-chip' }, el('span', { text: r.it.name }),
        el('button', { type: 'button', 'aria-label': r.it.name + ' 비교에서 빼기', onclick: function () { toggleCmp(r.key); } }, icon('x'))));
    });
    cnt.textContent = ''; cnt.append(el('b', { text: entries.length }), '/' + MAX_CMP + '개 담았어요');
    go.disabled = entries.length < 2;
    go.title = entries.length < 2 ? '2개 이상 담으면 비교할 수 있어요' : '';
  }
  function renderSavedLink() {
    var a = document.getElementById('saved-link'); if (!a) return;
    var n = store.saved.length;
    a.hidden = !n;
    a.textContent = '';
    a.append(icon('star'), el('span', { class: 'n', text: n }));
    a.setAttribute('aria-label', '저장한 항목 ' + n + '개');
  }

  /* ---------- header nav & footer ---------- */
  var navUi = { openBtn: null };
  function closeNav(restoreFocus) {
    var btn = navUi.openBtn;
    $$('#cat-nav [aria-expanded="true"]').forEach(function (b) {
      b.setAttribute('aria-expanded', 'false');
      var m = document.getElementById(b.getAttribute('aria-controls')); if (m) m.hidden = true;
    });
    document.body.classList.remove('sheet-open');
    navUi.openBtn = null;
    if (restoreFocus && btn) btn.focus();
  }
  function openNav(btn) {
    closeNav();
    btn.setAttribute('aria-expanded', 'true');
    document.getElementById(btn.getAttribute('aria-controls')).hidden = false;
    if (btn.id === 'cat-toggle') document.body.classList.add('sheet-open');
    navUi.openBtn = btn;
  }
  function navLink(c) {
    var n = itemsOf(c).length;
    return el('li', null, el('a', { class: 'nav-link ' + colorClass(c) + (n ? '' : ' is-empty'), href: '#/' + c.slug, 'data-cat': c.id },
      el('span', { class: 'dot', 'aria-hidden': 'true' }), el('span', { class: 'nm', text: c.name }), n ? el('span', { class: 'n-badge', text: n, 'aria-label': n + '개 항목' }) : el('span', { class: 'n-badge', text: '준비 중' })));
  }
  function buildNav() {
    var nav = document.getElementById('cat-nav');
    nav.textContent = '';
    var groups = sectionGroups();
    var desk = el('div', { class: 'sec-nav' });
    groups.forEach(function (g) {
      var mid = 'secmenu-' + g.id;
      var btn = el('button', { class: 'sec-btn', type: 'button', 'data-sec': g.id, 'aria-expanded': 'false', 'aria-controls': mid }, g.name, el('span', { class: 'chev' }, icon('chevron-down')));
      var menu = el('div', { class: 'sec-menu', id: mid, hidden: true, role: 'group', 'aria-label': g.name + ' 분류' }, el('ul', null, g.cats.map(navLink)));
      desk.appendChild(el('div', { class: 'sec' }, btn, menu));
      btn.addEventListener('click', function () { btn.getAttribute('aria-expanded') === 'true' ? closeNav() : openNav(btn); });
      btn.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowDown') { e.preventDefault(); if (btn.getAttribute('aria-expanded') !== 'true') openNav(btn); var f = menu.querySelector('a'); if (f) f.focus(); }
      });
      menu.addEventListener('keydown', function (e) {
        var links = $$('a', menu), i = links.indexOf(document.activeElement);
        if (e.key === 'ArrowDown') { e.preventDefault(); links[(i + 1) % links.length].focus(); }
        else if (e.key === 'ArrowUp') { e.preventDefault(); links[(i - 1 + links.length) % links.length].focus(); }
        else if (e.key === 'Home') { e.preventDefault(); links[0].focus(); }
        else if (e.key === 'End') { e.preventDefault(); links[links.length - 1].focus(); }
      });
    });
    var tog = el('button', { class: 'cat-toggle', id: 'cat-toggle', type: 'button', 'aria-expanded': 'false', 'aria-controls': 'cat-sheet' }, el('span', { class: 'si' }, icon('layout-grid')), '분류');
    var sheet = el('div', { class: 'cat-sheet', id: 'cat-sheet', hidden: true, role: 'group', 'aria-label': '전체 분류' },
      groups.map(function (g) {
        return el('section', { class: 'sheet-sec', 'data-sec': g.id },
          el('h2', { class: 'sheet-h' }, el('span', { text: g.name }), g.nameEn && g.nameEn !== g.name ? el('span', { class: 'en', text: g.nameEn }) : null),
          el('ul', { class: 'sheet-list' }, g.cats.map(navLink)));
      }));
    tog.addEventListener('click', function () { tog.getAttribute('aria-expanded') === 'true' ? closeNav() : openNav(tog); });
    nav.append(desk, tog, sheet);
    document.addEventListener('pointerdown', function (e) {
      if (navUi.openBtn && !e.target.closest('#cat-nav') && !e.target.closest('#cat-toggle')) closeNav();
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && navUi.openBtn) { e.preventDefault(); closeNav(true); } });
    nav.addEventListener('focusout', function (e) { if (navUi.openBtn && e.relatedTarget && !nav.contains(e.relatedTarget)) closeNav(); });
    nav.addEventListener('click', function (e) { if (e.target.closest('a')) closeNav(); });
    var mq = window.matchMedia('(min-width: 900px)');
    var onMq = function () { closeNav(); };
    if (mq.addEventListener) mq.addEventListener('change', onMq); else if (mq.addListener) mq.addListener(onMq);
  }
  function buildChrome() {
    buildNav();
    document.getElementById('foot-checked').textContent = '데이터 마지막 확인 ' + latestChecked();
    var mac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent || '');
    document.getElementById('kbd-hint').textContent = mac ? '⌘K' : 'Ctrl K';
    hydrateStaticIcons(document);
    document.getElementById('search-open').addEventListener('click', function () { openPalette(); });
    var kb = document.getElementById('kb-open'); if (kb) kb.addEventListener('click', openShortcuts);
    var tray = document.getElementById('tray');
    tray.querySelector('.tray-go').addEventListener('click', openCompare);
    tray.querySelector('.tray-clear').addEventListener('click', function () { store.cmp = []; storeChanged(); });
    renderTray(); renderSavedLink();
  }

  /* ---------- search palette ---------- */
  var pal = { open: false, results: [], sel: -1, last: null };
  var $pal, $pin, $plist, $pstat;

  function paletteSearch(q) {
    var hits = quickHits(q, 40);
    // group by category; categories ordered by their best hit, relevance order within
    var groups = [], byCat = {};
    hits.forEach(function (h) {
      if (!byCat[h.category]) { byCat[h.category] = { c: catById(h.category), items: [] }; groups.push(byCat[h.category]); }
      if (byCat[h.category].items.length < 8) byCat[h.category].items.push(h);
    });
    return groups.filter(function (g) { return g.c; });
  }
  function renderPalette() {
    var q = $pin.value;
    $plist.textContent = '';
    pal.results = []; pal.sel = -1;
    var groups = paletteSearch(q);
    if (!q.trim()) {
      $plist.appendChild(el('div', { class: 'p-head' }, '분류로 바로 가기'));
      CATS.forEach(function (c) { addPaletteRow({ kind: 'cat', c: c }, c, null); });
      $pstat.textContent = '';
    } else if (!groups.length) {
      $plist.appendChild(el('p', { class: 'p-hint' }, '“' + q.trim() + '”에 맞는 항목이 없어요. 영문 이름이나 태그로 다시 찾아 보세요.'));
      $pstat.textContent = '검색 결과가 없어요';
    } else {
      var n = 0;
      groups.forEach(function (g) {
        $plist.appendChild(el('div', { class: 'p-head ' + colorClass(g.c) }, el('span', { class: 'dot' }), g.c.name));
        g.items.forEach(function (it) { addPaletteRow({ kind: 'item', c: g.c, it: it }, g.c, it, q); n++; });
      });
      $pstat.textContent = n + '개 찾았어요';
    }
    if (pal.results.length) selectRow(0);
  }
  function addPaletteRow(r, c, it, q) {
    var idx = pal.results.length;
    var row = el('div', { class: 'p-item ' + colorClass(c), role: 'option', id: 'pr-' + idx, 'aria-selected': 'false' },
      el('span', { class: 'dot', 'aria-hidden': 'true' }),
      el('div', { class: 'p-text' },
        el('div', { class: 'p-name' }, it ? highlight(it.name, q) : c.name),
        el('div', { class: 'p-sum' }, it ? (it.summary || '') : (itemsOf(c).length ? itemsOf(c).length + '개 항목' : '준비 중'))));
    row.addEventListener('mousemove', function () { if (pal.sel !== idx) selectRow(idx, true); });
    row.addEventListener('click', function () { go(r); });
    r.node = row; pal.results.push(r);
    $plist.appendChild(row);
  }
  function selectRow(i, noScroll) {
    if (!pal.results.length) return;
    i = (i + pal.results.length) % pal.results.length;
    if (pal.sel >= 0 && pal.results[pal.sel]) pal.results[pal.sel].node.setAttribute('aria-selected', 'false');
    pal.sel = i;
    var n = pal.results[i].node;
    n.setAttribute('aria-selected', 'true');
    $pin.setAttribute('aria-activedescendant', n.id);
    if (!noScroll) n.scrollIntoView({ block: 'nearest' });
  }
  function go(r) {
    closePalette();
    location.hash = r.kind === 'item' ? '#/' + r.c.slug + '/' + r.it.id : '#/' + r.c.slug;
  }
  function openPalette() {
    if (pal.open) return;
    hideOverlay(true);
    pal.open = true; pal.last = document.activeElement;
    $pal.hidden = false; document.body.classList.add('lock');
    $pin.value = ''; renderPalette();
    $pin.focus();
  }
  function closePalette(silent) {
    if (!pal.open) return;
    pal.open = false; $pal.hidden = true; document.body.classList.remove('lock');
    if (!silent && pal.last && pal.last.focus) try { pal.last.focus(); } catch (e) {}
  }
  function isTyping() {
    var a = document.activeElement; if (!a) return false;
    if (a.isContentEditable || a.tagName === 'TEXTAREA' || a.tagName === 'SELECT') return true;
    return a.tagName === 'INPUT' && !/^(checkbox|radio|button|submit|reset)$/.test(a.type);
  }
  function focusItem(delta) {
    var items = $$('.item');
    if (!items.length) return;
    var cur = items.findIndex(function (n) { return n.contains(document.activeElement); });
    var next;
    if (cur < 0) {
      // start from the first row below the sticky bars
      var top = (parseInt(getComputedStyle(document.documentElement).getPropertyValue('--hdr'), 10) || 56) + 8;
      var firstVisible = items.findIndex(function (n) { return n.getBoundingClientRect().bottom > top + 60; });
      next = delta > 0 ? Math.max(firstVisible, 0) : Math.max(firstVisible - 1, 0);
    } else next = Math.min(Math.max(cur + delta, 0), items.length - 1);
    var t = items[next].querySelector('.item-toggle');
    if (t) { t.focus({ preventScroll: true }); items[next].scrollIntoView({ block: 'nearest', behavior: reduceMotion() ? 'auto' : 'smooth' }); }
  }
  function initPalette() {
    $pal = document.getElementById('palette'); $pin = document.getElementById('palette-input');
    $plist = document.getElementById('palette-list'); $pstat = document.getElementById('palette-status');
    $pal.addEventListener('click', function (e) { if (e.target.closest('[data-close]')) closePalette(); });
    var t;
    $pin.addEventListener('input', function () { clearTimeout(t); t = setTimeout(renderPalette, 60); });
    $pal.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown') { e.preventDefault(); selectRow(pal.sel + 1); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); selectRow(pal.sel - 1); }
      else if (e.key === 'Enter') { if (pal.results[pal.sel]) { e.preventDefault(); go(pal.results[pal.sel]); } }
      else if (e.key === 'Escape') { e.preventDefault(); closePalette(); }
      else if (e.key === 'Tab') { // focus trap
        var f = $$('input, button', $pal).filter(function (x) { return x.offsetParent !== null; });
        if (!f.length) return;
        var first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    document.addEventListener('keydown', function (e) {
      if ((e.key === 'k' || e.key === 'K') && (e.metaKey || e.ctrlKey)) { e.preventDefault(); pal.open ? closePalette() : openPalette(); return; }
      if (e.metaKey || e.ctrlKey || e.altKey || e.defaultPrevented || pal.open || ovl.cur || isTyping()) return;
      var k = e.key;
      if (k === '/') {
        e.preventDefault();
        var hq = document.getElementById('hero-q');
        if (hq) { hq.focus(); hq.select(); } else openPalette();
      } else if (k === '?') { e.preventDefault(); openShortcuts(); }
      else if (k === 'j') { e.preventDefault(); focusItem(1); }
      else if (k === 'k') { e.preventDefault(); focusItem(-1); }
      else if (k === 'o' || k === 's' || k === 'c') {
        var row = document.activeElement && document.activeElement.closest && document.activeElement.closest('.item');
        if (!row) return;
        e.preventDefault();
        if (k === 'o') row.querySelector('.item-toggle').click();
        else if (k === 's') toggleSaved(row.getAttribute('data-key'));
        else toggleCmp(row.getAttribute('data-key'));
      }
    });
  }

  /* ---------- boot ---------- */
  function boot() {
    loadStore();
    // buildChrome needs the tray element
    var tray = el('div', { class: 'tray', id: 'tray', hidden: true, role: 'region', 'aria-label': '비교할 항목' },
      el('div', { class: 'wrap tray-in' },
        el('p', { class: 'tray-count', 'aria-live': 'polite' }),
        el('div', { class: 'tray-names' }),
        el('button', { class: 'tray-go', type: 'button' }, '비교 보기'),
        el('button', { class: 'tray-clear', type: 'button' }, '비우기')));
    document.body.appendChild(tray);
    buildChrome();
    initPalette();
    window.addEventListener('hashchange', route);
    route();
  }
  boot();
})();
