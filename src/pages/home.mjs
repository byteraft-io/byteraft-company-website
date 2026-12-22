// Home. The form: a pink delivery note, on which one handwritten line becomes a row in a system.
import { MENU, PRICES, money, href } from '../config.mjs';
import { br, nobr, kp } from '../lib/html.mjs';
import { pen, tick } from '../lib/pen.mjs';
import { cta, serial, chop, ask, faqLd, enquiry } from '../parts.mjs';
import { wall, words, PAPER } from '../art/wall.mjs';

export const route = 'home';
export const css = ['home'];
export const copy = {
  'zh-Hant': {
    title: '香港網頁設計、App 及系統開發公司｜中小企 AI 方案及 IT 支援｜Byteraft',
    description: 'Byteraft 為香港中小企及社企提供網頁設計、訂單及庫存系統、App 開發、AI 方案和 IT 支援。公司網站 HK$18,000 起，訂單管理系統 HK$68,000 起，首次諮詢免費，書面報價。',
    h1: ['公司沒有 IT 部？', '由我們做你的 <span class="nb">IT 團隊。</span>'],
    lede: '我們為香港公司做網站、訂單及庫存系統、手機 App 和 AI 方案，上線之後繼續負責寄存、備份和更新。',
    note: {
      title: '送貨單', titleEn: 'DELIVERY NOTE', no: '004127', side: ['第二聯', '會計存'],
      cols: [['貨品', 'DESCRIPTION'], ['數量', 'QTY'], ['單價', 'PRICE'], ['金額', 'AMOUNT']],
      rows: [['即食麵', '10箱', '82', '820—'], ['檸檬茶', '6箱', '78', '468—'], ['白米', '5包', '120', '600—']],
      sys: [['檸檬茶 6 箱', '250ml 紙包　訂單 #1043'], ['HK$468', '庫存 24 → 18']],
      aria: '樣本送貨單，三行手寫的貨品、數量和金額：即食麵 10 箱、檸檬茶 6 箱、白米 5 包。',
      link: '同一行檸檬茶，在訂單系統裏清楚列出數量、金額和庫存。看訂單管理系統',
    },
    now: {
      h: '你目前的情況是？', how: ['請在適當的方格內加上「', '剔', '」號'], items: [
        { to: '#services', h: '想做新的', p: '網站、訂單或預約系統、手機 App，或者在公司用 AI。說明想解決的問題就可以，不用準備規格書。', links: ['web', 'systems', 'apps', 'ai'] },
        { to: '#care', h: '想找人接手或修正', p: '其他公司做到一半、用 AI 寫好了但未敢公開、愈用愈慢，或者一直沒有人打理。我們會先檢查，再說明哪些可以保留。', links: ['aicode', 'speed', 'support'] },
      ],
    },
    prices: {
      h: '起步價', p: '其餘服務在免費諮詢後，按範圍書面報價。', eg: '例子', more: '三項價錢各包括甚麼', compare: '現成軟件夠用嗎？Odoo、Zoho 和訂造系統的三年開支', items: [
        { id: 'web', key: 'web', h: '公司網站', p: '一間服務公司的五頁中英文網站，連手機版和查詢表格' },
        { id: 'orders', key: 'system', h: '訂單管理系統', p: '有一個倉庫的批發公司，由 Excel 轉用系統：落單、庫存、送貨單' },
        { id: 'aicode', key: 'review', h: 'AI 程式碼審查', p: '用 AI 寫好的預約系統，有登入功能和一個資料庫' },
      ],
    },
    alpha: {
      h: '英國巴士的報站系統，|為 IT9 開發', p: 'Alpha AIR 由我們為英國公司 IT9 開發，車上設備的軟件、司機操作屏和公司後台都出自同一個團隊。你的網站、訂單和庫存，也可以這樣接成一套系統。',
      cta: '看 Alpha AIR', alt: '旅遊巴車廂內的顯示屏，列出下一站 Coventry 和之後的兩個車站',
    },
    svc: {
      h: '我們提供|的服務', p: '可以只做其中一項，也可以由網站、系統到日後的保養，全部交給同一個團隊。', sample: '圖中單據均為樣本',
      more: { web: '連手機版、查詢表格', apps: '連同後台和上架', ai: '先小規模試行', training: '中小企、社企及非牟利機構', support: '可接手其他公司的系統' },
    },
    own: {
      title: '交接清單', titleEn: 'HANDOVER LIST', h: '完成之後，|一切歸你所有', p: '以下四項都會交給你。日後想轉用其他公司，隨時可以。',
      items: [['程式碼', '全部原始碼，付清款項後歸你所有。'], ['資料', '客戶和業務資料屬於你，可以隨時匯出。'], ['帳戶', '域名、App Store、Google Play 和雲端帳戶，都以你公司名義開設。'], ['文件', '使用說明和系統文件，方便日後維護。']],
      sign: '客戶簽收', date: '日期', day: '23/12', sample: '樣本',
    },
    faqH: '開始之前，|客戶通常會問', faqMore: '全部常見問題',
    faq: [
      ['我們完全不懂技術，可以合作嗎？', '可以。你只需要說明工作怎樣進行、哪裏最花時間，技術部分由我們用日常用語解釋。'],
      ['報價之後會加價嗎？', '報價範圍內的工作會按報價收費。如果想增加功能或更改範圍，我們會先提交書面報價，你確認後才會進行。'],
      ['上線之後有問題怎麼辦？', '我們提供保養及支援服務，包括寄存、備份、安全更新和問題處理，具體範圍會寫在保養協議內。'],
      ['你們在哪裏？可以見面嗎？', '我們在香港，日常以視像會議和電郵溝通，需要時可以安排面談。'],
    ],
  },
};

