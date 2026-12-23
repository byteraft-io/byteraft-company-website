// About: the letterhead. The name has eight letters and a byte has eight bits, so the letterhead is a raft of eight logs:
// one letter and one part of the work on each. Under it the letter, the five steps and the terms from the back of the form.
import { href, EMAIL, COMPANY, OWNER } from '../config.mjs';
import { br, lines, titled, esc } from '../lib/html.mjs';
import { tick } from '../lib/pen.mjs';
import { strip, crumbs } from '../service.mjs';

export const route = 'about';
export const css = ['service', 'about'];

export const copy = {
  'zh-Hant': {
    title: '關於我們｜香港軟件開發公司 Byteraft Limited',
    description: 'Byteraft Limited 是香港的軟件公司。這一頁說明一個項目由哪些工作組成、分哪五步進行、哪三步要你確認，以及完成之後甚麼屬於你。',
    name: '關於我們', line: '一個項目的八部分工作，|由同一個團隊負責',
    raft: [
      ['設計', '畫面和流程，|先給你試用'], ['前端', '網站和|後台的畫面'], ['手機 App', 'iOS、Android|上架和更新'], ['後端', '伺服器、資料庫|和其他系統'],
      ['AI', '客服、文件|和資料核對'], ['設備整合', 'GPS、屏幕、|音響等設備'], ['雲端', '自動化部署、|備份和監察'], ['保養', '更新、支援|和日後的改進'],
    ],
    place: '香港', labels: { phone: '電話', br: '商業登記號碼', address: '地址' },
    letter: {
      to: '敬啟者：',
      p: [
        '出錢請人做系統，最擔心兩件事：不清楚錢用在哪裏，以及做的人日後失去聯絡。這封信說明我們怎樣處理這兩件事。',
        'Byteraft Limited 是香港的軟件公司，為中小企、社企及非牟利機構做網站、訂單及庫存系統、手機 App 和 AI 方案，並負責日後的寄存和保養。',
        '錢用在哪裏，報價單會逐項列明。三類工作的起步價和包括的範圍已經寫在<a class="tx" href="{pricing}">收費頁</a>，其他工作看過情況之後書面報價。範圍內的工作按報價收費，想增加功能，我們會先另外報價，你同意才做。',
        '至於日後，程式碼、資料和帳戶都歸你，連同文件一併交接。你可以繼續請我們保養，可以自行管理，也可以交給另一間公司。',
        '想看我們做過的系統，可以看為英國 IT9 開發的 <a class="tx" href="{alpha}">Alpha AIR</a>，它在巴士上自動報出下一站。另外還有<a class="tx" href="{work}">三個樣本</a>，現在就可以打開試用。',
        '如果現成軟件已經夠用，我們會建議你買現成的。Blog 有<a class="tx" href="{blog}odoo-zoho-custom-cost/">一篇文章</a>，比較 Odoo、Zoho 和訂造系統的三年開支。',
      ],
      end: '謹啟',
    },
    story: { h: '名字的由來', p: ['byte 是電腦資料的基本單位，由八個 0 或 1 組成。', 'raft 是木筏：很多細小而可靠的部分綁在一起，即使其中一部分出現問題，整體仍然可以安全運作。這也是我們開發系統的方式。', 'Byteraft 剛好有八個字母，所以上面的木筏有八條木。'], bits: '01000010', cap: '電腦就是這樣記下字母 B' },
    steps: {
      h: '五個步驟，|三次要你點頭', cols: ['步驟', '我們做的事', '你會收到', '你確認後才繼續'],
      rows: [
        ['免費諮詢', '了解你的業務和想解決的問題，告訴你是否值得做，以及應該先做哪部分。', '建議方向', ''],
        ['書面報價', '列出每項功能、時間表和費用，範圍清楚寫明。', '報價及項目計劃', '確認報價，才開始'],
        ['設計', '先做出畫面設計和操作流程，讓你和同事試用、提出意見。', '可試用的設計稿', '確認設計，才開發'],
        ['開發及測試', '分階段開發，定期展示進度。完成後由你按事先寫好的驗收準則逐項測試。', '測試版本', '驗收之後，才上線'],
        ['上線及保養', '正式上線，教同事使用，之後繼續負責更新、備份和支援。', '使用說明及支援', ''],
      ],
    },
    terms: {
      h: '背面的條款，|用大字印', p: '單據的條款通常印在背面，字細得看不清。我們的六條放在這裏。',
      list: [
        ['先寫清楚', '範圍和費用寫在報價內。更改範圍之前，先有新的書面報價。'],
        ['不勉強', '方案不適合你，或現成軟件已經足夠，我們會直接說明。'],
        ['保密', '需要先看內部文件或程式碼，可以在交換資料之前簽保密協議。'],
        ['客戶資料', '未經客戶同意，我們不會把客戶系統內的個人資料輸入第三方 AI 工具。'],
        ['修正期', '上線後發現不符合已確認範圍的錯誤，按合約訂明的修正期處理。'],
        ['擁有權', '付款之後，程式碼屬於你。帳戶以你公司的名義持有，資料可以隨時匯出。'],
      ],
    },
    people: '你會見到的人',
    end: '首次諮詢免費。收到書面報價之後，再決定是否開始。', rel: 'IT 承辦商和系統整合商', relTo: '承辦商合作：軟件及 AI 開發分判',
  },
  en: {
    title: 'About Byteraft Limited | Hong Kong Software Company',
    description: 'Byteraft Limited is a Hong Kong software company. What goes into a project, the five steps it takes, the three you approve, and what belongs to you when it is finished.',
    name: 'About us', line: 'Eight parts of one job,|done by one team',
    raft: [
      ['Design', 'Screens and steps, yours to try'], ['Frontend', 'Websites and dashboards'], ['Mobile', 'iOS, Android, store release'], ['Backend', 'Servers, databases, links'],
      ['AI', 'Replies, documents, data checks'], ['Devices', 'GPS, screens and audio on site'], ['Cloud', 'Releases, backups, alerts'], ['Support', 'Updates, help, improvements'],
    ],
    place: 'Hong Kong', labels: { phone: 'Phone', br: 'Business registration no.', address: 'Address' },
    letter: {
      to: 'Dear reader,',
      p: [
        'People who pay for software worry about two things: not knowing where the money went, and losing touch with whoever built it. This letter explains how we deal with both.',
        'Byteraft Limited is a Hong Kong software company. We build websites, order and stock systems, mobile apps and AI tools for small businesses, social enterprises and NGOs, then host and look after them.',
        'Where the money goes is written in the quote, item by item. Starting prices for three kinds of work, and what they include, are on the <a class="tx" href="{pricing}">pricing page</a>. Other work is quoted in writing once we have seen what you need. Work inside the scope is charged as quoted. If you want more, you get a second quote first and decide then.',
        'As for later, the code, the data and the accounts are yours, handed over with documentation. You can keep us on for maintenance, run it yourself, or take it to another company.',
        'To see something we built, read about <a class="tx" href="{alpha}">Alpha AIR</a>, made for IT9 in the UK, which announces the next stop on a bus. There are also <a class="tx" href="{work}">three samples</a> you can open now.',
        'If software you can buy today would do the job, we will tell you to buy it. <a class="tx" href="{blog}odoo-zoho-custom-cost/">One of our articles</a> compares three years of Odoo, Zoho and a custom system.',
      ],
      end: 'Yours faithfully,',
    },
    story: { h: 'Where the name comes from', p: ['A byte is the basic unit of computer data: eight 0s and 1s in a row.', 'A raft is many small, dependable parts lashed together. The whole stays afloat even if one part fails, and that is how we build systems.', 'Byteraft happens to have eight letters, which is why the raft above has eight logs.'], bits: '01000010', cap: 'How a computer writes the letter B' },
    steps: {
      h: 'Five steps.|Three wait for you', cols: ['Step', 'What we do', 'What you get', 'Needs your approval'],
      rows: [
        ['Free consultation', 'We learn about your business and the problem, then say whether it is worth doing and what to do first.', 'Our recommendation', ''],
        ['Written quote', 'Every feature, the timeline and the cost, with the scope written down.', 'Quote and project plan', 'Work starts once you approve'],
        ['Design', 'Screens and workflows come first, so you and your staff can try them and comment.', 'A clickable design', 'Built once you approve'],
        ['Build and test', 'Built in stages, with regular progress demos. You test the result against criteria agreed in advance.', 'A test version', 'Goes live once you accept'],
        ['Launch and support', 'We go live, train your staff, and keep handling updates, backups and support.', 'User guide and support', ''],
      ],
    },
    terms: {
      h: 'The small print,|in large type', p: 'Terms usually sit on the back of the form in type nobody can read. Here are our six.',
      list: [
        ['In writing', 'Scope and cost are in the quote. If the scope changes, a new written quote comes first.'],
        ['No pushing', 'If a plan does not suit you, or existing software is enough, we say so.'],
        ['Confidentiality', 'If we need to see internal documents or code first, an NDA can be signed before anything is exchanged.'],
        ['Client data', 'We do not put personal data from a client’s system into third-party AI tools without the client’s consent.'],
        ['Fixing errors', 'If something does not match the agreed scope after launch, it is handled within the correction period set in the contract.'],
        ['Ownership', 'Once paid for, the code is yours. Accounts are held in your company’s name and your data can be exported at any time.'],
      ],
    },
    people: 'The people you will meet',
    end: 'The first consultation is free. Decide after you have the written quote.', rel: 'IT contractors and system integrators', relTo: 'How we take on software and AI subcontracts',
  },
  'zh-TW': {
    title: '關於我們｜Byteraft Limited 與台灣分公司｜軟體外包開發團隊',
    description: 'Byteraft Limited 是香港註冊的軟體公司，在台灣設有分公司。團隊涵蓋前端、後端、APP 與 DevOps，提供軟體外包開發與新創專用的月費制外包，由台灣分公司簽約並開立統一發票。',
    name: '關於我們', line: '一個專案的八部分工作，|由同一個團隊負責',
    raft: [
      ['設計', '畫面和流程，|先給你試用'], ['前端', '網站和|後台的畫面'], ['手機 APP', 'iOS、Android|上架和更新'], ['後端', '伺服器、資料庫|和其他系統'],
      ['AI', '客服、文件|和資料核對'], ['設備整合', 'GPS、螢幕、|音響等設備'], ['雲端', '自動化部署、|備份和監控'], ['維護', '更新、支援|和後續改進'],
    ],
    place: '香港公司，台灣分公司', labels: { phone: '電話', br: '商業登記號碼', address: '地址' },
    letter: {
      to: '您好：',
      p: [
        '找人外包軟體，最擔心兩件事：不清楚錢花在哪裡，以及做的人以後失去聯絡。這封信說明我們怎麼處理這兩件事。',
        'Byteraft Limited 是香港註冊的軟體公司，在台灣設有分公司。台灣客戶直接和台灣分公司簽約、付款，取得統一發票，帳務處理和一般台灣廠商一樣。',
        '錢花在哪裡，看你選哪一種合作方式。<a class="tx" href="{outsource}">軟體外包開發</a>有書面報價，每項功能、時程和費用分開列明，想增加功能，我們會先另外報價，你確認後才進行。<a class="tx" href="{startup}">新創專用外包</a>每月固定費用，1 個月前通知就能終止。',
        '合作期間，每週有一次視訊會議。平常用 Slack、LINE 或 Email 聯絡，我們會在 1 個工作天內回覆。',
        '至於以後，程式碼、資料和帳號都歸你，連同文件一併交接。你可以繼續請我們維護，可以自己管理，也可以交給另一家公司。',
        '想看我們做過的系統，可以看為英國 IT9 開發的 <a class="tx" href="{alpha}">Alpha AIR</a>，它在公車上自動報出下一站。如果現成的軟體已經夠用，我們會建議你買現成的。',
      ],
      end: '敬上',
    },
    story: { h: '名字的由來', p: ['byte 是電腦資料的基本單位，由八個 0 或 1 組成。', 'raft 是木筏：很多細小而可靠的部分綁在一起，即使其中一部分出現問題，整體仍然可以安全運作。這也是我們開發系統的方式。', 'Byteraft 剛好有八個字母，所以上面的木筏有八根木頭。'], bits: '01000010', cap: '電腦就是這樣記下字母 B' },
    terms: {
      h: '合約裡會寫的|六件事', p: '合約的條款常常字小又難懂。最重要的六條，先用大字放在這裡。',
      list: [
        ['先寫清楚', '範圍和費用寫在報價裡。變更範圍之前，先有新的書面報價。'],
        ['不勉強', '方案不適合你，或現成的軟體已經足夠，我們會直接告訴你。'],
        ['保密', '需要先看內部文件或程式碼，可以在交換資料前簽保密協議（NDA）。'],
        ['客戶資料', '未經客戶同意，我們不會把客戶系統內的個人資料輸入第三方 AI 工具。'],
        ['保固', '保固期間和範圍寫在合約裡，不符合驗收條件的錯誤依合約修正。'],
        ['著作權', '原始碼和著作權依合約約定歸你所有，並寫明著作財產權移轉的時間。'],
      ],
    },
    people: '你會見到的人',
    end: '首次諮詢免費。收到書面報價或方案之後，再決定要不要開始。', rel: '兩種合作方式', also: ['outsource', 'startup'],
  },
  'zh-Hans': { letter: { to: '您好：', end: '敬上' }, steps: { h: '五个步骤，|三次由你点头' } },
};

