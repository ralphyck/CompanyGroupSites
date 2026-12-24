// fasthost.hk — vivid theme build.
// Shared header, mobile nav, footer, hosting sub-nav and scroll-reveal.
(function () {
  const NAV_ITEMS = [
    { href: 'index.html', label: 'Home', key: 'home' },
    { href: 'hosting.html', label: 'Hosting', key: 'hosting' },
    { href: 'domains.html', label: 'Domains', key: 'domains' },
    { href: 'support.html', label: 'Support', key: 'support' },
    { href: 'about.html', label: 'About', key: 'about' },
    { href: 'contact.html', label: 'Contact', key: 'contact' },
  ];

  const active = document.body.dataset.page || 'home';
  const hostingKeys = ['hosting', 'features', 'compare'];
  const isActive = k => k === active || (k === 'hosting' && hostingKeys.includes(active));

  const navHTML = `
    <header class="hdr">
      <div class="wrap hdr-in">
        <a class="brand" href="index.html" aria-label="fasthost.hk">
          <img src="assets/fasthost-logo-cropped.png" alt="fasthost.hk" class="brand-logo">
        </a>
        <nav class="navlinks" aria-label="Main">
          ${NAV_ITEMS.map(i => `<a href="${i.href}" class="${isActive(i.key) ? 'on' : ''}">${i.label}</a>`).join('')}
        </nav>
        <div class="nav-cta">
          <a href="login.html" class="btn btn-ghost btn-sm">Log in</a>
          <a href="hosting.html" class="btn btn-yellow btn-sm">Get started →</a>
          <button class="burger" type="button" aria-label="Menu" aria-expanded="false"><span></span><span></span><span></span></button>
        </div>
      </div>
      <div class="mnav" id="mnav">
        ${NAV_ITEMS.map(i => `<a class="mlink ${isActive(i.key) ? 'on' : ''}" href="${i.href}">${i.label}</a>`).join('')}
        <div class="mcta">
          <a href="login.html" class="btn btn-ghost btn-sm">Log in</a>
          <a href="hosting.html" class="btn btn-yellow btn-sm">Get started →</a>
        </div>
      </div>
    </header>
  `;

  const footHTML = `
    <footer class="foot">
      <div class="wrap">
        <div class="foot-grid">
          <div>
            <a class="brand" href="index.html">
              <img src="assets/fasthost-logo-cropped.png" alt="fasthost.hk" class="brand-logo">
            </a>
            <p class="foot-tag">Honest shared hosting and domains for people who want their site online — not a support ticket queue.</p>
          </div>
          <div>
            <h4>Product</h4>
            <ul>
              <li><a href="hosting.html">Shared Hosting</a></li>
              <li><a href="domains.html">Domains</a></li>
              <li><a href="features.html">Features</a></li>
              <li><a href="compare.html">Compare plans</a></li>
            </ul>
          </div>
          <div>
            <h4>Company</h4>
            <ul>
              <li><a href="about.html">About</a></li>
              <li><a href="support.html">Support</a></li>
              <li><a href="help.html">Help centre</a></li>
              <li><a href="contact.html">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4>Legal</h4>
            <ul>
              <li><a href="terms.html">Terms</a></li>
              <li><a href="privacy.html">Privacy</a></li>
              <li><a href="acceptable-use.html">Acceptable use</a></li>
            </ul>
          </div>
        </div>
        <div class="foot-bottom">
          <span>© 2026 fasthost.hk</span>
          <span>Honest hosting from Hong Kong</span>
        </div>
      </div>
    </footer>
  `;

  document.addEventListener('DOMContentLoaded', () => {
    const navSlot = document.getElementById('nav-slot');
    const footSlot = document.getElementById('foot-slot');
    if (navSlot) navSlot.outerHTML = navHTML;
    if (footSlot) footSlot.outerHTML = footHTML;

    const subSlot = document.getElementById('subnav-slot');
    if (subSlot) {
      const cur = subSlot.dataset.sub;
      const SUB = [
        { href: 'hosting.html', label: 'Plans', key: 'plans' },
        { href: 'features.html', label: 'Features', key: 'features' },
        { href: 'compare.html', label: 'Compare plans', key: 'compare' },
      ];
      subSlot.outerHTML = `<div class="subnav-strip"><div class="wrap subnav-inner">
        <span class="eyebrow">Shared hosting</span>
        ${SUB.map(s => `<a href="${s.href}" class="${s.key === cur ? 'on' : ''}">${s.label}</a>`).join('')}
      </div></div>`;
    }

    // Mobile navigation
    const burger = document.querySelector('.burger');
    const mnav = document.getElementById('mnav');
    if (burger && mnav) {
      burger.addEventListener('click', () => {
        const open = mnav.classList.toggle('on');
        burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
    }
  });

  // Subtle reveal-on-scroll: fade + rise once as elements enter the viewport.
  // Fail-safe: anything already on screen is never hidden; checks use getBoundingClientRect
  // on scroll/resize, plus a timed fallback.
  document.addEventListener('DOMContentLoaded', () => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    setTimeout(() => {
      const SEL = [
        '.sec-head', '.benefit', '.pcard', '.tld', '.channel', '.topic', '.val', '.panel',
        '.more-card', '.table-wrap', '.feat-row', '.faq details', '.cta-band', '.statband .st',
        '.dsearch', '.tld-chips', '.form-card', '.legal-content > section', '.perk', '.live'
      ].join(',');
      const vh = () => window.innerHeight || document.documentElement.clientHeight;
      const onScreen = el => { const r = el.getBoundingClientRect(); return r.top < vh() - 30 && r.bottom > 0; };
      const all = Array.from(document.querySelectorAll(SEL));
      const pending = all.filter(el => !onScreen(el));
      pending.forEach(el => {
        const sibs = Array.from(el.parentElement.children).filter(c => pending.includes(c));
        el.style.setProperty('--rv-d', Math.min(sibs.indexOf(el), 5) * 70 + 'ms');
        el.classList.add('rv');
      });
      let left = pending.slice();
      const check = () => {
        left = left.filter(el => {
          if (!el.isConnected) return false;
          if (onScreen(el)) { el.classList.add('in'); return false; }
          return true;
        });
        if (!left.length) { removeEventListener('scroll', onScroll); removeEventListener('resize', onScroll); }
      };
      let ticking = false;
      const onScroll = () => { if (ticking) return; ticking = true; requestAnimationFrame(() => { ticking = false; check(); }); };
      addEventListener('scroll', onScroll, { passive: true });
      addEventListener('resize', onScroll);
      check();
      setTimeout(() => { if (window.scrollY > 0) left.forEach(el => el.classList.add('in')); }, 2500);
    }, 0);
  });
})();
