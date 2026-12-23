// Web design. The form: a page of an appointment book, with a booking crossed out and two people in one slot.
// The sample is a whole website for an invented company, at /demo/.
import { href, abs } from '../config.mjs';
import { br, kp, lines } from '../lib/html.mjs';
import { pen, penSvg as p } from '../lib/pen.mjs';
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
    demo: { h: '客人的五個問題，|五頁寫清楚', p: '廿四度冷氣是虛構的公司，網站由我們製作，範圍與上面的例子相同：五頁、中英文、手機版和查詢表格。每一頁都可以打開。', sr: '（示範網站）', items: [
      ['做甚麼？', '主頁', '示範網站的主頁：冷氣清洗、維修、安裝，下面是一個很大的 24 度'], ['怎樣洗？', '服務', '示範網站的服務頁：清洗每部 500 元起，下面說明做法'], ['多少錢？', '收費', '示範網站的收費頁：窗口機、掛牆分體機、天花機和座地機的價錢並排列出'],
      ['誰上門？', '關於', '示範網站的關於頁：只做冷氣，不做其他電器'], ['怎樣約？', '查詢', '示範網站的查詢頁：姓名、電話、機種和地區四項']] },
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
  en: {
    title: 'Web Design Hong Kong | Company Websites from HK$18,000 | Byteraft',
    description: 'Company websites for Hong Kong businesses: five pages in Chinese and English, a phone layout and an enquiry form, from HK$18,000. The domain and files are yours.',
    name: 'Web design', line: 'A company website|your customers can follow', size: [148, 73],
    lede: 'Many customers look you up on their phone before they decide whether to get in touch. We set out your services, prices and contact details clearly, so they can enquire or book as soon as they have read the page.',
    book: { title: 'Bookings', day: 'Sat 26/12', rows: [['10:00', 'Mrs Chan, cut'], ['10:30', 'Mr Wong', 'to 2pm'], ['11:00', 'Ms Lee', 'Mr Cheung']], q: '?', aria: 'Sample appointment book. Ten o’clock: Mrs Chan, haircut. Half past ten: Mr Wong, crossed out and moved to two o’clock. Eleven o’clock: two names in one slot, Ms Lee and Mr Cheung.', out: [['11:00', 'Ms Lee'], ['11:30', 'Mr Cheung']], small: 'Customers pick a time online. Both get a confirmation.', link: 'Open the sample website' },
    facts: { price: { h: 'Price', key: 'web', p: 'Example: a five-page site in Chinese and English for a service company, with a phone layout and an enquiry form.' }, rows: [
      ['You get', 'The design, a five-page site in Chinese and English, every file, and a domain registered in your company’s name.'],
      ['We need', 'Your services, prices and contact details. If you have an old site, leaflets or photos, send them along.'],
      ['Time', 'Depends on the number of pages, and on whether the text and photos are ready. The written quote comes with a timetable.']] },
    demo: { h: 'Five customer questions,|five pages', p: 'Twenty-Four Degrees is an invented company. We built its website to the same scope as the example above: five pages in Chinese and English, a phone layout and an enquiry form. Every page opens.', sr: ' (sample website)', items: [
      ['What do you do?', 'Home', 'Home page of the sample website: air conditioner cleaning, repair and installation above a very large 24 degrees'], ['How is it done?', 'Services', 'Services page of the sample website: cleaning from 500 dollars a unit, with the method below'], ['How much?', 'Prices', 'Prices page of the sample website: four types of air conditioner with their prices side by side'],
      ['Who comes?', 'About', 'About page of the sample website: air conditioners only, no other appliances'], ['How do I book?', 'Contact', 'Contact page of the sample website: name, phone, type of unit and district']] },
    faqH: 'Before we start,|clients ask', faqMore: 'All questions',
    faq: [
      ['We have no text or photos. Can&nbsp;you&nbsp;help?', 'Yes. We write the text from the information you give us and list the photos that need to be taken. This part is quoted separately, by length.'],
      ['Who owns the site and&nbsp;the&nbsp;domain?', 'You do. The domain is registered in your company’s name, and every file of the site is handed to you once it is paid for. You can take it to another company later.'],
      ['Can you promise first&nbsp;place&nbsp;on&nbsp;Google?', 'Nobody can promise a search ranking. We get the technical setup and the structure of the content right, so that Google can understand your site. The ranking also depends on your competitors and on what you publish.'],
      ['We already have a site. Can&nbsp;you&nbsp;just&nbsp;redo&nbsp;it?', 'Yes. We first check the existing content, page addresses and search rankings, then recommend what to keep and what to change.'],
    ],
    read: 'Related articles',
    form: { hint: 'For example: we are a repair company with only a Facebook page, and we want a site in Chinese and English so that customers can enquire.' },
  },
  // the handwriting font has no 陈, 张 or 发
  'zh-Hans': { book: { rows: { 0: { 1: '王太 洗剪' }, 2: { 2: '何生' } }, out: { 1: { 1: '何生' } }, aria: '样本预约簿。十点王太洗剪；十点半黄生的预约划掉，改到两点；十一点写了李小姐和何生两个人。' },
    demo: { items: { 0: { 0: '做什么？' }, 1: { 0: '怎么洗？' }, 2: { 0: '收多少？' }, 3: { 0: '哪位来？' }, 4: { 0: '几点来？' } } } },
};

