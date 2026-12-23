// Customer management system: one customer's record in three trades and what each member of staff may see of it, when a
// ready-made product or a spreadsheet will do, and the first month after moving from Excel.
import { href, abs } from '../config.mjs';
import { br } from '../lib/html.mjs';
import { faq, faqLd, enquiry, cta, more, sh, table } from '../parts.mjs';
import { top, facts, reading, crumbs, serviceLd, under } from '../service.mjs';

export const route = 'crm';
export const css = ['crm'];

// In a record, the last value of a line lists the roles (by their place in `who`) that do not see it.
export const copy = {
  'zh-Hant': {
    title: '客戶管理系統 香港｜按公司流程訂造 CRM｜Byteraft',
    description: '為香港公司訂造客戶管理系統（CRM）：每位客戶的查詢、報價、預約和收費記在同一頁，換了同事也接得上，各人看到甚麼由你決定。按流程書面報價，程式碼歸你所有。',
    name: '客戶管理系統', line: '換了同事跟進，|不用從頭問起',
    lede: '客戶的電話在同事的手機，報價在電郵，上次談到哪裏只有本人記得。我們按你公司的做法訂造 CRM（客戶關係管理系統），把查詢、報價、預約和收費記在同一位客戶名下。',
    open: '試用示範', alt: '手提電腦上是補習社一位學生的紀錄和跟進經過，手機上是今日要跟進的名單',
    facts: { price: { h: '價錢', how: '按流程報價', p: '視乎每位客戶要記多少項資料、跟進分幾步、有幾類用戶、要連接哪些軟件，以及舊名單有多少。首次諮詢免費。' }, rows: [
      ['你會收到', '可以試用的畫面設計、按流程驗收的系統、同事各自的登入帳戶、全部程式碼、使用說明，以及同事培訓。'],
      ['我們需要', '現在的客戶名單（可先刪去姓名和電話）、由查詢到成交的每一步，以及誰負責跟進、誰只需要查看。'],
      ['時間取決於', '步驟和用戶類別有多少、要連接哪些軟件，以及舊名單是否整齊。書面報價會附上時間表。']] },
    rec: {
      h: '同一位客戶，|誰看到甚麼', p: '先選行業，再選誰在看。三位客戶和所有數字都是虛構的，正式的系統按你公司的分工設定。',
      pick: '選一個行業', who: '誰在看', log: '跟進紀錄', next: '下一步', no: '這個職位看不到',
      list: [
        { tab: '補習社', name: '陳同學', sub: '中二', who: ['負責人', '文員', '導師'],
          rows: [['家長電話', '0000 2222', '2'], ['班別', '中二數學，星期三 17:30', ''], ['出席', '最近 8 堂，缺席 1 堂', ''], ['學費', '1 月未交，HK$1,800', '2'], ['學習紀錄', '應用題較弱，已加練習', '1']],
          next: ['12 月 28 日', '提醒家長交 1 月學費', '2'], log: [['12 月 9 日', '電話', '家長想改時間，|已轉到星期三 17:30', ''], ['12 月 2 日', '課堂', '測驗 62 分，應用題要多練習', '1'], ['9 月 3 日', '上門', '試堂一次，報讀中二數學', '']] },
        { tab: '診所', name: '李先生', sub: '物理治療', who: ['負責人', '接待處', '治療師'],
          rows: [['電話', '0000 3333', '2'], ['療程', '一套 10 次，已用 6 次', ''], ['下次預約', '12 月 29 日 11:00', ''], ['收費', '療程已付清，HK$6,800', '2'], ['治療紀錄', '右膝，上落樓梯已不痛', '1']],
          next: ['1 月 12 日', '第 9 次到診，問他是否續療程', ''], log: [['12 月 22 日', '到診', '第 6 次，上落樓梯已不痛', '1'], ['12 月 15 日', 'WhatsApp', '由 10:00 改為 11:00', ''], ['11 月 10 日', '電話', '由醫生轉介，查詢收費', '']] },
        { tab: '批發公司', name: '樣本冰室', sub: '深水埗', who: ['負責人', '營業員', '倉務員'],
          rows: [['聯絡人', '張太，0000 4444', ''], ['送貨', '上午 11 時前', ''], ['客戶價', '檸檬茶每箱 HK$75', '2'], ['未付款項', '月結 30 日，尚欠 HK$3,240', '2'], ['毛利', '約 18%', '1 2']],
          next: ['12 月 30 日', '寄出新一年的價目表', '2'], log: [['12 月 21 日', '送貨', '檸檬茶 30 箱，張太簽收', ''], ['12 月 14 日', 'WhatsApp', '想試豆漿，要兩包樣辦', ''], ['10 月 6 日', '到訪', '新店開業，每星期落單兩次', '']] },
      ],
    },
    need: { h: '先看看|要不要訂造', p: '以下三種情況，只有最後一種值得付開發費。', cols: ['你的情況', '適合用', '怎樣開始'], rows: [
      ['一兩個人跟進，|客戶一二百位', '共用的 Excel', '加上「負責同事」「最近一次聯絡」「下次跟進日期」三欄，每星期按日期排序一次。'],
      ['幾位同事跟進，|步驟簡單', '現成的 CRM', '按人數付月費。先由兩位同事試用兩星期，就知道合不合用。'],
      ['客戶紀錄離不開|預約、學費或訂單', '訂造的系統', '先試現成 CRM 的自設資料類別。如果同一筆資料仍要在兩套系統各輸入一次，就值得訂造。']],
    more: '現成 CRM 用三年要多少錢' },
    first: { h: '由 Excel 轉過去，|頭一個月這樣做', p: '同事肯天天填，系統才有用，所以開始時要求得很少。', items: [
      ['整理名單', '合併重複的客戶，把電話、公司名稱和聯絡人分成不同的欄。只搬近兩三年有往來的，較舊的留在原有檔案。'],
      ['兩位同事先用', '放進手上正在跟進的二三十位客戶，用足兩星期。欄目太多、次序不順，都在這時候修改。'],
      ['全公司只填三樣', '客戶是誰、談到哪一步、下次何時跟進。大家習慣了，再加其他欄目。']] },
    faqH: '開發之前，|客戶會問', faqMore: '全部常見問題',
    faq: [
      ['同事用自己手機的 |WhatsApp 談生意，|系統收得到嗎？', '收不到。能夠接上系統的，只有以公司號碼向 Meta 登記的 WhatsApp Business，訊息費由 WhatsApp 另外收取。私人手機上的對話，要由同事把結果寫進客戶紀錄。'],
      ['同事離職，|會不會帶走客戶資料？', '停用離職同事的帳戶之後，紀錄仍然留在公司，接手的同事看得到談過甚麼、報過甚麼價。誰可以匯出名單，開發前由你決定。已經抄進私人手機的資料，系統就管不到。'],
      ['可以連接會計軟件|或網上預約嗎？', '視乎對方有沒有提供連接方法（API）。我們會在報價之前查清楚，連接的部分逐項列明價錢。'],
      ['客戶的個人資料|放在哪裏？', '一般放在雲端伺服器，設有權限控制、加密連線和定期備份，也可以放在你公司自己的伺服器。開發之前會一起訂明收集哪些資料、保留多久。如果涉及病歷等敏感資料，建議同時徵詢律師。'],
      ['日後不再用你們，|資料拿得回來嗎？', '可以。客戶資料屬於你公司，隨時可以匯出。付清款項之後，程式碼也歸你所有，可以交給其他公司接手。'],
    ],
    read: '相關文章',
    form: { hint: '例如：補習社有三位職員，學生名單在 Excel，學費記在簿上，每個月都要逐個查誰未交。' },
  },
  en: {
    title: 'Customer Management System (CRM) Hong Kong | Byteraft',
    description: 'Custom CRM for Hong Kong companies: enquiries, quotes, bookings and payments on one customer record, and you decide who sees what. Quoted in writing by workflow.',
    name: 'Customer management', line: 'A colleague takes over|without starting again',
    lede: 'Phone numbers are on one colleague’s phone, quotes are in another’s email, and only the person who spoke to the customer remembers what was said. We build a CRM around the way your company works, so enquiries, quotes, bookings and payments are kept under one customer.',
    open: 'Try the demo', alt: 'A tutorial centre’s record of one student on a laptop, and the list of today’s follow-ups on a phone',
    facts: { price: { h: 'Price', how: 'Quoted by workflow', p: 'It depends on how much you record for each customer, how many steps a follow-up has, how many kinds of user there are, which software must be connected and how long the old list is. The first consultation is free.' }, rows: [
      ['You get', 'Screen designs you can try, a system accepted workflow by workflow, a login for each member of staff, all the source code, a user guide and training for your staff.'],
      ['We need', 'The customer list you use now (names and phone numbers can be removed first), every step from enquiry to sale, and who follows up and who only looks things up.'],
      ['Time', 'Depends on the number of steps and kinds of user, the software to connect and how tidy the old list is. The written quote comes with a timetable.']] },
    rec: {
      h: 'One customer,|who sees what', p: 'Choose a trade, then choose who is looking. All three customers and every figure are invented. Your own system follows the way your staff divide the work.',
      pick: 'Choose a trade', who: 'Who is looking', log: 'Follow-ups', next: 'Next step', no: 'Not shown to this role',
      list: [
        { tab: 'Tutorial centre', name: 'C. Y. Chan', sub: 'Form 2', who: ['Owner', 'Office clerk', 'Tutor'],
          rows: [['Parent’s phone', '0000 2222', '2'], ['Class', 'Form 2 maths, Wednesday 17:30', ''], ['Attendance', 'Missed 1 of the last 8', ''], ['Fee', 'January unpaid, HK$1,800', '2'], ['Progress', 'Word problems weak, extra practice given', '1']],
          next: ['28 December', 'Remind the parent about January’s fee', '2'], log: [['9 December', 'Phone', 'Parent asked for a later class. |Moved to Wednesday 17:30', ''], ['2 December', 'In class', 'Test: 62. Word problems need more practice', '1'], ['3 September', 'Walk-in', 'One trial class, then joined Form 2 maths', '']] },
        { tab: 'Clinic', name: 'Mr Lee', sub: 'Physiotherapy', who: ['Owner', 'Front desk', 'Therapist'],
          rows: [['Phone', '0000 3333', '2'], ['Course', '10 sessions, 6 used', ''], ['Next visit', '29 December, 11:00', ''], ['Payment', 'Course paid in full, HK$6,800', '2'], ['Treatment', 'Right knee. Stairs no longer hurt', '1']],
          next: ['12 January', 'Session 9: ask about another course', ''], log: [['22 December', 'Visit', 'Session 6. Stairs no longer hurt', '1'], ['15 December', 'WhatsApp', 'Moved from 10:00 to 11:00', ''], ['10 November', 'Phone', 'Referred by his doctor, asked about prices', '']] },
        { tab: 'Wholesaler', name: 'Sample Café', sub: 'Sham Shui Po', who: ['Owner', 'Sales', 'Warehouse'],
          rows: [['Contact', 'Mrs Cheung, 0000 4444', ''], ['Delivery', 'Before 11:00', ''], ['Customer price', 'Lemon tea HK$75 a carton', '2'], ['Owing', '30-day account, HK$3,240 due', '2'], ['Margin', 'About 18%', '1 2']],
          next: ['30 December', 'Send next year’s price list', '2'], log: [['21 December', 'Delivery', 'Lemon tea, 30 cartons, signed by Mrs Cheung', ''], ['14 December', 'WhatsApp', 'Wants to try soy milk, two sample packs', ''], ['6 October', 'Visit', 'New shop, orders twice a week', '']] },
      ],
    },
    need: { h: 'Do you need|one built?', p: 'Of these three, only the last is worth paying a developer for.', cols: ['Your situation', 'What fits', 'How to start'], rows: [
      ['One or two people,|up to 200 customers', 'A shared Excel file', 'Add three columns, “handled by”, “last contact” and “next follow-up”, and sort by date once a week.'],
      ['Several people,|simple steps', 'A ready-made CRM', 'You pay monthly for each user. Two colleagues trying it for two weeks will show you whether it fits.'],
      ['Records tied to|bookings, fees or orders', 'One built for you', 'Try a ready-made CRM’s own custom record types first. If the same details still have to be typed into two systems, a custom one is worth pricing.']],
    more: 'What ready-made CRMs cost' },
    first: { h: 'Leaving Excel:|the first month', p: 'A CRM is only as good as what staff type in every day, so ask for very little at first.', items: [
      ['Tidy the list', 'Merge duplicate customers and put phone numbers, company names and contacts in separate columns. Move only those you dealt with in the last two or three years, and leave the rest in the old file.'],
      ['Two people use it', 'They put in the twenty or thirty customers they are working on and use it for two full weeks. Too many boxes, steps in the wrong order: this is when we change them.'],
      ['Everyone fills in three things', 'Who the customer is, how far things have got, and when to follow up. Add the other boxes once that has become a habit.']] },
    faqH: 'Before we build,|clients ask', faqMore: 'All questions',
    faq: [
      ['Staff talk to customers on WhatsApp on their own phones. Can&nbsp;the&nbsp;system&nbsp;collect&nbsp;that?', 'No. Only a WhatsApp Business account registered with Meta on a company number can be connected, and WhatsApp charges for messages separately. What was agreed on a private phone has to be written into the customer record by the person who agreed it.'],
      ['Will someone who leaves |take our customer list?', 'Once their login is closed, the record stays with the company, and whoever takes over can see what was discussed and quoted. You decide before we build who may export the list. The system has no control over details already copied to a private phone.'],
      ['Can it connect to our accounting software or online&nbsp;bookings?', 'That depends on whether the other side offers an interface (API). We find out before we quote, and each connection has its own price in the quotation.'],
      ['Where is our customers’ personal&nbsp;data&nbsp;kept?', 'Usually on a cloud server with access controls, encrypted connections and regular backups, or on your own company server. Before we build, we agree with you what is collected and how long it is kept. For sensitive data such as medical records, speak to a lawyer as well.'],
      ['If we stop working with you, do we get our&nbsp;data&nbsp;back?', 'Yes. The customer data belongs to your company and can be exported at any time. Once you have paid in full, the code is yours too, and another company can take it over.'],
    ],
    read: 'Related articles',
    form: { hint: 'For example: our tutorial centre has three staff. The student list is in Excel, fees are written in a book, and every month we check one by one who has not paid.' },
  },
};

