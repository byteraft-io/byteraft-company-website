// All services: the situation a company is in, the service for it, and how that service is priced.
import { MENU, href } from '../config.mjs';
import { br, strip as plain } from '../lib/html.mjs';
import { flat } from '../layout.mjs';
import { cta, more, sh, table, enquiry } from '../parts.mjs';
import { top, crumbs } from '../service.mjs';
import { groups } from './home.mjs';

export const route = 'services';
export const css = ['services'];

export const copy = {
  'zh-Hant': {
    title: 'IT 服務一覽｜網頁設計、系統及 App 開發、AI 方案｜Byteraft 香港',
    description: '網站、訂單及庫存系統、手機 App、AI 方案、AI 培訓、程式碼審查和 IT 支援，每項都列出起步價或計價方式。由公司目前的情況，找到合適的一項服務。',
    name: '所有服務', line: '由目前的情況，|找到合適的一項', heads: ['服務', '常見的情況', '價錢'],
    lede: '可以只做一項，也可以由網站、系統到日後的保養，全部交給同一個團隊。',
    say: {
      web: '網站很久沒更新，手機看不清', systems: '預約和存貨，分開記在三本簿', orders: 'WhatsApp 落單，月底對不上數', crm: '同事離職，客戶要從頭認識', apps: '熟客想用手機預約和儲分',
      ai: '同一條問題，每天答十幾次', training: '同事想用 AI，不知怎樣開始',
      aicode: '用 AI 寫好了，未敢公開', hosting: '系統寫好了，不知放在哪裏', speed: '找一張單，要等五六秒', support: '網站出事，不知找誰',
    },
    new: '說明想解決的問題就可以，不用準備規格書。', use: '先試行一項工作，看過結果才決定是否繼續。', care: '其他公司做到一半、用 AI 寫好了，或者愈用愈慢，都可以交給我們。',
    how: { systems: '按流程報價', crm: '按流程報價', apps: '按功能報價', ai: '先試行再報價', training: '按人數及時數', hosting: '看過系統再報價', speed: '先量度再報價', support: '按月報價' },
    note: '沒有起步價的服務，我們先了解情況，再提供列明每一項的書面報價。', noteTo: '看三個起步價包括甚麼',
    noHeads: ['你想做的', '可以先用', '甚麼時候足夠'],
    no: { h: '有時候，|不用找我們', p: '訂造的東西要付開發費，之後也要保養。以下幾種情況，現有的方法已經足夠。', rows: [
      ['訂單管理系統', '照用 Excel', '每月只有幾十張單，落單和執貨都是同一兩個人。'],
      ['訂造網店', '先試現成平台', '賣標準貨品，沒有特別的定價或送貨規矩。'],
      ['手機 App', '做好手機版網站', '客人一年只來一兩次，未必願意安裝。'],
      ['AI 助手', '先查現有計劃', '公司的 Google Workspace 計劃，可能已經包括 Gemini。']] },
    more: [
      { h: '接了項目的 IT 公司', p: '如果你是主承辦商，只欠軟件或 AI 那一部分，我們可以按分判協議交付。', to: 'partners', a: '承辦商合作的分工' },
      { h: '找人之前，先看做過甚麼', p: '我們為英國 IT9 開發了一套巴士自動報站系統，由車上設備到雲端後台。', to: 'alpha', a: '看 Alpha AIR 案例' }],
    form: { hint: '例如：我們有一間門市和一個貨倉，訂單和庫存分開記錄，想知道應該先做哪一項。' },
  },
  en: {
    title: 'All services | Websites, systems, apps, AI and IT support | Byteraft Hong Kong',
    description: 'Websites, order and stock systems, mobile apps, AI, staff training, code review and IT support in Hong Kong. Each service shows a starting price or how it is priced.',
    name: 'Services', line: 'Start from what is|going wrong today', heads: ['Service', 'Sounds familiar?', 'Price'],
    lede: 'Take one service on its own, or have one team build it and look after it.',
    say: {
      web: 'Old site, unreadable on a phone', systems: 'Bookings and stock in three notebooks', orders: 'WhatsApp orders, totals never match', crm: 'Colleague left, history went too', apps: 'Regulars ask to book by phone',
      ai: 'Same question, fifteen times a day', training: 'Staff want AI. Where to start?',
      aicode: 'Built with AI, afraid to launch', hosting: 'System is ready, nowhere to run it', speed: 'Six seconds to find one order', support: 'Website is down. Who do we call?',
    },
    new: 'Tell us what problem you want to solve. No specification needed.', use: 'Try it on one task first, see the result, then decide whether to go on.', care: 'Half finished by someone else, built with AI, or slower every month: hand it to us.',
    how: { systems: 'by workflow', crm: 'by workflow', apps: 'by features', ai: 'trial first', training: 'people and hours', hosting: 'by scope', speed: 'measured first', support: 'monthly' },
    note: 'Where there is no starting price, we learn about your situation first and then send a written quotation that lists every item.', noteTo: 'What those prices include',
    noHeads: ['You are thinking of', 'Try this first', 'When that is enough'],
    no: { h: 'Sometimes you|do not need us', p: 'Anything custom costs money to build and to look after. In these cases what you have is enough.', rows: [
      ['Order system', 'Keep using Excel', 'A few dozen orders a month, handled by the same one or two people.'],
      ['Online shop', 'Try a ready-made one', 'You sell standard goods with no special prices or delivery rules.'],
      ['Mobile app', 'Fix the mobile site', 'Customers come once or twice a year and will not install an app.'],
      ['AI assistant', 'Check your plan first', 'Your Google Workspace plan may already include Gemini.']] },
    more: [
      { h: 'IT companies with a project in hand', p: 'If you are the main contractor and only the software or AI part is missing, we can deliver it under a subcontract.', to: 'partners', a: 'How the work is divided' },
      { h: 'See what we have built', p: 'For IT9 in the UK we built a system that announces bus stops by itself, from the equipment on board to the back office.', to: 'alpha', a: 'Read the Alpha AIR case' }],
    form: { hint: 'For example: we have one shop and one warehouse, orders and stock are kept apart, and we want to know what to do first.' },
  },
};

