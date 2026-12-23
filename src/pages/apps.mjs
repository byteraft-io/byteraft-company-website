// App development. One stamp updates three screens: the customer’s, the shop’s and the office’s.
import { href, abs } from '../config.mjs';
import { faq, faqLd, enquiry, cta, sh, table, more, ar } from '../parts.mjs';
import { top, facts, reading, crumbs, serviceLd, under } from '../service.mjs';

export const route = 'apps';
export const css = ['apps'];
export const js = ['stamps'];

export const copy = {
  'zh-Hant': {
    title: 'App 開發公司 香港｜iOS 及 Android App，連同後台和上架｜Byteraft',
    description: '為香港公司開發 iOS 及 Android App：會員印花、預約、訂購和外勤工作，連同管理後台、上架和日後更新。帳戶以你公司名義開設，程式碼歸你所有。首次諮詢免費。',
    name: 'App 開發', line: '印花、訂購和外勤記錄，|都放進手機',
    lede: '一個 App 要正式運作，還需要後台、伺服器和上架。我們由設計做到上架，之後繼續負責更新。',
    open: '試用示範', alt: '三部手機：客人預先落單、客人的印花卡、店員加印花',
    facts: { price: { h: '價錢', how: '按畫面|和功能報價', p: '視乎畫面和功能的數量、是否需要管理後台，以及要連接哪些系統。' }, rows: [
      ['你會收到', 'iOS 和 Android 版本、管理後台、上架資料和全部程式碼。商店帳戶以你公司名義開設。'],
      ['我們需要', '客人或同事現在的做法、你們的會員或收費規則，以及公司標誌。'],
      ['時間取決於', '畫面和功能的數量，以及 Apple 和 Google 審核的進度。書面報價會附上時間表。']] },
    demo: { h: '加一個印花，|三個畫面一起更新', p: '客人看見的只是第一個畫面。做一個 App，店員和辦公室用的兩個畫面也要同時做好。按一下「加一個印花」試試。', sample: '示範', note: '示範資料，不會傳送或儲存。',
      a: { h: '客人的手機', shop: '示範茶室', card: '飲品印花卡', name: '陳太', n: '個印花', left: ['還差 ', ' 個就送一杯'], full: '可以換一杯了' },
      b: { h: '店員的手機', ask: '客人的電話號碼', tel: '0000 1111', found: ['陳太，', ' 個印花'], add: '加一個印花', use: '換領一杯', ok: '已記錄' },
      c: { h: '辦公室的電腦', day: '今日', sums: ['印花', '已換領'], cols: ['時間', '客人', '記錄', '店員'], add: '加 1 個', use: '換領一杯', staff: '阿文', rows: [['10:12', '何生', 'add'], ['10:05', '李小姐', 'use'], ['9:48', '陳太', 'add'], ['9:31', '黃小姐', 'add'], ['9:12', '張生', 'add'], ['8:55', '林太', 'use']], base: [23, 2] } },
    which: { h: '要做 App，|還是手機網站？', cols: ['手機網站', 'App'], rows: [
      ['多久用一次', '偶爾查看、預約一次', '客人或同事每星期都用'],
      ['網絡', '要有網絡才可以使用', '沒有訊號也可以記錄，有網絡時自動同步'],
      ['手機功能', '拍照、上載檔案，放上主畫面後收得到通知', '關上屏幕後仍可定位，連接藍牙設備'],
      ['更新', '改好就即時生效', '每次更新都要經 Apple 和 Google 審核'],
      ['費用', '較低', '較高，另有兩個商店的帳戶費用']],
      p: '每星期都用，而且有一步手機網站做不到，才值得做 App。否則先做手機網站，日後仍然可以加上 App。', more: '看網頁設計' },
    faqH: '做 App 之前，|客戶會問', faqMore: '全部常見問題',
    faq: [
      ['App Store 和 Google Play|的帳戶歸誰？', '建議以你公司名義開設。我們協助設定和上架，帳戶一直由你控制。'],
      ['原本的 App 由其他公司開發，|可以接手嗎？', '可以。我們會先檢查程式碼、伺服器和帳戶權限，再評估修改還是重做較合適。'],
      ['上線之後還有甚麼費用？', '主要是伺服器寄存、Apple 及 Google 的開發者帳戶費用，以及你選擇的保養服務。報價時會一併列出。'],
      ['可以先做一部分嗎？', '可以。先推出最多人用的一兩項功能，看過使用情況，再決定下一步加入甚麼。'],
    ],
    read: '相關文章',
    form: { hint: '例如：我們有兩間店，現在用紙印花卡，想改為用手機記錄，職員和客人都可以查。' },
  },
  en: {
    title: 'App Development Hong Kong | iOS and Android Apps | Byteraft',
    description: 'iOS and Android apps for Hong Kong firms: stamp cards, bookings, ordering and field work, with admin panel and store listing. Quoted by screen and feature.',
    name: 'App development', line: 'Stamp cards, orders and|field work, on the phone',
    lede: 'A working app also needs an admin panel, a server and a store listing. We take it from design to the stores, then keep it updated.',
    open: 'Try the demo', alt: 'Three phones: a customer ordering ahead, the customer’s stamp card, and a member of staff adding a stamp',
    facts: { price: { h: 'Price', how: 'Quoted by screen|and feature', p: 'It depends on the number of screens and features, on the need for an admin panel, and on which systems the app must connect to.' }, rows: [
      ['You get', 'iOS and Android versions, an admin panel, the store listing material and all the source code. The store accounts are opened in your company’s name.'],
      ['We need', 'How your customers or staff do it now, your membership or pricing rules, and your company logo.'],
      ['Time', 'Depends on the number of screens and features, and on how the Apple and Google reviews go. The written quote comes with a timetable.']] },
    demo: { h: 'Add one stamp,|three screens update', p: 'The customer only ever sees the first screen. Building an app means building the other two, for shop staff and for the office, at the same time. Press “Add a stamp” to try it.', sample: 'Demo', note: 'Sample data. Nothing is sent or stored.',
      a: { h: 'Customer’s phone', shop: 'Sample Tea House', card: 'Drinks card', name: 'Mrs Chan', n: 'of 10', left: ['', ' more for a free drink'], full: 'Ready for a free drink' },
      b: { h: 'Staff phone', ask: 'Customer’s number', tel: '0000 1111', found: ['Mrs Chan, ', ' of 10'], add: 'Add a stamp', use: 'Redeem', ok: 'Recorded' },
      c: { h: 'Office computer', day: 'Stamps', sums: ['stamps today', 'redeemed'], cols: ['Time', 'Customer', 'Entry', 'Staff'], add: '+1 stamp', use: 'Free drink', staff: 'Ah Man', rows: [['10:12', 'Mr Ho', 'add'], ['10:05', 'Ms Lee', 'use'], ['9:48', 'Mrs Chan', 'add'], ['9:31', 'Ms Wong', 'add'], ['9:12', 'Mr Cheung', 'add'], ['8:55', 'Mrs Lam', 'use']], base: [23, 2] } },
    which: { h: 'An app, or a|mobile website?', cols: ['Mobile website', 'App'], rows: [
      ['How often', 'Looked up now and then, or one booking', 'Customers or staff use it every week'],
      ['Network', 'Needs a connection to work', 'Records without a signal and syncs when the connection is back'],
      ['Phone features', 'Camera and file uploads, and notifications once it is on the home screen', 'Location with the screen off, Bluetooth devices'],
      ['Updates', 'Live as soon as the change is made', 'Every update goes through Apple and Google review'],
      ['Cost', 'Lower', 'Higher, plus the fees for two store accounts']],
      p: 'An app is worth building only if people use it every week and it does something a mobile website cannot. Otherwise start with the website. An app can still be added later.', more: 'See web design' },
    faqH: 'Before we build,|clients ask', faqMore: 'All questions',
    faq: [
      ['Who owns the App Store and Google&nbsp;Play&nbsp;accounts?', 'We recommend opening them in your company’s name. We help with the setup and the listing, and the accounts stay under your control.'],
      ['Another company built our app. Can&nbsp;you&nbsp;take&nbsp;it&nbsp;over?', 'Yes. We first check the code, the server and the account access, then judge whether changing it or rebuilding it makes more sense.'],
      ['What does it cost after&nbsp;launch?', 'Mainly server hosting, the Apple and Google developer account fees, and the maintenance plan you choose. The quote lists them all.'],
      ['Can we build part of it&nbsp;first?', 'Yes. Launch the one or two features most people will use, see how they are used, then decide what to add next.'],
    ],
    read: 'Related articles',
    form: { hint: 'For example: we have two shops and use paper stamp cards. We want to record stamps on a phone so that staff and customers can both check.' },
  },
};

