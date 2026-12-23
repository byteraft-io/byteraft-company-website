// The cover of an article: a few of its own words, as large as the space allows, on orange, white or black.
// It stands in the blog's lists and is the picture people see when the article is shared.
const TONE = ['o', 'w', 'k'];
export const WORDS = {
  1: { 'zh-Hant': ['HK$3,800', '至 80,000'], en: ['HK$3,800', 'to 80,000'] },
  2: { 'zh-Hant': ['Odoo', 'Zoho', '訂造？'], en: ['Odoo', 'Zoho', 'Custom?'] },
  3: { 'zh-Hant': ['買 CRM', '還是訂造？'], en: ['Buy a CRM', 'or build it?'] },
  4: { 'zh-Hant': ['可以', '分判嗎？'], en: ['May you', 'subcontract', 'at all?'] },
  5: { 'zh-Hant': ['Shopify', '還是', 'SHOPLINE？'], en: ['Shopify', 'or', 'SHOPLINE?'] },
  6: { 'zh-Hant': ['這 HK$400，', '誰付的？'], en: ['Who paid', 'this', 'HK$400?'] },
  7: { 'zh-Hant': ['一張單', '打五次？'], en: ['One order,', 'typed', 'five times'] },
  8: { 'zh-Hant': ['網店 2 件', '架上 0 件'], en: ['2 online,', '0 on the', 'shelf'] },
  9: { 'zh-Hant': ['WhatsApp', '租用平台', '還是接駁？'], en: ['WhatsApp:', 'rent or', 'connect?'] },
  10: { 'zh-Hant': ['免費版', '夠用嗎？'], en: ['Is the', 'free app', 'enough?'] },
  11: { 'zh-Hant': ['同一部機', '訂給兩個人？'], en: ['One machine,', 'booked', 'twice?'] },
  12: { 'zh-Hant': ['找不到', '真人客服？'], en: ['Is anyone', 'human', 'in there?'] },
  13: { 'zh-Hant': ['Wix', 'WordPress', '還是找人做？'], en: ['Wix', 'WordPress', 'or a studio?'] },
  14: { 'zh-Hant': ['HK$8,800，', '證據呢？'], en: ['HK$8,800', 'for what?'] },
  15: { 'zh-Hant': ['域名到期，', '誰收到通知？'], en: ['Who gets', 'the expiry', 'notice?'] },
  16: { 'zh-Hant': ['訪客在香港，', '程式在美國？'], en: ['Visitors', 'here, code', 'in the US?'] },
  17: { 'zh-Hant': ['香港公司', '正式用得到'], en: ['Open to', 'Hong Kong', 'companies'] },
  18: { 'zh-Hant': ['報名前', '6 條問題'], en: ['6 questions', 'before you', 'sign up'] },
  19: { 'zh-Hant': ['收到了，', '試過沒有？'], en: ['Received.', 'Tried it', 'yet?'] },
  20: { 'zh-Hant': ['上限 US$0.10，', '帳單 US$0.32'], en: ['Cap US$0.10,', 'bill US$0.32'] },
  22: { 'zh-Hant': ['資料庫', '在誰手上？'], en: ['Whose', 'database', 'is it?'] },
  25: { 'zh-Hant': ['App 報價', '相差一倍？'], en: ['Two app', 'quotations'] },
  28: { 'zh-Hant': ['94 分，', '還是慢？'], en: ['Score 94,', 'and still', 'slow?'] },
  24: { 'zh-Hant': ['資料庫', '最後才搬'], en: ['Move the', 'database', 'last'] },
  26: { 'zh-Hant': ['App', '還是網站？'], en: ['App or', 'website?'] },
  27: { 'zh-Hant': ['上架帳戶', '誰來開？'], en: ['Whose', 'store', 'account?'] },
  32: { 'zh-Hant': ['九個 200，', '七個錯'], en: ['Nine 200s,', 'seven', 'wrong'] },
  29: { 'zh-Hant': ['發票改了，', '帳改了嗎？'], en: ['The invoice', 'changed. The', 'books?'] },
  31: { 'zh-Hant': ['買 ERP 之前，', '先問會計'], en: ['Before an ERP,', 'ask your', 'accountant'] },
  30: { 'zh-Hant': ['報價單', '打過的字，', '不用再打'], en: ['Typed once,', 'printed', 'three times'] },
  21: { 'zh-Hant': ['上線前', '6 項檢查'], en: ['6 checks', 'before', 'launch'] },
  23: { 'zh-Hant': ['誰讀到', '這一列？'], en: ['Who can', 'read this', 'row?'] },
};
const wide = (s) => [...s].reduce((n, c) => n + (c.codePointAt(0) < 0x250 ? .58 : 1.02), 0);
/** tone decides the colour (0 orange, 1 white, 2 black; see `tone` in posts/index.mjs), words come from the article itself. Sizes are in hundredths of the cover's width. */
export const cover = (tone, words) => { const size = Math.min(86 / Math.max(...words.map(wide)), 40 / (words.length * 1.16)); return `<div class="cv ${TONE[tone]}" aria-hidden="true"><div class="b" style="font-size:${size.toFixed(1)}cqw">${words.map((w) => `<span>${w}</span>`).join('')}</div></div>`; };