const lock = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>';
/** The record works without a script: which trade is open and what the chosen role sees follows from the radio buttons (crm.css). */
const record = (r, tag) => {
  const off = (x) => (x ? x.split(' ').map((n) => ' x' + n).join('') : ''); const no = `<span class="hid">${lock}${r.no}</span>`;
  const tabs = (name, legend, items, cls, on = 0) => `<fieldset class="tabs ${cls}"><legend${cls === 'who' ? '' : ' class="sr"'}>${legend}</legend>${items.map((x, i) => `<label class="b"><input type="radio" class="c${i}" name="${name}" value="${i}"${i === on ? ' checked' : ''}><span>${x}</span></label>`).join('')}</fieldset>`;
  return `<div class="pan rec"><div class="sm">${tabs('r-trade', r.pick, r.list.map((x) => x.tab), 'trade')}<span class="tag">${tag}</span></div>
${r.list.map((x, i) => `<div class="one p${i}">${tabs('r-who-' + i, r.who, x.who, 'who', 1)}
<div class="me"><h3>${x.name} <small class="r">${x.sub}</small></h3><dl>${x.rows.map(([a, b, h]) => `<div class="l${off(h)}"><dt>${a}</dt><dd><span class="v b">${b}</span>${h ? no : ''}</dd></div>`).join('')}</dl></div>
<div class="did"><h4>${r.log}</h4><div class="nx${off(x.next[2])}"><p>${r.next}<span>${x.next[0]}</span></p><p class="v b">${x.next[1]}</p>${x.next[2] ? no : ''}</div>
<ol>${x.log.map(([d, by, what, h]) => `<li class="l${off(h)}"><p>${d}<span>${by}</span></p><p class="v">${br(what)}</p>${h ? no : ''}</li>`).join('')}</ol></div></div>`).join('\n')}</div>`;
};

