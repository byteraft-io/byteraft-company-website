// AI solutions: the record of a trial, and a receipt that becomes one line in the books.
import { href, abs } from '../config.mjs';
import { br } from '../lib/html.mjs';
import { faq, faqLd, enquiry, cta, sh, cols, table } from '../parts.mjs';
import { top, facts, reading, crumbs, serviceLd, under } from '../service.mjs';

export const route = 'ai';
export const css = ['ai'];

export const copy = {
  'zh-Hant': {
    title: 'AI 方案 香港｜AI 客服、WhatsApp 自動回覆及單據處理｜Byteraft',
    description: '為香港公司做 AI 客服、WhatsApp 自動回覆、單據讀取和文件草稿。先用你公司的真實查詢小規模試行，看過答對和答錯的紀錄，再決定是否正式使用。首次諮詢免費。',
    name: 'AI 方案', line: '每日答十幾次的問題，|交給 AI 先答',
    lede: 'AI 適合重複、耗時、有清楚答案的工作。我們先用你公司的真實查詢小規模試行，看過結果，再決定是否值得正式使用。',
    open: '看試行紀錄', alt: '手機上 AI 回覆客人查詢，手提電腦上 AI 讀出供應商發票，由同事核對',
    facts: { price: { h: '價錢', how: '先為試行報價', p: '選一項工作試行，看過結果才決定是否繼續。AI 服務按用量收費，由你的帳戶直接支付，試行時會記錄每月大約要多少。' }, rows: [
      ['你會收到', '試行紀錄、覆核指引、接駁好的系統和全部程式碼。報價會列明採用哪個 AI 模型，以及官方是否支援香港。'],
      ['我們需要', '最近的查詢或單據樣本（先刪去個人資料），以及價目表、常見問題等現有資料。'],
      ['時間取決於', '資料是否齊全，以及要連接哪些系統，例如 WhatsApp 或會計軟件。書面報價會附上時間表。']] },
    trial: { h: '先試二十條，|看它答錯甚麼', p: '試行時，AI 只草擬回覆，由同事逐條覆核。答對多少、答錯甚麼，都有紀錄。', title: '試行紀錄', score: [['20', '條查詢'], ['17', '條可以直接發出'], ['2', '條轉交同事'], ['1', '條答錯']], cols: ['客人問', 'AI 草擬的回覆', '同事覆核'],
      rows: [['星期日開門嗎？', '星期日照常營業，10:00 至 19:00。', '答錯，星期日休息', 0], ['染髮大約多少錢？', '染髮 $580 起，視乎頭髮長度，見價目表第 2 頁。', '正確', 1], ['可以帶狗嗎？', '資料內沒有這一項，已轉交同事回覆。', '轉交正確', 1], ['想改星期五的預約', '已通知同事，請留下姓名和電話。', '轉交正確', 1]],
      foot: '答錯的一條，是因為價目表沒有寫明星期日休息。補上之後再試，已經答對。' },
    slip: { h: '一張手寫收據，|變成一行紀錄', p: 'AI 讀出商戶、日期和金額，填進你的系統或 Excel。看不清楚的地方不會亂填，會請同事確認。', out: [['商戶', '示範文具'], ['類別', '辦公室用品'], ['合計', 'HK$386.00'], ['核對', '258 + 128 = 386']], doubt: ['日期', '8/12 還是 9/12？', '請同事確認'] },
    more: { h: '還有四種常見用法', items: [['搜尋公司文件', '同事用一句話，就可以在手冊、合約和過往紀錄之中找到答案和出處。'], ['草擬文書', '根據你的範本起草報價、報告或回覆，由同事檢查後才發出。'], ['加進現有系統', '例如自動分類查詢、撮要客戶紀錄、翻譯內容。'], ['訂立使用守則', '哪些資料可以輸入、由誰覆核、怎樣記錄，寫成一頁讓同事跟從。']] },
    faqH: '用 AI 之前，|客戶會問', faqMore: '全部常見問題',
    faq: [
      ['客戶資料放進 AI 安全嗎？', '視乎所用的服務和設定。我們會選用不會以你的資料訓練模型的服務；敏感資料可以先去除識別資料，或使用部署在你控制範圍內的模型。未得你同意，客戶資料不會放進外部 AI 工具。'],
      ['AI 答錯了怎麼辦？', 'AI 會出錯，所以我們會限制它只根據你提供的資料回答，並訂明哪些情況必須由同事覆核。'],
      ['可以連接 WhatsApp 嗎？', '可以，透過 WhatsApp Business 官方的 API 連接。我們會說明申請要求和按訊息計算的費用。'],
      ['公司規模很小，|值得用 AI 嗎？', '不一定需要開發系統。很多時候，教同事善用現成的 AI 工具已經很有效，可以先看<a class="tx" href="{training}">AI 培訓</a>。'],
    ],
    read: '相關文章',
    form: { hint: '例如：每日有幾十個 WhatsApp 查詢問價錢和營業時間，想先自動回覆，複雜的再由同事跟進。' },
  },
  en: {
    title: 'AI Solutions Hong Kong | Customer Service, WhatsApp | Byteraft',
    description: 'AI solutions for Hong Kong companies: customer service, WhatsApp auto-reply, receipt reading and document drafts. We quote a small trial on your real enquiries first.',
    name: 'AI solutions', line: 'The questions asked all day|go to AI first',
    lede: 'AI suits work that is repetitive, slow and has a clear answer. We first run a small trial on your company’s real enquiries. You see the results, then decide whether it is worth using for real.',
    open: 'See a trial record', alt: 'On a phone, AI answers a customer. On a laptop, AI reads a supplier’s invoice for staff to check',
    facts: { price: { h: 'Price', how: 'Trial quoted first', p: 'Pick one job to try, and decide whether to go on once you have seen the results. AI services charge by usage, paid directly from your own account. The trial records roughly what a month will cost.' }, rows: [
      ['You get', 'The trial record, a review guide, the connected system and all the source code. The quote names the AI model used and says whether its maker officially supports Hong Kong.'],
      ['We need', 'Recent enquiries or sample documents (personal data removed first), and what you already have, such as a price list and a list of common questions.'],
      ['Time', 'Depends on whether the material is complete and which systems must be connected, such as WhatsApp or accounting software. The written quote comes with a timetable.']] },
    trial: { h: 'Try twenty first,|see what it|gets wrong', p: 'During the trial, AI only drafts the replies and a colleague checks every one. How many it got right and what it got wrong are all on record.', title: 'Trial record', score: [['20', 'enquiries'], ['17', 'ready to send'], ['2', 'passed to staff'], ['1', 'wrong']], cols: ['Customer asks', 'AI’s draft reply', 'Staff check'],
      rows: [['Are you open on Sundays?', 'We are open as usual on Sundays, 10:00 to 19:00.', 'Wrong, closed on Sundays', 0], ['Roughly how much is hair colouring?', 'Colouring is from $580, depending on hair length. See page 2 of the price list.', 'Right', 1], ['Can I bring my dog?', 'That is not in our information. Your question has been passed to a colleague.', 'Right to pass on', 1], ['I want to change my Friday booking', 'A colleague has been told. Please leave your name and phone number.', 'Right to pass on', 1]],
      foot: 'The one wrong answer came about because the price list did not say the shop is closed on Sundays. After that was added and the question tried again, the answer was right.' },
    slip: { h: 'A handwritten receipt|becomes one record', p: 'AI reads the shop, the date and the amount, and fills them into your system or Excel. Where it cannot read clearly it does not guess. It asks a colleague to confirm.', out: [['Shop', 'Demo Stationery'], ['Type', 'Office supplies'], ['Total', 'HK$386.00'], ['Check', '258 + 128 = 386']], doubt: ['Date', '8/12 or 9/12?', 'Staff to confirm'] },
    more: { h: 'Four more|common uses', items: [['Search company files', 'Staff ask in one sentence and get the answer, with its source, from manuals, contracts and past records.'], ['Draft documents', 'Quotes, reports or replies are drafted from your templates, and checked by staff before they go out.'], ['Add to your system', 'For example sorting enquiries automatically, summarising customer records, or translating content.'], ['Set rules for use', 'Which data may be entered, who checks, and how it is recorded, written on one page for staff to follow.']] },
    faqH: 'Before we start,|clients ask', faqMore: 'All questions',
    faq: [
      ['Is it safe to put customer data into&nbsp;AI?', 'It depends on the service and its settings. We choose services that do not train their models on your data. Sensitive data can have identifying details removed first, or go to a model deployed within your control. Customer data is not put into an outside AI tool without your consent.'],
      ['What if the AI gets it&nbsp;wrong?', 'AI makes mistakes. So we restrict it to answering from the material you provide, and set out which cases a colleague must check.'],
      ['Can it connect to&nbsp;WhatsApp?', 'Yes, through the official WhatsApp Business interface. We explain what the application requires and the per-message charges.'],
      ['We are a very small company. Is&nbsp;AI&nbsp;worth&nbsp;it?', 'You may not need a system built. Often, teaching staff to make good use of ready-made AI tools already does a lot. See <a class="tx" href="{training}">AI training</a> first.'],
    ],
    read: 'Related articles',
    form: { hint: 'For example: dozens of WhatsApp enquiries a day ask about prices and opening hours. We want those answered automatically, with staff following up the complicated ones.' },
  },
  'zh-Hans': { trial: { rows: { 2: { 2: '转交正确' }, 3: { 2: '转交正确' } } } },
};

