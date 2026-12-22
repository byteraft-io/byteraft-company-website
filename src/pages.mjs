// Page bodies. Every string comes from the language copy object `t`; markup is shared.
import { EMAIL, LINE_URL, hasRoute, SITES, SUBPAGES, href, abs, ORIGIN, HIDDEN_CASES, CASES, servicesFor, langInfo } from './config.mjs';
import { icon } from './icons.mjs';
import { esc } from './layout.mjs';
import { POSTS } from './posts/index.mjs';

const strip = (s) => String(s).replace(/<[^>]+>/g, '');
const img = (src, alt, w, h, extra = '') => `<img src="/assets/work/${src}" alt="${esc(alt)}" width="${w}" height="${h}" loading="lazy" decoding="async"${extra}>`;
const splitH1 = (h) => {
  const m = /^(.+?)(：|: )(.+)$/.exec(h);
  if (!m) return h;
  const rest = /^[a-z][a-z]/.test(m[3]) ? m[3].charAt(0).toUpperCase() + m[3].slice(1) : m[3];
  return `<span class="h1-k">${m[1]}</span><span class="h1-t">${rest}</span>`;
};
const arrowLink = (url, label, cls = 'textlink') => `<a class="${cls}" href="${url}">${label}${icon('arrow')}</a>`;

/* ---------------- demo screens (illustrative UI) ---------------- */
function slots(d, cls = 's-slots') {
  return `<div class="${cls}"><p class="s-slots-h">${d.day}</p><div>${d.slots.map(([time, st]) => `<span class="${st}">${time}${st === 'full' ? `<small>${d.full}</small>` : ''}</span>`).join('')}</div></div>`;
}
function paneWeb(d) {
  return `<div class="scr"><div class="scr-bar"><i></i><i></i><i></i><span>${d.url}</span></div>
<div class="s-web"><div class="s-web-nav"><span>${d.brand}</span><em>${d.links.map((l) => `<span>${l}</span>`).join('')}</em></div>
<div class="s-web-body"><div><p class="s-h">${d.h}</p><p>${d.p}</p><span class="s-pill">${d.cta}</span></div>${slots(d)}</div></div></div>`;
}
function paneSys(d) {
  return `<div class="scr"><div class="scr-bar"><i></i><i></i><i></i><span>${d.url}</span></div>
<div class="s-sys"><div class="s-side"><b>${d.brand}</b>${d.menu.map((m, i) => `<span${i === 0 ? ' class="on"' : ''}>${m}</span>`).join('')}</div>
<div class="s-main"><div class="s-kpis">${d.kpis.map(([s, b]) => `<div><small>${s}</small><b>${b}</b></div>`).join('')}</div>
<table class="s-table"><thead><tr>${d.cols.map((c) => `<th>${c}</th>`).join('')}</tr></thead><tbody>${d.rows.slice(0, 3).map((r) => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td><span class="st st-${r[3]}">${r[4]}</span></td></tr>`).join('')}</tbody></table></div></div></div>`;
}
function paneAi(d) {
  return `<div class="scr"><div class="scr-bar"><i></i><i></i><i></i><span>${d.url}</span></div>
<div class="s-chat"><div class="s-chat-log">${d.chat.map(([who, text, meta]) => `<div class="bub ${who}">${text}${meta ? `<small>${meta}</small>` : ''}</div>`).join('')}</div>
<div class="s-chat-side"><p class="s-h5">${d.sourcesTitle}</p>${d.sources.map((s) => `<div class="s-doc"><i></i>${s}</div>`).join('')}<span class="s-pill">${d.handoff}</span></div></div></div>`;
}
function paneOps(d) {
  return `<div class="scr"><div class="scr-bar"><i></i><i></i><i></i><span>${d.url}</span></div>
<div class="s-ops">${d.cards.map(([s, b, ok]) => `<div class="card"><small>${s}</small><b>${ok ? '<span class="dot"></span>' : ''}${b}</b></div>`).join('')}
<div class="card wide"><small>${d.logTitle}</small><div class="s-log">${d.log.map(([a, b]) => `<span>${a}<em>${b}</em></span>`).join('')}</div></div></div></div>`;
}

function bench(t) {
  const b = t.home.bench;
  const tabs = [['web', 'globe', paneWeb], ['sys', 'layout', paneSys], ['ai', 'chat', paneAi], ['ops', 'shield', paneOps]];
  return `<div class="bench" data-bench>
  <div class="bench-tabs" role="tablist" aria-label="${b.label}">${tabs.map(([id, ic], i) => `<button type="button" role="tab" id="tab-${id}" aria-controls="pane-${id}" aria-selected="${i === 0}"${i ? ' tabindex="-1"' : ''}>${icon(ic)}${b.tabs[id]}</button>`).join('')}</div>
  <div class="bench-stage">${tabs.map(([id, , fn], i) => `<div class="bench-pane" role="tabpanel" id="pane-${id}" aria-labelledby="tab-${id}"${i ? ' hidden' : ''}>${fn(b[id])}</div>`).join('')}</div>
  <div class="bench-cap" aria-live="polite"><span data-bench-cap>${b.caps.web}</span><span class="tag-demo">${b.demoTag}</span></div>
  <script type="application/json" data-bench-caps>${JSON.stringify(b.caps)}</script>
