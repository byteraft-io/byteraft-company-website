// Web design. The sample is a whole website for an invented company, at /demo/.
import { href, abs } from '../config.mjs';
import { faq, faqLd, enquiry, cta, sh, ar } from '../parts.mjs';
import { top, facts, reading, crumbs, serviceLd, under } from '../service.mjs';

export const route = 'web';
export const css = ['web'];

export const copy = {
  'zh-Hant': {
    title: '網頁設計｜香港中小企公司網站，HK$18,000 起｜Byteraft',
    description: '為香港公司設計五頁中英文網站，連手機版、查詢表格和基本搜尋設定，HK$18,000 起。頁內有可以打開的示範網站，域名和全部檔案歸你所有。首次諮詢免費。',
    name: '網頁設計', line: '做一個客人|看得明白的公司網站',
    lede: '很多客人先在手機上搜尋你的公司，再決定是否聯絡。我們把服務、價錢和聯絡方法寫清楚，客人看完就可以查詢或預約。',
    open: '看示範網站', alt: '手提電腦和手機上的示範網站「廿四度冷氣」，畫面是冷氣清洗、維修和安裝的首頁',
    facts: { price: { h: '價錢', key: 'web', p: '例子：一間服務公司的五頁中英文網站，連手機版和查詢表格。' }, rows: [
      ['你會收到', '設計稿、五頁中英文網站和全部檔案。域名以你公司名義登記，費用另計。'],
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
    name: 'Web design', line: 'A company website|your customers can follow',
    lede: 'Many customers look you up on their phone before they decide whether to get in touch. We set out your services, prices and contact details clearly, so they can enquire or book as soon as they have read the page.',
    open: 'See the sample site', alt: 'The sample website Twenty-Four Degrees on a laptop and a phone: the home page of an air conditioner service',
    facts: { price: { h: 'Price', key: 'web', p: 'Example: a five-page site in Chinese and English for a service company, with a phone layout and an enquiry form.' }, rows: [
      ['You get', 'The design, a five-page site in Chinese and English, and every file. The domain is registered in your company’s name and charged separately.'],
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
  'zh-Hans': { demo: { items: { 0: { 0: '做什么？' }, 1: { 0: '怎么洗？' }, 4: { 0: '怎么约？' } } } },
};

// the five pages of the sample website, each under the question it answers
const PAGES = ['home', 'services', 'prices', 'about', 'contact'];
export function render(t, x) {
  const { k, c, F } = x; const L = k === 'en' ? 'en' : 'zh'; const at = (i) => `/demo/${k === 'en' ? 'en/' : ''}${i ? PAGES[i] + '/' : ''}`;
  const body = `${top(x, { trail: under(c), name: t.name, line: t.line, lede: t.lede, acts: cta(c.ui.cta, '#enquiry') + cta(t.open, '#demo', 'g'), pic: 'web', alt: t.alt })}
<div class="wt">${facts(x, t.facts)}</div>
<section class="sc" id="demo"><div class="w">${sh(t.demo.h, t.demo.p)}<ol class="five">${t.demo.items.map(([q, name, alt], i) => `<li><a href="${at(i)}"><h3>${q}</h3><img src="/assets/work/demo-${L}-m-${PAGES[i]}.webp" width="500" height="868" alt="${alt}" loading="lazy" decoding="async"><span class="tl">${name}<i class="sr">${t.demo.sr}</i> ${ar}</span></a></li>`).join('')}</ol></div></section>
${faq(t.faqH, t.faq, t.faqMore, href(k, 'faq'))}
${reading(x, t.read, [1, 13, 5, 32, 11, 26])}
${enquiry(k, { T: F.form, names: c.svc, text: t.form, on: 'web' })}`;
  return { title: t.title, description: t.description, form: true, body, crumbs: crumbs(x, under(c), t.name), ld: [serviceLd(x, { name: t.name, description: t.description, type: 'Web design', key: 'web', url: abs(k, 'web') }), faqLd(t.faq)] };
}
export const ready = ['zh-Hant', 'en', 'zh-Hans'];
