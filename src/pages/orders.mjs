// Order management system, with a demo that turns a customer's message into an order, stock and three documents.
import { PRICES, money, href, abs } from '../config.mjs';
import { br, esc } from '../lib/html.mjs';
import { faq, faqLd, enquiry, cta, sh, more } from '../parts.mjs';
import { top, facts, reading, crumbs, serviceLd, under } from '../service.mjs';
import { read, work } from '../order/rules.mjs';
import { lines, papers, marked, when, openText } from '../order/view.mjs';

export const route = 'orders';
export const css = ['orders'];
export const js = ['demo'];

// Made-up goods, prices and stock. The same goods appear in the pictures and on the other pages.
const GOODS = [
  { id: 'lemon', price: 78, stock: 24, low: 20, words: ['檸檬茶', '檸茶', '柠檬茶', 'lemon tea'] }, { id: 'noodle', price: 82, stock: 40, low: 12, words: ['即食麵', '公仔麵', '公仔面', '方便面', '即食面', 'instant noodle', 'noodle'] },
  { id: 'rice', price: 120, stock: 33, low: 10, words: ['白米', '大米', '米', 'rice'] }, { id: 'sugar', price: 14, stock: 50, low: 10, words: ['砂糖', '白糖', '糖', 'sugar'] },
  { id: 'milk', price: 12, stock: 27, low: 10, words: ['淡奶', '花奶', 'evaporated milk', 'milk'] }, { id: 'oil', price: 96, stock: 15, low: 10, words: ['食油', '油', 'cooking oil', 'oil'] },
];
const LAST = [['lemon', 8], ['noodle', 4], ['milk', 12]];

