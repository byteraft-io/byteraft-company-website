// What it takes to match a month's payments to their orders, and what each hour saved costs if a service confirms them instead.
// Rates and wages as printed on the official pages on 23 December 2026: change them here and in the article together.
export const fields = [{ id: 'orders', min: 50, max: 2000, value: 300, step: 50 }, { id: 'amount', min: 50, max: 3000, value: 400, step: 50 }, { id: 'card', min: 0, max: 10, value: 3 }, { id: 'payme', min: 0, max: 10, value: 2 }, { id: 'minutes', min: 1, max: 15, value: 3 }];
export const most = { payme: (v) => 10 - v.card }; // ten customers in all; whoever is left pays by FPS
const near = (n) => { const s = n < 10000 ? 10 : 100; return n > 0 ? Math.max(10, Math.floor(n / s + .5) * s) : 0; }; const tenth = (h) => Math.floor(h * 10 + .5) / 10;
export function sums({ orders: n, amount: A, card: c, payme, minutes: m }) {
  const p = Math.min(payme, 10 - c), f = 10 - c - p; const [Nf, Np, Nc] = [f, p, c].map((x) => (n * x) / 10); const N = Nf + Np;
  const H = tenth((N * m) / 60), Hf = tenth((Nf * m) / 60); const Fp = near(Np * A * .012), Fc = near(Nc * (A * .034 + 2.35)); // PayMe's phone app 1.2%; Stripe, local card 3.4% + HK$2.35
  return { f, p, c, n, N, H, rows: [[Nf, 0, Hf], [Np, Fp, tenth(H - Hf)], [Nc, Fc, 0]], F: Fp + Fc,
    X: near(Nf * (A * .015 + 2) + Np * (A * .003 + 2)), R: N ? Math.floor(((f * .015 + p * .003) * A + (f + p) * 2) / (((f + p) * m) / 60) + .5) : 0 }; // Airwallex: 1.5% + HK$2 a payment, FPS or PayMe; PayMe's app already takes 1.2%
}
export function result(v, W) {
  const s = sums(v); const num = (x) => x.toLocaleString('en-US'), money = (x) => (x ? W.about : '{x}').replace('{x}', `HK$${num(x)}`), hours = (h) => (h === 1 ? W.hour : W.hours).replace('{h}', num(h));
  const fill = (t) => t.replace('{N}', num(s.N)).replace('{H}', hours(s.H)).replace('{X}', num(s.X)).replace(/\{R\}/g, num(s.R)).replace('{F}', num(s.F)); const dots = (x) => (x ? `<i class="ten" style="width:${x * 10}px"></i>` : '');
  return {
    rows: [...[s.f, s.p, s.c].map((x, i) => [W.rows[i] + dots(x), num(s.rows[i][0]), money(s.rows[i][1]), hours(s.rows[i][2])]), [W.rows[3], num(s.n), money(s.F), hours(s.H)]],
    say: s.N ? [fill(W.say.work), fill(W.say.service), fill(s.R <= 43 ? W.say.low : s.R <= 85 ? W.say.between : W.say.high)] : [fill(W.say.none)], // HK$43.1: the minimum wage; HK$85.7: the median hourly wage
  };
}