</div>`;
}

/* ---------------- small art for tiles and service heroes ---------------- */
const appPhone = (d) => `<div class="mini-phone-ui app-ui"><b>${d.brand}</b><p>${d.hello}</p><div class="app-card"><small>${d.points[0]}</small><b>${d.points[1]}</b></div><div class="app-next"><small>${d.next[0]}</small><b>${d.next[1]}</b></div><div class="app-acts">${d.actions.map((x) => `<span>${x}</span>`).join('')}</div></div>`;
const reviewCard = (r) => `<div class="plan"><div class="plan-head"><b>${r.title}</b><span>${r.meta}</span></div><ul>${r.items.map(([n, st, c]) => `<li><span>${n}</span><em class="st st-${c}">${st}</em></li>`).join('')}</ul><p class="plan-next">${icon('check')}${r.next}</p></div>`;
function art(id, t, big = false) {
  const a = t.art;
  switch (id) {
    case 'web':
      return `<div class="art art-mint art-book"><div class="mini-phone-ui"><b>${t.home.bench.web.brand}</b><p>${t.home.bench.web.h}</p>${slots(t.home.bench.web, 'mini-slots')}<span class="s-pill">${t.home.bench.web.cta}</span></div><div class="mini-note">${icon('check')}<div><b>${a.web.done}</b><span>${a.web.when}</span></div></div></div>`;
    case 'apps':
      if (HIDDEN_CASES.has('gtmap')) return `<div class="art art-peach art-app">${appPhone(a.apps)}</div>`;
      return `<div class="art art-peach"><div class="mini-phones"><div class="mini-phone">${img('gtmap-travel-home.webp', '', 540, 1080)}</div><div class="mini-phone tall">${img('gtmap-selected-route.webp', '', 540, 1080)}</div></div></div>`;
    case 'systems':
      return `<div class="art art-mint"><div class="mini-dash"><div class="k">${a.systems.kpis.map(([l, v]) => `<span><small>${l}</small><b>${v}</b></span>`).join('')}</div>${a.systems.rows.map(([n, st, c]) => `<div class="r"><span>${n}</span><span class="st st-${c}">${st}</span></div>`).join('')}</div></div>`;
    case 'ai':
      return `<div class="art art-butter"><div class="mini-chat"><span>${a.ai[0]}</span><span class="me">${a.ai[1]}</span></div></div>`;
    case 'training':
      return `<div class="art art-peach"><div class="mini-slide"><b>${a.training.title}</b><ol>${a.training.items.map((i) => `<li>${i}</li>`).join('')}</ol></div></div>`;
    case 'support':
      return `<div class="art art-green"><div class="mini-status">${a.support.map(([k, v]) => `<span>${k}<em>${v}</em></span>`).join('')}</div></div>`;
    case 'aicode':
      return `<div class="art art-mint">${reviewCard(a.review)}</div>`;
    default:
      return '';
  }
}

function heroArt(id, t) {
  const b = t.home.bench;
  const tag = `<span class="tag-demo">${b.demoTag}</span>`;
  switch (id) {
    case 'web': return `<figure class="page-art art-mint"><div class="page-scr">${paneWeb(b.web)}</div>${tag}</figure>`;
    case 'orders':
    case 'systems': return `<figure class="page-art art-mint"><div class="page-scr">${paneSys(b.sys)}</div>${tag}</figure>`;
    case 'ai': return `<figure class="page-art art-butter"><div class="page-scr">${paneAi(b.ai)}</div>${tag}</figure>`;
    case 'support': return `<figure class="page-art art-green"><div class="page-scr">${paneOps(b.ops)}</div>${tag}</figure>`;
    case 'apps': if (HIDDEN_CASES.has('gtmap')) return `<figure class="page-art art-peach art-app">${appPhone(t.art.apps)}<div class="mini-note">${icon('check')}<div><b>${t.art.apps.note[0]}</b><span>${t.art.apps.note[1]}</span></div></div>${tag}</figure>`;
      return `<figure class="page-art art-peach"><div class="phones">${[['gtmap-travel-home.webp', t.cases.gtmap.shots[0]], ['gtmap-selected-route.webp', t.cases.gtmap.shots[1]], ['gtmap-kaohsiung-article.webp', t.cases.gtmap.shots[2]]].map(([f, alt]) => `<div class="phone">${img(f, alt, 540, 1080)}</div>`).join('')}</div><figcaption class="page-art-cap">GT Map</figcaption></figure>`;
    case 'training': return `<figure class="page-art art-peach"><div class="mini-slide big"><b>${t.art.training.title}</b><ol>${t.art.training.items.map((i) => `<li>${i}</li>`).join('')}</ol></div></figure>`;
    case 'speed': return `<figure class="page-art art-mint">${reviewCard(t.art.speed)}${tag}</figure>`;
    case 'aicode': return `<figure class="page-art art-mint">${reviewCard(t.art.review)}${tag}</figure>`;
    case 'outsource': return `<figure class="page-art art-mint"><div class="page-scr">${paneSys(b.sys)}</div>${tag}</figure>`;
    case 'startup': {
      const pl = t.art.plan;
      return `<figure class="page-art art-butter"><div class="plan"><div class="plan-head"><b>${pl.title}</b><span>${icon('clock')}${pl.meeting}</span></div><ul>${pl.items.map(([n, st, c]) => `<li><span>${n}</span><em class="st st-${c}">${st}</em></li>`).join('')}</ul><p class="plan-next">${icon('refresh')}${pl.next}</p></div>${tag}</figure>`;
    }
    default: return '';
  }
}

/* ---------------- shared blocks ---------------- */
function crumbs(t, lang, items) {
  return `<nav aria-label="${t.ui.breadcrumb}"><ol class="crumbs">${items.map((c, i) => (i < items.length - 1 ? `<li><a href="${href(lang, c.route)}">${c.label}</a></li>` : `<li aria-current="page">${c.label}</li>`)).join('')}</ol></nav>`;
}

function faqBlock(items) {
  return `<div class="faq">${items.map(([q, a]) => `<details><summary>${q}<span class="pm">${icon('plus')}</span></summary><div class="ans"><p>${a}</p></div></details>`).join('')}</div>`;
}
const faqLd = (items) => ({ '@type': 'FAQPage', mainEntity: items.map(([q, a]) => ({ '@type': 'Question', name: strip(q), acceptedAnswer: { '@type': 'Answer', text: strip(a) } })) });

// `own` replaces form strings; passing it also drops the service chips (contractor page).
function form(t, lang, preselect = [], own = null) {
  const f = { ...t.form, ...own };
  const opts = own ? [] : [...servicesFor(lang), 'unsure'];
  return `<form class="form" action="mailto:${EMAIL}" method="post" enctype="text/plain" data-enquiry novalidate>
  <div class="two">
    <div class="field"><label for="f-name">${f.name}</label><input id="f-name" name="name" autocomplete="name" required><span class="err">${f.errName}</span></div>
    <div class="field"><label for="f-org">${f.org} <span class="hint">${f.optional}</span></label><input id="f-org" name="organisation" autocomplete="organization"></div>
  </div>
  <div class="field"><label for="f-email">${f.email}</label><input id="f-email" name="email" type="email" autocomplete="email" inputmode="email" required><span class="err">${f.errEmail}</span></div>
  ${opts.length ? `<fieldset class="field"><legend>${f.need} <span class="hint">${f.needHint}</span></legend>
    <div class="chips">${opts.map((id) => `<label><input type="checkbox" name="need" value="${id}"${preselect.includes(id) ? ' checked' : ''}><span>${icon('check')}${id === 'unsure' ? f.unsure : t.services[id].name}</span></label>`).join('')}</div>
  </fieldset>` : ''}
  <div class="field"><label for="f-msg">${f.message}</label><textarea id="f-msg" name="message" placeholder="${esc(f.placeholder)}" required></textarea><span class="err">${f.errMessage}</span></div>
  <div class="form-foot"><button class="btn btn-primary" type="submit">${f.submit}${icon('arrow')}</button><p>${f.note}</p></div>
  <div class="form-done" role="status" tabindex="-1">${f.done.replace('{email}', `<a href="mailto:${EMAIL}">${EMAIL}</a>`)}</div>
  <script type="application/json" data-form-strings>${JSON.stringify({ subject: f.mailSubject, labels: f.mailLabels, needs: Object.fromEntries(opts.map((id) => [id, id === 'unsure' ? f.unsure : t.services[id].name])) })}</script>
