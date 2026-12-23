// The parts every page has: <head>, the header with the services menu, the footer.
import { ORIGIN, EMAIL, COMPANY, COMPANY_ZH, LEGAL, LANGS, OWNER, PRICES, MENU, TW_SERVICES, money, lang, href, abs, hasRoute } from './config.mjs';
import { esc, strip, br } from './lib/html.mjs';

const wa = () => `https://wa.me/${OWNER.whatsapp}`;

function orgLd(t, L) {
  const services = L.site === 'tw' ? TW_SERVICES : ['web', 'systems', 'orders', 'crm', 'apps', 'ai', 'training', 'aicode', 'speed', 'support'];
  return {
    '@type': ['Organization', 'ProfessionalService'], '@id': ORIGIN + '/#org', name: COMPANY,
    alternateName: L.site === 'tw' && COMPANY_ZH ? ['Byteraft', COMPANY_ZH] : 'Byteraft', url: ORIGIN + '/', logo: ORIGIN + '/assets/logo.png', image: ORIGIN + `/assets/share/home-${L.key.toLowerCase()}.jpg`, email: EMAIL,
    ...(OWNER.phone ? { telephone: OWNER.phone } : {}), description: t.org,
    address: { '@type': 'PostalAddress', ...(OWNER.address.en ? { streetAddress: OWNER.address.en } : {}), addressRegion: 'Hong Kong', addressCountry: 'HK' },
    areaServed: [{ '@type': 'Country', name: 'Hong Kong' }, { '@type': 'Country', name: 'Taiwan' }],
    contactPoint: { '@type': 'ContactPoint', email: EMAIL, contactType: 'customer service', availableLanguage: ['Chinese', 'English'] },
    makesOffer: services.map((id) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: t.svc[id][0], url: abs(L.key, id) } })),
    ...(L.site === 'tw' && LEGAL.twBranchName ? { subOrganization: { '@type': 'Organization', name: LEGAL.twBranchName, parentOrganization: { '@id': ORIGIN + '/#org' }, ...(LEGAL.twTaxId ? { taxID: LEGAL.twTaxId } : {}), address: { '@type': 'PostalAddress', addressCountry: 'TW', ...(LEGAL.twAddress ? { streetAddress: LEGAL.twAddress } : {}) } } } : {}),
  };
}

/** The same page in the other languages, as [hreflang, address]; the first language is also the default. */
export function hreflangs(key, route, p) {
  const same = p.alternates || LANGS.filter((l) => hasRoute(l.key, route)).map((l) => ({ l, url: abs(l.key, route) }));
  if (p.noindex || same.length < 2) return [];
  const out = same.flatMap(({ l, url }) => l.hreflang.map((h) => [h, url]));
  if (same[0].l.key === 'zh-Hant') out.push(['x-default', same[0].url]);
  return out;
}

export function head(t, L, route, p, { css, preload, version }) {
  const url = p.url ? ORIGIN + p.url : abs(L.key, route);
  const alts = hreflangs(L.key, route, p).map(([h, u]) => `<link rel="alternate" hreflang="${h}" href="${u}">`);
  const graph = [orgLd(t, L), { '@type': 'WebSite', '@id': ORIGIN + '/#website', url: ORIGIN + '/', name: 'Byteraft', publisher: { '@id': ORIGIN + '/#org' }, inLanguage: L.html }];
  if (p.crumbs) graph.push({ '@type': 'BreadcrumbList', itemListElement: p.crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: strip(c.label), item: c.route ? abs(L.key, c.route) : url })) });
  graph.push(...(p.ld || []));
  const share = p.share || `/assets/share/${p.noindex ? 'home' : route}-${L.key.toLowerCase()}.jpg`;
  // Old addresses such as /?lang=en still work.
  const old = route === 'home' && L.key === 'zh-Hant' ? `<script>(function(){var m=/[?&]lang=([^&]+)/.exec(location.search);if(!m)return;var v=decodeURIComponent(m[1]).toLowerCase();if(v==='en'||v==='zh-hans')location.replace('/'+v+'/'+location.hash)})()</script>\n` : '';
  return `<!DOCTYPE html>
<html lang="${L.html}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(p.title)}</title>
<meta name="description" content="${esc(p.description)}">
<meta name="robots" content="${p.noindex ? 'noindex' : 'max-image-preview:large'}">
${p.noindex ? '' : `<link rel="canonical" href="${url}">\n`}${alts.length ? alts.join('\n') + '\n' : ''}<meta name="theme-color" content="#0d1016">
<meta property="og:type" content="${p.article ? 'article' : 'website'}">
${p.article ? `<meta property="article:published_time" content="${p.article.date}">\n<meta property="article:modified_time" content="${p.article.checked}">\n` : ''}<meta property="og:site_name" content="Byteraft">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${esc(p.ogTitle || p.title)}">
<meta property="og:description" content="${esc(p.description)}">
<meta property="og:image" content="${ORIGIN}${share}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:locale" content="${L.og}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="stylesheet" href="/assets/site.css?v=${version}">
${preload.map((f) => `<link rel="preload" href="/assets/fonts/${f}" as="font" type="font/woff2" crossorigin>\n`).join('')}<style>${css}</style>
<script>document.documentElement.className='js'</script>
<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c')}</script>
${old}</head>`;
}

