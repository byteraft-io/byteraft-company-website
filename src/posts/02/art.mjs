// The words of the calculator; its sums are in calc.mjs.
import { calcHtml } from '../../calc/build.mjs';
import * as sums from './calc.mjs';

const W = {
  'zh-Hant': {
    name: '三年總數計算器', h: '按人數計三年總數', cols: ['路線', '三年合計'],
    fields: {
      n: { label: '用戶人數', small: '可登入系統的同事，連外聘會計', less: '減少一人', more: '增加一人' },
      goods: { label: '貨怎樣送，發票幾時開？', options: { one: '一個貨倉，貨和發票一同送到', more: '幾個貨倉，或先送貨、後開發票' } },
      change: { label: '單據要照公司自己的格式，或者要與其他軟件接駁嗎？', small: '換公司標誌和頁尾不算。', options: { no: '不用', yes: '要' } },
    },
    note: '美元價以 US$1 兌 HK$7.8 折算再取至千位，年繳，2026 年 12 月 23 日查閱；Odoo 是官網向新加坡顯示的價錢，首年有折扣，第二年起假設照原價。Zoho Books 的 Premium 計劃每年可開 25,000 張發票，Elite 計劃 100,000 張。度身訂造 HK$68,000 是我們的起步價，只包一個貨倉的訂單、存貨和送貨單。',
    out: {
      about: '約', own: 'HK$68,000 起',
      rows: { zoho: 'Zoho Books {P} 計劃，<span class="s">連一年支援</span>', odoo: 'Odoo 標準計劃，<span class="s">連 {h} 小時設定</span>', odoo2: 'Odoo Custom 計劃，<span class="s">連 {h} 小時設定</span>', own: '度身訂造訂單系統' },
      say: {
        no: '{n} 個用戶三年：Zoho Books 的 {P} 計劃約 {Z}，由公司照 Zoho 的指導自己設定；Odoo 標準計劃連顧問 {h} 小時設定約 {O}，未包會計的設定、改畫面和改單據格式。',
        yes: '單據要照公司自己的格式或接駁其他軟件，應先問 Zoho 的自訂功能做不做得到：{P} 計劃月費不變，{n} 個用戶三年約 {Z}。Odoo 要用 Custom 計劃連 100 小時設定，約 {O}。',
        more: 'Elite 計劃的數字以不用另買 Zoho Inventory 計算，付款前要 Zoho 書面確認。',
        end: '流程沒有特別規矩的話，買現成的就可以；度身訂造 HK$68,000 是一個貨倉的起步價，不是貴公司的報價，未包寄存、每月保養和會計。',
        endYes: '度身訂造 HK$68,000 是一個貨倉的起步價，不是貴公司的報價，未包接駁其他軟件、寄存和每月保養，要取報價才可以比較。',
      },
    },
  },
};
W.en = {
  name: 'Three-year cost calculator', h: 'Three-year total|for your headcount', cols: ['Route', 'Three-year total'],
  fields: {
    n: { label: 'Users', small: 'Staff who can log in, plus an outside accountant.', less: 'One user fewer', more: 'One user more' },
    goods: { label: 'How do goods and invoices reach the customer?', options: { one: 'One warehouse, invoice with the goods', more: 'Several warehouses, or invoice after delivery' } },
    change: { label: 'Must documents follow your own format, or must the system link to other software?', small: 'Your logo and footer don’t count.', options: { no: 'No', yes: 'Yes' } },
  },
  note: 'US dollar prices converted at US$1 = HK$7.8 and rounded to the nearest thousand, paid yearly, read 23 December 2026. Odoo’s are the prices its website shows to Singapore, with the first-year discount and, by our assumption, the full price from the second year. Zoho Books allows 25,000 invoices a year on Premium and 100,000 on Elite. HK$68,000 is our starting price for a custom system and covers orders, stock and delivery notes for one warehouse only.',
  out: {
    about: 'about', own: 'from HK$68,000',
    rows: { zoho: 'Zoho Books {P}, with a year of paid support', odoo: 'Odoo Standard plan, with {h} hours of set-up', odoo2: 'Odoo Custom plan, with {h} hours of set-up', own: 'Custom order system' },
    say: {
      no: '{n} users over three years: Zoho Books on the {P} plan comes to about {Z}, and you set it up yourselves with Zoho’s guidance. Odoo’s Standard plan with {h} hours of a consultant’s time comes to about {O}, without setting up the accounts, changing screens or changing document layouts.',
      yes: 'For documents in your own format, or a link to other software, ask Zoho first whether its custom functions can do it: the {P} plan already includes them, so {n} users over three years still cost about {Z}. Odoo needs its Custom plan with 100 hours of set-up: about {O}.',
      more: 'The Elite figure assumes that Zoho Inventory needn’t be bought as well. Get that confirmed by Zoho in writing before you pay.',
      end: 'If your process has no special rules, ready-made software will do. HK$68,000 is our starting price for one warehouse, not a quotation for your company, and it leaves out hosting, monthly care and accounts.',
      endYes: 'HK$68,000 is our starting price for one warehouse, not a quotation for your company. It leaves out links to other software, hosting and monthly care, so only a quotation can be compared.',
    },
  },
};
export const calc = (t) => calcHtml(sums, t);
export const words = { 'zh-Hant': { calc: W['zh-Hant'] }, en: { calc: W.en } };
export const js = ['calc-02'];
