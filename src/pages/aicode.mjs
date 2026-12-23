// AI code review, and hosting after it. The sample report shows real code: a booking anybody can read, and its fix.
import { href, abs } from '../config.mjs';
import { br } from '../lib/html.mjs';
import { faq, faqLd, enquiry, cta, sh, cols, table, more, ar } from '../parts.mjs';
import { top, facts, reading, crumbs, serviceLd, under } from '../service.mjs';

export const route = 'aicode';
export const css = ['aicode'];

export const copy = {
  'zh-Hant': {
    title: 'AI 程式碼審查及寄存 香港｜用 AI 寫的系統上線前檢查｜Byteraft',
    description: '用 AI 工具做好了網站或系統？公開之前由工程師閱讀程式碼和設定，指出資料外洩和保安風險，HK$4,800 起。審查後可以代為修正和寄存，也可以加設登入和用戶權限。',
    name: 'AI 程式碼審查及寄存', h1: 'AI 程式碼審查|及寄存', line: '用 AI 做好的系統，|公開之前先檢查',
    lede: '系統運作正常，不代表客戶資料安全。工程師會閱讀程式碼，也會實際操作主要功能。', 
    open: '看報告樣本', alt: '手提電腦上的程式碼審查報告：兩項高風險、一項中風險，右邊是有問題的程式碼和修正方法',
    facts: { price: { h: '價錢', key: 'review', p: '例子：用 AI 做好的預約系統，有登入功能和一個資料庫。<a class="tx" href="{pricing}">包括甚麼</a>' }, rows: [
      ['你會收到', '按風險排列的書面報告。每項寫明後果、位置和修正方法，可以交給工程師或 AI 工具跟進。'],
      ['我們需要', '可以匯出的程式碼，例如 GitHub 唯讀權限或壓縮檔。密碼和密鑰請不要用電郵傳送。'],
      ['時間取決於', '程式碼有多長、有幾種用戶，以及用了多少外部服務。書面報價會附上日期。']] },
    report: { h: '報告就是|這個樣子', p: '以下是一個美容院預約系統的審查報告，店名和程式碼均為虛構。', name: '示範美容院預約系統', sum: ['高風險 2 項', '中風險 1 項'], lv: { h: '高風險', m: '中風險' }, before: '原本的程式碼', where: '位置', what: '會怎樣', fix: '修正', after: '修正後的程式碼', rows: [
      ['h', '不用登入，就讀到任何人的預約', 'server.js 第 14 至 15 行', '只要改網址最後的號碼，就看到其他客人的姓名、電話和療程。', '先確認已登入，再核對預約是否屬於這位客人。'],
      ['h', '付款密鑰寫在程式碼內', 'server.js 第 12 行', '任何拿到程式碼的人，都可以用公司的付款帳戶退款。', '停用舊密鑰，換一條新的，放在伺服器的設定內。'],
      ['m', '上載相片沒有限制', 'upload.js 第 8 行', '有人上載超大的檔案，系統便會停頓，寄存費也會增加。', '只接受圖片，每張不超過 5 MB。']] },
    check: { h: '逐項檢查六件事', rows: [['密碼及密鑰', '有沒有寫在程式碼內，或在瀏覽器看得到'], ['資料權限', '客人能否看到別人的資料，不登入能否讀到資料庫'], ['登入及帳戶', '登入、重設密碼和登出是否妥當，管理功能有沒有保護'], ['輸入及上載', '表格、搜尋和檔案上載會否被利用'], ['第三方套件', '有沒有已知漏洞，或早已停止更新'], ['備份及錯誤訊息', '資料能否還原，錯誤訊息會否洩露內部資料']] },
    host: { h: '審查之後，|可以交給我們寄存', p: '寄存之前必須先完成審查，並修正高風險的問題。兩項都按用量和範圍報價。', cols: ['寄存', '寄存連登入權限'], rows: [['適合', '公開網站，或本身已有妥善登入功能的系統', '內部系統，或只限指定客戶使用的系統'], ['伺服器、域名及 HTTPS', 1, 1], ['備份、安全更新及監察', 1, 1], ['登入', '沿用系統原有的做法', '加設登入，可以用公司的 Google 或 Microsoft 帳戶'], ['各人看到甚麼', '沿用系統原有的設定', '按職位設定，員工離職即時停用'], ['收費', '每月收費，另行報價', '設定費，另加每月收費']], yes: '包括', cta: '查詢寄存' },
    slow: ['系統沒有錯，只是太慢？', '看 App 及網站效能優化'],
    faqH: '交出程式碼前，|客戶會問', faqMore: '全部常見問題',
    faq: [
      ['怎樣把程式碼交給你們？', '可以提供唯讀的 GitHub 權限，或傳送壓縮檔。請不要用電郵傳送密碼和金鑰。如有需要，可以先簽保密協議。'],
      ['審查後是否保證沒有漏洞？', '沒有任何審查可以保證系統完全沒有漏洞。我們會列明檢查了甚麼、沒有檢查甚麼，並找出已知的風險，讓你決定是否適合上線。'],
      ['這項服務包括滲透測試嗎？', '不包括。這項服務是閱讀程式碼和設定，並實際操作主要功能。如果你的客戶或監管機構要求獨立的測試報告或證書，請在查詢時告訴我們，我們會說明這項服務是否適合。'],
      ['日後想自己用 AI 修改系統，可以嗎？', '可以。你可以繼續修改，我們檢查改動後才更新到正式系統，這部分可以包括在每月安排內。'],
    ],
    read: '相關文章',
    form: { hint: '例如：我用 AI 工具做了一個預約系統，有登入和客戶資料，想在公開之前找人檢查。' },
  },
  en: {
    title: 'AI Code Review Hong Kong | Check AI-Built Apps from HK$4,800 | Byteraft',
    description: 'An engineer reads the code and settings of a website or system built with AI tools before it goes public, and reports data and security risks. From HK$4,800.',
    name: 'AI code review', h1: 'AI code review|and hosting', line: 'A system built with AI,|checked before it goes public',
    lede: 'A system that works is not the same as customer data that is safe. An engineer reads the code and also tries the main functions by hand.', 
    open: 'See a sample report', alt: 'A code review report on a laptop: two high risks and one medium risk, with the faulty code and its fix at the right',
    facts: { price: { h: 'Price', key: 'review', p: 'Example: a booking system built with AI, with a login and one database. <a class="tx" href="{pricing}">What is included</a>' }, rows: [
      ['You get', 'A written report ordered by risk. Each item states the consequence, the location and the fix, so that an engineer or an AI tool can follow it up.'],
      ['We need', 'Code that can be exported, for example read-only GitHub access or a zip file. Please do not send passwords or keys by email.'],
      ['Time', 'Depends on how long the code is, how many kinds of user there are, and how many outside services are used. The written quote comes with a date.']] },
    report: { h: 'What the report|looks like', p: 'This is the review report for a beauty salon’s booking system. The shop and the code are made up.', name: 'Sample salon booking system', sum: ['2 high risks', '1 medium risk'], lv: { h: 'High risk', m: 'Medium risk' }, before: 'Code as found', where: 'Where', what: 'Effect', fix: 'Fix', after: 'Code after the fix', rows: [
      ['h', 'Anyone’s booking can be read without logging in', 'server.js, lines 14 to 15', 'Change the number at the end of the URL and you see another customer’s name, phone number and treatment.', 'Check that the user is logged in, then check that the booking belongs to this customer.'],
      ['h', 'Payment key written in the code', 'server.js, line 12', 'Anyone who gets hold of the code can issue refunds from the company’s payment account.', 'Revoke the old key, issue a new one, and keep it in the server’s configuration.'],
      ['m', 'No limit on photo uploads', 'upload.js, line 8', 'Someone uploads a huge file, the system stalls, and the hosting bill goes up.', 'Accept images only, no more than 5 MB each.']] },
    check: { h: 'Six things,|checked one by one', rows: [['Passwords and keys', 'Whether any are written in the code or can be seen in the browser'], ['Data access', 'Whether a customer can see someone else’s data, and whether the database can be read without logging in'], ['Login and accounts', 'Whether login, password reset and logout are sound, and whether admin functions are protected'], ['Input and uploads', 'Whether forms, search and file uploads can be abused'], ['Third-party packages', 'Whether any have known vulnerabilities or are no longer maintained'], ['Backups and errors', 'Whether data can be restored, and whether error messages leak internal details']] },
    host: { h: 'After the review,|we can host it', p: 'Before hosting, the review must be finished and the high-risk problems fixed. Both options are quoted by usage and scope.', cols: ['Hosting', 'Hosting with&nbsp;login'], rows: [['Suits', 'A public website, or a system that already has a sound login', 'An internal system, or one for named customers only'], ['Server, domain and HTTPS', 1, 1], ['Backups, security updates and monitoring', 1, 1], ['Login', 'Stays as the system has it', 'Login added. Staff can sign in with the company’s Google or Microsoft accounts'], ['Who sees what', 'Stays as the system has it', 'Set by role, and switched off at once when someone leaves'], ['Fees', 'Monthly fee, quoted separately', 'Set-up fee plus a monthly fee']], yes: 'Included', cta: 'Ask about hosting' },
    slow: ['Nothing is wrong, it is just slow:', 'see app speed tuning'],
    faqH: 'Before we start,|clients ask', faqMore: 'All questions',
    faq: [
      ['How do we get the code to&nbsp;you?', 'Give us read-only GitHub access or send a zip file. Please do not send passwords or keys by email. If you need one, we can sign a non-disclosure agreement first.'],
      ['Does a review guarantee there are no&nbsp;vulnerabilities?', 'No review can guarantee that a system has no vulnerabilities at all. We state what was checked and what was not, and find the known risks, so that you can decide whether it is fit to go live.'],
      ['Does this service include penetration&nbsp;testing?', 'No. This service is reading the code and the settings, and trying the main functions by hand. If your client or a regulator asks for an independent test report or certificate, tell us in your enquiry and we will say whether this service fits.'],
      ['Can we keep changing the system with AI&nbsp;ourselves?', 'Yes. You carry on making changes, and we check each change before it goes to the live system. This can be part of the monthly arrangement.'],
    ],
    read: 'Related articles',
    form: { hint: 'For example: I built a booking system with an AI tool. It has a login and customer data, and I want someone to check it before it goes public.' },
  },
};

