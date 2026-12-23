// About: who we are, how we deal with the two usual worries, the parts of a project, the steps, the rules we keep, the name.
import { href, EMAIL, COMPANY, OWNER } from '../config.mjs';
import { br, esc } from '../lib/html.mjs';
import { cta, sh, cols, table, list, enquiry } from '../parts.mjs';
import { top, crumbs } from '../service.mjs';

export const route = 'about';
export const css = ['about'];

export const copy = {
  'zh-Hant': {
    title: '關於我們｜香港軟件開發公司 Byteraft Limited',
    description: 'Byteraft Limited 是香港的軟件公司。這一頁說明我們負責哪些工作、怎樣分階段進行、哪幾步要你確認，以及完成之後甚麼屬於你。',
    name: '關於我們', line: '由設計到日後保養，|同一個團隊負責',
    lede: 'Byteraft Limited 是香港的軟件公司，為中小企、社企及非牟利機構做網站、訂單及庫存系統、手機 App 和 AI 方案，並負責日後的寄存和保養。',
    see: '看案例', note: '',
    labels: { phone: '電話', br: '商業登記號碼', address: '地址' },
    worry: { h: '出錢請人做系統，|最擔心甚麼', p: '不清楚錢用在哪裏，以及做的人日後失去聯絡。我們這樣處理。', items: [
      ['錢用在哪裏', '報價單逐項列明。三類工作的起步價和包括的範圍已經寫在<a class="tx" href="{pricing}">收費頁</a>，其他工作看過情況之後書面報價。範圍內的工作按報價收費，想增加功能，我們會先另外報價，你同意才做。'],
      ['日後找誰跟進', '程式碼、資料和帳戶都歸你，連同文件一併交接。你可以繼續請我們保養，可以自行管理，也可以交給另一間公司。'],
      ['做過甚麼', '為英國 IT9 開發的 <a class="tx" href="{alpha}">Alpha AIR</a>，在巴士上自動報出下一站。另外還有<a class="tx" href="{work}">三個樣本</a>，現在就可以打開試用。'],
      ['現成的已經夠用', '如果現成軟件夠用，我們會直接建議你買現成的。Blog 有<a class="tx" href="{blog}odoo-zoho-custom-cost/">一篇文章</a>，比較 Odoo、Zoho 和訂造系統的三年開支。']] },
    parts: { h: '我們負責的工作', items: [
      ['設計', '畫面和流程，先給你試用。'], ['前端', '網站和後台的畫面。'], ['手機 App', 'iOS 和 Android，連上架和更新。'], ['後端', '伺服器、資料庫，以及和其他系統的連接。'],
      ['AI', '客服、文件和資料核對。'], ['設備整合', 'GPS、屏幕、音響等現場設備。'], ['雲端', '自動化部署、備份和監察。'], ['保養', '更新、支援和日後的改進。']] },
    steps: {
      h: '五個步驟，|三次要你點頭', cols: ['步驟', '我們做的事', '你會收到', '你確認後|才繼續'],
      rows: [
        ['免費諮詢', '了解你的業務和想解決的問題，告訴你是否值得做，以及應該先做哪部分。', '建議方向', ''],
        ['書面報價', '列出每項功能、時間表和費用，範圍清楚寫明。', '報價及項目計劃', '確認報價，才開始'],
        ['設計', '先做出畫面設計和操作流程，讓你和同事試用、提出意見。', '可試用的設計稿', '確認設計，才開發'],
        ['開發及測試', '分階段開發，定期展示進度。完成後由你按事先寫好的驗收準則逐項測試。', '測試版本', '驗收之後，才上線'],
        ['上線及保養', '正式上線，教同事使用，之後繼續負責更新、備份和支援。', '使用說明及支援', ''],
      ],
    },
    terms: {
      h: '我們怎樣做事', p: '報價、保密、資料和擁有權怎樣處理，開始之前就可以知道。',
      list: [
        ['先寫清楚', '範圍和費用寫在報價內。更改範圍之前，先有新的書面報價。'],
        ['不勉強', '方案不適合你，或現成軟件已經足夠，我們會直接說明。'],
        ['保密', '需要先看內部文件或程式碼，可以在交換資料之前簽保密協議。'],
        ['客戶資料', '未經客戶同意，我們不會把客戶系統內的個人資料輸入第三方 AI 工具。'],
        ['修正期', '上線後發現不符合已確認範圍的錯誤，按合約訂明的修正期處理。'],
        ['擁有權', '付款之後，程式碼屬於你。帳戶以你公司的名義持有，資料可以隨時匯出。'],
      ],
    },
    story: { h: '名字的由來', p: ['byte 是電腦資料的基本單位，由八個 0 或 1 組成。', 'raft 是木筏：很多細小而可靠的部分綁在一起，即使其中一部分出現問題，整體仍然可以安全運作。這也是我們開發系統的方式。'], bits: '01000010', cap: '電腦就是這樣記下字母 B' },
    people: '你會見到的人',
    end: { h: '先談談|你的情況', p: '首次諮詢免費。收到書面報價之後，再決定是否開始。' }, rel: 'IT 承辦商和系統整合商：', relTo: '承辦商合作',
  },
  en: {
    title: 'About Byteraft Limited | Hong Kong Software Company',
    description: 'Byteraft Limited is a Hong Kong software company. What we take on, how the work runs in stages, which steps wait for your approval, and what belongs to you when it is finished.',
    name: 'About us', line: 'From design to upkeep,|done by one team',
    lede: 'Byteraft Limited is a Hong Kong software company. We build websites, order and stock systems, mobile apps and AI tools for small businesses, social enterprises and NGOs, then host and look after them.',
    see: 'See our work', note: '',
    labels: { phone: 'Phone', br: 'Business registration no.', address: 'Address' },
    worry: { h: 'What worries people|who pay for software', p: 'Not knowing where the money went, and losing touch with whoever built it. This is how we deal with both.', items: [
      ['Where the money goes', 'The quote lists it item by item. Starting prices for three kinds of work, and what they include, are on the <a class="tx" href="{pricing}">pricing page</a>. Other work is quoted in writing once we have seen what you need. Work inside the scope is charged as quoted. If you want more, you get a second quote first and decide then.'],
      ['Who looks after it later', 'The code, the data and the accounts are yours, handed over with documentation. You can keep us on for maintenance, run it yourself, or take it to another company.'],
      ['What we have built', '<a class="tx" href="{alpha}">Alpha AIR</a>, made for IT9 in the UK, announces the next stop on a bus. There are also <a class="tx" href="{work}">three samples</a> you can open now.'],
      ['When you can buy it', 'If software on the shelf would do the job, we will tell you to buy it. <a class="tx" href="{blog}odoo-zoho-custom-cost/">One of our articles</a> compares three years of Odoo, Zoho and a custom system.']] },
    parts: { h: 'The work we take on', items: [
      ['Design', 'Screens and steps, yours to try first.'], ['Frontend', 'Websites and dashboards.'], ['Mobile', 'iOS and Android, with store release and updates.'], ['Backend', 'Servers, databases and links to other systems.'],
      ['AI', 'Replies, documents and data checks.'], ['Devices', 'GPS, screens and audio on site.'], ['Cloud', 'Automated releases, backups and alerts.'], ['Support', 'Updates, help and later improvements.']] },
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
      h: 'How we work', p: 'How we handle quotes, confidentiality, data and ownership. Know it before we start.',
      list: [
        ['In writing', 'Scope and cost are in the quote. If the scope changes, a new written quote comes first.'],
        ['No pushing', 'If a plan does not suit you, or existing software is enough, we say so.'],
        ['Confidentiality', 'If we need to see internal documents or code first, an NDA can be signed before anything is exchanged.'],
        ['Client data', 'We do not put personal data from a client’s system into third-party AI tools without the client’s consent.'],
        ['Fixing errors', 'If something does not match the agreed scope after launch, it is handled within the correction period set in the contract.'],
        ['Ownership', 'Once paid for, the code is yours. Accounts are held in your company’s name and your data can be exported at any time.'],
      ],
    },
    story: { h: 'Where the name|comes from', p: ['A byte is the basic unit of computer data: eight 0s and 1s in a row.', 'A raft is many small, dependable parts lashed together. The whole stays afloat even if one part fails, and that is how we build systems.'], bits: '01000010', cap: 'How a computer writes the letter B' },
    people: 'The people you will meet',
    end: { h: 'Tell us how|things stand', p: 'The first consultation is free. Decide after you have the written quote.' }, rel: 'IT contractors and system integrators: ', relTo: 'how we take on subcontracts',
  },
  'zh-TW': {
    title: '關於我們｜Byteraft Limited 與台灣分公司｜軟體外包開發團隊',
    description: 'Byteraft Limited 是香港註冊的軟體公司，在台灣設有分公司。團隊涵蓋前端、後端、APP 與 DevOps，提供軟體外包開發與新創專用的月費制外包，由台灣分公司簽約並開立統一發票。',
    name: '關於我們', line: '從設計到上線後維護，|由同一個團隊負責',
    lede: 'Byteraft Limited 是香港註冊的軟體公司，在台灣設有分公司。台灣客戶直接和台灣分公司簽約、付款，取得統一發票，帳務處理和一般台灣廠商一樣。',
    see: '看案例', note: '',
    labels: { phone: '電話', br: '商業登記號碼', address: '地址' },
    worry: { h: '找人外包軟體，|最擔心什麼', p: '不清楚錢花在哪裡，以及做的人以後失去聯絡。我們這樣處理。', items: [
      ['錢花在哪裡', '<a class="tx" href="{outsource}">軟體外包開發</a>有書面報價，每項功能、時程和費用分開列明，想增加功能，我們會先另外報價，你確認後才進行。<a class="tx" href="{startup}">新創專用外包</a>每月固定費用，1 個月前通知就能終止。'],
      ['以後找誰維護', '程式碼、資料和帳號都歸你，連同文件一併交接。你可以繼續請我們維護，可以自己管理，也可以交給另一家公司。'],
      ['合作期間怎麼聯絡', '每週有一次視訊會議。平常用 Slack、LINE 或 Email 聯絡，我們會在 1 個工作天內回覆。'],
      ['做過什麼', '為英國 IT9 開發的 <a class="tx" href="{alpha}">Alpha AIR</a>，在公車上自動報出下一站。如果現成的軟體已經夠用，我們會建議你買現成的。']] },
    parts: { h: '我們負責的工作', items: [
      ['設計', '畫面和流程，先給你試用。'], ['前端', '網站和後台的畫面。'], ['手機 APP', 'iOS 和 Android，包括上架和更新。'], ['後端', '伺服器、資料庫，以及和其他系統的串接。'],
      ['AI', '客服、文件和資料核對。'], ['設備整合', 'GPS、螢幕、音響等現場設備。'], ['雲端', '自動化部署、備份和監控。'], ['維護', '更新、支援和後續改進。']] },
    terms: {
      h: '合約裡會寫什麼', p: '報價、保密、資料和著作權怎麼處理，開始之前就能知道。',
      list: [
        ['先寫清楚', '範圍和費用寫在報價裡。變更範圍之前，先有新的書面報價。'],
        ['不勉強', '方案不適合你，或現成的軟體已經足夠，我們會直接告訴你。'],
        ['保密', '需要先看內部文件或程式碼，可以在交換資料前簽保密協議（NDA）。'],
        ['客戶資料', '未經客戶同意，我們不會把客戶系統內的個人資料輸入第三方 AI 工具。'],
        ['保固', '保固期間和範圍寫在合約裡，不符合驗收條件的錯誤依合約修正。'],
        ['著作權', '原始碼和著作權依合約約定歸你所有，並寫明著作財產權移轉的時間。'],
      ],
    },
    story: { h: '名字的由來', p: ['byte 是電腦資料的基本單位，由八個 0 或 1 組成。', 'raft 是木筏：很多細小而可靠的部分綁在一起，即使其中一部分出現問題，整體仍然可以安全運作。這也是我們開發系統的方式。'], bits: '01000010', cap: '電腦就是這樣記下字母 B' },
    people: '你會見到的人',
    end: { h: '先聊聊|你的情況', p: '首次諮詢免費。收到書面報價或方案之後，再決定要不要開始。' }, rel: '兩種合作方式：', also: ['outsource', 'startup'],
  },
};