export function render(t, x) {
  const { k, c, F } = x; const n = t.need; const trail = [...under(c), ['systems', c.svc.systems[0]]]; const crm = x.posts.find((p) => p.no === 3);
  const body = `${top(x, { trail, name: t.name, line: t.line, lede: t.lede, acts: cta(c.ui.cta, '#enquiry') + cta(t.open, '#record', 'g'), pic: 'crm', alt: t.alt })}
<div class="wt">${facts(x, t.facts)}</div>
<section class="sc" id="record"><div class="w">${sh(t.rec.h, t.rec.p)}${record(t.rec, c.ui.demo)}</div></section>
<div class="wt"><section class="sc"><div class="w">${sh(n.h, n.p)}${table(n.cols, n.rows.map(([a, b, p]) => [a, `<b class="alt">${b}</b>`, p]), { cls: 'need' })}${crm && !crm.soon ? `<p class="af">${more(n.more, href(k, 'blog') + crm.slug + '/')}</p>` : ''}</div></section></div>
<section class="or"><div class="w">${sh(t.first.h, t.first.p)}<ol class="st st3">${t.first.items.map(([h, p]) => `<li><h3>${h}</h3>${p}</li>`).join('')}</ol></div></section>
${faq(t.faqH, t.faq, t.faqMore, href(k, 'faq'))}
${reading(x, t.read, [3, 9, 11])}
${enquiry(k, { T: F.form, names: c.svc, text: t.form, on: 'crm' })}`;
  return { title: t.title, description: t.description, form: true, body, crumbs: crumbs(x, trail, t.name), ld: [serviceLd(x, { name: t.name, description: t.description, type: 'Custom CRM development', url: abs(k, 'crm') }), faqLd(t.faq)] };
}
export const ready = ['zh-Hant', 'en', 'zh-Hans'];
