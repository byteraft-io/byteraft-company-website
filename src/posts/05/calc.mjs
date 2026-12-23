// What a shop pays Shopify and SHOPLINE in a month, plan and payment fees together. Customers who do not pay by card pay by FPS.
// Prices as printed on the makers' Hong Kong pages on 23 December 2026: change them here and in the article together.
export const fields = [{ id: 'sales', min: 10000, max: 500000, value: 50000, step: 10000 }, { id: 'order', min: 50, max: 2000, value: 400, step: 50 }, { id: 'card', options: ['all', 'most', 'half', 'few', 'none'], value: 'half' }];
const SHARE = { all: 1, most: .8, half: .5, few: .2, none: 0 };
const SHOPIFY = [['Basic', 229, .033, .02], ['Grow', 649, .032, .01], ['Advanced', 2790, .031, .006]]; // plan, HK$ a month, card rate, Shopify's cut when another company takes the payment
const near = (n) => { const s = n < 10000 ? 100 : 500; return Math.floor(n / s + .5) * s; };
export function sums({ sales: T, order: A, card }) {
  const c = SHARE[card], w = 1 - c, n = T / A; const least = (list) => list.reduce((a, b) => (b[1] < a[1] ? b : a));
  const cards = (rate) => c * T * rate + c * n * 2.35;
  const paid = least(SHOPIFY.map(([p, fee, rate, cut]) => [p, fee + cards(rate) + w * T * (.015 + cut) + w * n * 2])); // FPS through Airwallex: 1.5% + HK$2
  const hand = least(SHOPIFY.map(([p, fee, rate]) => [p, fee + cards(rate)])); // the owner looks for each transfer in the bank
  const line = least([[0, 499 + .008 * T + cards(.0299) + w * T * .015], [1, 1234 + cards(.0299) + w * T * .015]]); // 0.8% is waived from the second plan up
  return { paid: [paid[0], near(paid[1])], hand: [hand[0], near(hand[1])], line: [line[0], near(line[1])], fps: Math.floor(w * n + .5), all: c === 1 };
}
export function result(v, W) {
  const s = sums(v); const money = (n) => 'HK$' + n.toLocaleString('en-US'); const [S, H, L] = [s.paid[1], s.hand[1], s.line[1]];
  const fill = (t) => t.replace('{T}', money(v.sales)).replace('{S}', money(S)).replace('{L}', money(L)).replace('{H}', money(H)).replace('{d}', money(Math.abs(S - L))).replace('{n}', s.fps.toLocaleString('en-US'));
  const about = (n) => `${W.about} ${money(n)}`; const line = [`SHOPLINE ${W.plans[s.line[0]]}`, about(L)];
  return {
    rows: s.all ? [[`Shopify ${s.paid[0]}`, about(S)], line] : [[W.rows.paid.replace('{p}', s.paid[0]), about(S)], [W.rows.hand.replace('{p}', s.hand[0]), about(H)], line],
    say: [fill(S === L ? W.say.same : S < L ? W.say.shopify : W.say.shopline), ...(s.all ? [] : [fill(W.say.hand)]), ...(s.paid[0] === 'Basic' ? [W.say.basic] : []), W.say.end],
  };
}
