// The one finished job we can name. The form: a driver's route sheet, changed by pen. Beside it, the screen that replaced it.
import { href, abs } from '../config.mjs';
import { br, nobr } from '../lib/html.mjs';
import { pen, tick } from '../lib/pen.mjs';
import { top, strip, crumbs } from '../service.mjs';

export const route = 'alpha';
export const css = ['service', 'alpha'];

const STOPS = ['Rugby', 'Coventry', 'Birmingham International', 'Birmingham New Street']; // as on the screen in the photograph

export const copy = {
  'zh-Hant': {
    title: 'Alpha AIR 巴士自動報站系統｜案例｜Byteraft',
    description: 'Byteraft 為英國 IT9 開發 Alpha AIR 巴士報站及乘客資訊系統：車上設備的軟件、司機操作屏、乘客顯示屏及雲端車隊後台，沒有網絡訊號時仍然自動報站。',
    name: 'Alpha AIR', line: '讓巴士自動|報出下一站',
    sheet: { title: '行車路線表', titleEn: 'ROUTE SHEET', off: '改道', ask: '乘客知道嗎？', says: '手寫行車路線表樣本。Rugby 已到站，下一站是 Coventry，Birmingham International 因改道劃去，終點是 Birmingham New Street。旁邊用紅筆寫着：乘客知道嗎？' },
    photo: '旅遊巴車廂內的 Alpha AIR 顯示屏：下一站 Coventry，之後是 Birmingham International 和 Birmingham New Street',
    out: ['下一站 Coventry', '語音和屏幕同時報出'], small: '沒有網絡，也照常報站', link: '看這套系統的六個部分',
    facts: [['客戶', 'IT9 Ltd（英國）'], ['行業', '巴士及旅遊巴'], ['我們負責', '設計、開發、部署及更新'], ['項目範圍', '車上設備、司機操作屏、乘客顯示屏、雲端後台']],
    story: { h: '法例要求報站，|訊號卻不可靠', p: [
      '英國《2023 年公共服務車輛（無障礙資訊）規例》要求巴士以聲音和文字報出下一站。IT9 需要一套可以安裝在現有車輛上的系統，並希望日後以自家品牌賣給其他巴士公司。',
      '車輛經常駛經沒有網絡訊號的路段，系統不能依賴網絡，所以路線資料全部存放在車上。遇到改道或取消車站，司機可以在操作屏上即時調整。',
      '我們負責整套系統，由車上設備的軟件，到把更新安全地送到每部車的方法。IT9 擁有這套系統，並率先用在自己的服務上。'] },
    built: { h: '一套系統，|六個部分', items: [
      ['自動報站', '設備按 GPS 判斷下一站，同時播放語音和更新屏幕。'],
      ['離線運作', '路線資料全部存放在車上，沒有訊號也照常運作。'],
      ['司機操作屏', '觸控屏列出全部車站，改道時即時調整。'],
      ['路線匯入', '由英國官方的巴士開放資料，自動匯入路線和車站。'],
      ['車隊後台', '巴士公司在網上管理車輛、路線和報站內容，各公司的資料分開。'],
      ['安全更新', '更新檔案經過加密，更新失敗會自動還原到上一個版本。']] },
    pics: [
      { src: 'console', w: 1000, h: 765, b: '駕駛座旁', p: '司機操作屏列出全部車站，按一下便報站。', alt: 'Alpha AIR 司機操作屏，左邊是路線的車站清單，右邊是報站按鈕' },
      { src: 'brand', w: 1080, h: 586, b: '以 IT9 的品牌運作', p: '同一套系統以 AlphaAIR 的名字，用於開往伯明翰 New Street 的鐵路接駁巴士。', alt: '車廂內的顯示屏，印有 IT9 AlphaAIR 標誌，終點站是 Birmingham New Street' }],
    same: { h: '同一套做法，|換成你公司的資料', cols: ['在巴士上', '在你的公司'], rows: [['路線和車站', '貨品和價錢'], ['司機的操作屏', '同事的手機或平板'], ['乘客的顯示屏', '網站或門市的屏幕'], ['車隊後台', '老闆看的報表']] },
    tech: { h: '給技術人員', rows: [['車上設備', 'Raspberry Pi、Linux、Go、Python'], ['操作屏及顯示屏', 'React'], ['雲端後台', 'Go、PostgreSQL'], ['更新', '加密更新套件、A/B 分區、自動回滾']] },
    end: '幾項工作想接成一套系統？|先說說現在怎樣做。', rel: '相關服務',
  },
  en: {
    title: 'Alpha AIR Bus Next-Stop Announcement System | Case Study | Byteraft',
    description: 'Byteraft built Alpha AIR for IT9 in the UK: software for the on-board device, the driver’s screen, the passenger screen and a cloud fleet office. It announces stops with no signal.',
    name: 'Alpha AIR', line: 'Buses that announce|their own next stop',
    sheet: { title: 'Route sheet', titleEn: '', off: 'diverted', ask: 'Do passengers know?', says: 'A sample route sheet filled in by hand. Rugby is ticked, Coventry is next, Birmingham International is crossed out because of a diversion, and the last stop is Birmingham New Street. A note in red asks: do passengers know?' },
    photo: 'The Alpha AIR screen inside a coach: next stop Coventry, then Birmingham International and Birmingham New Street',
    out: ['Next stop: Coventry', 'Spoken and shown together'], small: 'Works with no signal', link: 'See the six parts of the system',
    facts: [['Client', 'IT9 Ltd (UK)'], ['Industry', 'Bus and coach'], ['Our part', 'Design, build, rollout and updates'], ['What it covers', 'On-board device, driver’s screen, passenger screen, cloud office']],
    story: { h: 'Every stop must be|announced, signal|or no signal', p: [
      'The UK’s Public Service Vehicles (Accessible Information) Regulations 2023 require buses to announce the next stop in sound and in text. IT9 needed a system that could be fitted to the vehicles it already ran, and later sold to other operators under its own brand.',
      'Vehicles often pass through places with no signal, so the system cannot depend on the network: all the route data is kept on the vehicle. When a route is diverted or a stop is cancelled, the driver changes it on the screen there and then.',
      'We built the whole system, from the software on the on-board device to a safe way of sending updates to every vehicle. IT9 owns it and was the first to run it, on its own services.'] },
    built: { h: 'One system,|six parts', items: [
      ['Announcements', 'The device works out the next stop from GPS, speaks it and updates the screen at the same moment.'],
      ['Works offline', 'All route data is kept on the vehicle, so it carries on without a signal.'],
      ['Driver’s screen', 'A touch screen lists every stop. On a diversion the driver changes it at once.'],
      ['Route import', 'Routes and stops come in automatically from the UK’s official bus open data.'],
      ['Fleet office', 'Operators manage vehicles, routes and announcements online, each with its own data kept apart.'],
      ['Safe updates', 'Update files are encrypted. If one fails, the vehicle goes back to the previous version by itself.']] },
    pics: [
      { src: 'console', w: 1000, h: 765, b: 'Beside the driver', p: 'The driver’s screen lists every stop. One tap makes the announcement.', alt: 'The Alpha AIR driver’s screen, with the stops of a route on the left and announcement buttons on the right' },
      { src: 'brand', w: 1080, h: 586, b: 'Under IT9’s brand', p: 'The same system, named AlphaAIR, on a rail replacement coach to Birmingham New Street.', alt: 'A screen inside a coach with the IT9 AlphaAIR logo and the destination Birmingham New Street' }],
    same: { h: 'The same approach,|with your company’s data', cols: ['On the bus', 'In your company'], rows: [['Routes and stops', 'Goods and prices'], ['The driver’s screen', 'Your staff’s phones or tablets'], ['The passenger screen', 'Your website or shop screen'], ['The fleet office', 'The figures the owner reads']] },
    tech: { h: 'For technical|readers', rows: [['On-board device', 'Raspberry Pi, Linux, Go, Python'], ['Screens', 'React'], ['Cloud office', 'Go, PostgreSQL'], ['Updates', 'Encrypted packages, A/B partitions, automatic rollback']] },
    end: 'Several jobs that should be one system?|Tell us how you do them today.', rel: 'Related services',
  },
  'zh-TW': {
    title: 'Alpha AIR 公車自動報站系統｜案例｜Byteraft',
    description: 'Byteraft 為英國 IT9 開發 Alpha AIR 公車報站及乘客資訊系統：車載設備軟體、司機操作螢幕、乘客顯示螢幕及雲端車隊後台，離線時仍可自動報站。',
    name: 'Alpha AIR', line: '讓公車自動|報出下一站',
    sheet: { title: '行車路線表', titleEn: 'ROUTE SHEET', off: '改道', ask: '乘客知道嗎？', says: '手寫行車路線表樣本。Rugby 已到站，下一站是 Coventry，Birmingham International 因改道劃掉，終點是 Birmingham New Street。旁邊用紅筆寫著：乘客知道嗎？' },
    photo: '遊覽車車廂內的 Alpha AIR 顯示螢幕：下一站 Coventry，之後是 Birmingham International 和 Birmingham New Street',
    out: ['下一站 Coventry', '語音和螢幕同時報出'], small: '沒有網路，也照常報站', link: '看這套系統的六個部分',
    facts: [['客戶', 'IT9 Ltd（英國）'], ['行業', '公車及遊覽車'], ['我們負責', '設計、開發、部署及更新'], ['專案範圍', '車載設備、司機操作螢幕、乘客顯示螢幕、雲端後台']],
    story: { h: '法規要求報站，|訊號卻不可靠', p: [
      '英國《2023 年公共服務車輛（無障礙資訊）規例》要求公車以聲音和文字報出下一站。IT9 需要一套可以安裝在現有車輛上的系統，並希望日後以自家品牌銷售給其他業者。',
      '車輛經常駛經沒有網路訊號的路段，系統不能依賴網路，所以路線資料全部存放在車上。遇到改道或取消站點，司機可以在操作螢幕上即時調整。',
      '我們負責整套系統，從車上設備的軟體，到把更新安全地送到每部車的方法。IT9 擁有這套系統，並率先用在自己的服務上。'] },
    built: { h: '一套系統，|六個部分', items: [
      ['自動報站', '設備依 GPS 判斷下一站，同步播放語音和更新螢幕。'],
      ['離線運作', '路線資料全部存放在車上，沒有訊號時照常運作。'],
      ['司機操作螢幕', '觸控介面列出全部站點，改道時可以即時調整。'],
      ['路線匯入', '從英國官方的公車開放資料，自動匯入路線和站點。'],
      ['車隊後台', '業者在網路上管理車輛、路線和報站內容，各業者的資料分開。'],
      ['安全更新', '更新檔案經過加密，更新失敗會自動還原到上一個版本。']] },
    pics: [
      { src: 'console', w: 1000, h: 765, b: '駕駛座旁', p: '司機操作螢幕列出全部站點，按一下就能報站。', alt: 'Alpha AIR 司機操作螢幕，左邊是路線的站點清單，右邊是報站按鈕' },
      { src: 'brand', w: 1080, h: 586, b: '以 IT9 的品牌運作', p: '同一套系統以 AlphaAIR 的名字，用於開往伯明翰 New Street 的鐵路接駁巴士。', alt: '車廂內的顯示螢幕，印有 IT9 AlphaAIR 標誌，終點站是 Birmingham New Street' }],
    same: { h: '同一套做法，|換成你公司的資料', cols: ['在公車上', '在你的公司'], rows: [['路線和站點', '商品和價格'], ['司機的操作螢幕', '同事的手機或平板'], ['乘客的顯示螢幕', '網站或門市的螢幕'], ['車隊後台', '老闆看的報表']] },
    tech: { h: '給技術人員', rows: [['車上設備', 'Raspberry Pi、Linux、Go、Python'], ['操作螢幕及顯示螢幕', 'React'], ['雲端後台', 'Go、PostgreSQL'], ['更新', '加密更新套件、A/B 分區、自動還原']] },
    end: '幾項工作想接成一套系統？|先告訴我們現在怎麼做。', rel: '兩種合作方式', also: ['outsource', 'startup'],
  },
  'zh-Hans': { sheet: { ask: '乘客不知道？', says: '手写行车路线表样本。Rugby 已到站，下一站是 Coventry，Birmingham International 因改道划去，终点是 Birmingham New Street。旁边用红笔写着：乘客不知道？' } },
};

