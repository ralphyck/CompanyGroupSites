# fasthost.hk — vivid theme build

Static site (HTML / CSS / JS). No PHP, database, Node.js or build step.

## Upload

1. Plesk → **Websites & Domains** → `fasthost.hk`.
2. **File Manager** → `httpdocs/` → delete Plesk's default `index.html`.
3. Upload **the contents of this folder** (including the hidden `.htaccess`) into `httpdocs/`.
   Zipping and using *Extract* is fastest.
4. **SSL/TLS Certificates** → Let's Encrypt (tick both www and apex).
5. **Apache & nginx Settings** → keep *Proxy mode* on so `.htaccess` applies; if you turn proxy mode off,
   paste `nginx-additional-directives.conf` from the source package into *Additional nginx directives*.
6. Permissions (SSH): `find . -type d -exec chmod 755 {} \;` and `find . -type f -exec chmod 644 {} \;`.

The site works straight from the folder root (`index.html` is the homepage) and also under a sub-path.

## Files

```
index.html  hosting.html  domains.html  features.html  compare.html  support.html
about.html  contact.html  login.html   status.html   terms.html    privacy.html
acceptable-use.html  refund.html
vivid.css        ← theme stylesheet (the design system for every page)
legal.css        ← not used (legal pages are styled by vivid.css)
partials.js      ← header / mobile nav / footer + hosting sub-nav
pricing.js       ← plan, add-on and TLD data + en/繁/简 entries (unchanged from source)
domain-search.js ← domain lookup client (unchanged from source)
i18n.js          ← EN / 繁體 / 简体 switcher (unchanged from source)
i18n/dict-*.js   ← dictionaries (unchanged from source)
assets/          ← logo
.htaccess robots.txt
```

## Language switching

EN / 繁 / 简 buttons in the header. The choice is stored in `localStorage['fasthost.lang']` and applied
client-side to text nodes; no separate page trees, same contract as the source site.

## Domain lookup

`domain-search.js` reads `window.FH_DOMAIN_API` (set by an optional `domain-search-config.js` that you supply
at deploy time) with `endpoint`, `mode`, `username`, `password`, `fallbackUrl`. Until an endpoint is set,
the search falls back to the demo availability check and stays on this site.
Never ship the WebNIC private key to the browser — point `endpoint` at server-side code that signs the request.

## Post-deploy checks

* `https://fasthost.hk/`, `/about`, `/contact`, `/hosting`, `/domains` open.
* Header language switch changes copy, survives reload.
* `hosting.html#managed` / `#self` / `#dedicated` open the right plan tier.
* `http://` and `www.` redirect to `https://fasthost.hk` (`.htaccess`).
* Contact / login forms do not submit (they are demos, as in the source).