/* ---------- small parts ---------- */
export const ar = '<svg class="ar" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
const dn = '<svg class="dn" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 9l7 7 7-7"/></svg>';
/** "HK$18,000 起" or "from HK$18,000". */
export const from = (t, key, n) => (key === 'en' ? `${t.ui.from} HK$${money(n)}` : `HK$${money(n)} ${t.ui.from}`);
/** Every service of a menu group, special cases included. */
export const flat = (g) => g.items.flatMap((it) => [it, ...(it.kids || [])]);

/* ---------- header and menu ---------- */
function switches(t, L, route, p) {
  const other = L.site === 'tw' ? 'zh-Hant' : 'zh-TW'; const to = !p.url && hasRoute(other, route) ? route : 'home';
  const link = (site) => (site === L.site ? `<a href="${p.url || href(L.key, route || 'home')}" aria-current="true">${t.sites[site]}</a>` : `<a href="${href(other, to)}" hreflang="${lang(other).html}">${t.sites[site]}</a>`);
  const list = LANGS.filter((l) => l.site === L.site);
  const at = (l) => (p.alternates ? (p.alternates.find((a) => a.l.key === l.key) || {}).url?.replace(ORIGIN, '') : null) || href(l.key, route || 'home');
  const each = (full) => list.map((l) => `<a href="${at(l)}" hreflang="${l.html}" lang="${l.html}"${full ? '' : ` title="${l.name}"`}${l.key === L.key ? ' aria-current="true"' : ''}>${full ? l.name : l.label}</a>`);
  return { region: [link('hk'), link('tw')], short: list.length < 2 ? '' : `<nav class="lg" aria-label="${t.ui.lang}">${each(false).join('')}</nav>`, full: list.length < 2 ? [] : each(true) };
}

// One panel for both: on a desktop it drops from the header under "services", on a phone it is the whole menu.
function menu(t, L, route, sw, cta) {
  const k = L.key; const cur = (r) => (route === r ? ' aria-current="page"' : ''); const link = (r) => `<a class="b" href="${href(k, r)}"${cur(r)}>${t.nav[r]}</a>`;
  const row = (it) => `<li><a href="${href(k, it.to || it.id)}"${cur(it.id)}><b>${t.svc[it.id][0]}</b><span>${t.svc[it.id][1]}</span>${it.price ? `<em>${from(t, k, PRICES[it.price])}</em>` : ''}</a></li>`;
  const tw = L.site === 'tw'; const groups = tw ? `<div class="mc"><h2 class="r">${t.nav.services}</h2><ul>${TW_SERVICES.map((id) => row({ id })).join('')}</ul></div>`
    : MENU.map((g) => `<div class="mc"><h2 class="r">${br(t.menu[g.id])}</h2><ul>${flat(g).map(row).join('')}</ul></div>`).join('');
  return `<div id="menu" class="mega" popover><nav class="mw" aria-label="${tw ? t.ui.menu : t.nav.services}"><div class="m0">${(tw ? ['work', 'about', 'faq'] : ['pricing', 'work', 'blog', 'about']).map(link).join('')}</div>${groups}
<div class="mh"><h2>${t.menu.unsure}</h2><p>${t.menu.help}</p>${cta}${tw ? '' : `<a class="tl" href="${href(k, 'services')}"${cur('services')}>${t.nav.all} ${ar}</a><a class="tl" href="${href(k, 'partners')}"${cur('partners')}>${t.nav.partners} ${ar}</a>`}</div>
<div class="m9">${sw.short}<span>${sw.region[1]}</span></div></nav></div>`;
}

