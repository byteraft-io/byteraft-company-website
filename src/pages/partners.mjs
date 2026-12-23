// For IT contractors. The form: a job sheet with four parts taken and one that nobody has; the black row fits the gap.
// Never name a tender, a contractor or a client on this page.
import { href, abs } from '../config.mjs';
import { br, titled } from '../lib/html.mjs';
import { pen, tick } from '../lib/pen.mjs';
import { ask, faqLd, enquiry } from '../parts.mjs';
import { top, facts, strip, crumbs, serviceLd } from '../service.mjs';

export const route = 'partners';
export const css = ['service', 'partners'];

export const copy = {
  'zh-Hant': {
    title: '承辦商技術合作｜軟件及 AI 開發分判 香港｜Byteraft',
    description: 'Byteraft 為香港 IT 承辦商和系統整合商承接軟件及 AI 開發分判：範圍、里程碑和驗收準則以書面訂明，投標前可以提供技術方案和工作量估算。',
    name: '承辦商合作', size: [190, 71], line: '軟件及 AI 開發分判', doc: ['工作分配單', 'JOB SHEET'],
    jobs: { says: '工作分配單樣本：項目管理、硬件供應、網絡安裝和用戶培訓都有人負責，軟件開發一格沒有人做。', list: [['項目管理', '自己做'], ['硬件供應', '已落單'], ['網絡安裝', '星期一開工'], ['軟件開發', '誰做?'], ['用戶培訓', '自己做']],
      out: ['軟件及 AI 開發', '由 Byteraft 按分判協議交付', '看範圍書樣本'] },
    lede: '你負責客戶和主合約，我們按書面訂明的範圍，完成當中的軟件或 AI 開發。', cta: '查詢分判合作',
    facts: { price: { h: '價錢', how: '看過範圍，書面報價', p: '協議訂明每個里程碑的交付內容、驗收準則和付款日期。' }, rows: [
      ['合作對象', 'IT 承辦商和系統整合商。工作要有明確範圍，可以是整個系統或一個模組。'],
      ['參與階段', '投標前或中標後。投標前可以提供技術方案、工作量估算和示範。'],
      ['保密', '可以先簽保密協議，再交換文件。簽署之前，請勿傳送限閱或機密標書。']] },
    kinds: { h: '整個系統，|或者一個模組', list: [
      ['文件處理 AI', '從表格、PDF 和掃描文件抽取資料，並讓人手覆核結果，做法見 <a class="tx" href="{ai}">AI 方案</a>。'],
      ['AI 功能', '在新系統或現有系統加入搜尋、摘要、分類或問答，並按指定的部署環境設計。'],
      ['API 及系統整合', '連接現有系統、資料庫和第三方服務，或接手維護舊有 API。'],
      ['網頁系統及後台', '申請、審批、紀錄和報表系統，連同管理後台。'],
      ['手機應用程式', 'iOS 及 Android 應用程式，包括上架和更新。'],
      ['設備軟件', '連接 GPS、屏幕、音響等現場設備，並可離線運作。<a class="tx" href="{work}">案例頁</a>有一套正在使用的系統。']] },
    split: { h: '誰做甚麼，|寫在協議內', p: '以下是一般安排，每個項目再按主合約調整。', you: '你（主承辦商）', us: 'Byteraft', cap: '承辦商與 Byteraft 的分工', phase: '階段', rows: [
      ['負責客戶關係和主合約', '客戶', '經你溝通，或按你的安排出席會議'],
      ['提交標書、公司往績和財務文件', '投標', '提供技術方案、工作量估算和示範'],
      ['確認需求和優先次序', '開發', '設計、開發、測試和修正'],
      ['安排客戶驗收', '驗收', '按已同意的準則交付，並修正問題'],
      ['持有程式碼和文件，按主合約交予客戶', '交付之後', '按協議提供保養和技術支援']] },
    scope: { h: '每個里程碑，|都寫明怎樣才算完成', p: '以一個「申請表格資料抽取」模組為例，內容是虛構的。協議會用同一格式，逐個里程碑列明。', m: '里程碑', give: '交付', done: '驗收', list: [
      ['資料欄位', '欄位清單，連同 20 份測試表格的標準答案。', '雙方逐欄核對，並簽署確認。'],
      ['抽取模組', '可以在測試環境運行的模組，連同 API 文件。', '用另外 200 份表格測試，準確率達到協議訂明的數字。'],
      ['覆核畫面', '人手覆核和更改資料的畫面。', '每項更改都查得到由誰在何時作出。'],
      ['接駁及交接', '程式碼、部署文件和開源組件清單。', '由你的工程師按文件在新環境重新部署一次。']] },
    faqH: '簽協議之前，|承辦商會問', faqMore: '全部常見問題',
    faq: [
      ['主合約不准分判，|可以合作嗎？', '不可以由我們分判。部分標書禁止分判，部分則要事先取得客戶書面同意，所以請先核對標書條款。我們不會在未經批准的情況下參與。'],
      ['你們可以|協助準備標書嗎？', '可以。我們可以撰寫技術方案中由我們負責的部分、估算工作量和準備示範。標書上只會列出我們真實的項目和實際參與的人員。'],
      ['我們的客戶會知道|Byteraft 參與嗎？', '由你決定如何介紹我們，但如果標書或合約要求披露分判商，就必須如實披露。'],
      ['程式碼屬於誰？', '付款後，按協議交予你或你的客戶，連同技術文件。使用的開源組件會另外列明。'],
    ],
    form: { h: '把項目範圍|告訴我們', p: '請寫下需要開發的部分、截標或開工日期，以及分判是否獲准。我們會以電郵回覆是否適合承接。', message: '項目範圍及日期', hint: '例如：需要一個文件抽取模組，1 月中截標，標書容許分判。', errMessage: '請簡單描述項目範圍。', subject: '承辦商合作查詢' },
    end: '不適合的項目，我們會直接說明。公司的做事方式見', endLink: '關於我們',
  },
  en: {
    title: 'IT Subcontractor Hong Kong | Software and AI Development | Byteraft',
    description: 'Byteraft takes on software and AI development as a subcontractor to Hong Kong IT contractors and integrators, with the scope, milestones and acceptance criteria in writing.',
    name: 'For contractors', size: [168, 47], line: 'Software and AI|development on subcontract', doc: ['Job sheet', '工作分配單'],
    jobs: { says: 'Sample job sheet: project management, hardware, cabling and user training are all taken. Nobody has the software box.', list: [['Management', 'ourselves'], ['Hardware', 'ordered'], ['Cabling', 'starts Monday'], ['Software', 'who?'], ['Training', 'ourselves']],
      out: ['Software and AI', 'Built by Byteraft, on subcontract', 'See a sample scope'] },
    lede: 'You hold the client and the main contract. We deliver the software or AI part, to a scope agreed in writing.', cta: 'Enquire about a project',
    facts: { price: { h: 'Price', how: 'A written quote, once we have seen the scope', p: 'The agreement sets out what each milestone delivers, how it is accepted and when it is paid.' }, rows: [
      ['Who for', 'IT contractors and system integrators, for work with a defined scope: a whole system or a single module.'],
      ['When', 'Before the bid or after the award. Before the bid we can supply the technical write-up, an effort estimate and a demo.'],
      ['NDA', 'We can sign one before you share documents. Until then, please do not send restricted tender papers.']] },
    kinds: { h: 'A whole system,|or one module', list: [
      ['Document AI', 'Extract data from forms, PDFs and scans, with a step for people to check the results. See <a class="tx" href="{ai}">AI solutions</a>.'],
      ['AI features', 'Search, summaries, classification or question answering in a new or existing system, designed for the hosting environment you specify.'],
      ['APIs and integration', 'Connect existing systems, databases and third-party services, or take over an older API.'],
      ['Web systems', 'Applications, approvals, records and reports, with the admin dashboard.'],
      ['Mobile apps', 'iOS and Android apps, including store release and updates.'],
      ['Device software', 'Software for on-site GPS, screens and audio that keeps working offline. One such system is on the <a class="tx" href="{work}">work page</a>.']] },
    split: { h: 'Who does what,|in the agreement', p: 'This is the usual arrangement, adjusted to the main contract each time.', you: 'You, the main contractor', us: 'Byteraft', cap: 'How work is divided between the main contractor and Byteraft', phase: 'Stage', rows: [
      ['Own the relationship and the main contract', 'Client', 'Communicate through you, or join meetings when you ask'],
      ['Submit the tender, track record and financial documents', 'Bid', 'Provide the technical write-up, effort estimate and demo'],
      ['Confirm requirements and priorities', 'Build', 'Design, develop, test and fix'],
      ['Arrange acceptance with the client', 'Acceptance', 'Deliver to the agreed criteria and fix issues'],
      ['Hold the source code and documents, and pass them on as the main contract requires', 'Afterwards', 'Provide maintenance and technical support as agreed']] },
    scope: { h: 'Every milestone says|what counts as done', p: 'A made-up example: a module that extracts data from application forms. The agreement lists each milestone the same way.', m: 'Milestone', give: 'We deliver', done: 'Accepted when', list: [
      ['Data fields', 'A list of fields, with the right answers for 20 test forms.', 'Both sides have checked it field by field and signed.'],
      ['Extraction', 'A module in the test environment, with its API document.', 'It reaches the accuracy in the agreement on another 200 forms.'],
      ['Review screen', 'The screen where people check and correct the data.', 'Every correction shows who made it and when.'],
      ['Handover', 'Source code, deployment guide and a list of open-source parts.', 'Your engineer has deployed it once, using only the guide.']] },
    faqH: 'Before signing,|contractors ask', faqMore: 'All questions',
    faq: [
      ['The main contract bans subcontracting.|Can we still work together?', 'Not as your subcontractor. Some tenders ban subcontracting and others need the client’s written consent first, so please check the terms. We do not take part without the required approval.'],
      ['Can you help with the bid?', 'Yes. We can write the technical sections for our part, estimate the effort and prepare a demo. We only put forward real projects and the people who will actually do the work.'],
      ['Will our client know|Byteraft is involved?', 'You decide how to introduce us. If the tender or contract requires subcontractors to be disclosed, we must be disclosed.'],
      ['Who owns the source code?', 'Once paid for, it goes to you or your client as agreed, with technical documentation. Open-source components are listed separately.'],
    ],
    form: { h: 'Tell us|the scope', p: 'Which part needs building, the closing or start date, and whether subcontracting is allowed. We reply by email to say whether it suits us.', message: 'Project scope and dates', hint: 'For example: we need a document extraction module, the tender closes in mid-January and subcontracting is allowed.', errMessage: 'Please describe the project scope briefly.', subject: 'Contractor enquiry' },
    end: 'If it is not a fit, we will say so. How we work is on the page', endLink: 'About us',
  },
  'zh-Hans': { jobs: { list: { 1: ['硬件供应', '已到'], 2: ['网络安装', '下星期一'], 3: ['软件开发', '没人做?'] } } }, // the handwriting font has no 单, 开 or 谁
};

