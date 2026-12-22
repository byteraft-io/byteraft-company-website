// AI solutions. The form: a phone message pad. Callers ask the same things all day; three answers are ready, the fourth
// call still goes to a person. Then a trial record with the mistake left in, and a receipt read by a system.
import { href, abs } from '../config.mjs';
import { br, kp } from '../lib/html.mjs';
import { pen, penSvg as p, tick } from '../lib/pen.mjs';
import { ask, faqLd, enquiry } from '../parts.mjs';
import { facts, strip, reading, crumbs, serviceLd } from '../service.mjs';

export const route = 'ai';
export const css = ['service', 'ai'];

export const copy = {
  'zh-Hant': {
    title: 'AI 方案 香港｜AI 客服、WhatsApp 自動回覆及單據處理｜Byteraft',
    description: '為香港公司做 AI 客服、WhatsApp 自動回覆、單據讀取和文件草稿。先用你公司的真實查詢小規模試行，看過答對和答錯的紀錄，再決定是否正式使用。首次諮詢免費。',
    name: 'AI 方案', line: '每日答十幾次的問題，|交給 AI 先答',
    lede: 'AI 適合重複、耗時、有清楚答案的工作。我們先用你公司的真實查詢小規模試行，看過結果，再決定是否值得正式使用。',
    pad: { title: '電話留言', day: '今日問過', rows: [['幾點開門', '正正正', 15, '10:00 至 19:00', '自動回覆'], ['有冇車位', '正正下', 13, '大廈停車場，每小時 $25', '自動回覆'], ['幾多錢', '正正正一', 16, '剪髮 $280 起，見價目表', '自動回覆'], ['想改期', '正', 5, '玲姐回電', '轉交同事']],
      times: ' 次', aria: '樣本電話留言簿，用正字記錄今日的問題：「幾點開門」15 次，「有冇車位」13 次，「幾多錢」16 次，「想改期」5 次。頭三個問題由系統自動回覆，想改期的轉交同事。' },
    facts: { price: { h: '價錢', how: '先為試行報價', p: '選一項工作試行，看過結果才決定是否繼續。AI 服務按用量收費，由你的帳戶直接支付，試行時會記錄每月大約要多少。' }, rows: [
      ['你會收到', '試行紀錄、覆核指引、接駁好的系統和全部程式碼。報價會列明採用哪個 AI 模型，以及官方是否支援香港。'],
      ['我們需要', '最近的查詢或單據樣本（先刪去個人資料），以及價目表、常見問題等現有資料。'],
      ['時間取決於', '資料是否齊全，以及要連接哪些系統，例如 WhatsApp 或會計軟件。書面報價會附上時間表。']] },
    trial: { h: '先試二十條，|看它答錯甚麼', p: '試行時，AI 只草擬回覆，由同事逐條覆核。答對多少、答錯甚麼，都有紀錄。', title: '試行紀錄', score: [['20', '條查詢'], ['17', '條可以直接發出'], ['2', '條轉交同事'], ['1', '條答錯']], cols: ['客人問', 'AI 草擬的回覆', '同事覆核'],
      rows: [['星期日開門嗎？', '星期日照常營業，10:00 至 19:00。', '錯，星期日休息', 0], ['染髮大約多少錢？', '染髮 $580 起，視乎頭髮長度，見價目表第 2 頁。', '對', 1], ['可以帶狗嗎？', '資料內沒有這一項，已轉交同事回覆。', '轉得對', 1], ['想改星期五的預約', '已通知同事，請留下姓名和電話。', '轉得對', 1]],
      foot: '答錯的一條，是因為價目表沒有寫明星期日休息。補上之後再試，已經答對。' },
    slip: { h: '一張手寫收據，|變成一行紀錄', p: 'AI 讀出商戶、日期和金額，填進你的系統或 Excel。看不清楚的地方不會亂填，會請同事確認。', title: '收據', no: '0386', shop: '示範文具', date: '8/12', items: [['影印紙', '258'], ['文具', '128']], total: '合計', sum: '386', aria: '樣本手寫收據：示範文具，影印紙 258 元，文具 128 元，合計 386 元，日期寫得不清楚。',
      out: [['商戶', '示範文具'], ['類別', '辦公室用品'], ['合計', 'HK$386.00'], ['核對', '258 + 128 = 386']], doubt: ['日期', '8/12 還是 9/12？', '請同事確認'] },
    more: { h: '還有四種常見用法', items: [['搜尋公司文件', '同事用一句話，就可以在手冊、合約和過往紀錄之中找到答案和出處。'], ['草擬文書', '根據你的範本起草報價、報告或回覆，由同事檢查後才發出。'], ['加進現有系統', '例如自動分類查詢、撮要客戶紀錄、翻譯內容。'], ['訂立使用守則', '哪些資料可以輸入、由誰覆核、怎樣記錄，寫成一頁讓同事跟從。']] },
    faqH: '用 AI 之前，|客戶會問', faqMore: '全部常見問題',
    faq: [
      ['客戶資料放進 AI 安全嗎？', '視乎所用的服務和設定。我們會選用不會以你的資料訓練模型的服務；敏感資料可以先去除識別資料，或使用部署在你控制範圍內的模型。未得你同意，客戶資料不會放進外部 AI 工具。'],
      ['AI 答錯了怎麼辦？', 'AI 會出錯，所以我們會限制它只根據你提供的資料回答，並訂明哪些情況必須由同事覆核。'],
      ['可以連接 WhatsApp 嗎？', '可以，透過 WhatsApp Business 的官方接口連接。我們會說明申請要求和按訊息計算的費用。'],
      ['公司規模很小，|值得用 AI 嗎？', '不一定需要開發系統。很多時候，教同事善用現成的 AI 工具已經很有效，可以先看<a class="tx" href="{training}">AI 培訓</a>。'],
    ],
    read: '相關文章',
    form: { hint: '例如：每日有幾十個 WhatsApp 查詢問價錢和營業時間，想先自動回覆，複雜的再由同事跟進。' },
  },
};

