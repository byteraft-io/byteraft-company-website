// Work: one system in use, with its photograph, and the samples a visitor can open.
import { href, abs } from '../config.mjs';
import { nobr } from '../lib/html.mjs';
import { cta, sh, img, ar, enquiry } from '../parts.mjs';
import { top, crumbs } from '../service.mjs';

export const route = 'work';
export const css = ['work'];

export const copy = {
  'zh-Hant': {
    title: '案例及樣本｜Alpha AIR 巴士報站系統、示範網站、訂單系統｜Byteraft 香港',
    description: 'Byteraft 為英國 IT9 開發的巴士自動報站系統，以及三個可以即時打開的樣本：示範網站、訂單系統和 AI 程式碼審查報告。',
    name: '案例', line: '一套在英國巴士上運作的系統，|三個即時可以打開的樣本', see: '看三個樣本', facts: [['客戶', 'IT9 Ltd（英國）'], ['行業', '巴士及旅遊巴'], ['我們負責', '設計、開發、部署及更新']],
    alt: '旅遊巴車廂內的 Alpha AIR 顯示屏：下一站 Coventry，之後是 Birmingham International 和 Birmingham New Street',
    alpha: ['Alpha AIR', '為英國 IT9 開發的巴士報站系統', '看完整案例'],
    try: { h: '三個樣本，|打開就可以試', p: '樣本內的公司、貨品和價錢都是虛構的。毋須登記，你在樣本輸入的內容也不會傳送出去。' },
    site: { h: '示範網站', a: '打開網站', p: '虛構公司「廿四度冷氣」的五頁中英文網站，連手機版和查詢表格。', alt: '示範網站「廿四度冷氣」的首頁：橙色底，淺藍色的熱氣線條流過巨大的 24°' },
    order: { h: '訂單系統', a: '試用訂單系統', p: '改一改客人的訊息，訂單、庫存和三張單會立即跟着變。', alt: '手提電腦上的訂單系統示範畫面' },
    report: { h: 'AI 程式碼審查報告', a: '閱讀報告', p: '三項發現，按風險排列，連程式碼的位置和修正方法。', alt: '手提電腦上的程式碼審查報告樣本' },
    end: { h: '你的公司|可以怎樣做？', p: '說說現在的情況就可以，不用準備文件。我們會以電郵回覆，並安排一次免費諮詢。' }, rel: '其他 IT 公司', relTo: '承辦商合作的分工',
  },
  en: {
    title: 'Our Work and Samples to Try | Alpha AIR, Sample Website, Order System | Byteraft',
    description: 'The bus announcement system Byteraft built for IT9 in the UK, and three samples you can open now: a website, an order system and an AI code review report.',
    name: 'Work', line: 'One system running on UK buses,|three samples to open now', see: 'See the samples', facts: [['Client', 'IT9 Ltd (UK)'], ['Industry', 'Bus and coach'], ['Our part', 'Design, build, rollout and updates']],
    alt: 'The Alpha AIR screen inside a coach: next stop Coventry, then Birmingham International and Birmingham New Street',
    alpha: ['Alpha AIR', 'Bus announcements, built for IT9', 'Read the full case'],
    try: { h: 'Three samples|to open and try', p: 'The companies, goods and prices in them are made up. There is nothing to sign up for, and what you type in a sample is not sent anywhere.' },
    site: { h: 'Sample website', a: 'Open the site', p: 'Five pages in two languages for a made-up air-conditioning firm, with a phone version and an enquiry form.', alt: 'The home page of the sample website Twenty-Four Degrees: orange, with pale blue lines of warm air flowing over an enormous 24°' },
    order: { h: 'Order system', a: 'Try the order system', p: 'Change the customer’s message, and the order, the stock and three documents follow at once.', alt: 'The order system demo on a laptop' },
    report: { h: 'AI code review report', a: 'Read the report', p: 'Three findings in order of risk, each with its place in the code and the fix.', alt: 'A sample code review report on a laptop' },
    end: { h: 'What would suit|your company?', p: 'Tell us how things work today, no documents needed. We reply by email and arrange a free consultation.' }, rel: 'IT companies', relTo: 'How we divide the work',
  },
  'zh-TW': {
    title: '開發案例｜網頁設計、APP 與客製化系統作品實績｜Byteraft',
    description: 'Byteraft 的網站、APP 與客製化系統開發案例：為英國 IT9 開發的公車自動報站系統 Alpha AIR，包括車上設備、司機操作螢幕、乘客顯示螢幕和雲端後台，另有兩個打開就能試用的示範。',
    name: '案例', line: '一套在英國公車上運作的系統，|兩個打開就能試用的示範', see: '看兩個示範', facts: [['客戶', 'IT9 Ltd（英國）'], ['行業', '公車及遊覽車'], ['我們負責', '設計、開發、部署及更新']],
    alt: '遊覽車車廂內的 Alpha AIR 顯示螢幕：下一站 Coventry，之後是 Birmingham International 和 Birmingham New Street',
    alpha: ['Alpha AIR', '為英國 IT9 開發的公車報站系統', '看完整案例'],
    try: { h: '兩個示範，|打開就能試用', p: '示範放在我們的香港站，公司、貨品和價格都是虛構的，金額以港幣標示。不需要登記，你輸入的內容也不會傳送出去。' },
    site: { h: '示範網站', a: '打開網站', p: '虛構的冷氣公司「廿四度冷氣」，五頁中英文，連同手機版和洽詢表單。', alt: '示範網站「廿四度冷氣」的首頁：橙色底，淺藍色的熱氣線條流過巨大的 24°' },
    order: { h: '訂單系統示範', a: '試用訂單系統', p: '改一改客人的訊息，訂單、庫存和三張單據會立即跟著變。', alt: '筆記型電腦上的訂單系統示範畫面' },
    end: { h: '你的公司|可以怎麼做？', p: '告訴我們目前的情況就可以，不需要準備文件。我們會以電子郵件回覆，並安排一次免費諮詢。' }, rel: '兩種合作方式', also: ['outsource', 'startup'],
  },
};