// the code in the sample report: as it was found (u marks the fault) and after the fix (ins marks what changed)
const CODE = [
  ['app.get("/bookings/:id", (req, res) =&gt; {\n<u>  res.json(db.find(req.params.id));</u>});', 'app.get("/bookings/:id", <ins>  login, (req, res) =&gt; {</ins>  const b = db.find(req.params.id);\n<ins>  if (b?.userId !== req.user.id)</ins><ins>    return res.sendStatus(404);</ins>  res.json(b);\n});'],
  ['<u>const KEY = "sk_demo_81f0a2";</u>', '<ins>const KEY = process.env.PAY_KEY;</ins>'],
  ['<u>multer({ dest: "uploads/" })</u>', 'multer({\n<ins>  limits: { fileSize: 5_000_000 },</ins><ins>  fileFilter: onlyImages</ins>})'],
];
export function render(t, x) {
  const { k, c, F } = x; const r = t.report; const h = t.host; const f = t.facts; const faqs = t.faq; const p = f.price.p.replace('{pricing}', href(k, 'pricing'));
  const yes = `<span class="yes"><span class="sr">${h.yes}</span></span>`;
  const body = `${top(x, { trail: under(c), name: t.h1, line: t.line, lede: t.lede, acts: cta(c.ui.cta, '#enquiry') + cta(t.open, '#report', 'g'), pic: 'aicode', alt: t.alt })}
<div class="wt">${facts(x, { ...f, price: { ...f.price, p } })}
<section class="sc"><div class="w">${sh(t.check.h)}${cols(t.check.rows, 3)}</div></section></div>
<section class="sc" id="report"><div class="w">${sh(r.h, r.p)}<div class="pan"><div class="sm"><h3>${r.name}</h3><span class="bd no">${r.sum[0]}</span><span class="bd wa">${r.sum[1]}</span><span class="tag">${c.ui.sample}</span></div>
<ol class="rep">${r.rows.map(([lv, name, where, what, fix], i) => `<li><div><span class="bd ${lv === 'h' ? 'no' : 'wa'}">${r.lv[lv]}</span><h4>${name}</h4><p>${where}</p></div><div><dl><div><dt>${r.what}</dt><dd>${what}</dd></div><div><dt>${r.fix}</dt><dd>${fix}</dd></div></dl><div class="cd"><pre tabindex="0" aria-label="${r.before}">${CODE[i][0]}</pre><pre tabindex="0" aria-label="${r.after}">${CODE[i][1]}</pre></div></div></li>`).join('')}</ol></div></div></section>
<div class="wt"><section class="sc" id="hosting"><div class="w">${sh(h.h, h.p)}${table(['', ...h.cols], h.rows.map((row) => row.map((v) => (v === 1 ? yes : v))), { up: 2 })}<p class="af">${more(h.cta, '#enquiry')}<span>${t.slow[0]} <a class="tx" href="${href(k, 'speed')}">${t.slow[1]}</a></span></p></div></section></div>
${faq(t.faqH, faqs, t.faqMore, href(k, 'faq'))}
${reading(x, t.read, [21, 23, 22, 24])}
${enquiry(k, { T: F.form, names: c.svc, text: t.form, on: 'aicode' })}`;
  return { title: t.title, description: t.description, form: true, body, crumbs: crumbs(x, under(c), t.name), ld: [serviceLd(x, { name: t.name, description: t.description, type: 'Source code review of AI-built software', key: 'review', url: abs(k, 'aicode') }), faqLd(faqs)] };
}
export const ready = ['zh-Hant', 'en', 'zh-Hans'];
