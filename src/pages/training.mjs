// AI training. The form: a worksheet with one question. Two ways to ask for the same school notice, and what each gets.
import { href, abs } from '../config.mjs';
import { br, kp } from '../lib/html.mjs';
import { pen, tick } from '../lib/pen.mjs';
import { ask, faqLd, enquiry, cta } from '../parts.mjs';
import { facts, strip, reading, crumbs, serviceLd } from '../service.mjs';

export const route = 'training';
export const css = ['service', 'training'];

export const copy = {
  'zh-Hant': {
    title: 'AI 培訓及工作坊 香港｜為中小企、學校、社企及非牟利機構而設｜Byteraft',
    description: '為香港公司、學校、社企和非牟利機構設計 AI 工作坊，用你們自己的通告、報告和表格練習，教同事寫清楚指示、核對答案和保護個人資料。首次諮詢免費。',
    name: 'AI 培訓', line: '用你們自己的文件，|教同事用好 AI',
    lede: '用你們平日的通告、報告和表格做練習，|公司、學校、社企和非牟利機構都適合。',
    sheet: { title: '工作紙', no: '第 1 題', q: '哪一個指示較好？', ans: 'AI 的答案',
      a: { say: ['寫停課通告'], out: '親愛的家長您好！為了學生的福祉，本校將於<u>近日</u>停課，敬請妥善安排子女的學習。<s>讓我們攜手共建和諧校園！</s>', red: ['哪一天?', '何時補課?'] },
      b: { say: ['寫給家長：校舍維修，', '20/1 停課，30/1 上午補課，', '託管 18/1 前登記，', '一百字之內'], out: '各位家長：因校舍維修，本校 1 月 20 日（星期三）停課一天，1 月 30 日（星期六）上午補課。當日需要託管的學生，請於 1 月 18 日前向校務處登記。' },
      out: ['通告初稿', '不足一百字'], small: '由老師核對日期和星期之後才發出', link: '看工作坊的安排' },
    facts: { price: { h: '價錢', how: '按人數和時數報價', p: '視乎參加人數、時數，以及是否需要預先設計個案練習。' }, rows: [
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
    name: 'AI training', line: 'With your own documents,|staff learn to use AI well', size: [140, 66],
    lede: 'Practice uses your everyday notices, reports and forms.|It suits companies, schools, social enterprises and NGOs.',
    sheet: { title: 'Worksheet', no: 'Q1', q: 'Which request is better?', ans: 'AI’s answer',
      a: { say: ['write a school', 'closure notice'], out: 'Dear Parents, warm greetings. For the wellbeing of our students, the school will be closed <u>in the coming days</u>. Kindly make suitable arrangements for your child’s learning. <s>Let us join hands to build a harmonious campus.</s>', red: ['which day?', 'make-up when?'] },
      b: { say: ['to parents: school repairs,', 'closed 20/1, make-up 30/1 am,', 'childcare: sign up by 18/1,', 'under 60 words'], out: 'Dear Parents, because of repairs to the school building, there will be no classes on Wednesday 20 January. A make-up class will be held on the morning of Saturday 30 January. If your child needs childcare on the day, please register with the school office by 18 January.' },
      out: ['Draft notice', 'Under 60 words'], small: 'A teacher checks the dates and weekdays before it goes out', link: 'See how a workshop runs' },
    facts: { price: { h: 'Price', how: 'Quoted by people and&nbsp;hours', p: 'It depends on the number of participants, the hours, and whether case exercises need to be designed in advance.' }, rows: [
      ['You get', 'Exercises designed around your work, handouts, a set of everyday instruction templates for each group, and one page of rules for use.'],
      ['We need', 'The participants’ roles and level, a few everyday documents (personal data removed first), and the AI tools you plan to use.'],
      ['Format', 'At your premises or online, as one workshop or spread over several sessions. Different roles can be taught separately.']] },
    plan: { h: 'Half&nbsp;a&nbsp;day,|planned&nbsp;like&nbsp;this', p: 'The content is adjusted to the participants’ work. This example is for a school office.', cols: ['Time', 'Content', 'Practised on'], rows: [['14:00', 'What AI is good at, and where it goes wrong', 'Three examples of wrong answers'], ['14:30', 'Writing clear instructions', 'A school closure notice, a letter to parents'], ['15:15', 'Break', ''], ['15:30', 'Practice on your own documents', 'Minutes and activity reports, names removed'], ['16:30', 'Checking answers, protecting personal data', 'A checklist'], ['17:00', 'Each group writes up one instruction', 'Take it back and use it the next day']] },
    hand: { title: 'Handout', h: 'What may be|given to AI?', yes: 'Yes', no: 'No', a: ['Leaflets and web pages already made public', 'Documents with names and phone numbers removed', 'Drafts you wrote yourself'], b: ['ID card numbers, medical records, case files', 'Lists of students, clients or donors', 'Unpublished contracts, quotes and passwords'], p: 'Every organisation draws the line in a different place. In class we write yours up as one page of rules.' },
    faqH: 'Before booking,|clients&nbsp;ask', faqMore: 'All questions',
    faq: [
      ['Do participants need to know computers or&nbsp;AI?', 'No. The content is designed for their level and starts from the most basic steps.'],
      ['Which AI tools will be&nbsp;used?', 'The tools your organisation already uses or plans to use. Google lists Hong Kong for the Gemini app, and Microsoft’s Hong Kong website lists business plans and prices for Microsoft 365 Copilot. We do not push any particular product.'],
      ['Is it safe to practise on real&nbsp;documents?', 'We help remove personal and sensitive data beforehand, or practise on made-up data instead.'],
      ['After training, what if we want a job turned into a&nbsp;system?', 'Jobs such as tidying forms automatically or answering common enquiries can be handed to us to build. See <a class="tx" href="{ai}">AI solutions</a>.'],
    ],
    read: 'Related articles',
    form: { hint: 'For example: we are a social service agency with about twenty staff. We want to learn to use AI to write activity reports and tidy up meeting minutes.' },
  },
  // Simplified: lines the handwriting font can write (it has no 课, 补, 时, 给, 长, 维, 记)
  'zh-Hans': { sheet: { a: { say: ['写通知：不上学'], out: '亲爱的家长您好！为了学生的利益，本校将于<u>近日</u>停课，敬请妥善安排子女的学习。<s>让我们携手共建和谐校园！</s>', red: { 1: '哪天再上?' } }, b: { say: { 0: '告知父母：校舍要修，', 1: '20/1 不上学，30/1 上午再上，', 2: '托管 18/1 前告知，' } } } },
};

const box = (ok) => (ok ? `<span class="box">${tick()}</span>` : '<span class="box"><svg class="tick" viewBox="0 0 34 34" aria-hidden="true"><path pathLength="1" d="M5 5C13 14 22 22 30 30M29 4C21 13 13 21 4 30"/></svg></span>');
export function render(t, x) {
  const { k, c, F } = x; const f = F.form; const s = t.sheet; const g = t.plan; const h = t.hand; const faqs = t.faq.map(([q, v]) => [q, v.replace('{ai}', href(k, 'ai'))]);
  const side = (id, o) => `<div class="s${id}"><p class="ltr" aria-hidden="true">${id.toUpperCase()}${id === 'b' ? '<svg viewBox="0 0 160 150"><path class="rl" d="M118 16C84 2 26 14 14 62C4 108 48 142 92 136C136 130 156 92 146 56C138 26 96 8 56 22"/></svg>' : ''}</p><h2 class="sr">${id.toUpperCase()}</h2><p class="say">${o.say.map((y) => pen(y)).join(' ')}</p><p class="lab">${s.ans}</p><p class="out">${o.out}</p>${o.red ? `<p class="red1">${o.red.map((y) => pen(y, { cls: 'r' })).join(' ')}</p>` : ''}</div>`;
  const body = `<section class="top ttop"><nav class="crumb" aria-label="${c.ui.crumbs}"><ol><li><a href="${href(k, 'home')}">${c.ui.home}</a></li><li aria-current="page">${t.name}</li></ol><b class="smp">${c.ui.sample}</b></nav>
<h1 style="--d:${(t.size || [150])[0]};--p:${(t.size || [0, 88])[1]}">${br(t.name)}${k === 'en' ? ' ' : ''}<small>${k === 'en' ? t.line.split('|').map((y) => `<span class="ln">${y}</span>`).join(' ') : br(t.line)}</small></h1></section>
<div class="wks"><p class="wh"><span class="ttl">${s.title}</span><b>${s.no}</b><span class="d">${s.q}</span></p><div class="ab">${side('a', s.a)}${side('b', s.b)}</div><a class="res sys" href="#plan"><b>${s.out[0]}</b><b>${s.out[1]}</b><small>${s.small}</small><span class="sr">${s.link}</span></a></div>
${strip(br(t.lede), c.ui.cta)}
${facts(x, t.facts)}
<section class="plan" id="plan"><div class="pl1"><b class="smp">${c.ui.sample}</b><h2>${br(g.h)}</h2><p>${g.p}</p></div><table><thead><tr>${g.cols.map((y) => `<th scope="col">${y}</th>`).join('')}</tr></thead><tbody>${g.rows.map(([a, b, d]) => `<tr${d ? '' : ' class="rest"'}><td class="tm">${a}</td><th scope="row" class="d">${b}</th><td>${d}</td></tr>`).join('')}</tbody></table></section>
<section class="hand"><div class="hd1"><p class="ttl">${h.title}</p><h2>${br(h.h)}</h2><p>${h.p}</p></div>${[[h.yes, h.a, 1], [h.no, h.b, 0]].map(([y, l, ok]) => `<div class="${ok ? 'yes' : 'no1'}"><h3>${y}</h3><ul>${l.map((z) => `<li class="on">${box(ok)}${z}</li>`).join('')}</ul></div>`).join('')}</section>
${ask(t.faqH, faqs, t.faqMore, href(k, 'faq'))}
${reading(x, t.read, [18, 17, 12])}
${enquiry(k, { T: f, title: f.slip[0], titleEn: f.slip[1], names: c.svc, text: t.form, on: ['training'] })}`;
  return { title: t.title, description: t.description, paper: 'white', form: true, body, crumbs: crumbs(x, [], t.name), ld: [serviceLd(x, { name: t.name, description: t.description, type: 'AI training', url: abs(k, 'training') }), faqLd(faqs)] };
}
export const ready = ['zh-Hant', 'en', 'zh-Hans'];