const receipt = (t) => { const T = (x, y, s, o = '') => `<text class="d" x="${x}" y="${y}" font-size="25"${o}>${s}</text>`;
  return `<svg viewBox="0 0 520 430" role="img" aria-label="${t.aria}">${T(26, 46, t.title, ' letter-spacing="8"')}<text class="d" x="494" y="48" font-size="38" text-anchor="end" style="fill:var(--red)">№ ${t.no}</text><path class="L" d="M0 70H520"/><path class="l" d="M0 156H520M0 242H520M0 328H520M330 156V430"/>
${p(24, 134, 66, t.shop)}${p(372, 134, 66, t.date)}<path class="bl" style="stroke-width:3" d="M366 106C384 92 398 102 390 116C382 132 372 122 380 108"/>${p(24, 220, 66, t.items[0][0])}${p(372, 220, 70, t.items[0][1])}${p(24, 306, 66, t.items[1][0])}${p(372, 306, 70, t.items[1][1])}${T(26, 390, t.total, ' letter-spacing="6"')}${p(366, 404, 88, t.sum)}<path class="bl" style="stroke-width:3.4" d="M352 418C400 412 450 420 504 413"/></svg>`; };

export function render(t, x) {
  const { k, c, F } = x; const f = F.form; const a = t.pad; const r = t.trial; const s = t.slip; const faqs = t.faq.map(([q, v]) => [q, v.replace('{training}', href(k, 'training'))]);
  const body = `<section class="pad1"><nav class="crumb" aria-label="${c.ui.crumbs}"><ol><li><a href="${href(k, 'home')}">${c.ui.home}</a></li><li aria-current="page">${t.name}</li></ol><b class="smp">${c.ui.sample}</b></nav>
<h1 style="--d:176;--p:88">${br(t.name)}<small>${br(t.line)}</small></h1>
<div class="cap1" aria-hidden="true"><p class="ttl">${a.title}</p><p class="d">${a.day}</p></div>
<div class="sr">${a.aria}</div><ul aria-hidden="true">${a.rows.map(([q, n, , ans, how], i) => `<li>${pen(q)}${pen(n, { cls: 'cnt1' })}<span class="${i < 3 ? 'sys' : 'hum'}"><b>${i < 3 ? ans : pen(ans)}</b><small>${how}${i < 3 ? ` ${a.rows[i][2]}${a.times}` : ''}</small></span></li>`).join('')}</ul></section>
${strip(t.lede, c.ui.cta)}
${facts(x, t.facts)}
<section class="trial"><div class="th1"><h2>${br(r.h)}</h2><p>${r.p}</p></div><dl class="score">${r.score.map(([n, l]) => `<div><dt>${l}</dt><dd>${n}</dd></div>`).join('')}</dl>
<div class="rec1"><p class="ttl">${r.title}<b class="smp">${c.ui.sample}</b></p><table><thead><tr>${r.cols.map((h) => `<th scope="col" class="d">${h}</th>`).join('')}</tr></thead><tbody>${r.rows.map(([q, b, v, ok]) => `<tr><td>${q}</td><td>${b}</td><td>${ok ? `<svg class="tk1" viewBox="0 0 46 42" aria-hidden="true"><path class="bl" d="M2 24L16 39L44 3"/></svg>` : ''}${pen(v, { cls: ok ? '' : 'r' })}</td></tr>`).join('')}</tbody></table><p class="ft1">${r.foot}</p></div></section>
<section class="slip1"><div class="sl1"><h2>${br(s.h)}</h2><p>${s.p}</p></div><div class="rc">${receipt(s)}</div><div class="rd"><dl class="sys">${s.out.map(([h, v]) => `<div><dt>${h}</dt><dd>${v}</dd></div>`).join('')}</dl><p class="dbt"><b class="d">${s.doubt[0]}</b>${pen(s.doubt[1].replace('？', '?'), { cls: 'r' })}<span>${s.doubt[2]}</span></p></div></section>
<section class="oth"><h2>${br(t.more.h)}</h2><dl>${t.more.items.map(([h, v]) => `<div><dt class="d">${h}</dt><dd>${v}</dd></div>`).join('')}</dl></section>
${ask(t.faqH, faqs, t.faqMore, href(k, 'faq'))}
${reading(x, t.read, [12, 10, 20])}
${enquiry(k, { T: f, title: f.slip[0], titleEn: f.slip[1], names: c.svc, text: t.form, on: ['ai'] })}`;
  return { title: t.title, description: t.description, paper: 'white', form: true, body, crumbs: crumbs(x, [], t.name), ld: [serviceLd(x, { name: t.name, description: t.description, type: 'AI consulting and automation', url: abs(k, 'ai') }), faqLd(faqs)] };
}
export const ready = ['zh-Hant'];
