/* Cuts the fonts again. Needed when the words change and the build says characters are missing. Needs uv.
   node src/demo/tools/fonts.mjs <ChironGoRoundTC[wght].ttf, from github.com/google/fonts, ofl/chirongoroundtc> */
import { execFileSync } from 'node:child_process';
import { writeFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { render } from '../build.mjs';
import { wanted } from '../fonts/fonts.mjs';

const here = dirname(fileURLToPath(import.meta.url));
if (!process.argv[2]) { console.error('Which font file? node src/demo/tools/fonts.mjs <ChironGoRoundTC[wght].ttf>'); process.exit(1); }
const list = join(mkdtempSync(join(tmpdir(), 'fonts-')), 'wanted.json');
writeFileSync(list, JSON.stringify(wanted(render({}))));
const packages = ['fonttools[woff]', 'shapely', 'numpy', 'scipy', 'contourpy', 'pillow'].flatMap((p) => ['--with', p]);
process.stdout.write(execFileSync('uv', ['run', '--quiet', '--no-project', ...packages, 'python', '-B', join(here, 'fonts.py'), resolve(process.argv[2]), list, join(here, '../fonts')]));