export function render(t, x) {
  const { k, c, F } = x;
  const body = `${top(x, { name: t.name, line: t.line, lede: t.lede, acts: cta(c.ui.cta, '#enquiry') + cta(c.nav.pricing, href(k, 'pricing'), 'g'), pic: 'services', alt: '', note: '' })}
<section class="w svcs"><p class="gh" aria-hidden="true">${t.heads.map((h) => `<span>${h}</span>`).join('')}</p>${groups(t, x, 'h2')}<p class="pn"><span>${t.note}</span>${more(t.noteTo, href(k, 'pricing'))}</p></section>
<div class="wt"><section class="sc"><div class="w">${sh(t.no.h, t.no.p)}${table(t.noHeads, t.no.rows.map(([a, b, p]) => [a, `<b class="alt">${b}</b>`, p]), { cls: 'no' })}</div></section></div>
<section class="sc"><div class="w duo big">${t.more.map((m) => `<div><h2>${br(m.h)}</h2><p>${m.p}</p>${more(m.a, href(k, m.to))}</div>`).join('')}</div></section>
${enquiry(k, { T: F.form, names: c.svc, text: t.form })}`;
  return { title: t.title, description: t.description, form: true, body, crumbs: crumbs(x, [], t.name), ld: [{ '@type': 'ItemList', name: plain(t.name), itemListElement: MENU.flatMap(flat).filter((o) => !o.to).map((o, i) => ({ '@type': 'ListItem', position: i + 1, name: c.svc[o.id][0], url: `https://www.byteraft.io${href(k, o.id)}` })) }] };
}
export const ready = ['zh-Hant', 'en', 'zh-Hans'];
