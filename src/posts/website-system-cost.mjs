import { priceCompare } from './widgets.mjs';

// Prices were read on each firm's own page on 2026-12-23 (links at the end of the article). Each is that firm's own scope, so they are not like for like.
// Check them again, and change `updated`, before editing the figures. The same figures are in the priceCompare widget.
// The "quote A / quote B" sum in the article is made up to show the method. It is not any firm's price.
export default {
  id: 'costguide', // used in links as {route:costguide}: lower-case letters only
  slug: 'website-system-cost-hong-kong',
  date: '2026-12-23',
  updated: '2026-12-23',
  related: ['pricing', 'web', 'crmguide'],
  need: 'web',
  'zh-Hant': {
    title: '香港做網站、寫系統要幾錢？五間公司公開價比較｜Byteraft',
    description: '香港做公司網站，公開價由 HK$3,800 到 HK$38,000 起都有。列出五間公司（包括我們）的網站、系統和程式檢查收費，解釋報價為何相差十倍，以及問價時要問甚麼。',
    h1: '香港做網站、寫系統要幾錢？',
    lede: '我們把自己和另外四間香港公司的公開價放在一起。先說明：做網站，我們不是最便宜的一間。',
    topic: '收費',
    body: `
<p>假設你想替公司做一個網站，上網查了一晚。有公司標價 HK$3,800，也有公司寫明由 HK$38,000 起，相差十倍，兩間都叫做「公司網站」。你問同事意見，一個說貴的是搶錢，另一個說平的一定有問題。</p>
<p><b>先講結論：</b>兩個價錢都可以是合理的，因為包的東西不同。五頁左右的公司網站，公開價由幾千到幾萬元都有；系統開發的起價由 HK$50,000 到 HK$250,000。要比較，先要把頁數、語言和功能拉到同一個範圍。</p>

<h2>做一個公司網站要幾錢？</h2>
<p>我們在 2026 年 12 月 23 日看了四間香港公司的網頁，連同自己的<a href="{route:pricing}">價目</a>放在下面的圖表。每個價錢對應的是那間公司自己定的範圍，不是同一件貨，只可以當作參考，不能直接比高低。</p>
${priceCompare('zh-Hant')}
<p>網站方面，最低的是 HKINT 的 HK$3,800，範圍是 1 至 5 頁、單一語言，包首年域名和寄存；它的雙語 6 至 12 頁計劃是 HK$6,800。ADWire 由 HK$8,000 起，5 至 8 頁。我們由 HK$18,000 起，包 5 頁、中英雙語和查詢表格。ProApp 由 HK$38,000 起，5 至 10 頁。</p>
<p>Ryan Cheung 的數字要分開看。HK$25,000 至 55,000 是文章列出的範圍，對應約 5 至 10 頁連基本後台，那不是一張價目表。</p>

<h2>寫一套系統呢？</h2>
<p>差距更大。ADWire 寫明一般由 HK$50,000 起。我們由 HK$68,000 起，範圍是一個倉的訂單、存貨和送貨單。ProApp 的第一版由 HK$148,000 起，包登入、基本後台和一個主要流程。Ryan Cheung 的文章提到 SaaS 或多角色後台由 HK$250,000 起。這四個數字做的東西各不相同，大小也不同。</p>
<p>另外有一種較新的服務：檢查現有的程式，或者<a href="{route:aicheckguide}">用 AI 寫出來的系統</a>。我們由 HK$4,800 起，對象是有登入功能、一個資料庫的小型系統，交書面報告。ProApp 的技術評估由 HK$9,800 起，對象是小型系統、最多兩個主要流程。</p>

<h2>點解同樣叫「做網站」，報價可以差十倍？</h2>
<p>因為「一個網站」沒有標準大小。報價通常跟以下幾樣東西走：</p>
<ul>
<li><b>頁數。</b>五頁和十二頁，要寫的字和要排的版面差一倍有多。</li>
<li><b>語言。</b>加英文版，每一頁都要多做一次，文字也要有人譯和校對。</li>
<li><b>設計。</b>套用現成版面，還是按你公司逐頁設計。</li>
<li><b>後台。</b>你想不想自己改文字和圖片。可以改的地方愈多，要做的後台愈大。</li>
<li><b>接駁。</b>查詢表格、預約、付款、把資料送去 CRM，每接一樣都要另外做和測試。</li>
<li><b>文案和圖片。</b>由你提供，還是由對方寫和拍。</li>
<li><b>上線之後。</b>域名、寄存和保養包多久，第二年起怎樣收費。</li>
</ul>
<p>最容易被忽略的是最後兩項。文案沒有人寫，網站做好了也上不了線。</p>

<h2>兩份報價點樣比？計一次</h2>
<p>舉個例，以下數字全部是假設，只用來示範計法，並非任何一間公司的收費。</p>
<p>甲公司報 HK$9,000：五頁、單一語言、包首年寄存。乙公司報 HK$20,000：五頁、中英雙語、連查詢表格、包首年寄存。表面上差 HK$11,000。</p>
<p>你其實需要英文版和查詢表格，於是回頭問甲公司。對方答：英文版另加 HK$4,000，表格另加 HK$1,500，第二年起寄存和保養每年 HK$2,400。乙公司第二年起每年 HK$1,800。</p>
<p>以三年計：</p>
<ul>
<li>甲：9,000 + 4,000 + 1,500 + 2,400 × 2 = HK$19,300</li>
<li>乙：20,000 + 1,800 × 2 = HK$23,600</li>
</ul>
<p>差距由 HK$11,000 縮到 HK$4,300。甲仍然便宜，不過現在比的是同一件東西。餘下那四千多元值不值，你自己最清楚。</p>

<h2>問價時要問甚麼？</h2>
<ol>
<li>包多少頁、多少種語言？</li>
<li>設計是套用現成版面，還是另外設計？可以改多少次稿？</li>
<li>上線後我可以自己改哪些內容？</li>
<li>文案和圖片由誰負責？</li>
<li>查詢表格、預約或付款包不包？</li>
<li>第二年起要交甚麼費用，每年多少？</li>
<li>網域、程式碼和資料屬於誰？將來想轉公司，可以帶走嗎？</li>
</ol>
<p>把答案要求對方逐項寫在報價單上。口頭答應的，到收尾數時很難追。</p>

<h2>我們排在哪個位置？</h2>
<p>做網站，我們不是最便宜的。如果你只需要一個簡單的網站，又想快，收費較低的公司可能更適合你。論資歷我們也不佔優：ProApp 寫明有 15 年以上經驗，Ryan Cheung 是 19 年，我們是一間較新的公司，公開的案例也較少。</p>
<p>我們的做法是報價逐項寫在紙上，程式碼和資料屬於客戶。如果現成軟件已經夠用，我們會直接告訴你，<a href="{route:crmguide}">CRM 那篇文章</a>就是一個例子。</p>

<h2>常見問題</h2>
<h3>最平那間是不是一定有問題？</h3>
<p>不是。它包的範圍如果正好是你需要的，便宜就是便宜。各間公司網頁上沒有寫的事，我們不會猜，直接問那間公司最準。</p>
<h3>這些價錢會不會變？</h3>
<p>會。全部是 2026 年 12 月 23 日讀到的公開價，落實之前請到各公司的網頁再看一次，並以對方的報價單為準。</p>
<h3>我用 AI 自己做了一個系統，還要找人嗎？</h3>
<p>自己用的小工具未必需要。如果會放客戶資料，公開之前先做<a href="{route:aicheckguide}">這六項檢查</a>，再決定要不要找人看程式碼。</p>

<h2>下一步</h2>
<p>把你要的頁數、語言和功能寫成一張清單，同一張清單發給兩三間公司。收回來的報價才比得到。</p>

<h2>資料來源</h2>
<p>以下各頁於 2026 年 12 月 23 日讀取。</p>
<ul>
<li><a href="https://www.hkint.com.hk/web-design/" rel="noopener">HKINT：網頁設計</a></li>
<li><a href="https://www.adwire.com.hk/services/web/" rel="noopener">ADWire：網站服務</a></li>
<li><a href="https://www.adwire.com.hk/services/system/" rel="noopener">ADWire：系統開發</a></li>
<li><a href="https://ryancheung.me/blog/hk-website-development-budget" rel="noopener">Ryan Cheung：香港中小企網站開發費用拆解</a></li>
<li><a href="https://proapphk.com/pricing/" rel="noopener">ProApp：收費</a></li>
<li><a href="{route:pricing}">Byteraft：收費</a></li>
</ul>`,
  },
  en: {
    title: 'Website and System Costs in Hong Kong: 5 Firms | Byteraft',
    description: 'Published prices for a company website in Hong Kong run from HK$3,800 to HK$38,000 and up. Five firms compared, ours included, and what to ask.',
    h1: 'What does a website or system cost in Hong Kong?',
    lede: 'We have put our own published prices next to those of four other Hong Kong firms. To be clear from the start, we are not the cheapest for websites.',
    topic: 'Pricing',
    body: `
<p>Suppose you want a website for your company and spend an evening looking around. One firm lists HK$3,800. Another says from HK$38,000. That is ten times as much, and both call it a company website. You ask two colleagues. One says the dear firm is overcharging, the other says there must be a catch with the cheap one.</p>
<p><b>The short answer:</b> both prices can be fair, because they cover different things. For a company website of about five pages, published prices run from a few thousand dollars to tens of thousands. For system development, starting prices run from HK$50,000 to HK$250,000. To compare, you first have to bring pages, languages and features into the same scope.</p>

<h2>What does a company website cost?</h2>
<p>On 23 December 2026 we read the websites of four Hong Kong firms and put their figures in the chart below alongside our own <a href="{route:pricing}">prices</a>. Each price belongs to the scope that firm has set for itself. They are not the same product, so treat them as a guide and don't rank them directly.</p>
${priceCompare('en')}
<p>For websites, the lowest is HKINT at HK$3,800 for 1 to 5 pages in one language, with the first year's domain and hosting. Its two-language plan of 6 to 12 pages is HK$6,800. ADWire starts at HK$8,000 for 5 to 8 pages. We start at HK$18,000 for 5 pages in two languages with an enquiry form. ProApp starts at HK$38,000 for 5 to 10 pages.</p>
<p>Ryan Cheung's figure needs reading separately. HK$25,000 to 55,000 is a range given in an article, for roughly 5 to 10 pages with a basic admin panel. It is not a price list.</p>

<h2>And a system?</h2>
<p>The gap is wider. ADWire says generally from HK$50,000. We start at HK$68,000, for orders, stock and delivery notes in one warehouse. ProApp's first version starts at HK$148,000 and covers login, a basic admin panel and one main workflow. Ryan Cheung's article puts SaaS or a multi-role admin system at HK$250,000 and up. These four figures describe different things of different sizes.</p>
<p>There is also a newer kind of service: checking existing code, or <a href="{route:aicheckguide}">a system built with AI</a>. Ours starts at HK$4,800 for a small system with a login and one database, with a written report. ProApp's technical assessment starts at HK$9,800 for a small system with up to two main flows.</p>

<h2>Why can two quotes for "a website" differ tenfold?</h2>
<p>Because "a website" has no standard size. A quote usually follows these things:</p>
<ul>
<li><b>Pages.</b> Twelve pages need more than twice the writing and layout of five.</li>
<li><b>Languages.</b> An English version means doing every page again, and someone has to translate and proofread.</li>
<li><b>Design.</b> A ready-made template, or pages designed for your company.</li>
<li><b>Admin panel.</b> Whether you want to change text and pictures yourself. The more you can change, the more there is to build.</li>
<li><b>Integrations.</b> An enquiry form, bookings, payment, sending data to a CRM. Each has to be built and tested.</li>
<li><b>Words and pictures.</b> Whether you supply them or the firm writes and shoots them.</li>
<li><b>After launch.</b> How long the domain, hosting and maintenance are included, and what you pay from the second year.</li>
</ul>
<p>The last two are the ones people forget. If nobody writes the text, the site is built and still can't go live.</p>

<h2>How do you compare two quotes? A worked example</h2>
<p>Every figure in this example is made up to show the method. None is any firm's price.</p>
<p>Firm A quotes HK$9,000: five pages, one language, first year's hosting included. Firm B quotes HK$20,000: five pages, Chinese and English, an enquiry form, first year's hosting included. On paper the gap is HK$11,000.</p>
<p>You do need English and the form, so you go back to Firm A. They say English is HK$4,000 extra, the form is HK$1,500 extra, and hosting and maintenance cost HK$2,400 a year from the second year. Firm B charges HK$1,800 a year from the second year.</p>
<p>Over three years:</p>
<ul>
<li>A: 9,000 + 4,000 + 1,500 + 2,400 × 2 = HK$19,300</li>
<li>B: 20,000 + 1,800 × 2 = HK$23,600</li>
</ul>
<p>The gap has shrunk from HK$11,000 to HK$4,300. A is still cheaper, but now you are comparing the same thing. Whether B is worth the extra four thousand or so is your call.</p>

<h2>What should you ask when you get a quote?</h2>
<ol>
<li>How many pages and how many languages are included?</li>
<li>Is the design a ready-made template or made for us? How many rounds of changes?</li>
<li>What can I change myself after launch?</li>
<li>Who provides the text and pictures?</li>
<li>Is an enquiry form, booking or payment included?</li>
<li>What do I pay from the second year, and how much a year?</li>
<li>Who owns the domain, the code and the data? Can I take them with me if I change firm?</li>
</ol>
<p>Ask for each answer in writing on the quote. A spoken promise is hard to hold anyone to when the final invoice arrives.</p>

<h2>Where do we sit?</h2>
<p>We are not the cheapest for websites. If you need a simple site quickly, a lower-priced firm may suit you better. We don't lead on experience either. ProApp states more than 15 years and Ryan Cheung 19 years. We are a newer company with fewer public case studies.</p>
<p>What we do is put every item of the quote in writing, and the code and data belong to the client. If ready-made software is enough, we say so. Our <a href="{route:crmguide}">CRM article</a> is one example.</p>

<h2>Common questions</h2>
<h3>Is there always a catch with the cheapest firm?</h3>
<p>No. If its scope is what you need, cheap is simply cheap. We won't guess at anything a firm's page doesn't say. Asking that firm is the most reliable route.</p>
<h3>Will these prices change?</h3>
<p>Yes. They are published prices read on 23 December 2026. Check each firm's site again before you decide, and go by the quote they give you.</p>
<h3>I built a system myself with AI. Do I still need someone?</h3>
<p>For a small tool only you use, perhaps not. If it will hold customer data, run <a href="{route:aicheckguide}">these six checks</a> before launch, then decide whether to have someone read the code.</p>

<h2>Next step</h2>
<p>Write the pages, languages and features you need as one list, and send the same list to two or three firms. Only then can the quotes be compared.</p>

<h2>Sources</h2>
<p>All pages were read on 23 December 2026.</p>
<ul>
<li><a href="https://www.hkint.com.hk/web-design/" rel="noopener">HKINT: web design</a></li>
<li><a href="https://www.adwire.com.hk/services/web/" rel="noopener">ADWire: website services</a></li>
<li><a href="https://www.adwire.com.hk/services/system/" rel="noopener">ADWire: system development</a></li>
<li><a href="https://ryancheung.me/blog/hk-website-development-budget" rel="noopener">Ryan Cheung: website development budget for Hong Kong SMEs</a></li>
<li><a href="https://proapphk.com/pricing/" rel="noopener">ProApp: pricing</a></li>
<li><a href="{route:pricing}">Byteraft: pricing</a></li>
</ul>`,
  },
};