const D = (x, y, size, s, o = '') => `<text class="d" x="${x}" y="${y}" font-size="${size}"${o}>${s}</text>`;
// The handwriting's sizes and places, on the wide page (w) and on the phone's (p): size of row 1, size of row 2, its
// crossing-out, where the note starts and its size, then row 3: size, where the second name starts and its size, the "?".
const HAND = {
  zh: { w: [98, 98, 'M174 262C230 248 290 270 372 252', 398, 66, 82, 422, 76], p: [64, 62, 'M108 173C140 165 182 179 232 167', 246, 46, 54, 262, 50, 352, 60] },
  en: { w: [88, 84, 'M174 262C230 248 300 270 396 252', 424, 62, 70, 356, 62], p: [54, 54, 'M108 173C140 165 190 179 248 167', 266, 42, 46, 218, 40, 358, 52] },
};
const book = (t, k) => {
  const g = HAND[k === 'en' ? 'en' : 'zh']; const [a, b, c] = t.rows; const E = ' text-anchor="end"';
  const wide = `<svg class="wide" viewBox="0 0 634 446" aria-hidden="true">${D(28, 43, 27, t.title, ' letter-spacing="8"')}${D(606, 42, 24, t.day, E)}<path class="L" d="M0 62H634"/><path class="l" d="M0 190H634M0 318H634M150 62V446M156 62V446"/>
${D(28, 143, 42, a[0])}${D(28, 271, 42, b[0])}${D(28, 399, 42, c[0])}${p(182, 160, g.w[0], a[1])}${p(180, 288, g.w[1], b[1])}<path class="bl" style="stroke-width:5.5" d="${g.w[2]}"/>${p(g.w[3], 284, g.w[4], b[2])}
${p(176, 412, g.w[5], c[1])}${p(g.w[6], 412, g.w[7], c[2])}<path class="rl" style="stroke-width:5.5" d="M180 432C290 422 400 438 560 426"/>${p(574, 418, 92, t.q, { cls: 'r' })}</svg>`;
  const phone = `<svg class="phone" viewBox="0 0 390 292" aria-hidden="true">${D(18, 28, 19, t.title, ' letter-spacing="5"')}${D(372, 27, 17, t.day, E)}<path class="L" d="M0 41H390"/><path class="l" d="M0 125H390M0 209H390M94 41V292M98 41V292"/>
${D(18, 95, 26, a[0])}${D(18, 179, 26, b[0])}${D(18, 262, 26, c[0])}${p(112, 106, g.p[0], a[1])}${p(112, 189, g.p[1], b[1])}<path class="bl" d="${g.p[2]}"/>${p(g.p[3], 187, g.p[4], b[2])}
${p(110, 270, g.p[5], c[1])}${p(g.p[6], 270, g.p[7], c[2])}<path class="rl" d="M112 282C190 276 260 286 348 278"/>${p(g.p[8], 274, g.p[9], t.q, { cls: 'r' })}</svg>`;
  return `<div class="book"><div role="img" aria-label="${t.aria}">${wide}${phone}</div><a class="conf sys" href="#demo">${t.out.map(([h, n]) => `<b>${h}<i>${n}</i></b>`).join('')}<small>${kp(t.small)}</small><span class="sr">${t.link}</span></a></div>`;
};

// The sample website: five questions in a customer's hand, and under each one the page that answers it.
const PAGES = ['home', 'services', 'prices', 'about', 'contact'];
const five = (t, k) => { const L = k === 'en' ? 'en' : 'zh'; const at = (i) => `/demo/${k === 'en' ? 'en/' : ''}${i ? PAGES[i] + '/' : ''}`;
  return `<section class="five" id="demo"><div class="fv1"><h2>${lines(t.h)}</h2><p>${t.p}</p></div>
<ol>${t.items.map(([q, name, alt], i) => `<li><p class="fq">${pen(q)}</p><img src="/assets/work/demo-${L}-m-${PAGES[i]}.webp" width="500" height="868" alt="${alt}" loading="lazy" decoding="async"><a class="sys" href="${at(i)}"><b>${name}</b><span class="sr">${t.sr}</span><i aria-hidden="true">→</i></a></li>`).join('')}</ol></section>`; };

export function render(t, x) {
  const { k, c, F } = x; const f = F.form;
  const body = `<div class="wtop"><div class="wl">${top(x, { trail: [], name: t.name, line: t.line, size: t.size })}
<div class="strip"><p>${t.lede}</p>${cta(c.ui.cta, '#enquiry', 'first')}</div></div>${book(t.book, k)}</div>
${facts(x, t.facts)}
${five(t.demo, k)}
${ask(t.faqH, t.faq, t.faqMore, href(k, 'faq'))}
${reading(x, t.read, [1, 13, 32])}
${enquiry(k, { T: f, title: f.slip[0], titleEn: f.slip[1], names: c.svc, text: t.form, on: ['web'] })}`;
  return { title: t.title, description: t.description, paper: 'white', form: true, body, crumbs: crumbs(x, [], t.name), ld: [serviceLd(x, { name: t.name, description: t.description, type: 'Web design', key: 'web', url: abs(k, 'web') }), faqLd(t.faq)] };
}
export const ready = ['zh-Hant', 'en', 'zh-Hans'];