</form>`;
}

function enquiryBand(t, lang, preselect = [], id = 'enquire', own = null) {
  const e = own || t.enquiry;
  return `<section class="sec band-green" id="${id}" aria-labelledby="${id}-h">
  <div class="wrap enquire">
    <div class="enquire-copy">
      <h2 id="${id}-h">${e.h}</h2>
      <p class="lede">${e.p}</p>
      <ul>${e.points.map((p) => `<li>${icon('check')}<span>${p}</span></li>`).join('')}</ul>
      <a class="mailline" href="mailto:${EMAIL}">${icon('mail')}${EMAIL}</a>
      ${LINE_URL && langInfo(lang).site === 'tw' ? `<br><a class="mailline" href="${LINE_URL}" rel="noopener">${icon('chat')}${t.enquiry.line}</a>` : ''}
    </div>
    ${form(t, lang, preselect, own && own.form)}
  </div>
</section>`;
}

function processBlock(t, p = t.process) {
  return `<ol class="steps">${p.steps.map((s) => `<li class="step" id="${s.id}"><h3>${s.h}</h3><p>${s.p}</p>${s.sign ? `<span class="sign">${icon('check')}${s.sign}</span>` : ''}<div class="get"><b>${p.get}</b>${s.get}</div></li>`).join('')}</ol>`;
}

function caseCard(t, lang, id, flip = false) {
  const c = t.cases[id];
  const media = id === 'alpha'
    ? `<div class="case-media">${img('alpha-air-coach-interior.webp', c.alt, 1400, 1050)}${c.callouts.map(([label, x, y]) => `<span class="callout" style="left:${x}%;top:${y}%"><i></i>${label}</span>`).join('')}</div>`
    : `<div class="case-media"><div class="phones">${[['gtmap-travel-home.webp', c.shots[0]], ['gtmap-selected-route.webp', c.shots[1]], ['gtmap-kaohsiung-article.webp', c.shots[2]]].map(([f, alt]) => `<div class="phone">${img(f, alt, 540, 1080)}</div>`).join('')}</div></div>`;
  return `<article class="case${flip ? ' flip' : ''}">
  ${media}
  <div class="case-copy">
    <h3>${c.h}</h3>
    <p>${c.summary}</p>
    <div class="meta">${c.chips.map((x) => `<span class="chip">${x}</span>`).join('')}</div>
    <ul>${c.points.map((x) => `<li>${icon('check')}<span>${x}</span></li>`).join('')}</ul>
    ${arrowLink(href(lang, id), c.more)}
  </div>
</article>`;
}

const isPost = (id) => POSTS.some((p) => p.id === id);
const relatedText = (t, id) => (isPost(id) ? [t.posts[id].h1, t.posts[id].lede] : t.services[id] ? [t.services[id].name, t.services[id].short] : [t.pages[id].navLabel, t.pages[id].short]);
function related(t, lang, ids) {
  // A site without the listed pages (Taiwan) shows its own services instead.
  const have = ids.filter((id) => hasRoute(lang, id));
  return `<div class="related">${(have.length ? have : servicesFor(lang)).map((id) => `<a href="${href(lang, id)}"><b>${relatedText(t, id)[0]}</b><span>${relatedText(t, id)[1]}</span></a>`).join('')}</div>`;
}

// Side-by-side comparison; the last column is ours. On phones each row becomes a card (labels from data-label).
function compareTable(c) {
  const [, theirs, ours] = c.cols;
  return `<div class="compare-wrap"><table class="compare">
  <caption class="sr-only">${c.caption}</caption>
  <thead><tr><td></td><th scope="col">${theirs}</th><th scope="col" class="ours">${ours}</th></tr></thead>
  <tbody>${c.rows.map(([k, a, b]) => `<tr><th scope="row">${k}</th><td data-label="${esc(theirs)}">${a}</td><td class="ours" data-label="${esc(ours)}">${b}</td></tr>`).join('')}</tbody>
