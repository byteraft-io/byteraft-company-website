// Custom systems. The form: a stock card whose last balance nobody can explain.
// Below it: the old way in handwriting beside the same job in a system, and the page a client reads before work starts.
import { PRICES, money, href, abs } from '../config.mjs';
import { br, kp } from '../lib/html.mjs';
import { pen, penSvg as p, tick } from '../lib/pen.mjs';
import { ask, faqLd, enquiry, cta } from '../parts.mjs';
import { facts, reading, crumbs, serviceLd } from '../service.mjs';

export const route = 'systems';
export const css = ['service', 'systems'];

export const copy = {
  'zh-Hant': {
    title: '系統開發 香港｜訂造預約、庫存及客戶管理系統｜Byteraft',
    description: '按香港公司現在的工作流程訂造系統：網上預約、庫存、客戶管理、內部審批和報表，取代分散的 Excel 和人手記錄。先做最花時間的一個流程，書面報價，程式碼歸你所有。',
    name: '系統開發', line: '由最花時間的|一個流程開始',
    lede: '現成軟件要公司遷就它的流程。訂造的系統跟着你現在的做法設計，同事容易上手，資料集中在一個地方。',
    card: { title: '存貨卡', item: '淡奶（罐）', cols: ['日期', '入', '出', '結存', '經手'], rows: [['3/12', '48', '', '60', '明'], ['5/12', '', '6', '54', '玲'], ['9/12', '', '12', '27', '']], q: '？', short: '應為42', aria: '樣本存貨卡，貨品是淡奶。十二月三日入 48 罐，結存 60；五日出 6 罐，結存 54；九日出 12 罐，結存寫了 27，應為 42，而且沒有寫經手人。', out: ['淡奶 42 罐', '每次出入都有時間和經手人'], link: '看系統開發的例子' },
    facts: { price: { h: '價錢', how: '按流程報價', p: '視乎做多少個流程、有幾類用戶、要連接哪些軟件，以及舊資料有多少。可以參考：<a class="tx" href="{orders}">訂單管理系統 HK${system} 起</a>。' }, rows: [
      ['你會收到', '可以試用的畫面設計、按流程驗收的系統、全部程式碼、使用說明，以及同事培訓。'],
      ['我們需要', '一位熟悉流程的同事，以及現在用的表格、Excel 和單據樣本（可先刪去客戶資料）。'],
      ['時間取決於', '流程的數目、要連接的軟件，以及你們確認畫面的速度。書面報價會附上時間表。']] },
    old: { h: '同一件事，|兩種做法', cols: ['現在', '用系統'], rows: [
      ['預約', '打電話留位', '客人自己選服務和時間，系統發出確認和提醒。'],
      ['庫存', '月底逐箱點', '入貨、出貨即時加減，存貨不足時提示。'],
      ['客戶', '報價在舊手機', '每位客戶的查詢、報價和購買紀錄放在一起，換人跟進也接得上。'],
      ['審批', '請假紙不見了', '請假、報銷和採購在手機上申請和批核，每一步都有紀錄。'],
      ['報表', '抄三個 Excel', '各部門的數字放在同一個畫面，報表自動產生。'],
      ['會計', '同一張單入兩次', '連接會計軟件、網店或 Google Sheets，不用重複輸入。']], more: '試用訂單系統示範' },
    page: { h: '開工之前，|你會先看到這一頁', p: '每個流程寫成一頁：現在怎樣做、改成怎樣、怎樣才算完成。你簽名確認之後我們才開始開發，完工時就用同一頁逐項驗收。以下是一份樣本。', title: '流程說明', no: '0017', now: '現在', then: '改成', test: '怎樣才算完成', out: '不包括', who: '誰使用', sign: '客戶簽名', by: '何生',
      name: '補貨', old: ['店長每晚點貨，', '欠貨寫在紙上，', '第二天打電話叫貨。'], steps: ['賣出或領用時，系統即時扣數。', '低於補貨線的貨品，自動列入清單。', '店長核對數量，按下確認。', '系統把訂貨單電郵給供應商。'],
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
    title: 'Custom Software Hong Kong | Booking, Stock and CRM Systems | Byteraft',
    description: 'Custom systems built around how your company works: booking, stock, customers, approvals and reports. Quoted in writing by workflow. The code is yours.',
    name: 'Custom systems', line: 'Start with the job|that takes longest',
    lede: 'Ready-made software expects your company to work its way. A custom system follows the way you work now, so staff pick it up quickly and the data sits in one place.',
    card: { title: 'Stock card', item: 'Evaporated milk (tins)', cols: ['Date', 'In', 'Out', 'Balance', 'By'], rows: [['3/12', '48', '', '60', 'Ming'], ['5/12', '', '6', '54', 'Ling'], ['9/12', '', '12', '27', '']], q: '?', short: 'should be 42', aria: 'Sample stock card for evaporated milk. 3 December: 48 tins in, balance 60. 5 December: 6 out, balance 54. 9 December: 12 out, and the balance says 27 when it should be 42. Nobody put their name to it.', out: ['Evaporated milk 42 tins', 'Every movement carries a time and a name'], link: 'See an example of a custom system' },
    facts: { price: { h: 'Price', how: 'Quoted by workflow', p: 'It depends on how many workflows are built, how many kinds of user there are, which software must be connected and how much old data there is. For reference: <a class="tx" href="{orders}">order management from HK${system}</a>.' }, rows: [
      ['You get', 'Screen designs you can try, a system accepted workflow by workflow, all the source code, a user guide and training for your staff.'],
      ['We need', 'One colleague who knows the workflow well, and samples of the forms, Excel files and paperwork you use now (customer details can be removed first).'],
      ['Time', 'Depends on the number of workflows, the software to connect and how quickly you confirm the screens. The written quote comes with a timetable.']] },
    old: { h: 'Same job,|two&nbsp;ways', cols: ['Now', 'With a system'], rows: [
      ['Bookings', 'ring to book', 'Customers choose the service and the time themselves. The system sends the confirmation and a reminder.'],
      ['Stock', 'month-end box count', 'Goods in and goods out change the count at once, with a warning when stock runs low.'],
      ['Customers', 'quotes on old phone', 'Each customer’s enquiries, quotes and purchases are kept together, so a colleague can take over without starting again.'],
      ['Approvals', 'leave form lost', 'Leave, expenses and purchases are requested and approved on a phone, and every step is recorded.'],
      ['Reports', 'copy from 3 Excels', 'Every department’s figures on one screen, with the reports produced automatically.'],
      ['Accounts', 'same bill in twice', 'Linked to your accounting software, online shop or Google Sheets, so nothing is entered twice.']], more: 'Try the order demo' },
    page: { h: 'Before work starts,|you&nbsp;see&nbsp;this&nbsp;page', p: 'Each workflow is written up on one page: how it is done now, what it becomes, and what counts as finished. We start building only after you have signed it, and at the end the same page is used to accept the work item by item. This one is a sample.', title: 'Workflow sheet', no: '0017', now: 'Now', then: 'Becomes', test: 'Finished when', out: 'Not included', who: 'Used by', sign: 'Client’s signature', by: 'K. Ho',
      name: 'Restocking', old: ['Mgr counts every night,', 'shortages go on paper,', 'phones order next day.'], steps: ['When something is sold or taken for use, the system deducts it at once.', 'Items below their reorder level go onto a list automatically.', 'The manager checks the quantities and presses confirm.', 'The system emails the purchase order to the supplier.'],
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
  // Simplified: lines the handwriting font can write (it has no 电, 话, 报, 请, 纸, 见, 张, 单, 两, 长, 货); an email is 发送, not 寄出
  'zh-Hans': {
    old: { rows: { 0: { 1: '打来留位' }, 2: { 1: '价目在旧手机' }, 3: { 1: '假条找不到' }, 5: { 1: '同一份要入二次' } } },
    page: { old: ['每晚逐一清点，', '欠的写在本子上，', '第二天打去叫人送。'], tests: { 2: '店长未确认，订货单不会发送。' } },
  },
};

const D = (x, y, size, s, o = '') => `<text class="d" x="${x}" y="${y}" font-size="${size}"${o}>${s}</text>`; const MID = ' text-anchor="middle"';
// who handled it: one character in Chinese, a short name in English, so its place and size differ ([x, size] wide, then phone)
const BY = { zh: [738, 84, 334, 50], en: [716, 58, 327, 33] };
const card = (t, k) => {
  const [a, b, c] = t.rows; const col = t.cols; const by = BY[k === 'en' ? 'en' : 'zh'];
  const wide = `<svg class="wide" viewBox="0 0 850 478" aria-hidden="true">${D(30, 44, 28, t.title, ' letter-spacing="8"')}${D(820, 43, 25, t.item, ' text-anchor="end"')}<path class="L" d="M0 64H850"/><path class="l" d="M0 112H850M0 234H850M0 356H850M210 64V478M368 64V478M526 64V478M700 64V478"/>
${[[105, 0], [289, 1], [447, 2], [613, 3], [775, 4]].map(([x, i]) => D(x, 97, 25, col[i], MID + ' letter-spacing="3"')).join('')}
${p(36, 205, 92, a[0])}${p(244, 205, 92, a[1])}${p(566, 205, 92, a[3])}${p(by[0], 204, by[1], a[4])}${p(36, 327, 92, b[0])}${p(424, 327, 92, b[2])}${p(566, 327, 92, b[3])}${p(by[0], 326, by[1], b[4])}${p(36, 449, 92, c[0])}${p(400, 449, 92, c[2])}${p(556, 449, 92, c[3])}
<path class="rl" style="stroke-width:6" d="M652 386C616 362 548 372 543 416C540 458 648 470 664 424C672 388 628 366 580 374"/>${p(716, 458, 112, t.q.replace('？', '?'), { cls: 'r' })}</svg>`;
  const phone = `<svg class="phone" viewBox="0 0 390 296" aria-hidden="true">${D(18, 28, 19, t.title, ' letter-spacing="5"')}${D(372, 27, 17, t.item, ' text-anchor="end"')}<path class="L" d="M0 41H390"/><path class="l" d="M0 71H390M0 146H390M0 221H390M124 41V296M218 41V296M322 41V296"/>
${[[62, 0], [171, 2], [270, 3], [356, 4]].map(([x, i]) => D(x, 62, 16.5, col[i], MID)).join('')}
${p(18, 128, 58, a[0])}${p(242, 128, 58, a[3])}${p(by[2], 127, by[3], a[4])}${p(18, 203, 58, b[0])}${p(154, 203, 58, b[2])}${p(242, 203, 58, b[3])}${p(by[2], 202, by[3], b[4])}${p(18, 278, 58, c[0])}${p(142, 278, 58, c[2])}${p(238, 278, 58, c[3])}
<path class="rl" d="M298 238C276 224 230 230 228 257C226 283 294 290 304 262C308 240 282 227 252 232"/>${p(338, 284, 70, '?', { cls: 'r' })}</svg>`;
  return `<div class="card"><div role="img" aria-label="${t.aria}">${wide}${phone}</div><a class="after sys" href="#page"><b>${t.out[0]}</b><small>${t.out[1]}</small><span class="sr">${t.link}</span></a></div>`;
};

export function render(t, x) {
  const { k, c, F } = x; const f = F.form; const g = t.page; const o = t.old; const fill = (s) => s.replace('{orders}', href(k, 'orders')).replace('{system}', money(PRICES.system));
  const f1 = { ...t.facts, price: { ...t.facts.price, p: fill(t.facts.price.p) } };
  const body = `<div class="stop"><div class="sl"><nav class="crumb" aria-label="${c.ui.crumbs}"><ol><li><a href="${href(k, 'home')}">${c.ui.home}</a></li><li aria-current="page">${t.name}</li></ol><b class="smp">${c.ui.sample}</b></nav>
<h1><span class="vt">${t.name}</span><small>${br(t.line)}</small></h1><p class="lede">${t.lede}</p>${cta(c.ui.cta, '#enquiry', 'first')}</div>${card(t.card, k)}</div>
${facts(x, f1)}
<section class="ways2 sec"><h2>${br(o.h)}</h2><table><thead><tr><td></td><th scope="col" class="d">${o.cols[0]}</th><th scope="col" class="d">${o.cols[1]}</th></tr></thead><tbody>${o.rows.map(([h, a, b]) => `<tr><th scope="row" class="d">${h}</th><td class="was">${pen(a)}</td><td>${b}</td></tr>`).join('')}</tbody></table>${cta(o.more, href(k, 'orders#demo'))}</section>
<section class="proc" id="page"><div class="ph1"><h2>${br(g.h)}</h2><p>${g.p}</p></div>
<div class="sheet1"><header><p class="ttl">${g.title}</p><p class="nm d">${g.name}</p><b class="smp">${c.ui.sample}</b><p class="no">№ ${g.no}</p></header>
<div class="now"><h3 class="lab">${g.now}</h3><p>${g.old.map((s) => pen(s)).join(' ')}</p></div><div class="then"><h3 class="lab">${g.then}</h3><ol>${g.steps.map((s) => `<li>${s}</li>`).join('')}</ol></div>
<div class="tests"><h3 class="lab">${g.test}</h3><ul>${g.tests.map((s) => `<li class="on"><span class="box">${tick()}</span>${s}</li>`).join('')}</ul></div>
<dl><div><dt class="lab">${g.who}</dt><dd>${g.users}</dd></div><div><dt class="lab">${g.out}</dt><dd>${g.not}</dd></div><div><dt class="lab">${g.sign}</dt><dd>${pen(g.by)}</dd></div></dl></div></section>
${ask(t.faqH, t.faq, t.faqMore, href(k, 'faq'))}
${reading(x, t.read, [3, 31, 11])}
${enquiry(k, { T: f, title: f.slip[0], titleEn: f.slip[1], names: c.svc, text: t.form, on: ['systems'], notes: `<p class="fnote">${t.partner}<a class="tx" href="${href(k, 'partners')}">${t.partnerLink}</a>${k === 'en' ? '.' : '。'}</p>` })}`;
  return { title: t.title, description: t.description, paper: 'white', form: true, body, crumbs: crumbs(x, [], t.name), ld: [serviceLd(x, { name: t.name, description: t.description, type: 'Custom software development', url: abs(k, 'systems') }), faqLd(t.faq)] };
}
export const ready = ['zh-Hant', 'en', 'zh-Hans'];