const demo = (d, tag) => {
  const { a, b, c } = d; const n = 7; const data = { n, left: a.left, full: a.full, found: b.found, add: b.add, use: b.use, cAdd: c.add, cUse: c.use, staff: c.staff, name: a.name };
  const row = ([h, who, what]) => `<tr><td>${h}</td><td>${who}</td><td>${c[what]}</td><td>${c.staff}</td></tr>`;
  return `<div class="ap3" data-stamps='${JSON.stringify(data).replace(/'/g, '&#39;')}'>
<div><h3 class="r">${a.h}</h3><div class="ph"><p class="n0">${a.shop}</p><p class="n1 b">${a.name}</p><div class="crd"><b>${a.card}</b><ol class="ca">${Array.from({ length: 10 }, (_, i) => `<li${i < n ? ' class="on"' : ''}></li>`).join('')}</ol></div><p class="n2"><b data-n>${n}</b> ${a.n}</p><p class="n0" data-left>${a.left[0]}${10 - n}${a.left[1]}</p></div></div>
<div><h3 class="r">${b.h}</h3><div class="ph"><p class="n0">${b.ask}</p><p class="tel b">${b.tel}</p><p class="n3 b" data-found>${b.found[0]}${n}${b.found[1]}</p><p class="kp b" aria-hidden="true">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => `<i>${i}</i>`).join('')}</p><button type="button" class="btn" data-put><span>${b.add}</span><span>+1</span></button></div></div>
<div class="ofc"><h3 class="r">${c.h}</h3><div class="pan"><p class="sum"><span><b data-a>${c.base[0]}</b>${c.sums[0]}</span><span><b data-b>${c.base[1]}</b>${c.sums[1]}</span><i class="tag">${tag}</i></p><table><thead><tr>${c.cols.map((x) => `<th scope="col">${x}</th>`).join('')}</tr></thead><tbody data-log>${c.rows.map(row).join('')}</tbody></table></div></div></div><p class="dm">${d.note}</p>`;
};
export function render(t, x) {
  const { k, c, F } = x; const w = t.which;
  const body = `${top(x, { trail: under(c), name: t.name, line: t.line, lede: t.lede, acts: cta(c.ui.cta, '#enquiry') + cta(t.open, '#demo', 'g'), pic: 'apps', alt: t.alt })}
<div class="wt">${facts(x, t.facts)}</div>
<section class="sc" id="demo"><div class="w">${sh(t.demo.h, t.demo.p)}${demo(t.demo, t.demo.sample)}</div></section>
<div class="wt"><section class="sc"><div class="w">${sh(w.h, w.p)}${table(['', ...w.cols], w.rows, { up: 2 })}<p class="af">${more(w.more, href(k, 'web'))}</p></div></section></div>
${faq(t.faqH, t.faq, t.faqMore, href(k, 'faq'))}
${reading(x, t.read, [25, 26, 27])}
${enquiry(k, { T: F.form, names: c.svc, text: t.form, on: 'apps' })}`;
  const z = t.demo;
  return { title: t.title, description: t.description, form: true, body, fonts: `<p>${z.a.full}${z.c.add}${z.c.use}${z.c.staff}0123456789:</p><b>${z.b.use}${z.b.found.join('')}→+0123456789</b>`, crumbs: crumbs(x, under(c), t.name), ld: [serviceLd(x, { name: t.name, description: t.description, type: 'Mobile app development', url: abs(k, 'apps') }), faqLd(t.faq)] };
}
export const ready = ['zh-Hant', 'en', 'zh-Hans'];
