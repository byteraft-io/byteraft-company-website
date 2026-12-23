// Home. What we do in one sentence and one picture, then the services, the finished work, the prices and the way of working.
import { MENU, PRICES, money, href } from '../config.mjs';
import { br } from '../lib/html.mjs';
import { cta, more, sh, src, img, cols, faq, faqLd, rows, enquiry, ar, set } from '../parts.mjs';
import { flat, from } from '../layout.mjs';

export const route = 'home';
export const copy = {
  'zh-Hant': {
    title: '香港網頁設計、App 及系統開發公司｜中小企 AI 方案及 IT 支援｜Byteraft',
    description: 'Byteraft 為香港中小企及社企提供網頁設計、訂單及庫存系統、App 開發、AI 方案和 IT 支援。公司網站 HK$18,000 起，訂單管理系統 HK$68,000 起，首次諮詢免費，書面報價。',
    h1: ['公司沒有 IT 部？', '由我們做你的 |IT 團隊。'],
    lede: '我們為香港公司做網站、訂單及庫存系統、手機 App 和 AI 方案，上線之後繼續負責<span class="s">寄存、</span>備份和更新。', see: '看收費',
    pic: '深色背景前的手提電腦和手機，顯示訂單系統和司機的送貨路線',
    say: 'Byteraft |是香港的軟件公司。|你可以<b>只做其中一項</b>，|也可以由<b>網站</b>、<b>系統</b>|到日後的<b>保養</b>，|全部交給<b>同一個團隊</b>。',
    svc: { h: '我們提供的服務', new: '說明想解決的問題就可以，不用準備規格書。', use: '先試行一項工作，看過結果才決定是否繼續。', care: '其他公司做到一半、用 AI 寫好了，或者愈用愈慢，都可以交給我們。' },
    pics: [['chat', '兩部手機，一部是 AI 客服對話，一部是司機的送貨路線', '示範：客人問到貨時間，AI 按訂單資料回覆，同事隨時接手。'], ['doc', '手提電腦上的發票核對畫面', '示範：AI 讀出供應商發票，數量對不上的，留給同事核對。']],
    note: '圖中為示範畫面，公司名稱均為虛構。',
    work: { k: '案例：Alpha AIR，英國 IT9 的巴士報站系統', h: '沒有網絡，|也照常報站。', p: ['設備按 GPS 判斷下一站，同時播放語音和更新屏幕。路線資料全部存放在車上，沒有網絡訊號也照常報站。', '車上設備的軟件、司機操作屏和公司後台，都出自同一個團隊。'], a: '看 Alpha AIR',
      alt: ['Alpha AIR 的司機操作屏，列出路線上全部車站', '旅遊巴車廂內的屏幕，顯示下一站 Coventry 和之後的車站', '車廂屏幕顯示 IT9 的品牌畫面'],
      facts: [['客戶', 'IT9 Ltd（英國）'], ['行業', '巴士及旅遊巴'], ['範圍', '車上設備、司機操作屏、乘客顯示屏、雲端後台'], ['我們負責', '設計、開發、部署及更新']] },
    prices: { h: '價錢寫清楚，|才開始談', p: '三項常見工作的起步價，每項附一個例子。開始之前，你會收到逐項列明的書面報價。', items: [
      ['web', 'web', '公司網站', '例子：一間服務公司的五頁中英文網站', ['首頁、服務、關於我們等五頁', '中文和英文版本', '手機版和查詢表格', '基本搜尋設定'], '打開示範網站', 'web#demo'],
      ['orders', 'system', '訂單管理系統', '例子：有一個倉庫的批發公司，由 Excel 轉用系統', ['輸入和查詢訂單', '庫存增減紀錄', '列印送貨單', '同事各自的登入帳戶'], '試用訂單示範', 'orders#demo'],
      ['aicode', 'review', 'AI 程式碼審查', '例子：用 AI 寫好的預約系統，有登入功能和一個資料庫', ['由工程師閱讀程式碼和設定', '按風險排列的書面報告', '每項問題的修正方法'], '閱讀報告樣本', 'aicode#report']],
      rest: '其餘服務在免費諮詢後，按範圍書面報價。', more: '看完整收費和其他公司的價錢' },
    steps: { h: '五個步驟，|三次由你確認', p: '你未確認，我們不會進入下一步。', items: [
      ['免費諮詢', '了解你的業務和想解決的問題，告訴你是否值得做，以及應該先做哪部分。', ''], ['書面報價', '列出每項功能、時間表和費用，範圍清楚寫明。', '確認報價，才開始'], ['設計', '先做出畫面設計和操作流程，讓你和同事試用、提出意見。', '確認設計，才開發'],
      ['開發及測試', '分階段開發，定期展示進度。完成後由你按驗收準則逐項測試。', '驗收之後，才上線'], ['上線及保養', '正式上線，教同事使用，之後繼續負責更新、備份和支援。', '']] },
    own: { h: '完成之後，|一切歸你所有', items: [['程式碼', '全部原始碼，付清款項後歸你所有。'], ['資料', '客戶和業務資料屬於你，可以隨時匯出。'], ['帳戶', '域名、App Store、Google Play 和雲端帳戶，都以你公司名義開設。'], ['文件', '使用說明和系統文件，方便日後維護。']] },
    blog: { h: '收費比較|和選購指南', p: '寫給香港公司的比較文章，價錢附官方來源和核對日期。', a: '全部文章' },
    faqH: '開始之前，|客戶通常會問', faqMore: '全部常見問題',
    faq: [
      ['我們完全不懂技術，可以合作嗎？', '可以。你只需要說明工作怎樣進行、哪裏最花時間，技術部分由我們用日常用語解釋。'],
      ['報價之後會加價嗎？', '報價範圍內的工作會按報價收費。如果想增加功能或更改範圍，我們會先提交書面報價，你確認後才會進行。'],
      ['上線之後有問題怎麼辦？', '我們提供保養及支援服務，包括寄存、備份、安全更新和問題處理，具體範圍會寫在保養協議內。'],
      ['你們在哪裏？可以見面嗎？', '我們在香港，日常以視像會議和電郵溝通，需要時可以安排面談。'],
    ],
  },
  en: {
    title: 'Web Design, App and System Development Hong Kong | Byteraft',
    description: 'Byteraft builds websites, order and stock systems, apps and AI for Hong Kong SMEs. Websites from HK$18,000, order systems from HK$68,000. Written quotes.',
    h1: ['No IT department?', 'Let us be|your IT team.'],
    lede: 'We build websites, order and stock systems, mobile apps and AI tools for Hong Kong companies. After launch we stay responsible for hosting, backups and updates.', see: 'See prices',
    pic: 'A laptop and a phone on a dark background, showing an order system and a driver’s delivery route',
    say: 'Byteraft is a software company in Hong Kong. Take <b>one service on its own</b>, or leave everything from the <b>website</b> and the <b>system</b> to the later <b>upkeep</b> with <b>one team</b>.',
    svc: { h: 'Our services', new: 'Tell us the problem you want solved. No specification needed.', use: 'Try it on one job first. See the result, then decide.', care: 'Left half done by another company, written with AI, or slower every month: hand it to us.' },
    pics: [['chat', 'Two phones, one with an AI helpdesk chat and one with a driver’s delivery route', 'Sample: a customer asks about a delivery. AI answers from the order, and a colleague can take over at any time.'], ['doc', 'A laptop showing an invoice being checked', 'Sample: AI reads a supplier’s invoice. A quantity that does not match is left for a colleague to check.']],
    note: 'The screens are samples. The company names are invented.',
    work: { k: 'Case: Alpha AIR, bus announcements for IT9 in the UK', h: 'No signal.|Every stop|still announced.', p: ['The device works out the next stop from GPS, speaks it and updates the screen at the same moment. All route data is kept on the vehicle, so it carries on without a signal.', 'The software on the vehicle, the driver’s screen and the back office all come from one team.'], a: 'See Alpha AIR',
      alt: ['The Alpha AIR driver’s screen with every stop on the route', 'A screen inside a coach showing the next stop, Coventry, and the stops after it', 'A coach screen showing IT9’s own brand'],
      facts: [['Client', 'IT9 Ltd (UK)'], ['Industry', 'Bus and coach'], ['What it covers', 'On-board device, driver’s screen, passenger screen, cloud office'], ['Our part', 'Design, build, rollout and updates']] },
    prices: { h: 'Clear prices|before we talk', p: 'Starting prices for three common jobs, each with an example. Before any work begins you get an itemised written quote.', items: [
      ['web', 'web', 'Company website', 'Example: a five-page site in Chinese and English for a service company', ['Five pages, such as home, services and about', 'Chinese and English versions', 'Mobile layout and enquiry form', 'Basic search settings'], 'Open the sample website', 'web#demo'],
      ['orders', 'system', 'Order management system', 'Example: a wholesaler with one warehouse, moving off Excel', ['Entering and finding orders', 'Stock in and out', 'Printed delivery notes', 'A login for each colleague'], 'Try the order demo', 'orders#demo'],
      ['aicode', 'review', 'AI code review', 'Example: a booking system built with AI, with a login and one database', ['An engineer reads the code and settings', 'A written report, ordered by risk', 'How to fix each problem'], 'Read a sample report', 'aicode#report']],
      rest: 'Other services are quoted in writing by scope, after a free consultation.', more: 'All prices, ours and others’' },
    steps: { h: 'Five steps.|Three wait for you', p: 'Nothing moves on until you have confirmed the step before.', items: [
      ['Free consultation', 'We learn about your business and the problem, then say whether it is worth doing and what to do first.', ''], ['Written quote', 'Every feature, the timeline and the cost, with the scope written down.', 'You approve the quote'], ['Design', 'Screens and workflows come first, so you and your staff can try them and comment.', 'You approve the design'],
      ['Build and test', 'Built in stages, with regular demos. You test the result against criteria agreed in advance.', 'You accept the result'], ['Launch and support', 'We go live, train your staff, and keep handling updates, backups and support.', '']] },
    own: { h: 'Once finished,|it is all yours', items: [['Code', 'All the source code. It is yours once the fees are paid in full.'], ['Data', 'Customer and business data are yours to export at any time.'], ['Accounts', 'The domain, App Store, Google Play and cloud accounts are all opened in your company’s name.'], ['Documents', 'A user guide and system documents for later maintenance.']] },
    blog: { h: 'Price comparisons|and buying guides', p: 'Written for Hong Kong companies, with official sources and the date we checked them.', a: 'All articles' },
    faqH: 'Before we start,|clients ask', faqMore: 'All questions',
    faq: [
      ['We know nothing about technology. Can we work with you?', 'Yes. Tell us how the work is done and where the time goes. We explain the technical side in everyday words.'],
      ['Will the price go up after the quote?', 'Work inside the quoted scope is charged as quoted. If you want to add a function or change the scope, we send a written quote first and go ahead only after you confirm.'],
      ['What if something goes wrong after launch?', 'We offer maintenance and support: hosting, backups, security updates and fixes. The maintenance agreement sets out the exact scope.'],
      ['Where are you? Can we meet?', 'We are in Hong Kong. Day to day we work by video call and email, and we can arrange to meet in person when needed.'],
    ],
  },
  'zh-Hans': { work: { k: '案例：Alpha AIR，英国 IT9 的公交车报站系统' } },
};

