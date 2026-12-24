// fasthost.hk — help centre language layer
// Merges FH_DOCS (English) with FH_DOCS_I18N[lang] and provides UI strings.
(function () {
  const UI = {
    en: {
      support: 'Support', hc: 'Help centre', search: 'Search', results: 'Search results', allTopics: 'All topics', topics: 'Topics',
      popular: 'Popular articles', articles: n => n + ' articles →', allArticles: n => 'All ' + n + ' articles →',
      found: (n, q) => n + ' result' + (n > 1 ? 's' : '') + ' for “' + q + '”',
      none: q => 'No articles match “' + q + '”.', noneHint: 'Try a different word, or', emailSupport: 'email support',
      helpful: 'Was this helpful?', yes: 'Yes', no: 'No', thanks: 'Thanks for the feedback!',
      sorry: 'Sorry about that.', tellUs: 'Tell us what was missing',
      stuck: 'Still stuck?', stuckSub: 'Our engineers reply in about 2 hours.', emailBtn: 'Email support →',
      related: 'Related articles', updated: 'Last updated', placeholder: "Search help — try 'nameservers' or 'ssl'",
      cantFind: 'Can\'t find it? Email', orCall: 'or call', openHc: 'Open the help centre →', tbc: 'to confirm'
    },
    'zh-Hant': {
      support: '支援', hc: '說明中心', search: '搜尋', results: '搜尋結果', allTopics: '所有主題', topics: '主題',
      popular: '熱門文章', articles: n => n + ' 篇文章 →', allArticles: n => '全部 ' + n + ' 篇文章 →',
      found: (n, q) => '找到 ' + n + ' 篇有關「' + q + '」的文章',
      none: q => '找不到與「' + q + '」相關的文章。', noneHint: '請試試其他字詞，或', emailSupport: '電郵支援團隊',
      helpful: '這篇文章有幫助嗎？', yes: '有', no: '沒有', thanks: '謝謝你的意見！',
      sorry: '很抱歉。', tellUs: '告訴我們欠缺甚麼',
      stuck: '仍未解決？', stuckSub: '我們的工程師約 2 小時內回覆。', emailBtn: '電郵支援 →',
      related: '相關文章', updated: '最後更新', placeholder: '搜尋說明，例如「名稱伺服器」或「ssl」',
      cantFind: '找不到答案？電郵至', orCall: '或致電', openHc: '前往說明中心 →', tbc: '待確認'
    },
    'zh-Hans': {
      support: '支持', hc: '帮助中心', search: '搜索', results: '搜索结果', allTopics: '所有主题', topics: '主题',
      popular: '热门文章', articles: n => n + ' 篇文章 →', allArticles: n => '全部 ' + n + ' 篇文章 →',
      found: (n, q) => '找到 ' + n + ' 篇与「' + q + '」相关的文章',
      none: q => '找不到与「' + q + '」相关的文章。', noneHint: '请试试其他关键词，或', emailSupport: '发邮件给支持团队',
      helpful: '这篇文章有帮助吗？', yes: '有', no: '没有', thanks: '谢谢你的反馈！',
      sorry: '很抱歉。', tellUs: '告诉我们缺少什么',
      stuck: '仍未解决？', stuckSub: '我们的工程师约 2 小时内回复。', emailBtn: '邮件支持 →',
      related: '相关文章', updated: '最后更新', placeholder: '搜索帮助，例如「名称服务器」或「ssl」',
      cantFind: '找不到答案？发邮件至', orCall: '或致电', openHc: '前往帮助中心 →', tbc: '待确认'
    }
  };
  window.FH_DOCS_L = function () {
    const lang = (window.i18n && window.i18n.lang) || 'en';
    const base = window.FH_DOCS, tr = (window.FH_DOCS_I18N || {})[lang];
    const topics = base.topics.map(t => Object.assign({}, t, tr && tr.topics[t.id]));
    const articles = base.articles.map(a => Object.assign({}, a, tr && tr.articles[a.id]));
    return { lang, ui: UI[lang] || UI.en, topics, articles, popular: base.popular, updated: (tr && tr.updated) || base.updated };
  };
})();
