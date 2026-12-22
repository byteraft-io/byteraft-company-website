// Interactive blocks for articles and the pricing page. Each one is readable without JavaScript; src/site.js ([data-w])
// adds the controls. Nothing typed into them is stored or sent.
// Competitors' prices were read on their own pages on 2026-12-23. Read them again before changing CHECKED.
export const CHECKED = { 'zh-Hant': '2026 年 12 月 23 日', en: '23 December 2026' };
export const OUR_PRICES = { web: 18000, system: 68000, review: 4800 };
const U = {
  hkint: 'https://www.hkint.com.hk/web-design/', adweb: 'https://www.adwire.com.hk/services/web/', adsys: 'https://www.adwire.com.hk/services/system/',
  ryan: 'https://ryancheung.me/blog/hk-website-development-budget', proapp: 'https://proapphk.com/pricing/',
};
// [firm, lowest price, highest price or 0, source, Chinese note, English note]
const FIRMS = {
  web: [
    ['HKINT', 3800, 0, U.hkint, '1 至 5 頁，單一語言，包首年域名及寄存。雙語方案 HK$6,800', '1 to 5 pages in one language, with first-year domain and hosting. Two languages: HK$6,800'],
    ['ADWire', 8000, 0, U.adweb, '形象或內容網站，5 至 8 頁', 'Company or content site, 5 to 8 pages'],
    ['Byteraft', OUR_PRICES.web, 0, '', '5 頁，中英文，手機版及查詢表格', '5 pages in two languages, mobile layout and enquiry form'],
    ['Ryan Cheung', 25000, 55000, U.ryan, '約 5 至 10 頁，含基本後台。文章列出的價錢範圍', 'About 5 to 10 pages with a basic admin panel. A range given in the article'],
    ['ProApp', 38000, 0, U.proapp, '5 至 10 頁，手機版及查詢表格，包測試與交接', '5 to 10 pages, mobile layout and enquiry form, with testing and handover'],
  ],
  system: [
    ['ADWire', 50000, 0, U.adsys, '系統項目的一般起步價，按功能清單報價', 'General starting price for systems, quoted by feature list'],
    ['Byteraft', OUR_PRICES.system, 0, '', '一個倉庫的訂單、庫存及送貨單', 'Orders, stock and delivery notes for one warehouse'],
    ['ProApp', 148000, 0, U.proapp, '第一版：登入、基本後台及一條主要業務流程', 'First version: login, basic admin and one main workflow'],
    ['Ryan Cheung', 250000, 0, U.ryan, 'SaaS 系統或多角色後台。文章列出的起步價', 'SaaS or multi-role admin system. Starting price given in his article'],
  ],
  review: [
    ['Byteraft', OUR_PRICES.review, 0, '', '有登入及一個資料庫的小型系統，附書面報告', 'Small system with a login and one database, with a written report'],
    ['ProApp', 9800, 0, U.proapp, '技術評估：小型系統，最多兩條主要流程', 'Technical assessment: small system, up to two main workflows'],
  ],
};
const T = {
  'zh-Hant': {
    prices: { h: '各公司公開的起步價', tabs: { web: '公司網站', system: '內部系統', review: '檢查現有程式' }, from: '起', src: '資料來源', srcNew: '（在新分頁開啟）', budget: '你的預算', fit: '{n} 間的起步價在預算之內', over: '超出預算', us: '我們',
      note: `各公司網頁所列價錢，於${CHECKED['zh-Hant']}查閱。每間公司包括的內容不同，不能只比較數字，最新收費以各公司報價為準。` },
    crm: { h: '按你公司的人數計算', users: '使用人數', years: '使用年期', nu: ' 人', ny: ' 年', custom: '度身訂造', customNote: '開發 HK$68,000，每年保養 15%', hub: 'HubSpot', hubNote: '每人每月 US$20', sf: 'Salesforce', sfNote: '每人每月 US$25', about: '約 ', lowest: '最低',
      msg: { free: '只有一兩個人使用，可以先試 HubSpot 免費版，暫時不用花錢。', ready: '以這個人數和年期計算，現成軟件較便宜。除非它做不到你必須用的功能，否則不用急於訂造。', custom: '以這個人數和年期計算，訂造的總數已經低過月費。但先確認功能真的合用，再作決定。' },
      note: 'US$1 兌 HK$7.8，未計稅項、折扣和設定費。每年保養 15% 是我們的假設，系統較複雜時開發費會更高。' },
    check: { h: '六項檢查，做完一項剔一項', items: ['未登入時打不開內部頁面', '用戶看不到別人的紀錄', '秘密金鑰沒有放在瀏覽器', '試過由備份還原資料', '已設定用量上限或通知', '帳戶在公司名下'], count: '已完成 {n} / 6',
      msg: { stop: '先不要放入真實客戶資料。頭三項要全部通過。', some: '頭三項沒有問題。公開之前，把餘下的也處理好。', all: '六項都通過。如果系統會儲存身分證號碼、健康或付款資料，仍然應該請工程師看過程式碼。' }, note: '你的選擇不會儲存或傳送。' },
    time: { h: '這件工作一年用多少時間？', mins: '每人每星期', staff: '同事人數', save: '假設用 AI 後節省', nm: ' 分鐘', ns: ' 人', np: '%', total: '現在一年用', saved: '一年可能節省', hours: ' 小時', note: '以一年 48 個工作星期計算。節省比例是假設，上課一個月後用真實時間再計一次。' },
  },
  en: {
    prices: { h: 'Published starting prices', tabs: { web: 'Company website', system: 'Internal system', review: 'Checking existing code' }, from: 'from', src: 'Source', srcNew: '(opens in a new tab)', budget: 'Your budget', fit: '{n} start within your budget', over: 'Over budget', us: 'Us',
      note: `Prices shown on each firm’s own pages, read on ${CHECKED.en}. Each includes different work, so do not compare the figures alone. Ask each firm for its current price.` },
    crm: { h: 'Work it out for your company', users: 'People using it', years: 'Years', nu: '', ny: '', custom: 'Custom system', customNote: 'HK$68,000 to build, 15% a year upkeep', hub: 'HubSpot', hubNote: 'US$20 per person per month', sf: 'Salesforce', sfNote: 'US$25 per person per month', about: 'About ', lowest: 'Lowest',
      msg: { free: 'With one or two people, try HubSpot’s free plan first. You may not need to pay anything yet.', ready: 'For this many people and years, ready-made software costs less. Unless it cannot do something you must have, there is no rush to build.', custom: 'For this many people and years, building costs less than the monthly fees. Make sure it really fits before you decide.' },
      note: 'At HK$7.8 to US$1, before tax, discounts and setup fees. The 15% upkeep is our assumption, and a more complex system costs more to build.' },
    check: { h: 'Tick each check as you finish it', items: ['Internal pages will not open without login', 'Users cannot see each other’s records', 'No secret keys in the browser', 'We have restored data from a backup', 'Spending limits or alerts are set', 'Accounts belong to the company'], count: '{n} of 6 done',
      msg: { stop: 'Do not put real customer data in yet. The first three must all pass.', some: 'The first three are fine. Finish the rest before you open it to the public.', all: 'All six pass. If the system holds ID numbers, health or payment data, still have an engineer read the code.' }, note: 'Your choices are not stored or sent.' },
    time: { h: 'How much time does this job take in a year?', mins: 'Per person per week', staff: 'Staff', save: 'Assumed saving with AI', nm: ' min', ns: '', np: '%', total: 'Time spent now, per year', saved: 'Possible saving per year', hours: ' hours', note: 'Based on 48 working weeks a year. The saving is an assumption, so time the job again a month after the class.' },
  },
};
const hk = (n) => 'HK$' + Math.round(n).toLocaleString('en-US');
const json = (o) => `<script type="application/json" data-w-strings>${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`;
const range = (id, label, min, max, step, value, unit, pre = '') => `<label class="w-range" for="w-${id}"><span>${label}</span><output data-out="${id}">${pre}${value.toLocaleString('en-US')}${unit}</output><input type="range" id="w-${id}" data-in="${id}" data-pre="${pre}" data-unit="${unit}" min="${min}" max="${max}" step="${step}" value="${value}"></label>`;

