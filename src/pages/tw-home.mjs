// Taiwan, home. The form: the estimate pad every shop there knows, with the line everybody distrusts, "one lot" (一式).
// The two services answer it as two printed lines, each in the pad's own columns: what is listed and how it is charged.
import { TW_SERVICES, LEGAL, href } from '../config.mjs';
import { br, lines } from '../lib/html.mjs';
import { pen, tick } from '../lib/pen.mjs';
import { cta, ask, faqLd, enquiry } from '../parts.mjs';
import { strip } from '../service.mjs';

export const route = 'home';
export const css = ['service', 'home', 'tw'];
export const copy = {
  'zh-TW': {
    title: '軟體外包開發｜網站、APP、客製化系統｜新創月費制外包｜Byteraft',
    description: 'Byteraft 提供軟體外包開發與新創專用外包：網站、APP、客製化系統與 AI 導入。需求明確的專案依報價與里程碑交付；新創採月費制，不用先寫規格書、不用大筆訂金。台灣分公司簽約，開立統一發票。',
    h1: ['軟體外包開發，', '也有新創專用的|月費方案'],
    lede: 'Byteraft 為台灣企業和新創開發網站、APP 與客製化系統。需求明確的專案，依書面報價和里程碑交付；產品方向還在變的新創，改用月費制。',
    pad: {
      title: '估價單', titleEn: 'ESTIMATE', to: '示範商行', sir: '台照', date: [['115', '年'], ['12', '月'], ['8', '日']],
      cols: ['品名', '數量', '單價', '金額'], what: '訂單系統', lot: '一式', ask: '包含什麼?',
      says: '樣本估價單，開給虛構的示範商行。只有一行手寫：訂單系統，數量「一式」，單價和金額都是空白。紅筆圈住「一式」，旁邊寫著：包含什麼？',
    },
    ways: [
      { id: 'outsource', when: '已經清楚要做什麼', list: ['每項功能分開列', '時程和費用也寫進報價單'], pay: ['依里程碑分期付款', '每期的金額和時間點寫在合約裡'] },
      { id: 'startup', when: '產品方向還在變', list: ['每月重新排定', '不用先寫規格書'], pay: ['每月固定費用', '1 個月前通知，就能終止'] },
    ],
    help: '不確定哪一種適合？|諮詢時我們會直接建議。',
    two: {
      h: '兩種合作方式', p: '差別在於開始的時候，你是否已經清楚要做什麼。', eg: '例子',
      out: { k: '需求已經明確', p: '你知道要做什麼，需要一個團隊把它做好。我們先提供書面報價，列明功能、時程和費用，再依里程碑設計、開發、測試和上線。', stages: [['第一期', '簽約'], ['第二期', '設計確認'], ['第三期', '測試版'], ['尾款', '驗收上線']], terms: [['報價', '依功能列出書面報價'], ['付款', '依合約里程碑分期'], ['範圍變更', '另提報價，你確認後才進行'], ['上線後', '可續約代管與維護']], more: '了解軟體外包開發' },
      sub: { k: '需求還在變', p: '產品方向每個月都可能調整，很難一開始就寫出完整規格。你只需要帶著目標來，我們每週交付可試用的版本，每月和你一起決定下一步。', months: ['1 月', '2 月', '3 月', '4 月'], week: '每週一版', stop: '1 個月前通知，到此為止', terms: [['費用', '按月訂閱，沒有大筆訂金'], ['規格', '不需要先寫好規格書'], ['溝通', '每週進度會議，1 個工作天內回覆'], ['終止', '1 個月前通知即可']], more: '了解新創專用外包' },
    },
    build: {
      h: '我們開發|的項目', p: '兩種合作方式都由同一個團隊負責，從畫面、後端到雲端主機。', items: [
        ['網頁設計與形象網站', 'RWD 響應式公司官網、中英文版本、線上預約與洽詢表單，以及基本 SEO 設定。'], ['APP 開發', 'iOS 與 Android APP，連同管理後台、伺服器和上架一起負責。'],
        ['客製化系統', '預約系統、進銷存與訂單管理、CRM、簽核與報表，取代 Excel 和人工紀錄。'], ['AI 導入', 'LINE 官方帳號與網站 AI 客服、文件自動化，或在現有系統加入 AI 功能。'],
        ['系統串接', '串接金流、會計軟體、電商平台或既有資料庫，避免重複輸入。'], ['代管與維護', '主機、備份、安全性更新和監控，上線後由同一個團隊負責。']],
    },
    alpha: { h: '英國公車的報站系統，|為 IT9 開發', p: 'Alpha AIR 讓公車按 GPS 自動報出下一站，沒有網路訊號也照常運作。車上設備的軟體、司機操作螢幕、乘客顯示螢幕和雲端後台，都由我們開發。', cta: '看 Alpha AIR', alt: '遊覽車車廂內的顯示螢幕，列出下一站 Coventry 和之後的兩個車站' },
    sign: {
      h: '在台灣簽約，|開立統一發票', p: 'Byteraft Limited 是香港註冊的軟體公司，並在台灣設立分公司。台灣客戶直接與台灣分公司簽約、付款，取得統一發票，帳務處理和一般台灣廠商一樣。', more: '公司資訊與法律聲明',
      rows: [['簽約與收款', LEGAL.twBranchName || '台灣分公司'], ...(LEGAL.twTaxId ? [['統一編號', LEGAL.twTaxId]] : []), ['發票', '統一發票，可打統一編號'], ['溝通', '每週視訊會議，平常用 Slack、LINE 或 Email'], ['回覆時間', '1 個工作天內'], ['時差', '香港與台灣沒有時差']],
    },
    own: {
      title: '交接清單', titleEn: 'HANDOVER LIST', h: '完成之後，|一切歸你所有', p: '以下四項都會交給你。日後想換廠商或自己接手，也可以順利交接。',
      items: [['程式碼', '專案完成或合作結束時，交付全部原始碼。'], ['資料', '客戶和業務資料屬於你，可以隨時匯出。'], ['帳號', '網域、App Store、Google Play 和雲端帳號，都以你公司名義申請。'], ['文件', '使用說明和系統文件，方便日後維護。']],
    },
    faqH: '開始之前，|客戶常會問', faqMore: '查看全部常見問題',
    faq: [
      ['軟體外包和新創專用外包，|我該選哪一個？', '如果你已經清楚要做什麼，例如把現有流程做成系統，選軟體外包開發，依報價和里程碑進行。如果產品還在驗證、需求每個月都可能改變，選新創專用外包，按月付費、邊做邊調整。'],
      ['可以開立統一發票嗎？', '可以。我們在台灣設有分公司，由台灣分公司簽約、收款，並開立統一發票，可打你的統一編號。'],
      ['費用怎麼計算？', '軟體外包依功能和範圍提供書面報價，列明每一項的時程和費用；新創專用外包依每月投入的開發量訂定月費。兩者都在免費諮詢後以書面提供。'],
      ['我們完全不懂技術，|可以合作嗎？', '可以。我們會用日常用語說明，你只需要告訴我們想解決什麼問題、使用者是誰。'],
    ],
  },
};