export function render(t, x) {
  const { k, c, F } = x; const tw = k === 'zh-TW'; const s = t.steps; const m = t.terms; const own = { phone: OWNER.phone, br: OWNER.brNumber, address: OWNER.address[k] || '' };
  const links = (p) => p.replace(/\{(\w+)\}/g, (_, r) => href(k, r)); const given = ['phone', 'br', 'address'].filter((f) => own[f]);
  const body = `${top(x, { name: t.name, line: t.line, lede: t.lede, acts: cta(c.ui.cta, '#enquiry') + cta(t.see, href(k, 'work'), 'g'), pic: 'about', alt: '', note: t.note })}
<div class="wt"><section class="sc"><div class="w">${sh(t.worry.h, t.worry.p)}${cols(t.worry.items.map(([h, p]) => [h, links(p)]), 2)}</div></section></div>
<section class="sc"><div class="w">${sh(t.parts.h)}${cols(t.parts.items, 4)}</div></section>
${s ? `<div class="wt"><section class="sc"><div class="w">${sh(s.h)}${table(s.cols, s.rows.map(([a, b, d, e], i) => [`${i + 1}　${a}`, b, `<b>${d}</b>`, e ? `<b class="yes">${e}</b>` : '']), { up: 3, cls: 'steps' })}</div></section></div>` : ''}
<section class="sc"><div class="w">${sh(m.h, m.p)}${list(m.list, 'li')}</div></section>
<div class="or"><section class="sc"><div class="w sp name"><div><h2>${br(t.story.h)}</h2><p class="bits b" aria-hidden="true">${t.story.bits}</p><p class="cap">${t.story.cap}</p></div><div class="prose">${t.story.p.map((p) => `<p>${p}</p>`).join('')}</div></div></section></div>
${OWNER.people.length ? `<section class="sc"><div class="w">${sh(t.people)}<ul class="ppl">${OWNER.people.map((q) => `<li>${q.photo ? `<img src="/assets/${q.photo}" alt="" loading="lazy">` : ''}<h3>${esc(q.name[k] || q.name['zh-Hant'])}</h3><p>${esc(q.role[k] || q.role['zh-Hant'])}</p></li>`).join('')}</ul></div></section>` : ''}
${enquiry(k, { T: F.form, names: c.svc, ...(tw ? { services: ['outsource', 'startup'] } : {}), text: t.end, after: `<p class="nx">${COMPANY}${given.map((f) => `<br>${t.labels[f]} ${esc(own[f])}`).join('')}</p><p class="nx">${t.rel}${t.also ? t.also.map((id) => `<a class="tx" href="${href(k, id)}">${c.svc[id][0]}</a>`).join('、') : `<a class="tx" href="${href(k, 'partners')}">${t.relTo}</a>`}</p>` })}`;
  return { title: t.title, description: t.description, form: true, body, crumbs: crumbs(x, [], t.name), ld: [{ '@type': 'AboutPage', name: t.title, about: { '@id': 'https://www.byteraft.io/#org' } }] };
}
export const ready = ['zh-Hant', 'en', 'zh-Hans', 'zh-TW'];
