// Two quotations for the same thing: one website. The cheapest and the dearest price that the article found.
import { D, pen, thin, thick, ring, sheet, END } from '../../art/kit.mjs';
import { br, esc } from '../../lib/html.mjs';
import { pen as hand } from '../../lib/pen.mjs';
const C = {
  'zh-Hant': { title: '報價單', sample: '公開價錢', cols: ['公司', '項目', '金額'], rows: [['甲', '網站一個', '3,800'], ['乙', '網站一個', '80,000']], ask: '差在哪裏?', says: '兩間公司為同一項「網站一個」報價，一間 3,800，一間 80,000。紅筆圈住金額，寫着：差在哪裏' },
  en: { title: 'Quotation', sample: 'Published prices', cols: ['Firm', 'Item', 'Amount'], rows: [['A', 'one website', '3,800'], ['B', 'one website', '80,000']], ask: 'why the gap?', says: 'Two firms quote for the same item, one website: one says 3,800, the other 80,000. The amounts are ringed in red with the words: why the gap' },
};
export const cover = (t, k) => { const en = k === 'en';
  return sheet('pink', D(56, 108, en ? 78 : 84, t.title, { 'letter-spacing': en ? 0 : 26 }) + D(1144, 104, 44, t.sample, END) + thick('M0 144H1200') + thin('M0 226H1200M0 358H1200') + thick('M0 490H1200') + thin('M216 144V490M716 144V490')
    + D(56, 201, 46, t.cols[0]) + D(248, 201, 46, t.cols[1]) + D(748, 201, 46, t.cols[2])
    + t.rows.map(([a, b, c], i) => pen(84, 330 + i * 132, 104, a) + pen(246, 328 + i * 132, en ? 92 : 104, b) + pen(790, 332 + i * 132, 124, c)).join('')
    + ring(732, 236, 440, 252, 11) + pen(en ? 640 : 716, 600, en ? 104 : 112, t.ask, { cls: 'r' }), t.says); };