export function priceCompare(lang) {
  const t = T[lang].prices;
  const groups = Object.entries(FIRMS).map(([key, rows]) => {
    const top = Math.max(...rows.map((r) => r[2] || r[1]));
    return `<div class="w-panel" id="w-p-${key}" data-panel="${key}" data-top="${top}"><h4>${t.tabs[key]}</h4><ul class="w-bars">${rows.map(([name, lo, hi, url, zh, en]) => `<li${url ? '' : ' class="us"'} data-price="${lo}"><p class="w-name"><b>${name}</b>${url ? '' : `<em>${t.us}</em>`}<span class="w-over" hidden>${t.over}</span></p><p class="w-price">${hi ? `${hk(lo)} - ${hi.toLocaleString('en-US')}` : lang === 'en' ? `${t.from} ${hk(lo)}` : `${hk(lo)} ${t.from}`}</p><div class="w-track" aria-hidden="true"><i style="width:${Math.max(2, (lo / top) * 100).toFixed(1)}%"></i>${hi ? `<i class="w-to" style="width:${(((hi - lo) / top) * 100).toFixed(1)}%"></i>` : ''}</div><p class="w-note">${lang === 'en' ? en : zh}${url ? ` <a href="${url}" target="_blank" rel="noopener">${t.src}<span class="sr-only"> ${name} ${t.srcNew}</span></a>` : ''}</p></li>`).join('')}</ul></div>`;
  }).join('');
  return `<div class="widget" data-w="prices"><h3>${t.h}</h3><div class="w-tabs" role="tablist" aria-label="${t.h}" hidden>${Object.entries(t.tabs).map(([k, l], i) => `<button type="button" role="tab" id="w-t-${k}" aria-controls="w-p-${k}" aria-selected="${!i}" data-tab="${k}">${l}</button>`).join('')}</div><div class="w-controls" hidden>${range('budget', t.budget, 2000, 60000, 1000, 20000, '', 'HK$')}<p class="w-msg" role="status" data-msg></p></div>${groups}<p class="w-foot">${t.note}</p>${json({ fit: t.fit })}</div>`;
}

