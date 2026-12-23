// A customer's index card: two colleagues have quoted the same customer two prices. That is the day a list stops working.
import { D, pen, thin, thick, ring, sheet, END } from '../../art/kit.mjs';
import { calcHtml } from '../../calc/build.mjs';
import * as sums from './calc.mjs';

const C = {
  'zh-Hant': { title: '客戶資料卡', sample: '樣本', who: ['客戶', '陳太'], cols: ['日期', '同事', '報價'], rows: [['12/9', '阿明', '$3,800'], ['14/9', '阿芳', '$3,500']], ask: '哪個才對?', says: '一張客戶資料卡樣本。客戶是陳太，9 月 12 日阿明報價 3,800 元，9 月 14 日阿芳報價 3,500 元。兩個價錢用紅筆圈着，寫着：哪個才對' },
  en: { title: 'Customer card', sample: 'Sample', who: ['Customer', 'Mrs Chan'], cols: ['Date', 'Staff', 'Quoted'], rows: [['12/9', 'Ming', '$3,800'], ['14/9', 'Fong', '$3,500']], ask: 'which is right?', says: 'A sample customer card. The customer is Mrs Chan. On 12 September Ming quoted 3,800 dollars, and on 14 September Fong quoted 3,500. The two prices are ringed in red with the words: which is right' },
};
export const cover = (t, k) => { const en = k === 'en'; const X = [56, 356, 716];
  return sheet('white', D(56, 108, en ? 78 : 84, t.title, { 'letter-spacing': en ? 0 : 16 }) + D(1144, 104, 44, t.sample, END) + thick('M0 144H1200') + thick('M0 288H1200') + thin('M0 366H1200M0 498H1200M316 144V630M676 288V630')
    + D(56, 236, en ? 50 : 58, t.who[0]) + pen(356, en ? 252 : 254, en ? 104 : 118, t.who[1]) + t.cols.map((s, i) => D(X[i], 344, 44, s)).join('')
    + t.rows.map(([a, b, c], i) => pen(56, 470 + i * 132, 106, a) + pen(356, 470 + i * 132, en ? 104 : 110, b) + pen(746, 474 + i * 132, 128, c)).join('')
    + ring(698, 372, 440, 252, 11) + pen(en ? 706 : 716, 250, en ? 92 : 104, t.ask, { cls: 'r' }), t.says); };

const W = {
  'zh-Hant': {
    name: '三年月費計算器', h: '按人數計三年月費', cols: ['計劃', '三年合計'],
    fields: {
      n: { label: '要登入系統的同事人數', less: '減少一人', more: '增加一人' },
      wa: { label: '要在系統內收發 WhatsApp 嗎？', small: '只接駁公司的 WhatsApp Business 號碼，同事私人手機的對話不計。', options: { no: '不用', yes: '要' } },
    },
    note: '美元年繳價以 US$1 兌 HK$7.8 折算，2026 年 12 月 23 日查閱。未計稅項、WhatsApp 訊息費、搬資料的人手和日後加價；HubSpot 新客戶優惠不計在內。度身訂造的 CRM 沒有公開價，要在免費諮詢後報價，所以不在表內。',
    out: {
      about: '約', one: '1 人', many: '{n} 人', none: '套裝不包',
      rows: { bigin: 'Zoho Bigin Express', zoho: 'Zoho CRM Standard', hubspot: 'HubSpot Starter', pro: 'HubSpot Service Hub Professional', sales: 'Salesforce Starter Suite' },
      free: ['一個人使用，四套都有免費版：Bigin 限 500 筆紀錄，HubSpot 限 1,000 位聯絡人，免費版都不能接駁 WhatsApp。', '兩個人使用，HubSpot、Zoho CRM 和 Salesforce 都有免費版：HubSpot 限 1,000 位聯絡人，免費版都不能接駁 WhatsApp。', '三個人使用，Zoho CRM 的免費版剛好夠用，但不能接駁 WhatsApp。'],
      say: {
        no: '{who}用三年，最低是 Bigin Express 約 {B}，最高是 Salesforce Starter Suite 約 {S}。四個數字都只是月費，未計搬資料的人手。',
        yes: '{who}用三年而又要在系統內收發 WhatsApp，Bigin Express 約 {B}，Zoho CRM Standard 約 {Z}，兩者的訊息費另計。HubSpot 以全部同事升上 Professional 計算，約 {H}，已包一次過的設定服務和每月 1,000 則訊息；是否每一位都要升級，要向 HubSpot 問清楚。Salesforce 的套裝不包 WhatsApp。',
      },
    },
  },
  en: {
    name: 'Three-year subscription calculator', h: 'Three-year subscription|for your headcount', cols: ['Plan', 'Three-year total'],
    fields: {
      n: { label: 'People who need to log in', less: 'One person fewer', more: 'One person more' },
      wa: { label: 'Do you need to send and receive WhatsApp inside the system?', small: 'Only the company’s WhatsApp Business number can be connected. Conversations on staff’s private phones don’t count.', options: { no: 'No', yes: 'Yes' } },
    },
    note: 'List prices in US dollars paid yearly, converted at US$1 = HK$7.8, read 23 December 2026. Before tax, WhatsApp message charges, the work of moving your records in and any later price rise. HubSpot’s offer for new customers is not counted. A custom-built CRM has no published price and is quoted after a free consultation, so it is not in the table.',
    out: {
      about: 'about', one: '1 person', many: '{n} people', none: 'not in the suites',
      rows: { bigin: 'Zoho Bigin Express', zoho: 'Zoho CRM Standard', hubspot: 'HubSpot Starter', pro: 'HubSpot Service Hub Professional', sales: 'Salesforce Starter Suite' },
      free: ['For one person, all four have a free edition. Bigin’s stops at 500 records and HubSpot’s at 1,000 contacts, and none of the free editions connects to WhatsApp.', 'For two people, HubSpot, Zoho CRM and Salesforce have a free edition. HubSpot’s stops at 1,000 contacts, and none of the free editions connects to WhatsApp.', 'For three people, Zoho CRM’s free edition is just enough, but it doesn’t connect to WhatsApp.'],
      say: {
        no: 'For {who} over three years, the lowest is Bigin Express at about {B} and the highest is Salesforce Starter Suite at about {S}. All four figures are subscription only and leave out the work of moving your records in.',
        yes: 'For {who} over three years with WhatsApp inside the system, Bigin Express is about {B} and Zoho CRM Standard about {Z}, with message charges on top of both. HubSpot is worked out with everyone on Professional, about {H}, including the one-off set-up service and 1,000 messages a month. Ask HubSpot whether every person has to move up. Salesforce’s suites don’t include WhatsApp.',
      },
    },
  },
};
export const calc = (t) => calcHtml(sums, t);
export const words = { 'zh-Hant': { cover: C['zh-Hant'], calc: W['zh-Hant'] }, en: { cover: C.en, calc: W.en },
  'zh-Hans': { cover: { who: { 1: '林太' }, rows: { 0: { 0: '9/12' }, 1: { 0: '9/14' } }, ask: '哪个正确?', says: '一张客户资料卡样本。客户是林太，9 月 12 日阿明报价 3,800 元，9 月 14 日阿芳报价 3,500 元。两个价钱用红笔圈着，写着：哪个正确' } } };
export const js = ['calc-03'];
