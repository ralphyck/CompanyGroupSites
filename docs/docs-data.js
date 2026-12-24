// fasthost.hk — Help centre content (part 1: topics + Getting started, Domains, Email, WordPress)
// Each article: { id, topic, title, summary, body (HTML) }.
// <span class="tbc">to confirm</span> marks details the fasthost.hk team still needs to verify.
window.FH_DOCS = window.FH_DOCS || { topics: [], articles: [] };

window.FH_DOCS.updated = 'December 2026';

window.FH_DOCS.topics = [
  { id: 'getting-started', cat: 'GETTING STARTED', title: 'Your first site', blurb: 'Logins, Plesk basics, uploading files and pointing your domain.' },
  { id: 'domains', cat: 'DOMAINS', title: 'Domains & DNS', blurb: 'Register, transfer and renew domains. Nameservers and DNS records.' },
  { id: 'email', cat: 'EMAIL', title: 'Email hosting', blurb: 'Mailboxes, phone and computer setup, forwarding and spam.' },
  { id: 'wordpress', cat: 'WORDPRESS', title: 'WordPress', blurb: 'Install, speed up, migrate and fix common WordPress problems.' },
  { id: 'ecommerce', cat: 'ECOMMERCE', title: 'Online shops', blurb: 'Choosing a plan, WooCommerce, payments and keeping your shop fast.' },
  { id: 'billing', cat: 'BILLING', title: 'Billing & renewals', blurb: 'Ordering, invoices, payment methods, upgrades and cancelling.' },
  { id: 'security', cat: 'SECURITY', title: 'Security & SSL', blurb: 'Free SSL, HTTPS, malware clean-up and account security.' },
  { id: 'backups', cat: 'BACKUPS', title: 'Backups & restore', blurb: 'How backups work, restoring and keeping your own copies.' },
];

window.FH_DOCS.popular = ['pointing-domain', 'email-client-setup', 'setting-nameservers', 'free-ssl', 'install-wordpress', 'invoices-payment'];

