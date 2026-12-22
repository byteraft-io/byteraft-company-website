// Web design. The form: a page of an appointment book, with a booking crossed out and two people in one slot.
// The sample is a whole website for an invented company, at /demo/.
import { href, abs } from '../config.mjs';
import { br, kp } from '../lib/html.mjs';
import { penSvg as p } from '../lib/pen.mjs';
import { ask, faqLd, enquiry, cta } from '../parts.mjs';
import { top, facts, reading, crumbs, serviceLd } from '../service.mjs';

export const route = 'web';
export const css = ['service', 'web'];

export const copy = {
  'zh-Hant': {
    title: '網頁設計｜香港中小企公司網站，HK$18,000 起｜Byteraft',
    description: '為香港公司設計五頁中英文網站，連手機版、查詢表格和基本搜尋設定，HK$18,000 起。頁內有可以打開的示範網站，域名和全部檔案歸你所有。首次諮詢免費。',
    name: '網頁設計', line: '做一個客人|看得明白的公司網站', size: [190, 88],
    lede: '很多客人先在手機上搜尋你的公司，再決定是否聯絡。我們把服務、價錢和聯絡方法寫清楚，客人看完就可以查詢或預約。',
    book: { title: '預約簿', day: '26/12 星期六', rows: [['10:00', '陳太 剪髮'], ['10:30', '黃生', '改2點'], ['11:00', '李小姐', '張生']], q: '?', aria: '樣本預約簿。十時陳太剪髮；十時半黃生的預約刪去，改到兩點；十一時寫了李小姐和張生兩個人。', out: [['11:00', '李小姐'], ['11:30', '張生']], small: '客人在網上自己選時間，兩位都收到確認', link: '打開示範網站' },
    facts: { price: { h: '價錢', key: 'web', p: '例子：一間服務公司的五頁中英文網站，連手機版和查詢表格。' }, rows: [
      ['你會收到', '設計稿、五頁中英文網站、全部檔案，以及以你公司名義登記的域名。'],
      ['我們需要', '你的服務、價錢和聯絡方法。有現成網站、單張或相片的話，一併傳來就可以。'],
      ['時間取決於', '頁數，以及內容和相片是否已經準備好。書面報價會附上時間表。']] },
    faqH: '做網站之前，|客戶會問', faqMore: '全部常見問題',
    faq: [
      ['我們沒有文案和相片，|可以幫忙嗎？', '可以。我們按你提供的資料撰寫內容，並列出需要拍攝的相片。這部分按篇幅另外報價。'],
      ['網站和域名歸誰所有？', '歸你。域名以你公司名義登記，網站檔案在付清款項後全部交給你，日後交給其他公司跟進也可以。'],
      ['可以保證在 Google 排第一嗎？', '沒有人可以保證搜尋排名。我們會做好技術設定和內容結構，讓 Google 容易理解你的網站，排名還要看競爭和內容。'],
      ['已經有網站，|可以只做改版嗎？', '可以。我們會先檢查現有的內容、網址和搜尋排名，再建議哪些保留、哪些修改。'],
    ],
    read: '相關文章',
    form: { hint: '例如：我們是一間維修公司，現在只有 Facebook 專頁，想做中英文網站讓客人查詢。' },
  },
};

const D = (x, y, size, s, o = '') => `<text class="d" x="${x}" y="${y}" font-size="${size}"${o}>${s}</text>`;
const book = (t, k) => {
  const [a, b, c] = t.rows; const E = ' text-anchor="end"';
  const wide = `<svg class="wide" viewBox="0 0 634 446" aria-hidden="true">${D(28, 43, 27, t.title, ' letter-spacing="8"')}${D(606, 42, 24, t.day, E)}<path class="L" d="M0 62H634"/><path class="l" d="M0 190H634M0 318H634M150 62V446M156 62V446"/>
${D(28, 143, 42, a[0])}${D(28, 271, 42, b[0])}${D(28, 399, 42, c[0])}${p(182, 160, 98, a[1])}${p(180, 288, 98, b[1])}<path class="bl" style="stroke-width:5.5" d="M174 262C230 248 290 270 372 252"/>${p(398, 284, 66, b[2])}
${p(176, 412, 82, c[1])}${p(422, 412, 76, c[2])}<path class="rl" style="stroke-width:5.5" d="M180 432C290 422 400 438 560 426"/>${p(574, 418, 92, t.q, { cls: 'r' })}</svg>`;
  const phone = `<svg class="phone" viewBox="0 0 390 292" aria-hidden="true">${D(18, 28, 19, t.title, ' letter-spacing="5"')}${D(372, 27, 17, t.day, E)}<path class="L" d="M0 41H390"/><path class="l" d="M0 125H390M0 209H390M94 41V292M98 41V292"/>
${D(18, 95, 26, a[0])}${D(18, 179, 26, b[0])}${D(18, 262, 26, c[0])}${p(112, 106, 64, a[1])}${p(112, 189, 62, b[1])}<path class="bl" d="M108 173C140 165 182 179 232 167"/>${p(246, 187, 46, b[2])}
${p(110, 270, 54, c[1])}${p(262, 270, 50, c[2])}<path class="rl" d="M112 282C190 276 260 286 348 278"/>${p(352, 274, 60, t.q, { cls: 'r' })}</svg>`;
  return `<div class="book"><div role="img" aria-label="${t.aria}">${wide}${phone}</div><a class="conf sys" href="#demo">${t.out.map(([h, n]) => `<b>${h}<i>${n}</i></b>`).join('')}<small>${kp(t.small)}</small><span class="sr">${t.link}</span></a></div>`;
};

export function render(t, x) {
  const { k, c, F } = x; const f = F.form;
  const body = `<div class="wtop"><div class="wl">${top(x, { trail: [], name: t.name, line: t.line, size: t.size })}
<div class="strip"><p>${t.lede}</p>${cta(c.ui.cta, '#enquiry', 'first')}</div></div>${book(t.book, k)}</div>
${facts(x, t.facts)}
${ask(t.faqH, t.faq, t.faqMore, href(k, 'faq'))}
${reading(x, t.read, [1, 13, 32])}
${enquiry(k, { T: f, title: f.slip[0], titleEn: f.slip[1], names: c.svc, text: t.form, on: ['web'] })}`;
  return { title: t.title, description: t.description, paper: 'white', form: true, body, crumbs: crumbs(x, [], t.name), ld: [serviceLd(x, { name: t.name, description: t.description, type: 'Web design', key: 'web', url: abs(k, 'web') }), faqLd(t.faq)] };
}
export const ready = ['zh-Hant'];
