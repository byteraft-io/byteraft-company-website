import { table } from './table.mjs';

// Prices were read on the vendors' own pages on 2026-12-23. Check them again, and change `updated`, before editing the figures.
// HK$ figures use US$1 = HK$7.8.
export default {
  id: 'crmguide', // used in links as {route:crmguide}: lower-case letters only
  slug: 'crm-or-custom-system',
  date: '2026-12-23',
  updated: '2026-12-23',
  related: ['orders', 'systems', 'aitrainingguide'],
  need: 'systems',
  'zh-Hant': {
    title: '現成 CRM 還是度身訂造？香港中小企點揀客戶管理系統｜Byteraft',
    description: '比較現成 CRM 和度身訂造客戶管理系統：HubSpot、Salesforce 十人公司三年要付多少月費、甚麼情況用免費版就夠，以及甚麼時候才值得自己開發。',
    h1: '現成 CRM 還是度身訂造？',
    lede: '我們從事系統開發，但仍然認為，大部分公司的第一套客戶管理系統應該先試用現成軟件。',
    topic: '系統',
    body: `
<p>如果你只是想把客戶名單、報價和跟進紀錄由 Excel 搬到一個大家都看得到的地方，市面上的 CRM 已經做得很好，有些更是免費。花幾個月開發一套功能相近的系統，未必值得。</p>
<p>真正令人頭痛的，往往是之後的工序：落單、排期、出貨、收尾數。以下先比較費用，再說明如何判斷。</p>

<h2>現成 CRM 要多少錢</h2>
<p>CRM 大多按用戶人數收取月費。我們在 2026 年 12 月 23 日看過兩間供應商的網頁，標價如下：</p>
${table('兩款現成 CRM 的標價', ['', '免費版', '最便宜的收費版（每人每月）', '10 人用三年'], [
  ['HubSpot', '2 個用戶，1,000 個聯絡人', '原價 US$20', '約 HK$56,160'],
  ['Salesforce', '只有試用', 'US$25', '約 HK$70,200'],
])}
<p>三年總數由我們自行計算，以 US$1 兌 HK$7.8 為準，未計稅項、折扣和設定費。HubSpot 當時為新客戶提供優惠，初期費用會較低。</p>
<p>升級的價錢也要留意。Salesforce 再上一級的 Pro Suite 是每人每月 US$100，十個人一年便要約 HK$93,600。問價之前，先列出必須用到的功能，再查清楚哪個版本才包括這些功能。</p>

<h2>甚麼情況用現成軟件已經足夠</h2>
<ul>
<li>你需要的是聯絡人、跟進提醒和銷售進度，做法與其他公司差不多。</li>
<li>使用人數不多，按人數收費仍然划算。</li>
<li>你還未確定流程應該怎樣安排。先用現成軟件一段時間，需要甚麼自然會清楚。</li>
</ul>
<p>只有兩三個人的公司，可以由免費版開始：HubSpot 免費版可供 2 人使用，Zoho CRM 則可供 3 人使用。開戶後輸入二十個真實客戶的資料，試用兩星期，比看十次產品示範更有用。</p>

<h2>甚麼時候才值得度身訂造</h2>
<p>最明顯的跡象，是公司買了系統，同事卻仍然開著 Excel。不妨問問他們原因。如果答案是「系統計不到我們的價錢」或「倉庫那邊看不到」，問題就不在同事身上。</p>
<p>以下情況也值得考慮：</p>
<ul>
<li>同一張訂單要在 CRM、會計軟件和倉庫的 Excel 各輸入一次。</li>
<li>報價有自己的規則，例如按客戶級別、數量和送貨地區計算，現成軟件計算不到，要由同事逐張修改。</li>
<li>需要使用系統的人很多，但每人只用一兩項功能，按人數付費並不划算。</li>
</ul>
<p>度身訂造也有代價：開發費要先付，你要抽時間講解流程和試用，上線後還需要有人保養。如果公司暫時沒有人能夠每星期抽一兩小時跟進，我們會建議遲些才開始。</p>

<h2>也可以兩者並用</h2>
<p>客戶資料繼續存放在現成 CRM，只開發它應付不到的部分，例如報價或<a href="{route:orders}">訂單管理</a>，再把兩邊連接起來。這樣開發範圍較小，將來轉用其他 CRM 也不用全部重做。前提是該 CRM 容許其他系統連接，而你選用的版本亦包括這項功能，購買前必須問清楚。</p>

<h2>問價之前，先寫下這五項</h2>
<ol>
<li>每日有多少人使用，各自負責甚麼。</li>
<li>一張訂單由查詢到收款，要經過哪些步驟和哪些人。</li>
<li>目前哪一步最容易出錯。</li>
<li>哪些軟件必須保留，例如會計軟件。</li>
<li>將來停用這套系統時，能否把全部資料匯出。</li>
</ol>
<p>一張 A4 紙已經足夠。無論是向 CRM 供應商查詢，還是找我們，有了這張紙，對方的答覆都會準確得多。如果我們認為現成軟件適合你，也會直接告訴你。</p>

<h2>資料來源</h2>
<ul>
<li><a href="https://www.hubspot.com/pricing/crm" rel="noopener">HubSpot CRM 收費</a></li>
<li><a href="https://www.salesforce.com/ap/small-business/pricing/" rel="noopener">Salesforce 中小企收費</a></li>
<li><a href="https://www.zoho.com/crm/zohocrm-pricing.html" rel="noopener">Zoho CRM 收費</a></li>
</ul>`,
  },
  en: {
    title: 'Off-the-Shelf CRM or Custom System? A Hong Kong SME Guide | Byteraft',
    description: 'What HubSpot and Salesforce cost a ten-person company over three years, when a free CRM is enough, and when a custom system is worth paying for.',
    h1: 'Off-the-shelf CRM or a custom system?',
    lede: 'We build custom systems for a living. For a first CRM, most companies should still try a ready-made one.',
    topic: 'Systems',
    body: `
<p>If you want to move your customer list, quotes and follow-ups out of Excel and into one shared place, existing CRMs do that well, and some are free. Spending months building a copy is hard to justify.</p>
<p>The trouble usually starts after the customer record: taking the order, scheduling it, shipping it and chasing the balance. The costs come first below, then how to decide.</p>

<h2>What a ready-made CRM costs</h2>
<p>Most CRMs charge per person per month. These were the list prices on two vendors' own pages on 23 December 2026:</p>
${table('List prices of two ready-made CRMs', ['', 'Free plan', 'Cheapest paid plan (per person per month)', '10 people for three years'], [
  ['HubSpot', '2 users, 1,000 contacts', 'US$20 before discounts', 'About HK$56,160'],
  ['Salesforce', 'Trial only', 'US$25', 'About HK$70,200'],
])}
<p>We worked out the three-year totals ourselves at HK$7.8 to the US dollar, without tax, discounts or setup fees. HubSpot had an offer for new customers at the time, so the first stretch would cost less.</p>
<p>Check the price of the next plan up. Salesforce's Pro Suite is US$100 per person per month, which is about HK$93,600 a year for ten people. List the features you can't do without and ask which plan includes them.</p>

<h2>When ready-made is enough</h2>
<ul>
<li>You need contacts, reminders and a sales pipeline, and you sell in much the same way as other companies.</li>
<li>Few enough people use it that paying per head still makes sense.</li>
<li>You aren't sure yet what your process should be. A few months on an existing tool will tell you.</li>
</ul>
<p>With two or three people, start on a free plan: HubSpot's covers 2 users and Zoho CRM's covers 3. Put twenty real customers in it and use it for two weeks. You will learn more than you would from ten demos.</p>

<h2>When a custom system is worth it</h2>
<p>The clearest sign is that staff still keep Excel open after you have paid for a CRM. Ask them why. If the answer is "it can't price things the way we do" or "the warehouse can't see it", the staff are not the problem.</p>
<p>It is also worth a serious look when:</p>
<ul>
<li>the same order is typed into the CRM, the accounting software and a warehouse spreadsheet;</li>
<li>your quotes follow your own rules, such as customer tier, quantity and delivery area, and someone has to fix them by hand;</li>
<li>many people need access but each uses only one or two features, so paying per head is poor value.</li>
</ul>
<p>Custom work has its own costs. You pay for development up front, you spend time explaining the process and testing, and someone has to maintain it afterwards. If nobody in the company can give it an hour or two a week, we would suggest waiting.</p>

<h2>You can also do half of each</h2>
<p>Keep customer records in a ready-made CRM and build only the part it can't handle, such as quoting or <a href="{route:orders}">order management</a>, then connect the two. There is less to build, and you can change CRM later without starting again. This only works if the CRM lets other systems connect and your plan includes that, so ask before you buy.</p>

<h2>Write these down before you ask for quotes</h2>
<ol>
<li>How many people will use it each day, and what each of them does.</li>
<li>The steps and people an order goes through, from enquiry to payment.</li>
<li>Where most mistakes happen now.</li>
<li>Software you have to keep, such as your accounting package.</li>
<li>Whether you can export all your data if you stop using the system.</li>
</ol>
<p>One side of A4 is plenty. Take it to a CRM vendor or bring it to us, and the answers you get will be far more precise. If a ready-made product looks right for you, we will say so.</p>

<h2>Price sources</h2>
<ul>
<li><a href="https://www.hubspot.com/pricing/crm" rel="noopener">HubSpot CRM pricing</a></li>
<li><a href="https://www.salesforce.com/ap/small-business/pricing/" rel="noopener">Salesforce small business pricing</a></li>
<li><a href="https://www.zoho.com/crm/zohocrm-pricing.html" rel="noopener">Zoho CRM pricing</a></li>
</ul>`,
  },
};
