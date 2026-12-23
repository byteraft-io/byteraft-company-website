// App and website speed: a sample report of four measured actions.
import { href, abs } from '../config.mjs';
import { br } from '../lib/html.mjs';
import { faq, faqLd, enquiry, cta, sh, list, table } from '../parts.mjs';
import { top, facts, reading, crumbs, serviceLd, under } from '../service.mjs';

export const route = 'speed';
export const css = ['speed'];

export const copy = {
  'zh-Hant': {
    title: 'App 及網站效能優化 香港｜系統太慢、載入慢改善｜Byteraft',
    description: '網站、App 或內部系統太慢？先量度每個動作用了多少時間，找出慢在資料庫、相片、程式還是伺服器，再決定改甚麼。先為量度和報告報價，修正後用同一方法再量度。',
    name: 'App 及網站效能優化', h1: 'App 及網站|效能優化', line: '功能齊全，|只是太慢',
    lede: '資料少的時候系統很快，生意多了便愈來愈慢。先找出慢在哪裏，不用全部重做。', 
    open: '看量度報告', alt: '手提電腦上的量度報告：四個動作改善之前和之後各用了多少秒',
    facts: { price: { h: '價錢', how: '先為量度|和報告報價', p: '看過結果，再決定是否修正。修正部分另外提供書面報價。' }, rows: [
      ['你會收到', '每個動作用了多久、慢在哪裏、怎樣改，以及修改的大小。修正之後用同一方法再量度一次。'],
      ['我們需要', '程式碼和伺服器的權限，以及平日最令同事不耐煩的兩三個動作。'],
      ['時間取決於', '系統的大小，以及問題出在程式、資料庫，還是其他公司的服務。']] },
    report: { h: '量過四個動作，|三個要改', p: '以下是一間貿易公司訂單系統的量度報告，數字均為虛構。不用改的項目，報告也會寫明。', name: '訂單系統量度報告', cols: ['動作', '量到', '目標', '原因', '建議'], sec: '秒', rows: [
      ['搜尋訂單', '5.8', '1 秒內', '每次都讀取全部四萬張單', '加上索引，先顯示最近一個月', 1],
      ['手機開啟首頁', '4.1', '2.5 秒內', '三張相片共 6 MB', '壓縮相片，按螢幕大小載入', 1],
      ['AI 草擬回覆', '9.2', '3 秒內見到第一句', '每次附上整段對話', '縮短內容，一邊寫一邊顯示', 1],
      ['儲存訂單', '0.3', '1 秒內', '沒有問題', '不用修改', 0]] },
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
    name: 'App speed tuning', h1: 'App and website|speed tuning', line: 'It does everything,|just too slowly',
    lede: 'With little data the system is fast. As business grows it gets slower and slower. Find where it is slow first. It need not all be rebuilt.', 
    open: 'See a sample report', alt: 'A speed report on a laptop: how many seconds four actions took before and after',
    facts: { price: { h: 'Price', how: 'Measuring quoted first', p: 'The first quote covers the measuring and the report. You see the results, then decide whether to fix anything. The fixes get a separate written quote.' }, rows: [
      ['You get', 'How long each action takes, where the time goes, how to fix it, and how big each change is. After the fixes, everything is measured again the same way.'],
      ['We need', 'Access to the code and the servers, and the two or three actions that try your staff’s patience most.'],
      ['Time', 'Depends on the size of the system, and whether the problem lies in the code, the database or another company’s service.']] },
    report: { h: 'Four steps timed,|three to fix', p: 'This is a measurement report for a trading company’s order system. All the figures are made up. Items that need no change are written down too.', name: 'Order system, measured', cols: ['Action', 'Measured', 'Target', 'Cause', 'Fix'], sec: 's', rows: [
      ['Search orders', '5.8', 'Under 1 s', 'Reads all 40,000 orders every time', 'Add an index, show the latest month first', 1],
      ['Home page on a phone', '4.1', 'Under 2.5 s', 'Three pictures, 6 MB in all', 'Compress the pictures, load by screen size', 1],
      ['AI drafts a reply', '9.2', 'First sentence within 3 s', 'Sends the whole conversation every time', 'Send less, and stream the reply as it is written', 1],
      ['Save an order', '0.3', 'Under 1 s', 'No problem', 'No change needed', 0]] },
    look: { h: 'What else we check', rows: [['Pages', 'Whether pictures, fonts and script files are too big, and whether anything loads that is never used'], ['Server', 'Which requests are slowest, and whether they can run in parallel or be cached'], ['Mobile app', 'Start-up time, smooth scrolling, memory use'], ['Concurrent users', 'The expected number simulated in a test environment, to see what breaks first'], ['The bill', 'Whether cloud and AI services are called twice and paid for with nothing to show']] },
    faqH: 'Before we start,|clients ask', faqMore: 'All questions',
    faq: [
      ['Can we just move to a faster&nbsp;server?', 'Sometimes, and it may be the cheapest way. But if the problem is in the code or the database, the system soon slows down again after the upgrade, and the monthly fee goes up. Measuring shows which to choose.'],
      ['Can you guarantee how much faster it will&nbsp;be?', 'Not before measuring. Once the measuring is done, the quote states the target and how it will be accepted. If some part is limited by a third-party service, we say so beforehand.'],
      ['Our system was not written with AI. Can&nbsp;you&nbsp;still&nbsp;help?', 'Yes. Websites, apps and internal systems built by another company or by former staff are all fine, as long as the code and server access can be obtained. If security is the worry, see <a class="tx" href="{aicode}">AI code review</a>.'],
      ['Does the system have to stop during the&nbsp;work?', 'Most of the work is done in a test environment first. If an update needs a short stop, the time is agreed with you, and the functions stay the same.'],
    ],
    read: 'Related articles',
    form: { hint: 'For example: every search in our order system takes five or six seconds, and it is slower at month-end when many people use it. We want to know where the problem is.' },
  },
};