const RING = '<svg class="rg" viewBox="0 0 400 220" preserveAspectRatio="none" aria-hidden="true"><path class="rl" d="M292 20C196 -6 52 8 20 92C-6 172 92 214 220 206C344 198 398 142 376 78C354 22 238 -2 132 18"/></svg>';
const terms = (rows) => `<dl>${rows.map(([a, b]) => `<div><dt class="d">${a}</dt><dd>${b}</dd></div>`).join('')}</dl>`;

export function render(t, { k, c, F }) {
  const p = t.pad; const f = F.form; const { out, sub } = t.two;
  const line = (w) => `<a class="eln sys" href="${href(k, w.id)}"><span><small>${w.when}</small><b>${c.svc[w.id][0]}</b></span><span><b>${w.list[0]}</b><small>${w.list[1]}</small></span><span><b>${w.pay[0]}</b><small>${w.pay[1]}</small></span><i aria-hidden="true">→</i></a>`;
  const body = `<section class="est"><div class="pad" role="img" aria-label="${p.says}"><div class="ph0"><p class="ttl">${p.title}<em>${p.titleEn}</em></p><p class="pto">${pen(p.to)}<b>${p.sir}</b></p><p class="pdt">${p.date.map(([n, u]) => `${pen(n)}<b>${u}</b>`).join('')}</p><b class="smp">${c.ui.sample}</b></div>
<div class="pc">${p.cols.map((x) => `<span class="lab">${x}</span>`).join('')}</div>
<div class="pl">${pen(p.what)}<span class="lot">${pen(p.lot)}${RING}</span>${pen(p.ask, { cls: 'r' })}</div></div>
<div class="eh1"><h1>${t.h1.map((x) => `<span>${br(x)}</span>`).join(' ')}</h1><p>${t.lede}</p></div>
${t.ways.map(line).join('\n')}
${strip(br(t.help), c.ui.cta)}</section>

<section class="two"><div class="th2"><h2>${t.two.h}</h2><p>${t.two.p}</p></div>
<div class="way1"><h3>${c.svc.outsource[0]}</h3><p class="k1 d">${out.k}<small class="d">${t.two.eg}</small></p><ol class="stg" aria-label="${t.two.eg}">${out.stages.map(([a, b]) => `<li class="on"><b class="d">${a}</b><span class="d">${b}</span><span class="box">${tick()}</span></li>`).join('')}</ol><p>${out.p}</p>${terms(out.terms)}<a class="tx d" href="${href(k, 'outsource')}">${out.more}</a></div>
<div class="way1"><h3>${c.svc.startup[0]}</h3><p class="k1 d">${sub.k}<small class="d">${t.two.eg}</small></p><ol class="mth" aria-label="${t.two.eg}">${sub.months.map((m, i) => `<li><b class="d">${m}</b><span class="wk4" aria-hidden="true">${`<i class="on"><span class="box">${tick()}</span></i>`.repeat(4)}</span><small>${sub.week}</small></li>`).join('')}<li class="end"><b class="d">${sub.stop}</b></li></ol><p>${sub.p}</p>${terms(sub.terms)}<a class="tx d" href="${href(k, 'startup')}">${sub.more}</a></div></section>

<section class="bld"><div><h2>${br(t.build.h)}</h2><p>${t.build.p}</p></div><dl>${t.build.items.map(([a, b]) => `<div><dt class="d">${a}</dt><dd>${b}</dd></div>`).join('')}</dl></section>

<section class="alpha sec"><picture><source media="(max-width:860px)" srcset="/assets/work/coach-780.webp"><img src="/assets/work/coach-1600.webp" width="1600" height="760" alt="${t.alpha.alt}" loading="lazy"></picture>
<div class="cap"><h2>${br(t.alpha.h)}</h2><p>${t.alpha.p}</p>${cta(t.alpha.cta, href(k, 'alpha'))}</div></section>

<section class="sgn"><h2>${br(t.sign.h)}</h2><p>${t.sign.p} <a class="tx" href="${href(k, 'legal')}">${t.sign.more}</a></p><dl>${t.sign.rows.map(([a, b]) => `<div><dt class="d">${a}</dt><dd class="d">${b}</dd></div>`).join('')}</dl></section>

<section class="own"><div class="ohead"><p class="ttl">${t.own.title}<em>${t.own.titleEn}</em></p><h2>${br(t.own.h)}</h2><p>${t.own.p}</p></div>
<ol>${t.own.items.map(([h, q]) => `<li class="on"><span class="box">${tick()}</span><h3>${h}</h3><p>${q}</p></li>`).join('')}</ol></section>

${ask(t.faqH, t.faq, t.faqMore, href(k, 'faq'))}

${enquiry(k, { T: f, title: f.slip[0], titleEn: f.slip[1], names: c.svc, services: TW_SERVICES })}`;
  return { title: t.title, description: t.description, paper: 'yellow', form: true, body, ld: [faqLd(t.faq)] };
}
export const ready = ['zh-TW'];