export function render(t, x) {
  const { k, c, F } = x; const r = t.trial; const s = t.slip; const faqs = t.faq.map(([q, a]) => [q, a.replace('{training}', href(k, 'training'))]);
  const body = `${top(x, { trail: under(c), name: t.name, line: t.line, lede: t.lede, acts: cta(c.ui.cta, '#enquiry') + cta(t.open, '#trial', 'g'), pic: 'ai', alt: t.alt })}
<div class="wt">${facts(x, t.facts)}</div>
<section class="sc" id="trial"><div class="w">${sh(r.h, r.p)}<div class="pan tri"><div class="sm"><h3>${r.title}</h3><span class="tag">${c.ui.sample}</span></div><ul class="sco">${r.score.map(([n, w], i) => `<li${i === 3 ? ' class="bad"' : ''}><b>${n}</b>${w}</li>`).join('')}</ul>
<div class="in">${table(r.cols, r.rows.map(([q, a, v, ok]) => [q, a, `<span class="bd ${ok ? 'ok' : 'no'}">${v}</span>`]))}<p>${r.foot}</p></div></div></div></section>
<section class="or"><div class="w sp rc"><div><h2>${br(s.h)}</h2><p>${s.p}</p></div><dl class="df">${s.out.map(([a, b]) => `<div><dt class="b">${a}</dt><dd>${b}</dd></div>`).join('')}<div class="q"><dt class="b">${s.doubt[0]}</dt><dd><b>${s.doubt[1]}</b><span>${s.doubt[2]}</span></dd></div></dl></div></section>
<section class="sc"><div class="w">${sh(t.more.h)}${cols(t.more.items, 4)}</div></section>
${faq(t.faqH, faqs, t.faqMore, href(k, 'faq'))}
${reading(x, t.read, [9, 10, 12, 20, 17])}
${enquiry(k, { T: F.form, names: c.svc, text: t.form, on: 'ai' })}`;
  return { title: t.title, description: t.description, form: true, body, crumbs: crumbs(x, under(c), t.name), ld: [serviceLd(x, { name: t.name, description: t.description, type: 'AI customer service and document automation', url: abs(k, 'ai') }), faqLd(faqs)] };
}
export const ready = ['zh-Hant', 'en', 'zh-Hans'];
