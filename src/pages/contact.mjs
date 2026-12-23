// Contact. The form is the art: the enquiry slip starts at the top of the page, and its three copies say what happens next.
import { EMAIL, FORM_SERVICES, TW_SERVICES, abs } from '../config.mjs';
import { br } from '../lib/html.mjs';
import { enquiry } from '../parts.mjs';

export const route = 'contact';
export const css = ['contact'];

export const copy = {
  'zh-Hant': {
    title: '聯絡我們｜網站、系統開發及 IT 支援免費諮詢｜Byteraft',
    description: '寫下你想解決的問題，我們會以電郵回覆，並安排一次免費諮詢。網頁設計、訂單及庫存系統、手機 App、AI 方案和 IT 支援都可以查詢，也可以直接電郵 hello@byteraft.io。',
    name: '聯絡我們', p: '用幾句話說明想解決的問題就可以，首次諮詢免費。也可以直接電郵至 {email}。',
    next: { h: '寄出之後', copies: [['第一聯', '以電郵回覆', '我們會閱讀你的查詢，先問幾條需要了解的問題。'], ['第二聯', '免費諮詢', '以視像會議、電話或面談了解你的工作，給你初步建議。如果現成軟件已經夠用，也會告訴你。'], ['第三聯', '書面報價', '列明範圍、時間表和每一項費用。你確認之後，我們才開始收費。']] },
    tips: { h: '寫查詢時，|留意三件事', rows: [['現有的東西可以附上', '網站地址、表格或畫面截圖都有幫助，寄出前請遮蓋客戶資料。'], ['不要寄密碼和密鑰', '需要登入你的系統時，我們會另外說明安全的方法。'], ['有趕急的日期，請寫明', '我們會先看時間是否做得到，才談其他細節。']] },
  },
  en: {
    title: 'Contact Byteraft | Free consultation on websites, systems and IT support',
    description: 'Tell us what you want to fix and we reply by email and arrange a free consultation: websites, order and stock systems, mobile apps, AI and IT support in Hong Kong.',
    name: 'Contact', p: 'A few sentences about the problem are enough, and the first consultation is free. You can also write to {email}.',
    next: { h: 'After you send it', copies: [['First copy', 'We reply by email', 'We read your enquiry and ask the few questions we need answered.'], ['Second copy', 'Free consultation', 'By video, phone or in person. We learn how you work and give first advice, including when ready-made software would do.'], ['Third copy', 'Written quotation', 'It lists the scope, the schedule and the cost of each item. We charge nothing before you accept it.']] },
    tips: { h: 'Three things to|know first', rows: [['Attach what you have', 'A web address, a form or a screenshot helps. Please cover customer details before you send it.'], ['Never send passwords or keys', 'If we need to log in to your system, we will explain a safe way.'], ['Tell us about a fixed date', 'We check whether the date is possible before anything else.']] },
  },
  'zh-TW': {
    title: '聯絡我們｜軟體外包與新創月費制開發洽詢｜Byteraft',
    description: '填寫線上洽詢表單或來信 hello@byteraft.io，簡單說明需求或產品想法。我們會以 Email 回覆，並安排線上會議討論細節。首次諮詢免費。',
    name: '聯絡我們', p: '用幾句話說明需求或產品想法就可以，首次諮詢免費。也可以直接來信 {email}。',
    next: { h: '寄出之後', copies: [['第一聯', '以 Email 回覆', '我們會閱讀你的洽詢，並提出需要了解的問題。'], ['第二聯', '免費諮詢', '以視訊會議了解你的業務或產品想法，建議適合的合作方式。如果現成的軟體已經夠用，也會告訴你。'], ['第三聯', '書面報價或方案', '如果合適，我們會提供軟體外包的書面報價，或新創專用外包的月費方案。']] },
    tips: { h: '寫洽詢時，|留意三件事', rows: [['現有的東西可以附上', '網站網址、表單或畫面截圖都有幫助，寄出前請先遮蔽客戶個資。'], ['不要寄密碼和金鑰', '需要登入你的系統時，我們會另外說明安全的方式。'], ['有期限，請一起寫明', '我們會先確認時間是否做得到，再談其他細節。']] },
  },
};

export function render(t, x) {
  const { k, c, F } = x; const f = F.form;
  const body = `${enquiry(k, { T: f, title: f.slip[0], titleEn: f.slip[1], names: c.svc, services: k === 'zh-TW' ? TW_SERVICES : FORM_SERVICES, level: 'h1', text: { h: t.name, p: t.p.replace('{email}', `<a class="tx" href="mailto:${EMAIL}">${EMAIL}</a>`), ...(t.form || {}) } })}
<section class="cop"><h2>${br(t.next.h)}</h2><ol>${t.next.copies.map(([a, h, p]) => `<li><b class="lab">${a}</b><h3>${h}</h3><p>${p}</p></li>`).join('')}</ol></section>
<section class="tips"><h2>${br(t.tips.h)}</h2><dl>${t.tips.rows.map(([a, b]) => `<div><dt class="d">${a}</dt><dd>${b}</dd></div>`).join('')}</dl></section>`;
  return { title: t.title, description: t.description, paper: 'pink', form: true, body, crumbs: [{ label: 'Byteraft', route: 'home' }, { label: t.name }], ld: [{ '@type': 'ContactPage', '@id': abs(k, 'contact') + '#page', name: t.name, url: abs(k, 'contact'), about: { '@id': 'https://www.byteraft.io/#org' } }] };
}
export const ready = ['zh-Hant', 'en', 'zh-Hans', 'zh-TW'];
