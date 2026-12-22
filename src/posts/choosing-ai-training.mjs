import { timeCalc } from './widgets.mjs';

// The Privacy Commissioner's guideline: title, date and contents checked on 2026-12-23.
export default {
  id: 'aitrainingguide',
  slug: 'choosing-ai-training',
  date: '2026-12-23',
  updated: '2026-12-23',
  related: ['training', 'ai', 'crmguide'],
  need: 'training',
  'zh-Hant': {
    title: '公司 AI 培訓點揀？報名前問導師 6 條問題｜Byteraft',
    description: '兩份 AI 培訓報價差一倍，大綱卻差不多，應該怎樣揀？香港公司、學校和 NGO 報名前要問的 6 條問題：用誰的例子、資料安全怎樣教、一班幾多人、課後留下甚麼。',
    h1: '公司 AI 培訓點揀？',
    lede: '課程大綱間間都差不多，不用比。拿一份同事每星期都要處理的文件，問導師會怎樣用它來教。',
    topic: 'AI 培訓',
    body: `
<p>假設公司有二十位同事，老闆叫你下個月安排一堂 AI 培訓。你問了兩間機構，收回來的報價一份比另一份貴一倍，兩份課程大綱卻幾乎一樣：甚麼是生成式 AI、怎樣寫指示、介紹幾個工具，最後做練習。</p>
<p><b>我們的答案：</b>大綱不用比。拿一份同事每星期都要處理的文件，問兩間機構的導師會怎樣用它來教。答得具體的，才值得再談價錢。</p>
<p>先交代一句：我們自己也有做 <a href="{route:training}">AI 培訓</a>，下面的問題一樣可以拿來問我們。</p>

<h2>想同事學識用 AI，應該由邊度開始？</h2>
<p>由一件工作開始。「希望同事學會用 AI」太籠統，排不到課堂內容，事後也說不出有沒有用。具體一點就容易得多，例如行政同事每次開會後要花半日整理會議紀錄，或者中心每個月要寫幾份內容差不多的活動報告。揀一至兩件已經夠。</p>
<p>舉個例計一次。假設 5 位同事每人每星期花 90 分鐘寫同一類報告：90 × 5 = 450 分鐘，即每星期 7.5 小時；以一年 48 個工作星期計，就是 360 小時。上課前記下這個數，一個月後再計一次，課程有沒有用就有答案。下面的計算機可以換上你公司的數字。</p>
${timeCalc('zh-Hant')}

<h2>報名前問導師的 6 條問題</h2>
<h3>1. 練習用我們的文件，還是你們的例子？</h3>
<p>用 AI 計劃旅行或者寫一首詩，課堂上很好玩，第二天返工卻用不上。較理想的做法，是導師事前看過你們的通告、報告或查詢紀錄，再設計練習。文件如果有客戶或學生資料，要先刪走，或者改用虛構資料。</p>
<h3>2. 資料安全會教多久，教甚麼？</h3>
<p>只提一句「不要輸入機密資料」是不夠的。同事要知道客戶的電話號碼、學生成績、未發出的報價可不可以輸入，以及應該用哪個帳戶。</p>
<p>私隱專員公署在 2025 年 3 月發表了<a href="https://www.pcpd.org.hk/tc_chi/news_events/media_statements/press_20250331.html" rel="noopener">《僱員使用生成式AI的指引清單》</a>，建議機構列明准許使用的工具和用途、可以輸入的資料，並要求僱員核實 AI 生成的結果。可以問導師會否參考這份清單，協助你們訂立內部守則。</p>
<h3>3. 會不會教同事捉 AI 的錯？</h3>
<p>AI 寫錯日期、法例或數字的時候，語氣一樣十分肯定。課堂應該有一節專門放錯的答案出來，讓同事自己找問題。沒有這一節，同事用得愈多，出錯的機會愈大。</p>
<h3>4. 一班幾多人，每人有沒有機會落手做？</h3>
<p>五十人的講座適合介紹概念。想同事真的學會用，就要小班，每人有一部電腦，導師也看得到誰卡住了。前線、行政和管理層的工作差很遠，最好分開上。</p>
<h3>5. 上完堂會留低甚麼？</h3>
<p>投影片通常沒有人會再打開。幾份按你們工作寫好、可以直接複製的指示範本有用得多，還要放在大家都找得到的地方。另外要問清楚，兩星期後遇到問題可以找誰。</p>
<h3>6. 你們有沒有代理或銷售某款工具？</h3>
<p>有也不一定是問題，但你應該知道。如果公司已經在用 Microsoft 365 或 Google Workspace，先了解裏面的 AI 功能夠不夠用，再考慮買其他工具。</p>

<h2>兩份報價差一倍，點比？</h2>
<p>回到開頭那兩份報價。差一倍，可能只因為一份包了課前了解和專為你們設計的練習，另一份是現成講座。收到報價後逐項對：時數、人數上限、課前準備、講義和範本、課後支援、工具帳戶由誰付費。</p>
<p>人均收費會跟人數變很多，所以要用同一個人數去比。</p>

<h2>幾時可以遲啲先上堂？</h2>
<p>公司還未決定准不准同事用 AI，就先訂守則，一頁紙也可以。</p>
<p>如果真正的問題是資料散亂，上課也沒有用。一份沒有人更新的 Excel，AI 幫不上忙，要先整理資料。</p>
<p>只有一兩位同事需要用的話，可以讓他們先看免費教學，試一個月，再決定要不要全公司上課。</p>

<h2>仲未決定？先開一班細的</h2>
<p>替一個部門約十位同事辦半日工作坊，只處理一件工作。一個月後數一數還有幾多人在用。如果大部分人已經停用，先找出原因，再考慮推到其他部門。</p>

<h2>資料來源</h2>
<ul>
<li><a href="https://www.pcpd.org.hk/tc_chi/news_events/media_statements/press_20250331.html" rel="noopener">個人資料私隱專員公署：《僱員使用生成式AI的指引清單》新聞稿</a></li>
</ul>`,
  },
  en: {
    title: 'How to Choose AI Training for Your Company | Byteraft',
    description: 'Two AI training quotes, one double the other, with near-identical outlines. Six questions to ask the trainer before a company, school or NGO books.',
    h1: 'How to choose AI training for your company',
    lede: 'Course outlines all look alike, so don’t compare them. Take a document your staff handle every week and ask the trainer how they would teach with it.',
    topic: 'AI training',
    body: `
<p>Suppose your company has twenty staff and your boss asks you to arrange an AI training session for next month. You approach two providers. One quote is double the other, yet the two course outlines are almost identical: what generative AI is, how to write a prompt, a tour of some tools, then an exercise.</p>
<p><b>Our answer:</b> don't compare outlines. Take a document your staff handle every week and ask each trainer how they would teach with it. Talk about price only with the one who gives a specific answer.</p>
<p>We should say that we run <a href="{route:training}">AI training</a> ourselves. Put the same questions to us.</p>

<h2>Where should we start if we want staff to use AI?</h2>
<p>Start with one job. "We want staff to know AI" is too broad to plan a class around, and afterwards you won't be able to say whether it worked. Something specific is far easier: the admin team spends half a day writing up each meeting, or the centre writes several near-identical activity reports every month. One or two jobs are enough.</p>
<p>Here is an example. Suppose 5 people each spend 90 minutes a week writing the same kind of report: 90 × 5 = 450 minutes, or 7.5 hours a week. Over 48 working weeks that is 360 hours a year. Note the figure before the class and work it out again a month later, and you will know whether the course did anything. The calculator below takes your own numbers.</p>
${timeCalc('en')}

<h2>Six questions to ask the trainer before you book</h2>
<h3>1. Will we practise on our documents or your examples?</h3>
<p>Planning a holiday or writing a poem is fun in class and no use at work the next day. A better trainer looks at your notices, reports or enquiry logs beforehand and builds the exercises from them. If those contain customer or student details, remove them first or use made-up data.</p>
<h3>2. How long do you spend on data safety, and what do you cover?</h3>
<p>"Don't type in anything confidential" is not enough. Staff need to know whether they can paste a customer's phone number, a student's marks or a quote that hasn't gone out, and which account they should be using.</p>
<p>In March 2025 Hong Kong's Privacy Commissioner published a <a href="https://www.pcpd.org.hk/tc_chi/news_events/media_statements/press_20250331.html" rel="noopener">checklist on employees' use of generative AI (press release in Chinese)</a>. It suggests that organisations set out which tools and uses are allowed and what data may be entered, and that staff verify the results. Ask whether the trainer will help you write your own rules from it.</p>
<h3>3. Do you teach people to catch AI's mistakes?</h3>
<p>AI will give you a wrong date, law or figure in a perfectly confident tone. Part of the class should be spent on bad answers, with staff finding the errors themselves. Without that, the more they use it, the more mistakes get through.</p>
<h3>4. How big is the class, and does everyone get to try?</h3>
<p>A talk for fifty people is fine for introducing the idea. If you want people to use it, keep the class small, with a computer each and a trainer who can see who is stuck. Front-line, admin and management jobs are very different, so teach them separately if you can.</p>
<h3>5. What do we keep afterwards?</h3>
<p>Few people reopen the slides. A handful of prompts written for your own work, ready to copy, will get far more use, and they should be saved where everyone can find them. Ask who you can contact with a question two weeks later.</p>
<h3>6. Do you sell any of these tools?</h3>
<p>It isn't necessarily a problem, but you should know. If you already pay for Microsoft 365 or Google Workspace, find out whether the AI features there are enough before you buy something new.</p>

<h2>One quote is double the other. How do we compare them?</h2>
<p>Back to the two quotes from the start. One can be double the other simply because it covers preparation and exercises made for you, while the other is a standard talk. Go through them line by line: hours, maximum class size, preparation, handouts and prompts, support afterwards, and who pays for the tool accounts.</p>
<p>The price per head moves a lot with numbers, so compare quotes for the same class size.</p>

<h2>When is it better to wait?</h2>
<p>If the company hasn't decided whether staff may use AI, write the rules first. One page will do.</p>
<p>If the underlying problem is messy data, a class won't help. AI can't rescue a spreadsheet nobody updates, so sort the data out first.</p>
<p>If only one or two people need it, let them try free tutorials for a month before you book a class for the whole company.</p>

<h2>Still undecided? Run one small class</h2>
<p>Hold a half-day workshop for one department, about ten people, on a single job. A month later, count how many still use it. If most have stopped, find out why before you roll it out to anyone else.</p>

<h2>Source</h2>
<ul>
<li><a href="https://www.pcpd.org.hk/tc_chi/news_events/media_statements/press_20250331.html" rel="noopener">Office of the Privacy Commissioner for Personal Data: press release on the checklist (in Chinese)</a></li>
</ul>`,
  },
};