const F = {
  'zh-Hant': {
    title: '報價單', sample: '樣本', head: [['客戶', '一間賣辦公室傢俬的貿易公司（虛構）'], ['項目', '公司網站，8 頁，中文及英文']], cols: ['行', '項目', '金額'],
    rows: [['版面設計：首頁 1 款、內頁 2 款，<u>修改 2 次</u>', '8,000', 'r', '第三次怎樣收費?'], ['製作 8 頁，中文及英文，手機版面', '7,200'], ['查詢表格，查詢發送到公司電郵', '1,200'], ['英文翻譯，約 3,000 字，中文稿由客戶提供', '3,600', 'x', '自己寫，可刪'], ['圖庫相片 10 張', '1,000', 'x', '用自己的相片，可刪'], ['基本搜尋設定：每頁標題和描述，向 Google 提交網站', '1,500'], ['域名 .com.hk 及寄存，<u>首年</u>', '2,000', 'r', '第二年收多少? 用誰的名登記?'], ['教同事更改文字和相片，1 小時', '800', 'x', '改交說明書，可刪'], ['上線後 30 天保養', '已包括', 'r', '第 31 天起怎樣算?']],
    total: '合計', sum: '25,300', cut: '刪三行：減 5,400，餘 19,900', pay: '付款：簽約時付 50% 訂金 HK$12,650，上線前付清尾數 HK$12,650', own: '付清後，設計檔和程式碼歸誰?', crossed: '（藍筆劃去）',
    alt: '樣本報價單：一間虛構貿易公司的八頁中英文網站，九行合計 HK$25,300。藍筆劃去翻譯、圖庫相片和培訓三行，減 HK$5,400 後餘 HK$19,900。紅筆圈出四處沒有寫清楚的地方：第二年的域名和寄存收費及登記人、修改超過兩次的收費、30 天保養期之後的安排、付清後設計檔和程式碼的歸屬。',
  },
  en: {
    title: 'Quotation', sample: 'Sample', head: [['Client', 'A trading company selling office furniture (made up)'], ['Job', 'Company website, 8 pages, Chinese and English']], cols: ['', 'Item', 'Amount'],
    rows: [['Design: 1 home page, 2 inner layouts, <u>2 rounds of changes</u>', '8,000', 'r', 'how much is a third round?'], ['Building 8 pages, Chinese and English, mobile layout', '7,200'], ['Enquiry form, sent to the company’s email', '1,200'], ['Translation into English, about 3,000 characters, Chinese text from the client', '3,600', 'x', 'we write it, cut'], ['10 stock photos', '1,000', 'x', 'use our own photos, cut'], ['Basic search settings: page titles and descriptions, site submitted to Google', '1,500'], ['.com.hk domain and hosting, <u>first year</u>', '2,000', 'r', 'year two? registered to whom?'], ['Showing staff how to change text and photos, 1 hour', '800', 'x', 'a manual will do, cut'], ['30 days of support after launch', 'included', 'r', 'and from day 31?']],
    total: 'Total', sum: '25,300', cut: 'three lines out: 5,400 less, 19,900 left', pay: 'Payment: 50% deposit of HK$12,650 on signing, the balance of HK$12,650 before launch', own: 'once paid, who owns the design files and code?', crossed: ' (crossed out in blue)',
    alt: 'A sample quotation for a made-up trading company: an eight-page website in two languages, nine lines, HK$25,300 in all. Translation, stock photos and training are crossed out in blue, which takes off HK$5,400 and leaves HK$19,900. Red pen marks four things the paper does not say: what year two of the domain and hosting costs and in whose name they are registered, the price of a third round of changes, what happens after 30 days of support, and who owns the design files and code.',
  },
};
/** A note in handwriting that may break after a comma, a colon or a question mark, and nowhere else. */
const note = (s, cls = '') => `<span class="nts">${s.split(/(?<=[，：?])\s*|(?<=[,:])\s+/).map((x) => hand(x, { cls, copy: true })).join('')}</span>`;
const RING = '<svg viewBox="0 0 240 80" preserveAspectRatio="none" aria-hidden="true"><path class="rl" d="M176 9C120 -2 30 5 12 34C-2 60 62 77 134 74C206 71 236 52 224 30C212 9 150 1 84 7"/></svg>';
const LINE = '<svg class="cut" viewBox="0 0 400 20" preserveAspectRatio="none" aria-hidden="true"><path class="bl" d="M2 12C80 4 160 16 236 9C300 4 350 14 398 7"/></svg>';
export const figs = {
  quote: (t) => `<figure class="q01" role="group" aria-label="${esc(t.alt)}"><div class="q0"><p class="ttl">${t.title}</p><b class="smp">${t.sample}</b></div><dl>${t.head.map(([a, b]) => `<div><dt class="d">${a}</dt><dd>${b}</dd></div>`).join('')}</dl>
<table><thead><tr><th class="d" scope="col">${t.cols[0]}</th><th class="d" scope="col">${t.cols[1]}</th><th class="d" scope="col">${t.cols[2]}</th></tr></thead><tbody>${t.rows.map(([what, sum, kind, says], i) => `<tr${kind === 'x' ? ' class="x"' : ''}><td class="d">${i + 1}</td><td><div class="wl"><span class="wh">${what.replace(/<u>(.*?)<\/u>/, (_, s) => `<span class="rg1">${s}${RING}</span>`)}${kind === 'x' ? LINE : ''}</span>${kind === 'x' ? `<span class="sr">${t.crossed}</span>` : ''}${says ? note(says, kind === 'r' ? 'r' : '') : ''}</div></td><td class="d">${/\d/.test(sum) ? sum : `<small>${sum}</small>`}</td></tr>`).join('')}</tbody>
<tfoot><tr><td></td><td class="d"><div class="wl"><span>${t.total}</span>${note(t.cut)}</div></td><td class="d">${sum0(t.sum)}</td></tr></tfoot></table><p class="pay">${t.pay}</p><p class="own1">${note(t.own, 'r')}</p></figure>`,
};
function sum0(s) { return `<span class="hk">HK$</span>${s}`; }
// the handwriting font has no 样, 费, 记, 删, 减, 页, 图, 码 or 谁
export const words = { 'zh-Hant': { cover: C['zh-Hant'], figs: { quote: F['zh-Hant'] } }, en: { cover: C.en, figs: { quote: F.en } },
  'zh-Hans': { figs: { quote: { rows: { 0: { 3: '第三次要多少?' }, 3: { 3: '自己写，去掉' }, 4: { 3: '用自己的照片，去掉' }, 6: { 3: '第二年收多少? 写哪家公司的名字?' }, 7: { 3: '自己看文件就可以，去掉' }, 8: { 3: '第 31 天起怎么算?' } }, cut: '去掉三行：少 5,400，剩 19,900', own: '付清之后，文件属于哪一方?' } } } };
