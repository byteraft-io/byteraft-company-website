// A sheet for comparing three quotations over three years. Two columns can be added up; the third still has questions in it.
import { D, pen, thin, thick, ring, sheet, END } from '../../art/kit.mjs';
import { calcHtml } from '../../calc/build.mjs';
import * as sums from './calc.mjs';

const C = {
  'zh-Hant': { title: '三年總開支', sample: '樣本', cols: ['', 'Odoo', 'Zoho', '訂造'], rows: ['首次', '月費', '合計'], from: '起', open: '寄存？', ask: '未知', says: '三年總開支比較表樣本：Odoo 首次 28,000，月費 44,000，合計 72,000。Zoho 首次 8,000，月費 42,000，合計 50,000。訂造 68,000 起，寄存未知，合計未知。' },
  en: { title: 'Three-year cost', sample: 'Sample', cols: ['', 'Odoo', 'Zoho', 'Custom'], rows: ['Set-up', 'Monthly', 'Total'], from: '+', open: 'hosting?', ask: 'ask', says: 'A sample sheet comparing three years of cost. Odoo: set-up 28,000, monthly fees 44,000, total 72,000. Zoho: 8,000, 42,000, total 50,000. Custom: from 68,000, hosting unknown, total unknown.' },
};
// thousands of Hong Kong dollars for ten users; the same figures as in the article's second table
const SUM = [['28,000', '8,000'], ['44,000', '42,000'], ['72,000', '50,000']];
export const cover = (t, k) => { const X = [44, 262, 566, 870], Y = [336, 456, 580], en = k === 'en';
  return sheet('yellow', D(44, 102, 74, t.title, { 'letter-spacing': en ? 0 : 12 }) + D(1156, 98, 44, t.sample, END) + thick('M0 134H1200') + thin('M0 232H1200M0 364H1200') + thick('M0 484H1200') + thin('M236 134V630M540 134V630M844 134V630')
    + t.cols.map((s, i) => (i ? D(X[i], 203, 56, s) : '')).join('') + t.rows.map((s, i) => D(X[0], Y[i] - 16, en ? 42 : 52, s)).join('')
    + SUM.map((r, i) => r.map((s, j) => pen(X[j + 1] - 10, Y[i], 126, s)).join('')).join('')
    + D(X[3], Y[0] - 12, 66, `68,000<tspan font-size="42" dx="8">${t.from}</tspan>`) + pen(X[3] - 4, Y[1], en ? 88 : 108, t.open) + pen(X[3] + 44, Y[2], en ? 112 : 106, t.ask, { cls: 'r' }) + ring(X[3] - 4, 494, en ? 262 : 296, 126, 9), t.says); };

const W = {
  'zh-Hant': {
    name: '三年總數計算器', h: '按人數計三年總數', cols: ['路線', '三年合計'],
    fields: {
      n: { label: '用戶人數', small: '可登入系統的同事，連外聘會計', less: '減少一人', more: '增加一人' },
      orders: { label: '每月訂單數量', small: '每月超過 5,000 張單，要向 Zoho 查詢。', options: { s: '50 張以下', m: '51 至 3,000 張', l: '3,001 至 5,000 張' } },
      change: { label: '單據要照公司自己的格式，或者要與其他軟件接駁嗎？', small: '換公司標誌和頁尾不算。', options: { no: '不用', yes: '要' } },
    },
    note: '美元價以 US$1 兌 HK$7.8 折算再取至千位，年繳，2026 年 12 月 23 日查閱；Odoo 是官網向新加坡顯示的價錢，首年有折扣，第二年起假設照原價。Zoho 以可為熟客另訂價錢的 Professional 計劃計算；每月 500 張單以內又不用另訂價錢，可用較便宜的 Standard 計劃。度身訂造 HK$68,000 是我們的起步價，只包一個貨倉的訂單、存貨和送貨單。',
    out: {
      about: '約', own: 'HK$68,000 起', less: ['Zoho 較低', 'Odoo 較低', '兩者相若'],
      rows: { odoo: 'Odoo 標準計劃，連 {h} 小時設定', odoo2: 'Odoo Custom 計劃，連 {h} 小時設定', zoho: 'Zoho Inventory 加 Books，連 20 小時設定', zoho2: 'Zoho Inventory Premium 加 Books，連 20 小時設定', own: '度身訂造訂單系統' },
      say: {
        few: '每月不足 50 張單，如果落單和執貨都是同一兩個人，Excel 或 Zoho Inventory 免費計劃（每月 50 張單、一個用戶）仍然應付得來，以下數字只供日後參考。',
        no: '{n} 個用戶三年：Odoo 標準計劃連 {h} 小時設定約 {O}，Zoho 約 {Z}，{less}。Odoo 未包會計的設定、改畫面和改單據格式，Zoho 未包 Books 的設定。',
        many: 'Zoho 的數字已計 3,000 張以外的附加費，Books 的發票上限要先問 Zoho。',
        end: '流程沒有特別規矩的話，買現成的就可以；度身訂造 HK$68,000 是一個貨倉的起步價，不是貴公司的報價，未包寄存、每月保養和會計。',
        yes: '單據要照公司自己的格式或接駁其他軟件：Zoho 要用 Premium 計劃，{n} 個用戶三年約 {Z}，應先問它做不做得到；Odoo 要用 Custom 計劃連 100 小時設定，約 {O}。',
        manyYes: 'Premium 計劃每月包 7,500 張單，這個單量不用加錢。',
        endYes: '度身訂造 HK$68,000 是一個貨倉的起步價，不是貴公司的報價，未包接駁其他軟件、寄存和每月保養，要取報價才可以比較。',
      },
    },
  },
};
export const calc = (t) => calcHtml(sums, t);
export const words = Object.fromEntries(['zh-Hant', 'en'].filter((k) => W[k] || C[k]).map((k) => [k, { cover: C[k], calc: W[k] }]));
words['zh-Hans'] = { cover: { open: '托管？' } };
export const js = ['calc-02'];
