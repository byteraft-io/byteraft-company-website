// Speed work. The form: a time card of one search, every part as long as it took. The late one is ringed.
import { href, abs } from '../config.mjs';
import { br } from '../lib/html.mjs';
import { pen } from '../lib/pen.mjs';
import { ask, faqLd, enquiry } from '../parts.mjs';
import { facts, strip, reading, crumbs, serviceLd } from '../service.mjs';

export const route = 'speed';
export const css = ['service', 'speed'];

const PARTS = [0.1, 0.2, 5.1, 0.4], ALL = 5.8; // seconds; the third is the slow one
// Our own home page before and after this redesign: Lighthouse on its phone setting, three runs each, middle value,
// same computer, 23 December 2026. Measure again and change these when the home page changes.
const OWN = { old: { sec: 3.1, kb: 677, pics: 5, pkb: 445 }, now: { sec: 0.9, kb: 242, pics: 1, pkb: 25 }, limit: 2.5, scale: 3.4 };

export const copy = {
  'zh-Hant': {
    title: 'App 及網站效能優化 香港｜系統太慢、載入慢改善｜Byteraft',
    description: '網站、App 或內部系統太慢？先量度每個動作用了多少時間，找出慢在資料庫、相片、程式還是伺服器，再決定改甚麼。先為量度和報告報價，修正後用同一方法再量度。',
    name: 'App 及網站效能優化', h1: 'App 及網站|效能優化', line: '功能齊全，|只是太慢',
    lede: '資料少的時候系統很快，生意多了便愈來愈慢。|先找出慢在哪裏，不用全部重做。',
    card: { title: '計時卡', job: '搜尋一張訂單', total: (n) => `合計 ${n} 秒`, sec: '秒', parts: ['連線', '伺服器', '資料庫查詢', '顯示畫面'], late: '太久!', says: '計時卡樣本。搜尋一張訂單共用 5.8 秒：連線 0.1 秒，伺服器 0.2 秒，資料庫查詢 5.1 秒，顯示畫面 0.4 秒。' },
    out: ['慢在資料庫查詢', '5.1 秒，佔 88%'], small: '知道慢在哪裏，才決定改甚麼', link: '看量度報告樣本',
    facts: { price: { h: '價錢', how: '先為量度和報告報價', p: '看過結果，再決定是否修正。修正部分另外提供書面報價。' }, rows: [
      ['你會收到', '每個動作用了多久、慢在哪裏、怎樣改，以及修改的大小。修正之後用同一方法再量度一次。'],
      ['我們需要', '程式碼和伺服器的權限，以及平日最令同事不耐煩的兩三個動作。'],
      ['時間取決於', '系統的大小，以及問題出在程式、資料庫，還是其他公司的服務。']] },
    report: { h: '量過四個動作，|三個要改', p: '以下是一間貿易公司訂單系統的量度報告，數字均為虛構。不用改的項目，報告也會寫明。', cols: ['動作', '量到', '目標', '原因', '建議'], sec: '秒', rows: [
      ['搜尋訂單', '5.8', '1 秒內', '每次都讀取全部四萬張單', '加上索引，先顯示最近一個月', 1],
      ['手機開啟首頁', '4.1', '2.5 秒內', '三張相片共 6 MB', '壓縮相片，按螢幕大小載入', 1],
      ['AI 草擬回覆', '9.2', '3 秒內見到第一句', '每次附上整段對話', '縮短內容，一邊寫一邊顯示', 1],
      ['儲存訂單', '0.3', '1 秒內', '沒有問題', '不用修改', 0]] },
    own: { h: '我們的首頁，|也量過一次', p: '這個網站剛剛改版。舊首頁有五張相片，單是相片已經 445&nbsp;KB；新首頁只留一張，字型也只載入用得着的字。', rows: ['改版前', '改版後'], sec: '秒', get: (o) => `下載 ${o.kb} KB，相片 ${o.pics} 張`, limit: 'Google 建議 2.5 秒內', open: '自己打開首頁試一試', note: '主要內容出現的時間。以 Google Lighthouse 的手機模式在同一部電腦量度，各做三次取中間值，2026 年 12 月 23 日。', src: '標準見 web.dev' },
    look: { h: '還會檢查甚麼', rows: [['頁面', '相片、字型和程式檔案是否太大，有沒有載入用不到的內容'], ['伺服器', '哪些請求最慢，可否同時處理或暫存結果'], ['手機 App', '啟動時間、捲動是否流暢、用了多少記憶體'], ['同時使用', '在測試環境模擬預計人數，看哪裏先出問題'], ['帳單', '雲端和 AI 服務有沒有重複呼叫，白白付費']] },
    faqH: '動手之前，|客戶會問', faqMore: '全部常見問題',
    faq: [
      ['換一部更快的伺服器可以嗎？', '有時可以，而且可能是最便宜的方法。但如果問題在程式或資料庫，升級後很快又會變慢，月費也會增加。量度後才知道應該選哪一種。'],
      ['可以保證快多少嗎？', '量度之前不可以。完成量度後，我們會在報價內寫明目標和驗收方法。如果某部分受第三方服務限制，也會事先說明。'],
      ['系統不是用 AI 寫的，也可以嗎？', '可以。由其他公司或舊同事開發的網站、App 和內部系統都可以，只要能夠取得程式碼和伺服器權限。如果擔心的是保安，請看<a class="tx" href="{aicode}">程式碼審查</a>。'],
      ['優化期間系統要停用嗎？', '大部分工作會先在測試環境進行。如果更新時需要短暫停用，會與你約定時間，功能也會保持不變。'],
    ],
    read: '相關文章',
    form: { hint: '例如：訂單系統每次搜尋要等五六秒，月底多人一起用時更慢，想知道問題在哪裏。' },
  },
  en: {
    title: 'App and Website Performance Optimisation Hong Kong | Byteraft',
    description: 'For a slow website, app or internal system: we time each action, find whether the database, pictures, code or server is at fault, and quote measuring first.',
    name: 'App speed tuning', h1: 'App and website|speed tuning', line: 'It does everything,|just too slowly', size: [100, 45],
    lede: 'With little data the system is fast. As business grows it gets slower and slower.|Find where it is slow first. It need not all be rebuilt.',
    card: { title: 'Time card', job: 'Search for one order', total: (n) => `Total ${n} s`, sec: 's', parts: ['Connection', 'Server', 'Database query', 'Render'], late: 'too long', says: 'Sample time card. Searching for one order takes 5.8 seconds in all: connection 0.1 s, server 0.2 s, database query 5.1 s, rendering 0.4 s.' },
    out: ['Slow part: database query', '5.1 s, 88%'], small: 'Measure first, then decide what to change', link: 'See a sample measurement report',
    facts: { price: { h: 'Price', how: 'Measuring quoted first', p: 'The first quote covers the measuring and the report. You see the results, then decide whether to fix anything. The fixes get a separate written quote.' }, rows: [
      ['You get', 'How long each action takes, where the time goes, how to fix it, and how big each change is. After the fixes, everything is measured again the same way.'],
      ['We need', 'Access to the code and the servers, and the two or three actions that try your staff’s patience most.'],
      ['Time', 'Depends on the size of the system, and whether the problem lies in the code, the database or another company’s service.']] },
    report: { h: 'Four&nbsp;actions&nbsp;measured,|three&nbsp;need&nbsp;changing', p: 'This is a measurement report for a trading company’s order system. All the figures are made up. Items that need no change are written down too.', cols: ['Action', 'Measured', 'Target', 'Cause', 'Fix'], sec: 's', rows: [
      ['Search orders', '5.8', 'Under 1 s', 'Reads all 40,000 orders every time', 'Add an index, show the latest month first', 1],
      ['Home page on a phone', '4.1', 'Under 2.5 s', 'Three pictures, 6 MB in all', 'Compress the pictures, load by screen size', 1],
      ['AI drafts a reply', '9.2', 'First sentence within 3 s', 'Sends the whole conversation every time', 'Send less, and stream the reply as it is written', 1],
      ['Save an order', '0.3', 'Under 1 s', 'No problem', 'No change needed', 0]] },
    own: { h: 'Our own home page,|measured too', p: 'This website has just been redesigned. The old home page had five pictures, 445&nbsp;KB in pictures alone. The new one keeps a single picture, and its fonts carry only the characters the page uses.', rows: ['Before', 'After'], sec: 's', get: (o) => `${o.kb} KB, ${o.pics} picture${o.pics === 1 ? '' : 's'}`, limit: 'Google recommends under 2.5 s', open: 'Open the home page and try it', note: 'Time until the main content appears (Largest Contentful Paint). Measured with Google Lighthouse in its mobile mode on the same computer, three runs each, median taken, 23 December 2026. ', src: 'Thresholds at web.dev' },
    look: { h: 'What else we check', rows: [['Pages', 'Whether pictures, fonts and script files are too big, and whether anything loads that is never used'], ['Server', 'Which requests are slowest, and whether they can run in parallel or be cached'], ['Mobile app', 'Start-up time, smooth scrolling, memory use'], ['Concurrent users', 'The expected number simulated in a test environment, to see what breaks first'], ['The bill', 'Whether cloud and AI services are called twice and paid for with nothing to show']] },
    faqH: 'Before we start,|clients&nbsp;ask', faqMore: 'All questions',
    faq: [
      ['Can we just move to a faster&nbsp;server?', 'Sometimes, and it may be the cheapest way. But if the problem is in the code or the database, the system soon slows down again after the upgrade, and the monthly fee goes up. Measuring shows which to choose.'],
      ['Can you guarantee how much faster it will&nbsp;be?', 'Not before measuring. Once the measuring is done, the quote states the target and how it will be accepted. If some part is limited by a third-party service, we say so beforehand.'],
      ['Our system was not written with AI. Can&nbsp;you&nbsp;still&nbsp;help?', 'Yes. Websites, apps and internal systems built by another company or by former staff are all fine, as long as the code and server access can be obtained. If security is the worry, see <a class="tx" href="{aicode}">AI code review</a>.'],
      ['Does the system have to stop during the&nbsp;work?', 'Most of the work is done in a test environment first. If an update needs a short stop, the time is agreed with you, and the functions stay the same.'],
    ],
    read: 'Related articles',
    form: { hint: 'For example: every search in our order system takes five or six seconds, and it is slower at month-end when many people use it. We want to know where the problem is.' },
  },
  // Simplified: the generated copy cannot carry functions, so the two that build a line from numbers are given here
  'zh-Hans': { card: { total: (n) => `合计 ${n} 秒` }, own: { get: (o) => `下载 ${o.kb} KB，照片 ${o.pics} 张` } },
};