export const copy = {
  'zh-Hant': {
    title: '訂單管理系統｜為香港批發、貿易及零售公司訂造｜HK$68,000 起｜Byteraft',
    description: '按你公司的落單方法開發訂單管理系統：集中 WhatsApp、電郵和網店訂單，更新庫存，列印送貨單。HK$68,000 起，頁內有可以試用的示範。首次諮詢免費。',
    name: '訂單管理系統', line: '由落單到送貨，|在一個地方跟進',
    lede: '訂單從 WhatsApp、電話、電郵和網店進來，最後由一位同事逐張抄到 Excel。我們按你公司的落單方法開發系統，銷售、倉務和會計看到的是同一份資料。',
    open: '試用示範', alt: '手提電腦上的訂單系統：左邊是今日的訂單，右邊是一張正在執貨的訂單',
    facts: { price: { h: '價錢', key: 'system', p: '例子：有一個倉庫的批發公司，由 Excel 轉用系統。' }, rows: [
      ['你會收到', '落單及查單、庫存紀錄、送貨單和同事各自的登入帳戶，連同全部程式碼和使用說明。'],
      ['我們需要', '最近十張訂單（可先刪去客戶資料）、現在用的 Excel 和送貨單，以及誰負責落單、執貨和收款。不用寫規格書。'],
      ['時間取決於', '流程有多少步、要連接哪些軟件，以及舊資料有多少、是否整齊。書面報價會附上時間表。']] },
    demo: {
      h: '一個訊息，|三張單一次開好', p: '把訊息改成你自己客人的寫法，訂單、庫存和三張單會立即跟着改。貨品、價錢和存貨都是虛構的，你輸入的文字不會傳送或儲存。',
      label: '客人的訊息', edit: '可以直接修改', pick: '選一個例子', noscript: '示範需要開啟 JavaScript 才可以改動。以下是已經完成的例子。',
      key: ['系統讀到', '要問客人'], order: '訂單', to: '送貨', last: '上次', cols: ['訊息寫的', '貨品', '數量', '金額', '庫存'], total: '合計',
      note: '示範只用簡單規則，認得六種貨品的常見叫法。正式的系統用你的貨品表和客戶紀錄，看不明白的地方同樣交由同事確認。起步價包括由同事輸入訂單、庫存和送貨單；由系統先讀訊息、應收帳和執貨單，要另外報價。',
      own: '換成你自己的貨品', ownP: '改了貨品名稱之後，在訊息內寫同一個名稱就可以。「其他叫法」用頓號分開。', ownCols: ['貨品', '其他叫法', '單位', '單價', '存貨', '補貨線'],
      samples: [
        { tab: '一般落單', no: '1043', who: '示範士多', text: '早晨，陳太呀。\n檸檬茶6箱，公仔麵十箱，\n米要5包，聽日下晝送。\n上次爭的砂糖記得帶埋' },
        { tab: '照舊再改', no: '1044', who: '樣本冰室', last: LAST, text: '照舊，不過檸檬茶改30箱，\n唔要淡奶住。\n星期五朝早送得唔得？' },
        { tab: '中英夾雜', no: '1045', who: '試用小廚', text: 'Hi，2箱檸檬茶，rice x8，\n同埋食油半打。\n送去新舖，唔該' },
      ],
      goods: { lemon: ['檸檬茶', '250ml 紙包', '箱'], noodle: ['即食麵', '每箱 30 包', '箱'], rice: ['白米', '每包 5 公斤', '包'], sugar: ['砂糖', '每包 1 公斤', '包'], milk: ['淡奶', '每罐 410 克', '罐'], oil: ['食油', '每罐 5 公升', '罐'] },
      w: {
        quote: ['「', '」'], gap: '', plural: false, more: '加一', less: '減一', qty: '數量', missing: '客人沒有寫數量', short: '存貨不足，差 {q}', usual: '按上次的數量', changed: '按訊息改動', last: '上次訂單', unread: '系統看不明白，|交由同事跟進', settled: '已問清',
        empty: '訊息內沒有認得的貨品。可以試試「檸檬茶6箱，白米5包」。', nothing: '未有貨品', noday: '未定', am: '上午', pm: '下午', days: ['今天', '明天', '後天', '大後天'], on: '', week: ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'], plain: '{d}{p}', date: '{m} 月 {d} 日{w}{p}',
        total: '合計', bill: '單號', client: '客戶', paid: '已收', due: '尚欠', left: '餘', low: '要補貨', wait: '待問清', lack: '存貨不足', lacks: '{n} 項存貨不足，未能出貨', go: '可以出貨', sample: '樣本', count: '共 {n} 項', pieces: '{n} 件', papers: [['送貨單', '客戶'], ['應收帳', '會計'], ['執貨單', '倉務']],
        live: '訂單已更新：{n} 項貨品，合計 HK${t}，{q} 項要問客人。', openOne: '還有 {n} 項要問客人', openMany: '還有 {n} 項要問客人', clear: '全部問清，可以出貨',
      },
    },
    scope: {
      h: ['HK${system}|已經包括', '按需要加入，|另外報價'],
      yes: [['落單及查單', '同事輸入訂單，按客戶或單號查詢。'], ['庫存', '落單和出貨時更新，出入都有紀錄。'], ['送貨單', '由訂單直接列印，不用重新輸入。'], ['登入帳戶', '每位同事用自己的帳戶登入。']],
      more: [['自動讀取訊息', '如上面的示範，同事確認後開單。'], ['客戶價及報價單', '按客戶級別或數量計算價錢。'], ['分批出貨及簽收', '每次送了多少，由誰簽收。'], ['發票及收款', '記錄訂金、尾數和過期未付款項。'], ['連接會計軟件或網店', '視乎對方是否提供連接方法（API）。'], ['搬移大量舊資料', '先整理，再與你核對。'], ['寄存及保養', '備份、更新和日常支援，每月收費。']],
      more2: '看收費頁的完整說明',
    },
    ready: { h: '只在網店接單？|先用平台本身的|訂單功能', p: '有批發價、分批送貨，或者訂單同時從 WhatsApp、電話和網店進來，才值得考慮訂造。現成軟件和訂造系統用三年分別要多少錢，我們另外寫了一篇比較。', more: 'Odoo、Zoho 和訂造系統的三年開支' },
    faqH: '開發之前，|客戶會問', faqMore: '全部常見問題',
    faq: [
      ['客人仍然想用|WhatsApp 落單，可以嗎？', '可以。客人照常傳送訊息，由同事在系統開單。如果訂單格式固定，可以再加入自動讀取，但每張單仍然要由同事確認。'],
      ['舊訂單和客戶資料|可以搬到新系統嗎？', '可以由 Excel 或舊系統匯入。我們建議只搬客戶、貨品和未完成的訂單，較舊的紀錄留在原有檔案，有需要時再翻查。'],
      ['轉用系統期間，會影響生意嗎？', '開發期間照用原有做法。上線之前，我們會用真實訂單與舊方法一起試行，核對結果一致後才正式轉用。'],
      ['倉庫和送貨的同事|用手機可以嗎？', '可以。倉務和送貨同事通常用手機，管理和會計用電腦，兩邊的畫面會分開設計。'],
    ],
    read: '相關文章', who: '開發分哪幾個階段，見', whoLink: '關於我們',
    form: { hint: '例如：批發食品，每日約 40 張單，由 WhatsApp 和電話落單，現在抄到 Excel。' },
  },
  en: {
    title: 'Order Management System Hong Kong | From HK$68,000 | Byteraft',
    description: 'An order system built around how you take orders: WhatsApp, email and online shop orders in one place, stock updated, delivery notes printed. From HK$68,000.',
    name: 'Order management', line: 'A system that follows an order|from message to delivery',
    lede: 'Orders arrive by WhatsApp, phone, email and the online shop, and one colleague ends up copying every one into Excel. We build the system around the way your company takes orders, so sales, the warehouse and accounts all work from the same record.',
    open: 'Try the demo', alt: 'The order system on a laptop: today’s orders at the left, one order being picked at the right',
    facts: { price: { h: 'Price', key: 'system', p: 'Example: a wholesaler with one warehouse, moving from Excel to a system.' }, rows: [
      ['You get', 'Order entry and lookup, stock records, delivery notes and a login for each member of staff, with all the source code and a user guide.'],
      ['We need', 'Your last ten orders (remove the customer details first if you wish), the Excel file and delivery note you use now, and who takes orders, picks goods and collects payment. No specification needed.'],
      ['Time', 'Depends on how many steps the workflow has, which software it must connect to, and how much old data there is and how tidy. The written quote comes with a timetable.']] },
    demo: {
      h: 'One message in,|three documents out', p: 'Rewrite the message the way your own customers write. The order, the stock and the three documents change at once. The goods, prices and stock are made up, and nothing you type is sent or stored.',
      label: 'Customer’s message', edit: 'You can edit it', pick: 'Choose an example', noscript: 'The demo needs JavaScript before it can respond to changes. Below is a finished example.',
      key: ['Understood', 'Ask the customer'], order: 'Order', to: 'Deliver', last: 'Last time', cols: ['In the message', 'Item', 'Quantity', 'Amount', 'Stock'], total: 'Total',
      note: 'The demo uses simple rules and knows the common names of six items. A real system works from your own product list and customer records, and still hands anything it cannot read to a member of staff. The starting price covers orders keyed in by staff, stock and delivery notes. Reading messages, receivables and picking lists are quoted separately.',
      own: 'Put in your own goods', ownP: 'After you rename an item, write the same name in the message. Separate the other names with commas.', ownCols: ['Item', 'Other names', 'Unit', 'Price', 'Stock', 'Reorder at'],
      samples: [
        { tab: 'Plain', no: '1043', who: 'Demo Store', text: 'Morning! 6 ctn lemon tea, ten ctn instant noodles,\nrice 5 bags. Tomorrow afternoon please.\nDon\'t forget the sugar from last time' },
        { tab: 'Usual, changed', no: '1044', who: 'Sample Café', last: LAST, text: 'Same as last time, but make it 30 lemon tea\nand no evaporated milk. Friday morning ok?' },
        { tab: 'Mixed', no: '1045', who: 'Trial Kitchen', text: 'Hi 2箱檸檬茶, rice x8,\nand half a dozen cooking oil.\nDeliver to the new shop, thanks' },
      ],
      goods: { lemon: ['Lemon tea', '250ml packs', 'carton', 'cartons'], noodle: ['Instant noodles', '30 packs a carton', 'carton', 'cartons'], rice: ['Rice', '5 kg a bag', 'bag', 'bags'], sugar: ['Sugar', '1 kg a bag', 'bag', 'bags'], milk: ['Evaporated milk', '410 g a tin', 'tin', 'tins'], oil: ['Cooking oil', '5 litres a tin', 'tin', 'tins'] },
      w: {
        quote: ['“', '”'], gap: ' ', plural: true, more: 'plus one', less: 'minus one', qty: 'quantity', missing: 'No quantity given', short: '{q} short', usual: 'Same as last time', changed: 'Changed in message', last: 'Last order', unread: 'System cannot read this.|Passed to a colleague', settled: 'Settled',
        empty: 'The demo knows none of the goods in this message. Try “6 cartons lemon tea, 5 bags rice”.', nothing: 'No items yet', noday: 'Not set', am: 'morning', pm: 'afternoon', days: ['Today', 'Tomorrow', 'In two days', 'In three days'], on: '', week: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], plain: '{d} {p}', date: '{w} {d} {m}, {p}',
        months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
        total: 'Total', bill: 'Order no.', client: 'Customer', paid: 'Paid', due: 'Balance due', left: 'Left', low: 'Reorder', wait: 'On hold', lack: 'Short of stock', lacks: 'Items short of stock: {n}. Cannot ship', go: 'Ready to ship', sample: 'Sample', count: 'Lines: {n}', pieces: '{n} pieces', pieceOne: '{n} piece', papers: [['Delivery note', 'Customer'], ['Receivable', 'Accounts'], ['Picking list', 'Warehouse']],
        live: 'Order updated. Items: {n}. Total: HK${t}. Questions for the customer: {q}.', openOne: '{n} question to ask', openMany: '{n} questions to ask', clear: 'All settled. Ready to ship',
      },
    },
    scope: {
      h: ['HK${system}|includes', 'Added when needed,|quoted separately'],
      yes: [['Order entry and lookup', 'Staff key in orders and find them by customer or order number.'], ['Stock', 'Updated when an order is entered and when goods go out. Every movement is on record.'], ['Delivery notes', 'Printed straight from the order. Nothing is typed twice.'], ['Logins', 'Each member of staff signs in with their own account.']],
      more: [['Reading messages', 'As in the demo above. Staff confirm before the order is opened.'], ['Customer prices, quotes','Prices by customer tier or by quantity.'], ['Part deliveries, sign-off', 'How much went out each time, and who signed for it.'], ['Invoices and payments', 'Deposits, balances and overdue amounts on record.'], ['Accounts or web shop link','Depends on whether the other side offers an interface.'], ['Moving a lot of old data', 'We tidy it first, then check it with you.'], ['Hosting and maintenance', 'Backups, updates and day-to-day support, for a monthly fee.']],
      more2: 'Full details on the pricing page',
    },
    ready: { h: 'Only an online shop?|Use its own|order tools first', p: 'A custom system is worth considering once you have wholesale prices or part deliveries, or orders coming in by WhatsApp, phone and online shop at the same time. We have written a separate comparison of what ready-made software and a custom system cost over three years.', more: 'Odoo, Zoho and custom: three years of costs' },
    faqH: 'Before we build,|clients ask', faqMore: 'All questions',
    faq: [
      ['Customers still want to order by WhatsApp. Is&nbsp;that&nbsp;possible?', 'Yes. Customers send messages as before and your staff enter the order in the system. If the orders follow a fixed format, automatic reading can be added, but a member of staff still confirms every order.'],
      ['Can old orders and customer records move&nbsp;across?', 'They can be imported from Excel or an older system. We suggest moving only customers, products and unfinished orders, and leaving older records in their original files to look up when needed.'],
      ['Will the changeover disrupt&nbsp;business?', 'During development you carry on as before. Before launch we run real orders through the system and the old method side by side, and switch only once the results match.'],
      ['Can warehouse and delivery staff use&nbsp;their&nbsp;phones?', 'Yes. Warehouse and delivery staff usually work on phones, while managers and accounts use computers, so the two sets of screens are designed separately.'],
    ],
    read: 'Related articles', who: 'How the work is split into stages: see ', whoLink: 'About us',
    form: { hint: 'For example: we wholesale food, take about 40 orders a day by WhatsApp and phone, and copy them into Excel.' },
  },
  'zh-Hans': {
    demo: {
      samples: {
        0: { text: '早上好，\n柠檬茶6箱，方便面十箱，\n大米要5包，明天下午送。\n上次欠的砂糖记得带上' },
        1: { text: '照旧，不过柠檬茶改30箱，\n淡奶先不要，星期五上午能送吗？' },
        2: { text: 'Hi，2箱柠檬茶，rice x8，\n另外食油半打。送到新店，谢谢' },
      },
      goods: { noodle: { 0: '方便面' }, rice: { 0: '大米' } },
      w: { empty: '消息内没有认得的货品。可以试试“柠檬茶6箱，大米5包”。' },
    },
  },
};

