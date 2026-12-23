// Work: one system in use, with its photograph, and three samples a visitor can open. Every box shows a piece of the thing
// itself: the sample site's home page, an order as the demo reads it, the first finding of the sample report.
import { href, abs } from '../config.mjs';
import { br, lines, esc, nobr } from '../lib/html.mjs';
import { pen } from '../lib/pen.mjs';
import { strip, crumbs } from '../service.mjs';

export const route = 'work';
export const css = ['service', 'work'];

export const copy = {
  'zh-Hant': {
    title: '案例及樣本｜Alpha AIR 巴士報站系統、示範網站、訂單系統｜Byteraft 香港',
    description: 'Byteraft 為英國 IT9 開發的巴士自動報站系統，以及三個可以即時打開的樣本：示範網站、訂單系統和 AI 程式碼審查報告。',
    name: '案例', line: '一套在英國巴士上運作的系統，|三個即時可以打開的樣本',
    alt: '旅遊巴車廂內的顯示屏，印有 IT9 AlphaAIR 標誌，終點站是 Birmingham New Street',
    alpha: ['Alpha AIR', '為英國 IT9 開發的巴士報站系統', '看完整案例'],
    try: { h: '三個樣本，|打開就可以試', p: '樣本內的公司、貨品和價錢都是虛構的。毋須登記，你在樣本輸入的內容也不會傳送出去。' },
    site: { h: '示範網站', kind: '', p: '虛構公司「廿四度冷氣」，五頁中英文，連手機版和查詢表格', alt: '示範網站「廿四度冷氣」的首頁：橙色底，淺藍色的熱氣線條流過巨大的 24°', pages: ['服務頁', '收費頁', '關於我們', '查詢頁'] },
    order: { h: '訂單系統', kind: '示範', p: '改一改客人的訊息，看訂單怎樣跟着變', msg: ['檸檬茶6箱，公仔麵十箱，', '米要5包，聽日下晝送'], head: '訂單 #1043', rows: [['檸檬茶', '6 箱', '468'], ['即食麵', '10 箱', '820'], ['白米', '5 包', '600']], total: '合計', sum: '1,888' },
    report: { h: 'AI 程式碼審查報告', kind: '樣本', p: '三項發現，連位置和修正方法', lv: '高', risk: '不用登入，就讀到|任何人的預約', where: 'server.js 第 14 至 15 行', red: '誰都看得到?' },
    end: '想知道你的公司可以怎樣做？|說說現在的情況就可以。', rel: '其他 IT 公司', relTo: '承辦商合作的分工',
  },
  en: {
    title: 'Our Work and Samples to Try | Alpha AIR, Sample Website, Order System | Byteraft',
    description: 'The bus announcement system Byteraft built for IT9 in the UK, and three samples you can open now: a website, an order system and an AI code review report.',
    name: 'Work', line: 'One system running on UK buses,|three samples to open now',
    alt: 'A screen inside a coach with the IT9 AlphaAIR logo and the destination Birmingham New Street',
    alpha: ['Alpha AIR', 'Bus announcements, built for IT9', 'Read the full case'],
    try: { h: 'Three samples|to open and try', p: 'The companies, goods and prices in them are made up. There is nothing to sign up for, and what you type in a sample is not sent anywhere.' },
    site: { h: 'Sample website', kind: '', p: 'For a made-up air-conditioning firm: five pages, two languages, a phone version and an enquiry form', alt: 'The home page of the sample website Twenty-Four Degrees: orange, with pale blue lines of warm air flowing over an enormous 24°', pages: ['Services', 'Prices', 'About', 'Contact'] },
    order: { h: 'Order system', kind: 'Demo', p: 'Change the customer’s message and watch the order follow', msg: ['6 ctn lemon tea, ten ctn noodles,', 'rice 5 bags. Tomorrow please'], head: 'Order #1043', rows: [['Lemon tea', '6 ctn', '468'], ['Instant noodles', '10 ctn', '820'], ['Rice', '5 bags', '600']], total: 'Total', sum: '1,888' },
    report: { h: 'AI code review report', kind: 'Sample', p: 'Three findings, each with its place in the code and the fix', lv: 'High', risk: 'Anyone’s booking can be|read without logging in', where: 'server.js, lines 14 to 15', red: 'open to all?' },
    end: 'Wondering what would suit your company?|Just tell us how things work today.', rel: 'IT companies', relTo: 'How we divide the work',
  },
  'zh-TW': {
    title: '開發案例｜網頁設計、APP 與客製化系統作品實績｜Byteraft',
    description: 'Byteraft 的網站、APP 與客製化系統開發案例：為英國 IT9 開發的公車自動報站系統 Alpha AIR，包括車上設備、司機操作螢幕、乘客顯示螢幕和雲端後台，另有兩個打開就能試用的示範。',
    name: '案例', line: '一套在英國公車上運作的系統，|兩個打開就能試用的示範',
    alt: '遊覽車車廂內的顯示螢幕，印有 IT9 AlphaAIR 標誌，終點站是 Birmingham New Street',
    alpha: ['Alpha AIR', '為英國 IT9 開發的公車報站系統', '看完整案例'],
    try: { h: '兩個示範，|打開就能試用', p: '示範放在我們的香港站，公司、貨品和價格都是虛構的，金額以港幣標示。不需要登記，你輸入的內容也不會傳送出去。' },
    site: { h: '示範網站', kind: '香港站', p: '虛構的冷氣公司「廿四度冷氣」，五頁中英文，連同手機版和洽詢表單', alt: '示範網站「廿四度冷氣」的首頁：橙色底，淺藍色的熱氣線條流過巨大的 24°', pages: ['服務頁', '價格頁', '關於我們', '聯絡頁'] },
    order: { h: '訂單系統示範', kind: '香港站', p: '改一改客人的訊息，看訂單怎麼跟著變', msg: ['白米5包，泡麵十箱，', '紅茶要6箱，明天下午送'], head: '訂單 #1043', rows: [['紅茶', '6 箱', '468'], ['泡麵', '10 箱', '820'], ['白米', '5 包', '600']], total: '合計', sum: '1,888' },
    end: '想知道你的公司可以怎麼做？|告訴我們目前的情況就可以。', rel: '兩種合作方式', also: ['outsource', 'startup'],
  },
  'zh-Hans': { order: { msg: ['大米5包，食油6罐，', '白糖三包，明天下午送'], rows: { 0: ['大米', '5 包', '600'], 1: ['食油', '6 罐', '576'], 2: ['砂糖', '3 包', '42'] }, sum: '1,218' }, report: { red: '人人看到?' } },
};

