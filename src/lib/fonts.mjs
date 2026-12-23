// Web fonts. Every page gets files that hold only the characters it prints. The words that are on every page of a
// language (header, menu, footer) sit in shared files, so the second page a visitor opens loads much less.
// File names come from their contents: an unchanged page keeps its files and costs the build nothing.
import { readFileSync, writeFileSync, existsSync, readdirSync, rmSync, mkdirSync, copyFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { execFileSync, spawnSync } from 'node:child_process';
import { join } from 'node:path';
import { fontText } from './html.mjs';

// role -> [master font, grid]. Small text can use a coarse grid: nobody can see the difference at 20 px.
const HK = { d: ['sung-900', 1000], t: ['sung-600', 256], s: ['hei-700', 500], p: ['pen', 512] };
const SETS = {
  'zh-Hant': HK, en: HK,
  'zh-Hans': { d: ['serif-sc-900', 1000], t: ['serif-sc-600', 256], s: ['sans-sc-700', 500], p: ['pen', 512] },
  'zh-TW': { d: ['serif-tc-900', 1000], t: ['serif-tc-600', 256], s: ['sans-tc-700', 500], p: ['pen', 512] },
};
// Each weight has its own family name. Safari looks through every weight of a family before it tries the next family,
// so with one shared name it would print some characters in the wrong weight.
const FAMILY = { d: ['Ming9', 900], t: ['Ming6', 600], s: ['Hei', 700], p: ['Pen', 400] };
const latin = (c) => c.codePointAt(0) < 0x250 || '№’‘“”•–€™→←'.includes(c);

export function fontBook(root, dir = join(root, 'assets/fonts')) {
  const src = join(root, 'src/fonts');
  mkdirSync(dir, { recursive: true });
  const salt = readFileSync(join(src, 'subset.py'), 'utf8');
  const jobs = new Map(); const used = new Set(); const core = {}; const sums = {};
  const sum = (m) => (sums[m] ||= createHash('sha256').update(readFileSync(join(src, m + '.woff2'))).digest('hex')); // a master that changed gives new files
  const job = (role, [master, upem], chars, alts) => {
    const text = [...chars].sort().join(''); if (!text) return null;
    const a = role === 'p' ? Object.fromEntries(Object.entries(alts).sort()) : undefined;
    const name = `${role}-${createHash('sha256').update(JSON.stringify([master, sum(master), upem, text, a, salt])).digest('hex').slice(0, 10)}.woff2`;
    used.add(name); if (!existsSync(join(dir, name))) jobs.set(name, { master, upem, chars: text, alts: a, down: role === 'd', out: join(dir, name) });
    return name;
  };
  const pick = (role, set) => new Set([...set].filter((c) => (role === 's' || role === 'p') || !latin(c)));
  const face = (fam, w, file) => `@font-face{font-family:${fam};font-weight:${w};font-display:swap;src:url(/assets/fonts/${file}) format("woff2")}`;
  copyFileSync(join(src, 'OFL.txt'), join(dir, 'OFL.txt'));
  for (const f of ['std-400', 'std-700', 'print-700']) { copyFileSync(join(src, f + '.woff2'), join(dir, f + '.woff2')); used.add(f + '.woff2'); }

  return {
    /** The shared files of one language, from the parts that every page has. */
    shared(key, html) {
      const t = fontText(html); core[key] = { css: '', has: {} };
      for (const role of ['d', 't', 's']) { const set = pick(role, t[role]); core[key].has[role] = set; const f = job(role, SETS[key][role], set, {}); if (f) core[key].css += face(FAMILY[role][0] + 'C', FAMILY[role][1], f); }
    },
    /** Styles and preloads for one page. */
    page(key, html) {
      core[key] ||= { css: '', has: {} }; const t = fontText(html); let css = core[key].css; const first = [];
      for (const role of ['d', 't', 's', 'p']) {
        const set = new Set([...pick(role, t[role])].filter((c) => !(core[key].has[role] || new Set()).has(c)));
        const f = job(role, SETS[key][role], set, t.alts); if (!f) continue;
        css += face(role === 'p' ? 'Pen' : FAMILY[role][0] + 'P', FAMILY[role][1], f); if (role === 'd' || role === 'p') first.push(f);
      }
      if (t.m.size) css += face('Print', 700, 'print-700.woff2');
      // Simplified Chinese writes “ ” as wide as a character: these two come from the Chinese font, not from the Latin one
      if (key === 'zh-Hans') for (const [role, w] of [['d', 900], ['t', 600]]) if (t[role].has('“') || t[role].has('”')) css += face('Quo', w, job(role, SETS[key][role], new Set('“”'), {})).replace(/}$/, ';unicode-range:U+201C-201D}');
      return { css, preload: first };
    },
    /** Cut the files that do not exist yet and drop the ones no page uses any more. */
    finish(all = true) {
      const list = [...jobs.values()]; let note = `${used.size} font files, ${list.length} new`;
      if (list.length) {
        const run = spawnSync('uv', ['run', '--quiet', '--no-project', '--with', 'fonttools[woff]', 'python', join(src, 'subset.py')], { input: JSON.stringify(list), maxBuffer: 1 << 28 });
        if (run.status !== 0) { console.warn(`! ${list.length} font files could not be made (needs uv): new characters fall back to system fonts.\n${run.stderr || run.error}`); return note; }
        const miss = new Map(); for (const [f, , m] of JSON.parse(run.stdout)) for (const c of m) miss.set(c, (miss.get(c) || new Set()).add(f.split('/').pop()));
        for (const [c, f] of miss) console.warn(`! no master font has "${c}" (${[...f].slice(0, 3).join(', ')})`);
      }
      if (all) for (const f of readdirSync(dir)) if (f.endsWith('.woff2') && !used.has(f)) rmSync(join(dir, f));
      return note;
    },
  };
}
