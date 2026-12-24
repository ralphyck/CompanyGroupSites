// fasthost.hk — 說明中心 繁體中文（第 2 部分）
(function (L) {
  Object.assign(L.articles, {

    'ecommerce-plan': {
      title: '為網店選擇方案',
      summary: '小型、成長中及繁忙的網店各適合哪個主機方案。',
      body: `
      <p>網店比一般介紹網站需要更多資源：產品圖片、每張訂單都在使用的資料庫，以及絕不能慢的結帳頁面。</p>
      <table class="kv">
        <tr><th>剛起步<br><small>約 100 件產品以下</small></th><td>20 至 30 GB 的<strong>託管</strong>方案。更新由我們處理，並提供 24×7×365 電話及電郵支援。</td></tr>
        <tr><th>成長中<br><small>數百件產品，每天有訂單</small></th><td>較大的<strong>託管</strong>方案（50 至 100 GB），再加上 <strong>DDoS 防護與 CDN</strong> 附加服務，提升速度及防護。</td></tr>
        <tr><th>繁忙或有季節性高峰</th><td><strong>獨享託管</strong>：資源只供你的網店使用，並由我們的工程師全面代管。</td></tr>
      </table>
      <p>在<a href="compare.html">方案比較</a>頁面比較各項限制，或<a href="contact.html">聯絡我們</a>，我們會為你推薦。</p>
      <div class="note">每間網店都需要 SSL（HTTPS），收款及建立顧客信任都必不可少。見<a href="#/article/free-ssl">取得免費 SSL 憑證</a>。</div>`
    },
    'woocommerce-setup': {
      title: '建立 WooCommerce 網店',
      summary: '大約半小時，把 WordPress 網站變成網店。',
      body: `
      <ol class="steps">
        <li>安裝 WordPress（見<a href="#/article/install-wordpress">安裝 WordPress</a>）並取得免費 SSL 憑證。</li>
        <li>在 WordPress 前往<strong>外掛 → 安裝外掛</strong>，搜尋 <strong>WooCommerce</strong>，安裝並啟用。</li>
        <li>跟隨設定精靈：商店地址、貨幣（HKD）、出售的商品及運送區域。</li>
        <li>在<strong>商品 → 新增</strong>加入第一件產品。</li>
        <li>設定收款方式（見<a href="#/article/payment-gateways">接受付款</a>），並下一張測試訂單。</li>
      </ol>
      <h2>訂單電郵</h2>
      <p>WooCommerce 會以電郵發送訂單確認。請設定 DKIM 及 SPF 確保郵件能送達（見<a href="#/article/spam-deliverability">垃圾郵件、SPF、DKIM 及 DMARC</a>）。訂單量大時，可考慮使用交易電郵服務。</p>`
    },
    'payment-gateways': {
      title: '接受付款',
      summary: '香港網店常用的付款方式，以及你需要準備甚麼。',
      body: `
      <p>你的網店會連接到付款服務供應商，由對方安全地處理信用卡資料。卡號永遠不會經過你的主機。</p>
      <table class="kv">
        <tr><th>Stripe</th><td>信用卡、Apple Pay 及 Google Pay。提供免費的 WooCommerce 外掛。</td></tr>
        <tr><th>PayPal</th><td>知名度高，方便海外買家。</td></tr>
        <tr><th>本地付款方式</th><td>轉數快、PayMe、Alipay HK 及 WeChat Pay 可透過不同供應商的外掛使用。</td></tr>
      </table>
      <h2>正式上線前</h2>
      <ul>
        <li>SSL 必須已啟用，網站必須能以 <code>https://</code> 開啟。</li>
        <li>使用供應商的<strong>測試模式</strong>，下幾張測試訂單。</li>
        <li>確認你和顧客都收到訂單電郵。</li>
      </ul>
      <div class="note">我們負責寄存網店。付款帳戶、手續費及結算由你與付款服務供應商處理。</div>`
    },
    'shop-performance': {
      title: '保持網店快速及安全',
      summary: '網店的速度及安全檢查清單。',
      body: `
      <h2>速度</h2>
      <ul>
        <li>使用快取外掛，但<strong>購物車、結帳及帳戶頁面不要快取</strong>。大部分支援網店的快取外掛會自動處理。</li>
        <li>上載前先優化產品圖片。</li>
        <li>盡量減少外掛，每多一個外掛都會在每個頁面運行。</li>
        <li>如有香港以外的訪客，可考慮 <strong>DDoS 防護與 CDN</strong> 附加服務。</li>
      </ul>
      <h2>安全</h2>
      <ul>
        <li>保持 WordPress、WooCommerce、佈景主題及外掛為最新版本，WP Toolkit 可自動更新。</li>
        <li>每個管理員帳戶都使用獨一無二的強密碼。</li>
        <li>加入<strong>網站惡意程式掃描</strong>附加服務（每月 HK$20），每月掃描一次。</li>
        <li>每次更新前先建立備份（見<a href="#/article/how-backups-work">備份如何運作</a>）。</li>
      </ul>`
    },

    'ordering': {
      title: '訂購主機服務',
      summary: '如何訂購方案，以及之後會發生甚麼。',
      body: `
      <ol class="steps">
        <li>在<a href="hosting.html">主機頁面</a>選擇方案，按<strong>進行部署</strong>。</li>
        <li>你會轉到客戶區 <a href="https://portal.fasthost.hk">portal.fasthost.hk</a> 繼續。建立帳戶或登入。</li>
        <li>選擇網域（新網域、轉移或已擁有的網域）及任何附加服務。</li>
        <li>繳付第一張發票。主機會自動開通並寄出歡迎電郵，通常只需數分鐘。<span class="tbc">待確認：新訂單是否需要人手審核</span></li>
      </ol>
      <p>不確定選哪個方案？可先<a href="contact.html">聯絡我們</a>。</p>`
    },
    'invoices-payment': {
      title: '發票及付款方式',
      summary: '在哪裡找到發票、如何付款，以及更改付款方式。',
      body: `
      <p>所有價格以<strong>港幣（HKD）</strong>計算。方案按月或按年預先收費。</p>
      <h2>查看及下載發票</h2>
      <ol class="steps">
        <li>登入 <a href="https://portal.fasthost.hk">portal.fasthost.hk</a>。</li>
        <li>打開<strong>帳單 → 發票</strong>。</li>
        <li>按一下發票即可查看、付款或下載 PDF。</li>
      </ol>
      <h2>付款方式</h2>
      <p><span class="tbc">待確認：接受的付款方式（例如信用卡、轉數快、PayPal、銀行轉帳）</span></p>
      <p>如要更改已儲存的付款方式，請前往客戶區的<strong>帳單 → 付款方式</strong>。<span class="tbc">待確認：HostBill 中的選單名稱</span></p>
      <h2>續期提醒</h2>
      <p>我們會在每次續期前以電郵發送發票。如果我們調高現有方案的價格，會在你下次續期前至少 60 天通知你。</p>`
    },
    'upgrade-plan': {
      title: '升級或降級方案',
      summary: '隨時轉到較大或較小的方案。',
      body: `
      <ol class="steps">
        <li>在客戶區打開<strong>服務</strong>，選擇你的主機方案。</li>
        <li>按<strong>升級／降級</strong>並選擇新方案。<span class="tbc">待確認：HostBill 中的按鈕名稱</span></li>
        <li>繳付差額。費用按比例計算，你只需支付計費期內餘下時間的差額。</li>
      </ol>
      <p>你的網站、檔案及電郵會保留在原處，不需要搬遷。</p>
      <div class="note">由共享主機轉到<strong>獨享託管</strong>？請<a href="contact.html">聯絡我們</a>，我們的工程師會與你一起規劃搬遷。</div>`
    },
    'cancelling': {
      title: '取消服務',
      summary: '如何取消，以及你的資料會怎樣處理。',
      body: `
      <ol class="steps">
        <li>在客戶區打開<strong>服務</strong>，選擇該服務。</li>
        <li>按<strong>申請取消</strong>，選擇<strong>於計費期結束時</strong>或立即取消。<span class="tbc">待確認：HostBill 中的用字</span></li>
      </ol>
      <p>不用打電話，也沒有挽留優惠。你的網站會保持在線，直至已付費的期間結束。</p>
      <div class="warn">服務結束後，我們會保留你的資料 <strong>7 天</strong>，然後永久刪除。請先下載備份（見<a href="#/article/download-backup">下載備份</a>）。</div>
      <p>網域與主機是分開的。取消主機不會取消網域。如不再需要網域，請關閉其自動續期。</p>`
    },

    'free-ssl': {
      title: '取得免費 SSL 憑證',
      summary: "在 Plesk 中以免費的 Let's Encrypt 憑證開啟 HTTPS。",
      body: `
      <p>網域必須先指向 fasthost.hk，才能簽發憑證（見<a href="#/article/pointing-domain">把網域指向 fasthost.hk</a>）。</p>
      <ol class="steps">
        <li>在 Plesk 中前往<strong>網站與網域</strong>，打開 <strong>SSL/TLS 憑證</strong>。</li>
        <li>在 Let's Encrypt 下按<strong>安裝</strong>（或免費取得）。</li>
        <li>勾選<strong>包括「www」子網域</strong>，如有選項亦可勾選<strong>保護網頁郵件</strong>。</li>
        <li>按<strong>免費取得</strong>。一分鐘內便會簽發，並會自動續期。</li>
      </ol>
      <h2>把所有人轉到 HTTPS</h2>
      <p>在<strong>主機設定</strong>中，勾選<strong>由 HTTP 永久 301 重新導向至 HTTPS（SEO 安全）</strong>。</p>
      <div class="note">企業需要付費憑證？我們的 <strong>SSL/TLS 支援</strong>附加服務（每月 HK$50）提供網域驗證（DV）憑證。</div>`
    },
    'account-security': {
      title: '保障你的帳戶安全',
      summary: '密碼、聯絡資料，以及懷疑被入侵時應怎樣做。',
      body: `
      <ul>
        <li><strong>使用不同的密碼</strong>登入客戶區、Plesk、WordPress 及每個信箱。密碼管理器能讓這件事變得簡單。</li>
        <li><strong>開啟雙重認證</strong>（如有提供）。<span class="tbc">待確認：客戶區／Plesk 是否提供雙重認證</span></li>
        <li><strong>保持聯絡資料為最新</strong>，以便我們在緊急事故時聯絡你。</li>
        <li><strong>不要共用登入。</strong>為網頁設計師建立獨立的 FTP 或 WordPress 用戶，完成工作後刪除。</li>
        <li><strong>保持軟件更新。</strong>過時的外掛是網站被入侵最常見的途徑。</li>
      </ul>
      <div class="warn">懷疑有人進入了你的帳戶？請立即更改密碼，並電郵至 <a href="mailto:security@fasthost.hk">security@fasthost.hk</a>。</div>`
    },
    'malware-scanning': {
      title: '惡意程式掃描',
      summary: '如何掃描你的網站，以及每月掃描附加服務。',
      body: `
      <p>惡意程式是隱藏在網站中的有害程式碼，通常經由過時的外掛或被盜的密碼加入。徵狀包括奇怪的重新導向、垃圾頁面、瀏覽器警告或網站變慢。</p>
      <h2>每月掃描</h2>
      <p>在<a href="hosting.html">主機頁面</a>的附加服務中加入<strong>網站惡意程式掃描</strong>（每月 HK$20），我們會每月掃描你的網站並告訴你結果。<span class="tbc">待確認：掃描結果如何通知客戶</span></p>
      <h2>WordPress 網站</h2>
      <p>執行 Plesk WP Toolkit 的<strong>安全</strong>檢查，一鍵加強常見的弱點。</p>`
    },
    'hacked-site': {
      title: '復原被入侵的網站',
      summary: '網站被入侵時，應按步驟怎樣做。',
      body: `
      <ol class="steps">
        <li><strong>通知我們。</strong>電郵至 <a href="mailto:security@fasthost.hk">security@fasthost.hk</a> 或致電 <a href="tel:+85228020318">(852) 2802-0318</a>，我們可協助找出原因。</li>
        <li><strong>更改所有密碼：</strong>客戶區、Plesk、FTP、資料庫、WordPress 管理員及信箱。</li>
        <li><strong>還原乾淨的備份</strong>，選擇問題出現之前的備份（見<a href="#/article/restore-site">還原你的網站</a>）。</li>
        <li><strong>更新所有東西：</strong>WordPress、佈景主題及外掛，並刪除不用的。</li>
        <li><strong>檢查有沒有陌生的管理員帳戶</strong>，如有請在 WordPress 中刪除。</li>
        <li>如 Google 顯示警告，請在 Google Search Console <strong>要求審查</strong>。</li>
      </ol>
      <div class="note">如被入侵的網站開始發送垃圾郵件或攻擊他人，我們可能會暫停該網站以保護其他客戶。我們一定會說明原因，並協助你恢復網站。</div>`
    },

    'how-backups-work': {
      title: '備份如何運作',
      summary: '我們備份甚麼、備份頻率，以及為何你也應保留自己的副本。',
      body: `
      <p>我們每晚自動備份你的主機帳戶，包括網站檔案、資料庫及電郵。<span class="tbc">待確認：備份保留多少天，以及是否包括電郵</span></p>
      <h2>大改動前自行備份</h2>
      <ol class="steps">
        <li>在 Plesk 中打開<strong>備份管理員</strong>。</li>
        <li>按<strong>備份</strong>，選擇要包括的內容，然後開始。</li>
      </ol>
      <div class="warn">我們的備份是一道安全網，並非保證。重要的資料請自行保留副本，最好存放在主機帳戶以外的地方。</div>`
    },
    'restore-site': {
      title: '還原你的網站',
      summary: '還原檔案、資料庫或整個網站。',
      body: `
      <ol class="steps">
        <li>在 Plesk 中打開<strong>備份管理員</strong>。</li>
        <li>從清單中選擇問題出現之前的備份。</li>
        <li>選擇要還原的內容：全部，或只還原檔案、資料庫或郵件。</li>
        <li>按<strong>還原</strong>。</li>
      </ol>
      <div class="note">如只想還原單一檔案，打開備份，瀏覽到該檔案並只還原它。</div>
      <p>找不到需要的備份？請電郵至 <a href="mailto:support@fasthost.hk">support@fasthost.hk</a>，註明日期及想還原的內容。<span class="tbc">待確認：是否可應要求還原較舊的伺服器備份</span></p>`
    },
    'download-backup': {
      title: '下載備份',
      summary: '把網站的完整副本儲存到你的電腦。',
      body: `
      <ol class="steps">
        <li>在 Plesk 中打開<strong>備份管理員</strong>。</li>
        <li>建立新備份，或選擇現有的備份。</li>
        <li>按一下備份，再按<strong>下載</strong>。你可以設定密碼保護檔案。</li>
      </ol>
      <p>把檔案儲存在電腦或雲端硬碟。日後可在備份管理員中上載並還原，即使是新帳戶也可以。</p>`
    },
    'backup-schedule': {
      title: '設定自己的備份排程',
      summary: '讓 Plesk 按你的排程自動備份。',
      body: `
      <ol class="steps">
        <li>在 Plesk 中打開<strong>備份管理員 → 排程</strong>。</li>
        <li>勾選<strong>啟用此備份工作</strong>。</li>
        <li>選擇頻率（每日或每週）、要包括的內容及保留多少份。</li>
        <li>可選：把備份傳送到遠端儲存，例如 FTP、Google Drive 或 Amazon S3（如你的 Plesk 有提供）。<span class="tbc">待確認：已啟用的遠端儲存選項</span></li>
      </ol>
      <div class="note">備份會佔用你的儲存空間。請保留合理數量的副本，或把備份傳送到遠端儲存。</div>`
    },
  });
})(window.FH_DOCS_I18N['zh-Hant']);