const price = (c, k, n) => (k === 'en' ? `<p class="am"><small>${c.ui.from} HK$</small>${money(n)}</p>` : `<p class="am"><small>HK$</small>${money(n)}<small> ${c.ui.from}</small></p>`);
/** Every service as a large row, in the three groups of the menu. The page of all services uses the same rows. */
export const groups = (t, { k, c }, tag = 'h3') => MENU.map((g) => `<div class="gr"><div><${tag}>${br(c.menu[g.id])}</${tag}><p>${t[g.id]}</p></div><ul>${flat(g).map((it) => `<li><a href="${href(k, it.to || it.id)}"><b>${c.svc[it.id][0]}</b><span>${t.say ? t.say[it.id] : c.svc[it.id][1]}</span><em>${it.price ? from(c, k, PRICES[it.price]) : t.how ? t.how[it.id] : ''}</em>${ar}</a></li>`).join('')}</ul></div>`).join('\n');
/** The finished work on orange, with the screen beside the driver. */
export const caseBand = (k, w) => `<section class="or case" id="work"><div class="w"><div><p class="k b">${w.k}</p><h2>${br(w.h)}</h2>${w.p.map((p) => `<p>${p}</p>`).join('')}${cta(w.a, href(k, 'alpha'))}</div>${img('console', k, w.alt[0], 1231, 948)}</div></section>`;
/** Five numbered steps; those that wait for the client's word are orange. */
export const steps = (items) => `<ol class="st">${items.map(([h, p, yes, get]) => `<li${yes ? ' class="c"' : ''}><h3>${h}</h3>${p}${get ? `<span class="get">${get}</span>` : ''}${yes ? `<strong>${yes}</strong>` : ''}</li>`).join('')}</ol>`;