</table></div>`;
}

function ctaBand(t, lang, preselect) {
  // A fragment, not a query string: Google would crawl /contact/?need=x as a separate (duplicate) URL.
  const q = preselect ? `#need=${preselect}` : '';
  return `<section class="sec-tight"><div class="wrap"><div class="cta-band"><div><h2>${t.ctaBand.h}</h2><p>${t.ctaBand.p}</p></div><a class="btn btn-primary" href="${href(lang, 'contact')}${q}">${t.ui.cta}${icon('arrow')}</a></div></div></section>`;
}

/* ---------------- pages ---------------- */
// Home page for a site that sells ways of working (Taiwan): the two services side by side, what we build,
// the Taiwan branch, then the shared case study, ownership, FAQ and enquiry sections.
function homeOffers(t, lang) {
  const h = t.home;
  const body = `
<section class="hero">
  <div class="wrap hero-grid">
    <div>
      <h1>${h.h1}</h1>
      <p class="lede">${h.lede}</p>
      <div class="hero-actions">
        <a class="btn btn-primary" href="${href(lang, 'contact')}">${t.ui.cta}${icon('arrow')}</a>
        ${arrowLink('#services', h.seeServices)}
      </div>
      <ul class="hero-note">${h.notes.map((n) => `<li>${icon('check')}${n}</li>`).join('')}</ul>
    </div>
    ${bench(t)}
  </div>
</section>

<section class="sec band-white" id="services" aria-labelledby="svc-h">
  <div class="wrap">
    <div class="sec-head"><h2 id="svc-h">${h.offersH}</h2><p class="lede">${h.offersP}</p></div>
    <div class="offers">${h.offers.map((o, i) => `<article class="offer${i ? ' offer-dark' : ''}">
      <p class="offer-k">${o.k}</p>
      <h3>${t.services[o.id].name}</h3>
      <p>${o.p}</p>
      <ul class="offer-terms">${o.terms.map(([a, b]) => `<li><span>${a}</span><b>${b}</b></li>`).join('')}</ul>
      <a class="btn ${i ? 'btn-primary' : 'btn-ghost'}" href="${href(lang, o.id)}">${o.more}${icon('arrow')}</a>
    </article>`).join('')}</div>
  </div>
</section>

<section class="sec" aria-labelledby="build-h">
  <div class="wrap">
    <div class="sec-head"><h2 id="build-h">${h.buildH}</h2><p class="lede">${h.buildP}</p></div>
    <ul class="deliver">${h.build.map(([hh, p]) => `<li><h3>${hh}</h3><p>${p}</p></li>`).join('')}</ul>
  </div>
</section>

<section class="sec band-white" aria-labelledby="tw-h">
  <div class="wrap split">
    <div><h2 id="tw-h">${h.twH}</h2><p class="lede">${h.twP}</p><p>${arrowLink(href(lang, 'legal'), h.twMore)}</p></div>
    <ul class="facts">${h.twFacts.map(([a, b]) => `<li><span>${a}</span><b>${b}</b></li>`).join('')}</ul>
  </div>
</section>

<section class="sec band-green" id="work" aria-labelledby="work-h">
  <div class="wrap">
    <div class="sec-head"><h2 id="work-h">${h.workH}</h2><p class="lede">${h.workP}</p></div>
    <div class="cases">${CASES.map((id, i) => caseCard(t, lang, id, i % 2 === 1)).join('')}</div>
  </div>
</section>

<section class="sec band-white" aria-labelledby="own-h">
  <div class="wrap own">
    <div><h2 id="own-h">${h.ownH}</h2><p class="lede">${h.ownP}</p></div>
    <div class="handover"><div class="handover-head"><b>${h.ownDocH}</b><span>${h.ownDocP}</span></div>
    <ul>${h.own.map(([, b, s]) => `<li><span class="tick">${icon('check')}</span><div><b>${b}</b><span>${s}</span></div></li>`).join('')}</ul></div>
  </div>
</section>

<section class="sec" aria-labelledby="faq-h">
  <div class="wrap">
    <div class="sec-head"><h2 id="faq-h">${h.faqH}</h2></div>
    ${faqBlock(h.faq)}
    <p class="faq-more">${arrowLink(href(lang, 'faq'), t.pages.faq.all)}</p>
  </div>
</section>

${enquiryBand(t, lang)}`;
  return { body, ld: [faqLd(h.faq)] };
}

