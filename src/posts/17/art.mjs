// One question with three answers, two cases in each: what a company needs to buy, starting from the office suite it has.
import { br } from '../../lib/html.mjs';

const F = {
  'zh-Hant': { h: '由公司現時用的軟件|開始選', q: '電郵和檔案現時用哪一套？', foot: 'ChatGPT 和 Claude 的官方名單沒有香港，不在選擇之列。按 2026 年 12 月 23 日的官方計劃和價錢。', branches: [
    ['Google Workspace', [['Standard 或以上', '不用再買', '文件和試算表內已經有 Gemini', 1], ['Starter', '先用已包的 Gemini', '要在文件內使用，全公司轉 Standard，十人每月多約 HK$550']]],
    ['Microsoft 365', [['文件可以逐份貼上', '不用再買', '用已包的 Copilot Chat', 1], ['要翻查舊電郵和檔案', '只替那幾位同事轉計劃', '標準版轉到連 Copilot，每人每月多 US$9.50']]],
    ['兩套都沒有', [['間中翻譯，不涉及公司資料', '不用買', '免費的 Gemini 已經足夠', 1], ['要處理公司文件', '先選定用哪一套', '最便宜的計劃已包 AI，十人每月約 HK$550']]]] },
  en: { h: 'What to buy,|by what you have', q: 'Which suite holds your mail and files today?', foot: 'ChatGPT and Claude don’t list Hong Kong, so they aren’t on the chart. Plans and prices of 23 December 2026.', branches: [
    ['Google Workspace', [['Standard or higher', 'Nothing more to buy', 'Gemini is already in Docs and Sheets', 1], ['Starter', 'Use the Gemini you have', 'For AI inside documents move everyone to Standard: about HK$550 a month more for ten']]],
    ['Microsoft 365', [['One document at a time is enough', 'Nothing more to buy', 'Use the Copilot Chat that’s included', 1], ['AI has to search old mail and files', 'Move only those colleagues', 'From Standard to Standard with Copilot, US$9.50 more each a month']]],
    ['Neither', [['Translating now and then, no company data', 'Nothing to buy', 'The free Gemini is enough', 1], ['Company documents', 'Choose a suite first', 'The cheapest plans include AI, about HK$550 a month for ten']]]] },
};
export const figs = { choose: (t) => `<figure class="ch"><h3>${br(t.h)}</h3><p class="q0 b">${t.q}</p><div class="b3">${t.branches.map(([name, cases]) => `<div><h4 class="b">${name}</h4>${cases.map(([when, what, how, none]) => `<div class="ca${none ? ' nn' : ''}"><p class="wh">${when}</p><p class="wt0 b">${what}</p><p class="hw">${how}</p></div>`).join('')}</div>`).join('')}</div><figcaption>${t.foot}</figcaption></figure>` };
export const words = Object.fromEntries(['zh-Hant', 'en'].map((k) => [k, { figs: { choose: F[k] } }]));
export const css = `.ch{background:var(--sf);border-radius:18px;padding:30px 30px 26px}.txt .ch .q0{background:#12161e;color:#fff;border-radius:10px;padding:13px 18px;margin:0 0 16px;font-size:18px}.ch .b3{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}.ch h4{font-size:18px;line-height:1.4;border-top:3px solid var(--o);padding:10px 0 12px}.ch .ca{background:#fff;border-radius:12px;padding:14px 16px 16px;margin-bottom:12px;line-height:1.55}.txt .ch .wh{font-size:14.5px;color:var(--mu)}.txt .ch .wt0{font-size:19px;line-height:1.4;margin:4px 0 6px}.txt .ch .hw{font-size:14.5px;line-height:1.6}.ch .nn .wt0{color:#0c6b41}.ch .nn .wt0::before{content:"";display:inline-block;width:12px;height:6px;border:solid #0c6b41;border-width:0 0 2.5px 2.5px;transform:rotate(-45deg) translate(2px,-4px);margin-right:9px}
@media(max-width:700px){.ch{padding:24px 18px}.ch .b3{grid-template-columns:1fr;gap:10px}}`;
