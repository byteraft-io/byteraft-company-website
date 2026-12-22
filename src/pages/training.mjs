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
      b: { say: ['寫給家長：校舍維修，', '30/12 停課，9/1 上午補課，', '託管 28/12 前登記，', '一百字之內'], out: '各位家長：因校舍維修，本校 12 月 30 日（星期三）停課一天，1 月 9 日（星期六）上午補課。當日需要託管的學生，請於 12 月 28 日前向校務處登記。' },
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
      ['會使用哪些 AI 工具？', '按機構正在使用或打算使用的工具，例如 Microsoft 365 Copilot 或 Google Gemini，兩者官方都支援香港。我們不會推銷特定產品。'],
      ['用真實文件練習，安全嗎？', '我們會事先協助去除個人和敏感資料，或者改用模擬資料練習。'],
      ['培訓之後，有工作想做成系統呢？', '例如自動整理表格或回覆常見查詢，可以由我們接手開發，見<a class="tx" href="{ai}">AI 方案</a>。'],
    ],
    read: '相關文章',
    form: { hint: '例如：我們是一間社福機構，約二十位同事，想學用 AI 寫活動報告和整理會議紀錄。' },
  },
};

const box = (ok) => (ok ? `<span class="box">${tick()}</span>` : '<span class="box"><svg class="tick" viewBox="0 0 34 34" aria-hidden="true"><path pathLength="1" d="M5 5C13 14 22 22 30 30M29 4C21 13 13 21 4 30"/></svg></span>');
export function render(t, x) {
  const { k, c, F } = x; const f = F.form; const s = t.sheet; const g = t.plan; const h = t.hand; const faqs = t.faq.map(([q, v]) => [q, v.replace('{ai}', href(k, 'ai'))]);
  const side = (id, o) => `<div class="s${id}"><p class="ltr" aria-hidden="true">${id.toUpperCase()}${id === 'b' ? '<svg viewBox="0 0 160 150"><path class="rl" d="M118 16C84 2 26 14 14 62C4 108 48 142 92 136C136 130 156 92 146 56C138 26 96 8 56 22"/></svg>' : ''}</p><h2 class="sr">${id.toUpperCase()}</h2><p class="say">${o.say.map((y) => pen(y)).join(' ')}</p><p class="lab">${s.ans}</p><p class="out">${o.out}</p>${o.red ? `<p class="red1">${o.red.map((y) => pen(y, { cls: 'r' })).join(' ')}</p>` : ''}</div>`;
  const body = `<section class="top ttop"><nav class="crumb" aria-label="${c.ui.crumbs}"><ol><li><a href="${href(k, 'home')}">${c.ui.home}</a></li><li aria-current="page">${t.name}</li></ol><b class="smp">${c.ui.sample}</b></nav>
<h1 style="--d:150;--p:88">${br(t.name)}<small>${br(t.line)}</small></h1></section>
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
export const ready = ['zh-Hant'];