export const css = `.q01{background:#fff;border:var(--rule) solid!important;max-width:none}.q01 .q0{display:flex;justify-content:space-between;align-items:baseline;padding:.7em 1.1em;border-bottom:var(--rule) solid;margin:0}.q01 .ttl{font-size:1.7em}.q01 .smp{font-size:1.25em}
.q01 dl{font-size:.92em;line-height:1.5;margin:0}.q01 dl div{display:grid;grid-template-columns:5.2em 1fr;border-bottom:var(--hair) solid}.q01 dt{padding:.45em 0 .45em 1.2em}.q01 dd{padding:.45em 1em;border-left:var(--hair) solid}
.q01 table{border-collapse:collapse;width:100%;font-size:.94em;line-height:1.5;margin:0}.q01 th{text-align:left;font-size:.94em}.q01 :is(td,th){padding:.55em 1em;border-bottom:var(--hair) solid;border-left:var(--hair) solid;vertical-align:top}.q01 tr>:first-child{border-left:0;width:3.4em;text-align:center}.q01 tr>:last-child{text-align:right;white-space:nowrap;width:7em;font-size:1.12em}.q01 thead tr>*{border-bottom:var(--rule) solid;background:var(--yellow)}.q01 tfoot td{border-top:var(--rule) solid;font-size:1.12em}.q01 tfoot tr>:last-child{font-size:1.5em;letter-spacing:-.01em}.q01 .hk{font-size:.6em;margin-right:.3em}
.q01 .wl{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:baseline;gap:.1em 1.4em}.q01 .nts{margin-left:auto;display:flex;flex-wrap:wrap;gap:0 .3em}.q01 .pen{font-size:1.7em}.q01 tfoot .pen{font-size:1.62em}
.q01 .wh{position:relative}.q01 .cut{position:absolute;left:-.3em;right:-.3em;top:.5em;width:calc(100% + .6em)!important;height:.8em!important}.q01 .cut path{stroke-width:7}.q01 .x .wh,.q01 .x td:last-child{color:var(--ghost)}.q01 .rg1{position:relative;white-space:nowrap}.q01 .rg1 svg{position:absolute;left:-.7em;top:-.42em;width:calc(100% + 1.4em)!important;height:2.3em!important}.q01 .rg1 path{stroke-width:7}
.q01 .pay{font-size:.92em;padding:.7em 1.2em;margin:0;max-width:none;line-height:1.6}.q01 .own1{padding:0 1.2em .7em;margin:0;max-width:none;display:flex}
@media(max-width:860px){.txt figure.q01{border-left:0!important;border-right:0!important}.q01 .q0{padding:.6em var(--m)}.q01 dl div{grid-template-columns:4.2em 1fr}.q01 dt{padding-left:var(--m)}.q01 :is(td,th){padding:.55em .6em}.q01 tr>:first-child{width:2.6em;padding-left:var(--m);padding-right:0;text-align:left}.q01 tr>:last-child{padding-right:var(--m);width:5em}.q01 tr>:nth-child(2){border-left:0}.q01 .pen{font-size:1.52em;line-height:1.15}.q01 .wl{display:block}.q01 .nts{margin:.15em 0 0}.q01 tfoot .pen{font-size:1.4em}.q01 .cut{display:none}.q01 .x .wh{text-decoration:line-through;text-decoration-color:var(--pen);text-decoration-thickness:.17em}.q01 .pay{padding:.7em var(--m)}.q01 .own1{padding:0 var(--m) .7em}.q01 tfoot tr>:last-child{font-size:1.3em}.q01 .hk{display:block}}`;