const pct = (n, all) => (n / all * 100).toFixed(2) + '%';
// English: each part of a heading keeps its own line
const ln = (s) => s.split('|').map((y) => `<span class="hl">${y}</span>`).join(' ');
export function render(t, x) {
  const { k, c, F } = x; const f = F.form; const d = t.card; const r = t.report; const o = t.own; const faqs = t.faq.map(([q, v]) => [q, v.replace('{aicode}', href(k, 'aicode'))]);
  let from = 0;
  const lanes = PARTS.map((s, i) => { const at = from; from += s; return `<p class="ln l${i}" style="--f:${pct(at, ALL)};--t:${pct(s, ALL - at)}"><i class="bar1"></i><span><b>${d.parts[i]}</b> <em>${s.toFixed(1)}<small> ${d.sec}</small></em></span></p>`; }).join('');
  const body = `<section class="top ctop"><nav class="crumb" aria-label="${c.ui.crumbs}"><ol><li><a href="${href(k, 'home')}">${c.ui.home}</a></li><li aria-current="page">${t.name}</li></ol><b class="smp">${c.ui.sample}</b></nav>
<div class="card1" role="img" aria-label="${d.says}"><p class="ct"><span class="ttl">${d.title}</span><b>${d.job}</b><b>${d.total(ALL)}</b></p><p class="ax">${[0, 1, 2, 3, 4, 5].map((n) => `<i style="--n:${(n / ALL).toFixed(4)}">${n}</i>`).join('')}</p>${lanes}<svg class="rg" viewBox="0 0 120 80" preserveAspectRatio="none" aria-hidden="true"><path class="rl" d="M88 8C60 -3 14 6 7 36C1 62 32 77 68 74C102 71 117 52 111 30C105 9 74 1 42 8"/></svg>${pen(d.late, { cls: 'r' })}</div>
<h1 style="--d:${(t.size || [126])[0]};--p:${(t.size || [0, 63])[1]}"><span>${k === 'en' ? ln(t.h1) : br(t.h1)}</span>${k === 'en' ? ' ' : ''}<small>${k === 'en' ? ln(t.line) : br(t.line)}</small></h1></section>
<a class="res sys" href="#report"><b>${t.out[0]}</b><b>${t.out[1]}</b><small>${t.small}</small><span class="sr">${t.link}</span></a>
${strip(br(t.lede), c.ui.cta)}
${facts(x, t.facts)}
<section class="mrep" id="report"><div class="mr1"><h2>${br(r.h)}</h2><div><b class="smp">${c.ui.sample}</b><p>${r.p}</p></div></div>
<table><thead><tr>${r.cols.map((y) => `<th scope="col" class="d">${y}</th>`).join('')}</tr></thead><tbody>${r.rows.map(([a, s, g, w, y, bad]) => `<tr${bad ? ' class="slow1"' : ''}><th scope="row" class="d">${a}</th><td class="got"><b>${s}</b> ${r.sec}</td><td data-h="${r.cols[2]}">${g}</td><td data-h="${r.cols[3]}">${w}</td><td data-h="${r.cols[4]}">${y}</td></tr>`).join('')}</tbody></table></section>
<section class="ownr" id="own"><div class="ow1"><h2>${br(o.h)}</h2><p>${o.p}</p></div>
<div class="race" style="--lm:${(OWN.limit / OWN.scale).toFixed(4)}"><p class="lim"><span>${o.limit}</span></p>
<p class="rc was"><span class="d">${o.rows[0]}</span><i style="--tm:${(OWN.old.sec / OWN.scale).toFixed(4)}"></i><b>${OWN.old.sec}<small> ${o.sec}</small></b><em>${o.get(OWN.old)}</em></p>
<a class="rc is" href="${href(k, 'home')}"><span class="d">${o.rows[1]}</span><i style="--tm:${(OWN.now.sec / OWN.scale).toFixed(4)}"></i><b>${OWN.now.sec}<small> ${o.sec}</small></b><em>${o.get(OWN.now)}</em><u class="d">${o.open}</u></a></div>
<p class="nt">${o.note}<a class="tx" href="https://web.dev/articles/vitals" rel="noopener">${o.src}</a></p></section>
<section class="more1"><h2>${br(t.look.h)}</h2><dl>${t.look.rows.map(([a, b]) => `<div><dt class="d">${a}</dt><dd>${b}</dd></div>`).join('')}</dl></section>
${ask(t.faqH, faqs, t.faqMore, href(k, 'faq'))}
${reading(x, t.read, [28, 23, 16])}
${enquiry(k, { T: f, title: f.slip[0], titleEn: f.slip[1], names: c.svc, text: t.form, on: ['unsure'] })}`;
  return { title: t.title, description: t.description, paper: 'yellow', form: true, body, crumbs: crumbs(x, [], t.name), ld: [serviceLd(x, { name: t.name, description: t.description, type: 'App and website performance optimisation', url: abs(k, 'speed') }), faqLd(faqs)] };
}
export const ready = ['zh-Hant', 'en', 'zh-Hans'];
