// The words of the calculator; its sums are in calc.mjs.
import { calcHtml } from '../../calc/build.mjs';
import * as sums from './calc.mjs';

const W = {
  'zh-Hant': {
    name: '三年月費計算器', h: '按人數計三年月費', cols: ['計劃', '三年合計'],
    fields: {
      n: { label: '要輸入或修改資料的同事人數', less: '減少一人', more: '增加一人' },
      look: { label: '只查看資料的同事人數', small: '例如兼職導師或會計。沒有的話，留在 0。', less: '減少一位只查看的同事', more: '增加一位只查看的同事' },
      wa: { label: '要在系統內收發 WhatsApp 嗎？', small: '只接駁公司的 WhatsApp Business 號碼，同事私人手機的對話不計。', options: { no: '不用', yes: '要' } },
    },
    note: '美元年繳價以 US$1 兌 HK$7.8 折算，2026 年 12 月 23 日查閱。未計稅項、WhatsApp 訊息費、搬資料的人手和日後加價；HubSpot 新客戶優惠和 Zoho CRM 的 team user 席位不計在內。度身訂造的 CRM 沒有公開價，要在免費諮詢後報價，所以不在表內。',
    out: {
      about: '約', one: '1 人', many: '{n} 人', look1: '加 1 位只查看的同事', look: '加 {look} 位只查看的同事', none: '套裝不包',
      view: '只查看的同事，HubSpot 不收費，其餘三套按每個登入的人計算。',
      rows: { bigin: 'Zoho Bigin Express', zoho: 'Zoho CRM Standard', hubspot: 'HubSpot Starter', pro: 'HubSpot Service Hub Professional', sales: 'Salesforce Starter Suite' },
      free: ['一個人使用，四套都有免費版：Bigin 限 500 筆紀錄，HubSpot 限 1,000 位聯絡人，免費版都不能接駁 WhatsApp。', '兩個人使用，HubSpot、Zoho CRM 和 Salesforce 都有免費版：HubSpot 限 1,000 位聯絡人，免費版都不能接駁 WhatsApp。', '三個人使用，Zoho CRM 的免費版剛好夠用，但不能接駁 WhatsApp。'],
      say: {
        no: '{who}用三年，最低是 {low} 約 {l}，最高是 {high} 約 {h}。四個數字都只是月費，未計搬資料的人手。',
        yes: '{who}用三年而又要在系統內收發 WhatsApp，Bigin Express 約 {B}，Zoho CRM Standard 約 {Z}，兩者的訊息費另計。HubSpot 以每位輸入資料的同事都用 US$90 的 Service 席位計算，約 {H}，已包一次過的設定服務和每月 1,000 則訊息；部分同事改用 US$45 的 Core 席位會較便宜，但 Core 席位可不可以回覆 WhatsApp，要先問 HubSpot。Salesforce 的套裝不包 WhatsApp。',
      },
    },
  },
  en: {
    name: 'Three-year subscription calculator', h: 'Three-year subscription|for your headcount', cols: ['Plan', 'Three-year total'],
    fields: {
      n: { label: 'People who enter or change records', less: 'One person fewer', more: 'One person more' },
      look: { label: 'People who only look things up', small: 'Part-time tutors or a bookkeeper, for example. Leave it at 0 if there are none.', less: 'One viewer fewer', more: 'One viewer more' },
      wa: { label: 'Do you need to send and receive WhatsApp inside the system?', small: 'Only the company’s WhatsApp Business number can be connected. Conversations on staff’s private phones don’t count.', options: { no: 'No', yes: 'Yes' } },
    },
    note: 'List prices in US dollars paid yearly, converted at US$1 = HK$7.8, read 23 December 2026. Before tax, WhatsApp message charges, the work of moving your records in and any later price rise. HubSpot’s offer for new customers and Zoho CRM’s team user licences are not counted. A custom-built CRM has no published price and is quoted after a free consultation, so it is not in the table.',
    out: {
      about: 'about', one: '1 person', many: '{n} people', look1: ' plus one who only looks things up', look: ' plus {look} who only look things up', none: 'not in the suites',
      view: 'HubSpot charges nothing for people who only look; the other three count everyone who logs in.',
      rows: { bigin: 'Zoho Bigin Express', zoho: 'Zoho CRM Standard', hubspot: 'HubSpot Starter', pro: 'HubSpot Service Hub Professional', sales: 'Salesforce Starter Suite' },
      free: ['For one person, all four have a free edition. Bigin’s stops at 500 records and HubSpot’s at 1,000 contacts, and none of the free editions connects to WhatsApp.', 'For two people, HubSpot, Zoho CRM and Salesforce have a free edition. HubSpot’s stops at 1,000 contacts, and none of the free editions connects to WhatsApp.', 'For three people, Zoho CRM’s free edition is just enough, but it doesn’t connect to WhatsApp.'],
      say: {
        no: 'For {who} over three years, the lowest is {low} at about {l} and the highest is {high} at about {h}. All four figures are subscription only and leave out the work of moving your records in.',
        yes: 'For {who} over three years with WhatsApp inside the system, Bigin Express is about {B} and Zoho CRM Standard about {Z}, with message charges on top of both. HubSpot is worked out with a US$90 Service seat for everyone who enters records, about {H}, including the one-off set-up service and 1,000 messages a month. Core seats at US$45 for some of them would bring it down, but ask HubSpot first whether a Core seat can answer WhatsApp. Salesforce’s suites don’t include WhatsApp.',
      },
    },
  },
};
export const calc = (t) => calcHtml(sums, t);
export const words = { 'zh-Hant': { calc: W['zh-Hant'] }, en: { calc: W.en } };
export const js = ['calc-03'];
