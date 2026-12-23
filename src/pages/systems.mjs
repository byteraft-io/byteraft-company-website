// Custom systems: the same six jobs without and with a system, and the page a client confirms before work starts.
import { PRICES, money, href, abs } from '../config.mjs';
import { br } from '../lib/html.mjs';
import { faq, faqLd, enquiry, cta, sh, table } from '../parts.mjs';
import { top, facts, reading, crumbs, serviceLd, under } from '../service.mjs';

export const route = 'systems';
export const css = ['systems'];

export const copy = {
  'zh-Hant': {
    title: '系統開發 香港｜訂造預約、庫存及客戶管理系統｜Byteraft',
    description: '按香港公司現在的工作流程訂造系統：網上預約、庫存、客戶管理、內部審批和報表，取代分散的 Excel 和人手記錄。先做最花時間的一個流程，書面報價，程式碼歸你所有。',
    name: '系統開發', line: '由最花時間的|一個流程開始',
    lede: '現成軟件要公司遷就它的流程。訂造的系統跟着你現在的做法設計，同事容易上手，資料集中在一個地方。',
    facts: { price: { h: '價錢', how: '按流程報價', p: '視乎做多少個流程、有幾類用戶、要連接哪些軟件，以及舊資料有多少。可以參考：<a class="tx" href="{orders}">訂單管理系統 HK${system} 起</a>。' }, rows: [
      ['你會收到', '可以試用的畫面設計、按流程驗收的系統、全部程式碼、使用說明，以及同事培訓。'],
      ['我們需要', '一位熟悉流程的同事，以及現在用的表格、Excel 和單據樣本（可先刪去客戶資料）。'],
      ['時間取決於', '流程的數目、要連接的軟件，以及你們確認畫面的速度。書面報價會附上時間表。']] },
    alt: '手提電腦上是診所一週的預約表，手機上是倉庫的存貨清單',
    old: { h: '同一件事，|兩種做法', p: '以下六件事，很多公司仍然用電話、紙張和 Excel 處理。', cols: ['現在', '用系統之後'], rows: [
      ['預約', '客人打電話留位，同事寫在簿上，經常撞時間。', '客人自己選服務和時間，系統發出確認和提醒。'],
      ['庫存', '月底逐箱點算，平日靠記憶。', '入貨、出貨即時加減，存貨不足時提示。'],
      ['客戶', '報價留在同事的舊手機，人走了就找不到。', '每位客戶的查詢、報價和購買紀錄都在<a class="tx" href="{crm}">客戶管理系統</a>內，換人跟進也接得上。'],
      ['審批', '請假紙要逐個人簽，中途不見了也沒有人知道。', '請假、報銷和採購在手機上申請和批核，每一步都有紀錄。'],
      ['報表', '每個月由三個 Excel 抄到一份報表。', '各部門的數字放在同一個畫面，報表自動產生。'],
      ['會計', '同一張單在 Excel 和會計軟件各輸入一次。', '連接會計軟件、網店或 Google Sheets，不用重複輸入。']], more: '試用訂單系統示範' },
    page: { h: '開工之前，|你會先看到這一頁', p: '每個流程寫成一頁：現在怎樣做、改成怎樣、怎樣才算完成。你確認之後我們才開始開發，完工時就用同一頁逐項驗收。以下是一份樣本。', title: '流程說明', now: '現在', then: '改成', test: '怎樣才算完成', out: '不包括', who: '誰使用', sign: '客戶確認', by: '何生，12 月 8 日',
      name: '補貨', old: '店長每晚點貨，欠貨寫在紙上，第二天打電話叫貨。', steps: ['賣出或領用時，系統即時扣數。', '低於補貨線的貨品，自動列入清單。', '店長核對數量，按下確認。', '系統把訂貨單電郵給供應商。'],
      tests: ['賣出一罐淡奶，結存減一。', '結存低於 20 罐，淡奶在清單內出現。', '店長未確認，訂貨單不會寄出。'], users: '店長、倉務員', not: '條碼機、供應商的系統' },
    faqH: '訂造系統之前，|客戶會問', faqMore: '全部常見問題',
    faq: [
      ['訂造會比現成軟件|貴很多嗎？', '開發時的費用通常較高，但不用按用戶人數每月付費，也不用遷就不合適的流程。如果現成軟件已經足夠，我們會建議你直接使用。'],
      ['同事不太懂電腦，|學得會嗎？', '畫面按同事的實際工作設計，用他們平日說的名稱。開發之前先讓他們試用設計稿，上線時再到公司培訓。'],
      ['系統放在哪裏？安全嗎？', '一般放在雲端伺服器，設有權限控制、加密連線和定期備份。有需要的話，也可以放在你公司自己的伺服器。'],
      ['舊資料可以搬進|新系統嗎？', '可以。我們會整理和轉換現有 Excel 或舊系統的資料，上線之前與你一起核對。'],
    ],
    read: '相關文章', partner: 'IT 承辦商想把系統的其中一部分分判出來，見', partnerLink: '承辦商合作',
    form: { hint: '例如：診所預約由兩位姑娘接電話寫在簿上，經常撞時間，想讓客人自己選。' },
  },
  en: {
    title: 'System Development Hong Kong | Custom Software | Byteraft',
    description: 'System development for Hong Kong companies: bookings, stock, customers, approvals and reports, built around how you work. Quoted in writing by workflow.',
    name: 'Custom systems', line: 'Start with the job|that takes longest',
    lede: 'Ready-made software expects your company to work its way. Our system development starts from the way you work now, so staff pick it up quickly and the data sits in one place.',
    facts: { price: { h: 'Price', how: 'Quoted by workflow', p: 'It depends on how many workflows are built, how many kinds of user there are, which software must be connected and how much old data there is. For reference: <a class="tx" href="{orders}">order management from HK${system}</a>.' }, rows: [
      ['You get', 'Screen designs you can try, a system accepted workflow by workflow, all the source code, a user guide and training for your staff.'],
      ['We need', 'One colleague who knows the workflow well, and samples of the forms, Excel files and paperwork you use now (customer details can be removed first).'],
      ['Time', 'Depends on the number of workflows, the software to connect and how quickly you confirm the screens. The written quote comes with a timetable.']] },
    alt: 'A week of clinic bookings on a laptop and a warehouse stock list on a phone',
    old: { h: 'Same job,|two ways', p: 'Many companies still run these six jobs by phone, on paper and in Excel.', cols: ['Now', 'With a system'], rows: [
      ['Bookings', 'Customers ring, someone writes the time in a book, and slots clash.', 'Customers choose the service and the time themselves. The system sends the confirmation and a reminder.'],
      ['Stock', 'Boxes are counted at month-end. In between, people go by memory.', 'Goods in and goods out change the count at once, with a warning when stock runs low.'],
      ['Customers', 'Quotes sit on a colleague’s old phone and leave when they do.', 'Each customer’s enquiries, quotes and purchases are in one <a class="tx" href="{crm}">customer management system</a>, so a colleague can take over without starting again.'],
      ['Approvals', 'A leave form goes round for signatures, and nobody notices when it gets lost.', 'Leave, expenses and purchases are requested and approved on a phone, and every step is recorded.'],
      ['Reports', 'Every month, figures are copied from three Excel files into one report.', 'Every department’s figures on one screen, with the reports produced automatically.'],
      ['Accounts', 'The same bill is typed into Excel and again into the accounting software.', 'Linked to your accounting software, online shop or Google Sheets, so nothing is entered twice.']], more: 'Try the order demo' },
    page: { h: 'Before work starts,|you see this page', p: 'Each workflow is written up on one page: how it is done now, what it becomes, and what counts as finished. We start building only after you have confirmed it, and at the end the same page is used to accept the work item by item. This one is a sample.', title: 'Workflow sheet', now: 'Now', then: 'Becomes', test: 'Finished when', out: 'Not included', who: 'Used by', sign: 'Confirmed by', by: 'Mr Ho, 8 December',
      name: 'Restocking', old: 'The manager counts the stock every night, writes the shortages on paper and phones the order through the next day.', steps: ['When something is sold or taken for use, the system deducts it at once.', 'Items below their reorder level go onto a list automatically.', 'The manager checks the quantities and presses confirm.', 'The system emails the purchase order to the supplier.'],
      tests: ['Sell one tin of evaporated milk and the balance drops by one.', 'When the balance falls below 20 tins, evaporated milk appears on the list.', 'Until the manager confirms, no purchase order is sent.'], users: 'Manager, storekeeper', not: 'Barcode scanners, the supplier’s system' },
    faqH: 'Before we build,|clients ask', faqMore: 'All questions',
    faq: [
      ['Is custom much dearer than buying&nbsp;software?', 'It usually costs more to build, but there is no monthly fee per user and no bending your work to fit a workflow that does not suit. If ready-made software is enough, we will tell you to use it.'],
      ['Our staff are not good with computers. Will&nbsp;they&nbsp;cope?', 'The screens are designed around what your staff actually do, and use the words they use every day. They try the designs before anything is built, and we train them at your office at launch.'],
      ['Where does the system run, and&nbsp;is&nbsp;it&nbsp;safe?', 'Usually on a cloud server, with access controls, encrypted connections and regular backups. If you need it, the system can run on your own company server instead.'],
      ['Can our old data move into the&nbsp;new&nbsp;system?', 'Yes. We tidy and convert the data from your Excel files or old system, and check it with you before launch.'],
    ],
    read: 'Related articles', partner: 'IT contractors who want to subcontract part of a system: see ', partnerLink: 'For contractors',
    form: { hint: 'For example: two nurses take clinic bookings by phone and write them in a book. Slots often clash, and we want patients to choose their own.' },
  },
  'zh-Hans': { old: { rows: { 0: { 1: '客人打电话预约，同事写在本子上，时间经常冲突。' }, 3: { 1: '请假条要逐个人签字，中途不见了也没人知道。' } } } },
};

