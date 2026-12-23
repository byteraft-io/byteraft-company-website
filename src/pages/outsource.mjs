// Taiwan: a project with a written quotation, item by item.
import { TW_SERVICES, href, abs } from '../config.mjs';
import { br } from '../lib/html.mjs';
import { cta, more, sh, table, faq, faqLd, enquiry } from '../parts.mjs';
import { top, facts, crumbs, serviceLd } from '../service.mjs';
import { caseBand, steps } from './home.mjs';

export const route = 'outsource';
export const css = ['twsvc'];

export const copy = {
  'zh-TW': {
    title: '軟體外包開發｜網站、APP 與客製化系統外包｜Byteraft',
    description: '網站、APP 與客製化系統外包開發：先提供列明功能、時程與費用的書面報價，依里程碑設計、開發、測試與上線，上線後可代管維護。台灣分公司簽約並開立統一發票，程式碼歸你所有。',
    name: '軟體外包開發', line: '網站、APP 與客製化系統，|先列明每一項，再開始做', more: '還有嗎?',
    see: '看報價怎麼列', alt: '筆記型電腦上的報價單，每項功能分開列出時程和確認狀態',
    lede: '需求已經明確的專案，我們先提供書面報價，再依里程碑設計、開發、測試和上線。上線後的代管和維護，也可以交給同一個團隊。',
    price: { h: '費用', how: '依功能和範圍，|書面報價', p: '每個專案的功能和規模不同，所以我們不設套餐價。首次諮詢後，你會收到列明每一項的書面報價。' },
    rows: [
      ['你會得到', '上線的系統、全部原始碼和文件，以及以你公司名義申請的網域、商店和雲端帳號。'],
      ['你要提供', '現有的表單、參考網站，或用自己的話描述流程。不需要正式的規格書。'],
      ['付款方式', '依合約約定的里程碑分期，每期的金額和時間點都寫清楚。由台灣分公司開立統一發票，可打你的統一編號。'],
    ],
    fit: { h: '適合以下|情況', items: ['已經知道要做什麼，需要一個團隊把它做出來', '公司沒有資訊人員，需要從設計到上線一次負責', '想把 Excel、紙本或 LINE 群組裡的工作流程改成系統', '原本的外包廠商不再維護，需要有人接手'], or: ['需求每個月都可能改變？', '看新創專用外包'] },
    list: {
      h: '不寫「一式」，|逐項列明', p: '這些是我們開發的項目。報價時，每一項的功能、時程和費用分開寫。可以只做其中一項，也可以先從網站開始，之後再加入系統或 APP。', cols: ['項目', '內容'],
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
    alpha: { k: '案例：Alpha AIR', h: '英國公車的|報站系統', p: ['英國客運公司 IT9 的公車報站系統，從車上設備、司機和乘客的螢幕到雲端後台，都由我們設計和開發。'], a: '看 Alpha AIR 案例', alt: ['Alpha AIR 的司機操作螢幕，列出路線上全部站點'] },
    faqH: '軟體外包，|客戶常會問', faqMore: '查看全部常見問題',
    faq: [
      ['一定要先準備規格書嗎？', '不需要很正式的文件。你可以用自己的話描述流程、提供現有的表單或參考網站，我們會整理成功能清單和畫面，讓你確認後再報價。'],
      ['開發途中想修改需求，|怎麼辦？', '小調整在設計階段就會處理。超出原本範圍的新需求，我們會先說明對時程和費用的影響，另提書面報價，你確認後才進行。'],
      ['預算有限，可以分階段做嗎？', '可以。費用取決於功能、畫面數量和需要串接的系統。預算有限時，我們會建議先做最重要的部分，之後再擴充。'],
      ['原本的系統是別家廠商做的，|可以接手嗎？', '可以。我們會先檢查現有的程式碼、主機和帳號權限，再評估修改還是重做比較合適。'],
    ],
  },
};

export function render(t, x) {
  const { k, c, F } = x; const L = t.list;
  const body = `${top(x, { name: t.name, line: t.line, lede: t.lede, acts: cta(c.ui.cta, '#enquiry') + cta(t.see, '#items', 'g'), pic: 'outsource', alt: t.alt })}
<div class="wt">${facts(x, { price: t.price, rows: t.rows })}</div>
<section class="sc"><div class="w sp"><div><h2>${br(t.fit.h)}</h2><p>${t.fit.or[0]}</p>${more(t.fit.or[1], href(k, 'startup'))}</div><ul class="ck fit">${t.fit.items.map((q) => `<li>${q}</li>`).join('')}</ul></div></section>
<div class="wt"><section class="sc" id="items"><div class="w">${sh(L.h, L.p)}${table(L.cols, L.items, { cls: 'items' })}</div></section></div>
<section class="sc"><div class="w">${sh(t.steps.h)}${steps(t.steps.rows.map(([a, b, d, e]) => [a, b, e, d]))}</div></section>
${caseBand(k, t.alpha)}
${faq(t.faqH, t.faq, t.faqMore, href(k, 'faq'))}
${enquiry(k, { T: F.form, names: c.svc, services: TW_SERVICES, on: 'outsource' })}`;
  const url = abs(k, 'outsource'); const ld = serviceLd(x, { name: t.name, description: t.description, type: 'Software development outsourcing', url }); ld.areaServed = { '@type': 'Country', name: 'Taiwan' };
  return { title: t.title, description: t.description, form: true, body, crumbs: crumbs(x, [], t.name), ld: [ld, faqLd(t.faq)] };
}
export const ready = ['zh-TW'];
