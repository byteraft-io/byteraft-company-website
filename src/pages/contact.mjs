// Contact: the enquiry form, what happens after it is sent, and three things to know before writing.
import { OWNER, TW_SERVICES, abs } from '../config.mjs';
import { enquiry, sh, list, soon } from '../parts.mjs';

export const route = 'contact';
export const css = ['contact'];

export const copy = {
  'zh-Hant': {
    title: '聯絡我們｜網站、系統開發及 IT 支援免費諮詢｜Byteraft',
    description: '寫下你想解決的問題，我們會以電郵回覆，並安排一次免費諮詢。網頁設計、訂單及庫存系統、手機 App、AI 方案和 IT 支援都可以查詢，也可以直接電郵 hello@byteraft.io。',
    name: '聯絡我們', p: '用幾句話說明想解決的問題就可以，首次諮詢免費。也可以直接電郵給我們。',
    next: { h: '送出之後', copies: [['以電郵回覆', '我們會先閱讀你的查詢，再以電郵問幾條需要了解的問題。'], ['免費諮詢', '以視像會議、電話或面談了解你的工作，給你初步建議。如果現成軟件已經夠用，也會告訴你。'], ['書面報價', '列明範圍、時間表和每一項費用。你確認之後，我們才開始收費。']] },
    tips: { h: '寫查詢時，|留意三件事', rows: [['有現成網站，請寫上網址', '表格或畫面截圖也有幫助，可以另外電郵給我們，寄出前請遮蓋客戶資料。'], ['不要寫上密碼和密鑰', '需要登入你的系統時，我們會另外說明安全的方法。'], ['有趕急的日期，請寫明', '我們會先看時間是否做得到，才談其他細節。']] },
  },
  en: {
    title: 'Contact Byteraft | Free consultation on websites, systems and IT support',
    description: 'Tell us what you want to fix and we reply by email and arrange a free consultation: websites, order and stock systems, mobile apps, AI and IT support in Hong Kong.',
    name: 'Contact', p: 'A few sentences about the problem are enough, and the first consultation is free. You can also write to us directly.',
    next: { h: 'After you send it', copies: [['We reply by email', 'We read your enquiry and email you the few questions we need answered.'], ['Free consultation', 'By video, phone or in person. We learn how you work and give first advice, including when ready-made software would do.'], ['Written quotation', 'It lists the scope, the schedule and the cost of each item. We charge nothing before you accept it.']] },
    tips: { h: 'Three things to|know first', rows: [['Add your web address', 'Forms and screenshots help too. Email them to us, and cover customer details before you send them.'], ['Never send passwords or keys', 'If we need to log in to your system, we will explain a safe way.'], ['Tell us about a fixed date', 'We check whether the date is possible before anything else.']] },
  },
  'zh-TW': {
    title: '聯絡我們｜軟體外包與新創月費制開發洽詢｜Byteraft',
    description: '填寫線上洽詢表單或來信 hello@byteraft.io，簡單說明需求或產品想法。我們會以 Email 回覆，並安排線上會議討論細節。首次諮詢免費。',
    name: '聯絡我們', p: '用幾句話說明需求或產品想法就可以，首次諮詢免費。也可以直接來信。',
    next: { h: '送出之後', copies: [['以 Email 回覆', '我們會先閱讀你的洽詢，再以 Email 詢問幾個需要了解的問題。'], ['免費諮詢', '以視訊會議了解你的業務或產品想法，建議適合的合作方式。如果現成的軟體已經夠用，也會告訴你。'], ['書面報價或方案', '如果合適，我們會提供軟體外包的書面報價，或新創專用外包的月費方案。']] },
    tips: { h: '寫洽詢時，|留意三件事', rows: [['有現成網站，請寫上網址', '表單或畫面截圖也有幫助，可以另外寄 Email 給我們，寄出前請先遮蔽客戶個資。'], ['不要寫上密碼和金鑰', '需要登入你的系統時，我們會另外說明安全的方式。'], ['有期限，請一起寫明', '我們會先確認時間是否做得到，再談其他細節。']] },
  },
};

export function render(t, x) {
  const { k, c, F } = x; const r = OWNER.reply[k]; const description = soon(k, t.description);
  // Taiwan writes "1 個工作天"; beside the step number 1 that would read as 11, so the heading spells it out.
  const [first, ...later] = t.next.copies; const steps = [[r ? { 'zh-Hant': `${r}內回覆`, 'zh-Hans': `${r}内回复`, en: `A reply within ${r}`, 'zh-TW': `${r.replace('1 ', '一')}內回覆` }[k] : first[0], first[1]], ...later];
  const body = `${enquiry(k, { T: F.form, names: c.svc, ...(k === 'zh-TW' ? { services: TW_SERVICES } : {}), level: 'h1', text: { h: t.name, p: t.p, ...(t.form || {}) } })}
<div class="wt"><section class="sc"><div class="w">${sh(t.next.h)}<ol class="st n3">${steps.map(([h, p]) => `<li><h3>${h}</h3>${p}</li>`).join('')}</ol></div></section></div>
<section class="sc tips"><div class="w">${sh(t.tips.h)}${list(t.tips.rows, 'li')}</div></section>`;
  return { title: t.title, description, form: true, body, crumbs: [{ label: 'Byteraft', route: 'home' }, { label: t.name }], ld: [{ '@type': 'ContactPage', '@id': abs(k, 'contact') + '#page', name: t.name, url: abs(k, 'contact'), about: { '@id': 'https://www.byteraft.io/#org' } }] };
}
export const ready = ['zh-Hant', 'en', 'zh-Hans', 'zh-TW'];