export function home(t, lang) {
  if (servicesFor(lang).length <= 2) return homeOffers(t, lang);
  const h = t.home;
  const body = `
<section class="hero">
  <div class="wrap hero-grid">
    <div>
      <h1>${h.h1}</h1>
      <p class="lede">${h.lede}</p>
      <div class="hero-actions">
        <a class="btn btn-primary" href="${href(lang, 'contact')}">${t.ui.cta}${icon('arrow')}</a>
        ${arrowLink('#work', h.seeWork)}
      </div>
      <ul class="hero-note">${h.notes.map((n) => `<li>${icon('check')}${n}</li>`).join('')}</ul>
    </div>
    ${bench(t)}
  </div>
</section>

<section class="sec-tight" aria-labelledby="start-h">
  <div class="wrap">
    <h2 id="start-h" class="start-h">${h.start.h}</h2>
    <div class="related start">${h.start.items.map(([b, p, l, to]) => `<a href="${to[0] === '#' ? to : href(lang, to)}"><b>${b}</b><span>${p}</span><span class="textlink">${l}${icon('arrow')}</span></a>`).join('')}</div>
  </div>
</section>

<section class="sec band-white" aria-labelledby="fixes-h">
  <div class="wrap">
    <div class="sec-head"><h2 id="fixes-h">${h.fixesH}</h2><p class="lede">${h.fixesP}</p></div>
    <div class="fixes">${h.fixes.map((f) => `<div class="fix"><span class="ic">${icon(f.icon)}</span><div><h3>${f.was}</h3><p class="fix-a">${icon('arrow')}<span>${f.h}</span></p><p>${f.p}</p></div></div>`).join('')}</div>
  </div>
</section>

<section class="sec" id="services" aria-labelledby="svc-h">
  <div class="wrap">
    <div class="sec-head"><h2 id="svc-h">${h.servicesH}</h2><p class="lede">${h.servicesP}</p></div>
    <div class="bento">${['web', 'systems', 'apps', 'ai', 'training', 'support', 'aicode'].map((id) => {
      const s = t.services[id];
      return `<a class="tile t-${id}" href="${href(lang, id)}">${art(id, t)}<h3>${s.tile}</h3><p>${s.blurb}</p>${s.ticks ? `<ul class="ticks">${s.ticks.map((x) => `<li>${x}</li>`).join('')}</ul>` : ''}<span class="textlink">${s.more}${icon('arrow')}</span></a>`;
    }).join('')}</div>
  </div>
</section>

<section class="sec band-white" aria-labelledby="train-h">
  <div class="wrap train">
    <div>
      <h2 id="train-h">${h.trainH}</h2>
      <p class="lede">${h.trainP}</p>
      <p>${arrowLink(href(lang, 'training'), h.trainMore, 'btn btn-ghost')}</p>
    </div>
    <ul class="train-list">${h.trainList.map(([ic, b, s]) => `<li><span class="ic">${icon(ic)}</span><div><b>${b}</b><span>${s}</span></div></li>`).join('')}</ul>
  </div>
</section>

<section class="sec band-green" id="work" aria-labelledby="work-h">
  <div class="wrap">
    <div class="sec-head"><h2 id="work-h">${h.workH}</h2><p class="lede">${h.workP}</p></div>
    <div class="cases">${CASES.map((id, i) => caseCard(t, lang, id, i % 2 === 1)).join('')}</div>
  </div>
</section>

<section class="sec" id="process" aria-labelledby="proc-h">
  <div class="wrap">
    <div class="sec-head"><h2 id="proc-h">${t.process.h}</h2><p class="lede">${t.process.p}</p></div>
    ${processBlock(t)}
  </div>
</section>

<section class="sec band-white" aria-labelledby="own-h">
  <div class="wrap own">
    <div><h2 id="own-h">${h.ownH}</h2><p class="lede">${h.ownP}</p></div>
    <div class="handover"><div class="handover-head"><b>${h.ownDocH}</b><span>${h.ownDocP}</span></div>
    <ul>${h.own.map(([, b, s]) => `<li><span class="tick">${icon('check')}</span><div><b>${b}</b><span>${s}</span></div></li>`).join('')}</ul></div>
  </div>
</section>

<section class="sec" aria-labelledby="faq-h">
  <div class="wrap">
    <div class="sec-head"><h2 id="faq-h">${h.faqH}</h2></div>
    ${faqBlock(h.faq)}
    <p class="faq-more">${arrowLink(href(lang, 'faq'), t.pages.faq.all)}</p>
  </div>
</section>

${enquiryBand(t, lang)}`;
  return { body, ld: [faqLd(h.faq)] };
}

