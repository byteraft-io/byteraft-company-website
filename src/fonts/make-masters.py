#!/usr/bin/env python3
"""Dev-only: cuts the original fonts (30 to 50 MB each, not in this repo) down to the master files in this folder.
The build then takes a few hundred characters from the masters for each page (see fonts.py). Run it again only to
change a weight or to add characters that no master has:

  uv run --with 'fonttools[woff]' python src/fonts/make-masters.py <folder with the original fonts> [names of masters, or all]

Originals, all under the SIL Open Font License 1.1:
  ChironSungHK.ttf, ChironHeiHK.ttf, OldStandard-*.ttf, CourierPrime-Bold.ttf   github.com/google/fonts (ofl/...)
  ChenYuluoyan.ttf                                                              github.com/Chenyu-otf/chenyuluoyan_thin
  NotoSerifCJK-*.ttc, NotoSansCJK-Bold.ttc                                      github.com/notofonts/noto-cjk
"""
import sys, os, glob
from concurrent.futures import ProcessPoolExecutor
from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

HERE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.dirname(HERE)
ORIG = sys.argv[1] if len(sys.argv) > 1 else '.'
ONLY = sys.argv[2:]
NOTO = '/usr/share/fonts/noto-cjk/'

def codec(name, rows, cols):
    out = set()
    for a in rows:
        for b in cols:
            try: out.add(bytes([a, b]).decode(name))
            except UnicodeDecodeError: pass
    return out
BIG5 = codec('big5', range(0xA4, 0xC7), list(range(0x40, 0x7F)) + list(range(0xA1, 0xFF)))  # the 5,401 common characters
GB = codec('gb2312', range(0xB0, 0xD8), range(0xA1, 0xFF))                                   # the 3,755 common characters
HK = set('裏着衞綫麪麵峯羣牀啲嘅咗喺佢嗰冇俾嚟唔咁哋嘢睇攞搵晒噉吖啦喇㗎啱掂揸揀孖邨埗涌滘舖汎癌焗飩雲吞杧菓仔咭冚諗瞓')
PUNCT = set('，。、；：？！「」『』（）《》〈〉…—・％＋－＝／×→←↑↓№～·　')
LATIN = {chr(c) for c in range(0x20, 0x7F)} | set('’‘“”–—…·•→←×÷éà№©±°½£€¥✓')
used = set()
for f in glob.glob(SRC + '/**/*', recursive=True):
    if f.endswith(('.mjs', '.json', '.md', '.txt', '.html')) and '/fonts/' not in f: used |= set(open(f, encoding='utf8').read())
used = {c for c in used if ord(c) > 0x2E7F}
WIDE = set('“”‘’')  # Simplified Chinese writes its quotation marks as wide as a character

JOBS = [  # file, original, face in a collection, weight to fix, characters, new family name
    ('sung-900', 'ChironSungHK.ttf', None, 900, BIG5 | HK | PUNCT | used, None),
    ('sung-600', 'ChironSungHK.ttf', None, 600, BIG5 | HK | PUNCT | used, None),
    ('hei-700', 'ChironHeiHK.ttf', None, 700, BIG5 | HK | PUNCT | LATIN | used, None),
    ('pen', 'ChenYuluoyan.ttf', None, None, BIG5 | HK | PUNCT | LATIN | used, 'Byteraft Pen'),
    ('std-400', 'OldStandard-Regular.ttf', None, None, LATIN, None),
    ('std-700', 'OldStandard-Bold.ttf', None, None, LATIN, None),
    ('print-700', 'CourierPrime-Bold.ttf', None, None, LATIN, None),
    ('serif-tc-900', NOTO + 'NotoSerifCJK-Black.ttc', 'Noto Serif CJK TC', None, BIG5 | PUNCT | used, None),
    ('serif-tc-600', NOTO + 'NotoSerifCJK-SemiBold.ttc', 'Noto Serif CJK TC', None, BIG5 | PUNCT | used, None),
    ('sans-tc-700', NOTO + 'NotoSansCJK-Bold.ttc', 'Noto Sans CJK TC', None, BIG5 | PUNCT | LATIN | used, None),
    ('serif-sc-900', NOTO + 'NotoSerifCJK-Black.ttc', 'Noto Serif CJK SC', None, GB | PUNCT | WIDE | used, None),
    ('serif-sc-600', NOTO + 'NotoSerifCJK-SemiBold.ttc', 'Noto Serif CJK SC', None, GB | PUNCT | WIDE | used, None),
    ('sans-sc-700', NOTO + 'NotoSansCJK-Bold.ttc', 'Noto Sans CJK SC', None, GB | PUNCT | LATIN | used, None),
]

def face(path, family):
    if not family: return TTFont(path, lazy=True)
    from fontTools.ttLib import TTCollection
    for i in range(len(TTCollection(path, lazy=True).fonts)):
        f = TTFont(path, fontNumber=i, lazy=True)
        if family in {str(n) for n in f['name'].names if n.nameID in (1, 16)}: return f
    raise SystemExit(f'{family} is not in {path}')

def run(job):
    name, file, family, weight, chars, rename = job
    f = face(file if file.startswith('/') else os.path.join(ORIG, file), family)
    o = subset.Options(); o.layout_features = ['kern', 'liga', 'ccmp', 'mark']; o.hinting = False; o.desubroutinize = True
    o.name_IDs = [0, 1, 2, 3, 4, 5, 6, 13, 14]; o.notdef_outline = True
    o.drop_tables += ['DSIG', 'MERG', 'meta'] + ([] if weight else ['STAT'])
    s = subset.Subsetter(o); s.populate(unicodes=[ord(c) for c in chars]); s.subset(f)
    if weight: f = instancer.instantiateVariableFont(f, {'wght': weight}, inplace=False)
    if rename:  # the licence reserves the original name, so a cut-down copy must carry another one
        ps = rename.replace(' ', '')
        for n in list(f['name'].names):
            v = {1: rename, 3: ps + '-1', 4: rename, 6: ps + '-Regular'}.get(n.nameID)
            if v: f['name'].setName(v, n.nameID, n.platformID, n.platEncID, n.langID)
        f['name'].names = [n for n in f['name'].names if n.nameID not in (16, 17)]
    f.flavor = 'woff2'; out = os.path.join(HERE, name + '.woff2'); f.save(out)
    have = set(TTFont(out).getBestCmap()); miss = ''.join(sorted(c for c in chars if ord(c) not in have))
    return f'{name:14} {len(have):5} characters {os.path.getsize(out) // 1024:5} KB   missing {len(miss)}: {miss[:60]}'

if __name__ == '__main__':
    with ProcessPoolExecutor(13) as ex:
        for r in ex.map(run, [j for j in JOBS if not ONLY or j[0] in ONLY]): print(r, flush=True)
