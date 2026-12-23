// AI training: one notice asked for in two ways, a half-day plan, and what may be given to AI.
import { href, abs } from '../config.mjs';
import { br } from '../lib/html.mjs';
import { faq, faqLd, enquiry, cta, sh, table } from '../parts.mjs';
import { top, facts, reading, crumbs, serviceLd, under } from '../service.mjs';

export const route = 'training';
export const css = ['training'];

export const copy = {
  'zh-Hant': {
    title: '企業 AI 培訓及工作坊 香港｜學校、社企、非牟利機構｜Byteraft',
    description: '為香港公司、學校、社企和非牟利機構設計 AI 工作坊，用你們自己的通告、報告和表格練習，教同事寫清楚指示、核對答案和保護個人資料。首次諮詢免費。',
    name: 'AI 培訓', line: '用你們自己的文件，|教同事用好 AI',
    lede: '我們的企業 AI 培訓，用你們平日的通告、報告和表格做練習。學校、社企和非牟利機構同樣適合。',
    two: { h: '同一件事，|兩種寫法', p: '課堂上會先看見分別，再用你們自己的工作練習。', ans: 'AI 的答案', a: ['寫得含糊', '寫停課通告', '親愛的家長您好！為了學生的福祉，本校將於<u>近日</u>停課，敬請妥善安排子女的學習。<s>讓我們攜手共建和諧校園！</s>', ['哪一天停課？', '何時補課？']],
      b: ['寫得清楚', '寫給家長：校舍維修，1 月 20 日停課，1 月 30 日上午補課，託管 1 月 18 日前登記，一百字之內', '各位家長：因校舍維修，本校 1 月 20 日（星期三）停課一天，1 月 30 日（星期六）上午補課。當日需要託管的學生，請於 1 月 18 日前向校務處登記。', ['由老師核對日期和星期，才發出']] },
    open: '看半日安排', alt: '手提電腦上的 AI 工作坊練習，左右並排兩種寫法和 AI 的答案',
    facts: { price: { h: '價錢', how: '按人數|和時數報價', p: '視乎參加人數、時數，以及是否需要預先設計個案練習。' }, rows: [
      ['你會收到', '按你們工作設計的練習、講義、每組一套常用指示範本，以及一頁使用守則。'],
      ['我們需要', '參加者的崗位和程度、幾份日常文件（先刪去個人資料），以及打算使用的 AI 工具。'],
      ['怎樣安排', '到機構現場或網上進行，可以是一次工作坊，也可以分幾堂。不同崗位可以分開上課。']] },
    plan: { h: '半日工作坊，|可以這樣安排', p: '內容會按參加者的工作調整。以下以一間學校的校務處為例。', cols: ['時間', '內容', '用甚麼練習'], rows: [['14:00', 'AI 擅長甚麼，會錯在哪裏', '三條答錯的例子'], ['14:30', '寫清楚指示', '停課通告、家長信'], ['15:15', '小休', ''], ['15:30', '用自己的文件練習', '會議紀錄、活動報告，已刪去姓名'], ['16:30', '核對答案，保護個人資料', '一張核對清單'], ['17:00', '每組整理一份常用指示', '帶回去，第二天就可以用']] },
    hand: { title: '講義', h: '哪些資料|可以交給 AI？', yes: '可以', no: '不可以', a: ['已經公開的單張和網頁內容', '刪去姓名和電話之後的文件', '自己寫的草稿'], b: ['身分證號碼、病歷、個案紀錄', '學生、客戶或捐款人名單', '未公開的合約、報價和密碼'], p: '每間機構的界線不同，課堂上會按你們的情況寫成一頁守則。' },
    faqH: '報名之前，|機構會問', faqMore: '全部常見問題',
    faq: [
      ['參加者需要懂電腦或 AI 嗎？', '不需要。內容會按參加者的程度設計，由最基本的操作開始。'],
      ['會使用哪些 AI 工具？', '按機構正在使用或打算使用的工具。Google 官方列明 Gemini 可以在香港使用，Microsoft 的香港網站也列出 Microsoft 365 Copilot 的商務計劃和價錢。我們不會推銷特定產品。'],
      ['用真實文件練習，安全嗎？', '我們會事先協助去除個人和敏感資料，或者改用模擬資料練習。'],
      ['培訓之後，有工作想做成系統呢？', '例如自動整理表格或回覆常見查詢，可以由我們接手開發，見<a class="tx" href="{ai}">AI 方案</a>。'],
    ],
    read: '相關文章',
    form: { hint: '例如：我們是一間社福機構，約二十位同事，想學用 AI 寫活動報告和整理會議紀錄。' },
  },
  en: {
    title: 'AI Training Hong Kong | Workshops for SMEs and Schools | Byteraft',
    description: 'AI workshops for Hong Kong companies, schools, social enterprises and NGOs, practised on your own notices and reports. Quoted by number of people and hours.',
    name: 'AI training', line: 'With your own documents,|staff learn to use AI well',
    lede: 'We practise on your own notices, reports and forms. For companies, schools and NGOs.',
    two: { h: 'Same notice,|two ways to ask', p: 'The class first sees the difference, then practises on its own work.', ans: 'What AI wrote', a: ['Too vague', 'Write a closure notice', 'Dear Parents, warm greetings. The school will be closed <u>in the coming days</u>. <s>Let us join hands to build a harmonious campus.</s>', ['Closed on which day?', 'When is the make-up class?']],
      b: ['Clear', 'To parents: school repairs, closed 20 January, make-up class on the morning of 30 January, register for childcare by 18 January, 40 words', 'Dear Parents, the school is closed for repairs on Wednesday 20 January. The make-up class is on Saturday morning, 30 January. For childcare on 20 January, register at the office by 18 January.', ['A teacher checks the dates before it goes out']] },
    open: 'See a half-day plan', alt: 'An exercise from the AI workshop on a laptop: two ways to ask, side by side, with what AI wrote',
    facts: { price: { h: 'Price', how: 'Quoted by people|and hours', p: 'It depends on the number of participants, the hours, and whether case exercises need to be designed in advance.' }, rows: [
      ['You get', 'Exercises designed around your work, handouts, a set of everyday instruction templates for each group, and one page of rules for use.'],
      ['We need', 'The participants’ roles and level, a few everyday documents (personal data removed first), and the AI tools you plan to use.'],
      ['Format', 'At your premises or online, as one workshop or spread over several sessions. Different roles can be taught separately.']] },
    plan: { h: 'Half a day,|planned like this', p: 'The content is adjusted to the participants’ work. This example is for a school office.', cols: ['Time', 'Content', 'Practised on'], rows: [['14:00', 'What AI is good at, and where it goes wrong', 'Three examples of wrong answers'], ['14:30', 'Writing clear instructions', 'A school closure notice, a letter to parents'], ['15:15', 'Break', ''], ['15:30', 'Practice on your own documents', 'Minutes and activity reports, names removed'], ['16:30', 'Checking answers, protecting personal data', 'A checklist'], ['17:00', 'Each group writes up one instruction', 'Take it back and use it the next day']] },
    hand: { title: 'Handout', h: 'What may be|given to AI?', yes: 'Yes', no: 'No', a: ['Leaflets and web pages already made public', 'Documents with names and phone numbers removed', 'Drafts you wrote yourself'], b: ['ID card numbers, medical records, case files', 'Lists of students, clients or donors', 'Unpublished contracts, quotes and passwords'], p: 'Every organisation draws the line in a different place. In class we write yours up as one page of rules.' },
    faqH: 'Before booking,|clients ask', faqMore: 'All questions',
    faq: [
      ['Do participants need to know computers or&nbsp;AI?', 'No. The content is designed for their level and starts from the most basic steps.'],
      ['Which AI tools will be&nbsp;used?', 'The tools your organisation already uses or plans to use. Google lists Hong Kong for the Gemini app, and Microsoft’s Hong Kong website lists business plans and prices for Microsoft 365 Copilot. We do not push any particular product.'],
      ['Is it safe to practise on real&nbsp;documents?', 'We help remove personal and sensitive data beforehand, or practise on made-up data instead.'],
      ['After training, what if we want a job turned into a&nbsp;system?', 'Jobs such as tidying forms automatically or answering common enquiries can be handed to us to build. See <a class="tx" href="{ai}">AI solutions</a>.'],
    ],
    read: 'Related articles',
    form: { hint: 'For example: we are a social service agency with about twenty staff. We want to learn to use AI to write activity reports and tidy up meeting minutes.' },
  },
};