export function render(t, x) {
  const { k, c, F } = x; const tw = k === 'zh-TW'; const hk = tw ? 'zh-Hant' : k; const L = k === 'en' ? 'en' : 'zh'; // the samples live on the Hong Kong site
  const s = t.site, o = t.order, r = t.report; const demo = `/demo/${k === 'en' ? 'en/' : ''}`;
  const tile = (y, to, pic) => `<li><a href="${to}">${pic}<h3>${y.h}</h3><p>${y.p}</p><span class="tl">${y.a} ${ar}</span></a></li>`; const shot = (n, y) => img(n, hk, y.alt, 1760, 1320, 'loading="lazy" decoding="async"', '(max-width:999px) 100vw, 420px');
  const body = `${top(x, { name: t.name, line: t.line, acts: cta(c.ui.cta, '#enquiry') + cta(t.see, '#samples', 'g') })}
<section class="w"><a class="big1" href="${href(k, 'alpha')}"><img src="/assets/work/coach-wide-1600.webp" srcset="/assets/work/coach-screen-780.webp 780w, /assets/work/coach-wide-1600.webp 1600w" sizes="(max-width:999px) 100vw, 1240px" width="1600" height="920" alt="${t.alt}" fetchpriority="high"><div><h2>${t.alpha[0]}</h2><p>${t.alpha[1]}</p><span class="tl">${t.alpha[2]} ${ar}</span></div></a><dl class="cf">${t.facts.map(([a, b]) => `<div><dt>${a}</dt><dd class="b">${b}</dd></div>`).join('')}</dl></section>
<div class="wt"><section class="sc" id="samples"><div class="w">${sh(t.try.h, t.try.p)}<ul class="sam${r ? '' : ' two'}">${tile(s, demo, `<img src="/assets/work/demo-${L}-home.webp" width="1200" height="780" alt="${s.alt}" loading="lazy" decoding="async">`)}${tile(o, href(hk, 'orders#demo'), shot('orders', o))}${r ? tile(r, href(k, 'aicode#report'), shot('aicode', r)) : ''}</ul></div></section></div>
${enquiry(k, { T: F.form, names: c.svc, ...(tw ? { services: ['outsource', 'startup'] } : {}), text: t.end, after: `<p class="nx">${t.rel}${k === 'en' ? ': ' : '：'}${t.also ? t.also.map((id) => `<a class="tx" href="${href(k, id)}">${c.svc[id][0]}</a>`).join('、') : `<a class="tx" href="${href(k, 'partners')}">${t.relTo}</a>`}</p>` })}`;
  const item = (name, url, i) => ({ '@type': 'ListItem', position: i + 1, name, url });
  const ld = { '@type': 'ItemList', name: nobr(t.name), itemListElement: [item('Alpha AIR', abs(k, 'alpha'), 0), item(s.h, `https://www.byteraft.io${demo}`, 1), item(o.h, abs(hk, 'orders') + '#demo', 2), ...(r ? [item(r.h, abs(k, 'aicode') + '#report', 3)] : [])] };
  return { title: t.title, description: t.description, form: true, body, crumbs: crumbs(x, [], t.name), ld: [ld] };
}
export const ready = ['zh-Hant', 'en', 'zh-Hans', 'zh-TW'];