export function service(t, lang, id) {
  const s = t.services[id];
  const pg = s.page;
  const parent = SUBPAGES[id];
  const crumbsList = [{ route: 'home', label: t.ui.home }, ...(parent ? [{ route: parent, label: t.services[parent].name }] : []), { route: id, label: s.name }];
  // Section backgrounds alternate white / page colour. The optional comparison and steps sections shift the pattern.
  const off = pg.compare ? 1 : 0;
  const extras = pg.extra || [];
  const lastWhite = extras.length ? (extras.length - 1 + off) % 2 === 0 : !!pg.compare;
  const stepsWhite = !lastWhite;
  const faqWhite = pg.steps ? !stepsWhite : false;
  const hasCase = pg.case && !HIDDEN_CASES.has(pg.case);
  const relatedWhite = !!pg.steps && !hasCase && !faqWhite;
  // The comparison comes before the list of what we deliver, or after it with `compareLast`.
  const compare = (band) => (pg.compare ? `<section class="sec${band}" aria-labelledby="cmp-h">
  <div class="wrap">
    <div class="sec-head"><h2 id="cmp-h">${pg.compare.h}</h2>${pg.compare.p ? `<p class="lede">${pg.compare.p}</p>` : ''}</div>
    ${compareTable(pg.compare)}
  </div>
</section>` : '');
  const deliver = (band) => `<section class="sec${band}" aria-labelledby="del-h">
  <div class="wrap">
    <div class="sec-head"><h2 id="del-h">${pg.deliverH}</h2>${pg.deliverP ? `<p class="lede">${pg.deliverP}</p>` : ''}</div>
    <ul class="deliver">${pg.deliver.map(([hh, p]) => `<li><h3>${hh}</h3><p>${p}</p></li>`).join('')}</ul>
  </div>
</section>`;
  const body = `
<section class="page-hero">
  <div class="wrap">
    ${crumbs(t, lang, crumbsList)}
    <div class="page-hero-grid">
      <div>
        <h1>${splitH1(pg.h1)}</h1>
        <p class="lede">${pg.lede}</p>
        <div class="hero-actions"><a class="btn btn-primary" href="${href(lang, 'contact')}#need=${parent || id}">${t.ui.cta}${icon('arrow')}</a>${pg.caseLink && !HIDDEN_CASES.has(pg.caseLink[0]) ? arrowLink(href(lang, pg.caseLink[0]), pg.caseLink[1]) : ''}</div>
      </div>
      ${heroArt(id, t)}
    </div>
  </div>
</section>

<section class="sec-tight band-white" aria-labelledby="fit-h">
  <div class="wrap split">
    <div><h2 id="fit-h">${pg.fitH}</h2></div>
    <ul class="fit">${pg.fit.map((x) => `<li>${icon('check')}<span>${x}</span></li>`).join('')}</ul>
  </div>
</section>

${pg.compareLast ? deliver('') + compare(' band-white') : compare('') + deliver(pg.compare ? ' band-white' : '')}

${extras.map((x, i) => `<section class="sec-tight${(i + off) % 2 === 0 ? ' band-white' : ''}" aria-labelledby="x${i}-h">
  <div class="wrap split">
    <div><h2 id="x${i}-h">${x.h}</h2>${x.p ? `<p class="lede">${x.p}</p>` : ''}</div>
    <div class="prose">${x.list ? `<ul class="facts">${x.list.map(([a, b]) => `<li><span>${a}</span><b>${b}</b></li>`).join('')}</ul>` : ''}${x.body || ''}</div>
  </div>
</section>`).join('\n')}

${pg.steps ? `<section class="sec${stepsWhite ? ' band-white' : ''}" aria-labelledby="steps-h">
  <div class="wrap">
    <div class="sec-head"><h2 id="steps-h">${pg.steps.h}</h2>${pg.steps.p ? `<p class="lede">${pg.steps.p}</p>` : ''}</div>
    ${processBlock(t, pg.steps)}
  </div>
</section>` : ''}

<section class="sec${faqWhite ? ' band-white' : ''}" aria-labelledby="sfaq-h">
  <div class="wrap">
    <div class="sec-head"><h2 id="sfaq-h">${pg.faqH}</h2></div>
    ${faqBlock(pg.faq)}
  </div>
</section>

${hasCase ? `<section class="sec band-green" aria-labelledby="scase-h"><div class="wrap"><div class="sec-head"><h2 id="scase-h">${t.ui.relatedWork}</h2></div><div class="cases">${caseCard(t, lang, pg.case)}</div></div></section>` : ''}

<section class="sec-tight${relatedWhite ? ' band-white' : ''}" aria-labelledby="rel-h">
  <div class="wrap"><div class="sec-head"><h2 id="rel-h">${pg.related.some(isPost) ? t.ui.relatedMixed : t.ui.relatedServices}</h2></div>${related(t, lang, pg.related)}</div>
</section>

${ctaBand(t, lang, parent || id)}`;
  const ld = [
    { '@type': 'Service', name: s.name, serviceType: s.serviceType, description: pg.description, url: abs(lang, id), provider: { '@id': ORIGIN + '/#org' }, areaServed: { '@type': 'Country', name: SITES[langInfo(lang).site].countryName } },
    faqLd(pg.faq),
  ];
  return { body, ld, crumbs: crumbsList };
}

export function workIndex(t, lang) {
  const w = t.pages.work;
  const crumbsList = [{ route: 'home', label: t.ui.home }, { route: 'work', label: w.navLabel }];
  const body = `
<section class="page-hero">
  <div class="wrap">${crumbs(t, lang, crumbsList)}<h1>${w.h1}</h1><p class="lede">${w.lede}</p></div>
</section>
<section class="sec band-green" aria-label="${w.navLabel}"><div class="wrap"><div class="cases">${CASES.map((id, i) => caseCard(t, lang, id, i % 2 === 1)).join('')}</div></div></section>
${ctaBand(t, lang)}`;
  return { body, crumbs: crumbsList };
}

export function caseStudy(t, lang, id) {
  const c = t.cases[id];
  const d = c.detail;
  const crumbsList = [{ route: 'home', label: t.ui.home }, { route: 'work', label: t.pages.work.navLabel }, { route: id, label: c.name }];
  const gallery = id === 'alpha'
    ? `<div class="gallery">${d.gallery.map(([f, cap, alt]) => `<figure>${img(f, alt, 1400, 1050)}<figcaption>${cap}</figcaption></figure>`).join('')}</div>`
    : `<div class="phones" style="border-radius:28px">${d.gallery.map(([f, cap, alt]) => `<div class="phone">${img(f, alt, 540, 1080)}</div>`).join('')}</div>`;
  const body = `
<section class="page-hero">
  <div class="wrap">
    ${crumbs(t, lang, crumbsList)}
    <div class="page-hero-grid">
      <div><h1>${splitH1(d.h1)}</h1><p class="lede">${d.lede}</p><div class="case-copy"><div class="meta">${c.chips.map((x) => `<span class="chip" style="background:var(--mint);color:var(--green-2)">${x}</span>`).join('')}</div></div></div>
      <ul class="facts">${d.facts.map(([a, b]) => `<li><span>${a}</span><b>${b}</b></li>`).join('')}</ul>
    </div>
  </div>
</section>
<section class="sec-tight band-white"><div class="wrap">${gallery}</div></section>
<section class="sec">
  <div class="wrap split">
    <div><h2>${d.storyH}</h2></div>
    <div class="prose">${d.story}</div>
  </div>
</section>
<section class="sec-tight band-white" aria-labelledby="built-h">
  <div class="wrap">
    <div class="sec-head"><h2 id="built-h">${d.builtH}</h2></div>
    <ul class="deliver">${d.built.map(([hh, p]) => `<li><h3>${hh}</h3><p>${p}</p></li>`).join('')}</ul>
  </div>
</section>
<section class="sec-tight">
  <div class="wrap split">
    <div><h2>${d.techH}</h2><p class="lede">${d.techP}</p></div>
    <ul class="facts">${d.tech.map(([a, b]) => `<li><span>${a}</span><b>${b}</b></li>`).join('')}</ul>
  </div>
</section>
<section class="sec-tight band-white"><div class="wrap"><div class="sec-head"><h2>${t.ui.relatedServices}</h2></div>${related(t, lang, d.related)}</div></section>
${ctaBand(t, lang)}`;
  return { body, crumbs: crumbsList };
}

