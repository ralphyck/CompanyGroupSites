// fasthost.hk — 说明中心 简体中文（第 1 部分）
window.FH_DOCS_I18N = window.FH_DOCS_I18N || {};
window.FH_DOCS_I18N['zh-Hans'] = window.FH_DOCS_I18N['zh-Hans'] || { topics: {}, articles: {} };
(function (L) {
  L.updated = '2026年12月';
  Object.assign(L.topics, {
    'getting-started': { cat: '新手入门', title: '建立你的第一个网站', blurb: '登录、Plesk 基本操作、上传文件及设置域名指向。' },
    'domains': { cat: '域名', title: '域名与 DNS', blurb: '注册、转移及续期域名，名称服务器与 DNS 记录。' },
    'email': { cat: '邮件', title: '邮箱托管', blurb: '邮箱、手机及电脑设置、转寄与垃圾邮件。' },
    'wordpress': { cat: 'WORDPRESS', title: 'WordPress', blurb: '安装、加速、迁移及修正常见的 WordPress 问题。' },
    'ecommerce': { cat: '网店', title: '网上商店', blurb: '选择方案、WooCommerce、收款及保持网店速度。' },
    'billing': { cat: '账单', title: '账单与续期', blurb: '订购、发票、付款方式、升级及取消服务。' },
    'security': { cat: '安全', title: '安全与 SSL', blurb: '免费 SSL、HTTPS、清除恶意程序及账户安全。' },
    'backups': { cat: '备份', title: '备份与还原', blurb: '备份如何运作、还原及保留你自己的副本。' },
  });
  Object.assign(L.articles, {

    'first-login': {
      title: '注册及首次登录',
      summary: '欢迎邮件包含甚么，以及你会用到的两个登录。',
      body: `
      <p>订购方案后，我们会寄出一封<strong>欢迎邮件</strong>，内含你需要的所有资料，请妥善保存。内容包括：</p>
      <ul>
        <li>你的<strong>客户区</strong>登录：<a href="https://portal.fasthost.hk">portal.fasthost.hk</a></li>
        <li>你的 <strong>Plesk</strong> 控制台连结及用户名</li>
        <li>你的账户所在的<strong>服务器</strong>（例如 <code>mega-c1.fastbox.hk</code> 或 <code>mega-u1.fastbox.hk</code>）</li>
        <li>我们的<strong>名称服务器</strong>（<code>ns1.fastdns.hk</code> 至 <code>ns4.fastdns.hk</code>）</li>
      </ul>
      <h2>两个登录，各有用途</h2>
      <table class="kv">
        <tr><th>客户区<br><small>portal.fasthost.hk</small></th><td>订单、发票、付款、域名、升级及支援工单。</td></tr>
        <tr><th>Plesk<br><small>控制台</small></th><td>你的网站、文件、邮件账户、数据库、SSL 及备份。</td></tr>
      </table>
      <h2>第一步</h2>
      <ol class="steps">
        <li>打开欢迎邮件，登录客户区 <a href="https://portal.fasthost.hk">portal.fasthost.hk</a>。</li>
        <li>把密码改为一个够长而且独一无二的密码。</li>
        <li>使用邮件中的连结打开 Plesk。</li>
        <li>把域名指向我们（见<a href="#/article/pointing-domain">把域名指向 fasthost.hk</a>），然后上传网站或安装 WordPress。</li>
      </ol>
      <div class="note">找不到欢迎邮件？请先查看垃圾邮件匣，然后邮件至 <a href="mailto:support@fasthost.hk">support@fasthost.hk</a>，我们会重新发送。</div>`
    },
    'plesk-tour': {
      title: '认识 Plesk 控制台',
      summary: '你最常用的 Plesk 功能一览。',
      body: `
      <p>Plesk 是你主机服务的控制台。可透过欢迎邮件中的连结打开<span class="tbc">待确认：或从客户区的服务页面进入</span>。</p>
      <h2>最常用的功能</h2>
      <table class="kv">
        <tr><th>网站与域名</th><td>域名的主页面：主机设置、PHP 版本、DNS、SSL 及日志。</td></tr>
        <tr><th>邮件</th><td>建立邮箱，设置转寄、自动回复及垃圾邮件过滤。</td></tr>
        <tr><th>文件</th><td>文件管理员，在浏览器中上传、编辑及解压文件。</td></tr>
        <tr><th>数据库</th><td>建立 MySQL 数据库及打开 phpMyAdmin。</td></tr>
        <tr><th>WordPress</th><td>安装及管理 WordPress 网站（WP Toolkit）。</td></tr>
        <tr><th>SSL/TLS 证书</th><td>取得免费的 Let's Encrypt 证书。</td></tr>
        <tr><th>备份管理员</th><td>建立、下载及还原备份。</td></tr>
      </table>
      <div class="note">网站的公开文件存放在 <code>httpdocs</code> 资料夹中，资料夹以外的文件不会在网上显示。</div>`
    },
    'uploading-files': {
      title: '上传网站文件',
      summary: '使用 Plesk 文件管理员上传，或以 FTP 程序连接。',
      body: `
      <h2>方法 1：文件管理员（最简单）</h2>
      <ol class="steps">
        <li>在 Plesk 中打开<strong>文件</strong>。</li>
        <li>打开 <code>httpdocs</code> 资料夹。</li>
        <li>按<strong>上传</strong>并选择文件。文件较多时，可上传一个 <code>.zip</code> 档，再使用<strong>解压文件</strong>。</li>
        <li>确保首页档名为 <code>index.html</code> 或 <code>index.php</code>。</li>
      </ol>
      <h2>方法 2：FTP 程序（FileZilla、Cyberduck 等）</h2>
      <p>在 Plesk 的<strong>网站与域名 → FTP 存取</strong>中查看或建立 FTP 登录。</p>
      <table class="kv">
        <tr><th>主机</th><td>你的域名名称，或欢迎邮件中的服务器名称</td></tr>
        <tr><th>用户名 / 密码</th><td>来自 Plesk 的 <strong>FTP 存取</strong></td></tr>
        <tr><th>端口</th><td>21（FTP over TLS）<span class="tbc">待确认：是否提供 22 埠的 SFTP？</span></td></tr>
        <tr><th>资料夹</th><td><code>httpdocs</code></td></tr>
      </table>
      <div class="warn">请一定选择加密连线（FTP over TLS 或 SFTP）。普通 FTP 会以未加密方式传送你的密码。</div>`
    },
    'pointing-domain': {
      title: '把域名指向 fasthost.hk',
      summary: '把域名连接到你的主机，让网站和邮件正常运作。',
      body: `
      <h2>域名在我们这里注册？</h2>
      <p>甚么都不用做。在 fasthost.hk 注册的域名已经使用我们的名称服务器。</p>
      <h2>域名在其他地方注册？</h2>
      <p>登录你目前的注册商，把名称服务器改为：</p>
      <table class="kv mono">
        <tr><th>名称服务器 1</th><td>ns1.fastdns.hk</td></tr>
        <tr><th>名称服务器 2</th><td>ns2.fastdns.hk</td></tr>
        <tr><th>名称服务器 3</th><td>ns3.fastdns.hk</td></tr>
        <tr><th>名称服务器 4</th><td>ns4.fastdns.hk</td></tr>
      </table>
      <p>更改通常在数小时内生效，但全球生效最长可能需要 24 至 48 小时。</p>
      <h2>想把 DNS 留在其他地方？</h2>
      <p>保留目前的名称服务器，并在你的 DNS 供应商加入以下记录：</p>
      <ul>
        <li><code>@</code> 及 <code>www</code> 的 <strong>A 记录</strong> → 你的服务器 IP 位址（在 Plesk 的<strong>网站与域名 → 主机设置</strong>中显示）</li>
        <li><strong>MX 记录</strong> → 你的邮件服务器（如使用我们的邮件）</li>
      </ul>
      <div class="note">迁移现有网站？先上传网站，再切换 DNS，访客便能无缝过渡，不会停机。</div>`
    },

    'register-domain': {
      title: '注册或转移域名',
      summary: '注册新域名，或把你已拥有的域名转到 fasthost.hk。',
      body: `
      <h2>注册新域名</h2>
      <ol class="steps">
        <li>在我们的<a href="domains.html">域名页面</a>搜寻名称。</li>
        <li>在想要的域名旁按<strong>加入购物车</strong>，然后会转到客户区继续。</li>
        <li>填写持有人的联络资料并付款。大部分域名会在数分钟内生效。</li>
      </ol>
      <div class="note"><strong>.com.hk、.org.hk 及 .gov.hk</strong> 需要提交证明文件，例如香港商业登记证。如有需要，我们会以邮件通知你。</div>
      <h2>转入域名</h2>
      <ol class="steps">
        <li>在目前的注册商<strong>解锁</strong>域名，并索取<strong>转移码（EPP / 授权码）</strong>。</li>
        <li>确保域名持有人的邮件地址正确，你需要批准转移。</li>
        <li>在客户区订购转移并输入转移码。</li>
        <li>批准确认邮件。大部分转移会在 5 至 7 天内完成。</li>
      </ol>
      <p>转移通常会令域名的到期日延长一年。转移期间，你的网站和邮件会照常运作。<span class="tbc">待确认：.hk 域名的转移流程及所需时间</span></p>`
    },
    'renew-domain': {
      title: '续期域名及自动续期',
      summary: '避免域名过期，以及过期后会发生甚么。',
      body: `
      <p>续期价格与域名页面上列出的价格相同，不会突然加价。</p>
      <h2>手动续期</h2>
      <ol class="steps">
        <li>登录 <a href="https://portal.fasthost.hk">portal.fasthost.hk</a>。</li>
        <li>前往<strong>域名</strong>，选择域名并按<strong>续期</strong>。</li>
        <li>选择年期并缴付发票。</li>
      </ol>
      <h2>自动续期</h2>
      <p>除非你关闭自动续期，域名会自动续期。我们会在到期前以邮件提醒你，请确保联络邮件是最新的。<span class="tbc">待确认：如何在客户区开关自动续期，以及何时发送提醒</span></p>
      <h2>域名过期后</h2>
      <div class="warn">域名过期后，你的网站和邮件会停止运作。过期域名会进入 <strong>30 天宽限期</strong>，期间仍可续期。宽限期过后，域名可能会被释出，并由其他人注册。</div>`
    },
    'setting-nameservers': {
      title: '设置名称服务器',
      summary: '我们的名称服务器、在哪里更改，以及如何检查。',
      body: `
      <p>名称服务器告诉互联网到哪里找你域名的 DNS 记录。如要使用我们的主机及 DNS，请设置以下四个：</p>
      <table class="kv mono">
        <tr><th>NS 1</th><td>ns1.fastdns.hk</td></tr>
        <tr><th>NS 2</th><td>ns2.fastdns.hk</td></tr>
        <tr><th>NS 3</th><td>ns3.fastdns.hk</td></tr>
        <tr><th>NS 4</th><td>ns4.fastdns.hk</td></tr>
      </table>
      <h2>在哪里更改</h2>
      <ul>
        <li><strong>在我们这里注册的域名：</strong>客户区 → <strong>域名</strong> → 选择域名 → <strong>名称服务器</strong>。</li>
        <li><strong>在其他地方注册的域名：</strong>在注册商的控制台中，通常在「DNS」或「名称服务器」之下。</li>
      </ul>
      <h2>检查是否生效</h2>
      <p>在电脑上打开终端机或命令提示字元，然后执行：</p>
      <pre><code>nslookup -type=ns yourdomain.com</code></pre>
      <p>你应该会看到四个 <code>fastdns.hk</code> 名称。更新最长可能需要 24 至 48 小时。</p>`
    },
    'dns-records': {
      title: '编辑 DNS 记录',
      summary: '在 Plesk 中加入 A、CNAME、MX 及 TXT 记录。',
      body: `
      <p>如果你的域名使用我们的名称服务器，可以在 Plesk 中管理 DNS 记录。</p>
      <ol class="steps">
        <li>在 Plesk 中前往<strong>网站与域名</strong>。</li>
        <li>打开域名的<strong>主机与 DNS → DNS</strong>。</li>
        <li>按<strong>新增记录</strong>，选择类型，填写后储存。</li>
      </ol>
      <h2>常见记录</h2>
      <table class="kv">
        <tr><th>A</th><td>把名称指向 IP 位址。例如 <code>shop</code> → <code>203.0.113.10</code>。</td></tr>
        <tr><th>CNAME</th><td>把名称指向另一个名称。例如 <code>www</code> → <code>yourdomain.com</code>。</td></tr>
        <tr><th>MX</th><td>你域名的邮件送往哪里。</td></tr>
        <tr><th>TXT</th><td>验证及邮件安全（Google、Microsoft 365、SPF、DMARC）。</td></tr>
      </table>
      <div class="note">更改通常在数分钟内生效，但装置可能会按记录的 TTL（通常 1 小时）保留旧答案。</div>
      <div class="warn">编辑或删除 MX 记录可能会令邮件停止运作。如不确定，请先问我们。</div>`
    },

    'create-mailbox': {
      title: '建立邮箱',
      summary: '在 Plesk 中为你的域名新增邮件地址。',
      body: `
      <ol class="steps">
        <li>在 Plesk 中打开<strong>邮件</strong>。</li>
        <li>按<strong>建立邮件地址</strong>。</li>
        <li>输入 @ 前面的名称（例如 <code>hello</code>）及一个强密码。</li>
        <li>保留勾选<strong>邮箱</strong>并选择容量，然后按<strong>确定</strong>。</li>
      </ol>
      <p>每个邮箱预设为 5 GB。你可以每月 HK$20 把邮箱升级至 10 GB（见<a href="hosting.html">主机页面</a>的附加服务）。</p>
      <h2>阅读邮件</h2>
      <ul>
        <li><strong>网页邮箱：</strong>在浏览器中使用<span class="tbc">待确认：网页邮箱地址，例如 webmail.yourdomain.com</span></li>
        <li><strong>手机或电脑程序：</strong>见<a href="#/article/email-client-setup">在手机或电脑设置邮件</a></li>
      </ul>`
    },
    'email-client-setup': {
      title: '在手机或电脑设置邮件',
      summary: 'iPhone、Android、Outlook 及 Apple Mail 的服务器名称与端口。',
      body: `
      <p>任何邮件程序都可使用以下设置。你的<strong>邮件服务器</strong>取决于账户所在的服务器，详见欢迎邮件。</p>
      <table class="kv">
        <tr><th>邮件服务器</th><td><code>mega-c1.fastbox.hk</code> 或 <code>mega-u1.fastbox.hk</code></td></tr>
        <tr><th>用户名</th><td>你的完整邮件地址</td></tr>
        <tr><th>密码</th><td>你在 Plesk 设置的邮箱密码</td></tr>
        <tr><th>收件：IMAP</th><td>端口 <strong>993</strong>，SSL/TLS（建议）</td></tr>
        <tr><th>收件：POP3</th><td>端口 <strong>995</strong>，SSL/TLS</td></tr>
        <tr><th>寄件：SMTP</th><td>端口 <strong>465</strong> SSL/TLS，或 <strong>587</strong> STARTTLS。需要验证，使用相同登录。</td></tr>
      </table>
      <p class="small"><span class="tbc">待确认：以上为 Plesk 标准的加密端口</span></p>
      <div class="note"><strong>选 IMAP 还是 POP3？</strong>请选 IMAP。邮件会保留在服务器上，并在手机、电脑及网页邮箱之间同步。POP3 会把邮件下载到单一装置。</div>
      <h2>iPhone / iPad</h2>
      <ol class="steps">
        <li><strong>设置 → 邮件 → 账户 → 加入账户 → 其他 → 加入邮件账户</strong>。</li>
        <li>输入名称、邮件及密码，然后选择 <strong>IMAP</strong>。</li>
        <li>收件及寄件服务器都输入上面的邮件服务器，用户名输入完整邮件地址。</li>
      </ol>
      <h2>Android（Gmail 应用程序）</h2>
      <ol class="steps">
        <li>打开 Gmail → 你的头像 → <strong>新增其他账户 → 其他</strong>。</li>
        <li>输入邮件，选择<strong>个人（IMAP）</strong>，再输入密码。</li>
        <li>收件及寄件均使用上面的服务器及端口。</li>
      </ol>
      <h2>Outlook 或 Apple Mail</h2>
      <p>新增账户，选择手动或进阶设置，选择 IMAP 并输入以上设置。</p>`
    },
    'email-forwarding': {
      title: '转寄、别名及自动回复',
      summary: '把邮件转到其他邮箱、新增额外地址，或设置不在办公室回复。',
      body: `
      <h2>把邮件转寄到其他地址</h2>
      <ol class="steps">
        <li>在 Plesk 中打开<strong>邮件</strong>，按一下邮件地址。</li>
        <li>打开<strong>转寄</strong>分页，勾选<strong>开启邮件转寄</strong>。</li>
        <li>输入一个或多个地址（每行一个）并储存。</li>
      </ol>
      <p>想要一个只转寄、没有邮箱的地址？建立地址时<strong>取消勾选邮箱</strong>，然后设置转寄。</p>
      <h2>别名</h2>
      <p>别名是一个额外地址，邮件会送到同一个邮箱，例如寄往 <code>sales@</code> 的邮件会送到 <code>hello@</code>。可在<strong>邮件别名</strong>分页中新增。</p>
      <h2>自动回复（不在办公室）</h2>
      <p>在<strong>自动回复</strong>分页中开启，撰写讯息，并可选择设置结束日期。</p>`
    },
    'spam-deliverability': {
      title: '垃圾邮件、SPF、DKIM 及 DMARC',
      summary: '避免你的邮件被当成垃圾邮件，并过滤收到的垃圾邮件。',
      body: `
      <p>大型邮件供应商会检查三项 DNS 记录，以判断你的邮件是否可信。请三项都设置好。</p>
      <table class="kv">
        <tr><th>SPF</th><td>列出可代表你域名寄信的服务器。使用我们的名称服务器时会自动加入。</td></tr>
        <tr><th>DKIM</th><td>为每封邮件加上签署。在 Plesk：<strong>邮件 → 邮件设置</strong> → 勾选<strong>使用 DKIM 垃圾邮件防护系统签署寄出的邮件</strong>。</td></tr>
        <tr><th>DMARC</th><td>告诉供应商如何处理未通过检查的邮件。可先在 <code>_dmarc</code> 加入 TXT 记录：<code>v=DMARC1; p=none; rua=mailto:you@yourdomain.com</code></td></tr>
      </table>
      <div class="note">同时使用其他寄件服务（Google Workspace、Mailchimp、CRM）？请把它加入 SPF 记录，否则邮件可能会被拒收。如不确定，请问我们。</div>
      <h2>过滤收到的垃圾邮件</h2>
      <p>在 Plesk 中打开<strong>邮件</strong>，按一下地址并打开<strong>垃圾邮件过滤器</strong>。开启后，选择标记垃圾邮件或把它移到垃圾邮件匣。</p>
      <h2>寄件上限</h2>
      <p>每个账户每小时最多可寄出 <strong>150 封邮件</strong>。如需发送电子报，请使用专门的邮件服务。详见我们的<a href="acceptable-use.html">可接受使用政策</a>。</p>`
    },

    'install-wordpress': {
      title: '安装 WordPress',
      summary: '用 Plesk WP Toolkit 点几下就能安装 WordPress。',
      body: `
      <ol class="steps">
        <li>在 Plesk 中打开 <strong>WordPress</strong>，按<strong>安装</strong>。</li>
        <li>选择域名。资料夹留空即安装在主网址。</li>
        <li>设置管理员用户名、强密码及邮件。请避免使用「admin」作为用户名。</li>
        <li>按<strong>安装</strong>，约需一分钟。</li>
      </ol>
      <p>完成后在 <code>yourdomain.com/wp-admin</code> 登录。</p>
      <h2>建议的第一步</h2>
      <ul>
        <li>先取得免费 SSL 证书（见<a href="#/article/free-ssl">取得免费 SSL 证书</a>）。</li>
        <li>在 WP Toolkit 中为 WordPress 核心开启<strong>自动更新</strong>。</li>
        <li>执行 WP Toolkit 的<strong>安全</strong>检查，并套用建议的修正。</li>
      </ul>`
    },
    'wordpress-speed': {
      title: '令 WordPress 更快',
      summary: '对速度影响最大的几项简单改动。',
      body: `
      <ol class="steps">
        <li><strong>使用最新的 PHP。</strong>在 Plesk：<strong>网站与域名 → PHP</strong>。选择主题及插件支援的最新版本。</li>
        <li><strong>加入快取插件</strong>（例如 LiteSpeed Cache、WP Super Cache 或 W3 Total Cache），并开启页面快取。</li>
        <li><strong>压缩图片。</strong>上传的图片宽度不要超过约 2000px，并使用图片优化插件。</li>
        <li><strong>移除不用的东西。</strong>删除停用的插件及主题，每一个都会增加负担和风险。</li>
        <li><strong>选择轻量的主题。</strong>效果繁多的页面建构工具会拖慢网页。</li>
      </ol>
      <div class="note">如访客来自香港以外，或网站容易受攻击，我们的 <strong>DDoS 防护与 CDN</strong> 附加服务可从全球各地提供你的网站（每月 HK$380）。</div>`
    },
    'wordpress-migration': {
      title: '把 WordPress 网站搬到 fasthost.hk',
      summary: '由我们的工程师免费迁移，或自行处理。',
      body: `
      <h2>交给我们（免费）</h2>
      <p>邮件至 <a href="mailto:support@fasthost.hk">support@fasthost.hk</a>，并提供：</p>
      <ul>
        <li>你的域名名称</li>
        <li>旧主机的控制台登录（cPanel、Plesk 等），或完整的备份档</li>
      </ul>
      <p>我们的工程师会迁移所有内容，通常在 24 小时内完成，然后通知你何时切换 DNS。不会停机，也不收费。</p>
      <h2>自行迁移</h2>
      <ol class="steps">
        <li>在旧网站安装迁移插件（例如 All-in-One WP Migration 或 Duplicator）并汇出网站。</li>
        <li>在 fasthost.hk 安装 WordPress（见<a href="#/article/install-wordpress">安装 WordPress</a>）。</li>
        <li>在新网站安装同一个插件并汇入文件。WP Toolkit 的<strong>复制</strong>及<strong>汇入</strong>工具也能帮忙。</li>
        <li>确认网站正常后，把域名指向我们（见<a href="#/article/pointing-domain">把域名指向 fasthost.hk</a>）。</li>
      </ol>`
    },
    'wordpress-plugin-issues': {
      title: '修正常见的 WordPress 问题',
      summary: '空白页面、数据库错误、重新导向循环及 500 错误。',
      body: `
      <h2>空白页面或「严重错误」</h2>
      <p>通常是插件或主题出错。在 Plesk 的<strong>文件</strong>中，前往 <code>httpdocs/wp-content</code>，把 <code>plugins</code> 改名为 <code>plugins-off</code>。如网站恢复，再改回原名，然后逐一开启插件找出问题所在。</p>
      <h2>「建立数据库连线时发生错误」</h2>
      <p>检查 <code>wp-config.php</code> 中的数据库名称、用户及密码是否与 Plesk <strong>数据库</strong>中的一致。</p>
      <h2>「重新导向次数过多」</h2>
      <p>通常由 HTTPS 设置引起。在 WordPress 的<strong>设置 → 一般</strong>中，确保两个网址都使用相同的 <code>https://</code> 网址，并只开启一个转到 HTTPS 的重新导向。</p>
      <h2>500 内部服务器错误</h2>
      <p>在 Plesk 打开<strong>网站与域名 → 日志</strong>查看确切错误。常见原因是 <code>.htaccess</code> 中有错误的一行，或 PHP 记忆体上限不足（在 <strong>PHP 设置</strong>中提高 <code>memory_limit</code>）。</p>
      <div class="note">进行任何大改动前，请先在 Plesk 的<strong>备份管理员</strong>或 WP Toolkit 中建立备份。</div>`
    },
  });
})(window.FH_DOCS_I18N['zh-Hans']);
