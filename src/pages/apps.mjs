// App development. The form: a stamp card, ten rounds across the page, two of them written in because the card was at home.
// Below it, one stamp on three screens (customer, shop, office): the part of an app that nobody asks about.
import { href, abs } from '../config.mjs';
import { br, kp } from '../lib/html.mjs';
import { penSvg as p } from '../lib/pen.mjs';
import { ask, faqLd, enquiry, cta } from '../parts.mjs';
import { facts, strip, reading, crumbs, serviceLd } from '../service.mjs';

export const route = 'apps';
export const css = ['service', 'apps'];
export const js = ['stamps'];

export const copy = {
  'zh-Hant': {
    title: 'App 開發公司 香港｜iOS 及 Android App，連同後台和上架｜Byteraft',
    description: '為香港公司開發 iOS 及 Android App：會員印花、預約、訂購和外勤工作，連同管理後台、上架和日後更新。帳戶以你公司名義開設，程式碼歸你所有。首次諮詢免費。',
    name: 'App 開發', line: '印花、訂購和外勤記錄，|都放進手機',
    lede: '一個 App 要正式運作，還需要後台、伺服器和上架。我們由設計做到上架，之後繼續負責更新。',
    card: { title: '印花卡', shop: '示範茶室', rule: '集齊 10 個送一杯', terms: '每杯飲品蓋一個印，遺失不補。', mark: '印', add: '補', memo: '上次沒帶卡，補兩個', free: '送一杯', aria: '樣本印花卡，十格。五格蓋了印，兩格由店員手寫補上，旁邊寫着上次沒帶卡，補兩個，後面有一個紅色問號。', out: ['陳太', '7 個印花', '尚欠 3 個'], small: '不用帶卡，報電話號碼就可以', link: '看印花怎樣在三個畫面同時更新' },
    facts: { price: { h: '價錢', how: '按畫面和功能報價', p: '視乎畫面和功能的數量、是否需要管理後台，以及要連接哪些系統。' }, rows: [
      ['你會收到', 'iOS 和 Android 版本、管理後台、上架資料和全部程式碼。商店帳戶以你公司名義開設。'],
      ['我們需要', '客人或同事現在的做法、你們的會員或收費規則，以及公司標誌。'],
      ['時間取決於', '畫面和功能的數量，以及 Apple 和 Google 審核的進度。書面報價會附上時間表。']] },
    demo: { h: '加一個印花，|三個畫面一起更新', p: '客人看見的只是第一個畫面。做一個 App，店員和辦公室用的兩個畫面也要同時做好。按一下「加一個印花」試試。', sample: '示範', note: '示範資料，不會傳送或儲存。',
      a: { h: '客人的手機', name: '陳太', n: '個印花', left: ['還差 ', ' 個就送一杯'], full: '可以換一杯了' },
      b: { h: '店員的手機', ask: '客人的電話號碼', tel: '0000 1111', found: ['陳太，', ' 個印花'], add: '加一個印花', use: '換領一杯', ok: '已記錄' },
      c: { h: '辦公室的電腦', day: '今日', sums: ['印花', '已換領'], cols: ['時間', '客人', '記錄', '店員'], add: '加 1 個', use: '換領一杯', staff: '阿文', rows: [['10:12', '何生', 'add'], ['10:05', '李小姐', 'use'], ['9:48', '陳太', 'add']], base: [23, 2] } },
    which: { h: '要做 App，|還是手機網站？', cols: ['手機網站', 'App'], rows: [
      ['多久用一次', '偶爾查看、預約一次', '客人或同事每星期都用'],
      ['網絡', '要有網絡才可以使用', '沒有訊號也可以記錄，有網絡時自動同步'],
      ['手機功能', '拍照、上載檔案', '背景定位、連接藍牙設備、隨時推送通知'],
      ['更新', '改好就即時生效', '每次更新都要經 Apple 和 Google 審核'],
      ['費用', '較低', '較高，另有兩個商店的帳戶費用']],
      p: '右邊有兩項或以上是你需要的，才值得做 App。否則先做手機網站，日後仍然可以加上 App。', more: '看網頁設計' },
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
    name: 'App development', line: 'Stamp cards, orders and|field work, on the phone', size: [150, 46],
    lede: 'A working app also needs an admin panel, a server and a store listing. We take it from design to the stores, then keep it updated.',
    card: { title: 'Stamp card', shop: 'Demo Tea Room', rule: 'Collect 10, get 1 free', terms: 'One stamp per drink. Lost cards are not replaced.', mark: 'TEA', add: '+1', memo: 'no card last time, +2', free: 'Free', aria: 'Sample stamp card with ten circles. Five are stamped and two are written in by hand by the staff. A note beside them says no card last time, plus two, with a red question mark after it.', out: ['Mrs Chan', '7 stamps', '3 to go'], small: 'No card needed. Just give your phone number', link: 'See one stamp update three screens' },
    facts: { price: { h: 'Price', how: 'Quoted by screen and&nbsp;feature', p: 'It depends on the number of screens and features, on the need for an admin panel, and on which systems the app must connect to.' }, rows: [
      ['You get', 'iOS and Android versions, an admin panel, the store listing material and all the source code. The store accounts are opened in your company’s name.'],
      ['We need', 'How your customers or staff do it now, your membership or pricing rules, and your company logo.'],
      ['Time', 'Depends on the number of screens and features, and on how the Apple and Google reviews go. The written quote comes with a timetable.']] },
    demo: { h: 'Add one stamp,|three&nbsp;screens&nbsp;update', p: 'The customer only ever sees the first screen. Building an app means building the other two, for shop staff and for the office, at the same time. Press “Add a stamp” to try it.', sample: 'Demo', note: 'Sample data. Nothing is sent or stored.',
      a: { h: 'Customer’s phone', name: 'Mrs Chan', n: 'of 10', left: ['', ' more for a free drink'], full: 'Ready for a free drink' },
      b: { h: 'Staff phone', ask: 'Customer’s number', tel: '0000 1111', found: ['Mrs Chan, ', ' of 10'], add: 'Add a stamp', use: 'Redeem', ok: 'Recorded' },
      c: { h: 'Office computer', day: 'Stamps', sums: ['today', 'Redeemed'], cols: ['Time', 'Customer', 'Entry', 'Staff'], add: '+1 stamp', use: 'Free drink', staff: 'Ah Man', rows: [['10:12', 'Mr Ho', 'add'], ['10:05', 'Ms Lee', 'use'], ['9:48', 'Mrs Chan', 'add']], base: [23, 2] } },
    which: { h: 'An app, or a|mobile website?', cols: ['Mobile website', 'App'], rows: [
      ['How often', 'Looked up now and then, or one booking', 'Customers or staff use it every week'],
      ['Network', 'Needs a connection to work', 'Records without a signal and syncs when the connection is back'],
      ['Phone features', 'Camera, file uploads', 'Background location, Bluetooth devices, push notifications at any time'],
      ['Updates', 'Live as soon as the change is made', 'Every update goes through Apple and Google review'],
      ['Cost', 'Lower', 'Higher, plus the fees for two store accounts']],
      p: 'An app is worth building only if you need two or more of the items on the right. Otherwise start with a mobile website. An app can still be added later.', more: 'See web design' },
    faqH: 'Before we build,|clients&nbsp;ask', faqMore: 'All questions',
    faq: [
      ['Who owns the App Store and Google&nbsp;Play&nbsp;accounts?', 'We recommend opening them in your company’s name. We help with the setup and the listing, and the accounts stay under your control.'],
      ['Another company built our app. Can&nbsp;you&nbsp;take&nbsp;it&nbsp;over?', 'Yes. We first check the code, the server and the account access, then judge whether changing it or rebuilding it makes more sense.'],
      ['What does it cost after&nbsp;launch?', 'Mainly server hosting, the Apple and Google developer account fees, and the maintenance plan you choose. The quote lists them all.'],
      ['Can we build part of it&nbsp;first?', 'Yes. Launch the one or two features most people will use, see how they are used, then decide what to add next.'],
    ],
    read: 'Related articles',
    form: { hint: 'For example: we have two shops and use paper stamp cards. We want to record stamps on a phone so that staff and customers can both check.' },
  },
  // Simplified: the handwriting font has no 补, 带 or 两
  'zh-Hans': { card: { add: '加', memo: '上次忘了卡，加二个', out: { 2: '还差 3 个' }, aria: '样本集章卡，十格。五格盖了章，两格由店员手写加上，旁边写着上次忘了卡，加二个，后面有一个红色问号。' } },
};