export function about(t, lang) {
  const a = t.pages.about;
  const crumbsList = [{ route: 'home', label: t.ui.home }, { route: 'about', label: a.navLabel }];
  const body = `
<section class="page-hero">
  <div class="wrap">
    ${crumbs(t, lang, crumbsList)}
    <div class="page-hero-grid">
      <div><h1>${a.h1}</h1><p class="lede">${a.lede}</p></div>
      <ul class="facts">${a.facts.map(([k, v]) => `<li><span>${k}</span><b>${v.replace('{email}', `<a href="mailto:${EMAIL}">${EMAIL}</a>`)}</b></li>`).join('')}</ul>
    </div>
  </div>
</section>
<section class="sec band-white" aria-labelledby="team-h">
  <div class="wrap">
    <div class="sec-head"><h2 id="team-h">${a.teamH}</h2><p class="lede">${a.teamP}</p></div>
    <ul class="deliver">${a.team.map(([hh, p]) => `<li><h3>${hh}</h3><p>${p}</p></li>`).join('')}</ul>
  </div>
</section>
<section class="sec" aria-labelledby="how-h">
  <div class="wrap own">
    <div><h2 id="how-h">${a.howH}</h2><p class="lede">${a.howP}</p></div>
    <ul class="own-list">${a.how.map(([ic, b, s]) => `<li><span class="ic">${icon(ic)}</span><b>${b}</b><span>${s}</span></li>`).join('')}</ul>
  </div>
</section>
<section class="sec-tight band-white"><div class="wrap split"><div><h2>${a.nameH}</h2></div><div class="prose"><p>${a.name}</p></div></div></section>
${ctaBand(t, lang)}`;
  return { body, crumbs: crumbsList };
}

export function contact(t, lang) {
  const c = t.pages.contact;
  const crumbsList = [{ route: 'home', label: t.ui.home }, { route: 'contact', label: c.navLabel }];
  const body = `
<section class="page-hero">
  <div class="wrap">${crumbs(t, lang, crumbsList)}<h1>${c.h1}</h1><p class="lede">${c.lede}</p></div>
</section>
${enquiryBand(t, lang, [], 'form')}
<section class="sec" aria-labelledby="next-h">
  <div class="wrap">
    <div class="sec-head"><h2 id="next-h">${c.nextH}</h2></div>
    <ol class="steps three">${c.next.map(([hh, p]) => `<li class="step"><h3>${hh}</h3><p>${p}</p></li>`).join('')}</ol>
  </div>
</section>`;
  return { body, crumbs: crumbsList };
}

const postDate = (lang, iso) => {
  const [y, m, d] = iso.split('-').map(Number);
  return lang === 'en' ? `${d} ${['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'][m - 1]} ${y}` : `${y}年${m}月${d}日`;
};
const timeTag = (lang, iso) => `<time datetime="${iso}">${postDate(lang, iso)}</time>`;

export function blogIndex(t, lang) {
  const b = t.pages.blog;
  const crumbsList = [{ route: 'home', label: t.ui.home }, { route: 'blog', label: b.navLabel }];
  const body = `
<section class="page-hero">
  <div class="wrap">${crumbs(t, lang, crumbsList)}<h1>${b.h1}</h1><p class="lede">${b.lede}</p></div>
</section>
<section class="sec-tight band-white" aria-label="${b.navLabel}">
  <div class="wrap"><ul class="post-list">${POSTS.map((p) => { const a = t.posts[p.id]; return `<li><p class="post-meta"><span>${a.topic}</span>${timeTag(lang, p.date)}</p><div><h2><a href="${href(lang, p.id)}">${a.h1}</a></h2><p>${a.lede}</p></div></li>`; }).join('')}</ul></div>
</section>
${ctaBand(t, lang)}`;
  const ld = [{ '@type': 'Blog', '@id': abs(lang, 'blog') + '#blog', name: strip(b.h1), url: abs(lang, 'blog'), inLanguage: langInfo(lang).htmlLang, publisher: { '@id': ORIGIN + '/#org' }, blogPost: POSTS.map((p) => ({ '@type': 'BlogPosting', headline: t.posts[p.id].h1, url: abs(lang, p.id), datePublished: p.date })) }];
  return { body, ld, crumbs: crumbsList };
}

export function blogPost(t, lang, p) {
  const b = t.pages.blog;
  const a = t.posts[p.id];
  const crumbsList = [{ route: 'home', label: t.ui.home }, { route: 'blog', label: b.navLabel }, { route: p.id, label: a.h1 }];
  const body = `
<article>
  <header class="page-hero post-hero">
    <div class="wrap">${crumbs(t, lang, crumbsList)}<h1>${a.h1}</h1><p class="lede">${a.lede}</p>
      <p class="post-meta"><span>${b.by}</span><span>${b.published} ${timeTag(lang, p.date)}</span>${p.updated !== p.date ? `<span>${b.updated} ${timeTag(lang, p.updated)}</span>` : ''}</p></div>
  </header>
  <div class="sec-tight band-white"><div class="wrap"><div class="prose post">${a.body}</div></div></div>
</article>
<section class="sec-tight" aria-labelledby="rel-h">
  <div class="wrap"><div class="sec-head"><h2 id="rel-h">${b.related}</h2></div>${related(t, lang, p.related)}</div>
</section>
${ctaBand(t, lang, p.need)}`;
  const ld = [{ '@type': 'BlogPosting', headline: a.h1, description: a.description, datePublished: p.date, dateModified: p.updated, inLanguage: langInfo(lang).htmlLang, mainEntityOfPage: abs(lang, p.id), author: { '@id': ORIGIN + '/#org' }, publisher: { '@id': ORIGIN + '/#org' } }];
  return { body, ld, crumbs: crumbsList, article: { date: p.date, updated: p.updated } };
}

