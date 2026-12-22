// All services. On paper, in handwriting: how things stand today. In solid black beside it: the service that takes it over.
import { MENU, PRICES, money, href } from '../config.mjs';
import { br, strip as plain } from '../lib/html.mjs';
import { pen } from '../lib/pen.mjs';
import { enquiry } from '../parts.mjs';
import { top, strip, crumbs } from '../service.mjs';

export const route = 'services';
export const css = ['service', 'services'];

export const copy = {
  'zh-Hant': {
    title: 'IT 服務一覽｜網頁設計、系統及 App 開發、AI 方案｜Byteraft 香港',
    description: '網站、訂單及庫存系統、手機 App、AI 方案、AI 培訓、程式碼審查和 IT 支援，每項都列出起步價或計價方式。由公司目前的情況，找到合適的一項服務。',
    name: '所有服務', line: '由目前的情況，|找到合適的一項',
    lede: '可以只做一項，也可以由網站、系統到日後的保養，|全部交給同一個團隊。',
    say: {
      web: '網站很久沒更新，手機看不清', systems: '預約和存貨，記在三本簿', orders: 'WhatsApp 落單，月底對不上數', apps: '熟客想用手機預約和儲分',
      ai: '同一條問題，每天答十幾次', training: '同事想用 AI，不知怎樣開始',
      aicode: '用 AI 寫好了，未敢公開', hosting: '系統寫好了，不知放在哪裏', speed: '找一張單，要等五六秒', support: '網站出事，不知找誰',
    },
    how: { systems: '按流程報價', apps: '按畫面和功能報價', ai: '先為試行報價', training: '按人數和時數報價', hosting: '按範圍報價', speed: '先為量度報價', support: '按系統數量每月報價' },
    note: '沒有起步價的服務，我們先了解情況，再提供列明每一項的書面報價。', noteTo: '看三個起步價包括甚麼',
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
    name: 'Services', line: 'Start from what is|going wrong today',
    lede: 'Take one service on its own, or have one team build it and look after it.',
    say: {
      web: 'Old site, unreadable on a phone', systems: 'Bookings and stock in three notebooks', orders: 'WhatsApp orders, totals never match', apps: 'Regulars ask to book by phone',
      ai: 'Same question, fifteen times a day', training: 'Staff want AI. Where to start?',
      aicode: 'Built with AI, afraid to launch', hosting: 'System is ready, nowhere to run it', speed: 'Six seconds to find one order', support: 'Website is down. Who do we call?',
    },
    how: { systems: 'quoted by workflow', apps: 'quoted by features', ai: 'quoted for a trial first', training: 'quoted by people and hours', hosting: 'quoted by scope', speed: 'measuring quoted first', support: 'monthly, by number of systems' },
    note: 'Where there is no starting price, we learn about your situation first and then send a written quotation that lists every item.', noteTo: 'What the three starting prices include',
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
  // the pen font has few Simplified characters, so these lines are worded with the ones it can write
  'zh-Hans': {
    say: {
      web: '网站很久没更新，手机看不清', systems: '三本簿，存量各有不同', orders: 'WhatsApp 接生意，月底算不清', apps: '熟客想在手机上用',
      ai: '同一句，每天回答十几次', training: '同事想用 AI，不知从何入手',
      aicode: '用 AI 写好了，不敢公布', hosting: '写好了，不知放在哪里', speed: '找一次，要等五六秒', support: '网站坏了，不知找哪位',
    },
    no: { rows: { 0: { 1: '照用 Excel' }, 1: { 1: '先用大平台' }, 2: { 1: '做好手机版网站' }, 3: { 1: '先看公司已有的' } } },
  },
};

export function render(t, x) {
  const { k, c, F } = x; const f = F.form; const en = k === 'en';
  const price = (id, key) => (key ? (en ? `<small>${c.ui.from}</small> HK$${money(PRICES[key])}` : `HK$${money(PRICES[key])} <small>${c.ui.from}</small>`) : `<small>${t.how[id]}</small>`);
  const row = (o, kid) => `<li${kid ? ' class="kid"' : ''}><p class="say"><span class="sr">${t.say[o.id]}</span><span aria-hidden="true">${pen(t.say[o.id])}</span></p><a class="sys" href="${href(k, o.to || o.id)}"><b>${c.svc[o.id][0]}</b><span>${c.svc[o.id][1]}</span><em${o.price ? ' class="hk"' : ''}>${price(o.id, o.price)}</em></a></li>`;
  const body = `${top(x, { trail: [], name: t.name, line: t.line, size: en ? [170, 84] : [190, 90], sample: '', cls: 'svtop', two: true })}
${strip(br(t.lede), c.ui.cta)}
${MENU.map((g, i) => `<section class="svc ${['', 'y', 'p'][i]}"><h2>${br(c.menu[g.id])}</h2><ul>${g.items.map((o) => row(o) + (o.kids || []).map((y) => row(y, 1)).join('')).join('')}</ul></section>`).join('\n')}
<p class="svn">${t.note} <a class="tx" href="${href(k, 'pricing')}">${t.noteTo}</a></p>
<section class="nono"><div><h2>${br(t.no.h)}</h2><p>${t.no.p}</p></div><ul>${t.no.rows.map(([a, b, p]) => `<li><h3><del>${a}</del></h3><p class="alt"><span class="sr">${b}</span><span aria-hidden="true">${pen(b)}</span></p><p>${p}</p></li>`).join('')}</ul></section>
<section class="duo">${t.more.map((m) => `<div><h2>${br(m.h)}</h2><p>${m.p}</p><a class="tx" href="${href(k, m.to)}">${m.a}</a></div>`).join('')}</section>
${enquiry(k, { T: f, title: f.slip[0], titleEn: f.slip[1], names: c.svc, text: t.form })}`;
  return { title: t.title, description: t.description, paper: 'white', form: true, body, crumbs: crumbs(x, [], t.name), ld: [{ '@type': 'ItemList', name: plain(t.name), itemListElement: MENU.flatMap((g) => g.items.flatMap((o) => [o, ...(o.kids || [])])).filter((o) => !o.to).map((o, i) => ({ '@type': 'ListItem', position: i + 1, name: c.svc[o.id][0], url: `https://www.byteraft.io${href(k, o.id)}` })) }] };
}
export const ready = ['zh-Hant', 'en', 'zh-Hans'];
