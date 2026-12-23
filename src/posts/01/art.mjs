// A sample quotation, line by line: what the paper leaves open (a question in orange) and what the client can leave out.
const F = {
  'zh-Hant': {
    title: '報價單', sample: '樣本', head: [['客戶', '一間賣辦公室傢俬的貿易公司（虛構）'], ['項目', '公司網站，8 頁，中文及英文']], cols: ['行', '項目', '金額'],
    rows: [['版面設計：首頁 1 款、內頁 2 款，<u>修改 2 次</u>', '8,000', 'r', '第三次怎樣收費？'], ['製作 8 頁，中文及英文，手機版面', '7,200'], ['查詢表格，查詢發送到公司電郵', '1,200'], ['英文翻譯，約 3,000 字，中文稿由客戶提供', '3,600', 'x', '自己寫，可刪'], ['圖庫相片 10 張', '1,000', 'x', '用自己的相片，可刪'], ['基本搜尋設定：每頁標題和描述，向 Google 提交網站', '1,500'], ['域名 .com.hk 及寄存，<u>首年</u>', '2,000', 'r', '第二年收多少？ 用誰的名登記？'], ['教同事更改文字和相片，1 小時', '800', 'x', '改交說明書，可刪'], ['上線後 30 天保養', '已包括', 'r', '第 31 天起怎樣算？']],
    total: '合計', sum: '25,300', cut: '刪去三行，減 5,400，餘 19,900', pay: '付款：簽約時付 50% 訂金 HK$12,650，上線前付清尾數 HK$12,650', own: '付清後，設計檔和程式碼歸誰？',
  },
  en: {
    title: 'Quotation', sample: 'Sample', head: [['Client', 'A trading company selling office furniture (made up)'], ['Job', 'Company website, 8 pages, Chinese and English']], cols: ['', 'Item', 'Amount'],
    rows: [['Design: 1 home page, 2 inner layouts, <u>2 rounds of changes</u>', '8,000', 'r', 'How much is a third round?'], ['Building 8 pages, Chinese and English, mobile layout', '7,200'], ['Enquiry form, sent to the company’s email', '1,200'], ['Translation into English, about 3,000 characters, Chinese text from the client', '3,600', 'x', 'We write it ourselves: cut'], ['10 stock photos', '1,000', 'x', 'Use our own photos: cut'], ['Basic search settings: page titles and descriptions, site submitted to Google', '1,500'], ['.com.hk domain and hosting, <u>first year</u>', '2,000', 'r', 'And year two? Registered to whom?'], ['Showing staff how to change text and photos, 1 hour', '800', 'x', 'A manual will do: cut'], ['30 days of support after launch', 'included', 'r', 'And from day 31?']],
    total: 'Total', sum: '25,300', cut: 'Three lines cut: 5,400 less, 19,900 left', pay: 'Payment: 50% deposit of HK$12,650 on signing, the balance of HK$12,650 before launch', own: 'Once paid, who owns the design files and code?',
  },
};

const row = ([what, sum, kind, says], i) => { const text = what.replace(/<u>(.*?)<\/u>/g, '<mark>$1</mark>'); const cut = kind === 'x';
  return `<tr${cut ? ' class="cut"' : ''}><td>${i + 1}</td><td>${cut ? `<del>${text}</del>` : text}${says ? `<strong>${says}</strong>` : ''}</td><td>${cut ? `<del>${sum}</del>` : sum}</td></tr>`; };
export const figs = {
  quote: (t) => `<figure class="q01"><div class="qh"><p class="b">${t.title}</p><span class="tag">${t.sample}</span></div>
<dl>${t.head.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>
<table><thead><tr>${t.cols.map((h) => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${t.rows.map(row).join('')}</tbody>
<tfoot><tr><td></td><td><b>${t.total}</b><p>${t.cut}</p></td><td><b>HK$${t.sum}</b></td></tr></tfoot></table><p>${t.pay}</p><p><strong>${t.own}</strong></p></figure>`,
};
export const words = { 'zh-Hant': { figs: { quote: F['zh-Hant'] } }, en: { figs: { quote: F.en } } };
export const css = `.q01{background:var(--sf);border-radius:18px;padding:30px 34px;font-size:16px;line-height:1.65}.q01 .qh{display:flex;justify-content:space-between;align-items:center}.q01 .qh p{font-size:28px;line-height:1.3}.q01 dl{margin:14px 0 20px}.q01 dl div{display:flex;gap:16px}.q01 dt{color:var(--mu);flex:none;min-width:2.6em}
.q01 th{font-size:15px;color:var(--mu);padding-bottom:8px}.q01 tbody td{border-top:1px solid #d3d7dd;padding:11px 0}.q01 tbody tr:first-child td{border-top:2px solid var(--l2)}.q01 td:first-child{width:36px;color:var(--mu)}.q01 tr>:last-child{text-align:right;white-space:nowrap;padding-left:18px}
.q01 mark{background:#ffd9cd;color:inherit;border-radius:4px;padding:.1em .25em;margin:0 -.1em}.q01 strong{display:block;color:var(--ac)}.q01 .cut del{color:#69707c}.q01 .cut strong{color:var(--mu)}.q01 tfoot td{border-top:2px solid var(--l2);padding:14px 0 18px}.q01 tfoot b{font-size:22px;line-height:1.4}
@media(max-width:700px){.q01{padding:22px 18px;border-radius:14px}.q01 td:first-child{width:26px}.q01 tr>:last-child{padding-left:12px}}`;
