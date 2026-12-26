// Pieces that several pages use: buttons, section headings, tables, questions, articles, pictures, the enquiry form.
import { existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { EMAIL, MENU, OWNER, href } from './config.mjs';
import { esc, br, nobr, strip as plain } from './lib/html.mjs';
import { ar, flat } from './layout.mjs';
import form from './copy/form.mjs';

export { ar, form };
export const cta = (label, to, cls = '') => `<a class="btn${cls ? ' ' + cls : ''}" href="${to}">${label}${cls === 'g' ? '' : ' ' + ar}</a>`;
export const more = (label, to) => `<a class="tl" href="${to}">${label} ${ar}</a>`;
/** A section heading, with one sentence beside it. */
export const sh = (h, p = '') => `<div class="sh"><h2>${br(h)}</h2>${p ? `<p>${p}</p>` : ''}</div>`;
/** Terms with their explanation, under rules. */
export const list = (rows, cls = 'li') => `<dl class="${cls}">${rows.map(([a, b]) => `<div><dt class="b">${br(a)}</dt><dd>${b}</dd></div>`).join('')}</dl>`;
export const cols = (rows, n) => `<ul class="co" style="--n:${n}">${rows.map(([a, b]) => `<li><h3>${br(a)}</h3><p>${b}</p></li>`).join('')}</ul>`;
/** A comparison. The first column names the row; `up` is the column that is lit. On a phone every row becomes a block. */
export const table = (heads, rows, { up = -1, label = '', cls = '' } = {}) => `<table class="tb${cls ? ' ' + cls : ''}"${label ? ` aria-label="${label}"` : ''}><thead><tr>${heads.map((h, i) => `<th scope="col"${i === up ? ' class="up"' : ''}>${h ? (h.includes('|') ? br(h) : h) : '<span class="sr">·</span>'}</th>`).join('')}</tr></thead><tbody>
${rows.map((r) => `<tr>${r.map((x, i) => (i ? `<td${heads[i] ? ` data-h="${esc(plain(nobr(heads[i].replace(/<span class="tag">.*?<\/span>/, ''))))}"` : ''}${i === up ? ' class="up"' : ''}>${x}</td>` : `<td><b>${br(x)}</b></td>`)).join('')}</tr>`).join('\n')}</tbody></table>`;

/* ---------- pictures ---------- */
const PIC = join(dirname(dirname(fileURLToPath(import.meta.url))), 'assets/pic'); const SHORT = { 'zh-Hant': 'zh', en: 'en', 'zh-Hans': 'hans', 'zh-TW': 'tw' };
/** The address of a picture: the one with the screens in this language, or else the Hong Kong one. */
export const src = (name, k) => { const own = `${name}-${SHORT[k]}.webp`; return '/assets/pic/' + (existsSync(join(PIC, own)) ? own : existsSync(join(PIC, `${name}-zh.webp`)) ? `${name}-zh.webp` : `${name}.webp`); };
/** The same with a smaller file for small screens, where the studio has made one. sw is the width of the smaller file. */
export const set = (name, k, w, sw = 960) => { const f = src(name, k); const s = f.replace('.webp', '-s.webp'); return existsSync(join(PIC, s.slice(12))) ? ` srcset="${s} ${sw}w, ${f} ${w}w"` : ''; };
export const img = (name, k, alt, w, h, attrs = 'loading="lazy" decoding="async"', sizes = '(max-width:999px) 450px, 920px') => { const s = set(name, k, w); return `<img src="${src(name, k)}"${s ? `${s} sizes="${sizes}"` : ''} width="${w}" height="${h}" alt="${esc(alt)}" ${attrs}>`; };

/* ---------- questions and articles ---------- */
/** A question breaks after its commas first. */
export const ask = (q) => br(/[\u3400-\u9fff]/.test(q) ? q.replace(/，(?!\|)/g, '，|') : q);
export const qa = (items, open = 0) => `<div class="qa">${items.map(([q, a], i) => `<details${i === open ? ' open' : ''}><summary>${ask(q)}</summary><div class="a">${a.startsWith('<') && !a.startsWith('<a') ? a : `<p>${a}</p>`}</div></details>`).join('')}</div>`;
export const faq = (h, items, label, to) => `<section class="sc"><div class="w fq"><div><h2>${br(h)}</h2>${label ? more(label, to) : ''}</div>${qa(items)}</div></section>`;
export const faqLd = (items) => ({ '@type': 'FAQPage', mainEntity: items.map(([q, a]) => ({ '@type': 'Question', name: plain(nobr(q)), acceptedAnswer: { '@type': 'Answer', text: a.replace(/<(?!\/?(a|p|ul|li|b)\b)[^>]+>/g, '') } })) });
/** Rows of articles, by our own planning numbers. Only those that are published are printed. */
export const rows = ({ k, posts }, nos, n = 4) => { const own = nos.map((no) => posts.find((x) => x.no === no)).filter((x) => x && !x.soon).slice(0, n); return own.length ? `<ul class="bl">${own.map((x) => `<li><a href="${href(k, 'blog')}${x.slug}/"><em>${x.topicName}</em><div><h3>${br(x.title)}</h3><p>${x.short}</p></div>${ar}</a></li>`).join('')}</ul>` : ''; };

/* ---------- the enquiry form ---------- */
/** Puts the promised reply time (config.mjs, OWNER.reply) into a sentence that says we reply by email. */
export const soon = (k, s) => { const r = OWNER.reply[k]; return r ? s.replace('以電郵回覆', `在${r}內以電郵回覆`).replace('以邮件回复', `在${r}内以邮件回复`).replace('reply by email', `reply by email within ${r}`).replace(/以 Email 回覆|以電子郵件回覆/, (m) => `在 ${r}內${m}`) : s; };
/** Without a sending address the finished enquiry is shown with four ways to send it; see form.js. The form has no address of
    its own: method="dialog" outside a dialog does nothing, so nothing typed ever ends up in the page address, and a mailto:
    action would count as mixed content on https. Without scripts the email address stands there instead. */
export function enquiry(k, { T, text = {}, names, services = MENU.flatMap(flat).map((x) => x.id), on = '', level = 'h2', after = '' }) {
  const f = { ...T, ...text }; f.p = soon(k, f.p); f.sentP = soon(k, f.sentP);
  const opt = `<small class="r">${f.optional}</small>`;
  const field = (id, label, control) => `<div class="fd"><label class="b" for="f-${id}">${label}</label>${control}<p class="err" id="f-${id}-err" hidden></p></div>`;
  const input = (id, type, extra) => `<input id="f-${id}" name="${id}" type="${type}" aria-describedby="f-${id}-err" ${extra}>`;
  const data = { url: OWNER.formUrl, fields: OWNER.formFields, to: EMAIL, lang: k, ...Object.fromEntries(['subject', 'sending', 'sent', 'sentP', 'failed', 'failedP', 'ready', 'readyP', 'copy', 'copied', 'gmail', 'outlook', 'mail', 'edit', 'errName', 'errEmail', 'errMessage', 'lName', 'lOrg', 'lEmail', 'lPhone', 'lNeed', 'none'].map((x) => [x, f[x]])) };
  return `<section class="con" id="enquiry"><div class="w"><div><${level}>${br(f.h)}</${level}><p class="ld">${f.p}</p><a class="ml" href="mailto:${EMAIL}">${EMAIL}</a>${after}</div>
<div><noscript><p class="ld">${f.noScript.replace('{email}', `<a class="tx" href="mailto:${EMAIL}">${EMAIL}</a>`)}</p></noscript>
<form class="enq" method="dialog" novalidate data-enquiry='${JSON.stringify(data).replace(/'/g, '&#39;').replace(/</g, '\\u003c')}'>
<div class="fr">${field('name', f.name, input('name', 'text', 'autocomplete="name" required'))}${field('email', f.email, input('email', 'email', 'autocomplete="email" inputmode="email" required'))}</div>
<div class="fr">${field('org', f.org + opt, input('org', 'text', 'autocomplete="organization"'))}${field('phone', f.phone + opt, input('phone', 'tel', 'autocomplete="tel" inputmode="tel"'))}</div>
${names ? `<div class="fd"><label class="b" for="f-need">${f.need}</label><select id="f-need" name="need"><option value="">${f.unsure}</option>${services.map((id) => `<option value="${id}"${id === on ? ' selected' : ''}>${esc(names[id][0])}</option>`).join('')}</select></div>` : ''}
${field('message', f.message, `<textarea id="f-message" name="message" rows="4" aria-describedby="f-message-err" placeholder="${esc(f.hint)}" required></textarea>`)}
<p class="trap" aria-hidden="true"><label>Leave this empty<input type="text" name="extra" tabindex="-1" autocomplete="off"></label></p>
<button class="btn" type="submit">${OWNER.formUrl ? f.submitSend : f.submitMail} ${ar}</button><p class="nt">${OWNER.formUrl ? f.noteSend.replace('{privacy}', `<a class="tx" href="${href(k, 'privacy')}">${f.privacy}</a>`) : f.noteMail}</p>
</form><div class="done" tabindex="-1" hidden></div></div></div></section>`;
}