export function render(t, x) {
  const { k, c } = x; const L = k === 'en' ? 'en' : 'zh'; const o = t.order; const r = t.report; const s = t.site;
  const hk = k === 'zh-TW' ? 'zh-Hant' : k; // the samples live on the Hong Kong site
  const bar = (y, to) => `<div class="wbar sys"><a href="${to}"><b>${y.h}</b><span aria-hidden="true">→</span></a><small>${y.kind ? y.kind + (k === 'en' ? ': ' : '：') : ''}${y.p}</small></div>`;
  const body = `<section class="wtop1"><div class="wk1"><nav class="crumb" aria-label="${c.ui.crumbs}"><ol><li><a href="${href(k, 'home')}">${c.ui.home}</a></li><li aria-current="page">${t.name}</li></ol></nav>
<h1>${t.name}<small>${lines(t.line)}</small></h1></div><img src="/assets/work/brand-1080.webp" srcset="/assets/work/brand-780.webp 780w, /assets/work/brand-1080.webp 1080w" sizes="(max-width:860px) 100vw, 50vw" width="1080" height="586" alt="${t.alt}" fetchpriority="high"></section>
<a class="res sys" href="${href(k, 'alpha')}"><b>${t.alpha[0]}</b><b>${t.alpha[1]}</b><small>${t.alpha[2]} →</small></a>
<section class="try"><div class="th1"><h2>${br(t.try.h)}</h2><p>${t.try.p}</p></div>
<div class="tw1${r ? '' : ' pair'}"><div class="tb site"><div class="scr"><img src="/assets/work/demo-${L}-home.webp" width="1200" height="780" alt="${s.alt}" loading="lazy">${['services', 'prices', 'about', 'contact'].map((p, i) => `<img src="/assets/work/demo-${L}-${p}.webp" width="720" height="468" alt="${s.pages[i]}" loading="lazy">`).join('')}</div>${bar(s, `/demo/${k === 'en' ? 'en/' : ''}`)}</div>
<div class="tb order"><div class="om" aria-hidden="true">${o.msg.map((m) => pen(m)).join('')}</div><div class="os sys" aria-hidden="true"><p><b>${o.head}</b></p>${o.rows.map(([a, b, n]) => `<p><b>${a}</b><span>${b}</span><b>${n}</b></p>`).join('')}<p class="ot1"><span>${o.total}</span><b>HK$${o.sum}</b></p></div>${bar(o, href(hk, 'orders#demo'))}</div>
${r ? `<div class="tb report"><div class="rp" aria-hidden="true"><p class="lv d">${r.lv}</p><div><p class="d rk">${br(r.risk)}</p><p class="wh">${r.where}</p></div><p class="cd mono"><span>15</span>${esc('res.json(db.find(id));')}<svg viewBox="0 0 120 80" preserveAspectRatio="none"><path class="rl" d="M88 8C60 -3 14 6 7 36C1 62 32 77 68 74C102 71 117 52 111 30C105 9 74 1 42 8"/></svg></p>${pen(r.red, { cls: 'r' })}</div>${bar(r, href(k, 'aicode#report'))}</div>` : ''}</div></section>
${strip(br(t.end), c.ui.cta, href(k, 'contact'))}
<p class="wrel"><b>${t.rel}</b>${t.also ? t.also.map((id) => `<a class="tx d" href="${href(k, id)}">${c.svc[id][0]}</a>`).join('') : `<a class="tx d" href="${href(k, 'partners')}">${t.relTo}</a>`}</p>`;
  const item = (name, url, i) => ({ '@type': 'ListItem', position: i + 1, name, url });
  const ld = { '@type': 'ItemList', name: nobr(t.name), itemListElement: [item('Alpha AIR', abs(k, 'alpha'), 0), item(s.h, `https://www.byteraft.io/demo/${k === 'en' ? 'en/' : ''}`, 1), item(o.h, abs(hk, 'orders') + '#demo', 2), ...(r ? [item(r.h, abs(k, 'aicode') + '#report', 3)] : [])] };
  return { title: t.title, description: t.description, paper: 'white', body, crumbs: crumbs(x, [], t.name), ld: [ld] };
}
export const ready = ['zh-Hant', 'en', 'zh-Hans', 'zh-TW'];