export function crmCalc(lang) {
  const t = T[lang].crm;
  const n = 10; const y = 3; const R = 7.8;
  const rows = [['hub', 20 * R * 12 * n * y], ['sf', 25 * R * 12 * n * y], ['custom', OUR_PRICES.system * (1 + 0.15 * y)]];
  const top = Math.max(...rows.map((r) => r[1]));
  return `<div class="widget" data-w="crm" data-build="${OUR_PRICES.system}"><h3>${t.h}</h3><div class="w-controls two" hidden>${range('users', t.users, 1, 60, 1, n, t.nu)}${range('years', t.years, 1, 5, 1, y, t.ny)}</div><ul class="w-bars">${rows.map(([k, v]) => `<li data-row="${k}"${k === 'custom' ? ' class="us"' : ''}><p class="w-name"><b>${t[k]}</b><em data-low${v === Math.min(...rows.map((r) => r[1])) ? '' : ' hidden'}>${t.lowest}</em></p><p class="w-price">${t.about}<span data-val>${hk(v)}</span></p><div class="w-track" aria-hidden="true"><i style="width:${((v / top) * 100).toFixed(1)}%"></i></div><p class="w-note">${t[k + 'Note']}</p></li>`).join('')}</ul><p class="w-msg" role="status" data-msg>${t.msg.ready}</p><p class="w-foot">${t.note}</p>${json(t.msg)}</div>`;
}

export function launchCheck(lang) {
  const t = T[lang].check;
  return `<div class="widget" data-w="check"><h3>${t.h}</h3><ul class="w-check">${t.items.map((x, i) => `<li><label><input type="checkbox" data-n="${i}"><span>${x}</span></label></li>`).join('')}</ul><div class="w-result" hidden><p class="w-count" data-count></p><div class="w-track" aria-hidden="true"><i style="width:0%"></i></div><p class="w-msg" role="status" data-msg></p></div><p class="w-foot">${t.note}</p>${json({ count: t.count, ...t.msg })}</div>`;
}

export function timeCalc(lang) {
  const t = T[lang].time;
  const total = (60 * 5 * 48) / 60;
  return `<div class="widget" data-w="time"><h3>${t.h}</h3><div class="w-controls two" hidden>${range('mins', t.mins, 10, 480, 10, 60, t.nm)}${range('staff', t.staff, 1, 50, 1, 5, t.ns)}${range('save', t.save, 0, 80, 5, 30, t.np)}</div><dl class="w-totals"><div><dt>${t.total}</dt><dd><span data-total>${total}</span>${t.hours}</dd></div><div><dt>${t.saved}</dt><dd><span data-saved>${Math.round(total * 0.3)}</span>${t.hours}</dd></div></dl><p class="w-foot">${t.note}</p></div>`;
}