const RING = '<svg class="rg" viewBox="0 0 120 80" preserveAspectRatio="none" aria-hidden="true"><path class="rl" d="M88 8C60 -3 14 6 7 36C1 62 32 77 68 74C102 71 117 52 111 30C105 9 74 1 42 8"/></svg>';
const GAP = 3; // the part nobody has

export function render(t, x) {
  const { k, c, F } = x; const j = t.jobs; const s = t.split; const m = t.scope; const f = F.form;
  const links = (p) => p.replace(/\{(\w+)\}/g, (_, r) => href(k, r));
  const body = `${top(x, { trail: [], name: t.name, line: t.line, size: t.size, doc: t.doc })}
<div class="jobs"><div class="jb" role="img" aria-label="${j.says}">${j.list.map(([h, note], i) => `<div${i === GAP ? ' class="gap"' : ''}><b class="d">${h}</b><span class="bx${i === GAP ? '' : ' on'}"><span class="box">${i === GAP ? '' : tick()}</span>${i === GAP ? RING : ''}</span>${pen(note, i === GAP ? { cls: 'r' } : {})}</div>`).join('')}</div>
<a class="res sys" href="#scope"><b>${j.out[0]}</b><b>${j.out[1]}</b><small>${j.out[2]} →</small></a></div>
${strip(t.lede, t.cta)}
${facts(x, t.facts)}
<section class="kinds"><h2>${titled(t.kinds.h)}</h2><ul>${t.kinds.list.map(([h, p]) => `<li><h3>${h}</h3><p>${links(p)}</p></li>`).join('')}</ul></section>
<section class="split"><div class="sph"><h2>${titled(s.h)}</h2><p>${s.p}</p></div><table><caption class="sr">${s.cap}</caption><thead><tr><th class="d" scope="col">${s.you}</th><th scope="col"><span class="sr">${s.phase}</span></th><th class="d" scope="col">${s.us}</th></tr></thead><tbody>${s.rows.map(([a, h, b]) => `<tr><td><small class="who1" aria-hidden="true">${s.you}</small>${a}</td><th class="d" scope="row">${h}</th><td><small class="who1" aria-hidden="true">${s.us}</small>${b}</td></tr>`).join('')}</tbody></table></section>
<section class="scope1" id="scope"><h2>${titled(m.h)}</h2><div class="st1"><p class="sin"><b class="smp">${c.ui.sample}</b>${m.p}</p><ol>${m.list.map(([h, a, b], i) => `<li style="--i:${i}"><small class="t">${m.m} ${i + 1}</small><h3>${h}</h3><dl><dt>${m.give}</dt><dd>${a}</dd><dt>${m.done}</dt><dd class="ok1"><b>${b}</b></dd></dl></li>`).join('')}</ol></div></section>
${ask(t.faqH, t.faq, t.faqMore, href(k, 'faq'))}
${enquiry(k, { T: f, title: f.slip[0], titleEn: f.slip[1], text: t.form, notes: `<p class="fnote">${t.end}${k === 'en' ? ' ' : ''}<a class="tx" href="${href(k, 'about')}">${t.endLink}</a>${k === 'en' ? '.' : '。'}</p>` })}`;
  return { title: t.title, description: t.description, paper: 'white', form: true, body, crumbs: crumbs(x, [], t.name),
    ld: [serviceLd(x, { name: t.title.split(/[｜|]/)[0].trim(), description: t.description, type: 'Software development subcontracting', url: abs(k, 'partners') }), faqLd(t.faq)] };
}
export const ready = ['zh-Hant', 'en', 'zh-Hans'];