export function render(t, x) {
  const { k, c, F } = x; const g = t.page; const o = t.old; const p = t.facts.price.p.replace('{orders}', href(k, 'orders')).replace('{system}', money(PRICES.system));
  const body = `${top(x, { trail: under(c), name: t.name, line: t.line, lede: t.lede, acts: cta(c.ui.cta, '#enquiry') + cta(o.more, href(k, 'orders#demo'), 'g'), pic: 'systems', alt: t.alt })}
<div class="wt">${facts(x, { ...t.facts, price: { ...t.facts.price, p } })}
<section class="sc"><div class="w">${sh(o.h, o.p)}${table(['', ...o.cols], o.rows.map((r) => r.map((v) => v.replace('{crm}', href(k, 'crm')))), { up: 2 })}</div></section></div>
<section class="sc" id="page"><div class="w">${sh(g.h, g.p)}<div class="doc flow"><header><h3><small class="r">${g.title}</small>${g.name}</h3><span class="tag">${c.ui.sample}</span></header>
<div><h4>${g.now}</h4><p>${g.old}</p></div><div><h4>${g.then}</h4><ol>${g.steps.map((s) => `<li>${s}</li>`).join('')}</ol></div><div class="fin"><h4>${g.test}</h4><ul class="ck">${g.tests.map((s) => `<li>${s}</li>`).join('')}</ul></div>
<dl>${[[g.who, g.users], [g.out, g.not], [g.sign, g.by]].map(([a, b]) => `<div><dt>${a}</dt><dd class="b">${b}</dd></div>`).join('')}</dl></div></div></section>
${faq(t.faqH, t.faq, t.faqMore, href(k, 'faq'))}
${reading(x, t.read, [3, 9, 31, 11, 29])}
${enquiry(k, { T: F.form, names: c.svc, text: t.form, on: 'systems', after: `<p class="nx">${t.partner}<a class="tx" href="${href(k, 'partners')}">${t.partnerLink}</a>${k === 'en' ? '.' : '。'}</p>` })}`;
  return { title: t.title, description: t.description, form: true, body, crumbs: crumbs(x, under(c), t.name), ld: [serviceLd(x, { name: t.name, description: t.description, type: 'Custom software development', url: abs(k, 'systems') }), faqLd(t.faq)] };
}
export const ready = ['zh-Hant', 'en', 'zh-Hans'];
