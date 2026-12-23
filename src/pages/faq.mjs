// Questions. A roll of numbered tickets: every question has its own number in red, and the five stretches of the roll at
// the top say which numbers belong together. The answer that is open lies on yellow paper.
import { EMAIL, href } from '../config.mjs';
import { br, nobr } from '../lib/html.mjs';
import { cta, faqLd } from '../parts.mjs';
import { top, crumbs } from '../service.mjs';

export const route = 'faq';
export const css = ['service', 'faq'];

export const copy = {
  'zh-Hant': {
    title: '常見問題｜報價、付款、交接及保密｜Byteraft 香港',
    description: '找人做網站、App 或系統之前常問的 20 條問題：第一次聯絡要準備甚麼、報價之後會不會加價、怎樣才算完成、程式碼屬於誰，以及客戶資料怎樣處理。',
    name: '常見問題', line: '{n} 條，按你會|遇到的次序排列', to: '至',
    groups: [
      { id: 'start', h: '開始之前', items: [
        ['第一次聯絡，要準備甚麼？', '用幾句話說明你想解決的問題已經足夠。如有現有網站、表格或畫面截圖，可以一併附上，但請先遮蓋客戶資料，也不要傳送密碼。'],
        ['只有一個想法，還未想清楚功能，可以查詢嗎？', '可以。首次諮詢會先了解誰會使用、要解決甚麼問題，再建議第一階段應該做甚麼。'],
        ['其他公司做到一半的項目，可以接手嗎？', '可以先評估。我們會檢查程式碼、伺服器和帳戶，再告訴你哪些可以保留、哪些需要重做。如果重新開發更划算，也會直接說明。'],
        ['你們會拒絕項目嗎？', '會。如果現成軟件已經合用、時間不可行，或者項目不是我們擅長的範圍，我們會在諮詢時告訴你。'],
      ] },
      { id: 'price', h: '報價及付款', items: [
        ['大概要多少錢？', '公司網站 HK$18,000 起，訂單管理系統 HK$68,000 起，AI 程式碼審查 HK$4,800 起。<a class="tx" href="{pricing}">收費頁</a>列明每個價錢包括甚麼。其他服務會在首次諮詢後報價。'],
        ['報價之後會加價嗎？', '報價範圍內的工作會按報價收費。如果你想增加功能或更改範圍，我們會先提交書面報價，你確認後才會進行。'],
        ['如何付款？', '按報價或合約訂明的階段付款，每個階段都會寫明交付內容和付款日期。'],
        ['除了開發費，還有甚麼費用？', '常見的有域名、雲端伺服器、短訊、付款平台手續費、AI 服務用量，以及 App Store 和 Google Play 的開發者帳戶費用。報價時會列出你的項目需要哪些。'],
      ] },
      { id: 'process', h: '開發期間', items: [
        ['一個項目需要多久？', '視乎功能和你們確認內容的速度。書面報價會附上時間表。如果有必須趕上的日期，請在首次聯絡時告訴我們。'],
        ['設計不滿意，可以修改嗎？', '可以。我們會先讓你試用設計稿，你確認後才開始開發。在設計階段修改，比開發後才修改更省時間。'],
        ['我們需要安排同事配合嗎？', '需要一位負責人，協助提供資料、解釋工作流程和確認成果。其他同事可以在試用階段提出意見。'],
        ['怎樣才算完成？', '開始前會列明驗收準則。完成後由你按準則逐項測試，我們修正不符合的地方，再正式上線。'],
      ] },
      { id: 'after', h: '上線及交接', items: [
        ['完成後會收到甚麼？', '程式碼、技術文件、使用說明，以及以你公司名義持有的帳戶。具體項目會寫在報價內。'],
        ['上線後發現錯誤，要另外收費嗎？', '不符合已確認範圍的錯誤，會按合約訂明的修正期處理。修正期之後的支援、新功能和第三方服務改動，可以納入保養協議或另行報價。'],
        ['一定要由你們保養嗎？', '不一定。你可以自行管理，或者交給其他公司。無論有沒有簽保養協議，程式碼和文件都會完整交接。'],
        ['日後想轉用其他公司，可以嗎？', '可以。程式碼、資料和帳戶本來就屬於你，我們會按協議協助交接。'],
        ['其他人寫好的系統，可以請你們寄存嗎？', '可以，但要先完成程式碼審查，並修正高風險的問題。寄存費按用量和範圍報價。只供內部使用的系統，可以加設登入，讓指定的同事才能開啟。詳情見<a class="tx" href="{aicode#hosting}">AI 程式碼審查及寄存</a>。'],
      ] },
      { id: 'data', h: '資料及保密', items: [
        ['可以簽保密協議嗎？', '可以。如果需要先看內部文件或程式碼，可以在交換資料前簽署。'],
        ['你們會怎樣處理|我們的客戶資料？', '只會在工作需要時查閱，並盡量使用測試資料或已去除個人資料的副本。未經你同意，不會輸入第三方 AI 工具。詳情見<a class="tx" href="{privacy}">私隱政策</a>。'],
        ['系統會儲存個人資料，需要注意甚麼？', '只收集需要的資料、限制誰可以查看，並訂明何時刪除。我們會在設計時一併考慮，但不提供法律意見；如涉及敏感資料，建議同時徵詢律師。'],
      ] },
    ],
    end: ['你的問題|不在這裏？', '寫下來就可以，我們會以電郵回覆。也可以直接電郵至 {email}。', '寫下問題'],
  },
  en: {
    title: 'FAQ | Quotes, payment, handover and confidentiality | Byteraft Hong Kong',
    description: 'Twenty questions people ask before hiring someone to build a website, an app or a system: what to prepare, whether the price can go up, who owns the code and how data is handled.',
    name: 'Questions', line: '{n} of them, in the|order they come up', to: 'to',
    groups: [
      { id: 'start', h: 'Before you|start', items: [
        ['What should I prepare before getting in touch?', 'A few sentences about the problem are enough. You can attach an existing website, spreadsheet or screenshot, but hide customer details first and do not send passwords.'],
        ['I only have an idea and no feature list. Can I still ask?', 'Yes. In the first consultation we work out who will use it and what it should solve, then suggest what to build first.'],
        ['Can you take over a project another company left unfinished?', 'We can assess it. We check the code, servers and accounts, then tell you what can be kept and what needs redoing. If starting again is better value, we will say so.'],
        ['Do you ever turn projects down?', 'Yes. If existing software already does the job, the timing will not work or it is not something we are good at, we tell you during the consultation.'],
      ] },
      { id: 'price', h: 'Quotes and|payment', items: [
        ['Roughly how much does it cost?', 'Company websites start at HK$18,000, order management systems at HK$68,000 and AI code reviews at HK$4,800. The <a class="tx" href="{pricing}">pricing page</a> shows what each price covers. Other services are quoted after the first consultation.'],
        ['Will the price go up after you quote?', 'Work within the quoted scope is charged as quoted. If you want to add features or change the scope, we send a written quote first and start only after you accept it.'],
        ['How do payments work?', 'In stages set out in the quote or contract. Each stage states what is delivered and when payment is due.'],
        ['What will I pay for besides development?', 'Often a domain name, a cloud server, SMS, payment platform fees, AI usage, and App Store or Google Play developer accounts. The quote lists the ones your project needs.'],
      ] },
      { id: 'process', h: 'During the|project', items: [
        ['How long does a project take?', 'It depends on the features and how quickly your side can confirm things. The written quote comes with a timeline. If there is a date you must meet, tell us at the start.'],
        ['What if I do not like the design?', 'We change it. You try the design before development starts, because changes are quicker at that stage than after the system is built.'],
        ['Will our staff need to be involved?', 'We need one person who can provide information, explain how the work is done and confirm results. Others can give feedback when they try it.'],
        ['How do we agree that it is finished?', 'We write down the acceptance criteria before starting. You test against them, we fix anything that does not meet them, and then it goes live.'],
      ] },
      { id: 'after', h: 'Launch and|handover', items: [
        ['What do we receive at the end?', 'The code, technical documents, a user guide and accounts held in your company’s name. The quote lists the exact items.'],
        ['Do you charge for fixing errors found after launch?', 'Errors against the agreed scope are handled within the correction period set out in the contract. Later support, new features and changes to third-party services can go into a maintenance agreement or be quoted separately.'],
        ['Do we have to use you for maintenance?', 'No. You can run it yourself or give it to another company. We hand over all the code and documents whether or not you sign a maintenance agreement.'],
        ['Can we move to another company later?', 'Yes. The code, data and accounts are already yours, and we help with the handover as agreed.'],
        ['Can you host a system that someone else built?', 'Yes, once we have reviewed its code and the high-risk problems are fixed. Hosting is quoted by usage and scope. If only your own staff use the system, we can add a login so that nobody else can open it. See <a class="tx" href="{aicode#hosting}">AI code review and hosting</a>.'],
      ] },
      { id: 'data', h: 'Data and|confidentiality', items: [
        ['Will you sign an NDA?', 'Yes. If we need to see internal documents or code, we can sign one before you share them.'],
        ['How do you handle our customers’ data?', 'We look at it only when the work requires it, and use test data or copies with personal details removed where we can. We do not put it into third-party AI tools without your consent. See our <a class="tx" href="{privacy}">privacy policy</a>.'],
        ['Our system will store personal data. What should we watch for?', 'Collect only what you need, limit who can see it and decide when it is deleted. We build this into the design but do not give legal advice. For sensitive data, speak to a lawyer as well.'],
      ] },
    ],
    end: ['Not on|the list?', 'Write it down and we will reply by email. You can also write to {email}.', 'Ask a question'],
  },
  'zh-TW': {
    title: '常見問題｜軟體外包與新創專用外包｜Byteraft',
    description: '與 Byteraft 合作前的常見問題：需求準備、報價與付款、統一發票、需求變更、驗收與保固、原始碼與著作權歸屬、保密協議與個資處理。',
    name: '常見問題', line: '{n} 題，依你會|遇到的順序排列', to: '至',
    groups: [
      { id: 'start', h: '合作之前', items: [
        ['第一次聯絡需要準備什麼？', '用幾句話說明想解決的問題就可以。如果有現有的網站、表單或畫面截圖，可以一起附上，但請先遮蔽客戶個資，也不要寄送密碼。'],
        ['可以接手其他廠商|做到一半的專案嗎？', '可以先評估。我們會檢查程式碼、主機和帳號，再告訴你哪些可以保留、哪些需要重做。如果重新開發比較划算，也會直接說明。'],
        ['你們是香港公司，合約要跟誰簽？', '由我們的台灣分公司和你簽約、收款並開立統一發票。公司資訊請見<a class="tx" href="{legal}">法律聲明</a>。'],
        ['可以到公司開會嗎？', '平常以視訊會議進行。如果需要當面討論，可以在諮詢時提出，我們再一起安排。'],
      ] },
      { id: 'price', h: '報價與付款', items: [
        ['為什麼網站上沒有列價格？', '同樣是一套系統，功能和規模不同，費用可能差很多。我們會先了解需求，再提供逐項列明的書面報價，讓你決定哪些先做。'],
        ['報價之後會追加費用嗎？', '報價範圍內的工作依報價收費。如果要新增功能或變更範圍，我們會先提出書面報價，你確認後才進行。'],
        ['付款方式是什麼？', '軟體外包依合約約定的里程碑分期付款；新創專用外包按月付費，不需要一大筆訂金。'],
        ['除了開發費，還有哪些費用？', '常見的有網域、雲端主機、簡訊、金流手續費、AI 服務用量，以及 App Store 和 Google Play 的開發者帳號費用。報價時會列出你的專案需要哪些。'],
      ] },
      { id: 'process', h: '開發與驗收', items: [
        ['專案需要多久？', '取決於功能，以及你確認內容的速度。書面報價會附上時程。如果有一定要趕上的日期，請在第一次聯絡時告訴我們。'],
        ['開發到一半想改需求，怎麼處理？', '軟體外包會先評估對時程和費用的影響，提出書面報價，你同意後才調整。新創專用外包則在每月排定優先順序時直接調整。'],
        ['怎麼驗收？', '開始前就把驗收條件寫進合約。完成後由你逐項測試，不符合的地方由我們修正，再正式上線。'],
        ['上線後有保固嗎？', '保固期間和範圍會寫在合約裡，不符合驗收條件的錯誤依合約修正。保固之後的維護、新功能和第三方服務異動，可以簽維護合約或另外報價。'],
      ] },
      { id: 'data', h: '著作權與個資', items: [
        ['原始碼和著作權屬於誰？', '依合約約定歸你所有，並在合約中寫明著作財產權的歸屬與移轉時間。使用到的開放原始碼套件，仍依各自的授權條款。'],
        ['可以簽保密協議嗎？', '可以。如果需要先看內部文件或程式碼，可以在交換資料前簽署保密協議（NDA）。'],
        ['你們會怎麼處理|我們的客戶資料？', '只在工作需要時查看，並盡量使用測試資料或去識別化的副本。你來信時提供的個資如何使用，請見<a class="tx" href="{privacy}">隱私權政策</a>。'],
        ['之後想換廠商，可以嗎？', '可以。程式碼、資料和帳號都以你公司名義持有，我們會依合約協助交接。'],
      ] },
    ],
    end: ['你的問題|不在這裡？', '寫下來就可以，我們會在 1 個工作天內以 Email 回覆。也可以直接來信 {email}。', '寫下問題'],
  },
};