const note = (t, k) => {
  const n = t.note; const cell = (s) => `<span>${pen(s)}</span>`; const [a, b, c] = n.rows;
  return `<div class="tbl"><div class="paper" role="img" aria-label="${n.aria}">
<div class="th">${n.cols.map(([x, y]) => `<span class="lab">${x}<em>${y}</em></span>`).join('')}</div>
<div class="tr">${a.map(cell).join('')}<i class="v d">${n.side[0]}</i></div>
<div class="tr on">${b.map(cell).join('')}</div>
<div class="tr">${c.map(cell).join('')}<i class="v d">${n.side[1]}</i></div></div>
<a class="rec sys" href="${href(k, 'orders')}">${n.sys.map(([x, y]) => `<span><b>${x}</b><small>${y}</small></span>`).join('')}<span class="sr">${n.link}</span></a></div>`;
};

const tile = (t, c, k, it) => {
  const art = wall[it.id](words[k][it.id]); const [name, line] = c.svc[it.id];
  const kids = (it.kids || []).map((x) => `<a href="${href(k, x.to || x.id)}">${c.svc[x.id][0]}${x.price ? `<span>HK$${money(PRICES[x.price])} ${c.ui.from}</span>` : '<span aria-hidden="true">→</span>'}</a>`).join('');
  return `<li class="tile ${PAPER[it.id]} is-${it.id}">${art}<div class="bar sys"><a class="main" href="${href(k, it.id)}"><b>${name}</b><span aria-hidden="true">→</span></a><small>${it.price ? `HK$${money(PRICES[it.price])} ${c.ui.from}` : line}</small><div class="kids">${kids || `<span>${kp(t.svc.more[it.id])}</span>`}</div></div></li>`;
};

