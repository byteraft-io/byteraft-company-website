// Pieces that several pages use: strip with the button, questions, enquiry form, printed marks.
import { EMAIL, FORM_SERVICES, OWNER, LINE_URL, href } from './config.mjs';
import { esc, br, nobr, strip as plain } from './lib/html.mjs';
import { tick } from './lib/pen.mjs';
import form from './copy/form.mjs';

export const cta = (label, to, cls = '') => `<a class="cta sys${cls ? ' ' + cls : ''}" href="${to}">${label}<span aria-hidden="true">→</span></a>`;
export const serial = (n) => `<p class="no">№ ${[...n].map((c) => `<i>${c}</i>`).join('')}</p>`;
/** The round stamp on sample papers. Its ring says a made-up trading company; it is never a Byteraft mark. */
export const chop = (word, cls = '') => `<svg class="chop${cls ? ' ' + cls : ''}" viewBox="0 0 220 220" aria-hidden="true"><circle cx="110" cy="110" r="104" fill="none" stroke="currentColor" stroke-width="5"/><circle cx="110" cy="110" r="70" fill="none" stroke="currentColor" stroke-width="2.5"/><path id="ring" d="M110 110m-80 0a80 80 0 1 1 160 0a80 80 0 1 1 -160 0" fill="none"/><text font-size="20.5" class="d"><textPath href="#ring" textLength="497" lengthAdjust="spacing">SAMPLE TRADING CO. • HONG KONG • </textPath></text><text class="d" x="110" y="127" font-size="50" text-anchor="middle">${word}</text></svg>`;

/** Four questions, answered in the open: a heading cell and two by two ruled boxes. */
export const ask = (h, items, more, to) => `<section class="ask"><div><h2>${br(h)}</h2><a class="tx" href="${to}">${more}</a></div><ul class="qs">${items.map(([q, a]) => `<li><h3>${br(q)}</h3>${a.startsWith('<') ? a : `<p>${a}</p>`}</li>`).join('')}</ul></section>`;
/** Long lists of questions: printed rows that open. */
export const faq = (items, open = 0) => `<div class="qa">${items.map(([q, a], i) => `<details${i === open ? ' open' : ''}><summary>${br(q)}</summary><div class="a">${a.startsWith('<') ? a : `<p>${a}</p>`}</div></details>`).join('')}</div>`;
export const faqLd = (items) => ({ '@type': 'FAQPage', mainEntity: items.map(([q, a]) => ({ '@type': 'Question', name: plain(nobr(q)), acceptedAnswer: { '@type': 'Answer', text: a.replace(/<(?!\/?(a|p|ul|li|b)\b)[^>]+>/g, '') } })) });

/** The enquiry slip. Without a sending address the finished enquiry is shown with four ways to send it; see form.js. */
export function enquiry(k, { T, title, titleEn, text = {}, services = FORM_SERVICES, names, on = [], level = 'h2', head = '', notes = '' }) {
  const f = { ...T, ...text }; const opt = `<small class="t">${f.optional}</small>`;
  const field = (id, label, input, cls = '') => `<div class="fld${cls ? ' ' + cls : ''}"><label class="lbl" for="f-${id}">${label}</label><div class="in">${input}<p class="err d" id="f-${id}-err" hidden></p></div></div>`;
  const input = (id, type, extra) => `<input id="f-${id}" name="${id}" type="${type}" aria-describedby="f-${id}-err" ${extra}>`;
  const needs = names ? `<div class="fld need" role="group" aria-labelledby="f-need"><span class="lbl" id="f-need">${f.need}<small class="t">${f.many}</small></span><div class="opts">${[...services.map((id) => [id, names[id][0]]), ['unsure', f.unsure]].map(([id, n]) => `<label class="d"><input type="checkbox" name="need" value="${id}" data-label="${esc(n)}"${on.includes(id) ? ' checked' : ''}><span class="box">${tick()}</span>${n}</label>`).join('')}</div></div>` : '';
  const data = { url: OWNER.formUrl, to: EMAIL, lang: k, ...Object.fromEntries(['subject', 'sending', 'sent', 'sentP', 'failed', 'failedP', 'ready', 'readyP', 'copy', 'copied', 'gmail', 'outlook', 'mail', 'edit', 'errName', 'errEmail', 'errMessage', 'lName', 'lOrg', 'lEmail', 'lPhone', 'lNeed', 'none'].map((x) => [x, f[x]])) };
  return `<section class="slipform" id="enquiry"><div class="fhead">${title ? `<p class="ttl">${title}<em>${titleEn}</em></p>` : ''}<${level}>${br(f.h)}</${level}><p>${f.p}</p>${head}</div>
<form class="enq" action="mailto:${EMAIL}" method="post" enctype="text/plain" novalidate data-enquiry='${JSON.stringify(data).replace(/'/g, '&#39;').replace(/</g, '\\u003c')}'>
${field('name', f.name, input('name', 'text', 'autocomplete="name" required'))}
${field('org', f.org + opt, input('org', 'text', 'autocomplete="organization"'))}
${field('email', f.email, input('email', 'email', 'autocomplete="email" inputmode="email" required'))}
${field('phone', f.phone + opt, input('phone', 'tel', 'autocomplete="tel" inputmode="tel"'))}
${needs}
${field('message', f.message, `<textarea id="f-message" name="message" rows="5" aria-describedby="f-message-err" placeholder="${esc(f.hint)}" required></textarea>`, 'msg')}
<p class="trap" aria-hidden="true"><label>Leave this empty<input type="text" name="website" tabindex="-1" autocomplete="off"></label></p>
<div class="send"><p>${OWNER.formUrl ? f.noteSend : f.noteMail}</p><button class="cta sys" type="submit">${OWNER.formUrl ? f.submitSend : f.submitMail}<span aria-hidden="true">→</span></button></div>
</form>
<div class="done" tabindex="-1" hidden></div>${notes}</section>`;
}
export { form };
