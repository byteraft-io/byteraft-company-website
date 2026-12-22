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
    look: { h: '還會檢查甚麼', rows: [['頁面', '相片、字型和程式檔案是否太大，有沒有載入用不到的內容'], ['伺服器', '哪些請求最慢，可否同時處理或暫存結果'], ['手機 App', '啟動時間、捲動是否流暢、用了多少記憶體'], ['多人同時使用', '在測試環境模擬預計人數，看哪裏先出問題'], ['帳單', '雲端和 AI 服務有沒有重複呼叫，白白付費']] },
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
};

const pct = (n, all) => (n / all * 100).toFixed(2) + '%';
export function render(t, x) {
  const { k, c, F } = x; const f = F.form; const d = t.card; const r = t.report; const o = t.own; const faqs = t.faq.map(([q, v]) => [q, v.replace('{aicode}', href(k, 'aicode'))]);
  let from = 0;
  const lanes = PARTS.map((s, i) => { const at = from; from += s; return `<p class="ln l${i}" style="--f:${pct(at, ALL)};--t:${pct(s, ALL - at)}"><i class="bar1"></i><span><b>${d.parts[i]}</b> <em>${s.toFixed(1)}<small> ${d.sec}</small></em></span></p>`; }).join('');
  const body = `<section class="top ctop"><nav class="crumb" aria-label="${c.ui.crumbs}"><ol><li><a href="${href(k, 'home')}">${c.ui.home}</a></li><li aria-current="page">${t.name}</li></ol><b class="smp">${c.ui.sample}</b></nav>
<div class="card1" role="img" aria-label="${d.says}"><p class="ct"><span class="ttl">${d.title}</span><b>${d.job}</b><b>${d.total(ALL)}</b></p><p class="ax">${[0, 1, 2, 3, 4, 5].map((n) => `<i style="--n:${(n / ALL).toFixed(4)}">${n}</i>`).join('')}</p>${lanes}<svg class="rg" viewBox="0 0 120 80" preserveAspectRatio="none" aria-hidden="true"><path class="rl" d="M88 8C60 -3 14 6 7 36C1 62 32 77 68 74C102 71 117 52 111 30C105 9 74 1 42 8"/></svg>${pen(d.late, { cls: 'r' })}</div>
<h1 style="--d:126;--p:63"><span>${br(t.h1)}</span><small>${br(t.line)}</small></h1></section>
<a class="res sys" href="#report"><b>${t.out[0]}</b><b>${t.out[1]}</b><small>${t.small}</small><span class="sr">${t.link}</span></a>
${strip(br(t.lede), c.ui.cta)}
${facts(x, t.facts)}
<section class="mrep" id="report"><div class="mr1"><h2>${br(r.h)}</h2><div><b class="smp">${c.ui.sample}</b><p>${r.p}</p></div></div>
<table><thead><tr>${r.cols.map((y) => `<th scope="col" class="d">${y}</th>`).join('')}</tr></thead><tbody>${r.rows.map(([a, s, g, w, y, bad]) => `<tr${bad ? ' class="slow1"' : ''}><th scope="row" class="d">${a}</th><td class="got"><b>${s}</b> ${r.sec}</td><td data-h="${r.cols[2]}">${g}</td><td data-h="${r.cols[3]}">${w}</td><td data-h="${r.cols[4]}">${y}</td></tr>`).join('')}</tbody></table></section>
<section class="ownr" id="own"><div class="ow1"><h2>${br(o.h)}</h2><p>${o.p}</p></div>
<div class="race" style="--lm:${(OWN.limit / OWN.scale).toFixed(4)}"><p class="lim"><span>${o.limit}</span></p>
<p class="rc was"><span class="d">${o.rows[0]}</span><i style="--tm:${(OWN.old.sec / OWN.scale).toFixed(4)}"></i><b>${OWN.old.sec}<small> ${o.sec}</small></b><em>${o.get(OWN.old)}</em></p>
<a class="rc is" href="${href(k, 'home')}"><span class="d">${o.rows[1]}</span><i style="--tm:${(OWN.now.sec / OWN.scale).toFixed(4)}"></i><b>${OWN.now.sec}<small> ${o.sec}</small></b><em>${o.get(OWN.now)}</em><u>${o.open}</u></a></div>
<p class="nt">${o.note}<a class="tx" href="https://web.dev/articles/vitals" rel="noopener">${o.src}</a></p></section>
<section class="more1"><h2>${br(t.look.h)}</h2><dl>${t.look.rows.map(([a, b]) => `<div><dt class="d">${a}</dt><dd>${b}</dd></div>`).join('')}</dl></section>
${ask(t.faqH, faqs, t.faqMore, href(k, 'faq'))}
${reading(x, t.read, [28, 23, 16])}
${enquiry(k, { T: f, title: f.slip[0], titleEn: f.slip[1], names: c.svc, text: t.form, on: ['unsure'] })}`;
  return { title: t.title, description: t.description, paper: 'yellow', form: true, body, crumbs: crumbs(x, [], t.name), ld: [serviceLd(x, { name: t.name, description: t.description, type: 'App and website performance optimisation', url: abs(k, 'speed') }), faqLd(faqs)] };
}
export const ready = ['zh-Hant'];