export function render(t, x) {
  const { k, c, F } = x; const w = t.work;
  const body = `<section class="hero"><div class="w"><h1>${br(t.h1[0])}<br>${br(t.h1[1])}</h1><p>${t.lede}</p><div class="bt">${cta(c.ui.cta, '#enquiry')}${cta(t.see, '#prices', 'g')}</div></div>
<picture><source media="(max-width:999px)" srcset="${src('home-m', k)}" width="1200" height="1010"><img class="hi" src="${src('home', k)}"${set('home', k, 2400, 1600)} sizes="(max-width:1900px) 100vw, 1900px" width="2400" height="1250" alt="${t.pic}" fetchpriority="high"></picture><p class="dm mid">${t.note}</p></section>
<section class="w"><p class="say">${br(t.say)}</p></section>
<section class="sc" id="services"><div class="w"><h2 class="sr">${t.svc.h}</h2>${groups(t.svc, x)}
<div class="duo fade">${t.pics.map(([n, alt, p]) => `<figure>${img(n, k, alt, 1500, 1060)}<figcaption>${p}</figcaption></figure>`).join('')}</div></div></section>
${caseBand(k, w)}
<div class="bus">${img('bus1', k, w.alt[1], 1130, 800)}${img('bus2', k, w.alt[2], 1080, 620)}</div>
<div class="w"><dl class="cf">${w.facts.map(([a, b]) => `<div><dt>${a}</dt><dd class="b">${b}</dd></div>`).join('')}</dl></div>
<div class="wt"><section class="sc" id="prices"><div class="w">${sh(t.prices.h, t.prices.p)}<ul class="pr">${t.prices.items.map(([, key, h, eg, inc, a, to]) => `<li><div><h3>${h}</h3><p>${eg}</p>${more(a, href(k, to))}</div><ul class="ck">${inc.map((i) => `<li>${i}</li>`).join('')}</ul>${price(c, k, PRICES[key])}</li>`).join('')}</ul><div class="pn"><span>${t.prices.rest}</span>${more(t.prices.more, href(k, 'pricing'))}</div></div></section>
<section class="sc"><div class="w">${sh(t.steps.h, t.steps.p)}${steps(t.steps.items)}</div></section></div>
<section class="sc own"><div class="w"><div class="sh big"><h2>${br(t.own.h)}</h2></div>${cols(t.own.items, 4)}</div></section>
<section class="sc"><div class="w">${sh(t.blog.h, t.blog.p)}${rows(x, [2, 1, 13, 5, 17, 18], 5)}<p class="pn">${more(t.blog.a, href(k, 'blog'))}</p></div></section>
${faq(t.faqH, t.faq, t.faqMore, href(k, 'faq'))}
${enquiry(k, { T: F.form, names: c.svc })}`;
  return { title: t.title, description: t.description, form: true, body, ld: [faqLd(t.faq)] };
}
