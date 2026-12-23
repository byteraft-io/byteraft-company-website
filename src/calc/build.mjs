// A small calculator inside an article. The build prints it with the answer for the usual case, so it can be read without
// JavaScript; run.mjs works it out again when an answer is changed. The sums live beside the article (posts/NN/calc.mjs).
import { br, esc } from '../lib/html.mjs';
import { calcRows, calcSay } from './view.mjs';

const head = (w) => `${br(w.label)}${w.small ? `<small class="r">${w.small}</small>` : ''}`;
const step = (f, w) => `<div class="cq"><label class="b" for="calc-${f.id}">${head(w)}</label><div class="cst"><button type="button" class="n" data-by="-1" aria-label="${w.less}">\u2212</button><input id="calc-${f.id}" name="calc-${f.id}" type="text" inputmode="numeric" autocomplete="off" data-min="${f.min}" data-max="${f.max}" data-step="${f.step || 1}" value="${f.value.toLocaleString('en-US')}"><button type="button" class="n" data-by="1" aria-label="${w.more}">+</button></div></div>`;
const pick = (f, w) => `<fieldset class="cq"><legend class="b">${head(w)}</legend><div class="cpk">${f.options.map((o) => `<label><input type="radio" name="calc-${f.id}" value="${o}"${o === f.value ? ' checked' : ''}><span class="b">${w.options[o]}</span></label>`).join('')}</div></fieldset>`;
export function calcHtml({ fields, result }, w) {
  const r = result(Object.fromEntries(fields.map((f) => [f.id, f.value])), w.out);
  return `<section class="calc" data-calc="${esc(JSON.stringify(w.out))}" aria-label="${w.name}"><h3>${br(w.h)}</h3>
<form class="cin">${fields.map((f) => (f.options ? pick : step)(f, w.fields[f.id])).join('')}</form>
<table><thead><tr>${w.cols.map((c) => `<th scope="col" class="r">${c}</th>`).join('')}</tr></thead><tbody>${calcRows(r.rows)}</tbody></table>
<p class="csay">${calcSay(r.say)}</p><p class="cnote">${w.note}</p><p class="sr clive" role="status"></p></section>`;
}
