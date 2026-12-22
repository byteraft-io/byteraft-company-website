import { launchCheck } from './widgets.mjs';

// Technical points were read in the OWASP and Supabase pages listed at the end of the article on 2026-12-23.
// The HK$4,800 figure is our own starting price for a code check (see the pricing page and the cost guide).
export default {
  id: 'aicheckguide', // used in links as {route:aicheckguide}: lower-case letters only
  slug: 'check-ai-built-app-before-launch',
  date: '2026-12-23',
  updated: '2026-12-23',
  related: ['aicode', 'speed', 'crmguide'],
  need: 'aicode',
  'zh-Hant': {
    title: '用 AI 寫的系統可以上線未？公開前自己做六項檢查｜Byteraft',
    description: '用 AI 工具做好了網站或系統，發給客人之前用一個下午做六項檢查：不登入能否看到資料、客人能否看到別人的單、金鑰有沒有外洩、備份能否還原、帳單上限和帳戶在誰名下。',
    h1: '用 AI 寫的系統，可以上線未？',
    lede: '自己試過正常，只代表照正路用沒有問題。把連結發出去之前，先留一個下午做這六項檢查。',
    topic: 'AI',
    body: `
<p>舉個例。你用 AI 工具花了兩個週末，做了一個給熟客落單的小系統。自己試了十幾次，落單、改單、出報價單全部正常，打算星期一就把連結發給三十個客人。</p>
<p><b>簡單講：</b>發出去之前，留一個下午做以下六項檢查，大部分不用識寫程式。頭三項只要有一項不過，就不要放真實的客戶資料。</p>
<p>你測試的時候會登入、按掣、看結果，很少會想到有人不登入就直接打開某個網址。你沒有問，AI 也未必會提你。</p>
<p>開始前先開兩個測試帳戶，裏面只放虛構的客戶資料。以下測試只可以在你自己的系統上做。</p>

<h2>1. 唔登入，開唔開到內部頁面？</h2>
<p>登入系統，打開一個只有自己才應該看到的頁面，例如客戶名單，然後複製網址。另開一個無痕視窗，貼上去。正常來說你會被帶到登入頁。如果客戶名單照樣出現，那個登入頁只是裝飾。</p>

<h2>2. 甲客睇唔睇到乙客張單？</h2>
<p>用甲帳戶打開一張訂單，看看網址有沒有編號，例如 <code>/orders/102</code>。然後登入乙帳戶，打開同一個網址。乙不應該看到甲的訂單。</p>
<p>這類問題叫「存取控制失效」，在國際組織 OWASP 的 2025 年網頁應用程式十大風險中排第一。它難發現，因為每個人正常使用時，看到的都是自己的資料，沒有人會投訴。</p>
<p>還有一點：頁面上看不到，不等於資料沒有傳出來。有些系統會先把所有人的資料傳到瀏覽器，再把不應該顯示的部分藏起來。這個要由懂技術的人去查，你自己看不出。</p>

<h2>3. 金鑰有冇放咗喺瀏覽器？</h2>
<p>金鑰是系統用來連接資料庫、AI 或付款服務的密碼。可以直接問你的 AI 工具：「列出這個項目用到的所有金鑰，哪些會傳送到瀏覽器？」它答的不一定齊全，但可以作為起點。</p>
<p>在瀏覽器見到金鑰，不一定有問題。以很多 AI 工具採用的 Supabase 為例，它有兩種金鑰：</p>
<ul>
<li><b>公開金鑰（publishable key，舊稱 anon key）</b>可以放在瀏覽器，但資料表必須啟用「資料列權限」（Row Level Security），並設定好規則。</li>
<li><b>秘密金鑰（secret key，舊稱 service_role key）</b>會繞過所有資料列權限，絕對不可以出現在瀏覽器或手機 App。</li>
</ul>
<p>如果秘密金鑰曾經公開過，只刪掉那行程式碼是不夠的，別人可能已經抄下。要到供應商的後台停用舊金鑰，再換一條新的。</p>

<h2>4. 刪錯資料，攞唔攞得返？</h2>
<p>很多人知道要備份，但從未試過還原。用測試資料試一次：刪除一筆紀錄，再由備份取回。如果你不知道從哪裏取回，或者發現備份功能要另外付費才有，現在知道總好過出事後才知道。</p>

<h2>5. 有人不停按，帳單會去到幾多？</h2>
<p>如果系統有用 AI、短訊或地圖服務，每用一次都可能收費。到每個供應商的後台看看可否設定用量上限或通知。有些服務只會發通知，不會自動停，設定時要看清楚。</p>

<h2>6. 啲帳戶喺邊個名下？</h2>
<p>把網域、寄存、資料庫和 AI 服務的帳戶逐個列出來，寫明由誰登記、用哪個電郵、哪張信用卡。如果全部都在一位同事的私人電郵名下，他離職之後，公司可能連自己的系統也進不去。</p>
<p>做完之後，可以在下面逐項剔，看看哪幾項要先處理。</p>
${launchCheck('zh-Hant')}

<h2>邊幾項唔過，就要即刻停？</h2>
<p>第 1 至 3 項。這三項任何一項不過，就不要放入真實的客戶資料。如果系統已經有人在用，先暫停對外開放，再找原因。</p>
<p>第 4 至 6 項不過，系統暫時還可以用，但要在出事之前補好。</p>

<h2>常見問題</h2>
<h3>六項全部通過，是否代表系統安全？</h3>
<p>不代表。這份清單只找得出較明顯的問題。如果只是自己用來計數的小工具，做到這裏已經差不多。如果系統會儲存身分證號碼、健康資料、付款紀錄或學生資料，應該請工程師讀過程式碼才公開。</p>
<h3>我完全不懂技術，做得到幾多項？</h3>
<p>第 1、2、4、5、6 項只需要瀏覽器和各個服務的後台。第 3 項可以先問 AI 工具。要找人幫手的，是第 2 項提到的「資料傳了出來但藏起」，以及金鑰和資料列權限的設定。</p>
<h3>找人檢查要幾錢？</h3>
<p>我們的 <a href="{route:aicode}">AI 程式碼審查</a>由 HK$4,800 起，對象是有登入功能、一個資料庫的小型系統，會交一份書面報告。其他公司的公開價可以看<a href="{route:costguide}">這篇收費比較</a>。無論找誰，都要先問清楚對方會查甚麼、不會查甚麼，以及報告你看不看得明。</p>

<h2>資料來源</h2>
<ul>
<li><a href="https://owasp.org/Top10/2025/A01_2025-Broken_Access_Control/" rel="noopener">OWASP Top 10:2025，A01 Broken Access Control</a></li>
<li><a href="https://supabase.com/docs/guides/api/api-keys" rel="noopener">Supabase：API keys</a></li>
<li><a href="https://supabase.com/docs/guides/database/secure-data" rel="noopener">Supabase：Securing your data</a></li>
</ul>`,
  },
  en: {
    title: 'AI-Built App: 6 Checks Before You Launch | Byteraft',
    description: 'Built a website or system with AI? Spend an afternoon on six checks before customers use it: logins, other users’ records, keys, backups, bills and accounts.',
    h1: 'Is your AI-built app ready to launch?',
    lede: 'If it works when you try it, you know it works when used correctly. Before you send the link to anyone, set aside an afternoon for these six checks.',
    topic: 'AI',
    body: `
<p>Say you spent two weekends with an AI tool building a small system for regular customers to place orders. You have tried it a dozen times. Placing an order, changing one and producing a quote all work, and you plan to send the link to thirty customers on Monday.</p>
<p><b>In short:</b> before you send it, give an afternoon to the six checks below. Most of them need no coding. If any of the first three fails, don't put real customer data in.</p>
<p>When you test, you log in, click and look at the result. It rarely occurs to anyone to open a page without logging in. If you don't ask about it, the AI may not mention it.</p>
<p>Before you start, set up two test accounts and fill them with made-up customer details. Only run these tests on your own system.</p>

<h2>1. Can you open an internal page without logging in?</h2>
<p>Log in and open a page only you should see, such as the customer list. Copy the address, open a private browser window and paste it in. You should land on the login page. If the customer list appears anyway, your login page is only decoration.</p>

<h2>2. Can one customer see another customer's order?</h2>
<p>Open an order with account A and look for a number in the address, such as <code>/orders/102</code>. Now log in as account B and open the same address. B should not see A's order.</p>
<p>This is called broken access control, and it is first on the OWASP list of the ten most serious web application risks for 2025. It is hard to spot because everyone sees their own data in normal use, so nobody complains.</p>
<p>One more thing. Not seeing something on the page doesn't mean it wasn't sent. Some systems send everybody's data to the browser and then hide the parts you shouldn't see. You won't be able to tell yourself, so someone technical has to check.</p>

<h2>3. Are any keys sitting in the browser?</h2>
<p>Keys are the passwords your system uses to reach its database, AI provider or payment service. Ask your AI tool: "List every key this project uses. Which ones are sent to the browser?" The answer may be incomplete, but it is a start.</p>
<p>A key in the browser is not always a problem. Supabase, which many AI tools use, has two kinds:</p>
<ul>
<li><b>The publishable key (formerly the anon key)</b> can be in the browser, provided Row Level Security is switched on for your tables and the rules are set properly.</li>
<li><b>The secret key (formerly service_role)</b> bypasses every one of those rules. It must never be in a browser or a mobile app.</li>
</ul>
<p>If a secret key has ever been public, deleting the line of code is not enough, because someone may have copied it. Disable the old key in the provider's dashboard and issue a new one.</p>

<h2>4. Can you get deleted data back?</h2>
<p>Plenty of people have backups they have never tried to restore. Test it with dummy data: delete a record, then recover it from the backup. You may find you don't know where to look, or that backups need a paid plan. Better to learn that now than after something goes wrong.</p>

<h2>5. What will the bill be if someone keeps clicking?</h2>
<p>If the system uses AI, text messages or maps, each use may cost money. Check each provider's dashboard for a spending limit or an alert. Some only send an alert and carry on charging, so read the setting carefully.</p>

<h2>6. Whose name are the accounts in?</h2>
<p>List the accounts for your domain, hosting, database and AI services, with who registered each one, the email address and the credit card. If they all sit under one colleague's personal email, the company could be locked out of its own system when that person leaves.</p>
<p>When you have been through all six, tick them off below to see which ones need attention first.</p>
${launchCheck('en')}

<h2>Which failures mean you should stop at once?</h2>
<p>Checks 1 to 3. If any of them fails, don't put real customer data in. If people are already using the system, close outside access until you find the cause.</p>
<p>If checks 4 to 6 fail, the system can stay up for now, but fix them before something goes wrong.</p>

<h2>Common questions</h2>
<h3>If all six pass, is the system secure?</h3>
<p>No. The list only catches the more obvious problems. For a small calculator you use yourself, that is probably enough. If the system holds ID numbers, health information, payment records or student data, have an engineer read the code before you open it up.</p>
<h3>I'm not technical at all. How many can I do?</h3>
<p>Checks 1, 2, 4, 5 and 6 need only a browser and each service's dashboard. For check 3 you can start by asking your AI tool. You will need help with the hidden-data point under check 2, and with keys and Row Level Security settings.</p>
<h3>What does it cost to have someone check?</h3>
<p>Our <a href="{route:aicode}">AI code review</a> starts at HK$4,800 for a small system with a login and one database, and you get a written report. Other firms' published prices are in <a href="{route:costguide}">this cost comparison</a>. Whoever you ask, find out what they will check, what they won't, and whether you will be able to understand the report.</p>

<h2>Sources</h2>
<ul>
<li><a href="https://owasp.org/Top10/2025/A01_2025-Broken_Access_Control/" rel="noopener">OWASP Top 10:2025, A01 Broken Access Control</a></li>
<li><a href="https://supabase.com/docs/guides/api/api-keys" rel="noopener">Supabase: API keys</a></li>
<li><a href="https://supabase.com/docs/guides/database/secure-data" rel="noopener">Supabase: Securing your data</a></li>
</ul>`,
  },
};
