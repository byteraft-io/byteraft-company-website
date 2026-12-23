// Prices. The form: a quotation in print, with the column that others leave out ringed by a customer's pen.
// Our own prices are never handwritten: a handwritten price looks negotiable.
import { PRICES, money, href } from '../config.mjs';
import { br, titled, nobr } from '../lib/html.mjs';
import { pen, tick } from '../lib/pen.mjs';
import { cta, ask, faqLd } from '../parts.mjs';
import { reading, crumbs } from '../service.mjs';
import { FIRMS, READ } from '../copy/firms.mjs';
import { day } from '../copy/blog.mjs';

export const route = 'pricing';
export const css = ['service', 'pricing'];
export const js = ['budget'];

export const copy = {
  'zh-Hant': {
    title: '網頁設計收費及系統開發價錢｜公司網站 HK$18,000 起｜Byteraft',
    description: 'Byteraft 公開的起步價：公司網站 HK$18,000 起，訂單管理系統 HK$68,000 起，AI 程式碼審查 HK$4,800 起，列明包括甚麼、哪些另外計算，並附上其他香港公司公開的價錢。',
    name: '收費', doc: ['報價單', 'QUOTATION'],
    lede: '三項常見工作的起步價，每項附一個例子。首次諮詢免費，開始之前你會收到逐項列明的書面報價。',
    cols: ['項目', '起步價', '包括', '另外計算'], note: '要問清楚',
    rows: [
      { id: 'web', key: 'web', h: '公司網站', eg: '例子：一間服務公司的五頁中英文網站。', inc: ['首頁、服務、關於我們等五頁', '中文和英文版本', '手機版和查詢表格', '基本搜尋設定'], exc: ['域名及寄存', '撰寫文案和拍攝', '網上預約、付款或會員功能'], to: 'web#demo', see: '打開|示範網站' },
      { id: 'orders', key: 'system', h: '訂單管理系統', eg: '例子：有一個倉庫的批發公司，由 Excel 轉用系統。', inc: ['輸入和查詢訂單', '庫存增減紀錄', '列印送貨單', '同事各自的登入帳戶'], exc: ['連接會計軟件或網店', '整理和搬移大量舊資料', '寄存及每月保養'], to: 'orders#demo', see: '試用|訂單示範' },
      { id: 'aicode', key: 'review', h: 'AI 程式碼審查', eg: '例子：用 AI 寫好的預約系統，有登入功能和一個資料庫。', inc: ['由工程師閱讀程式碼和設定', '按風險排列的書面報告', '每項問題的修正方法'], exc: ['代為修正', '寄存及登入管理', '滲透測試'], to: 'aicode#report', see: '閱讀|報告樣本' },
    ],
    cmp: { h: '其他香港公司|公開的價錢', p: '我們不是最便宜的一間。以下價錢取自各公司自己的網頁，於 {date}查閱，按公司名稱可以打開原來的網頁。每間包括的內容不同，請連同說明一起比較。', web: '公司網站', system: '內部系統', sysNote: '各公司的起步價並不是同一組功能，只能粗略比較。',
      budget: '你的預算', some: '{t} 間（連我們）之中，{n} 間不超過這個數。', all: '{t} 間（連我們）全部不超過這個數。', none: '{t} 間（連我們）全部高於這個數。', hi: '高於這個數', sep: '。', to: ' 至 ',
      us: { web: '5 頁，中文和英文，連手機版和查詢表格。域名及寄存另計', system: '一個倉庫的訂單、庫存和送貨單。寄存及每月保養另計' },
      none2: 'AI 程式碼審查', none2p: '我們以中文和英文搜尋過，找不到另一間公開這項收費的香港公司，所以沒有比較。' },
    rest: { h: '其他服務，|這樣計算', p: '這些工作的差別太大，一個起步價只會令人誤會。首次諮詢之後，我們會按以下各點書面報價。', list: [
      ['systems', '系統開發', '按流程', '做多少個流程、有幾類用戶、要連接哪些軟件，以及舊資料有多少。'],
      ['apps', 'App 開發', '按畫面', '畫面和功能的數量、是否需要管理後台，以及要連接哪些系統。'],
      ['ai', 'AI 方案', '先試行', '先為一項工作的試行報價，看過結果才決定是否繼續。AI 服務按用量收費，由你的帳戶直接支付。'],
      ['training', 'AI 培訓', '按人數', '參加人數、時數，以及是否需要預先設計個案練習。'],
      ['speed', 'App 效能優化', '先量度', '先為量度和報告報價。修正的部分，看過結果再另外報價。'],
      ['support', 'IT 支援及保養', '按月', '有幾個網站或系統、保養範圍，以及出事時要多快處理。'],
      ['hosting', '寄存及登入管理', '先審查', '程式碼審查之後，按用量和範圍每月收費。加設登入權限，另有一筆設定費。']] },
    faqH: '收到報價之前，|客戶會問', faqMore: '全部常見問題',
    faq: [
      ['為甚麼寫「起」？', '頁數、功能和需要連接的軟件都會影響工作量。每個例子就是起步價包括的範圍，超出的部分會在報價內逐項列明。'],
      ['怎樣付款？', '按報價或合約訂明的階段付款，每個階段都會寫明交付內容和付款日期。'],
      ['上線之後，|還要付甚麼費用？', '常見的有域名、寄存、短訊、付款平台手續費、AI 服務用量，以及 App Store 和 Google Play 的開發者帳戶。報價時會列出你的項目需要哪些。'],
      ['程式碼的版權|要另外付費嗎？', '不用。為你開發的程式碼在付清款項後歸你所有，已包括在價錢內。開放原始碼套件仍按各自的授權條款使用。'],
    ],
    read: '比較報價之前，|可以先看',
    end: { h: '你的項目|要多少錢？', p: '寫幾句話說明情況就可以，不用準備規格書。我們了解之後書面報價，你確認了才開始。' },
  },
  en: {
    title: 'Website and System Prices in Hong Kong | From HK$18,000 | Byteraft',
    description: 'Company websites from HK$18,000, order systems from HK$68,000 and AI code review from HK$4,800: what each price includes, what costs extra, and what other Hong Kong firms charge.',
    name: 'Prices', doc: ['Quotation', '報價單'],
    lede: 'Starting prices for three common jobs, each with an example. The first consultation is free, and you get an itemised written quote before any work starts.',
    cols: ['Item', 'Starting price', 'Included', 'Extra'], note: 'ask first',
    rows: [
      { id: 'web', key: 'web', h: 'Company website', eg: 'Example: a five-page site in Chinese and English for a service company.', inc: ['Five pages, such as home, services and about', 'Chinese and English versions', 'Mobile layout and enquiry form', 'Basic search settings'], exc: ['Domain and hosting', 'Copywriting and photography', 'Online booking, payment or membership'], to: 'web#demo', see: 'Open|sample site' },
      { id: 'orders', key: 'system', h: 'Order system', eg: 'Example: a wholesaler with one warehouse, moving off Excel.', inc: ['Entering and finding orders', 'Stock in and out', 'Printed delivery notes', 'A login for each colleague'], exc: ['Links to accounting software or an online shop', 'Cleaning and moving large amounts of old data', 'Hosting and monthly maintenance'], to: 'orders#demo', see: 'Try|order demo' },
      { id: 'aicode', key: 'review', h: 'AI code review', eg: 'Example: a booking system built with AI, with a login and one database.', inc: ['An engineer reads the code and settings', 'A written report, ordered by risk', 'How to fix each problem'], exc: ['Making the fixes', 'Hosting and login control', 'Penetration testing'], to: 'aicode#report', see: 'Read|sample report' },
    ],
    cmp: { h: 'What other|Hong Kong|firms charge', p: 'We are not the cheapest. These prices are printed on each company’s own page and were read on {date}. Each name opens that page. What you get differs from one to the next, so read the description with the figure.', web: 'Company website', system: 'Internal system', sysNote: 'These starting prices do not buy the same set of features, so treat them as a rough guide.',
      budget: 'Your budget', some: '{n} of {t} (us included) start at or below this.', all: 'All {t} (us included) start at or below this.', none: 'All {t} (us included) start above this.', hi: 'Above this', sep: '. ', to: ' to ',
      us: { web: 'Five pages in Chinese and English, mobile layout, enquiry form. Domain and hosting extra', system: 'Orders, stock and delivery notes for one warehouse. Hosting and monthly maintenance extra' },
      none2: 'AI code review', none2p: 'We searched in Chinese and English and found no other Hong Kong company that publishes a price for this, so there is nothing to compare.' },
    rest: { h: 'How we price|everything else', p: 'These jobs differ too much for one starting price to be of use. After the first consultation we quote in writing, based on the points below.', list: [
      ['systems', 'Custom systems', 'By process', 'How many processes it covers, how many kinds of user, which software it connects to and how much old data there is.'],
      ['apps', 'App development', 'By screen', 'The number of screens and features, whether you need an admin panel, and which systems it connects to.'],
      ['ai', 'AI solutions', 'Pilot first', 'We quote a trial on one task. You see the result, then decide whether to go on. AI usage is billed to your own account.'],
      ['training', 'AI training', 'By headcount', 'How many people, how many hours, and whether you want exercises built around your own work.'],
      ['speed', 'App speed tuning', 'Measure first', 'We quote the measurements and a report. Fixes are quoted separately once you have seen the results.'],
      ['support', 'IT support', 'By the month', 'How many sites or systems, what maintenance covers, and how fast we must act when something breaks.'],
      ['hosting', 'Hosting and login', 'Review first', 'After a code review, a monthly fee quoted by usage and scope. Adding login control has a setup fee.']] },
    faqH: 'Before the quote,|clients ask', faqMore: 'All questions',
    faq: [
      ['Why does it say “from”?', 'The number of pages, the features and the software to connect all change the amount of work. Each example is exactly what the starting price covers. Anything beyond it is listed item by item in your quote.'],
      ['How do payments work?', 'In the stages set out in the quote or contract. Each stage says what is delivered and when payment is due.'],
      ['What else do we pay|after launch?', 'Often a domain name, hosting, SMS, payment platform fees, AI usage, and App Store or Google Play developer accounts. The quote lists the ones your project needs.'],
      ['Do we pay extra|to own the code?', 'No. Code we write for you is yours once it is paid for, and the price includes that. Open-source packages keep their own licences.'],
    ],
    read: 'Before you|compare quotes',
    end: { h: 'What would|yours cost?', p: 'A few sentences about your situation are enough, no specification needed. We quote in writing once we understand it, and start only when you agree.' },
  },
  'zh-Hans': { note: '要写清楚' }, // the handwriting font has no 问
};
for (const k of ['zh-Hant', 'en']) copy[k].firms = FIRMS; // with the words, so that the Simplified page gets them in Simplified