export function render(t, x) {
  const { k, c, F } = x; const r = t.report; const max = Math.max(...r.rows.map((y) => +y[1])); const faqs = t.faq.map(([q, a]) => [q, a.replace('{aicode}', href(k, 'aicode'))]);
  const body = `${top(x, { trail: under(c), name: t.h1, line: t.line, lede: t.lede, acts: cta(c.ui.cta, '#enquiry') + cta(t.open, '#report', 'g'), pic: 'speed', alt: t.alt })}
<div class="wt">${facts(x, t.facts)}</div>
<section class="sc" id="report"><div class="w">${sh(r.h, r.p)}<div class="pan"><div class="sm"><h3>${r.name}</h3><span class="tag">${c.ui.sample}</span></div><div class="in">${table(r.cols, r.rows.map(([a, sec, goal, why, fix, bad]) => [a, `<span class="nu${bad ? '' : ' fine'}" style="--v:${(sec / max * 100).toFixed(0)}%"><b>${sec}</b> ${r.sec}</span>`, goal, why, fix]), { cls: 'spd' })}</div></div></div></section>
<div class="wt"><section class="sc"><div class="w sp"><div><h2>${br(t.look.h)}</h2></div>${list(t.look.rows)}</div></section></div>
${faq(t.faqH, faqs, t.faqMore, href(k, 'faq'))}
${reading(x, t.read, [28, 32, 16])}
${enquiry(k, { T: F.form, names: c.svc, text: t.form, on: 'speed' })}`;
  return { title: t.title, description: t.description, form: true, body, crumbs: crumbs(x, under(c), t.name), ld: [serviceLd(x, { name: t.name, description: t.description, type: 'Website and app performance optimisation', url: abs(k, 'speed') }), faqLd(faqs)] };
}
export const ready = ['zh-Hant', 'en', 'zh-Hans'];
