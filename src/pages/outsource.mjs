// Taiwan: a project for a written quotation. The form: an estimate that keeps growing, one "charged separately" slip after
// the other, each further to the right. Below it the same job as we print it: every item on its own line.
import { TW_SERVICES, href, abs } from '../config.mjs';
import { br } from '../lib/html.mjs';
import { pen, tick } from '../lib/pen.mjs';
import { ask, faqLd, enquiry } from '../parts.mjs';
import { top, strip, facts, crumbs, serviceLd } from '../service.mjs';

export const route = 'outsource';
export const css = ['service', 'about', 'outsource'];

export const copy = {
  'zh-TW': {
    title: '軟體外包開發｜網站、APP 與客製化系統外包｜Byteraft',
    description: '網站、APP 與客製化系統外包開發：先提供列明功能、時程與費用的書面報價，依里程碑設計、開發、測試與上線，上線後可代管維護。台灣分公司簽約並開立統一發票，程式碼歸你所有。',
    name: '軟體外包開發', line: '網站、APP 與客製化系統，|先列明每一項，再開始做',
    slips: [['估價單', '訂單系統', '一式'], ['追加（一）', '手機版', '另計'], ['追加（二）', '匯出報表', '另計'], ['追加（三）', '會員登入', '另計']], more: '還有嗎?',
    says: '樣本：一張手寫估價單，訂單系統一式。下面接著貼了三張追加單，手機版、匯出報表、會員登入，每一張都寫著「另計」。紅筆寫著：還有嗎？',
    out: ['報價單先列明每一項', '要變更，先報價，你確認才做', '看報價單怎麼列'],
    lede: '需求已經明確的專案，我們先提供書面報價，再依里程碑設計、開發、測試和上線。上線後的代管和維護，也可以交給同一個團隊。',
    price: { h: '費用', how: '依功能和範圍，|書面報價', p: '每個專案的功能和規模不同，所以我們不設套餐價。首次諮詢後，你會收到列明每一項的書面報價。' },
    rows: [
      ['你會得到', '上線的系統、全部原始碼和文件，以及以你公司名義申請的網域、商店和雲端帳號。'],
      ['你要提供', '現有的表單、參考網站，或用自己的話描述流程。不需要正式的規格書。'],
      ['付款方式', '依合約約定的里程碑分期，每期的金額和時間點都寫清楚。由台灣分公司開立統一發票，可打你的統一編號。'],
    ],
    fit: { h: '適合以下|情況', items: ['已經知道要做什麼，需要一個團隊把它做出來', '公司沒有資訊人員，需要從設計到上線一次負責', '想把 Excel、紙本或 LINE 群組裡的工作流程改成系統', '原本的外包廠商不再維護，需要有人接手'], or: ['需求每個月都可能改變？', '看新創專用外包'] },
    list: {
      h: '不寫「一式」，|逐項列明', p: '這些是我們開發的項目。報價時，每一項的功能、時程和費用分開寫。可以只做其中一項，也可以先從網站開始，之後再加入系統或 APP。', cols: ['項次', '品名', '內容'],
      items: [
        ['網頁設計與形象網站', 'RWD 響應式公司官網、中英文版本、線上預約與洽詢表單，並完成基本 SEO 設定。'], ['APP 開發', 'iOS 與 Android APP，包含會員、預約、訂購或內部作業功能，連同管理後台和上架一起負責。'],
        ['客製化系統', '線上預約、進銷存與訂單管理、CRM 客戶管理、簽核與報表，依你的作業流程設計。'], ['AI 導入', 'LINE 官方帳號與網站 AI 客服、單據與文件自動化，或在現有系統加入 AI 功能。'],
        ['系統串接', '串接金流、會計軟體、電商平台、Google Sheets 或既有資料庫，避免重複輸入。'], ['代管與維護', '主機、網域、備份、安全性更新與監控，維護範圍寫進合約。']],
    },
    steps: {
      h: '五個步驟，|三次由你確認', cols: ['步驟', '我們做的事', '你會得到', '你確認後才繼續'],
      rows: [
        ['免費諮詢', '了解你的業務和想解決的問題，告訴你是否值得做、應該先做哪個部分。', '建議方向', ''],
        ['書面報價', '列出每項功能、時程、付款里程碑和費用，範圍清楚寫明。', '報價與專案計畫', '確認報價，才開始'],
        ['設計', '先做出畫面設計和操作流程，讓你和同事試用、提出意見。', '可試用的設計稿', '確認設計，才開發'],
        ['開發與測試', '依里程碑開發，每週進度會議展示成果，上線前一起測試驗收。', '測試版本', '驗收之後，才上線'],
        ['上線與維護', '正式上線、教同事使用，之後可以續約代管、備份和維護。', '使用說明與文件', '']],
    },
    alpha: { h: '我們做過的系統', p: '英國客運公司 IT9 的公車報站系統，從車上設備、司機和乘客的螢幕到雲端後台，都由我們設計和開發。', link: '看 Alpha AIR 案例', alt: '車廂內的顯示螢幕，印有 IT9 AlphaAIR 標誌，終點站是 Birmingham New Street' },
    faqH: '軟體外包，|客戶常會問', faqMore: '查看全部常見問題',
    faq: [
      ['一定要先準備規格書嗎？', '不需要很正式的文件。你可以用自己的話描述流程、提供現有的表單或參考網站，我們會整理成功能清單和畫面，讓你確認後再報價。'],
      ['開發途中想修改需求，|怎麼辦？', '小調整在設計階段就會處理。超出原本範圍的新需求，我們會先說明對時程和費用的影響，另提書面報價，你確認後才進行。'],
      ['預算有限，可以分階段做嗎？', '可以。費用取決於功能、畫面數量和需要串接的系統。預算有限時，我們會建議先做最重要的部分，之後再擴充。'],
      ['原本的系統是別家廠商做的，|可以接手嗎？', '可以。我們會先檢查現有的程式碼、主機和帳號權限，再評估修改還是重做比較合適。'],
    ],
    rel: '也可以看', relTo: [['startup', '新創專用外包'], ['work', '案例與示範'], ['about', '關於我們']],
  },
};