const LETTERS = [...'Byteraft'];
// uneven ends, as real logs have
const NEAR = [26, 6, 19, 2, 15, 9, 24, 4], FAR = [8, 24, 5, 17, 27, 6, 20, 12];
/** Eight logs and two poles, tied where they cross. `flat`: the logs lie across, for a phone. */
function raft({ flat, len, across, poles, thick }) {
  const w = across / 8; const at = (a, b) => (flat ? `${b} ${a}` : `${a} ${b}`); const p = (...pts) => pts.map(([c, a, b]) => c + at(+a.toFixed(1), +b.toFixed(1))).join(''); const k = flat ? 0.42 : 1;
  const pad = flat ? 0 : 56; const wide = across + pad * 2; const x = (i) => pad + i * w; const bow = 15 * k;
  const logs = LETTERS.map((_, i) => { const a = x(i) + 1.5 * k, z = x(i + 1) - 1.5 * k, m = (a + z) / 2; const t = NEAR[i] * k + bow, e = len - FAR[i] * k - bow;
    const curve = (c1, c2) => `Q${at(+m.toFixed(1), +c1.toFixed(1))} ${at(+(c2[0]).toFixed(1), +c2[1].toFixed(1))}`;
    const grain = [[a + 11 * k, t + 26 * k, t + (120 + (i % 3) * 40) * k], [z - 10 * k, e - (70 + (i % 4) * 30) * k, e - 14 * k], [a + 20 * k, e - (40 + (i % 2) * 30) * k, e - 10 * k]].map(([g, s, f]) => `<path class="l" d="${p(['M', g, s], ['L', g, f])}"/>`).join('');
    return `<path class="lg" d="${p(['M', a, t])}${curve(t - bow * 2, [z, t])}${p(['L', z, e])}${curve(e + bow * 2, [a, e])}Z"/>${grain}`; }).join('');
  const ties = poles.map((y) => { const from = flat ? -4 : 8, to = flat ? across + 4 : wide - 8; const bar = `<path class="pl" d="${p(['M', from, y - thick / 2], ['L', to, y - thick / 2], ['L', to, y + thick / 2], ['L', from, y + thick / 2])}Z"/>`; const r = thick * 0.95, s = thick * 0.82;
    const knots = LETTERS.map((_, i) => { const c = x(i) + w / 2; const d1 = p(['M', c - r, y - s], ['L', c + r, y + s]), d2 = p(['M', c + r, y - s], ['L', c - r, y + s]); return `<path class="rp0" d="${d1}"/><path class="rp1" d="${d1}"/><path class="rp0" d="${d2}"/><path class="rp1" d="${d2}"/>`; }).join('');
    return bar + knots; }).join('');
  const box = flat ? [len, across] : [wide, len];
  return `<svg class="${flat ? 'phone' : 'wide'}" viewBox="0 0 ${box[0]} ${box[1]}" aria-hidden="true">${logs}${ties}</svg>`;
}