const demo = (d, k, tag) => {
  const goods = GOODS.map((g) => { const [name, pack, unit, units] = d.goods[g.id]; return { ...g, name, pack, unit, ...(units ? { units } : {}), words: [...new Set([name, ...g.words])] }; });
  const s = d.samples[0]; const o = work(read(s.text, goods, s.last)); const w = { ...d.w, unread: br(d.w.unread) };
  const data = { w, goods, samples: d.samples, order: d.order, last: d.last };
  return `<div class="pan od" data-demo='${JSON.stringify(data).replace(/&/g, '&amp;').replace(/'/g, '&#39;').replace(/</g, '\\u003c')}'>
<div class="sm"><fieldset class="tabs"><legend class="sr">${d.pick}</legend>${d.samples.map((x, i) => `<label class="b"><input type="radio" name="d-sample" value="${i}"${i ? '' : ' checked'}><span>${x.tab}</span></label>`).join('')}</fieldset><span class="tag">${tag}</span></div>
<div class="od1"><div class="msg"><label class="b" for="d-msg">${d.label} <small class="r">${d.edit}</small></label><div class="bub"><div class="mir n" aria-hidden="true">${marked(s.text, o.marks)}</div><textarea id="d-msg" class="n" rows="4" spellcheck="false" autocomplete="off">${esc(s.text)}</textarea></div><p class="key" aria-hidden="true"><u class="ok">${d.key[0]}</u><u class="q">${d.key[1]}</u></p><p class="was" data-o="was" hidden></p></div>
<div class="ord"><div class="oh"><h3>${d.order} <span data-o="no">#${s.no}</span></h3><p data-o="who">${s.who}</p><p>${d.to} <b data-o="day">${when(o, w)}</b></p></div>
<p class="oc" aria-hidden="true">${d.cols.map((x) => `<span>${x}</span>`).join('')}</p><ul class="ol">${lines(o, w)}</ul>
<div class="ot"><span data-o="open">${openText(o, w)}</span><b><small>HK$</small><span data-o="total">${money(o.total)}</span></b></div></div></div>
<div class="prs">${papers(o, s, w, when(o, w))}</div>
<details class="mine"><summary>${d.own}</summary><p>${d.ownP}</p><div class="gt"><table><thead><tr>${d.ownCols.map((x) => `<th scope="col">${x}</th>`).join('')}</tr></thead><tbody>${goods.map((g, i) => `<tr data-g="${i}">${[['name', g.name], ['also', g.words.slice(1).join(k === 'en' ? ', ' : '、')], ['unit', g.unit], ['price', g.price], ['stock', g.stock], ['low', g.low]].map(([f, v], j) => `<td><input data-f="${f}" value="${esc(v)}"${j > 2 ? ' inputmode="numeric"' : ''} aria-label="${d.ownCols[j]}${k === 'en' ? ' ' : ''}${i + 1}"></td>`).join('')}</tr>`).join('')}</tbody></table></div></details>
<p class="sr" role="status" data-o="live"></p></div><noscript><p class="dm">${d.noscript}</p></noscript><p class="dm">${d.note}</p>`;
};
// characters the demo can print later, for the page's fonts
const later = (d) => { const w = d.w; const s = [...Object.values(w).flat(2).filter((x) => typeof x === 'string'), ...Object.values(d.goods).flat(), ...d.samples.map((x) => x.who + x.no), '0123456789,→+#$?'].join('').replace(/\|/g, ''); return `<p>${s}</p><b>${s}</b>`; };