export function render(t, x) {
  const { k, c, F } = x; const w = t.two; const h = t.hand; const faqs = t.faq.map(([q, a]) => [q, a.replace('{ai}', href(k, 'ai'))]);
  const one = ([name, ask, out, notes], good) => `<div class="${good ? 'good' : 'poor'}"><h3>${name}</h3><p class="ask">${ask}</p><h4>${w.ans}</h4><p class="ans">${out}</p><p class="no">${notes.map((n) => `<span class="bd ${good ? 'ok' : 'no'}">${n}</span>`).join('')}</p></div>`;
  const body = `${top(x, { trail: under(c), name: t.name, line: t.line, lede: t.lede, acts: cta(c.ui.cta, '#enquiry') + cta(t.open, '#plan', 'g'), pic: 'training', alt: t.alt })}
<div class="wt">${facts(x, t.facts)}
<section class="sc" id="plan"><div class="w">${sh(t.plan.h, t.plan.p)}${table(t.plan.cols, t.plan.rows.map(([a, b, c]) => [a, `<span class="b">${b}</span>`, c]), { cls: 'tim' })}</div></section></div>
<section class="sc"><div class="w">${sh(w.h, w.p)}<div class="vs">${one(w.a, 0)}${one(w.b, 1)}</div></div></section>
<section class="sc"><div class="w">${sh(h.h, h.p)}<div class="yn"><div><h3>${h.yes}</h3><ul class="ck">${h.a.map((i) => `<li>${i}</li>`).join('')}</ul></div><div class="n0"><h3>${h.no}</h3><ul class="ck">${h.b.map((i) => `<li>${i}</li>`).join('')}</ul></div></div></div></section>
${faq(t.faqH, faqs, t.faqMore, href(k, 'faq'))}
${reading(x, t.read, [18, 17, 21])}
${enquiry(k, { T: F.form, names: c.svc, text: t.form, on: 'training' })}`;
  return { title: t.title, description: t.description, form: true, body, crumbs: crumbs(x, under(c), t.name), ld: [serviceLd(x, { name: t.name, description: t.description, type: 'AI training', url: abs(k, 'training') }), faqLd(faqs)] };
}
export const ready = ['zh-Hant', 'en', 'zh-Hans'];