window.FH_DOCS.articles = (window.FH_DOCS.articles || []).concat([

  // ───────── GETTING STARTED ─────────
  {
    id: 'first-login', topic: 'getting-started',
    title: 'Signing up & your first login',
    summary: 'What is in your welcome email, and the two logins you will use.',
    body: `
      <p>After you order a plan, we send a <strong>welcome email</strong> with everything you need. Keep it somewhere safe. It includes:</p>
      <ul>
        <li>Your <strong>client area</strong> login at <a href="https://portal.fasthost.hk">portal.fasthost.hk</a></li>
        <li>Your <strong>Plesk</strong> control panel link and username</li>
        <li>Which <strong>server</strong> your account is on (for example <code>mega-c1.fastbox.hk</code> or <code>mega-u1.fastbox.hk</code>)</li>
        <li>Our <strong>nameservers</strong> (<code>ns1.fastdns.hk</code> to <code>ns4.fastdns.hk</code>)</li>
      </ul>
      <h2>Two logins, two jobs</h2>
      <table class="kv">
        <tr><th>Client area<br><small>portal.fasthost.hk</small></th><td>Orders, invoices, payments, domains, upgrades and support tickets.</td></tr>
        <tr><th>Plesk<br><small>control panel</small></th><td>Your website, files, email accounts, databases, SSL and backups.</td></tr>
      </table>
      <h2>First steps</h2>
      <ol class="steps">
        <li>Open the welcome email and log in to the client area at <a href="https://portal.fasthost.hk">portal.fasthost.hk</a>.</li>
        <li>Change your password to something long and unique.</li>
        <li>Open Plesk using the link in the email.</li>
        <li>Point your domain to us (see <a href="#/article/pointing-domain">Pointing your domain</a>), then upload your site or install WordPress.</li>
      </ol>
      <div class="note">Can't find the welcome email? Check your spam folder, then email <a href="mailto:support@fasthost.hk">support@fasthost.hk</a> and we'll resend it.</div>`
  },
  {
    id: 'plesk-tour', topic: 'getting-started',
    title: 'Finding your way around Plesk',
    summary: 'A quick map of the Plesk sections you will use most.',
    body: `
      <p>Plesk is the control panel for your hosting. Open it from the link in your welcome email <span class="tbc">to confirm: or from the service page in the client area</span>.</p>
      <h2>The sections you'll use most</h2>
      <table class="kv">
        <tr><th>Websites &amp; Domains</th><td>Your domain's home screen: hosting settings, PHP version, DNS, SSL and logs.</td></tr>
        <tr><th>Mail</th><td>Create mailboxes, set forwarding, auto-replies and spam filtering.</td></tr>
        <tr><th>Files</th><td>File Manager. Upload, edit and unzip files in your browser.</td></tr>
        <tr><th>Databases</th><td>Create MySQL databases and open phpMyAdmin.</td></tr>
        <tr><th>WordPress</th><td>Install and manage WordPress sites (WP Toolkit).</td></tr>
        <tr><th>SSL/TLS Certificates</th><td>Get a free Let's Encrypt certificate.</td></tr>
        <tr><th>Backup Manager</th><td>Create, download and restore backups.</td></tr>
      </table>
      <div class="note">Your website's public files live in the <code>httpdocs</code> folder. Anything outside it is not visible on the web.</div>`
  },
  {
    id: 'uploading-files', topic: 'getting-started',
    title: 'Uploading your website files',
    summary: 'Upload with Plesk File Manager, or connect with an FTP app.',
    body: `
      <h2>Option 1: File Manager (easiest)</h2>
      <ol class="steps">
        <li>In Plesk, open <strong>Files</strong>.</li>
        <li>Open the <code>httpdocs</code> folder.</li>
        <li>Click <strong>Upload</strong> and choose your files. For many files, upload a single <code>.zip</code> and use <strong>Extract Files</strong>.</li>
        <li>Make sure your home page is named <code>index.html</code> or <code>index.php</code>.</li>
      </ol>
      <h2>Option 2: FTP app (FileZilla, Cyberduck…)</h2>
      <p>Find or create your FTP login in Plesk under <strong>Websites &amp; Domains → FTP Access</strong>.</p>
      <table class="kv">
        <tr><th>Host</th><td>Your domain name, or your server name from the welcome email</td></tr>
        <tr><th>Username / password</th><td>From <strong>FTP Access</strong> in Plesk</td></tr>
        <tr><th>Port</th><td>21 (FTP with TLS) <span class="tbc">to confirm: SFTP on port 22 available?</span></td></tr>
        <tr><th>Folder</th><td><code>httpdocs</code></td></tr>
      </table>
      <div class="warn">Always choose an encrypted connection (FTP over TLS or SFTP). Plain FTP sends your password unprotected.</div>`
  },
  {
    id: 'pointing-domain', topic: 'getting-started',
    title: 'Pointing your domain to fasthost.hk',
    summary: 'Connect your domain to your hosting so your site and email work.',
    body: `
      <h2>Domain registered with us?</h2>
      <p>Nothing to do. Domains registered at fasthost.hk already use our nameservers.</p>
      <h2>Domain registered somewhere else?</h2>
      <p>Log in to your current registrar and change the nameservers to:</p>
      <table class="kv mono">
        <tr><th>Nameserver 1</th><td>ns1.fastdns.hk</td></tr>
        <tr><th>Nameserver 2</th><td>ns2.fastdns.hk</td></tr>
        <tr><th>Nameserver 3</th><td>ns3.fastdns.hk</td></tr>
        <tr><th>Nameserver 4</th><td>ns4.fastdns.hk</td></tr>
      </table>
      <p>Changes usually show within a few hours, but can take up to 24–48 hours worldwide.</p>
      <h2>Prefer to keep your DNS elsewhere?</h2>
      <p>Keep your current nameservers and add these records at your DNS provider instead:</p>
      <ul>
        <li><strong>A record</strong> for <code>@</code> and <code>www</code> → your server IP address (shown in Plesk under <strong>Websites &amp; Domains → Hosting Settings</strong>)</li>
        <li><strong>MX record</strong> → your mail server, if you use our email</li>
      </ul>
      <div class="note">Moving an existing site? Upload it first, then switch DNS. Visitors move over without downtime.</div>`
  },

  // ───────── DOMAINS ─────────
  {
    id: 'register-domain', topic: 'domains',
    title: 'Registering or transferring a domain',
    summary: 'Get a new domain, or move one you already own to fasthost.hk.',
    body: `
      <h2>Register a new domain</h2>
      <ol class="steps">
        <li>Search for a name on our <a href="domains.html">Domains page</a>.</li>
        <li>Click <strong>Add to cart</strong> next to the one you want. You'll continue at the client area.</li>
        <li>Enter the owner's contact details and pay. Most domains are active within minutes.</li>
      </ol>
      <div class="note"><strong>.com.hk, .org.hk and .gov.hk</strong> need supporting documents, such as a Hong Kong Business Registration certificate. We'll email you if anything is needed.</div>
      <h2>Transfer a domain in</h2>
      <ol class="steps">
        <li>At your current registrar, <strong>unlock</strong> the domain and request the <strong>transfer (EPP / auth) code</strong>.</li>
        <li>Make sure the owner email address on the domain is correct. You'll need to approve the transfer.</li>
        <li>Order a transfer in the client area and enter the code.</li>
        <li>Approve the confirmation email. Most transfers finish within 5–7 days.</li>
      </ol>
      <p>Transferring usually adds one year to the domain's expiry date. Your website and email keep working during the transfer. <span class="tbc">to confirm: .hk transfer process and timing</span></p>`
  },
  {
    id: 'renew-domain', topic: 'domains',
    title: 'Renewing a domain & auto-renew',
    summary: 'Keep your domain from expiring, and what happens if it does.',
    body: `
      <p>Renewal costs the same as the price listed on our Domains page. No surprise jumps.</p>
      <h2>Renew manually</h2>
      <ol class="steps">
        <li>Log in at <a href="https://portal.fasthost.hk">portal.fasthost.hk</a>.</li>
        <li>Go to <strong>Domains</strong>, choose the domain and click <strong>Renew</strong>.</li>
        <li>Pick the number of years and pay the invoice.</li>
      </ol>
      <h2>Auto-renew</h2>
      <p>Domains renew automatically unless you turn auto-renew off. We email reminders before the expiry date, so keep your contact email up to date. <span class="tbc">to confirm: how auto-renew is switched on/off in the client area, and when reminders are sent</span></p>
      <h2>If a domain expires</h2>
      <div class="warn">When a domain expires, your website and email stop working. Expired domains enter a <strong>30-day grace period</strong> during which you can still renew. After that, the domain may be released and registered by someone else.</div>`
  },
  {
    id: 'setting-nameservers', topic: 'domains',
    title: 'Setting nameservers',
    summary: 'Our nameservers, where to change them, and how to check.',
    body: `
      <p>Nameservers tell the internet where to find your domain's DNS records. To use our hosting and DNS, set all four:</p>
      <table class="kv mono">
        <tr><th>NS 1</th><td>ns1.fastdns.hk</td></tr>
        <tr><th>NS 2</th><td>ns2.fastdns.hk</td></tr>
        <tr><th>NS 3</th><td>ns3.fastdns.hk</td></tr>
        <tr><th>NS 4</th><td>ns4.fastdns.hk</td></tr>
      </table>
      <h2>Where to change them</h2>
      <ul>
        <li><strong>Domain registered with us:</strong> client area → <strong>Domains</strong> → choose the domain → <strong>Nameservers</strong>.</li>
        <li><strong>Domain registered elsewhere:</strong> in your registrar's control panel, usually under "DNS" or "Nameservers".</li>
      </ul>
      <h2>Check it's working</h2>
      <p>On a computer, open a terminal or command prompt and run:</p>
      <pre><code>nslookup -type=ns yourdomain.com</code></pre>
      <p>You should see the four <code>fastdns.hk</code> names. Updates can take up to 24–48 hours.</p>`
  },
  {
    id: 'dns-records', topic: 'domains',
    title: 'Editing DNS records',
    summary: 'Add A, CNAME, MX and TXT records in Plesk.',
    body: `
      <p>If your domain uses our nameservers, you manage its DNS records in Plesk.</p>
      <ol class="steps">
        <li>In Plesk, go to <strong>Websites &amp; Domains</strong>.</li>
        <li>Open <strong>Hosting &amp; DNS → DNS</strong> for your domain.</li>
        <li>Click <strong>Add Record</strong>, choose the type, fill it in and save.</li>
      </ol>
      <h2>Common records</h2>
      <table class="kv">
        <tr><th>A</th><td>Points a name to an IP address. For example <code>shop</code> → <code>203.0.113.10</code>.</td></tr>
        <tr><th>CNAME</th><td>Points a name to another name. For example <code>www</code> → <code>yourdomain.com</code>.</td></tr>
        <tr><th>MX</th><td>Where email for your domain is delivered.</td></tr>
        <tr><th>TXT</th><td>Verification and email security (Google, Microsoft 365, SPF, DMARC).</td></tr>
      </table>
      <div class="note">Changes are usually live within minutes, but devices may cache old answers for up to the record's TTL (often 1 hour).</div>
      <div class="warn">Editing or deleting MX records can stop your email. If you're unsure, ask us first.</div>`
  },

  // ───────── EMAIL ─────────
  {
    id: 'create-mailbox', topic: 'email',
    title: 'Creating a mailbox',
    summary: 'Add an email address for your domain in Plesk.',
    body: `
      <ol class="steps">
        <li>In Plesk, open <strong>Mail</strong>.</li>
        <li>Click <strong>Create Email Address</strong>.</li>
        <li>Enter the name before the @ (for example <code>hello</code>) and a strong password.</li>
        <li>Leave <strong>Mailbox</strong> ticked and choose the size, then click <strong>OK</strong>.</li>
      </ol>
      <p>Each mailbox is 5 GB by default. You can upgrade a mailbox to 10 GB for HK$20/month (see add-ons on the <a href="hosting.html">Hosting page</a>).</p>
      <h2>Reading email</h2>
      <ul>
        <li><strong>Webmail:</strong> in your browser <span class="tbc">to confirm: webmail address, e.g. webmail.yourdomain.com</span></li>
        <li><strong>Phone or computer app:</strong> see <a href="#/article/email-client-setup">Setting up email on your phone or computer</a></li>
      </ul>`
  },
  {
    id: 'email-client-setup', topic: 'email',
    title: 'Setting up email on your phone or computer',
    summary: 'Server names and ports for iPhone, Android, Outlook and Apple Mail.',
    body: `
      <p>Use these settings in any email app. Your <strong>mail server</strong> depends on which server your account is on. It's shown in your welcome email.</p>
      <table class="kv">
        <tr><th>Mail server</th><td><code>mega-c1.fastbox.hk</code> or <code>mega-u1.fastbox.hk</code></td></tr>
        <tr><th>Username</th><td>Your full email address</td></tr>
        <tr><th>Password</th><td>The mailbox password you set in Plesk</td></tr>
        <tr><th>Incoming: IMAP</th><td>Port <strong>993</strong>, SSL/TLS (recommended)</td></tr>
        <tr><th>Incoming: POP3</th><td>Port <strong>995</strong>, SSL/TLS</td></tr>
        <tr><th>Outgoing: SMTP</th><td>Port <strong>465</strong> SSL/TLS, or <strong>587</strong> STARTTLS. Authentication: on, same login.</td></tr>
      </table>
      <p class="small"><span class="tbc">to confirm: ports above are Plesk's standard secure ports</span></p>
      <div class="note"><strong>IMAP or POP3?</strong> Choose IMAP. Your email stays on the server and syncs across your phone, laptop and webmail. POP3 downloads mail to one device.</div>
      <h2>iPhone / iPad</h2>
      <ol class="steps">
        <li><strong>Settings → Mail → Accounts → Add Account → Other → Add Mail Account</strong>.</li>
        <li>Enter your name, email and password, then choose <strong>IMAP</strong>.</li>
        <li>Enter the mail server above for both incoming and outgoing, and your full email as the username.</li>
      </ol>
      <h2>Android (Gmail app)</h2>
      <ol class="steps">
        <li>Open Gmail → your profile picture → <strong>Add another account → Other</strong>.</li>
        <li>Enter your email, choose <strong>Personal (IMAP)</strong>, then your password.</li>
        <li>Use the server and ports above for incoming and outgoing.</li>
      </ol>
      <h2>Outlook or Apple Mail</h2>
      <p>Add a new account, choose manual or advanced setup, select IMAP and enter the settings above.</p>`
  },
  {
    id: 'email-forwarding', topic: 'email',
    title: 'Forwarding, aliases & auto-replies',
    summary: 'Send mail to another inbox, add extra addresses, or set an out-of-office.',
    body: `
      <h2>Forward email to another address</h2>
      <ol class="steps">
        <li>In Plesk, open <strong>Mail</strong> and click the email address.</li>
        <li>Open the <strong>Forwarding</strong> tab and tick <strong>Switch on mail forwarding</strong>.</li>
        <li>Enter one or more addresses (one per line) and save.</li>
      </ol>
      <p>Want a forward-only address with no inbox? When creating the address, <strong>untick Mailbox</strong>, then set up forwarding.</p>
      <h2>Aliases</h2>
      <p>An alias is an extra address that delivers to the same mailbox, for example <code>sales@</code> arriving in <code>hello@</code>. Add it on the <strong>Email Aliases</strong> tab.</p>
      <h2>Auto-reply (out of office)</h2>
      <p>On the <strong>Auto-Reply</strong> tab, switch it on, write your message and optionally set an end date.</p>`
  },
  {
    id: 'spam-deliverability', topic: 'email',
    title: 'Spam, SPF, DKIM & DMARC',
    summary: 'Stop your email landing in spam, and filter the spam you receive.',
    body: `
      <p>Big email providers check three DNS records to decide whether your mail is genuine. Set all three.</p>
      <table class="kv">
        <tr><th>SPF</th><td>Lists the servers allowed to send for your domain. Added automatically when you use our nameservers.</td></tr>
        <tr><th>DKIM</th><td>Signs each message. In Plesk: <strong>Mail → Mail Settings</strong> → tick <strong>Use DKIM spam protection system to sign outgoing email messages</strong>.</td></tr>
        <tr><th>DMARC</th><td>Tells providers what to do with mail that fails. Start with a TXT record on <code>_dmarc</code>: <code>v=DMARC1; p=none; rua=mailto:you@yourdomain.com</code></td></tr>
      </table>
      <div class="note">Using another sender too (Google Workspace, Mailchimp, a CRM)? Add it to your SPF record, or their mail may be rejected. Ask us if you're unsure.</div>
      <h2>Filtering incoming spam</h2>
      <p>In Plesk, open <strong>Mail</strong>, click the address and open <strong>Spam Filter</strong>. Turn it on and choose whether to mark spam or move it to the Spam folder.</p>
      <h2>Sending limits</h2>
      <p>Each account can send up to <strong>150 emails per hour</strong>. For newsletters, use a dedicated email service. See our <a href="acceptable-use.html">Acceptable Use Policy</a>.</p>`
  },

  // ───────── WORDPRESS ─────────
  {
    id: 'install-wordpress', topic: 'wordpress',
    title: 'Installing WordPress',
    summary: 'Install WordPress in a couple of clicks with Plesk WP Toolkit.',
    body: `
      <ol class="steps">
        <li>In Plesk, open <strong>WordPress</strong> and click <strong>Install</strong>.</li>
        <li>Choose your domain. Leave the folder empty to install on the main address.</li>
        <li>Set the admin username, a strong password and your email. Avoid "admin" as the username.</li>
        <li>Click <strong>Install</strong>. It takes about a minute.</li>
      </ol>
      <p>Then log in at <code>yourdomain.com/wp-admin</code>.</p>
      <h2>Recommended first steps</h2>
      <ul>
        <li>Get a free SSL certificate first (see <a href="#/article/free-ssl">Getting a free SSL certificate</a>).</li>
        <li>In WP Toolkit, switch on <strong>automatic updates</strong> for WordPress core.</li>
        <li>Run the <strong>Security</strong> check in WP Toolkit and apply the recommended fixes.</li>
      </ul>`
  },
  {
    id: 'wordpress-speed', topic: 'wordpress',
    title: 'Making WordPress faster',
    summary: 'Simple changes that make the biggest difference to speed.',
    body: `
      <ol class="steps">
        <li><strong>Use the latest PHP.</strong> In Plesk: <strong>Websites &amp; Domains → PHP</strong>. Choose the newest version your theme and plugins support.</li>
        <li><strong>Add a caching plugin</strong> (for example LiteSpeed Cache, WP Super Cache or W3 Total Cache). Turn on page caching.</li>
        <li><strong>Shrink your images.</strong> Upload images no wider than about 2000px, and use an image optimisation plugin.</li>
        <li><strong>Remove what you don't use.</strong> Delete inactive plugins and themes. Each one adds weight and risk.</li>
        <li><strong>Choose a lightweight theme.</strong> Page builders with lots of effects slow pages down.</li>
      </ol>
      <div class="note">For visitors outside Hong Kong, or sites that attract attacks, our <strong>DDoS Protection &amp; CDN</strong> add-on serves your site from locations worldwide (HK$380/month).</div>`
  },
  {
    id: 'wordpress-migration', topic: 'wordpress',
    title: 'Moving your WordPress site to fasthost.hk',
    summary: 'Free migration by our engineers, or do it yourself.',
    body: `
      <h2>Let us do it (free)</h2>
      <p>Email <a href="mailto:support@fasthost.hk">support@fasthost.hk</a> with:</p>
      <ul>
        <li>Your domain name</li>
        <li>Your old host's control panel login (cPanel, Plesk, etc.), or a full backup file</li>
      </ul>
      <p>Our engineers move everything, usually within 24 hours, then tell you when to switch your DNS. There's no downtime and no charge.</p>
      <h2>Do it yourself</h2>
      <ol class="steps">
        <li>On your old site, install a migration plugin (for example All-in-One WP Migration or Duplicator) and export the site.</li>
        <li>Install WordPress on fasthost.hk (see <a href="#/article/install-wordpress">Installing WordPress</a>).</li>
        <li>Install the same plugin on the new site and import the file. WP Toolkit's <strong>Copy</strong> and <strong>Import</strong> tools can also help.</li>
        <li>Check the site works, then point your domain to us (see <a href="#/article/pointing-domain">Pointing your domain</a>).</li>
      </ol>`
  },
  {
    id: 'wordpress-plugin-issues', topic: 'wordpress',
    title: 'Fixing common WordPress problems',
    summary: 'White screens, database errors, redirect loops and 500 errors.',
    body: `
      <h2>Blank white screen or "critical error"</h2>
      <p>Usually a broken plugin or theme. In Plesk <strong>Files</strong>, go to <code>httpdocs/wp-content</code> and rename <code>plugins</code> to <code>plugins-off</code>. If the site returns, rename it back and switch plugins on one by one to find the culprit.</p>
      <h2>"Error establishing a database connection"</h2>
      <p>Check the database name, user and password in <code>wp-config.php</code> match those in Plesk <strong>Databases</strong>.</p>
      <h2>"Too many redirects"</h2>
      <p>Often caused by HTTPS settings. In WordPress <strong>Settings → General</strong>, make sure both addresses use the same <code>https://</code> URL, and that only one redirect to HTTPS is switched on.</p>
      <h2>500 Internal Server Error</h2>
      <p>Open <strong>Websites &amp; Domains → Logs</strong> in Plesk to see the exact error. Common causes are a bad <code>.htaccess</code> line or the PHP memory limit (raise <code>memory_limit</code> in <strong>PHP Settings</strong>).</p>
      <div class="note">Before changing anything big, make a backup in Plesk <strong>Backup Manager</strong> or WP Toolkit.</div>`
  },
]);
