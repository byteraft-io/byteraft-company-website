/* Recalculates art/lines.json. Needed only when a drawing or a first screen changes. Needs uv. */
import { execFileSync } from 'node:child_process';
import { writeFileSync, readFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { jobs } from '../art/heroes.mjs';
const here = dirname(fileURLToPath(import.meta.url)); const dir = mkdtempSync(join(tmpdir(), 'lines-'));
const all = jobs(); const only = process.argv.slice(2); const pick = only.length ? Object.fromEntries(Object.entries(all).filter(([k]) => only.some((o) => k.startsWith(o)))) : all;
writeFileSync(join(dir, 'jobs.json'), JSON.stringify(pick));
process.stdout.write(execFileSync('uv', ['run', '--quiet', '--no-project', ...['numpy', 'scipy', 'contourpy', 'shapely', 'pillow', 'fonttools'].flatMap((p) => ['--with', p]), 'python', '-B', join(here, 'heat.py'), join(dir, 'jobs.json'), join(dir, 'lines.json')]));
const file = join(here, '../art/lines.json'); let old = {}; try { old = JSON.parse(readFileSync(file, 'utf8')); } catch { /* first run */ }
const merged = { ...(only.length ? old : {}), ...JSON.parse(readFileSync(join(dir, 'lines.json'), 'utf8')) };
writeFileSync(file, JSON.stringify(merged, null, 1) + '\n');
