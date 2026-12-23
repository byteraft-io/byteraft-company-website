// Web fonts. Latin letters come from one small file with every weight. Chinese is cut for every page: its files hold only the
// characters it prints. The words that are on every page of a language (header, menu, footer) sit in shared files, so the
// second page a visitor opens loads much less. File names come from their contents: an unchanged page keeps its files.
import { readFileSync, existsSync, readdirSync, rmSync, mkdirSync, copyFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { join } from 'node:path';
import { fontText } from './html.mjs';

// Every region writes some characters in its own way: Noto Sans HK, TC and SC. Role -> [master, grid]; small text can use a
// coarse grid, nobody can see the difference at 20 px and the file is a fifth smaller.
const set = (n) => ({ b: [`${n}-600`, 1000], r: [`${n}-400`, 500] });
const SETS = { 'zh-Hant': set('hk'), en: set('hk'), 'zh-Hans': set('sc'), 'zh-TW': set('tc') };
// Each weight has its own family name (styles.css: --fb and --fr). Safari looks through every weight of a family before it
// tries the next family, so with one shared name it would print some characters in the wrong weight.
const WEIGHT = { b: 600, r: 400 };
const latin = (c) => c.codePointAt(0) < 0x250 || '’‘“”•–…™€−'.includes(c);

export function fontBook(root, dir = join(root, 'assets/fonts')) {
  const src = join(root, 'src/fonts'); mkdirSync(dir, { recursive: true });
  const salt = readFileSync(join(src, 'subset.py'), 'utf8');
  const jobs = new Map(); const used = new Set(['latin.woff2']); const core = {}; const sums = {};
  const sum = (m) => (sums[m] ||= createHash('sha256').update(readFileSync(join(src, m + '.woff2'))).digest('hex')); // a master that changed gives new files
  const job = (role, [master, upem], chars) => {
    const text = [...chars].sort().join(''); if (!text) return null;
    const name = `${role}-${createHash('sha256').update(JSON.stringify([master, sum(master), upem, text, salt])).digest('hex').slice(0, 10)}.woff2`;
    used.add(name); if (!existsSync(join(dir, name))) jobs.set(name, { master, upem, chars: text, out: join(dir, name) });
    return name;
  };
  const pick = (set) => new Set([...set].filter((c) => !latin(c)));
  const face = (family, weight, file, range = '') => `@font-face{font-family:${family};font-weight:${weight};font-display:swap;src:url(/assets/fonts/${file}) format("woff2")${range}}`;
  for (const f of ['OFL.txt', 'latin.woff2']) copyFileSync(join(src, f), join(dir, f));

  return {
    /** The shared files of one language, from the parts that every page has. */
    shared(key, html) {
      const t = fontText(html); core[key] = { css: '', has: {} };
      for (const role of ['b', 'r']) {
        const s = pick(t[role]); core[key].has[role] = s; const own = new Set(s);
        // 简, on the button to the Simplified site: the Hong Kong and Taiwan fonts do not have it
        if (key !== 'zh-Hans' && own.delete('简')) core[key].css += face('Quo', WEIGHT[role], job(role, SETS['zh-Hans'][role], new Set('简')), ';unicode-range:U+7B80');
        const f = job(role, SETS[key][role], own); if (f) core[key].css += face(role.toUpperCase() + 'c', WEIGHT[role], f); }
    },
    /** Styles and preloads for one page. */
    page(key, html) {
      core[key] ||= { css: '', has: {} }; const t = fontText(html); let css = core[key].css; const first = ['latin.woff2'];
      for (const role of ['b', 'r']) {
        const f = job(role, SETS[key][role], new Set([...pick(t[role])].filter((c) => !(core[key].has[role] || new Set()).has(c)))); if (!f) continue;
        css += face(role.toUpperCase() + 'p', WEIGHT[role], f); if (role === 'b') first.push(f);
      }
      // Simplified Chinese writes “ ” as wide as a character: these two come from the Chinese font, not from the Latin one
      if (key === 'zh-Hans') for (const role of ['b', 'r']) if (t[role].has('“') || t[role].has('”')) css += face('Quo', WEIGHT[role], job(role, SETS[key][role], new Set('“”')), ';unicode-range:U+201C-201D');
      return { css, preload: first };
    },
    /** Cut the files that do not exist yet and drop the ones no page uses any more. */
    finish(all = true) {
      const list = [...jobs.values()]; const note = `${used.size} font files, ${list.length} new`;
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
