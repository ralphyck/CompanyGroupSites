// fasthost.hk — Help centre content (part 2: eCommerce, Billing, Security, Backups)
window.FH_DOCS.articles = window.FH_DOCS.articles.concat([

  // ───────── ECOMMERCE ─────────
  {
    id: 'ecommerce-plan', topic: 'ecommerce',
    title: 'Choosing a plan for your online shop',
    summary: 'Which hosting plan suits a small shop, a growing shop or a busy one.',
    body: `
      <p>An online shop needs more resources than a brochure site: product images, a database that's busy with every order, and checkout pages that must never be slow.</p>
      <table class="kv">
        <tr><th>Just starting<br><small>under ~100 products</small></th><td>A <strong>Managed</strong> plan with 20–30 GB. We handle updates and you get 24×7×365 phone and email support.</td></tr>
        <tr><th>Growing<br><small>hundreds of products, daily orders</small></th><td>A larger <strong>Managed</strong> plan (50–100 GB), plus the <strong>DDoS Protection &amp; CDN</strong> add-on for speed and protection.</td></tr>
        <tr><th>Busy or seasonal peaks</th><td><strong>Dedicated Managed</strong>: resources reserved for your shop only, fully managed by our engineers.</td></tr>
      </table>
      <p>Compare limits on the <a href="compare.html">Compare plans</a> page, or <a href="contact.html">talk to us</a> and we'll recommend one.</p>
      <div class="note">Every shop needs SSL (HTTPS). It's required for taking payments and for customer trust. See <a href="#/article/free-ssl">Getting a free SSL certificate</a>.</div>`
  },
  {
    id: 'woocommerce-setup', topic: 'ecommerce',
    title: 'Setting up a WooCommerce shop',
    summary: 'Turn a WordPress site into a shop in about half an hour.',
    body: `
      <ol class="steps">
        <li>Install WordPress (see <a href="#/article/install-wordpress">Installing WordPress</a>) and get a free SSL certificate.</li>
        <li>In WordPress, go to <strong>Plugins → Add New</strong>, search for <strong>WooCommerce</strong>, then install and activate it.</li>
        <li>Follow the setup wizard: store address, currency (HKD), what you sell and shipping zones.</li>
        <li>Add your first products under <strong>Products → Add New</strong>.</li>
        <li>Set up payments (see <a href="#/article/payment-gateways">Accepting payments</a>) and place a test order.</li>
      </ol>
      <h2>Order emails</h2>
      <p>WooCommerce sends order confirmations by email. Make sure they arrive by setting up DKIM and SPF (see <a href="#/article/spam-deliverability">Spam, SPF, DKIM &amp; DMARC</a>). For high order volumes, consider a transactional email service.</p>`
  },
  {
    id: 'payment-gateways', topic: 'ecommerce',
    title: 'Accepting payments',
    summary: 'Popular payment options for Hong Kong shops, and what you need.',
    body: `
      <p>Your shop connects to a payment provider, which handles card details securely. Card numbers never touch your hosting.</p>
      <table class="kv">
        <tr><th>Stripe</th><td>Cards, Apple Pay and Google Pay. Free WooCommerce plugin.</td></tr>
        <tr><th>PayPal</th><td>Well known, and handy for overseas buyers.</td></tr>
        <tr><th>Local options</th><td>FPS, PayMe, Alipay HK and WeChat Pay are available through various providers' plugins.</td></tr>
      </table>
      <h2>Before you go live</h2>
      <ul>
        <li>SSL must be active and your site must load on <code>https://</code>.</li>
        <li>Use the provider's <strong>test mode</strong> and place a few test orders.</li>
        <li>Check that order emails reach both you and the customer.</li>
      </ul>
      <div class="note">We host the shop. Payment accounts, fees and payouts are between you and the payment provider.</div>`
  },
  {
    id: 'shop-performance', topic: 'ecommerce',
    title: 'Keeping your shop fast & secure',
    summary: 'Speed and security checklist for online shops.',
    body: `
      <h2>Speed</h2>
      <ul>
        <li>Use a caching plugin, but <strong>exclude cart, checkout and account pages</strong> from caching. Most shop-aware cache plugins do this automatically.</li>
        <li>Optimise product images before uploading.</li>
        <li>Keep plugins to a minimum. Every extra plugin runs on every page.</li>
        <li>Consider the <strong>DDoS Protection &amp; CDN</strong> add-on for visitors outside Hong Kong.</li>
      </ul>
      <h2>Security</h2>
      <ul>
        <li>Keep WordPress, WooCommerce, themes and plugins up to date. WP Toolkit can do this automatically.</li>
        <li>Use strong, unique passwords for every admin account.</li>
        <li>Add the <strong>Website Malware Scan</strong> add-on (HK$20/month) for monthly scans.</li>
        <li>Make a backup before every update (see <a href="#/article/how-backups-work">How backups work</a>).</li>
      </ul>`
  },

  // ───────── BILLING ─────────
  {
    id: 'ordering', topic: 'billing',
    title: 'Ordering hosting',
    summary: 'How to order a plan, and what happens next.',
    body: `
      <ol class="steps">
        <li>Choose a plan on the <a href="hosting.html">Hosting page</a> and click <strong>Order now</strong>.</li>
        <li>You'll continue at the client area, <a href="https://portal.fasthost.hk">portal.fasthost.hk</a>. Create an account or log in.</li>
        <li>Choose your domain (new, transfer or one you already own) and any add-ons.</li>
        <li>Pay the first invoice. Your hosting is set up and your welcome email is sent, usually within minutes. <span class="tbc">to confirm: any manual review for new orders</span></li>
      </ol>
      <p>Not sure which plan to pick? <a href="contact.html">Talk to us</a> first.</p>`
  },
  {
    id: 'invoices-payment', topic: 'billing',
    title: 'Invoices & payment methods',
    summary: 'Where to find invoices, how to pay, and changing your payment method.',
    body: `
      <p>All prices are in <strong>Hong Kong dollars (HKD)</strong>. Plans are billed in advance, monthly or annually.</p>
      <h2>Find and download invoices</h2>
      <ol class="steps">
        <li>Log in at <a href="https://portal.fasthost.hk">portal.fasthost.hk</a>.</li>
        <li>Open <strong>Billing → Invoices</strong>.</li>
        <li>Click an invoice to view, pay or download it as a PDF.</li>
      </ol>
      <h2>Payment methods</h2>
      <p><span class="tbc">to confirm: payment methods accepted (e.g. credit card, FPS, PayPal, bank transfer)</span></p>
      <p>To change your saved payment method, go to <strong>Billing → Payment methods</strong> in the client area. <span class="tbc">to confirm: menu name in HostBill</span></p>
      <h2>Renewal reminders</h2>
      <p>We email an invoice before each renewal. If we ever raise the price of an existing plan, we'll tell you at least 60 days before your next renewal.</p>`
  },
  {
    id: 'upgrade-plan', topic: 'billing',
    title: 'Upgrading or downgrading your plan',
    summary: 'Move to a bigger or smaller plan at any time.',
    body: `
      <ol class="steps">
        <li>In the client area, open <strong>Services</strong> and choose your hosting plan.</li>
        <li>Click <strong>Upgrade/Downgrade</strong> and pick the new plan. <span class="tbc">to confirm: button name in HostBill</span></li>
        <li>Pay any difference. It's prorated, so you only pay for the time left in your billing period.</li>
      </ol>
      <p>Your website, files and email stay exactly where they are. No migration needed.</p>
      <div class="note">Moving from shared hosting to <strong>Dedicated Managed</strong>? <a href="contact.html">Contact us</a> and our engineers will plan the move with you.</div>`
  },
  {
    id: 'cancelling', topic: 'billing',
    title: 'Cancelling a service',
    summary: 'How to cancel, and what happens to your data.',
    body: `
      <ol class="steps">
        <li>In the client area, open <strong>Services</strong> and choose the service.</li>
        <li>Click <strong>Request cancellation</strong> and choose <strong>end of billing period</strong> or immediately. <span class="tbc">to confirm: wording in HostBill</span></li>
      </ol>
      <p>No phone calls and no retention offers. Your site stays online until the end of the period you've paid for.</p>
      <div class="warn">After the service ends we keep your data for <strong>7 days</strong>, then delete it permanently. Download a backup first (see <a href="#/article/download-backup">Downloading a backup</a>).</div>
      <p>Domains are separate from hosting. Cancelling hosting doesn't cancel your domain. Turn off its auto-renew if you no longer need it.</p>`
  },

  // ───────── SECURITY ─────────
  {
    id: 'free-ssl', topic: 'security',
    title: 'Getting a free SSL certificate',
    summary: "Turn on HTTPS with a free Let's Encrypt certificate in Plesk.",
    body: `
      <p>Your domain must point to fasthost.hk before the certificate can be issued (see <a href="#/article/pointing-domain">Pointing your domain</a>).</p>
      <ol class="steps">
        <li>In Plesk, go to <strong>Websites &amp; Domains</strong> and open <strong>SSL/TLS Certificates</strong>.</li>
        <li>Under Let's Encrypt, click <strong>Install</strong> (or Get it free).</li>
        <li>Tick <strong>Include a "www" subdomain</strong> and, if offered, <strong>Secure webmail</strong>.</li>
        <li>Click <strong>Get it free</strong>. It's issued in under a minute and renews automatically.</li>
      </ol>
      <h2>Send everyone to HTTPS</h2>
      <p>In <strong>Hosting Settings</strong>, tick <strong>Permanent SEO-safe 301 redirect from HTTP to HTTPS</strong>.</p>
      <div class="note">Need a paid certificate for a business? Our <strong>SSL/TLS support</strong> add-on (HK$50/month) provides a Domain Validation certificate.</div>`
  },
  {
    id: 'account-security', topic: 'security',
    title: 'Keeping your accounts secure',
    summary: 'Passwords, contact details and what to do if you suspect a break-in.',
    body: `
      <ul>
        <li><strong>Use different passwords</strong> for the client area, Plesk, WordPress and each mailbox. A password manager makes this easy.</li>
        <li><strong>Turn on two-factor login</strong> where it's available. <span class="tbc">to confirm: two-factor login available in the client area / Plesk</span></li>
        <li><strong>Keep your contact details current</strong> so we can reach you during an emergency.</li>
        <li><strong>Don't share logins.</strong> Create separate FTP or WordPress users for your web designer, and remove them when the work is done.</li>
        <li><strong>Keep software updated.</strong> Out-of-date plugins are the most common way sites get hacked.</li>
      </ul>
      <div class="warn">Think someone has accessed your account? Change your passwords and email <a href="mailto:security@fasthost.hk">security@fasthost.hk</a> right away.</div>`
  },
  {
    id: 'malware-scanning', topic: 'security',
    title: 'Malware scanning',
    summary: 'How to scan your site, and the monthly scan add-on.',
    body: `
      <p>Malware is harmful code hidden in a website, often added through an out-of-date plugin or a stolen password. Signs include strange redirects, spam pages, browser warnings or a slow site.</p>
      <h2>Monthly scanning</h2>
      <p>Add <strong>Website Malware Scan</strong> (HK$20/month) from the <a href="hosting.html">Hosting page</a> add-ons, and we'll scan your site every month and tell you what we find. <span class="tbc">to confirm: how scan results are delivered</span></p>
      <h2>WordPress sites</h2>
      <p>Run the <strong>Security</strong> check in Plesk WP Toolkit. It hardens common weak spots in one click.</p>`
  },
  {
    id: 'hacked-site', topic: 'security',
    title: 'Recovering a hacked site',
    summary: 'What to do, step by step, if your site has been compromised.',
    body: `
      <ol class="steps">
        <li><strong>Tell us.</strong> Email <a href="mailto:security@fasthost.hk">security@fasthost.hk</a> or call <a href="tel:+85228020318">(852) 2802-0318</a>. We can help work out what happened.</li>
        <li><strong>Change every password:</strong> client area, Plesk, FTP, database, WordPress admins and mailboxes.</li>
        <li><strong>Restore a clean backup</strong> from before the problem started (see <a href="#/article/restore-site">Restoring your site</a>).</li>
        <li><strong>Update everything:</strong> WordPress, themes and plugins. Delete any you don't use.</li>
        <li><strong>Check for unknown admin users</strong> in WordPress and remove them.</li>
        <li><strong>Request a review</strong> in Google Search Console if Google shows a warning.</li>
      </ol>
      <div class="note">If a hacked site starts sending spam or attacking others, we may pause it to protect other customers. We'll always tell you why and help you get it back online.</div>`
  },

  // ───────── BACKUPS ─────────
  {
    id: 'how-backups-work', topic: 'backups',
    title: 'How backups work',
    summary: 'What we back up, how often, and why you should keep your own copies too.',
    body: `
      <p>We back up your hosting account automatically every night, including website files, databases and email. <span class="tbc">to confirm: how many days of backups are kept, and whether email is included</span></p>
      <h2>Make your own backup before big changes</h2>
      <ol class="steps">
        <li>In Plesk, open <strong>Backup Manager</strong>.</li>
        <li>Click <strong>Back Up</strong>, choose what to include, and start.</li>
      </ol>
      <div class="warn">Our backups are a safety net, not a guarantee. Keep your own copy of anything important, ideally somewhere other than your hosting account.</div>`
  },
  {
    id: 'restore-site', topic: 'backups',
    title: 'Restoring your site',
    summary: 'Roll back files, a database or the whole site.',
    body: `
      <ol class="steps">
        <li>In Plesk, open <strong>Backup Manager</strong>.</li>
        <li>Choose a backup from the list, from before the problem started.</li>
        <li>Pick what to restore: everything, or only files, databases or mail.</li>
        <li>Click <strong>Restore</strong>.</li>
      </ol>
      <div class="note">To restore a single file, open the backup, browse to the file and restore just that one.</div>
      <p>Can't see the backup you need? Email <a href="mailto:support@fasthost.hk">support@fasthost.hk</a> with the date and what you'd like restored. <span class="tbc">to confirm: whether older server-side backups can be restored on request</span></p>`
  },
  {
    id: 'download-backup', topic: 'backups',
    title: 'Downloading a backup',
    summary: 'Save a full copy of your site to your own computer.',
    body: `
      <ol class="steps">
        <li>In Plesk, open <strong>Backup Manager</strong>.</li>
        <li>Create a new backup, or choose an existing one.</li>
        <li>Click the backup, then <strong>Download</strong>. You can set a password to protect the file.</li>
      </ol>
      <p>Store the file on your computer or a cloud drive. You can upload and restore it later in Backup Manager, even on a new account.</p>`
  },
  {
    id: 'backup-schedule', topic: 'backups',
    title: 'Scheduling your own backups',
    summary: 'Set Plesk to back up automatically on your own schedule.',
    body: `
      <ol class="steps">
        <li>In Plesk, open <strong>Backup Manager → Schedule</strong>.</li>
        <li>Tick <strong>Activate this backup task</strong>.</li>
        <li>Choose how often (daily or weekly), what to include, and how many copies to keep.</li>
        <li>Optional: send backups to remote storage such as FTP, Google Drive or Amazon S3, if available in your Plesk. <span class="tbc">to confirm: remote storage options enabled</span></li>
      </ol>
      <div class="note">Backups count towards your storage. Keep a sensible number of copies, or send them to remote storage.</div>`
  },
]);
