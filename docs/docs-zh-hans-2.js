// fasthost.hk — 说明中心 简体中文（第 2 部分）
(function (L) {
  Object.assign(L.articles, {

    'ecommerce-plan': {
      title: '为网店选择方案',
      summary: '小型、成长中及繁忙的网店各适合哪个主机方案。',
      body: `
      <p>网店比一般介绍网站需要更多资源：产品图片、每张订单都在使用的数据库，以及绝不能慢的结账页面。</p>
      <table class="kv">
        <tr><th>刚起步<br><small>约 100 件产品以下</small></th><td>20 至 30 GB 的<strong>托管</strong>方案。更新由我们处理，并提供 24×7×365 电话及邮件支援。</td></tr>
        <tr><th>成长中<br><small>数百件产品，每天有订单</small></th><td>较大的<strong>托管</strong>方案（50 至 100 GB），再加上 <strong>DDoS 防护与 CDN</strong> 附加服务，提升速度及防护。</td></tr>
        <tr><th>繁忙或有季节性高峰</th><td><strong>独享托管</strong>：资源只供你的网店使用，并由我们的工程师全面代管。</td></tr>
      </table>
      <p>在<a href="compare.html">方案比较</a>页面比较各项限制，或<a href="contact.html">联络我们</a>，我们会为你推荐。</p>
      <div class="note">每间网店都需要 SSL（HTTPS），收款及建立顾客信任都必不可少。见<a href="#/article/free-ssl">取得免费 SSL 证书</a>。</div>`
    },
    'woocommerce-setup': {
      title: '建立 WooCommerce 网店',
      summary: '大约半小时，把 WordPress 网站变成网店。',
      body: `
      <ol class="steps">
        <li>安装 WordPress（见<a href="#/article/install-wordpress">安装 WordPress</a>）并取得免费 SSL 证书。</li>
        <li>在 WordPress 前往<strong>插件 → 安装插件</strong>，搜寻 <strong>WooCommerce</strong>，安装并启用。</li>
        <li>跟随设置精灵：商店地址、货币（HKD）、出售的商品及运送区域。</li>
        <li>在<strong>商品 → 新增</strong>加入第一件产品。</li>
        <li>设置收款方式（见<a href="#/article/payment-gateways">接受付款</a>），并下一张测试订单。</li>
      </ol>
      <h2>订单邮件</h2>
      <p>WooCommerce 会以邮件发送订单确认。请设置 DKIM 及 SPF 确保邮件能送达（见<a href="#/article/spam-deliverability">垃圾邮件、SPF、DKIM 及 DMARC</a>）。订单量大时，可考虑使用交易邮件服务。</p>`
    },
    'payment-gateways': {
      title: '接受付款',
      summary: '香港网店常用的付款方式，以及你需要准备甚么。',
      body: `
      <p>你的网店会连接到付款服务供应商，由对方安全地处理信用卡资料。卡号永远不会经过你的主机。</p>
      <table class="kv">
        <tr><th>Stripe</th><td>信用卡、Apple Pay 及 Google Pay。提供免费的 WooCommerce 插件。</td></tr>
        <tr><th>PayPal</th><td>知名度高，方便海外买家。</td></tr>
        <tr><th>本地付款方式</th><td>转数快、PayMe、Alipay HK 及 WeChat Pay 可透过不同供应商的插件使用。</td></tr>
      </table>
      <h2>正式上线前</h2>
      <ul>
        <li>SSL 必须已启用，网站必须能以 <code>https://</code> 开启。</li>
        <li>使用供应商的<strong>测试模式</strong>，下几张测试订单。</li>
        <li>确认你和顾客都收到订单邮件。</li>
      </ul>
      <div class="note">我们负责托管网店。付款账户、手续费及结算由你与付款服务供应商处理。</div>`
    },
    'shop-performance': {
      title: '保持网店快速及安全',
      summary: '网店的速度及安全检查清单。',
      body: `
      <h2>速度</h2>
      <ul>
        <li>使用快取插件，但<strong>购物车、结账及账户页面不要快取</strong>。大部分支援网店的快取插件会自动处理。</li>
        <li>上传前先优化产品图片。</li>
        <li>尽量减少插件，每多一个插件都会在每个页面运行。</li>
        <li>如有香港以外的访客，可考虑 <strong>DDoS 防护与 CDN</strong> 附加服务。</li>
      </ul>
      <h2>安全</h2>
      <ul>
        <li>保持 WordPress、WooCommerce、主题及插件为最新版本，WP Toolkit 可自动更新。</li>
        <li>每个管理员账户都使用独一无二的强密码。</li>
        <li>加入<strong>网站恶意程序扫描</strong>附加服务（每月 HK$20），每月扫描一次。</li>
        <li>每次更新前先建立备份（见<a href="#/article/how-backups-work">备份如何运作</a>）。</li>
      </ul>`
    },

    'ordering': {
      title: '订购主机服务',
      summary: '如何订购方案，以及之后会发生甚么。',
      body: `
      <ol class="steps">
        <li>在<a href="hosting.html">主机页面</a>选择方案，按<strong>即时配置</strong>。</li>
        <li>你会转到客户区 <a href="https://portal.fasthost.hk">portal.fasthost.hk</a> 继续。建立账户或登录。</li>
        <li>选择域名（新域名、转移或已拥有的域名）及任何附加服务。</li>
        <li>缴付第一张发票。主机会自动开通并寄出欢迎邮件，通常只需数分钟。<span class="tbc">待确认：新订单是否需要人手审核</span></li>
      </ol>
      <p>不确定选哪个方案？可先<a href="contact.html">联络我们</a>。</p>`
    },
    'invoices-payment': {
      title: '发票及付款方式',
      summary: '在哪里找到发票、如何付款，以及更改付款方式。',
      body: `
      <p>所有价格以<strong>港币（HKD）</strong>计算。方案按月或按年预先收费。</p>
      <h2>查看及下载发票</h2>
      <ol class="steps">
        <li>登录 <a href="https://portal.fasthost.hk">portal.fasthost.hk</a>。</li>
        <li>打开<strong>账单 → 发票</strong>。</li>
        <li>按一下发票即可查看、付款或下载 PDF。</li>
      </ol>
      <h2>付款方式</h2>
      <p><span class="tbc">待确认：接受的付款方式（例如信用卡、转数快、PayPal、银行转账）</span></p>
      <p>如要更改已储存的付款方式，请前往客户区的<strong>账单 → 付款方式</strong>。<span class="tbc">待确认：HostBill 中的选单名称</span></p>
      <h2>续期提醒</h2>
      <p>我们会在每次续期前以邮件发送发票。如果我们调高现有方案的价格，会在你下次续期前至少 60 天通知你。</p>`
    },
    'upgrade-plan': {
      title: '升级或降级方案',
      summary: '随时转到较大或较小的方案。',
      body: `
      <ol class="steps">
        <li>在客户区打开<strong>服务</strong>，选择你的主机方案。</li>
        <li>按<strong>升级／降级</strong>并选择新方案。<span class="tbc">待确认：HostBill 中的按钮名称</span></li>
        <li>缴付差额。费用按比例计算，你只需支付计费期内余下时间的差额。</li>
      </ol>
      <p>你的网站、文件及邮件会保留在原处，不需要迁移。</p>
      <div class="note">由共享主机转到<strong>独享托管</strong>？请<a href="contact.html">联络我们</a>，我们的工程师会与你一起规划迁移。</div>`
    },
    'cancelling': {
      title: '取消服务',
      summary: '如何取消，以及你的资料会怎样处理。',
      body: `
      <ol class="steps">
        <li>在客户区打开<strong>服务</strong>，选择该服务。</li>
        <li>按<strong>申请取消</strong>，选择<strong>于计费期结束时</strong>或立即取消。<span class="tbc">待确认：HostBill 中的用字</span></li>
      </ol>
      <p>不用打电话，也没有挽留优惠。你的网站会保持在线，直至已付费的期间结束。</p>
      <div class="warn">服务结束后，我们会保留你的资料 <strong>7 天</strong>，然后永久删除。请先下载备份（见<a href="#/article/download-backup">下载备份</a>）。</div>
      <p>域名与主机是分开的。取消主机不会取消域名。如不再需要域名，请关闭其自动续期。</p>`
    },

    'free-ssl': {
      title: '取得免费 SSL 证书',
      summary: "在 Plesk 中以免费的 Let's Encrypt 证书开启 HTTPS。",
      body: `
      <p>域名必须先指向 fasthost.hk，才能签发证书（见<a href="#/article/pointing-domain">把域名指向 fasthost.hk</a>）。</p>
      <ol class="steps">
        <li>在 Plesk 中前往<strong>网站与域名</strong>，打开 <strong>SSL/TLS 证书</strong>。</li>
        <li>在 Let's Encrypt 下按<strong>安装</strong>（或免费取得）。</li>
        <li>勾选<strong>包括「www」子域名</strong>，如有选项亦可勾选<strong>保护网页邮箱</strong>。</li>
        <li>按<strong>免费取得</strong>。一分钟内便会签发，并会自动续期。</li>
      </ol>
      <h2>把所有人转到 HTTPS</h2>
      <p>在<strong>主机设置</strong>中，勾选<strong>由 HTTP 永久 301 重新导向至 HTTPS（SEO 安全）</strong>。</p>
      <div class="note">企业需要付费证书？我们的 <strong>SSL/TLS 支援</strong>附加服务（每月 HK$50）提供域名验证（DV）证书。</div>`
    },
    'account-security': {
      title: '保障你的账户安全',
      summary: '密码、联络资料，以及怀疑被入侵时应怎样做。',
      body: `
      <ul>
        <li><strong>使用不同的密码</strong>登录客户区、Plesk、WordPress 及每个邮箱。密码管理器能让这件事变得简单。</li>
        <li><strong>开启双重认证</strong>（如有提供）。<span class="tbc">待确认：客户区／Plesk 是否提供双重认证</span></li>
        <li><strong>保持联络资料为最新</strong>，以便我们在紧急事故时联络你。</li>
        <li><strong>不要共用登录。</strong>为网页设计师建立独立的 FTP 或 WordPress 用户，完成工作后删除。</li>
        <li><strong>保持软件更新。</strong>过时的插件是网站被入侵最常见的途径。</li>
      </ul>
      <div class="warn">怀疑有人进入了你的账户？请立即更改密码，并邮件至 <a href="mailto:security@fasthost.hk">security@fasthost.hk</a>。</div>`
    },
    'malware-scanning': {
      title: '恶意程序扫描',
      summary: '如何扫描你的网站，以及每月扫描附加服务。',
      body: `
      <p>恶意程序是隐藏在网站中的有害程序码，通常经由过时的插件或被盗的密码加入。征状包括奇怪的重新导向、垃圾页面、浏览器警告或网站变慢。</p>
      <h2>每月扫描</h2>
      <p>在<a href="hosting.html">主机页面</a>的附加服务中加入<strong>网站恶意程序扫描</strong>（每月 HK$20），我们会每月扫描你的网站并告诉你结果。<span class="tbc">待确认：扫描结果如何通知客户</span></p>
      <h2>WordPress 网站</h2>
      <p>执行 Plesk WP Toolkit 的<strong>安全</strong>检查，一键加强常见的弱点。</p>`
    },
    'hacked-site': {
      title: '复原被入侵的网站',
      summary: '网站被入侵时，应按步骤怎样做。',
      body: `
      <ol class="steps">
        <li><strong>通知我们。</strong>邮件至 <a href="mailto:security@fasthost.hk">security@fasthost.hk</a> 或致电 <a href="tel:+85228020318">(852) 2802-0318</a>，我们可协助找出原因。</li>
        <li><strong>更改所有密码：</strong>客户区、Plesk、FTP、数据库、WordPress 管理员及邮箱。</li>
        <li><strong>还原干净的备份</strong>，选择问题出现之前的备份（见<a href="#/article/restore-site">还原你的网站</a>）。</li>
        <li><strong>更新所有东西：</strong>WordPress、主题及插件，并删除不用的。</li>
        <li><strong>检查有没有陌生的管理员账户</strong>，如有请在 WordPress 中删除。</li>
        <li>如 Google 显示警告，请在 Google Search Console <strong>要求审查</strong>。</li>
      </ol>
      <div class="note">如被入侵的网站开始发送垃圾邮件或攻击他人，我们可能会暂停该网站以保护其他客户。我们一定会说明原因，并协助你恢复网站。</div>`
    },

    'how-backups-work': {
      title: '备份如何运作',
      summary: '我们备份甚么、备份频率，以及为何你也应保留自己的副本。',
      body: `
      <p>我们每晚自动备份你的主机账户，包括网站文件、数据库及邮件。<span class="tbc">待确认：备份保留多少天，以及是否包括邮件</span></p>
      <h2>大改动前自行备份</h2>
      <ol class="steps">
        <li>在 Plesk 中打开<strong>备份管理员</strong>。</li>
        <li>按<strong>备份</strong>，选择要包括的内容，然后开始。</li>
      </ol>
      <div class="warn">我们的备份是一道安全网，并非保证。重要的资料请自行保留副本，最好存放在主机账户以外的地方。</div>`
    },
    'restore-site': {
      title: '还原你的网站',
      summary: '还原文件、数据库或整个网站。',
      body: `
      <ol class="steps">
        <li>在 Plesk 中打开<strong>备份管理员</strong>。</li>
        <li>从清单中选择问题出现之前的备份。</li>
        <li>选择要还原的内容：全部，或只还原文件、数据库或邮件。</li>
        <li>按<strong>还原</strong>。</li>
      </ol>
      <div class="note">如只想还原单一文件，打开备份，浏览到该文件并只还原它。</div>
      <p>找不到需要的备份？请邮件至 <a href="mailto:support@fasthost.hk">support@fasthost.hk</a>，注明日期及想还原的内容。<span class="tbc">待确认：是否可应要求还原较旧的服务器备份</span></p>`
    },
    'download-backup': {
      title: '下载备份',
      summary: '把网站的完整副本储存到你的电脑。',
      body: `
      <ol class="steps">
        <li>在 Plesk 中打开<strong>备份管理员</strong>。</li>
        <li>建立新备份，或选择现有的备份。</li>
        <li>按一下备份，再按<strong>下载</strong>。你可以设置密码保护文件。</li>
      </ol>
      <p>把文件储存在电脑或云端硬碟。日后可在备份管理员中上传并还原，即使是新账户也可以。</p>`
    },
    'backup-schedule': {
      title: '设置自己的备份排程',
      summary: '让 Plesk 按你的排程自动备份。',
      body: `
      <ol class="steps">
        <li>在 Plesk 中打开<strong>备份管理员 → 排程</strong>。</li>
        <li>勾选<strong>启用此备份工作</strong>。</li>
        <li>选择频率（每日或每周）、要包括的内容及保留多少份。</li>
        <li>可选：把备份传送到远端储存，例如 FTP、Google Drive 或 Amazon S3（如你的 Plesk 有提供）。<span class="tbc">待确认：已启用的远端储存选项</span></li>
      </ol>
      <div class="note">备份会占用你的储存空间。请保留合理数量的副本，或把备份传送到远端储存。</div>`
    },
  });
})(window.FH_DOCS_I18N['zh-Hans']);
