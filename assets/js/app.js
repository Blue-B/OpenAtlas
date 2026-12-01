/* OpenAtlas front end. Vanilla ES2020, hash routing, no build step. */
(function () {
  'use strict';

  var A = window.OpenAtlas || { categories: [], items: {}, all: function () { return []; } };
  var CATS = A.categories || [];
  var $main = document.getElementById('main');
  var BASE_TITLE = 'OpenAtlas';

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
  function pascal(s) { return s.replace(/(^|-)(\w)/g, function (_, __, c) { return c.toUpperCase(); }); }
  var ICON_FALLBACK = { 'message-square-lock': 'MessageSquare', 'house': 'Home', 'key-round': 'Key', 'at-sign': 'AtSign', 'shield': 'Shield', 'compass': 'Compass' };
  function icon(name) {
    var wrap = el('span', { class: 'ic', 'aria-hidden': 'true' });
    wrap.style.display = 'inline-flex';
    try {
      var L = window.lucide, key = pascal(name), node = L && L.icons && (L.icons[key] || L.icons[ICON_FALLBACK[name]]);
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
  function latestChecked() {
    var m = '';
    allItems().forEach(function (i) { if (i.checked && i.checked > m) m = i.checked; });
    return m || '2026-11';
  }
  function deepLink(c, it) { return location.origin + location.pathname + '#/' + c.slug + '/' + it.id; }

  function toast(msg) {
    var t = document.getElementById('toast');
    t.textContent = msg; t.classList.add('show');
    clearTimeout(toast._t); toast._t = setTimeout(function () { t.classList.remove('show'); }, 1800);
  }
  function copyText(text, msg) {
    var done = function () { toast(msg || '복사했습니다'); };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(done, function () { legacyCopy(text) ? done() : toast('복사하지 못했습니다'); });
    } else { legacyCopy(text) ? done() : toast('복사하지 못했습니다'); }
  }
  function legacyCopy(text) {
    var ta = el('textarea', { 'aria-hidden': 'true', readonly: true });
    ta.value = text; ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0';
    document.body.appendChild(ta); ta.select();
    var ok = false; try { ok = document.execCommand('copy'); } catch (e) {}
    ta.remove(); return ok;
  }

  /* ---------- deterministic contour art (SVG paths) ---------- */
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
  function contourSVG(seed, rings, cls, style) {
    var svg = svgNS('svg', { viewBox: '0 0 400 400', 'aria-hidden': 'true', focusable: 'false', preserveAspectRatio: 'xMidYMid slice' });
    if (cls) svg.setAttribute('class', cls);
    contourPaths(seed, rings, 200, 200, 22, 17).forEach(function (d, i) {
      var p = svgNS('path', { d: d, pathLength: '1' });
      p.style.setProperty('--k', i);
      svg.appendChild(p);
    });
    return svg;
  }

  /* ---------- routing ---------- */
  function parseHash() {
    var h = location.hash.replace(/^#/, '') || '/';
    var q = '', qi = h.indexOf('?');
    if (qi >= 0) { q = h.slice(qi + 1); h = h.slice(0, qi); }
    var segs = h.split('/').filter(Boolean).map(function (s) { try { return decodeURIComponent(s); } catch (e) { return s; } });
    return { segs: segs, query: new URLSearchParams(q) };
  }
  function setHash(path, params, push) {
    var qs = params && params.toString();
    var url = location.pathname + location.search + '#' + path + (qs ? '?' + qs : '');
    if (push) history.pushState(null, '', url); else history.replaceState(null, '', url);
  }

  var current = { cat: null, state: null, openId: null };
  var firstRender = true;

  function route() {
    var r = parseHash();
    closePalette(true);
    if (!r.segs.length) return renderHome();
    var c = catByKey(r.segs[0]);
    if (!c) return renderMissing();
    renderCategory(c, r.query, r.segs[1] || null);
  }

  function setTitle(t) { document.title = t ? t + ' | ' + BASE_TITLE : BASE_TITLE + ' | 무료·프라이버시 도구 색인'; }
  function updateNav(active) {
    document.querySelectorAll('#cat-nav a').forEach(function (a) {
      if (active && a.dataset.cat === active.id) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    var sec = active && sectionOf(active);
    document.querySelectorAll('#cat-nav [data-sec]').forEach(function (n) {
      n.classList.toggle('is-active', !!sec && n.getAttribute('data-sec') === sec.id);
    });
    closeNav();
  }
  function afterRender(keepScroll) {
    if (!keepScroll) window.scrollTo(0, 0);
    if (!firstRender) $main.focus({ preventScroll: true });
    firstRender = false;
  }

  /* ---------- home ---------- */
  function renderHome() {
    current = { cat: null, state: null, openId: null };
    setTitle(''); updateNav(null);
    var total = allItems().length;
    var cardFree = allItems().filter(function (i) { return i.requirements && i.requirements.card === false; }).length;
    $main.textContent = '';

    var heroBg = el('div', { class: 'hero-bg', 'aria-hidden': 'true' });
    heroBg.appendChild(contourSVG(11, 16));
    var hero = el('section', { class: 'hero', 'aria-labelledby': 'h1' },
      heroBg,
      el('div', { class: 'wrap hero-in' },
        el('h1', { id: 'h1', text: '‘무료’ 뒤에 붙은 조건까지 적어 둔 색인' }),
        el('p', { class: 'lead' }, '서버와 클라우드, AI, 메신저·VPN·비밀번호 관리자까지, 지금 실제로 쓸 수 있는 무료·오픈소스 도구를 공식 문서 기준으로 모았습니다. ',
          el('strong', { text: '카드 등록이 필요한지, 유휴 시 회수되는지, 어디까지 무료인지' }), '를 설명보다 앞에 둡니다.'),
        el('div', { class: 'hero-meta' },
          el('p', { class: 'hero-count' }, el('b', { text: total }), '개 항목, ' + sectionGroups().length + '개 영역 ' + CATS.length + '개 분류. 카드 없이 시작할 수 있는 항목은 ', el('b', { text: cardFree }), '개입니다. 마지막 확인 ' + latestChecked() + '.'),
          el('a', { class: 'btn', href: '#index' , onclick: function (e) { e.preventDefault(); document.getElementById('index').scrollIntoView({ behavior: reduceMotion() ? 'auto' : 'smooth' }); } }, '분류 둘러보기'),
          el('button', { class: 'btn ghost', type: 'button', onclick: function () { openPalette(); } }, '전체 검색')
        )
      )
    );

    var map = el('div', { class: 'map-all' });
    var gi = 0;
    sectionGroups().forEach(function (g, si) {
      var letter = String.fromCharCode(65 + si), n = g.cats.length;
      var cols = n <= 4 ? Math.max(n, 1) : (n % 3 === 0 ? 3 : 4);
      var sum = g.cats.reduce(function (a, c) { return a + itemsOf(c).length; }, 0);
      var grid = el('div', { class: 'map reveal', style: '--cols:' + cols });
      g.cats.forEach(function (c, i) {
        var list = itemsOf(c);
        var bg = el('div', { class: 'region-bg', 'aria-hidden': 'true' });
        bg.appendChild(contourSVG(31 + gi * 17, 11));
        grid.appendChild(el('a', { class: 'region ' + colorClass(c), href: '#/' + c.slug, style: '--i:' + gi },
          bg,
          el('div', { class: 'region-top' },
            el('span', { class: 'region-pin' }, el('span', { class: 'pin' }), icon(c.icon)),
            el('span', { class: 'region-sheet', text: letter + (i + 1) })
          ),
          el('h3', { text: c.name }),
          el('p', { class: 'en', text: c.nameEn }),
          el('p', { class: 'region-count' }, el('b', { text: list.length }), el('span', { text: '개 항목' })),
          el('ul', { class: 'region-groups', 'aria-label': c.name + ' 하위 분류' }, (c.groups || []).map(function (gr) { return el('li', { text: gr.name }); }))
        ));
        gi++;
      });
      map.appendChild(el('section', { class: 'map-sec', 'aria-labelledby': 'ms-' + g.id },
        el('div', { class: 'map-sec-h' },
          el('span', { class: 'code', 'aria-hidden': 'true', text: letter }),
          el('h3', { id: 'ms-' + g.id, text: g.name }),
          g.nameEn && g.nameEn !== g.name ? el('span', { class: 'en', text: g.nameEn }) : null,
          el('span', { class: 'meta', text: n + '개 분류, ' + sum + '개 항목' })),
        grid));
    });

    var feats = [];
    CATS.forEach(function (c) {
      itemsOf(c).filter(function (x) { return x.featured; }).slice(0, 2).forEach(function (x) { feats.push({ c: c, it: x }); });
    });
    feats = feats.slice(0, 10);
    var featList = feats.length ? el('div', { class: 'feat-list' }, feats.map(function (f) {
      return el('a', { class: 'feat-row ' + colorClass(f.c), href: '#/' + f.c.slug + '/' + f.it.id },
        el('span', { class: 'feat-name' }, el('span', { class: 'dot' }), f.it.name),
        el('span', { class: 'feat-sum', text: f.it.summary || '' }),
        el('span', { class: 'feat-cat', text: f.c.name }));
    })) : el('p', { class: 'section-note', text: '추천 항목을 준비 중입니다.' });

    var method = el('div', { class: 'method' },
      el('div', null, el('h3', { text: '공식 문서만 근거로 씁니다' }), el('p', { text: '요금 페이지, 약관, 공식 문서에서 확인한 수치만 적습니다. 확실하지 않은 값은 비워 둡니다. 항목마다 확인한 달을 표시합니다.' })),
      el('div', null, el('h3', { text: '함정을 먼저 보여 줍니다' }), el('p', { text: '유휴 인스턴스 회수, 지역 제한, 체험판 만료, 카드 인증 같은 조건을 “주의할 점”으로 따로 적습니다. 좋은 점만 나열하지 않습니다.' })),
      el('div', null, el('h3', { text: '광고와 레퍼럴이 없습니다' }), el('p', { text: '제휴 링크나 추천 코드를 넣지 않습니다. 순서는 추천 여부와 이름, 확인 시점으로만 바뀝니다. 잘못된 정보는 GitHub에서 알려 주세요.' })));

    $main.append(hero,
      el('div', { class: 'wrap' },
        el('section', { class: 'section', id: 'index', 'aria-labelledby': 'h-index' },
          el('div', { class: 'section-h' }, el('h2', { id: 'h-index', text: '분류 색인' }), el('p', { text: '영역을 누르면 해당 분류의 전체 목록으로 이동합니다.' })), map),
        el('section', { class: 'section', 'aria-labelledby': 'h-feat' },
          el('div', { class: 'section-h' }, el('h2', { id: 'h-feat', text: '이번 달 추천' }), el('p', { text: '분류마다 먼저 살펴볼 만한 항목입니다.' })), featList),
        el('section', { class: 'section', 'aria-labelledby': 'h-method' },
          el('div', { class: 'section-h' }, el('h2', { id: 'h-method', text: '어떻게 고르고 확인하나요' })), method),
        el('div', { class: 'home-end' })
      ));
    afterRender();
  }

  function reduceMotion() { return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches; }

  function renderMissing() {
    current = { cat: null, state: null, openId: null };
    setTitle('페이지를 찾을 수 없음'); updateNav(null);
    $main.textContent = '';
    $main.appendChild(el('div', { class: 'wrap missing' }, el('h1', { text: '없는 주소입니다' }), el('p', { text: '분류 이름이나 항목 주소가 바뀌었을 수 있습니다.' }), el('p', null, el('a', { class: 'btn', href: '#/' }, '첫 화면으로'))));
    afterRender();
  }

  /* ---------- category page ---------- */
  function defaultState() { return { g: 'all', card: false, phone: false, os: false, feat: false, q: '', sort: 'rec' }; }
  function stateFromQuery(qp) {
    var s = defaultState();
    if (qp.get('g')) s.g = qp.get('g');
    s.card = qp.get('card') === '0';
    s.phone = qp.get('phone') === '0';
    s.os = qp.get('os') === '1';
    s.feat = qp.get('feat') === '1';
    s.q = qp.get('q') || '';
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
    current = { cat: c, state: s, openId: openId, fuse: fuse };
    setTitle(c.name + ' (' + c.nameEn + ')'); updateNav(c);

    var total = list0.length;
    var noCard = list0.filter(function (i) { return i.requirements && i.requirements.card === false; }).length;
    var noPhone = list0.filter(function (i) { return i.requirements && i.requirements.phone === false; }).length;
    var rel = reqRelevance(list0);
    if (!rel.card) s.card = false;
    if (!rel.phone) s.phone = false;

    var head = el('header', { class: 'cat-head ' + colorClass(c) },
      el('nav', { class: 'crumb', 'aria-label': '현재 위치' }, el('a', { href: '#/' }, 'OpenAtlas'), el('span', { 'aria-hidden': 'true', text: '/' }), el('span', { text: c.name })),
      el('div', { class: 'cat-title' }, el('span', { class: 'swatch', 'aria-hidden': 'true' }), el('h1', { text: c.name }), el('span', { class: 'en', text: c.nameEn })),
      el('p', { class: 'cat-blurb', text: c.blurb }),
      el('p', { class: 'cat-stats' }, el('span', null, el('b', { text: total }), '개 항목'), rel.card ? el('span', null, el('b', { text: noCard }), '개 카드 불필요') : null, rel.phone ? el('span', null, el('b', { text: noPhone }), '개 전화번호 불필요') : null),
      c.id === 'uncensored-ai' ? el('p', { class: 'notice', role: 'note' }, el('strong', { text: '이용 전에 확인하세요. ' }),
        '이 분류의 모델과 서비스는 안전 필터를 줄였거나 없앤 것입니다. 결과물이 부정확하거나 불쾌할 수 있고, 합법적인 범위에서 쓸 책임은 사용자에게 있습니다. 이 사이트는 정보만 정리합니다.') : null
    );

    // filter bar
    var groupBar = el('div', { class: 'f-groups' }, el('div', { class: 'f-row', role: 'group', 'aria-label': '하위 분류' }));
    var toggles = el('div', { class: 'f-row', role: 'group', 'aria-label': '조건' });
    var searchInput = el('input', { type: 'search', id: 'cat-q', placeholder: c.name + ' 안에서 검색', 'aria-label': c.name + ' 안에서 검색', autocomplete: 'off', value: s.q });
    var sortSel = el('select', { id: 'cat-sort', 'aria-label': '정렬' }, Object.keys(SORTS).map(function (k) { return el('option', { value: k, selected: k === s.sort }, SORTS[k]); }));
    var count = el('p', { class: 'f-count', 'aria-live': 'polite', 'aria-atomic': 'true' });
    var tools = el('div', { class: 'f-tools' },
      el('div', { class: 'f-search' }, el('span', { class: 'si' }, icon('search')), searchInput),
      toggles,
      el('label', { class: 'f-sort' }, '정렬', sortSel),
      count);
    var filters = el('div', { class: 'filters' }, el('div', { class: 'wrap' }, groupBar, tools));
    var itemsWrap = el('div', { class: 'wrap items ' + colorClass(c) });

    function pill(label, pressed, on, n) {
      var b = el('button', { class: 'pill', type: 'button', 'aria-pressed': pressed ? 'true' : 'false', onclick: on }, label, n != null ? el('span', { class: 'n', text: n }) : null);
      return b;
    }
    function refreshBars() {
      var gr = groupBar.firstChild; gr.textContent = '';
      gr.appendChild(pill('전체', s.g === 'all', function () { s.g = 'all'; apply(); }, total));
      c.groups.forEach(function (g) {
        var n = list0.filter(function (i) { return i.group === g.id; }).length;
        if (!n && s.g !== g.id) return;
        gr.appendChild(pill(g.name, s.g === g.id, function () { s.g = g.id; apply(); }, n));
      });
      toggles.textContent = '';
      append(toggles, [
        rel.card ? pill('카드 불필요', s.card, function () { s.card = !s.card; apply(); }) : null,
        rel.phone ? pill('전화번호 불필요', s.phone, function () { s.phone = !s.phone; apply(); }) : null,
        pill('오픈소스', s.os, function () { s.os = !s.os; apply(); }),
        pill('추천', s.feat, function () { s.feat = !s.feat; apply(); })]);
    }
    function apply(opts) {
      opts = opts || {};
      refreshBars();
      var shown = filterItems(c, s, fuse);
      count.textContent = '';
      count.append(el('b', { text: shown.length }), '개');
      renderList(shown);
      var p = stateToQuery(s);
      setHash('/' + c.slug + (current.openId ? '/' + current.openId : ''), p, false);
      if (opts.keepFocus) return;
    }
    function renderList(shown) {
      itemsWrap.textContent = '';
      if (!shown.length) {
        itemsWrap.appendChild(el('div', { class: 'empty' },
          el('h2', { text: total ? '조건에 맞는 항목이 없습니다' : '아직 등록된 항목이 없습니다' }),
          el('p', { text: total ? '필터를 줄이거나 검색어를 바꿔 보세요. 카드 불필요와 오픈소스를 함께 켜면 결과가 크게 줄어듭니다.' : '이 분류는 준비 중입니다. 항목 추가는 GitHub의 CONTRIBUTING.md를 참고하세요.' }),
          total ? el('button', { class: 'btn ghost', type: 'button', onclick: function () { Object.assign(s, defaultState()); searchInput.value = ''; sortSel.value = 'rec'; apply(); } }, '필터 초기화') : null));
        return;
      }
      shown.forEach(function (it) { itemsWrap.appendChild(itemEl(c, it, s.q, it.id === current.openId, rel)); });
    }

    var qTimer;
    searchInput.addEventListener('input', function () { clearTimeout(qTimer); qTimer = setTimeout(function () { s.q = searchInput.value; apply({ keepFocus: true }); }, 120); });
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

  function itemEl(c, it, q, open, rel) {
    rel = rel || { card: true, phone: false };
    var panelId = 'panel-' + c.id + '-' + it.id;
    var req = it.requirements || {};
    var badges = el('div', { class: 'badges' });
    if (PRICING[it.pricing]) badges.appendChild(badge('price', PRICING[it.pricing]));
    if (rel.card && req.card === false) badges.appendChild(badge('ok', '카드 불필요', 'check'));
    else if (rel.card && req.card === true) badges.appendChild(badge('warn', '카드 필요', 'credit-card'));
    if (rel.phone && req.phone === true) badges.appendChild(badge('warn', '전화번호 필요', 'phone'));
    else if (rel.phone && req.phone === false) badges.appendChild(badge('ok', '전화번호 불필요', 'check'));
    if (it.openSource) badges.appendChild(badge('os', '오픈소스', 'code'));

    var specs = (it.specs || []).slice(0, 3);
    var toggle = el('button', { class: 'item-toggle', type: 'button', 'aria-expanded': open ? 'true' : 'false', 'aria-controls': panelId },
      el('span', { class: 'dot', 'aria-hidden': 'true' }), el('span', null, highlight(it.name, q)), el('span', { class: 'chev', 'aria-hidden': 'true' }, icon('chevron-down')));
    var row = el('div', { class: 'item-row' },
      el('div', { class: 'item-main' },
        el('h3', null, toggle),
        el('p', { class: 'item-sum' }, highlight(it.summary || '', q)),
        (it.tags && it.tags.length) ? el('ul', { class: 'tags', 'aria-label': '태그' }, it.tags.map(function (t) { return el('li', { class: 'tag' }, highlight(t, q)); })) : null),
      specs.length ? el('dl', { class: 'specs-mini' }, specs.map(function (s) { return el('div', null, el('dt', { text: s.label }), el('dd', { text: s.value })); })) : el('div'),
      badges);
    var root = el('article', { class: 'item ' + colorClass(c), id: 'item-' + c.id + '-' + it.id, 'data-open': open ? 'true' : 'false' }, row);
    var panel = null;
    function setOpen(v) {
      root.dataset.open = v ? 'true' : 'false';
      toggle.setAttribute('aria-expanded', v ? 'true' : 'false');
      if (v && !panel) { panel = panelEl(c, it, panelId); root.appendChild(panel); }
      if (panel) panel.hidden = !v;
      current.openId = v ? it.id : null;
      setHash('/' + c.slug + (v ? '/' + it.id : ''), stateToQuery(current.state), false);
    }
    toggle.addEventListener('click', function () {
      var willOpen = toggle.getAttribute('aria-expanded') !== 'true';
      if (willOpen) document.querySelectorAll('.item[data-open="true"]').forEach(function (o) { if (o !== root) { o.dataset.open = 'false'; var t = o.querySelector('.item-toggle'); if (t) t.setAttribute('aria-expanded', 'false'); var p = o.querySelector('.panel'); if (p) p.hidden = true; } });
      setOpen(willOpen);
    });
    if (open) { panel = panelEl(c, it, panelId); root.appendChild(panel); }
    return root;
  }

  function codeBlock(code) {
    var btn = el('button', { class: 'copy', type: 'button', 'aria-label': '명령어 복사', onclick: function () { copyText(code, '명령어를 복사했습니다'); } }, icon('copy'));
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
    if (req.card === true) reqBadges.push(badge('warn', '카드 필요', 'credit-card')); else if (req.card === false) reqBadges.push(badge('ok', '카드 불필요', 'check'));
    if (req.phone === true) reqBadges.push(badge('warn', '전화번호 인증', 'phone')); else if (req.phone === false) reqBadges.push(badge('ok', '전화번호 불필요', 'check'));
    if (req.account === true) reqBadges.push(badge('os', '가입 필요', 'user')); else if (req.account === false) reqBadges.push(badge('ok', '가입 불필요', 'check'));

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
      el('button', { class: 'btn ghost', type: 'button', onclick: function () { copyText(deepLink(c, it), '링크를 복사했습니다'); } }, icon('link'), '링크 복사'),
      el('button', { class: 'btn ghost', type: 'button', onclick: function () { copyText(toMarkdown(c, it), '마크다운을 복사했습니다'); } }, icon('file-text'), '마크다운으로 복사'),
      it.checked ? el('span', { class: 'checked', text: '확인: ' + it.checked }) : null);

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
    if (req.card != null) L.push('- 카드: ' + (req.card ? '필요' : '불필요'));
    if (req.phone != null) L.push('- 전화번호 인증: ' + (req.phone ? '필요' : '불필요'));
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
    L.push(''); L.push('확인: ' + (it.checked || '') + ' · 출처: OpenAtlas ' + deepLink(c, it));
    return L.join('\n');
  }

  /* ---------- header nav & footer ---------- */
  var navUi = { openBtn: null };
  function closeNav(restoreFocus) {
    var btn = navUi.openBtn;
    document.querySelectorAll('#cat-nav [aria-expanded="true"]').forEach(function (b) {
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
    return el('li', null, el('a', { class: 'nav-link ' + colorClass(c), href: '#/' + c.slug, 'data-cat': c.id },
      el('span', { class: 'dot', 'aria-hidden': 'true' }), el('span', { class: 'nm', text: c.name }), el('span', { class: 'n-badge', text: itemsOf(c).length, 'aria-label': itemsOf(c).length + '개 항목' })));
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
        var links = Array.prototype.slice.call(menu.querySelectorAll('a')), i = links.indexOf(document.activeElement);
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
  }

  /* ---------- search palette ---------- */
  var pal = { open: false, results: [], sel: -1, fuse: null, last: null };
  var $pal, $pin, $plist, $pstat;

  function paletteFuse() {
    if (pal.fuse !== null) return pal.fuse;
    var docs = allItems();
    pal.docs = docs;
    pal.fuse = window.Fuse ? new window.Fuse(docs, {
      threshold: 0.32, ignoreLocation: true, includeScore: true,
      keys: [{ name: 'name', weight: 3 }, { name: 'tags', weight: 2 }, { name: 'summary', weight: 1.5 }, { name: 'description', weight: 1 }, { name: 'specs.value', weight: 0.6 }, { name: 'specs.label', weight: 0.4 }]
    }) : false;
    return pal.fuse;
  }
  function paletteSearch(q) {
    q = q.trim();
    if (!q) return [];
    var f = paletteFuse();
    var hits = f ? f.search(q, { limit: 40 }).map(function (r) { return r.item; })
      : pal.docs.filter(function (it) { return searchText(it).indexOf(norm(q)) >= 0; }).slice(0, 40);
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
      $plist.appendChild(el('p', { class: 'p-hint' }, '“' + q.trim() + '”에 맞는 항목이 없습니다. 영문 이름이나 태그로 다시 찾아 보세요.'));
      $pstat.textContent = '검색 결과가 없습니다';
    } else {
      var n = 0;
      groups.forEach(function (g) {
        $plist.appendChild(el('div', { class: 'p-head ' + colorClass(g.c) }, el('span', { class: 'dot' }), g.c.name));
        g.items.forEach(function (it) { addPaletteRow({ kind: 'item', c: g.c, it: it }, g.c, it, q); n++; });
      });
      $pstat.textContent = n + '개 결과';
    }
    if (pal.results.length) selectRow(0);
  }
  function addPaletteRow(r, c, it, q) {
    var idx = pal.results.length;
    var row = el('div', { class: 'p-item ' + colorClass(c), role: 'option', id: 'pr-' + idx, 'aria-selected': 'false' },
      el('span', { class: 'dot', 'aria-hidden': 'true' }),
      el('div', { class: 'p-text' },
        el('div', { class: 'p-name' }, it ? highlight(it.name, q) : c.name),
        el('div', { class: 'p-sum' }, it ? (it.summary || '') : c.nameEn + ' · ' + itemsOf(c).length + '개')));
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
        var f = Array.prototype.slice.call($pal.querySelectorAll('input, button')).filter(function (x) { return x.offsetParent !== null; });
        if (!f.length) return;
        var first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    document.addEventListener('keydown', function (e) {
      var tag = (document.activeElement && document.activeElement.tagName) || '';
      var typing = /INPUT|TEXTAREA|SELECT/.test(tag) || (document.activeElement && document.activeElement.isContentEditable);
      if ((e.key === 'k' || e.key === 'K') && (e.metaKey || e.ctrlKey)) { e.preventDefault(); pal.open ? closePalette() : openPalette(); }
      else if (e.key === '/' && !typing && !pal.open && !e.metaKey && !e.ctrlKey && !e.altKey) { e.preventDefault(); openPalette(); }
    });
  }

  /* ---------- boot ---------- */
  function boot() {
    buildChrome();
    initPalette();
    window.addEventListener('hashchange', route);
    window.addEventListener('popstate', function () { /* hashchange covers hash navigations; replaceState edits do not fire */ });
    route();
  }
  boot();
})();