const D = (x, y, size, s, o = '') => `<text class="d" x="${x}" y="${y}" font-size="${size}"${o}>${s}</text>`; const MID = ' text-anchor="middle"'; const END = ' text-anchor="end"';
// every stamp lands a little off its circle
const OFF = [[3, -4, -7], [-4, 2, 5], [2, 4, -3], [-2, -3, 9], [5, 1, -5]];
const stampAt = (t, x, y, r, i) => { const [a, b, c] = OFF[i]; const q = r / 60; return `<g transform="translate(${x + a * q} ${y + b * q}) rotate(${c})"><circle r="${r * .93}" fill="#cf0a1e"/><circle r="${r * .8}" fill="none" stroke="#ffb0c2" stroke-width="${2.4 * q}"/><text class="d inv" y="${r * (t.mark.length > 1 ? .2 : .36)}" font-size="${r * (t.mark.length > 1 ? .58 : 1.02)}"${MID}>${t.mark}</text></g>`; };
// English: the shop name starts further right, and the note is longer, so it is written smaller ([shop x, note x, note size, phone note size])
const PLACE = { zh: [212, 700, 72, 45, .62], en: [300, 696, 80, 41, .44] };
const card = (t, k) => {
  const at = PLACE[k === 'en' ? 'en' : 'zh'];
  const row = (xs, y, r, from) => xs.map((x, j) => { const i = from + j; return `<circle class="l" cx="${x}" cy="${y}" r="${r}"/>${i < 5 ? stampAt(t, x, y, r, i) : i < 7 ? p(x - r * at[4], y + r * .46, r * 1.36, t.add) : i === 9 ? `<text class="d" x="${x}" y="${y + r * .16}" font-size="${r * .46}"${MID}>${t.free}</text>` : `<text class="d" x="${x}" y="${y + r * .16}" font-size="${r * .46}"${MID}>${i + 1}</text>`}`; }).join('');
  const wide = `<svg class="wide" viewBox="0 0 1440 292" aria-hidden="true">${D(44, 42, 27, t.title, ' letter-spacing="8"')}${D(at[0], 41, 24, t.shop)}${D(1396, 41, 25, t.rule, END)}<path class="L" d="M0 62H1440"/>${row(Array.from({ length: 10 }, (_, i) => 104 + i * 137), 146, 60, 0)}
<text x="44" y="258" font-size="22">${t.terms}</text>${p(at[1], 274, at[2], t.memo)}${p(1262, 278, 88, '?', { cls: 'r' })}<path class="rl" style="stroke-width:5" d="M704 283C850 275 1040 289 1222 280"/></svg>`;
  const phone = `<svg class="phone" viewBox="0 0 390 262" aria-hidden="true">${D(18, 28, 19, t.title, ' letter-spacing="5"')}${D(372, 27, 17, t.rule, END)}<path class="L" d="M0 41H390"/>${row([48, 121.5, 195, 268.5, 342], 82, 33, 0)}${row([48, 121.5, 195, 268.5, 342], 160, 33, 5)}
${p(16, 241, at[3], t.memo)}${p(347, 246, 58, '?', { cls: 'r' })}<path class="rl" d="M20 250C110 244 230 254 334 247"/></svg>`;
  return `<div class="stc" role="img" aria-label="${t.aria}">${wide}${phone}</div><a class="tally sys" href="#screens">${t.out.map((s) => `<b>${s}</b>`).join('')}<small>${kp(t.small)}</small><span class="sr">${t.link}</span></a>`;
};