export function render(t, x) {
  const { k, c, F } = x; const f = F.form; const s = t.steps; const L = t.list;
  const body = `${top(x, { trail: [], name: t.name, line: t.line, size: [190, 58], cls: 'ottop' })}
<div class="grow" role="img" aria-label="${t.says}">${t.slips.map(([a, b, d], i) => `<div class="s${i}"><p class="ttl">${a}</p>${pen(b)}<span class="lst">${pen(d, { cls: i ? 'r' : '' })}</span></div>`).join('')}<p class="gq">${pen(t.more, { cls: 'r' })}</p></div>
<a class="res sys" href="#items"><b>${t.out[0]}</b><b>${t.out[1]}</b><small>${t.out[2]} ↓</small></a>
${strip(t.lede, c.ui.cta)}
${facts(x, { price: t.price, rows: t.rows })}
<section class="fits"><h2>${br(t.fit.h)}</h2><ul>${t.fit.items.map((q) => `<li class="on"><span class="box">${tick()}</span><b>${q}</b></li>`).join('')}</ul><p>${t.fit.or[0]}<a class="tx d" href="${href(k, 'startup')}">${t.fit.or[1]}</a></p></section>
<section class="itm" id="items"><div><h2>${br(L.h)}</h2><p>${L.p}</p></div><table><thead><tr>${L.cols.map((h) => `<th class="d" scope="col">${h}</th>`).join('')}</tr></thead><tbody>${L.items.map(([a, b], i) => `<tr><td class="nn">${i + 1}</td><th class="d" scope="row">${a}</th><td>${b}</td></tr>`).join('')}</tbody></table></section>
<section class="steps"><h2>${br(s.h)}</h2><table><colgroup><col class="c1"><col class="c2"><col><col class="c4"><col class="c5"></colgroup><thead><tr><th class="d" scope="col" colspan="2">${s.cols[0]}</th><th class="d" scope="col">${s.cols[1]}</th><th class="d" scope="col">${s.cols[2]}</th><th class="d" scope="col">${s.cols[3]}</th></tr></thead><tbody>${s.rows.map(([h, p, get, ok], i) => `<tr id="step-${i + 1}"><td class="nn" aria-hidden="true">${i + 1}</td><th class="d" scope="row">${h}</th><td class="do">${p}</td><td class="get d"><small class="on1" aria-hidden="true">${s.cols[2]}</small>${get}</td><td class="ok${ok ? ' on' : ''}">${ok ? `<div><span class="box">${tick()}</span><b class="d">${ok}</b></div>` : ''}</td></tr>`).join('')}</tbody></table></section>
<section class="ocase"><img src="/assets/work/brand-1080.webp" srcset="/assets/work/brand-780.webp 780w, /assets/work/brand-1080.webp 1080w" sizes="(max-width:860px) 100vw, 50vw" width="1080" height="586" alt="${t.alpha.alt}" loading="lazy"><div><h2>${t.alpha.h}</h2><p>${t.alpha.p}</p><a class="cta sys" href="${href(k, 'alpha')}">${t.alpha.link}<span aria-hidden="true">→</span></a></div></section>
${ask(t.faqH, t.faq, t.faqMore, href(k, 'faq'))}
<p class="twrel"><b>${t.rel}</b>${t.relTo.map(([r, n]) => `<a class="tx d" href="${href(k, r)}">${n}</a>`).join('')}</p>
${enquiry(k, { T: f, title: f.slip[0], titleEn: f.slip[1], names: c.svc, services: TW_SERVICES, on: ['outsource'] })}`;
  const url = abs(k, 'outsource'); const ld = serviceLd(x, { name: t.name, description: t.description, type: 'Software development outsourcing', url }); ld.areaServed = { '@type': 'Country', name: 'Taiwan' };
  return { title: t.title, description: t.description, paper: 'white', form: true, body, crumbs: crumbs(x, [], t.name), ld: [ld, faqLd(t.faq)] };
}
export const ready = ['zh-TW'];
