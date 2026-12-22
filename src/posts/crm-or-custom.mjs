import { table } from './table.mjs';
import { crmCalc } from './widgets.mjs';

// Prices were read on the vendors' own pages on 2026-12-23. Check them again, and change `updated`, before editing the figures.
// HK$ figures use US$1 = HK$7.8.
// The custom-system sum uses our own starting price (HK$68,000) and an assumed 15% a year for upkeep. The same figures are in the crmCalc widget.
export default {
  id: 'crmguide', // used in links as {route:crmguide}: lower-case letters only
  slug: 'crm-or-custom-system',
  date: '2026-12-23',
  updated: '2026-12-23',
  related: ['orders', 'systems', 'aitrainingguide'],
  need: 'systems',
  'zh-Hant': {
    title: '現成 CRM 定度身訂造？十人公司三年要幾錢｜Byteraft',
    description: '十人公司用 HubSpot 三年約 HK$56,160，Salesforce 約 HK$70,200，訂造一套系統連保養約 HK$98,600。逐步計給你看，再講幾時用免費版就夠、幾時才值得自己開發。',
    h1: '現成 CRM 定度身訂造？先計條數',
    lede: '我們是做系統開發的，但如果公司只有十人左右，我們會建議先用現成 CRM。計一次數就知道原因。',
    topic: '系統',
    body: `
<p>假設你開一間十人的貿易公司。客戶名單是一個 Excel，報價單散落在各人的電腦，跟進靠 WhatsApp 和記性。上個月有同事照舊價報了一張單，你終於決定要搞一套客戶管理系統。問了兩個朋友，一個叫你用 HubSpot，逐月交月費；另一個叫你找人寫一套，一次過付錢。</p>
<p><b>先講結論：</b>十個人左右、做生意的方法和一般公司差不多，用現成 CRM 就可以，三年計下來較便宜，下星期已經用得著。要到人數多了，或者報價、落單有自己一套規矩，度身訂造那條數才計得過。</p>

<h2>現成 CRM 幾錢？用十個人計一次</h2>
<p>CRM 大多按人頭收月費。以下是兩間供應商網頁在 2026 年 12 月 23 日的標價：</p>
${table('兩款現成 CRM 的標價', ['', '免費版', '最便宜的收費版（每人每月）', '10 人用三年'], [
  ['HubSpot', '2 個用戶，1,000 個聯絡人', '原價 US$20', '約 HK$56,160'],
  ['Salesforce', '只有試用', 'US$25', '約 HK$70,200'],
])}
<p>三年那一欄是我們自己計的。以 HubSpot 為例：US$20 × 10 人 × 36 個月 = US$7,200，以 US$1 兌 HK$7.8 計，約 HK$56,160。Salesforce 用同一條式，由 US$25 計起，約 HK$70,200。稅項、折扣和設定費都未計。HubSpot 當日有新客戶優惠，頭一段時間會再便宜一些。</p>
<p>升級之後的價錢也要看。Salesforce 再上一級的 Pro Suite 是每人每月 US$100，十個人一年約 HK$93,600，比最便宜那級用足三年還要多。所以問價前要先列出非有不可的功能，再查清楚哪一級才有。</p>

<h2>度身訂造又要幾錢？</h2>
<p>用我們自己的<a href="{route:pricing}">價目</a>來計。系統開發由 HK$68,000 起，上線後還要有人保養。我們假設每年的保養費是開發費的 15%，即 HK$10,200。這個 15% 只是為了計數而定，實際要視乎系統。三年合計：68,000 + 10,200 × 3 = HK$98,600。</p>
<p>十個人的話，訂造比 HubSpot 貴四萬多。換成三十個人，HubSpot 三年是 US$20 × 30 × 36 × 7.8，約 HK$168,480；訂造的系統不按人頭收費，範圍不變的話仍然是 HK$98,600。人愈多，條數愈傾向訂造。</p>
<p>但兩者不是同一件貨。現成 CRM 一開戶就有一大堆功能，訂造的系統只有你講明要做的那幾樣。想換上自己公司的人數和年期，可以用下面的計算機。</p>
${crmCalc('zh-Hant')}

<h2>幾時用現成的就夠？</h2>
<p>你要的是聯絡人、跟進提醒和銷售進度，用的人又不多，那就夠了。還有一種情況：連你自己也未想清楚流程應該怎樣走。這時更加不要訂造，先用現成軟件幾個月，缺甚麼自然會知道。</p>
<p>只有兩三個人的公司可以由免費版開始。HubSpot 免費版供 2 人使用，上限 1,000 個聯絡人；Zoho CRM 免費版供 3 人使用。開了戶就輸入二十個真實客戶，用足兩星期，比看十次產品示範有用。</p>

<h2>買了 CRM，同事仍然開著 Excel，怎麼辦？</h2>
<p>先問他們原因。如果答案是「系統計唔到我哋個價」或者「倉嗰邊睇唔到」，那就不關同事的事，是軟件遷就不到你們的做法。這是最明顯的訂造訊號。</p>
<p>另外幾種情況也值得認真計一計：</p>
<ul>
<li>同一張訂單要在 CRM、會計軟件和倉庫的 Excel 各輸入一次。</li>
<li>報價有自己的規則，例如按客戶級別、數量和送貨地區計算，現成軟件計不到，要同事逐張手改。</li>
<li>要用系統的人很多，但每人只用一兩項功能，按人頭付費不划算。</li>
</ul>
<p>訂造也有代價。開發費要先付，你要抽時間講解流程和試用，上線後要有人保養。如果公司暫時沒有人可以每星期抽一兩個小時跟進，我們會勸你遲些才開始。</p>

<h2>可唔可以兩樣一齊用？</h2>
<p>可以。客戶資料繼續放在現成 CRM，只開發它應付不到的部分，例如報價或<a href="{route:orders}">訂單管理</a>，再把兩邊接起來。要寫的東西少了，將來轉用另一款 CRM 也不用全部重做。</p>
<p>前提是那款 CRM 容許其他系統連接，而且你買的那一級包括這項功能。這一點付款前要問清楚。</p>

<h2>問價之前，先寫好一張 A4 紙</h2>
<ol>
<li>每日有多少人用，各自負責甚麼。</li>
<li>一張訂單由查詢到收尾數，要經過哪些步驟和哪些人。</li>
<li>現時哪一步最容易出錯。</li>
<li>哪些軟件一定要保留，例如會計軟件。</li>
<li>將來停用這套系統時，能否把全部資料匯出。</li>
</ol>
<p>無論拿去問 CRM 供應商還是問我們，有這張紙，對方答得準很多。如果我們看完覺得現成軟件已經適合你，會直接告訴你。</p>

<h2>常見問題</h2>
<h3>大約幾多人，訂造才開始划算？</h3>
<p>照上面的假設，以三年計，大約十八個人打和。HubSpot 每人三年是 US$20 × 36 × 7.8 = HK$5,616，而 98,600 ÷ 5,616 約等於 17.6。這只是價錢，功能是否合用要另外看。</p>
<h3>HK$68,000 包甚麼？</h3>
<p>這是我們系統開發的起價，對應的範圍是一個倉的訂單、存貨和送貨單。你的範圍不同，價錢也會不同。其他公司的公開價，可以看<a href="{route:costguide}">香港做網站、寫系統要幾錢</a>。</p>
<h3>訂造的系統，程式碼和資料歸誰？</h3>
<p>找我們做的話，程式碼和資料都屬於你。找其他公司，簽約前要問清楚，並要求對方寫進報價單。</p>

<h2>資料來源</h2>
<ul>
<li><a href="https://www.hubspot.com/pricing/crm" rel="noopener">HubSpot CRM 收費</a></li>
<li><a href="https://www.salesforce.com/ap/small-business/pricing/" rel="noopener">Salesforce 中小企收費</a></li>
<li><a href="https://www.zoho.com/crm/zohocrm-pricing.html" rel="noopener">Zoho CRM 收費</a></li>
</ul>`,
  },
  en: {
    title: 'CRM or Custom System? The Sum for a Ten-Person Firm | Byteraft',
    description: 'Ten people on HubSpot for three years: about HK$56,160. A custom system with upkeep: about HK$98,600. The working, and when each choice makes sense.',
    h1: 'Off-the-shelf CRM or a custom system? Do the sum first',
    lede: 'We build systems for a living. For a company of about ten people, we would still suggest starting with a ready-made CRM. The sum below shows why.',
    topic: 'Systems',
    body: `
<p>Suppose you run a ten-person trading company. The customer list is a spreadsheet, quotes sit on individual laptops, and follow-ups depend on WhatsApp and memory. Last month someone quoted a customer the old price, and you decided it was time for a proper customer system. One friend says use HubSpot and pay monthly. Another says have one built and pay once.</p>
<p><b>The short answer:</b> with about ten people who sell in much the same way as other companies, a ready-made CRM will do. It costs less over three years and you can be using it next week. A custom system starts to add up once you have more people, or once your quoting and ordering follow rules of your own.</p>

<h2>What does a ready-made CRM cost for ten people?</h2>
<p>Most CRMs charge per person per month. These were the list prices on two vendors' own pages on 23 December 2026:</p>
${table('List prices of two ready-made CRMs', ['', 'Free plan', 'Cheapest paid plan (per person per month)', '10 people for three years'], [
  ['HubSpot', '2 users, 1,000 contacts', 'US$20 before discounts', 'About HK$56,160'],
  ['Salesforce', 'Trial only', 'US$25', 'About HK$70,200'],
])}
<p>The three-year column is our own arithmetic. For HubSpot: US$20 × 10 people × 36 months = US$7,200, which at HK$7.8 to the US dollar is about HK$56,160. The same sum for Salesforce, starting from US$25, gives about HK$70,200. Tax, discounts and setup fees are left out. HubSpot had an offer for new customers that day, so the first stretch would cost a little less.</p>
<p>Look at the next plan up as well. Salesforce's Pro Suite is US$100 per person per month. For ten people that is about HK$93,600 a year, which is more than three years on the cheapest plan. So list the features you can't do without and find out which plan includes them before you ask for a price.</p>

<h2>And what does a custom system cost?</h2>
<p>We will use our own <a href="{route:pricing}">prices</a>. System development starts at HK$68,000, and someone has to look after the system once it is live. We have assumed upkeep of 15% of the build cost a year, or HK$10,200. That 15% is a figure we picked for this sum, and the real one depends on the system. Over three years: 68,000 + 10,200 × 3 = HK$98,600.</p>
<p>For ten people, custom costs about forty thousand more than HubSpot. Make it thirty people and HubSpot comes to US$20 × 30 × 36 × 7.8, about HK$168,480, while the custom system isn't charged per head and stays at HK$98,600 for the same scope. The more people you have, the better custom looks.</p>
<p>They are not the same product, though. A ready-made CRM comes with a long list of features on day one. A custom system has only what you asked for. To try your own headcount and number of years, use the calculator below.</p>
${crmCalc('en')}

<h2>When is ready-made enough?</h2>
<p>If you need contacts, reminders and a sales pipeline, and not many people will use it, it is enough. It is also the right choice when you haven't yet worked out what your process should be. Don't commission anything at that stage. A few months on an existing tool will show you what is missing.</p>
<p>With two or three people you can start on a free plan. HubSpot's covers 2 users and up to 1,000 contacts, and Zoho CRM's covers 3 users. Put twenty real customers in and use it properly for two weeks. You will learn more than you would from ten demos.</p>

<h2>We bought a CRM and staff still keep Excel open. Now what?</h2>
<p>Ask them why. If the answer is "it can't price things the way we do" or "the warehouse can't see it", the staff are not the problem. The software can't bend to the way you work, and that is the clearest sign a custom system is worth a look.</p>
<p>A few other cases deserve a proper sum:</p>
<ul>
<li>The same order is typed into the CRM, the accounting software and a warehouse spreadsheet.</li>
<li>Your quotes follow your own rules, such as customer tier, quantity and delivery area, and someone has to correct each one by hand.</li>
<li>Many people need access but each uses only one or two features, so paying per head is poor value.</li>
</ul>
<p>Custom work has costs of its own. You pay for development up front, you spend time explaining the process and testing, and someone has to maintain it afterwards. If nobody in the company can give it an hour or two a week for now, we would tell you to wait.</p>

<h2>Can we use both?</h2>
<p>Yes. Keep customer records in a ready-made CRM and build only the part it can't handle, such as quoting or <a href="{route:orders}">order management</a>, then connect the two. There is less to build, and you can change CRM later without starting again.</p>
<p>It only works if the CRM lets other systems connect to it and the plan you buy includes that. Ask before you pay.</p>

<h2>Before you ask anyone for a price, fill one sheet of A4</h2>
<ol>
<li>How many people will use it each day, and what each of them does.</li>
<li>The steps and people an order goes through, from enquiry to final payment.</li>
<li>Where most mistakes happen now.</li>
<li>Software you have to keep, such as your accounting package.</li>
<li>Whether you can export all your data if you stop using the system.</li>
</ol>
<p>Take it to a CRM vendor or to us, and the answers you get will be far more precise. If we read it and think a ready-made product suits you, we will say so.</p>

<h2>Common questions</h2>
<h3>At roughly how many people does custom start to pay?</h3>
<p>On the assumptions above and over three years, about eighteen. HubSpot costs US$20 × 36 × 7.8 = HK$5,616 per person for three years, and 98,600 ÷ 5,616 is about 17.6. That covers price only. Whether the features fit is a separate question.</p>
<h3>What does HK$68,000 cover?</h3>
<p>It is our starting price for system development, and the scope behind it is orders, stock and delivery notes for one warehouse. A different scope means a different price. For other firms' published prices, see <a href="{route:costguide}">what a website or system costs in Hong Kong</a>.</p>
<h3>Who owns the code and data in a custom system?</h3>
<p>If we build it, the code and the data are yours. With any other firm, ask before you sign and have it written into the quote.</p>

<h2>Price sources</h2>
<ul>
<li><a href="https://www.hubspot.com/pricing/crm" rel="noopener">HubSpot CRM pricing</a></li>
<li><a href="https://www.salesforce.com/ap/small-business/pricing/" rel="noopener">Salesforce small business pricing</a></li>
<li><a href="https://www.zoho.com/crm/zohocrm-pricing.html" rel="noopener">Zoho CRM pricing</a></li>
</ul>`,
  },
};