export function render(t, x) {
  const { k } = x; const all = t.groups.flatMap((g) => g.items);
  const fill = (s) => s.replace(/\{([a-z#]+)\}/g, (_, r) => (r === 'email' ? `<a class="tx" href="mailto:${EMAIL}">${EMAIL}</a>` : href(k, r)));
  let n = 0; const groups = t.groups.map((g) => { const from = n + 1; n += g.items.length; return { ...g, from, till: n }; });
  const body = `${top(x, { trail: [], name: t.name, line: t.line.replace('{n}', all.length), size: k === 'en' ? [150, 72] : [190, 90], sample: '', cls: 'fqtop', two: true })}
<nav class="roll" aria-label="${t.name}"><ul>${groups.map((g) => `<li><a href="#${g.id}"><span class="rn"><b>${g.from}</b> <small class="d">${t.to}</small> <b>${g.till}</b></span><span class="rh d">${nobr(g.h)}</span></a></li>`).join('')}</ul></nav>
${groups.map((g, i) => `<section class="fqg" id="${g.id}"><h2>${br(g.h)}</h2><div>${g.items.map(([q, a], j) => `<details id="q${g.from + j}"${i + j === 0 ? ' open' : ''}><summary><b class="qn">${g.from + j}</b><span class="qt">${br(q)}</span></summary><div class="a"><p>${fill(a)}</p></div></details>`).join('')}</div></section>`).join('\n')}
<section class="fqe"><h2>${br(t.end[0])}</h2><p>${fill(t.end[1])}</p>${cta(t.end[2], href(k, 'contact'))}</section>`;
  return { title: t.title, description: t.description, paper: 'white', body, crumbs: crumbs(x, [], t.name), ld: [faqLd(all.map(([q, a]) => [q, fill(a).replace(/ class="tx"/g, '').replace(/href="\//g, 'href="https://www.byteraft.io/')]))] };
}
export const ready = ['zh-Hant', 'en', 'zh-Hans', 'zh-TW'];