export function header(t, L, route, p) {
  const k = L.key; const sw = switches(t, L, route, p); const tw = L.site === 'tw'; const here = MENU.some((g) => flat(g).some((x) => x.id === route)) || route === 'services';
  const cur = (...r) => (r.includes(route) ? ` aria-current="${r[0] === route && !p.article ? 'page' : 'true'}"` : ''); const link = (r, ...also) => `<a href="${href(k, r)}"${cur(r, ...also)}>${t.nav[r]}</a>`;
  const cta = `<a class="btn" href="${p.form ? '#enquiry' : href(k, 'contact')}">${t.ui.cta}</a>`;
  const nav = tw ? `${TW_SERVICES.map((id) => `<a href="${href(k, id)}"${cur(id)}>${t.svc[id][0]}</a>`).join('')}${link('work', 'alpha')}${link('about')}${link('faq')}`
    : `<button type="button" class="nb r${here ? ' on' : ''}" popovertarget="menu" aria-controls="menu" aria-expanded="false">${t.nav.services}${dn}</button>${link('pricing')}${link('work', 'alpha')}${link('blog')}${link('about')}`;
  return `<a class="skip" href="#main">${t.ui.skip}</a>
<header class="hd"><div class="w"><a class="wm" href="${href(k, 'home')}">Byteraft</a><nav class="nav" aria-label="${t.ui.main}">${nav}</nav>
<div class="hr">${sw.short}${OWNER.whatsapp && !tw ? `<a href="${wa()}">WhatsApp</a>` : ''}${cta}</div><button type="button" class="bg" popovertarget="menu" aria-controls="menu" aria-expanded="false" aria-label="${t.ui.menu}"><i></i><i></i></button></div>
${menu(t, L, route, sw, cta)}</header>`;
}

export function footer(t, L, route, p) {
  const k = L.key; const sw = switches(t, L, route, p); const tw = L.site === 'tw';
  const li = (r, label) => `<li><a href="${href(k, r)}"${route === r ? ' aria-current="page"' : ''}>${label}</a></li>`;
  const services = tw ? TW_SERVICES.map((id) => li(id, t.svc[id][0])) : MENU.flatMap(flat).map((it) => li(it.to || it.id, t.svc[it.id][0]));
  const more = tw ? ['work', 'about', 'faq', 'contact'] : ['work', 'pricing', 'about', 'blog', 'faq', 'partners', 'contact'];
  const legal = tw ? [LEGAL.twBranchName, LEGAL.twTaxId && `統一編號 ${LEGAL.twTaxId}`, LEGAL.twAddress].filter(Boolean) : [OWNER.phone, OWNER.brNumber && `BR ${OWNER.brNumber}`, OWNER.address[k] || OWNER.address['zh-Hant']].filter(Boolean);
  return `<footer class="ft"><div class="w"><div class="fc"><div class="fb"><a class="wm" href="${href(k, 'home')}">Byteraft</a><p>${t.org}</p><a class="ml" href="mailto:${EMAIL}">${EMAIL}</a>${legal.length ? `<p>${legal.map(esc).join('<br>')}</p>` : ''}</div>
<div><h2>${t.foot.services}</h2><ul${services.length > 6 ? ' class="two"' : ''}>${services.join('')}</ul></div>
<div><h2>${t.foot.company}</h2><ul>${more.map((r) => li(r, t.nav[r])).join('')}</ul></div>
<div><h2>${t.foot.region}</h2><ul>${[...sw.region, ...sw.full].map((x) => `<li>${x}</li>`).join('')}</ul></div></div>
<div class="fe"><p>${t.foot.rights}</p><a href="${href(k, 'privacy')}">${t.nav.privacy}</a><a href="${href(k, 'legal')}">${t.nav.legal}</a></div></div></footer>`;
}