export function render(t, x) {
  const { k, c, F } = x; const trail = [...under(c), ['systems', c.svc.systems[0]]]; const s = t.scope; const item = ([h, p]) => `<li><b>${h}</b>${p}</li>`;
  const body = `${top(x, { trail, name: t.name, line: t.line, lede: t.lede, acts: cta(c.ui.cta, '#enquiry') + cta(t.open, '#demo', 'g'), pic: 'orders', alt: t.alt })}
<div class="wt">${facts(x, t.facts)}</div>
<section class="sc" id="demo"><div class="w">${sh(t.demo.h, t.demo.p)}${demo(t.demo, k, c.ui.demo)}</div></section>
<div class="wt"><section class="sc"><div class="w inx"><div><h2>${br(s.h[0].replace('{system}', money(PRICES.system)))}</h2><ul class="ck">${s.yes.map(item).join('')}</ul></div><div class="add"><h2>${br(s.h[1])}</h2><ul class="ck">${s.more.map(item).join('')}</ul></div></div></section></div>
<section class="sc"><div class="w sp"><div><h2>${br(t.ready.h)}</h2></div><div><p>${t.ready.p}</p><p class="lk">${more(t.ready.more, href(k, 'blog') + 'odoo-zoho-custom-cost/')}</p><p class="lk">${more(s.more2, href(k, 'pricing'))}</p></div></div></section>
${faq(t.faqH, t.faq, t.faqMore, href(k, 'faq'))}
${reading(x, t.read, [2, 5, 7, 8, 30, 6])}
${enquiry(k, { T: F.form, names: c.svc, text: t.form, on: 'orders', after: `<p class="nx">${t.who}<a class="tx" href="${href(k, 'about')}">${t.whoLink}</a>${k === 'en' ? '.' : '。'}</p>` })}`;
  return { title: t.title, description: t.description, form: true, body, fonts: later(t.demo), crumbs: crumbs(x, trail, t.name),
    ld: [serviceLd(x, { name: t.name, description: t.description, type: 'Order management system development', key: 'system', url: abs(k, 'orders') }), faqLd(t.faq)] };
}
export const ready = ['zh-Hant', 'en', 'zh-Hans'];