const RING = '<svg class="rg" viewBox="0 0 240 80" preserveAspectRatio="none" aria-hidden="true"><path class="bl" d="M176 9C120 -2 30 5 12 34C-2 60 62 77 134 74C206 71 236 52 224 30C212 9 150 1 84 7"/></svg>';

export function render(t, x) {
  const { k, c } = x; const en = k === 'en'; const m = t.cmp; const from = (n) => (en ? `${c.ui.from} HK$${money(n)}` : `HK$${money(n)} ${c.ui.from}`);
  const by = (v) => (v && typeof v === 'object' ? v[k] || v['zh-Hant'] : v);
  const row = (r, i) => `<li class="qr"><div class="q1"><h2><a class="tx" href="${href(k, r.id)}">${r.h}</a></h2><p>${r.eg}</p></div><p class="amt"><small>${en ? c.ui.from + ' ' : ''}HK$</small>${money(PRICES[r.key])}${en ? '' : `<small>${c.ui.from}</small>`}</p>
<div class="inc"><h3>${t.cols[2]}</h3><ul>${r.inc.map((s) => `<li class="on"><span class="box">${tick()}</span>${s}</li>`).join('')}</ul></div><div class="exc"><h3>${i ? '' : RING}${t.cols[3]}</h3><ul>${r.exc.map((s) => `<li>${s}</li>`).join('')}</ul></div><a class="go sys" href="${href(k, r.to)}"><span>${br(r.see)}</span><i aria-hidden="true">→</i></a></li>`;
  const firm = (g, max, at) => ([name, legal, lo, hi, isFrom, url, note]) => { const us = name === 'us'; const over = lo > at;
    const price = us ? from(lo) : hi ? (en ? `${c.ui.from} HK$${money(lo)}${m.to}${money(hi)}` : `HK$${money(lo)}${m.to}${money(hi)} ${c.ui.from}`) : isFrom ? from(lo) : `HK$${money(lo)}`;
    const bar = `<span class="barx" aria-hidden="true"><i style="width:${+(lo / max * 100).toFixed(2)}%"></i>${hi ? `<i class="up" style="width:${+((hi - lo) / max * 100).toFixed(2)}%"></i>` : ''}<em${us ? '' : ' class="d"'}>${m.hi}</em></span>`;
    return us ? `<li class="us${over ? ' hi' : ''}" data-p="${lo}"><a class="sys" href="${href(k, g === 'web' ? 'web' : 'orders')}"><b class="nm">Byteraft</b><span class="pr">${price}</span>${bar}<small>${m.us[g]}</small></a></li>`
      : `<li class="${over ? 'hi' : ''}" data-p="${lo}"><p class="nm"><a class="tx d" rel="noopener" href="${by(url)}">${name}</a>${legal ? `<small>${by(legal)}</small>` : ''}</p><p class="pr d">${price}</p>${bar}<p class="nt">${by(note)}</p></li>`; };
  const block = (g) => { const f = t.firms[g]; const T = f.rows.length; const n = f.rows.filter((r) => r[2] <= f.start).length; const s = Object.fromEntries(['some', 'all', 'none'].map((a) => [a, m[a].replace('{t}', T)]));
    return `<div class="bud" style="--at:${f.start / f.max}" data-budget='${JSON.stringify({ ...s, sep: m.sep })}'><h3>${m[g]}</h3><div class="ctl"><label class="d" for="b-${g}">${m.budget}</label><output class="amt" for="b-${g}">HK$${money(f.start)}</output><input id="b-${g}" type="range" min="0" max="${f.max}" step="${f.step}" value="${f.start}"><p data-say>${s.some.replace('{n}', n)}</p></div>
<ul>${f.rows.map(firm(g, f.max, f.start)).join('')}</ul>${g === 'system' ? `<p class="fine">${m.sysNote}</p><div class="nocmp"><h3>${m.none2}</h3><p>${m.none2p}</p></div>` : ''}</div>`; };
  const body = `<section class="quo"><nav class="crumb" aria-label="${c.ui.crumbs}"><ol><li><a href="${href(k, 'home')}">${c.ui.home}</a></li><li aria-current="page">${t.name}</li></ol><p class="ttl" aria-hidden="true">${t.doc[0]}<em>${t.doc[1]}</em></p></nav>
<div class="qtop"><h1>${t.name}</h1><p>${t.lede}</p>${cta(c.ui.cta, href(k, 'contact'))}</div>
<div class="qh" aria-hidden="true">${t.cols.map((h, i) => `<p class="d">${h}${i === 3 ? RING + pen(t.note) : ''}</p>`).join('')}</div>
<ul class="qrs">${t.rows.map(row).join('\n')}</ul></section>
<section class="cmp"><div class="cmh"><h2>${titled(m.h)}</h2><p>${m.p.replace('{date}', day(READ, k))}</p></div><div class="buds">${block('web')}${block('system')}</div></section>
<section class="rest1"><div class="rh"><h2>${titled(t.rest.h)}</h2><p>${t.rest.p}</p></div><ul>${t.rest.list.map(([id, h, big, p]) => `<li><h3><a class="tx" href="${href(k, id === 'hosting' ? 'aicode#hosting' : id)}">${h}</a></h3><b>${big}</b><p>${p}</p></li>`).join('')}</ul></section>
${ask(t.faqH, t.faq, t.faqMore, href(k, 'faq'))}
${reading(x, t.read, [1, 2, 3])}
<section class="quote1"><h2>${titled(t.end.h)}</h2><p>${t.end.p}</p>${cta(c.ui.cta, href(k, 'contact'))}</section>`;
  return { title: t.title, description: t.description, paper: 'yellow', body, crumbs: crumbs(x, [], t.name),
    ld: [{ '@type': 'OfferCatalog', name: nobr(t.name), url: 'https://www.byteraft.io' + href(k, 'pricing'), itemListElement: t.rows.map((r) => ({ '@type': 'Offer', name: r.h, description: r.eg, priceCurrency: 'HKD', url: 'https://www.byteraft.io' + href(k, r.id), priceSpecification: { '@type': 'PriceSpecification', minPrice: PRICES[r.key], priceCurrency: 'HKD' } })) }, faqLd(t.faq)] };
}
export const ready = ['zh-Hant', 'en', 'zh-Hans'];
