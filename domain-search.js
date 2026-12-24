// fasthost.hk — domain availability lookup.
// Demo mode (default, free, no server): DNS-over-HTTPS + RDAP checks in the browser.
// Live mode: set window.FH_DOMAIN_API.endpoint to your server-side webnic proxy.
// All endpoints/credentials live in the config below or, when deployed on a
// server, in a generated <script src="domain-search-config.js"></script> that
// sets window.FH_DOMAIN_API before this file loads. Nothing is hard-coded.
(function () {
  const CFG = Object.assign({
    // e.g. 'https://api.webnic.cc/v3/domain/check' or your own proxy
    endpoint: '',
    method: 'POST',
    // 'webnic' | 'proxy' — how the request is shaped
    mode: 'webnic',
    // webnic credentials. Never ship the private key to a browser:
    // point `endpoint` at server-side code that signs the request instead.
    username: '',
    password: '',
    // where to send the visitor afterwards, {q} = the typed name
    fallbackUrl: '',
  }, window.FH_DOMAIN_API || {});

  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const tldOf = h => { const m = String(h).match(/\.[^.]+$/); return m ? m[0] : '.com'; };
  const priceOf = tld => ((window.FH_PRICING && window.FH_PRICING.tlds) || []).reduce((f, t) => (t.ext === tld ? t.price : f), null);
  const keepCase = norm => {
    // Mapping the lowercase response back onto the visitor's spelling is enough for display.
    return n => n;
  };

  function money(tld) {
    const p = priceOf(tld);
    return p == null ? '' : window.FH_PRICING.fmt(p) + '/yr';
  }

  function shape(query, tlds) {
    if (CFG.mode === 'proxy') return { domains: tlds.map(t => query + t) };
    return {
      username: CFG.username,
      password: CFG.password,
      domainList: tlds.map(t => ({ domain: query + t, tld: t.replace(/^\./, '') })),
    };
  }

  // Accepts webnic's {result:{...}} envelope, a proxy's normalised reply,
  // or anything shaped like [{domain, available}].
  function normalise(data) {
    const list = (data && (data.domains || (data.result && data.result.domains) || data.results)) || null;
    if (Array.isArray(list)) {
      return list.map(d => ({
        domain: d.domain || d.name,
        available: d.available === true || d.status === 'available' || d.status === 'AVAILABLE',
      }));
    }
    const single = data && (data.domain || (data.result && data.result.domain));
    if (single) return [{ domain: single, available: data.available === true || data.status === 'available' }];
    return [];
  }

  async function check(domainList) {
    const res = await fetch(CFG.endpoint, {
      method: CFG.method,
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(shape(domainList.query, domainList.tlds)),
    });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    return normalise(await res.json());
  }

  function applyToDomainsPage(query, results) {
    const res = document.getElementById('results');
    const altList = document.getElementById('alt-list');
    const rname = document.getElementById('r-name');
    const rstatus = document.getElementById('r-status');
    const rprice = document.querySelector('.result-primary .price');
    const btn = document.querySelector('.result-primary .btn');
    if (!res || !rname) return;

    const primary = results[0];
    const rest = results.filter(r => r !== primary);
    res.classList.add('on');
    rname.textContent = primary.domain;
    rstatus.textContent = primary.available ? '✓ Available' : '✗ Taken';
    rstatus.className = 'status' + (primary.available ? '' : ' taken');
    rprice.innerHTML = primary.available ? '<strong>' + money(tldOf(primary.domain)) + '</strong>' : '<span style="font-size:13px">try another</span>';
    if (btn) btn.style.display = primary.available ? '' : 'none';

    if (altList) {
      altList.innerHTML = rest.map(r => `
        <div class="alt-item">
          <span>${esc(r.domain)} <span style="color:${r.available ? 'var(--accent-deep)' : 'var(--ink-mute)'};font-size:12px;margin-left:8px">${r.available ? '✓ available' : '✗ taken'}</span></span>
          <span><span style="color:var(--ink-soft);margin-right:16px">${r.available ? money(tldOf(r.domain)) : ''}</span><span class="add">${r.available ? '+ Add' : ''}</span></span>
        </div>`).join('');
    }
    if (window.i18n) window.i18n.apply(document.body);
  }


  // ---------- DEMO MODE (no server, no key) ----------
  // Used when CFG.endpoint is empty. Checks run in the visitor's browser:
  //  1. DNS-over-HTTPS (Google, then Cloudflare): domain has NS records → taken;
  //     NXDOMAIN → probably free.
  //  2. RDAP (rdap.org, public registry data) to confirm "taken" for names that
  //     exist at the registry but have no DNS.
  // Good enough for a demo; NOT authoritative for selling. Swap to webnic for live.
  const DEMO_TLDS = ['.com', '.hk', '.com.hk', '.net', '.org', '.asia'];
  // Every network call has a hard timeout so one slow registry can't freeze the page.
  async function timedFetch(url, opts, ms) {
    const ctl = new AbortController();
    const t = setTimeout(() => ctl.abort(), ms);
    try { return await fetch(url, Object.assign({}, opts, { signal: ctl.signal })); }
    finally { clearTimeout(t); }
  }
  async function doh(name) {
    const urls = [
      'https://dns.google/resolve?type=NS&name=' + encodeURIComponent(name),
      'https://cloudflare-dns.com/dns-query?type=NS&name=' + encodeURIComponent(name),
    ];
    for (const u of urls) {
      try {
        const r = await timedFetch(u, { headers: { Accept: 'application/dns-json' } }, 3000);
        if (!r.ok) continue;
        const j = await r.json();
        if (j.Status === 3) return 'nx';                 // NXDOMAIN
        if (j.Status === 0) return (j.Answer || j.Authority || []).length ? 'exists' : 'nx-ish';
      } catch (e) {}
    }
    return 'unknown';
  }
  // RDAP only for TLDs with fast public RDAP; ccTLDs like .hk rely on DNS alone.
  const RDAP_TLDS = ['.com', '.net', '.org'];
  async function rdapTaken(name) {
    if (!RDAP_TLDS.some(t => name.endsWith(t))) return false;
    try {
      const r = await timedFetch('https://rdap.org/domain/' + encodeURIComponent(name), { headers: { Accept: 'application/rdap+json' } }, 2500);
      return r.status === 200;
    } catch (e) { return false; }      // timeout / error → not confirmed taken
  }
  async function checkOne(domain) {
    const d = await doh(domain);
    if (d === 'exists') return { domain, available: false };
    if (await rdapTaken(domain)) return { domain, available: false };
    return { domain, available: d !== 'unknown' };
  }
  async function demoCheck(names) {
    // Total cap: whatever hasn't answered in 6s is shown as "unknown → available" rather than hanging.
    const cap = (p, domain) => Promise.race([p, new Promise(res => setTimeout(() => res({ domain, available: true }), 6000))]);
    const settled = await Promise.allSettled(names.map(n => cap(checkOne(n), n)));
    return settled.map((s, i) => s.status === 'fulfilled' ? s.value : { domain: names[i], available: true });
  }
  function showChecking(names) {
    const res = document.getElementById('results'); if (!res) return;
    res.classList.add('on');
    const rname = document.getElementById('r-name'), rstatus = document.getElementById('r-status');
    const rprice = document.querySelector('.result-primary .price'), btn = document.querySelector('.result-primary .btn');
    rname.textContent = names[0]; rstatus.textContent = 'Checking…'; rstatus.className = 'status';
    if (rprice) rprice.innerHTML = ''; if (btn) btn.style.display = 'none';
    const alt = document.getElementById('alt-list'); if (alt) alt.innerHTML = '';
    if (window.i18n) window.i18n.apply(res);
  }

  function homeTlds() {
    const t = ((window.FH_PRICING && window.FH_PRICING.tlds) || []).map(x => x.ext);
    return t.length ? t.slice(0, 5) : ['.com', '.hk', '.net'];
  }

  async function go(raw) {
    const query = String(raw || '').trim().toLowerCase().replace(/^https?:\/\//, '').replace(/^www\./, '').replace(/[^a-z0-9.\-\u0080-\uffff]/g, '');
    if (!query) return;
    const m = query.match(/^([^.]+)(\..+)?$/);
    const bare = m ? m[1] : query;
    const typedTld = m && m[2] ? m[2] : null;
    const tlds = typedTld ? [typedTld].concat(DEMO_TLDS.filter(t => t !== typedTld)) : DEMO_TLDS.slice();
    const onDomainsPage = !!document.getElementById('results');
    if (!onDomainsPage) { window.location.href = 'domains.html#' + encodeURIComponent(query); return; }

    const names = tlds.map(t => bare + t);
    showChecking(names);
    let results = [];
    if (CFG.endpoint) {
      try { results = await check({ query: bare, tlds }); } catch (e) { console.warn('Domain API failed, using demo check:', e.message); }
    }
    if (!results.length) results = await demoCheck(names);
    if (results.length) applyToDomainsPage(bare, results);
    else if (CFG.fallbackUrl) window.location.href = CFG.fallbackUrl.replace('{q}', encodeURIComponent(bare));
  }

  // Domains page: run the search passed in the URL hash (from the home page bar).
  document.addEventListener('DOMContentLoaded', () => {
    if (!document.getElementById('results')) return;
    const inp = document.getElementById('dsearch');
    const btn = document.getElementById('dsearch-btn');
    if (btn && inp) btn.addEventListener('click', () => go(inp.value));
    if (inp) inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); go(inp.value); } });
    const q = decodeURIComponent((location.hash || '').slice(1));
    if (q) { if (inp) inp.value = q; setTimeout(() => go(q), 50); }
  });


  // "Add to cart" / "+ Add" → order on the portal (until a real cart exists).
  const PORTAL = 'https://portal.fasthost.hk';
  document.addEventListener('click', e => {
    const b = e.target.closest('.result-primary .btn, .alt-item .add');
    if (!b || !b.textContent.trim()) return;
    e.preventDefault();
    window.location.href = PORTAL;
  });

  window.FH_DOMAIN_SEARCH = { go, check, config: CFG };
})();