export function render(t, x) {
  const { k, c } = x; const s = t.sheet;
  const sheet = `<div class="rsh" role="img" aria-label="${s.says}"><p class="rt"><span class="ttl">${s.title}${s.titleEn ? `<em>${s.titleEn}</em>` : ''}</span><b class="smp">${c.ui.sample}</b></p>
<ol>${STOPS.map((n, i) => `<li class="${['past on', 'nxt', 'off', ''][i]}"><span class="box">${i ? '' : tick()}</span>${pen(n)}${i === 2 ? `<svg class="cut" viewBox="0 0 300 20" preserveAspectRatio="none" aria-hidden="true"><path class="rl" d="M4 13C70 4 170 17 296 6"/></svg>${pen(s.off, { cls: 'r' })}` : ''}</li>`).join('')}</ol><p class="rq">${pen(s.ask, { cls: 'r' })}</p></div>`;
  const pic = (p) => `<img src="/assets/work/${p.src}-${p.w}.webp" srcset="/assets/work/${p.src}-${p.src === 'console' ? 680 : 780}.webp ${p.src === 'console' ? 680 : 780}w, /assets/work/${p.src}-${p.w}.webp ${p.w}w" sizes="(max-width:860px) 100vw, 55vw" width="${p.w}" height="${p.h}" alt="${p.alt}" loading="lazy">`;
  const also = t.also || ['systems', 'apps', 'support', 'partners'];
  const body = `${top(x, { trail: [['work', c.nav.work]], name: t.name, line: t.line, two: true, size: [190, 77], sample: '', cls: 'altop' })}
<div class="alh"><picture><source media="(max-width:860px)" srcset="/assets/work/coach-screen-780.webp" width="780" height="600"><img src="/assets/work/coach-wide-1600.webp" width="1600" height="920" alt="${t.photo}" fetchpriority="high"></picture>
<a class="res sys" href="#built"><b>${t.out[0]}</b><b>${t.out[1]}</b><small>${t.small}</small><span class="sr">${t.link}</span></a>
${sheet}</div>
<dl class="alf">${t.facts.map(([h, p]) => `<div><dt class="d">${h}</dt><dd class="d">${p}</dd></div>`).join('')}</dl>
<section class="als"><h2>${br(t.story.h)}</h2><div>${t.story.p.map((p) => `<p>${p}</p>`).join('')}</div></section>
<section class="alr" id="built"><h2>${br(t.built.h)}</h2><ol>${t.built.items.map(([h, p]) => `<li><h3>${h}</h3><p>${p}</p></li>`).join('')}</ol></section>
<div class="alp">${t.pics.map((p) => `<figure class="${p.src}">${pic(p)}<figcaption><b>${p.b}</b><span>${p.p}</span></figcaption></figure>`).join('')}</div>
<section class="alw"><h2>${br(t.same.h)}</h2><table><thead><tr>${t.same.cols.map((h) => `<th scope="col" class="d">${h}</th>`).join('')}</tr></thead><tbody>${t.same.rows.map(([a, b]) => `<tr><th scope="row" class="d">${a}</th><td class="d">${b}</td></tr>`).join('')}</tbody></table></section>
<section class="alt"><h2>${br(t.tech.h)}</h2><dl>${t.tech.rows.map(([a, b]) => `<div><dt class="d">${a}</dt><dd>${b}</dd></div>`).join('')}</dl></section>
${strip(br(t.end), c.ui.cta, href(k, 'contact'))}
<p class="alz"><b>${t.rel}</b>${also.map((r) => `<a class="tx d" href="${href(k, r)}">${r === 'partners' ? c.nav.partners : c.svc[r][0]}</a>`).join('')}</p>`;
  const ld = { '@type': 'CreativeWork', '@id': abs(k, 'alpha') + '#work', name: 'Alpha AIR', description: t.description, url: abs(k, 'alpha'), creator: { '@id': 'https://www.byteraft.io/#org' }, image: 'https://www.byteraft.io/assets/work/coach-wide-1600.webp', about: nobr(t.line) };
  return { title: t.title, description: t.description, paper: 'white', body, crumbs: crumbs(x, [['work', c.nav.work]], t.name), ld: [ld] };
}
export const ready = ['zh-Hant', 'en', 'zh-Hans', 'zh-TW'];
