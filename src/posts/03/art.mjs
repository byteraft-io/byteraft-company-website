// The words of the calculator; its sums are in calc.mjs.
import { calcHtml } from '../../calc/build.mjs';
import * as sums from './calc.mjs';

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
export const words = { 'zh-Hant': { calc: W['zh-Hant'] }, en: { calc: W.en } };
export const js = ['calc-03'];
