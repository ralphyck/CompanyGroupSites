// fasthost.hk — lightweight i18n: EN / 繁體中文 / 简体中文
// Dictionaries live in i18n/dict-*.js as [en, zh-Hant, zh-Hans] triples.
(function () {
  const LANGS = [
    { code: 'en', label: 'EN', name: 'English' },
    { code: 'zh-Hant', label: '繁', name: '繁體中文' },
    { code: 'zh-Hans', label: '简', name: '简体中文' },
  ];
  const KEY = 'fasthost.lang';
  const IDX = { 'zh-Hant': 1, 'zh-Hans': 2 };
  const map = new Map();
  (window.I18N_DICT || []).forEach(r => map.set(r[0], r));

  // Pattern rules for dynamic strings: [regex, hant(fn|str), hans]
  const MON = { Jan:1, Feb:2, Mar:3, Apr:4, May:5, Jun:6, Jul:7, Aug:8, Sep:9, Oct:10, Nov:11, Dec:12 };
  const RULES = [
    [/^(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (\d{1,2}), (\d{4})$/, (m) => `${m[3]}年${MON[m[1]]}月${m[2]}日`, (m) => `${m[3]}年${MON[m[1]]}月${m[2]}日`],
    [/^(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (\d{1,2}) — (.+)$/, (m, L) => `${MON[m[1]]}月${m[2]}日 — ${tr(m[3], L)}`, (m, L) => `${MON[m[1]]}月${m[2]}日 — ${tr(m[3], L)}`],
    [/^updated (\d+)s ago$/, m => `${m[1]} 秒前更新`, m => `${m[1]} 秒前更新`],
    [/^updated (\d+)m ago$/, m => `${m[1]} 分鐘前更新`, m => `${m[1]} 分钟前更新`],
    [/^(\$[\d.]+)\/yr$/, m => `${m[1]}/年`, m => `${m[1]}/年`],
    [/^(HK\$[\d,]+)\/yr$/, m => `${m[1]}/年`, m => `${m[1]}/年`],
    [/^(\d+)–(\d+) mailboxes$/, m => `${m[1]}–${m[2]} 個電郵信箱`, m => `${m[1]}–${m[2]} 个邮箱`],
    [/^(\d+) domains?$/, m => `${m[1]} 個網域`, m => `${m[1]} 个域名`],
    [/^(\d+) plans$/, m => `${m[1]} 個方案`, m => `${m[1]} 个方案`],
    [/^(.+) data transfer$/, m => `數據傳輸量 ${m[1]}`, m => `数据传输量 ${m[1]}`],
    [/^All (\d+) articles →$/, m => `全部 ${m[1]} 篇文章 →`, m => `全部 ${m[1]} 篇文章 →`],
    [/^renews at (\$[\d.]+)\/mo$/, m => `續約價 ${m[1]}/月`, m => `续费价 ${m[1]}/月`],
    [/^([\d.]+%) uptime$/, m => `${m[1]} 正常運行`, m => `${m[1]} 正常运行`],
  ];

  function tr(en, L) {
    if (L === 'en') return en;
    const row = map.get(en);
    if (row && row[IDX[L]]) return row[IDX[L]];
    for (const [re, a, b] of RULES) {
      const m = en.match(re);
      if (m) { const f = L === 'zh-Hant' ? a : b; return typeof f === 'function' ? f(m, L) : f; }
    }
    return en;
  }

  // First visit: pick from the device language. HK/TW/MO → 繁, CN/SG/other zh → 简, else English.
  // A visitor's own choice (saved in localStorage) always wins afterwards.
  function detectLang() {
    const list = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || 'en']);
    for (const raw of list) {
      const l = String(raw).toLowerCase();
      if (!l.startsWith('zh')) continue;
      if (/hant|-hk|-tw|-mo/.test(l)) return 'zh-Hant';
      return 'zh-Hans';
    }
    return 'en';
  }
  let lang = localStorage.getItem(KEY) || detectLang();
  if (!LANGS.some(l => l.code === lang)) lang = 'en';
  const origText = new WeakMap();
  let origTitle = null;

  function applyText(node) {
    if (!origText.has(node)) origText.set(node, node.nodeValue);
    const raw = origText.get(node);
    const t = raw.trim();
    if (t === ',' && node.parentElement && node.parentElement.closest('h1,h2,h3')) { node.nodeValue = lang === 'en' ? raw : '，'; return; }
    if (!t || !/[A-Za-z]/.test(t)) return;
    const out = tr(t.replace(/\s+/g, ' '), lang);
    if (lang === 'en') { node.nodeValue = raw; return; }
    const lead = raw.match(/^\s*/)[0] ? ' ' : '';
    const trail = raw.match(/\s*$/)[0] ? ' ' : '';
    // Drop spaces next to CJK so sentences don't look gappy
    const cjk = /[\u3000-\u9fff\uff00-\uffef]/;
    node.nodeValue = (cjk.test(out[0]) ? '' : lead) + out + (cjk.test(out[out.length - 1]) ? '' : trail);
  }
  function applyAttr(el, attr) {
    const k = 'data-i18n-' + attr;
    if (!el.hasAttribute(k)) el.setAttribute(k, el.getAttribute(attr));
    el.setAttribute(attr, tr(el.getAttribute(k), lang));
  }
  function apply(root) {
    root = root || document.body;
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: n => (n.parentElement && n.parentElement.closest('script,style,#tweaks-root,.lang-switch,[data-no-i18n]'))
        ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
    });
    let n; while ((n = w.nextNode())) applyText(n);
    root.querySelectorAll('[placeholder]').forEach(el => applyAttr(el, 'placeholder'));
    root.querySelectorAll('[title]').forEach(el => applyAttr(el, 'title'));
    root.querySelectorAll('[alt]').forEach(el => { if (el.alt && /[A-Za-z]{3}/.test(el.alt) && !el.classList.contains('brand-logo')) applyAttr(el, 'alt'); });
  }
  function applyAll() {
    document.documentElement.lang = lang;
    if (origTitle === null) origTitle = document.title;
    document.title = tr(origTitle, lang);
    apply(document.body);
    document.querySelectorAll('.lang-switch button').forEach(b => b.classList.toggle('on', b.dataset.lang === lang));
  }
  function setLang(l) {
    lang = l; localStorage.setItem(KEY, l);
    applyAll();
    document.dispatchEvent(new CustomEvent('langchange', { detail: { lang } }));
  }

  function buildSwitch() {
    const el = document.createElement('div');
    el.className = 'lang-switch';
    el.setAttribute('role', 'group');
    el.setAttribute('aria-label', 'Language');
    el.innerHTML = LANGS.map(l => `<button type="button" data-lang="${l.code}" title="${l.name}">${l.label}</button>`).join('');
    el.addEventListener('click', e => { const b = e.target.closest('button'); if (b) setLang(b.dataset.lang); });
    return el;
  }

  window.i18n = { t: s => tr(s, lang), apply, setLang, get lang() { return lang; } };
  document.documentElement.lang = lang;

  document.addEventListener('DOMContentLoaded', () => {
    const cta = document.querySelector('.nav-cta');
    if (cta) cta.prepend(buildSwitch());
    else { const s = buildSwitch(); s.classList.add('floating'); document.body.appendChild(s); }
    applyAll();
    // Re-translate content injected later by page scripts (price toggles, search results, status bars).
    // Only childList is observed; we only mutate nodeValue/attributes, so this cannot self-trigger.
    let queued = false;
    new MutationObserver(muts => {
      if (lang === 'en' || queued) return;
      if (!muts.some(m => [...m.addedNodes].some(n => !(n.parentElement || n).closest?.('.lang-switch')))) return;
      queued = true;
      requestAnimationFrame(() => { queued = false; apply(document.body); });
    }).observe(document.body, { childList: true, subtree: true });
  });
})();