// For IT contractors that need a development subcontractor (Hong Kong site only).
export function partners(t, lang) {
  const c = t.pages.partners;
  const crumbsList = [{ route: 'home', label: t.ui.home }, { route: 'partners', label: c.navLabel }];
  const body = `
<section class="page-hero">
  <div class="wrap">
    ${crumbs(t, lang, crumbsList)}
    <div class="page-hero-grid">
      <div><h1>${splitH1(c.h1)}</h1><p class="lede">${c.lede}</p>
        <div class="hero-actions"><a class="btn btn-primary" href="#enquire">${c.cta}${icon('arrow')}</a>${arrowLink(href(lang, 'alpha'), c.caseLink)}</div></div>
      <ul class="facts">${c.facts.map(([k, v]) => `<li><span>${k}</span><b>${v}</b></li>`).join('')}</ul>
    </div>
  </div>
</section>
<section class="sec band-white" aria-labelledby="del-h">
  <div class="wrap">
    <div class="sec-head"><h2 id="del-h">${c.deliverH}</h2><p class="lede">${c.deliverP}</p></div>
    <ul class="deliver">${c.deliver.map(([hh, p]) => `<li><h3>${hh}</h3><p>${p}</p></li>`).join('')}</ul>
  </div>
</section>
<section class="sec" aria-labelledby="split-h">
  <div class="wrap">
    <div class="sec-head"><h2 id="split-h">${c.compare.h}</h2><p class="lede">${c.compare.p}</p></div>
    ${compareTable(c.compare)}
  </div>
</section>
<section class="sec band-green" aria-labelledby="scase-h"><div class="wrap"><div class="sec-head"><h2 id="scase-h">${t.ui.relatedWork}</h2></div><div class="cases">${caseCard(t, lang, 'alpha')}</div></div></section>
<section class="sec" aria-labelledby="sfaq-h">
  <div class="wrap">
    <div class="sec-head"><h2 id="sfaq-h">${c.faqH}</h2></div>
    ${faqBlock(c.faq)}
  </div>
</section>
${enquiryBand(t, lang, [], 'enquire', c.enquiry)}`;
  const ld = [
    { '@type': 'Service', name: c.navLabel, serviceType: c.serviceType, description: c.description, url: abs(lang, 'partners'), provider: { '@id': ORIGIN + '/#org' }, areaServed: { '@type': 'Country', name: SITES[langInfo(lang).site].countryName } },
    faqLd(c.faq),
  ];
  return { body, ld, crumbs: crumbsList };
}

// Every question: the home page's own first, then the groups. Structured data covers the groups only, because the
// home page already marks up its questions.
export function faqPage(t, lang) {
  const f = t.pages.faq;
  const crumbsList = [{ route: 'home', label: t.ui.home }, { route: 'faq', label: f.navLabel }];
  const mail = `<a href="mailto:${EMAIL}">${EMAIL}</a>`;
  const groups = [{ id: 'common', h: f.commonH, items: t.home.faq }, ...f.groups];
  const body = `
<section class="page-hero">
  <div class="wrap">${crumbs(t, lang, crumbsList)}<h1>${f.h1}</h1><p class="lede">${f.lede.replace('{email}', mail)}</p>
    <nav class="faq-nav" aria-label="${f.h1}">${groups.map((g) => `<a href="#${g.id}">${g.h}</a>`).join('')}</nav></div>
</section>
<section class="sec-tight band-white"><div class="wrap">${groups.map((g) => `<div class="split faq-group" id="${g.id}"><div><h2>${g.h}</h2></div>${faqBlock(g.items)}</div>`).join('')}</div></section>
${ctaBand(t, lang)}`;
  return { body, ld: [faqLd(f.groups.flatMap((g) => g.items))], crumbs: crumbsList };
}

export function privacy(t, lang) {
  const p = t.pages.privacy;
  const crumbsList = [{ route: 'home', label: t.ui.home }, { route: 'privacy', label: p.navLabel }];
  const body = `
<section class="page-hero">
  <div class="wrap">${crumbs(t, lang, crumbsList)}<h1>${p.h1}</h1><p class="muted">${p.updated}</p></div>
</section>
<section class="sec-tight band-white"><div class="wrap"><div class="prose">${p.body.replace('{extra}', p.extra || '').replace(/\{email\}/g, `<a href="mailto:${EMAIL}">${EMAIL}</a>`)}</div></div></section>`;
  return { body, crumbs: crumbsList };
}

export function legal(t, lang) {
  const p = t.pages.legal;
  const crumbsList = [{ route: 'home', label: t.ui.home }, { route: 'legal', label: p.navLabel }];
  const body = `
<section class="page-hero">
  <div class="wrap">
    ${crumbs(t, lang, crumbsList)}
    <div class="page-hero-grid">
      <div><h1>${p.h1}</h1><p class="lede">${p.lede}</p><p class="muted">${p.updated}</p></div>
      <ul class="facts">${p.facts.map(([k, v]) => `<li><span>${k}</span><b>${v.replace('{email}', `<a href="mailto:${EMAIL}">${EMAIL}</a>`)}</b></li>`).join('')}</ul>
    </div>
  </div>
</section>
<section class="sec-tight band-white"><div class="wrap"><div class="prose">${p.body.replace(/\{email\}/g, `<a href="mailto:${EMAIL}">${EMAIL}</a>`).replace(/\{route:privacy\}/g, href(lang, 'privacy'))}</div></div></section>`;
  return { body, crumbs: crumbsList };
}