export function render(t, x) {
  const { k, c, F } = x; const f = F.form; const d = t.demo; const w = t.which; const N = 7;
  const line = ([time, who, what], extra = '') => `<tr${extra}><td>${time}</td><td>${who}</td><td>${d.c[what]}</td><td>${d.c.staff}</td></tr>`;
  const body = `<div class="atop"><section class="top"><nav class="crumb" aria-label="${c.ui.crumbs}"><ol><li><a href="${href(k, 'home')}">${c.ui.home}</a></li><li aria-current="page">${t.name}</li></ol><b class="smp">${c.ui.sample}</b></nav>
<h1 style="--d:${(t.size || [190])[0]};--p:${(t.size || [0, 86])[1]}">${br(t.name)}${k === 'en' ? ' ' : ''}<small>${k === 'en' ? t.line.split('|').map((s) => `<span class="ln">${s}</span>`).join(' ') : br(t.line)}</small></h1></section>${card(t.card, k)}</div>
${strip(t.lede, c.ui.cta)}
${facts(x, t.facts)}
<section class="scr" id="screens"><div class="sh"><h2>${br(d.h)}</h2><div><b class="smp">${d.sample}</b><p>${d.p}</p></div></div>
<div class="three" data-stamps='${JSON.stringify({ n: N, left: d.a.left, full: d.a.full, found: d.b.found, add: d.b.add, use: d.b.use, ok: d.b.ok, cAdd: d.c.add, cUse: d.c.use, name: d.a.name, staff: d.c.staff })}'>
<div class="ca"><h3 class="lab">${d.a.h}</h3><p class="nm d">${d.a.name}</p><p class="big"><span data-n>${N}</span><small>${d.a.n}</small></p><ul aria-hidden="true">${Array.from({ length: 10 }, (_, i) => `<li${i < N ? ' class="on"' : ''}></li>`).join('')}</ul><p class="left" data-left>${d.a.left[0]}${10 - N}${d.a.left[1]}</p></div>
<div class="cb sys"><h3>${d.b.h}</h3><p class="tel"><small>${d.b.ask}</small>${d.b.tel}</p><p class="fd" data-found role="status">${d.b.found[0]}${N}${d.b.found[1]}</p><button type="button" class="put" data-put><span>${d.b.add}</span><i aria-hidden="true">+1</i></button></div>
<div class="cc"><h3 class="lab">${d.c.h}</h3><dl><div><dt class="d">${d.c.day}${k === 'en' ? ' ' : ''}${d.c.sums[0]}</dt><dd data-a>${d.c.base[0]}</dd></div><div><dt class="d">${d.c.sums[1]}</dt><dd data-b>${d.c.base[1]}</dd></div></dl><table><thead><tr>${d.c.cols.map((h) => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody data-log>${d.c.rows.map((r) => line(r)).join('')}</tbody></table></div></div><p class="fnote">${d.note}</p></section>
<section class="aw"><h2>${br(w.h)}</h2><table><thead><tr><td></td>${w.cols.map((h) => `<th scope="col" class="d">${h}</th>`).join('')}</tr></thead><tbody>${w.rows.map(([h, a, b]) => `<tr><th scope="row" class="d">${h}</th><td>${a}</td><td>${b}</td></tr>`).join('')}</tbody></table><div class="so"><p>${w.p}</p>${cta(w.more, href(k, 'web'))}</div></section>
${ask(t.faqH, t.faq, t.faqMore, href(k, 'faq'))}
${reading(x, t.read, [25, 26, 27])}
${enquiry(k, { T: f, title: f.slip[0], titleEn: f.slip[1], names: c.svc, text: t.form, on: ['apps'] })}`;
  return { title: t.title, description: t.description, paper: 'white', form: true, body, fonts: `<p class="sys">${d.b.ok}${d.b.use}0123456789</p><p>${d.a.full}</p><p class="d">0123456789</p>`, crumbs: crumbs(x, [], t.name), ld: [serviceLd(x, { name: t.name, description: t.description, type: 'Mobile app development', url: abs(k, 'apps') }), faqLd(t.faq)] };
}
export const ready = ['zh-Hant', 'en', 'zh-Hans'];
