// The parts every page has: <head>, the stub (header) with its two menus, the counterfoil (footer), the phone bar.
import { ORIGIN, EMAIL, COMPANY, COMPANY_ZH, LEGAL, LANGS, OWNER, PHOTO_TOPS, PRICES, MENU, TW_SERVICES, money, lang, href, abs, hasRoute } from './config.mjs';
import { esc, strip, br, nobr } from './lib/html.mjs';
import { tick } from './lib/pen.mjs';

const PAPER = { white: '#ffffff', pink: '#ffb0c2', yellow: '#ffe873' };
const wa = () => `https://wa.me/${OWNER.whatsapp}`;

function orgLd(t, L) {
  const services = L.site === 'tw' ? TW_SERVICES : ['web', 'systems', 'orders', 'apps', 'ai', 'training', 'aicode', 'speed', 'support'];
  return {
    '@type': ['Organization', 'ProfessionalService'], '@id': ORIGIN + '/#org', name: COMPANY,
    alternateName: L.site === 'tw' && COMPANY_ZH ? ['Byteraft', COMPANY_ZH] : 'Byteraft', url: ORIGIN + '/', logo: ORIGIN + '/assets/logo.png', image: ORIGIN + `/assets/share/home-${L.key.toLowerCase()}.png`, email: EMAIL,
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
  const share = p.share || `/assets/share/${p.noindex ? 'home' : route}-${L.key.toLowerCase()}.${PHOTO_TOPS.includes(route) ? 'jpg' : 'png'}`;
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
${p.noindex ? '' : `<link rel="canonical" href="${url}">\n`}${alts.length ? alts.join('\n') + '\n' : ''}<meta name="theme-color" content="${PAPER[p.paper || 'white']}">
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

/* ---------- the services menu ---------- */
export const price = (t, key, n) => (key === 'en' ? `<span class="pr"><small>${t.ui.from} HK$</small><b>${money(n)}</b></span>` : `<span class="pr"><small>HK$</small><b>${money(n)}</b><small>${t.ui.from}</small></span>`);
const box = `<span class="box">${tick()}</span>`;

function slip(t, L, route) { // desktop: an order slip that drops from under the perforation
  const k = L.key; const row = (it, kid) => `<li${kid ? ' class="kid"' : ''}><a href="${href(k, it.to || it.id)}"${route === it.id ? ' aria-current="page"' : ''}>${box}<b>${t.svc[it.id][0]}</b><span class="nt">${t.svc[it.id][1]}</span>${it.price ? price(t, k, PRICES[it.price]) : `<span class="pr no">${t.ui.quote}</span>`}</a></li>`;
  const link = (r, label) => `<li><a class="d" href="${href(k, r)}"${route === r ? ' aria-current="page"' : ''}>${label}</a></li>`;
  return `<div id="menu-services" class="sheet" popover aria-label="${t.nav.services}"><div class="slip">
<p class="cols" aria-hidden="true">${t.menu.cols.map((c) => `<span class="d">${c}</span>`).join('')}</p>
${MENU.map((g) => `<section class="grp" role="group" aria-labelledby="mg-${g.id}"><h2 id="mg-${g.id}">${br(t.menu[g.id])}</h2><ul>${g.items.map((it) => row(it) + (it.kids || []).map((c) => row(c, true)).join('')).join('')}</ul></section>`).join('\n')}
<div class="side"><h2>${t.menu.unsure}</h2><ul>${link('services', t.nav.all)}${link('pricing', t.nav.pricing)}${link('alpha', t.nav.alpha)}${link('faq', t.nav.faq)}${link('blog', t.nav.blog)}</ul><p>${t.menu.help}</p></div>
<a class="sub" href="${href(k, 'partners')}"${route === 'partners' ? ' aria-current="page"' : ''}><b>${t.nav.partners}</b><span>${t.menu.partners}</span></a>
<a class="cta sys" href="${href(k, 'contact')}">${t.ui.cta}<span aria-hidden="true">→</span></a>
</div></div>`;
}

function phoneSheet(t, L, route, region, language) {
  const k = L.key; const cur = (r) => (route === r ? ' aria-current="page"' : '');
  const row = (it, kid) => `<li${kid ? ' class="kid"' : ''}><a href="${href(k, it.to || it.id)}"${cur(it.id)}><b>${t.svc[it.id][0]}</b>${it.price ? price(t, k, PRICES[it.price]) : `<span class="nt">${t.svc[it.id][1]}</span>`}</a></li>`;
  const here = MENU.find((g) => g.items.some((it) => it.id === route || (it.kids || []).some((c) => c.id === route)));
  const groups = L.site === 'tw' ? `<ul class="plain">${TW_SERVICES.map((id) => row({ id })).join('')}</ul>`
    : MENU.map((g) => `<details name="menu"${(here || MENU[0]) === g ? ' open' : ''}><summary>${nobr(t.menu[g.id])}</summary><ul>${g.items.map((it) => row(it) + (it.kids || []).map((c) => row(c, true)).join('')).join('')}</ul></details>`).join('');
  const more = (L.site === 'tw' ? ['work', 'about', 'faq', 'contact'] : ['services', 'pricing', 'work', 'about', 'faq', 'blog', 'partners', 'contact']);
  return `<div id="menu-phone" class="psheet" popover aria-label="${t.ui.menu}">
<div class="ptop"><a class="name" href="${href(k, 'home')}">Byteraft</a><button type="button" class="d" popovertarget="menu-phone" popovertargetaction="hide">${t.ui.close}</button></div>
<a class="cta sys" href="${href(k, 'contact')}">${t.ui.cta}<span aria-hidden="true">→</span></a>
${OWNER.whatsapp && L.site === 'hk' ? `<a class="cta sys" href="${wa()}">${t.ui.whatsapp}<span aria-hidden="true">→</span></a>\n` : ''}<nav aria-label="${t.nav.services}">${groups}</nav>
<ul class="pmore">${more.map((r) => `<li><a class="d" href="${href(k, r)}"${cur(r)}>${r === 'services' ? t.nav.all : t.nav[r]}</a></li>`).join('')}</ul>
<div class="pend">${region}${language}</div>
</div>`;
}

/* ---------- header, footer, phone bar ---------- */
function switches(t, L, route, p) {
  const other = L.site === 'tw' ? 'zh-Hant' : 'zh-TW'; const to = !p.url && hasRoute(other, route) ? route : 'home';
  const link = (site) => (site === L.site ? `<a href="${p.url || href(L.key, route)}" aria-current="true" class="d">${t.sites[site]}</a>` : `<a href="${href(other, to)}" hreflang="${lang(other).html}">${t.sites[site]}</a>`);
  const region = `<nav class="seg" aria-label="${t.ui.region}">${link('hk')}${link('tw')}</nav>`;
  const list = LANGS.filter((l) => l.site === L.site);
  const at = (l) => (p.alternates ? (p.alternates.find((a) => a.l.key === l.key) || {}).url?.replace(ORIGIN, '') : null) || href(l.key, route);
  const language = list.length < 2 ? '' : `<nav class="seg" aria-label="${t.ui.lang}">${list.map((l) => `<a href="${at(l)}" hreflang="${l.html}" lang="${l.html}" title="${l.name}"${l.key === L.key ? ' aria-current="true" class="d"' : ''}>${l.label}</a>`).join('')}</nav>`;
  return [region, language];
}

export function header(t, L, route, p) {
  const k = L.key; const [region, language] = switches(t, L, route, p);
  const cur = (...r) => (r.includes(route) ? ' aria-current="page"' : '');
  const services = L.site === 'tw' ? TW_SERVICES.map((id) => `<a class="d" href="${href(k, id)}"${cur(id)}>${t.svc[id][0]}</a>`).join('')
    : `<button type="button" class="d" popovertarget="menu-services" aria-controls="menu-services" aria-expanded="false">${t.nav.services}<svg viewBox="0 0 12 7" aria-hidden="true"><path d="M0 0H12L6 7Z"/></svg></button><a class="d" href="${href(k, 'pricing')}"${cur('pricing')}>${t.nav.pricing}</a>`;
  return `<a class="skip d" href="#main">${t.ui.skip}</a>
<header class="stub" id="top">
<a class="name" href="${href(k, 'home')}">Byteraft</a>
<nav class="bar" aria-label="${t.ui.main}">${services}<a class="d" href="${href(k, 'work')}"${cur('work', 'alpha')}>${t.nav.work}</a>${L.site === 'hk' ? `<a class="d blg" href="${href(k, 'blog')}"${route === 'blog' ? ` aria-current="${p.article ? 'true' : 'page'}"` : ''}>${t.nav.blog}</a>` : ''}<a class="d" href="${href(k, 'about')}"${cur('about')}>${t.nav.about}</a></nav>
<span class="fill"></span>${region}${language}
${OWNER.whatsapp && L.site === 'hk' ? `<a class="wa" href="${wa()}">WhatsApp</a>` : ''}<a class="go d" href="${href(k, 'contact')}">${t.ui.cta}</a>
<button type="button" class="open d" popovertarget="menu-phone" aria-controls="menu-phone" aria-expanded="false">${t.ui.menu}</button>
</header>
${L.site === 'tw' ? '' : slip(t, L, route) + '\n'}${phoneSheet(t, L, route, region, language)}`;
}

export function footer(t, L, route, p) {
  const k = L.key; const [region, language] = switches(t, L, route, p);
  const li = (r, label) => `<li><a href="${href(k, r)}"${route === r ? ' aria-current="page"' : ''}>${label}</a></li>`;
  const services = L.site === 'tw' ? `<ul>${TW_SERVICES.map((id) => li(id, t.svc[id][0])).join('')}</ul>`
    : MENU.map((g) => `<ul>${g.items.flatMap((it) => [li(it.to || it.id, t.svc[it.id][0]), ...(it.kids || []).filter((c) => !c.to).map((c) => li(c.id, t.svc[c.id][0]))]).join('')}</ul>`).join('');
  const more = L.site === 'tw' ? ['work', 'about', 'faq', 'contact'] : ['services', 'pricing', 'work', 'about', 'blog', 'faq', 'partners', 'contact'];
  const legal = L.site === 'tw' ? [LEGAL.twBranchName, LEGAL.twTaxId && `統一編號 ${LEGAL.twTaxId}`, LEGAL.twAddress].filter(Boolean) : [OWNER.phone, OWNER.brNumber && `BR ${OWNER.brNumber}`, OWNER.address[k] || OWNER.address['zh-Hant']].filter(Boolean);
  return `<footer class="foot">
<div class="f1"><p class="ttl">${t.foot.stub}<em>${t.foot.stubEn}</em></p><a class="name" href="${href(k, 'home')}">Byteraft</a><p>${t.org}</p><p class="mail"><a href="mailto:${EMAIL}">${EMAIL}</a></p></div>
<div class="f2"><h2>${t.foot.services}</h2><div>${services}</div></div>
<div class="f3"><h2>${t.foot.more}</h2><ul>${more.map((r) => li(r, r === 'services' ? t.nav.all : t.nav[r])).join('')}</ul></div>
<div class="f4">${region}${language}<p>${t.foot.rights}${legal.length ? `<br>${legal.map(esc).join('<br>')}` : ''}</p><ul>${li('privacy', t.nav.privacy)}${li('legal', t.nav.legal)}</ul></div>
</footer>
<div class="pbar" aria-label="${t.nav.contact}" role="group">${OWNER.whatsapp && L.site === 'hk' ? `<a class="sys" href="${wa()}">WhatsApp</a>` : ''}<a class="sys" href="${p.form ? '#enquiry' : href(k, 'contact')}">${t.ui.cta}<span aria-hidden="true">→</span></a><button type="button" class="d" popovertarget="menu-phone" aria-controls="menu-phone" aria-expanded="false">${t.ui.menu}</button></div>`;
}
