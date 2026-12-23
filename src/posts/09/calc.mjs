// Three WhatsApp platforms for a team and its volume: the platform's fee and the message charges apart, in Hong Kong dollars a month.
// Fees paid yearly and each platform's own message rates for Hong Kong numbers, read on 23 December 2026: change them here and in the
// article together. The first 1,000 replies a month are free; five replies are counted for each conversation.
export const fields = [{ id: 'people', min: 1, max: 10, value: 5 }, { id: 'chats', min: 100, max: 5000, value: 800, step: 100 }, { id: 'promo', min: 0, max: 5000, value: 500, step: 100 }];
const US = 7.8, SG = 6; const near = (n) => { const s = n < 10000 ? 100 : 500; return Math.floor(n / s + .5) * s; };
export function sums({ people: p, chats: c, promo: m }) {
  const n = Math.max(0, 5 * c - 1000), more = Math.max(0, p - 5); const row = (name, plan, fee, reply, push, open = false) => { const F = near(fee), G = near((n * reply + m * push) * US); return { name, plan, F, G, T: F + G, R: near(n * reply * US), open }; };
  return [
    m ? row('respond.io', 'Growth', (c <= 1000 ? 159 : c <= 2500 ? 239 : 319) * US, .026, .0732) : row('respond.io', 'Starter', (79 + 12 * more) * US, .026, .0732),
    p <= 3 ? row('WATI', 'Growth', 119 * SG, .0312, .0878) : row('WATI', 'Pro', (329 + 35 * more) * SG, .0312, .0878),
    p <= 3 && c <= 500 ? row('SleekFlow', 'Pro', 1199, .026, .08418) : row('SleekFlow', 'Premium', 2499, .026, .08418, p > 5 || c > 1000),
  ];
}
export function result(v, W) {
  const list = sums(v), money = (n) => 'HK$' + n.toLocaleString('en-US'), num = (n) => n.toLocaleString('en-US'); const sum = (r, n) => (r.open ? W.open : W.about).replace('{x}', money(n));
  const known = list.filter((r) => !r.open), low = Math.min(...known.map((r) => r.T)), best = known.filter((r) => r.T === low), A = best[0];
  const fill = (t) => t.replace('{p}', v.people).replace('{people}', v.people === 1 ? W.one : W.many.replace('{p}', v.people)).replace('{c}', num(v.chats)).replace('{promo}', (v.promo ? W.promo : W.none).replace('{m}', num(v.promo))).replace('{A}', A.name).replace('{B}', best[1] ? best[1].name : '').replace('{T}', money(low)).replace('{F}', money(A.F)).replace('{G}', money(A.G)).replace('{R}', money(A.R));
  return {
    rows: list.map((r) => [`${r.name} ${r.plan}<small class="r">${W.split.replace('{F}', r.open || !W.bare ? sum(r, r.F) : money(r.F)).replace('{G}', W.bare ? money(r.G) : W.about.replace('{x}', money(r.G)))}</small>`, sum(r, r.T)]),
    say: [fill(best[1] ? W.say.two : W.say.low), fill(A.G ? W.say.parts : W.say.fee), ...(A.R ? [fill(W.say.reply)] : []), ...(v.people <= 5 && !v.promo ? [W.say.free] : []), ...((v.people === 6 || v.people === 7) && !v.promo ? [W.say.meta] : []), ...(v.people > 5 || v.chats > 1000 ? [W.say.more] : [])],
  };
}
