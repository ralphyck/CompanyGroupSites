// fasthost.hk — single source of truth for pricing (from FastHost Price Book / pricing.xlsx)
// Load BEFORE i18n.js so the dictionary entries below are registered.
(function () {
  const CUR = 'HK$';
  const fmt = n => CUR + Number(n).toLocaleString('en-US');

  const SUPPORT_247 = '24×7×365 phone & email';
  const SUPPORT_BH = 'Business hours email & phone';

  const P = (gb, mail, domain, transfer, db) => ({ gb, mail, domain, transfer, db });

  const tiers = [
    {
      key: 'managed', name: 'Managed Hosting', short: 'Managed',
      blurb: 'We run the server, patch it, and answer the phone.',
      support: SUPPORT_247,
      plans: [P(10,10,1,'10 TB',1), P(20,20,1,'20 TB',1), P(30,30,1,'30 TB',1), P(40,40,1,'40 TB',1), P(50,50,1,'50 TB',1), P(100,100,1,'100 TB',1)],
    },
    {
      key: 'self', name: 'Self-Managed Hosting', short: 'Self-Managed',
      blurb: 'You run the site. We keep the box online.',
      support: SUPPORT_BH,
      plans: [P(5,5,1,'5 GB',1), P(10,10,1,'10 GB',1), P(20,20,1,'20 GB',1), P(30,30,1,'30 GB',1)],
    },
    {
      key: 'dedicated', name: 'Dedicated Managed Hosting', short: 'Dedicated',
      blurb: 'Dedicated resources, fully managed by our engineers.',
      support: SUPPORT_247,
      plans: [P(200,200,2,'200 TB',2), P(300,300,2,'200 TB',2)],
    },
  ];
  tiers.forEach(t => t.plans.forEach(p => { p.name = `${t.short} ${p.gb}GB`; }));

  const hostingAddons = [
    { name: 'DNS Management', desc: 'DNS hosting record management (max. 10 records)', price: 20 },
    { name: 'Subdomains Management', desc: 'Subdomains management (unlimited)', price: 50 },
    { name: 'Domain Alias', desc: 'Domain alias for primary hosting domain (max. 5 domains)', price: 80 },
    { name: 'Additional FTP', desc: 'Additional FTP account (max. 5 FTP accounts)', price: 50 },
    { name: 'Additional Database', desc: 'Additional MySQL database (max. 5 databases)', price: 50 },
    { name: 'Additional 5GB Traffic', desc: 'Additional 5 GB data transfer traffic', price: 50 },
    { name: 'Mailbox upgrade to 10GB', desc: 'Adjust mailbox size to 10 GB (default 5 GB)', price: 20 },
    { name: 'SSL/TLS support', desc: 'Domain Validation SSL certificate', price: 50 },
    { name: 'DDoS Protection & CDN', desc: 'Advanced DDoS attack protection and fast global CDN', price: 380 },
    { name: 'Website Malware Scan', desc: 'Website malware scan — monthly', price: 20 },
  ];

  const T = 'TLD', CC = 'ccTLD', S = 'sTLD';
  const tlds = [
    ['.com', T, 300], ['.org', T, 300], ['.net', T, 300],
    ['.com.hk', CC, 360], ['.gov.hk', CC, 360], ['.org.hk', CC, 360], ['.hk', CC, 360],
    ['.com.cn', CC, 600], ['.cn', CC, 600], ['.net.cn', CC, 600], ['.組織.hk', CC, 600],
    ['.asia', S, 600], ['.com.tw', CC, 1200], ['.tw', CC, 1200], ['.co.uk', CC, 300],
  ].map(([ext, type, price]) => ({ ext, type, price }));

  const domainAddons = [
    { name: 'DNS Management', desc: 'DNS hosting record management (max. 10 records)', price: 20 },
    { name: 'Additional IP Address', desc: 'Additional IPv4 address', price: 20 },
  ];

  const TYPE_LABEL = { TLD: 'Generic TLD', ccTLD: 'Country-code TLD', sTLD: 'Sponsored TLD' };

  window.FH_PRICING = { CUR, fmt, tiers, hostingAddons, tlds, domainAddons, TYPE_LABEL, SUPPORT_247, SUPPORT_BH };

  // ---------- i18n entries [en, 繁體, 简体]
  const SHORT = { Managed: ['託管', '托管'], 'Self-Managed': ['自管', '自管'], Dedicated: ['獨享託管', '独享托管'] };
  const dict = [
    // tiers
    ['Managed Hosting', '託管主機', '托管主机'],
    ['Self-Managed Hosting', '自管主機', '自管主机'],
    ['Dedicated Managed Hosting', '獨享託管主機', '独享托管主机'],
    ['Managed', '託管', '托管'], ['Self-Managed', '自管', '自管'], ['Dedicated', '獨享託管', '独享托管'],
    ['We run the server, patch it, and answer the phone.', '伺服器由我們營運、更新，電話隨時有人接。', '服务器由我们运营、更新，电话随时有人接。'],
    ['You run the site. We keep the box online.', '網站由你管理，伺服器由我們保持在線。', '网站由你管理，服务器由我们保持在线。'],
    ['Dedicated resources, fully managed by our engineers.', '獨享資源，由我們的工程師全面代管。', '独享资源，由我们的工程师全面代管。'],
    [SUPPORT_247, '24×7×365 電話及電郵支援', '24×7×365 电话及邮件支持'],
    [SUPPORT_BH, '辦公時間電郵及電話支援', '工作时间邮件及电话支持'],
    // spec labels
    ['Storage', '儲存空間', '存储空间'], ['GB storage', 'GB 儲存空間', 'GB 存储空间'],
    ['Mailboxes', '電郵信箱', '邮箱'], ['Domains', '網域', '域名'],
    ['Data transfer', '數據傳輸量', '数据传输量'], ['MySQL databases', 'MySQL 資料庫', 'MySQL 数据库'],
    ['Support', '支援', '支持'], ['Plan', '方案', '方案'],
    ['Price on request', '價格請查詢', '价格请咨询'], ['Order now', '進行部署', '即时配置'],
    ['plans', '個方案', '个方案'], ['Add-ons', '附加服務', '附加服务'],
    // hosting page
    ['Managed, self-managed, or dedicated.', '託管、自管或獨享。', '托管、自管或独享。'],
    ['Managed,', '託管，', '托管，'], ['self-managed,', '自管，', '自管，'], ['or dedicated.', '或獨享。', '或独享。'],
    ['add-on services', '附加服務', '附加服务'],
    ['Add exactly what you need.', '需要甚麼就加甚麼。', '需要什么就加什么。'],
    ['Service', '服務', '服务'], ['Description', '說明', '说明'], ['Price', '價格', '价格'],
    ['Add-on prices are monthly, in HK$. Hosting plan pricing is quoted on request.', '附加服務以港幣按月計價。主機方案價格請向我們查詢。', '附加服务以港币按月计价。主机方案价格请向我们咨询。'],
    ['Storage, mailboxes, transfer, support.', '儲存空間、信箱、傳輸量、支援。', '存储空间、邮箱、传输量、支持。'],
    // compare
    ['Every plan,', '所有方案，', '所有方案，'],
    ['Not sure which to choose, talk to us', '不確定選哪個方案？歡迎與我們聯絡', '不确定选哪个方案？欢迎与我们联系'],
    ['Contact us →', '聯絡我們 →', '联系我们 →'],
    // domains
    ['Domain add-ons', '網域附加服務', '域名附加服务'],
    ['per year', '每年', '每年'],
    ['All prices in HK$ per year. Registrar fees included. WHOIS privacy always free.', '所有價格以港幣按年計，已含註冊局費用。WHOIS 隱私保護永久免費。', '所有价格以港币按年计，已含注册局费用。WHOIS 隐私保护永久免费。'],
    ['Generic TLD', '通用頂級網域', '通用顶级域名'],
    ['Country-code TLD', '國家及地區網域', '国家及地区域名'],
    ['Sponsored TLD', '贊助頂級網域', '赞助顶级域名'],
    ['monthly', '每月', '每月'],
    // home
    ['24×7×365 phone & email support', '24×7×365 電話及電郵支援', '24×7×365 电话及邮件支持'],
    ['See plans →', '查看方案 →', '查看方案 →'],
    // features
    ['Every plan — even the smallest one — ships with the same core toolkit. Bigger plans just give you more room.', '每個方案 — 包括最小的那個 — 都有同一套核心工具。較大的方案只是給你更多空間。', '每个方案 — 包括最小的那个 — 都有同一套核心工具。更大的方案只是给你更多空间。'],
    ['5 – 300 GB', '5 – 300 GB', '5 – 300 GB'],
    ['See exactly how the plans differ.', '看看各方案到底差在哪裡。', '看看各方案到底差在哪里。'],
    ['Kept by you; HK$300 deducted from refund', '網域歸你所有；退款將扣除 HK$300', '域名归你所有；退款将扣除 HK$300'],
    ["What's the difference between managed and self-managed?", '託管與自管有甚麼分別？', '托管与自管有什么区别？'],
    ['Managed plans include 24×7×365 phone and email support — we handle updates and troubleshooting. Self-managed plans are for people who run their own site, with business-hours email & phone support.', '託管方案包含 24×7×365 電話及電郵支援 — 更新與疑難排解由我們處理。自管方案適合自行管理網站的用戶，提供辦公時間電郵及電話支援。', '托管方案包含 24×7×365 电话及邮件支持 — 更新与故障排查由我们处理。自管方案适合自行管理网站的用户，提供工作时间邮件及电话支持。'],
    ['Plans are billed in advance, monthly or annually, in HKD.', '方案以港幣預先收費，按月或按年計。', '方案以港币预先收费，按月或按年计。'],
  ];
  // plan names
  tiers.forEach(t => t.plans.forEach(p => {
    dict.push([p.name, `${SHORT[t.short][0]} ${p.gb}GB`, `${SHORT[t.short][1]} ${p.gb}GB`]);
  }));
  // add-ons
  const ADDON_ZH = {
    'DNS Management': ['DNS 管理', 'DNS 管理'],
    'Subdomains Management': ['子網域管理', '子域名管理'],
    'Domain Alias': ['網域別名', '域名别名'],
    'Additional FTP': ['額外 FTP 帳戶', '额外 FTP 账户'],
    'Additional Database': ['額外資料庫', '额外数据库'],
    'Additional 5GB Traffic': ['額外 5GB 流量', '额外 5GB 流量'],
    'Mailbox upgrade to 10GB': ['信箱升級至 10GB', '邮箱升级至 10GB'],
    'SSL/TLS support': ['SSL/TLS 支援', 'SSL/TLS 支持'],
    'DDoS Protection & CDN': ['DDoS 防護與 CDN', 'DDoS 防护与 CDN'],
    'Website Malware Scan': ['網站惡意程式掃描', '网站恶意程序扫描'],
    'Additional IP Address': ['額外 IP 位址', '额外 IP 地址'],
    'DNS hosting record management (max. 10 records)': ['DNS 託管記錄管理（最多 10 筆記錄）', 'DNS 托管记录管理（最多 10 条记录）'],
    'Subdomains management (unlimited)': ['子網域管理（不限數量）', '子域名管理（不限数量）'],
    'Domain alias for primary hosting domain (max. 5 domains)': ['主要託管網域的別名（最多 5 個網域）', '主托管域名的别名（最多 5 个域名）'],
    'Additional FTP account (max. 5 FTP accounts)': ['額外 FTP 帳戶（最多 5 個）', '额外 FTP 账户（最多 5 个）'],
    'Additional MySQL database (max. 5 databases)': ['額外 MySQL 資料庫（最多 5 個）', '额外 MySQL 数据库（最多 5 个）'],
    'Additional 5 GB data transfer traffic': ['額外 5 GB 數據傳輸流量', '额外 5 GB 数据传输流量'],
    'Adjust mailbox size to 10 GB (default 5 GB)': ['信箱容量調整至 10 GB（預設 5 GB）', '邮箱容量调整至 10 GB（默认 5 GB）'],
    'Domain Validation SSL certificate': ['網域驗證（DV）SSL 憑證', '域名验证（DV）SSL 证书'],
    'Advanced DDoS attack protection and fast global CDN': ['進階 DDoS 攻擊防護及高速全球 CDN', '高级 DDoS 攻击防护及高速全球 CDN'],
    'Website malware scan — monthly': ['網站惡意程式掃描 — 每月', '网站恶意程序扫描 — 每月'],
    'Additional IPv4 address': ['額外 IPv4 位址', '额外 IPv4 地址'],
  };
  Object.entries(ADDON_ZH).forEach(([en, [a, b]]) => dict.push([en, a, b]));

  window.I18N_DICT = (window.I18N_DICT || []).concat(dict);

  // ---------- render helpers
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const priceCell = (n, per) => `<strong>${fmt(n)}</strong><span class="per">${per}</span>`;

  window.FH_RENDER = {
    addonRows: (list, per = '/mo') => list.map(a =>
      `<tr><td class="row-h">${esc(a.name)}</td><td class="desc-cell">${esc(a.desc)}</td><td class="price-cell">${priceCell(a.price, per)}</td></tr>`).join(''),
    priceCell,
  };
})();