export function render(t, x) {
  const { k, c } = x; const L = t.letter; const s = t.steps; const m = t.terms; const own = { phone: OWNER.phone, br: OWNER.brNumber, address: OWNER.address[k] || '' };
  const links = (p) => p.replace(/\{(\w+)\}/g, (_, r) => href(k, r));
  const body = `<section class="ltop"><nav class="crumb" aria-label="${c.ui.crumbs}"><ol><li><a href="${href(k, 'home')}">${c.ui.home}</a></li><li aria-current="page">${t.name}</li></ol></nav>
<h1>${t.name}<small>${lines(t.line)}</small></h1>
<div class="raft">${raft({ len: 640, across: 1328, poles: [248, 500], thick: 30 })}${raft({ flat: true, len: 374, across: 528, poles: [18, 338], thick: 13 })}<ol>${t.raft.map(([h, p], i) => `<li><b class="lt" aria-hidden="true">${LETTERS[i]}</b><h2>${h}</h2><p>${br(p)}</p></li>`).join('')}</ol></div></section>
<p class="lhead"><b>${COMPANY}</b><span>${t.place}</span>${['phone', 'br', 'address'].filter((f) => own[f]).map((f) => `<span>${t.labels[f]} ${esc(own[f])}</span>`).join('')}<a href="mailto:${EMAIL}">${EMAIL}</a></p>
<section class="letter"><div class="lb"><p>${L.to}</p>${L.p.map((p) => `<p>${links(p)}</p>`).join('')}<p class="by">${k === 'en' ? `${L.end}<br><b class="d">${COMPANY}</b>` : `<b class="d">${COMPANY}</b>　${L.end}`}</p></div>
<div class="nm"><h2>${t.story.h}</h2><p>${t.story.p[0]}</p><p class="bits" aria-hidden="true">${[...t.story.bits].map((b) => `<i>${b}</i>`).join('')}</p><p class="cap">${t.story.cap}</p>${t.story.p.slice(1).map((p) => `<p>${p}</p>`).join('')}</div></section>
${OWNER.people.length ? `<section class="ppl"><h2>${t.people}</h2><ul>${OWNER.people.map((q) => `<li>${q.photo ? `<img src="/assets/${q.photo}" alt="" loading="lazy">` : ''}<h3>${esc(q.name[k] || q.name['zh-Hant'])}</h3><p>${esc(q.role[k] || q.role['zh-Hant'])}</p></li>`).join('')}</ul></section>` : ''}
${s ? `<section class="steps"><h2>${titled(s.h)}</h2><table><colgroup><col class="c1"><col class="c2"><col><col class="c4"><col class="c5"></colgroup><thead><tr><th class="d" scope="col" colspan="2">${s.cols[0]}</th><th class="d" scope="col">${s.cols[1]}</th><th class="d" scope="col">${s.cols[2]}</th><th class="d" scope="col">${s.cols[3]}</th></tr></thead><tbody>${s.rows.map(([h, p, get, ok], i) => `<tr id="step-${i + 1}"><td class="nn" aria-hidden="true">${i + 1}</td><th class="d" scope="row">${h}</th><td class="do">${p}</td><td class="get d"><small class="on1" aria-hidden="true">${s.cols[2]}</small>${get}</td><td class="ok${ok ? ' on' : ''}">${ok ? `<div><span class="box">${tick()}</span><b class="d">${ok}</b></div>` : ''}</td></tr>`).join('')}</tbody></table></section>` : ''}
<section class="terms${s ? '' : ' first'}"><div class="tt"><h2>${titled(m.h)}</h2><p>${m.p}</p></div><ol>${m.list.map(([h, p], i) => `<li><span class="n1" aria-hidden="true">${i + 1}</span><h3>${h}</h3><p>${p}</p></li>`).join('')}</ol></section>
${strip(t.end, c.ui.cta, href(k, 'contact'))}
<p class="wrel"><span>${t.rel}</span>${t.also ? t.also.map((id) => `<a class="tx d" href="${href(k, id)}">${c.svc[id][0]}</a>`).join('') : `<a class="tx d" href="${href(k, 'partners')}">${t.relTo}</a>`}</p>`;
  return { title: t.title, description: t.description, paper: 'white', body, crumbs: crumbs(x, [], t.name), ld: [{ '@type': 'AboutPage', name: t.title, about: { '@id': 'https://www.byteraft.io/#org' } }] };
}
export const ready = ['zh-Hant', 'en', 'zh-Hans', 'zh-TW'];