export function render(t, { k, c, F }) {
  const group = (i) => `<h3 class="spine" id="${MENU[i].id}"><span>${br(c.menu[MENU[i].id]).replace(/ ?(AI) ?/, '<span class="tcy">$1</span>')}</span></h3>`;
  const tiles = (i) => MENU[i].items.map((it) => tile(t, c, k, it)).join('');
  const f = F.form;
  const body = `<section class="note">
<div class="head"><div class="doc" aria-hidden="true"><p class="ttl">${t.note.title}<em>${t.note.titleEn}</em><span class="ph">${c.ui.sample}</span></p>${serial(t.note.no)}</div>
<h1><span>${t.h1[0]}</span> <span>${t.h1[1]}</span></h1></div>
<div class="strip">${chop(c.ui.sample)}<p>${kp(t.lede)}</p>${cta(c.ui.cta, '#enquiry', 'first')}</div>
${note(t, k)}
</section>

<section class="now sec"><div class="q"><h2>${nobr(t.now.h)}</h2><p>${t.now.how[0]}<svg class="tk" viewBox="0 0 48 48" role="img" aria-label="${t.now.how[1]}"><path d="M7 25C11 28 15 33 18 40C23 26 31 14 44 5"/></svg>${t.now.how[2]}</p></div>
${t.now.items.map((x, i) => `<div class="way"><h3><a href="${x.to}"><span class="box">${tick()}</span><span>${br(x.h)}</span></a></h3><p>${kp(x.p)}</p><ul>${x.links.map((id) => `<li><a class="tx d" href="${href(k, id)}">${c.svc[id][0]}</a></li>`).join('')}</ul></div>`).join('')}
</section>

<section class="prices sec"><h2>${br(t.prices.h)}</h2><ul>
${t.prices.items.map((x) => `<li><a href="${href(k, x.id)}"><h3>${x.h}</h3><p><small>${t.prices.eg}</small>${x.p}</p><span class="amt"><small>HK$</small>${money(PRICES[x.key])}<small>${c.ui.from}</small></span><span class="go sys" aria-hidden="true">→</span></a></li>`).join('\n')}
</ul><p class="rest"><span>${t.prices.p}<a class="tx" href="${href(k, 'pricing')}">${t.prices.more}</a></span><a class="tx" href="${href(k, 'blog')}odoo-zoho-custom-cost/">${t.prices.compare}</a></p></section>

<section class="alpha sec"><picture><source media="(max-width:860px)" srcset="/assets/work/coach-780.webp"><img src="/assets/work/coach-1600.webp" width="1600" height="760" alt="${t.alpha.alt}" loading="lazy"></picture>
<div class="cap"><h2>${br(t.alpha.h)}</h2><p>${t.alpha.p}</p>${cta(t.alpha.cta, href(k, 'alpha'))}</div></section>

<section class="wall" id="services">
<div class="wr a"><div class="cover"><h2>${br(t.svc.h)}</h2><p>${kp(t.svc.p)}</p><p class="smp">${t.svc.sample}</p>${cta(c.nav.all, href(k, 'services'))}</div>${group(0)}<ul>${tiles(0)}</ul></div>
<div class="wr b">${group(1)}<ul>${tiles(1)}</ul>${group(2)}<ul class="g2">${tiles(2)}</ul></div>
</section>

<section class="own"><div class="ohead"><p class="ttl">${t.own.title}<em>${t.own.titleEn}</em></p><h2>${br(t.own.h)}</h2><p>${kp(t.own.p)}</p></div>
<ol>${t.own.items.map(([h, p]) => `<li class="on"><span class="box">${tick()}</span><h3>${h}</h3><p>${kp(p)}</p></li>`).join('')}</ol>
<div class="osign" aria-hidden="true"><span class="lab">${t.own.sign}</span><span class="sg"><svg viewBox="0 0 300 80" preserveAspectRatio="xMinYMid meet"><path d="M12 56C30 10 52 4 46 34C40 66 26 74 34 50C44 24 70 14 74 30C76 44 58 58 66 60C78 62 86 30 98 32C108 34 92 58 104 60C116 60 124 34 134 36C142 38 130 56 140 58C158 60 170 22 184 8M150 34C176 28 200 26 222 22M168 62C196 56 236 58 284 44"/></svg></span><span class="lab">${t.own.date}</span><span class="day">${pen(t.own.day)}</span><span class="lab smp">${t.own.sample}</span></div></section>

${ask(t.faqH, t.faq, t.faqMore, href(k, 'faq'))}

${enquiry(k, { T: f, title: f.slip[0], titleEn: f.slip[1], names: c.svc })}`;
  return { title: t.title, description: t.description, paper: 'pink', form: true, body, ld: [faqLd(t.faq)] };
}
export const ready = ['zh-Hant'];
