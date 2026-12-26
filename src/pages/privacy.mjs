// Privacy. It must say what the site really does. The enquiry form has two states (config.mjs, OWNER.formUrl): the visitor
// sends the finished enquiry from their own mailbox, or the page sends it, to a Google Form (OWNER.formUrl). The words change with that field.
import { COMPANY_ZH, LEGAL, OWNER } from '../config.mjs';
import { plainPage } from '../plain.mjs';

export const route = 'privacy';
export const css = ['article', 'plain'];

const SENDS = !!OWNER.formUrl;
const twWho = COMPANY_ZH ? `${COMPANY_ZH}（Byteraft Limited，香港公司）` : 'Byteraft Limited（香港公司）';
const twBranch = LEGAL.twBranchName ? `台灣分公司（${LEGAL.twBranchName}${LEGAL.twTaxId ? `，統一編號 ${LEGAL.twTaxId}` : ''}）` : '台灣分公司';

export const copy = {
  'zh-Hant': {
    title: '私隱政策｜不追蹤訪客，不使用 Cookie｜Byteraft',
    description: SENDS ? 'Byteraft 網站的私隱政策：不使用 Cookie、分析工具或追蹤程式。查詢表格的內容只用來回覆你。' : 'Byteraft 網站的私隱政策：不使用 Cookie、分析工具或追蹤程式。查詢由你用自己的電郵寄出，寄出之前，我們不會收到任何資料。',
    name: '私隱政策', updated: '最後更新：2026 年 12 月',
    lede: '本網站不追蹤訪客，也不使用 Cookie。下表列出甚麼時候我們會收到你的資料。',
    sum: { cols: ['你做的事', '我們收到的資料'], rows: SENDS
      ? [['瀏覽網站、|試用示範', '沒有'], ['填寫查詢表格，|還未送出', '沒有'], ['送出查詢，|或寄電郵給我們', '你填寫的內容']]
      : [['瀏覽網站、|試用示範', '沒有'], ['填寫查詢表格，|還未寄出', '沒有'], ['用自己的電郵|寄出查詢', '電郵的內容']] },
    clauses: [
      ['瀏覽本網站', '<p>本網站是靜態網站，不載入其他公司的程式，不使用分析工具、廣告追蹤或 Cookie，也不會在你的瀏覽器儲存任何資料。</p><p>網站寄存於 GitHub Pages。GitHub 在營運其服務時，可能會記錄基本的伺服器請求資料（例如 IP 地址），這部分受 GitHub 的私隱政策規管。</p>'],
      ['示範和計算表', '訂單系統和手機 App 的示範、示範網站、文章內的計算表和收費頁的預算滑桿，全部在你的瀏覽器內運行。你輸入的內容不會傳送給任何人，重新載入網頁之後便會消失。'],
      ['查詢表格', SENDS
        ? '<p>按下「送出查詢」之後，你填寫的內容和所在頁面的地址，會經 Google 表單傳送給我們：一份留在這份查詢表單的回覆之中，一份由 Google 寄到我們的公司電郵。兩份都只有我們可以開啟。</p><p>表格有一個肉眼看不到的欄位，只用來分辨自動發出的垃圾訊息；填了它的查詢不會送出。我們不會收集你的 IP 地址或瀏覽紀錄。Google 在營運其服務時，可能會記錄基本的伺服器請求資料（例如 IP 地址），這部分受 Google 的私隱政策規管。</p>'
        : '<p>表格不會把資料傳送給我們。按下「預覽及寄出」之後，你會看到寫好的查詢，再選擇複製內容、用 Gmail、用 Outlook，或用電郵程式寄到 {email}。</p><p>選擇 Gmail 或 Outlook 時，內容會帶到你自己的電郵帳戶，受 Google 或 Microsoft 的私隱政策規管。在你寄出之前，我們不會收到任何資料。</p>'],
      ['你寄給我們的資料', '我們只會用你提供的資料（例如姓名、聯絡方法、公司和項目內容）回覆你的查詢，以及在合作時提供服務。我們不會出售或向第三方提供這些資料。'],
      ['收集和保留|個人資料', `<p>收集及使用這些資料的是 Byteraft Limited。我們按香港《個人資料（私隱）條例》處理個人資料：</p><ul><li><b>是否必須提供：</b>你可以自行決定提供甚麼資料，但沒有聯絡方法，我們便無法回覆。</li><li><b>存放地點：</b>我們的公司電郵${SENDS ? '和查詢紀錄表都' : ''}使用 Google Workspace，資料可能存放在香港以外的伺服器。Google 只作為${SENDS ? '' : '電郵'}服務供應商處理這些資料。</li><li><b>保留時間：</b>只保留至不再需要用於回覆查詢、履行合約或符合法律要求為止。</li><li><b>推廣：</b>未經你同意，我們不會使用你的資料作直接促銷。</li></ul>`],
      ['查閱、更正及刪除', '你有權要求查閱和更正我們持有的個人資料，也可以要求我們刪除不再需要的資料。請電郵至 {email}，我們會在收到要求後 40 日內回覆。為保障你的資料，我們可能需要先核實你的身份。'],
      ['服務期間|接觸到的資料', '<p>開發、審查、寄存或保養系統時，我們可能會接觸到客戶系統內的資料。我們只會按客戶指示和工作需要查閱，不會用作其他用途，並會在合作結束後按合約交還或刪除。未經客戶同意，我們不會把客戶系統內的個人資料輸入第三方 AI 工具。請不要用電郵傳送密碼、金鑰或未經遮蓋的個人資料。</p><p>如果你使用的是我們客戶的系統，並想查閱或更正資料，請先聯絡該公司或機構。</p>'],
      ['政策更新及查詢', '如政策有更改，我們會在本頁更新內容和日期。如對本政策有任何疑問，請電郵至 {email}。'],
    ],
  },
  en: {
    title: 'Privacy | No tracking, no cookies | Byteraft',
    description: SENDS ? 'Privacy policy of the Byteraft website: no cookies, analytics or trackers. What you write in the enquiry form is used only to answer you.' : 'Privacy policy of the Byteraft website: no cookies, analytics or trackers. You send the enquiry from your own mailbox, and we receive nothing until you do.',
    name: 'Privacy', updated: 'Last updated: December 2026',
    lede: 'This website does not track visitors and uses no cookies. The table shows when we receive anything from you.',
    sum: { cols: ['What you do', 'What we receive'], rows: SENDS
      ? [['Read the site, try the samples', 'Nothing'], ['Fill in the form, not sent yet', 'Nothing'], ['Send the form, or an email', 'What you wrote']]
      : [['Read the site, try the samples', 'Nothing'], ['Fill in the form, not sent yet', 'Nothing'], ['Send the enquiry from your own email', 'That email']] },
    clauses: [
      ['Reading this website', '<p>This is a static website. It loads no code from other companies, uses no analytics, advertising trackers or cookies, and stores nothing in your browser.</p><p>It is hosted on GitHub Pages. GitHub may log basic request data (such as IP addresses) when operating its service; this is governed by GitHub’s own privacy policy.</p>'],
      ['Samples and calculators', 'The sample order system and phone app, the sample website, the calculators in our articles and the budget slider on the pricing page all run inside your browser. What you type is sent to nobody and is gone once you reload the page.'],
      ['The enquiry form', SENDS
        ? '<p>When you press “Send enquiry”, what you wrote and the address of the page you wrote it on go through Google Forms to us: one copy stays with the responses to our enquiry form, and Google emails another to our company mailbox. Both can be opened only by us.</p><p>The form has one box that people cannot see. It is used only to tell automatic spam from people, and an enquiry that fills it in is not sent. We do not collect your IP address or browsing history. Google may log basic request data (such as IP addresses) when operating its service; this is governed by Google’s own privacy policy.</p>'
        : '<p>The form sends nothing to us. When you press “Preview and send” you see your finished enquiry and choose how to send it to {email}: copy the text, use Gmail, use Outlook, or use your own email app.</p><p>If you choose Gmail or Outlook, the text is taken to your own mailbox there, under the privacy policy of Google or Microsoft. We receive nothing until you send it.</p>'],
      ['What you send us', 'We use the details you provide (such as your name, contact details, company and project) only to reply and, if we work together, to deliver the project. We do not sell them or share them with third parties.'],
      ['Collecting and keeping personal data', `<p>Byteraft Limited collects and uses this information. We handle personal data under Hong Kong’s Personal Data (Privacy) Ordinance:</p><ul><li><b>What you must provide:</b> it is up to you, but we cannot reply without contact details.</li><li><b>Where it is kept:</b> our company email ${SENDS ? 'and the enquiry log run' : 'runs'} on Google Workspace, so data may be stored on servers outside Hong Kong. Google handles it only as our ${SENDS ? 'service' : 'email'} provider.</li><li><b>How long we keep it:</b> only until it is no longer needed to answer you, carry out a contract or meet a legal requirement.</li><li><b>Marketing:</b> we do not use your data for direct marketing without your consent.</li></ul>`],
      ['Access, correction and deletion', 'You may ask to see and correct the personal data we hold about you, and ask us to delete data that is no longer needed. Email {email} and we will respond within 40 days. We may need to confirm your identity first.'],
      ['Data we see while providing services', '<p>When we build, review, host or maintain a system, we may come across data inside it. We look at it only on the client’s instructions and as the work requires, do not use it for anything else, and return or delete it as the contract says when the work ends. We do not put personal data from a client’s system into third-party AI tools without the client’s consent. Please do not email passwords, keys or unmasked personal data.</p><p>If you use a system run by one of our clients and want to see or correct your data, please contact that organisation first.</p>'],
      ['Changes and questions', 'If this policy changes, we will update this page and its date. Email {email} with any questions.'],
    ],
  },
  'zh-TW': {
    title: '隱私權政策與個資告知｜Byteraft',
    description: SENDS ? 'Byteraft 網站的隱私權政策與個人資料蒐集告知：不使用追蹤工具、分析工具或 Cookie；洽詢內容只用來回覆你。' : 'Byteraft 網站的隱私權政策與個人資料蒐集告知：不使用追蹤工具、分析工具或 Cookie；洽詢由你用自己的 Email 寄出，寄出之前我們不會收到任何資料。',
    name: '隱私權政策', updated: '最後更新：2026 年 12 月',
    lede: '本網站不追蹤訪客，也不使用 Cookie。下表列出什麼時候我們會收到你的資料。',
    sum: { cols: ['你做的事', '我們收到的資料'], rows: SENDS
      ? [['瀏覽網站', '沒有'], ['填寫洽詢表單，|還沒送出', '沒有'], ['送出洽詢，|或寄 Email 給我們', '你填寫的內容']]
      : [['瀏覽網站', '沒有'], ['填寫洽詢表單，|還沒寄出', '沒有'], ['用自己的 Email|寄出洽詢', 'Email 的內容']] },
    clauses: [
      ['瀏覽本網站', '<p>本網站是靜態網站，不載入任何第三方程式，不使用分析工具、廣告追蹤或 Cookie，也不會在你的瀏覽器儲存任何資料。</p><p>網站架設於 GitHub Pages。GitHub 在營運其服務時，可能會記錄基本的伺服器請求資料（例如 IP 位址），這部分受 GitHub 的隱私權政策規範。</p>'],
      ['洽詢表單', SENDS
        ? '<p>按下「送出洽詢」之後，你填寫的內容和所在頁面的網址，會透過 Google 表單傳送給我們：一份留在這份洽詢表單的回覆之中，一份由 Google 寄到我們的公司信箱。兩份都只有我們可以開啟。</p><p>表單有一個肉眼看不到的欄位，只用來分辨自動發出的垃圾訊息；填了它的洽詢不會送出。我們不會蒐集你的 IP 位址或瀏覽紀錄。Google 在營運其服務時，可能會記錄基本的伺服器請求資料（例如 IP 位址），這部分受 Google 的隱私權政策規範。</p>'
        : '<p>表單不會把資料傳送給我們。按下「預覽並寄出」之後，你會看到寫好的洽詢內容，再選擇複製內容、用 Gmail、用 Outlook，或用郵件程式寄到 {email}。</p><p>選擇 Gmail 或 Outlook 時，內容會帶到你自己的信箱，受 Google 或 Microsoft 的隱私權政策規範。在你寄出之前，我們不會收到任何資料。</p>'],
      ['你寄給我們的資料', '我們只會用你提供的資料（例如姓名、聯絡方式、公司和專案內容）回覆你的洽詢，以及在合作時提供服務。我們不會出售或向第三方提供這些資料。'],
      ['個人資料蒐集告知', `<p>依《個人資料保護法》第 8 條，當你來信或透過洽詢表單寫信給我們時，我們告知以下事項：</p><ul><li><b>蒐集者：</b>${twWho}及其${twBranch}。</li><li><b>目的：</b>回覆你的洽詢、提供報價，以及在合作時提供服務、開立發票。</li><li><b>個人資料類別：</b>你在信中提供的姓名、Email、電話或 LINE、公司或組織名稱，以及需求內容。</li><li><b>利用期間、地區、對象及方式：</b>在回覆洽詢及履行服務所需期間內保存，法令另有保存期間規定者依其規定；資料於台灣及香港處理，並儲存在我們使用的${SENDS ? ' Google Workspace（電子郵件和洽詢紀錄表），其伺服器可能位於其他國家或地區' : '電子郵件服務'}；只由 Byteraft Limited 及其台灣分公司的團隊以電子方式使用，不會出售或提供給第三方。</li><li><b>你的權利：</b>你可以來信要求查詢、閱覽、製給複製本、補充或更正、停止蒐集處理或利用，以及刪除你的個人資料。</li><li><b>不提供的影響：</b>如果你不提供聯絡方式，我們將無法回覆你的洽詢。</li></ul>`],
      ['服務期間|接觸到的資料', '開發、代管或維護系統時，我們可能會接觸到客戶系統內的資料。我們只依客戶指示和工作需要查看，不作其他用途，並在合作結束後依合約返還或刪除。未經客戶同意，我們不會把客戶系統內的個人資料輸入第三方 AI 工具。請不要用 Email 寄送密碼、金鑰或未遮蔽的個人資料。'],
      ['政策更新與洽詢', '政策如有修改，我們會在本頁更新內容和日期。對本政策有任何疑問，請來信 {email}。'],
    ],
  },
};
export const render = (t, x) => plainPage(t, x);
export const ready = ['zh-Hant', 'en', 'zh-Hans', 'zh-TW'];
