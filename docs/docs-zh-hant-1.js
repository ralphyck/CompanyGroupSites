// fasthost.hk — 說明中心 繁體中文（第 1 部分）
window.FH_DOCS_I18N = window.FH_DOCS_I18N || {};
window.FH_DOCS_I18N['zh-Hant'] = window.FH_DOCS_I18N['zh-Hant'] || { topics: {}, articles: {} };
(function (L) {
  L.updated = '2026年12月';
  Object.assign(L.topics, {
    'getting-started': { cat: '新手入門', title: '建立你的第一個網站', blurb: '登入、Plesk 基本操作、上載檔案及設定網域指向。' },
    'domains': { cat: '網域', title: '網域與 DNS', blurb: '註冊、轉移及續期網域，名稱伺服器與 DNS 記錄。' },
    'email': { cat: '電郵', title: '電郵寄存', blurb: '電郵信箱、手機及電腦設定、轉寄與垃圾郵件。' },
    'wordpress': { cat: 'WORDPRESS', title: 'WordPress', blurb: '安裝、加速、搬遷及修正常見的 WordPress 問題。' },
    'ecommerce': { cat: '網店', title: '網上商店', blurb: '選擇方案、WooCommerce、收款及保持網店速度。' },
    'billing': { cat: '帳單', title: '帳單與續期', blurb: '訂購、發票、付款方式、升級及取消服務。' },
    'security': { cat: '安全', title: '安全與 SSL', blurb: '免費 SSL、HTTPS、清除惡意程式及帳戶安全。' },
    'backups': { cat: '備份', title: '備份與還原', blurb: '備份如何運作、還原及保留你自己的副本。' },
  });
  Object.assign(L.articles, {

    'first-login': {
      title: '註冊及首次登入',
      summary: '歡迎電郵包含甚麼，以及你會用到的兩個登入。',
      body: `
      <p>訂購方案後，我們會寄出一封<strong>歡迎電郵</strong>，內含你需要的所有資料，請妥善保存。內容包括：</p>
      <ul>
        <li>你的<strong>客戶區</strong>登入：<a href="https://portal.fasthost.hk">portal.fasthost.hk</a></li>
        <li>你的 <strong>Plesk</strong> 控制台連結及用戶名稱</li>
        <li>你的帳戶所在的<strong>伺服器</strong>（例如 <code>mega-c1.fastbox.hk</code> 或 <code>mega-u1.fastbox.hk</code>）</li>
        <li>我們的<strong>名稱伺服器</strong>（<code>ns1.fastdns.hk</code> 至 <code>ns4.fastdns.hk</code>）</li>
      </ul>
      <h2>兩個登入，各有用途</h2>
      <table class="kv">
        <tr><th>客戶區<br><small>portal.fasthost.hk</small></th><td>訂單、發票、付款、網域、升級及支援工單。</td></tr>
        <tr><th>Plesk<br><small>控制台</small></th><td>你的網站、檔案、電郵帳戶、資料庫、SSL 及備份。</td></tr>
      </table>
      <h2>第一步</h2>
      <ol class="steps">
        <li>打開歡迎電郵，登入客戶區 <a href="https://portal.fasthost.hk">portal.fasthost.hk</a>。</li>
        <li>把密碼改為一個夠長而且獨一無二的密碼。</li>
        <li>使用電郵中的連結打開 Plesk。</li>
        <li>把網域指向我們（見<a href="#/article/pointing-domain">把網域指向 fasthost.hk</a>），然後上載網站或安裝 WordPress。</li>
      </ol>
      <div class="note">找不到歡迎電郵？請先查看垃圾郵件匣，然後電郵至 <a href="mailto:support@fasthost.hk">support@fasthost.hk</a>，我們會重新發送。</div>`
    },
    'plesk-tour': {
      title: '認識 Plesk 控制台',
      summary: '你最常用的 Plesk 功能一覽。',
      body: `
      <p>Plesk 是你主機服務的控制台。可透過歡迎電郵中的連結打開<span class="tbc">待確認：或從客戶區的服務頁面進入</span>。</p>
      <h2>最常用的功能</h2>
      <table class="kv">
        <tr><th>網站與網域</th><td>網域的主頁面：主機設定、PHP 版本、DNS、SSL 及日誌。</td></tr>
        <tr><th>郵件</th><td>建立電郵信箱，設定轉寄、自動回覆及垃圾郵件過濾。</td></tr>
        <tr><th>檔案</th><td>檔案管理員，在瀏覽器中上載、編輯及解壓檔案。</td></tr>
        <tr><th>資料庫</th><td>建立 MySQL 資料庫及打開 phpMyAdmin。</td></tr>
        <tr><th>WordPress</th><td>安裝及管理 WordPress 網站（WP Toolkit）。</td></tr>
        <tr><th>SSL/TLS 憑證</th><td>取得免費的 Let's Encrypt 憑證。</td></tr>
        <tr><th>備份管理員</th><td>建立、下載及還原備份。</td></tr>
      </table>
      <div class="note">網站的公開檔案存放在 <code>httpdocs</code> 資料夾中，資料夾以外的檔案不會在網上顯示。</div>`
    },
    'uploading-files': {
      title: '上載網站檔案',
      summary: '使用 Plesk 檔案管理員上載，或以 FTP 程式連接。',
      body: `
      <h2>方法 1：檔案管理員（最簡單）</h2>
      <ol class="steps">
        <li>在 Plesk 中打開<strong>檔案</strong>。</li>
        <li>打開 <code>httpdocs</code> 資料夾。</li>
        <li>按<strong>上載</strong>並選擇檔案。檔案較多時，可上載一個 <code>.zip</code> 檔，再使用<strong>解壓檔案</strong>。</li>
        <li>確保首頁檔名為 <code>index.html</code> 或 <code>index.php</code>。</li>
      </ol>
      <h2>方法 2：FTP 程式（FileZilla、Cyberduck 等）</h2>
      <p>在 Plesk 的<strong>網站與網域 → FTP 存取</strong>中查看或建立 FTP 登入。</p>
      <table class="kv">
        <tr><th>主機</th><td>你的網域名稱，或歡迎電郵中的伺服器名稱</td></tr>
        <tr><th>用戶名稱 / 密碼</th><td>來自 Plesk 的 <strong>FTP 存取</strong></td></tr>
        <tr><th>連接埠</th><td>21（FTP over TLS）<span class="tbc">待確認：是否提供 22 埠的 SFTP？</span></td></tr>
        <tr><th>資料夾</th><td><code>httpdocs</code></td></tr>
      </table>
      <div class="warn">請一定選擇加密連線（FTP over TLS 或 SFTP）。普通 FTP 會以未加密方式傳送你的密碼。</div>`
    },
    'pointing-domain': {
      title: '把網域指向 fasthost.hk',
      summary: '把網域連接到你的主機，讓網站和電郵正常運作。',
      body: `
      <h2>網域在我們這裡註冊？</h2>
      <p>甚麼都不用做。在 fasthost.hk 註冊的網域已經使用我們的名稱伺服器。</p>
      <h2>網域在其他地方註冊？</h2>
      <p>登入你目前的註冊商，把名稱伺服器改為：</p>
      <table class="kv mono">
        <tr><th>名稱伺服器 1</th><td>ns1.fastdns.hk</td></tr>
        <tr><th>名稱伺服器 2</th><td>ns2.fastdns.hk</td></tr>
        <tr><th>名稱伺服器 3</th><td>ns3.fastdns.hk</td></tr>
        <tr><th>名稱伺服器 4</th><td>ns4.fastdns.hk</td></tr>
      </table>
      <p>更改通常在數小時內生效，但全球生效最長可能需要 24 至 48 小時。</p>
      <h2>想把 DNS 留在其他地方？</h2>
      <p>保留目前的名稱伺服器，並在你的 DNS 供應商加入以下記錄：</p>
      <ul>
        <li><code>@</code> 及 <code>www</code> 的 <strong>A 記錄</strong> → 你的伺服器 IP 位址（在 Plesk 的<strong>網站與網域 → 主機設定</strong>中顯示）</li>
        <li><strong>MX 記錄</strong> → 你的郵件伺服器（如使用我們的電郵）</li>
      </ul>
      <div class="note">搬遷現有網站？先上載網站，再切換 DNS，訪客便能無縫過渡，不會停機。</div>`
    },

    'register-domain': {
      title: '註冊或轉移網域',
      summary: '註冊新網域，或把你已擁有的網域轉到 fasthost.hk。',
      body: `
      <h2>註冊新網域</h2>
      <ol class="steps">
        <li>在我們的<a href="domains.html">網域頁面</a>搜尋名稱。</li>
        <li>在想要的網域旁按<strong>加入購物車</strong>，然後會轉到客戶區繼續。</li>
        <li>填寫持有人的聯絡資料並付款。大部分網域會在數分鐘內生效。</li>
      </ol>
      <div class="note"><strong>.com.hk、.org.hk 及 .gov.hk</strong> 需要提交證明文件，例如香港商業登記證。如有需要，我們會以電郵通知你。</div>
      <h2>轉入網域</h2>
      <ol class="steps">
        <li>在目前的註冊商<strong>解鎖</strong>網域，並索取<strong>轉移碼（EPP / 授權碼）</strong>。</li>
        <li>確保網域持有人的電郵地址正確，你需要批准轉移。</li>
        <li>在客戶區訂購轉移並輸入轉移碼。</li>
        <li>批准確認電郵。大部分轉移會在 5 至 7 天內完成。</li>
      </ol>
      <p>轉移通常會令網域的到期日延長一年。轉移期間，你的網站和電郵會照常運作。<span class="tbc">待確認：.hk 網域的轉移流程及所需時間</span></p>`
    },
    'renew-domain': {
      title: '續期網域及自動續期',
      summary: '避免網域過期，以及過期後會發生甚麼。',
      body: `
      <p>續期價格與網域頁面上列出的價格相同，不會突然加價。</p>
      <h2>手動續期</h2>
      <ol class="steps">
        <li>登入 <a href="https://portal.fasthost.hk">portal.fasthost.hk</a>。</li>
        <li>前往<strong>網域</strong>，選擇網域並按<strong>續期</strong>。</li>
        <li>選擇年期並繳付發票。</li>
      </ol>
      <h2>自動續期</h2>
      <p>除非你關閉自動續期，網域會自動續期。我們會在到期前以電郵提醒你，請確保聯絡電郵是最新的。<span class="tbc">待確認：如何在客戶區開關自動續期，以及何時發送提醒</span></p>
      <h2>網域過期後</h2>
      <div class="warn">網域過期後，你的網站和電郵會停止運作。過期網域會進入 <strong>30 天寬限期</strong>，期間仍可續期。寬限期過後，網域可能會被釋出，並由其他人註冊。</div>`
    },
    'setting-nameservers': {
      title: '設定名稱伺服器',
      summary: '我們的名稱伺服器、在哪裡更改，以及如何檢查。',
      body: `
      <p>名稱伺服器告訴互聯網到哪裡找你網域的 DNS 記錄。如要使用我們的主機及 DNS，請設定以下四個：</p>
      <table class="kv mono">
        <tr><th>NS 1</th><td>ns1.fastdns.hk</td></tr>
        <tr><th>NS 2</th><td>ns2.fastdns.hk</td></tr>
        <tr><th>NS 3</th><td>ns3.fastdns.hk</td></tr>
        <tr><th>NS 4</th><td>ns4.fastdns.hk</td></tr>
      </table>
      <h2>在哪裡更改</h2>
      <ul>
        <li><strong>在我們這裡註冊的網域：</strong>客戶區 → <strong>網域</strong> → 選擇網域 → <strong>名稱伺服器</strong>。</li>
        <li><strong>在其他地方註冊的網域：</strong>在註冊商的控制台中，通常在「DNS」或「名稱伺服器」之下。</li>
      </ul>
      <h2>檢查是否生效</h2>
      <p>在電腦上打開終端機或命令提示字元，然後執行：</p>
      <pre><code>nslookup -type=ns yourdomain.com</code></pre>
      <p>你應該會看到四個 <code>fastdns.hk</code> 名稱。更新最長可能需要 24 至 48 小時。</p>`
    },
    'dns-records': {
      title: '編輯 DNS 記錄',
      summary: '在 Plesk 中加入 A、CNAME、MX 及 TXT 記錄。',
      body: `
      <p>如果你的網域使用我們的名稱伺服器，可以在 Plesk 中管理 DNS 記錄。</p>
      <ol class="steps">
        <li>在 Plesk 中前往<strong>網站與網域</strong>。</li>
        <li>打開網域的<strong>主機與 DNS → DNS</strong>。</li>
        <li>按<strong>新增記錄</strong>，選擇類型，填寫後儲存。</li>
      </ol>
      <h2>常見記錄</h2>
      <table class="kv">
        <tr><th>A</th><td>把名稱指向 IP 位址。例如 <code>shop</code> → <code>203.0.113.10</code>。</td></tr>
        <tr><th>CNAME</th><td>把名稱指向另一個名稱。例如 <code>www</code> → <code>yourdomain.com</code>。</td></tr>
        <tr><th>MX</th><td>你網域的電郵送往哪裡。</td></tr>
        <tr><th>TXT</th><td>驗證及電郵安全（Google、Microsoft 365、SPF、DMARC）。</td></tr>
      </table>
      <div class="note">更改通常在數分鐘內生效，但裝置可能會按記錄的 TTL（通常 1 小時）保留舊答案。</div>
      <div class="warn">編輯或刪除 MX 記錄可能會令電郵停止運作。如不確定，請先問我們。</div>`
    },

    'create-mailbox': {
      title: '建立電郵信箱',
      summary: '在 Plesk 中為你的網域新增電郵地址。',
      body: `
      <ol class="steps">
        <li>在 Plesk 中打開<strong>郵件</strong>。</li>
        <li>按<strong>建立電郵地址</strong>。</li>
        <li>輸入 @ 前面的名稱（例如 <code>hello</code>）及一個強密碼。</li>
        <li>保留勾選<strong>信箱</strong>並選擇容量，然後按<strong>確定</strong>。</li>
      </ol>
      <p>每個信箱預設為 5 GB。你可以每月 HK$20 把信箱升級至 10 GB（見<a href="hosting.html">主機頁面</a>的附加服務）。</p>
      <h2>閱讀電郵</h2>
      <ul>
        <li><strong>網頁郵件：</strong>在瀏覽器中使用<span class="tbc">待確認：網頁郵件地址，例如 webmail.yourdomain.com</span></li>
        <li><strong>手機或電腦程式：</strong>見<a href="#/article/email-client-setup">在手機或電腦設定電郵</a></li>
      </ul>`
    },
    'email-client-setup': {
      title: '在手機或電腦設定電郵',
      summary: 'iPhone、Android、Outlook 及 Apple Mail 的伺服器名稱與連接埠。',
      body: `
      <p>任何電郵程式都可使用以下設定。你的<strong>郵件伺服器</strong>取決於帳戶所在的伺服器，詳見歡迎電郵。</p>
      <table class="kv">
        <tr><th>郵件伺服器</th><td><code>mega-c1.fastbox.hk</code> 或 <code>mega-u1.fastbox.hk</code></td></tr>
        <tr><th>用戶名稱</th><td>你的完整電郵地址</td></tr>
        <tr><th>密碼</th><td>你在 Plesk 設定的信箱密碼</td></tr>
        <tr><th>收件：IMAP</th><td>連接埠 <strong>993</strong>，SSL/TLS（建議）</td></tr>
        <tr><th>收件：POP3</th><td>連接埠 <strong>995</strong>，SSL/TLS</td></tr>
        <tr><th>寄件：SMTP</th><td>連接埠 <strong>465</strong> SSL/TLS，或 <strong>587</strong> STARTTLS。需要驗證，使用相同登入。</td></tr>
      </table>
      <p class="small"><span class="tbc">待確認：以上為 Plesk 標準的加密連接埠</span></p>
      <div class="note"><strong>選 IMAP 還是 POP3？</strong>請選 IMAP。電郵會保留在伺服器上，並在手機、電腦及網頁郵件之間同步。POP3 會把郵件下載到單一裝置。</div>
      <h2>iPhone / iPad</h2>
      <ol class="steps">
        <li><strong>設定 → 郵件 → 帳戶 → 加入帳戶 → 其他 → 加入郵件帳戶</strong>。</li>
        <li>輸入名稱、電郵及密碼，然後選擇 <strong>IMAP</strong>。</li>
        <li>收件及寄件伺服器都輸入上面的郵件伺服器，用戶名稱輸入完整電郵地址。</li>
      </ol>
      <h2>Android（Gmail 應用程式）</h2>
      <ol class="steps">
        <li>打開 Gmail → 你的頭像 → <strong>新增其他帳戶 → 其他</strong>。</li>
        <li>輸入電郵，選擇<strong>個人（IMAP）</strong>，再輸入密碼。</li>
        <li>收件及寄件均使用上面的伺服器及連接埠。</li>
      </ol>
      <h2>Outlook 或 Apple Mail</h2>
      <p>新增帳戶，選擇手動或進階設定，選擇 IMAP 並輸入以上設定。</p>`
    },
    'email-forwarding': {
      title: '轉寄、別名及自動回覆',
      summary: '把郵件轉到其他信箱、新增額外地址，或設定不在辦公室回覆。',
      body: `
      <h2>把電郵轉寄到其他地址</h2>
      <ol class="steps">
        <li>在 Plesk 中打開<strong>郵件</strong>，按一下電郵地址。</li>
        <li>打開<strong>轉寄</strong>分頁，勾選<strong>開啟郵件轉寄</strong>。</li>
        <li>輸入一個或多個地址（每行一個）並儲存。</li>
      </ol>
      <p>想要一個只轉寄、沒有信箱的地址？建立地址時<strong>取消勾選信箱</strong>，然後設定轉寄。</p>
      <h2>別名</h2>
      <p>別名是一個額外地址，郵件會送到同一個信箱，例如寄往 <code>sales@</code> 的郵件會送到 <code>hello@</code>。可在<strong>電郵別名</strong>分頁中新增。</p>
      <h2>自動回覆（不在辦公室）</h2>
      <p>在<strong>自動回覆</strong>分頁中開啟，撰寫訊息，並可選擇設定結束日期。</p>`
    },
    'spam-deliverability': {
      title: '垃圾郵件、SPF、DKIM 及 DMARC',
      summary: '避免你的電郵被當成垃圾郵件，並過濾收到的垃圾郵件。',
      body: `
      <p>大型電郵供應商會檢查三項 DNS 記錄，以判斷你的郵件是否可信。請三項都設定好。</p>
      <table class="kv">
        <tr><th>SPF</th><td>列出可代表你網域寄信的伺服器。使用我們的名稱伺服器時會自動加入。</td></tr>
        <tr><th>DKIM</th><td>為每封郵件加上簽署。在 Plesk：<strong>郵件 → 郵件設定</strong> → 勾選<strong>使用 DKIM 垃圾郵件防護系統簽署寄出的電郵</strong>。</td></tr>
        <tr><th>DMARC</th><td>告訴供應商如何處理未通過檢查的郵件。可先在 <code>_dmarc</code> 加入 TXT 記錄：<code>v=DMARC1; p=none; rua=mailto:you@yourdomain.com</code></td></tr>
      </table>
      <div class="note">同時使用其他寄件服務（Google Workspace、Mailchimp、CRM）？請把它加入 SPF 記錄，否則郵件可能會被拒收。如不確定，請問我們。</div>
      <h2>過濾收到的垃圾郵件</h2>
      <p>在 Plesk 中打開<strong>郵件</strong>，按一下地址並打開<strong>垃圾郵件過濾器</strong>。開啟後，選擇標記垃圾郵件或把它移到垃圾郵件匣。</p>
      <h2>寄件上限</h2>
      <p>每個帳戶每小時最多可寄出 <strong>150 封電郵</strong>。如需發送電子報，請使用專門的電郵服務。詳見我們的<a href="acceptable-use.html">可接受使用政策</a>。</p>`
    },

    'install-wordpress': {
      title: '安裝 WordPress',
      summary: '用 Plesk WP Toolkit 點幾下就能安裝 WordPress。',
      body: `
      <ol class="steps">
        <li>在 Plesk 中打開 <strong>WordPress</strong>，按<strong>安裝</strong>。</li>
        <li>選擇網域。資料夾留空即安裝在主網址。</li>
        <li>設定管理員用戶名稱、強密碼及電郵。請避免使用「admin」作為用戶名稱。</li>
        <li>按<strong>安裝</strong>，約需一分鐘。</li>
      </ol>
      <p>完成後在 <code>yourdomain.com/wp-admin</code> 登入。</p>
      <h2>建議的第一步</h2>
      <ul>
        <li>先取得免費 SSL 憑證（見<a href="#/article/free-ssl">取得免費 SSL 憑證</a>）。</li>
        <li>在 WP Toolkit 中為 WordPress 核心開啟<strong>自動更新</strong>。</li>
        <li>執行 WP Toolkit 的<strong>安全</strong>檢查，並套用建議的修正。</li>
      </ul>`
    },
    'wordpress-speed': {
      title: '令 WordPress 更快',
      summary: '對速度影響最大的幾項簡單改動。',
      body: `
      <ol class="steps">
        <li><strong>使用最新的 PHP。</strong>在 Plesk：<strong>網站與網域 → PHP</strong>。選擇佈景主題及外掛支援的最新版本。</li>
        <li><strong>加入快取外掛</strong>（例如 LiteSpeed Cache、WP Super Cache 或 W3 Total Cache），並開啟頁面快取。</li>
        <li><strong>壓縮圖片。</strong>上載的圖片寬度不要超過約 2000px，並使用圖片優化外掛。</li>
        <li><strong>移除不用的東西。</strong>刪除停用的外掛及佈景主題，每一個都會增加負擔和風險。</li>
        <li><strong>選擇輕量的佈景主題。</strong>效果繁多的頁面建構工具會拖慢網頁。</li>
      </ol>
      <div class="note">如訪客來自香港以外，或網站容易受攻擊，我們的 <strong>DDoS 防護與 CDN</strong> 附加服務可從全球各地提供你的網站（每月 HK$380）。</div>`
    },
    'wordpress-migration': {
      title: '把 WordPress 網站搬到 fasthost.hk',
      summary: '由我們的工程師免費搬遷，或自行處理。',
      body: `
      <h2>交給我們（免費）</h2>
      <p>電郵至 <a href="mailto:support@fasthost.hk">support@fasthost.hk</a>，並提供：</p>
      <ul>
        <li>你的網域名稱</li>
        <li>舊主機的控制台登入（cPanel、Plesk 等），或完整的備份檔</li>
      </ul>
      <p>我們的工程師會搬遷所有內容，通常在 24 小時內完成，然後通知你何時切換 DNS。不會停機，也不收費。</p>
      <h2>自行搬遷</h2>
      <ol class="steps">
        <li>在舊網站安裝搬遷外掛（例如 All-in-One WP Migration 或 Duplicator）並匯出網站。</li>
        <li>在 fasthost.hk 安裝 WordPress（見<a href="#/article/install-wordpress">安裝 WordPress</a>）。</li>
        <li>在新網站安裝同一個外掛並匯入檔案。WP Toolkit 的<strong>複製</strong>及<strong>匯入</strong>工具也能幫忙。</li>
        <li>確認網站正常後，把網域指向我們（見<a href="#/article/pointing-domain">把網域指向 fasthost.hk</a>）。</li>
      </ol>`
    },
    'wordpress-plugin-issues': {
      title: '修正常見的 WordPress 問題',
      summary: '空白頁面、資料庫錯誤、重新導向循環及 500 錯誤。',
      body: `
      <h2>空白頁面或「嚴重錯誤」</h2>
      <p>通常是外掛或佈景主題出錯。在 Plesk 的<strong>檔案</strong>中，前往 <code>httpdocs/wp-content</code>，把 <code>plugins</code> 改名為 <code>plugins-off</code>。如網站恢復，再改回原名，然後逐一開啟外掛找出問題所在。</p>
      <h2>「建立資料庫連線時發生錯誤」</h2>
      <p>檢查 <code>wp-config.php</code> 中的資料庫名稱、用戶及密碼是否與 Plesk <strong>資料庫</strong>中的一致。</p>
      <h2>「重新導向次數過多」</h2>
      <p>通常由 HTTPS 設定引起。在 WordPress 的<strong>設定 → 一般</strong>中，確保兩個網址都使用相同的 <code>https://</code> 網址，並只開啟一個轉到 HTTPS 的重新導向。</p>
      <h2>500 內部伺服器錯誤</h2>
      <p>在 Plesk 打開<strong>網站與網域 → 日誌</strong>查看確切錯誤。常見原因是 <code>.htaccess</code> 中有錯誤的一行，或 PHP 記憶體上限不足（在 <strong>PHP 設定</strong>中提高 <code>memory_limit</code>）。</p>
      <div class="note">進行任何大改動前，請先在 Plesk 的<strong>備份管理員</strong>或 WP Toolkit 中建立備份。</div>`
    },
  });
})(window.FH_DOCS_I18N['zh-Hant']);
