// The way of a question, drawn like the map above a train door: three checks on the AI's line, and the colleague's line that only begins where a question is handed over.
import { br, esc } from '../../lib/html.mjs';

const F = {
  'zh-Hant': { h: '一條問題的去向', ai: 'AI', staff: '同事', yes: '是', no: '不是', none: '沒有', has: '有', start: '客人發問',
    ask: ['想找真人？', '屬於表內|的情況？', '公司資料|有答案？'], end: 'AI 自己|答完', then: ['客人即時讀到|誰在幾點前<span class="s">回覆</span>', '同事收到便條', '同事答完，|才交還 AI'], quiet: 'AI 停止回覆',
    alt: '一條問題的去向，畫成兩條並排的路線。AI 的路線由客人發問開始，先看是否想找真人，再看是否屬於表內的情況，最後才看公司資料有沒有答案，三站都不用轉，才由 AI 自己答完。任何一站要轉，問題便轉到同事的路線：客人即時讀到誰在幾點前回覆，同事收到便條，AI 停止回覆，同事答完才交還 AI。' },
  en: { h: 'Where a question goes', ai: 'AI', staff: 'Colleague', yes: 'Yes', no: 'No', none: 'No', has: 'Yes', start: 'A question|arrives',
    ask: ['Wants a|person?', 'A case from|the table?', 'Answer in|your material?'], end: 'The AI|answers', then: ['Customer told|who replies,|by when', 'Colleague|gets a note', 'Finishes, then|hands back|to AI'], quiet: 'AI stays silent',
    alt: 'The path of a question, drawn as two lines side by side. On the AI line a question arrives, then come three checks: does the customer want a person, is it a case from the table, and is there an answer in your material? Only if none of them calls for a hand-over does the AI answer. From any of the three, the question can change to the colleague’s line: the customer is told who replies and by when, a colleague gets a note, the AI stays silent, and the colleague finishes before handing back.' },
};
// one row of the map: words on the left, a piece of the AI's line, what stands between the lines, a piece of the colleague's line, words on the right.
// The pieces: st = starts here, go = runs through, on = a stop, in = the question arrives from the AI's line, end = last stop.
const row = (l, a, x, p, r) => `<span class="hv-l">${l}</span><i class="hv-a" data-k="${a}"></i>${x}${p.startsWith('<') ? p : `<i class="hv-p" data-k="${p}"></i>`}<span class="hv-r b">${r}</span>`;
const over = (w) => `<span class="hv-x b">${w}</span>`, down = (w) => `<span class="hv-d">${w}</span>`, gap = '<span></span>';
export const figs = { path: (t) => `<figure class="hv"><h3>${t.h}</h3><div class="hv-g" role="img" aria-label="${esc(t.alt)}">${[
  `${gap}<b class="hv-t hv-n">${t.ai}</b>${gap}${gap}${gap}`,
  row(br(t.start), 'st', gap, `<b class="hv-t">${t.staff}</b>`, ''),
  row(br(t.ask[0]), 'go on', over(t.yes), 'in', ''), row('', 'go', down(t.no), 'go', ''),
  row(br(t.ask[1]), 'go on', over(t.yes), 'in go', ''), row('', 'go', down(t.no), 'go', ''),
  row(br(t.ask[2]), 'go on', over(t.none), 'in go', ''), row('', 'go', down(t.has), 'go', ''),
  row(br(t.end), 'end', gap, 'go on', br(t.then[0])),
  row('', '', gap, 'go on', `${br(t.then[1])}<small class="r">${t.quiet}</small>`),
  row('', '', gap, 'end', br(t.then[2])),
].join('')}</div></figure>` };
export const words = Object.fromEntries(['zh-Hant', 'en'].map((k) => [k, { figs: { path: F[k] } }]));
export const css = `.hv{background:var(--sf);border-radius:18px;padding:30px 34px 32px}.hv h3{margin-bottom:14px!important}.hv-g{--w:26px;display:grid;grid-template-columns:minmax(0,1fr) var(--w) 120px var(--w) minmax(0,1fr);font-size:17px;line-height:1.4}.hv-l,.hv-r{align-self:center;padding:11px 12px}.hv-l{text-align:right}.hv-l:empty,.hv-r:empty{padding:0}.txt .hv-r small{display:block;font-size:16px;color:inherit}
.hv-t{justify-self:center;align-self:end;margin-bottom:4px;border-radius:99px;padding:3px 14px;font-size:15px;line-height:1.5;white-space:nowrap;background:#ff5a36;color:#12161e}.hv-n{margin-bottom:2px;background:#12161e;color:#fff}.hv-a,.hv-p{position:relative;min-height:34px;color:#12161e}.hv-p{color:#ff5a36}
.hv [data-k~=go]::before,.hv [data-k=st]::before,.hv [data-k=end]::before{content:"";position:absolute;left:calc(50% - 3px);width:6px;top:0;bottom:0;background:currentColor}.hv [data-k=st]::before{top:50%}.hv [data-k=end]::before{bottom:50%}.hv [data-k~=on]::after,.hv [data-k=st]::after,.hv [data-k=end]::after{content:"";position:absolute;z-index:1;left:calc(50% - 12px);top:calc(50% - 12px);width:24px;height:24px;box-sizing:border-box;border:6px solid;border-radius:50%;background:#fff}.hv [data-k=st]::after,.hv [data-k=end]::after{background:currentColor}
.hv [data-k~=in]::after{content:"";position:absolute;left:-1px;right:calc(50% - 3px);top:calc(50% - 3px);bottom:0;border:solid;border-width:6px 6px 0 0;border-top-right-radius:14px}.hv-x{position:relative;display:grid;place-items:center;padding-bottom:34px;font-size:16px}.hv-x::after{content:"";position:absolute;left:-13px;right:0;top:calc(50% - 3px);height:6px;background:#ff5a36}.hv-d{align-self:center;padding-left:8px;font-size:15px;color:#4d535d}
@media(max-width:700px){.hv{padding:24px 14px}.hv-g{--w:24px;grid-template-columns:minmax(0,1fr) var(--w) 36px var(--w) minmax(0,1.35fr);font-size:15px}.hv-l{padding:10px 4px 10px 0}.hv-r{padding:10px 0 10px 6px}.txt .hv-r small,.hv-x,.hv-d,:lang(en) .hv-g{font-size:14px}.hv-d{padding-left:3px}.hv-t{font-size:14px;padding:3px 11px}}@media(max-width:360px){.hv-g{--w:22px;grid-template-columns:minmax(0,1fr) var(--w) 30px var(--w) minmax(0,1.38fr);font-size:14px}:lang(en) .hv-g{font-size:13px}.hv-l{padding-right:1px}.hv-r{padding-left:4px}.hv-d{padding-left:0}:lang(en) .hv-t{font-size:13px;padding:3px 9px}:lang(en) .hv-t:not(.hv-n){position:relative;left:9px}}`;
