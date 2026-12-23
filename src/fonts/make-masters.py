#!/usr/bin/env python3
"""Dev-only: cuts the original fonts (10 to 18 MB each, not in this repo) down to the master files in this folder.
The build then takes the few hundred characters of each page from the masters (see subset.py). Run it again only to
change a weight or to add characters that no master has:

  uv run --with 'fonttools[woff]' python src/fonts/make-masters.py <folder with the original fonts> [names of masters]

Originals, all under the SIL Open Font License 1.1, from github.com/google/fonts (ofl/...):
  NotoSansHK.ttf, NotoSansTC.ttf, NotoSansSC.ttf (variable), Instrument.ttf (Instrument Sans, variable)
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

def codec(name, rows, cols):
    out = set()
    for a in rows:
        for b in cols:
            try: out.add(bytes([a, b]).decode(name))
            except UnicodeDecodeError: pass
    return out
BIG5 = codec('big5', range(0xA4, 0xC7), list(range(0x40, 0x7F)) + list(range(0xA1, 0xFF)))  # the 5,401 common characters
GB = codec('gb2312', range(0xB0, 0xF8), range(0xA1, 0xFF))                                   # all 6,763 characters of the standard
HK = set('裏着衞綫麪麵峯羣牀啲嘅咗喺佢嗰冇俾嚟唔咁哋嘢睇攞搵晒噉吖啦喇㗎啱掂揸揀孖邨埗涌滘舖汎癌焗飩雲吞杧菓仔咭冚諗瞓爭'
         '滙囉咩咪啖啩喎喐喼嗌嗱嗮嘈嘥噃噏噚嚿囖埞屙嬲孻廁慳戇扽抌拎拃挼掟掹揈揼搣搲摷撳撻攰枱梘氹煲燶甩畀瘀瞌砵碌窿笪篋紥綑罅脷腍膶臊艔衰褸詏豉踎蹺躝軚醃鈎鎅閂靚餸骹髀鰂鱲鷄鹹黐栢鏍邏滷燉籮')
PUNCT = set('，。、；：？！「」『』（）《》〈〉…·　｜％＋－＝／×→←↑↓№')
LATIN = {chr(c) for c in range(0x20, 0x7F)} | set('\u00a0’‘“”–—…·•×÷−éà©±°½£€¥™')
WIDE = set('“”‘’')  # Simplified Chinese writes its quotation marks as wide as a character
used = set()
for f in glob.glob(SRC + '/**/*', recursive=True):
    if f.endswith(('.mjs', '.json', '.md', '.txt', '.html')) and '/fonts/' not in f: used |= set(open(f, encoding='utf8').read())
used = {c for c in used if ord(c) > 0x2E7F}

JOBS = [(f'{n}-{w}', f, w, base) for n, f, base in (('hk', 'NotoSansHK.ttf', BIG5 | HK | PUNCT | used), ('tc', 'NotoSansTC.ttf', BIG5 | PUNCT | used), ('sc', 'NotoSansSC.ttf', GB | PUNCT | WIDE | used)) for w in (400, 600)]
JOBS.append(('latin', 'Instrument.ttf', None, LATIN))  # one variable file with every weight from 400 to 700

def soften(f):
    """Instrument Sans pulls a full stop or comma so far under its neighbours that 4.1 reads as 41 and server.js as serverjs."""
    dots = {'period', 'comma'}
    def less(v):
        if v is not None and getattr(v, 'XAdvance', 0): v.XAdvance = round(v.XAdvance * .3); v.XAdvDevice = None
    for lookup in f['GPOS'].table.LookupList.Lookup:
        for st in lookup.SubTable:
            st = getattr(st, 'ExtSubTable', st)
            if st.LookupType != 2: continue
            if st.Format == 1:
                for a, ps in zip(st.Coverage.glyphs, st.PairSet):
                    for r in ps.PairValueRecord:
                        if a in dots or r.SecondGlyph in dots: less(r.Value1)
            else:
                first = {st.ClassDef1.classDefs.get(g, 0) for g in dots if g in st.Coverage.glyphs}; second = {st.ClassDef2.classDefs.get(g, 0) for g in dots} - {0}
                for i, c1 in enumerate(st.Class1Record):
                    for j, c2 in enumerate(c1.Class2Record):
                        if i in first or j in second: less(c2.Value1)

def make(job):
    name, file, weight, chars = job
    f = TTFont(os.path.join(ORIG, file))
    f = instancer.instantiateVariableFont(f, {'wght': weight} if weight else {'wdth': 100}, inplace=True)
    o = subset.Options(); o.layout_features = ['kern', 'liga', 'ccmp', 'mark', 'tnum'] if name == 'latin' else ['kern', 'ccmp']
    o.hinting = False; o.name_IDs = [0, 1, 2, 13, 14]; o.notdef_outline = False; o.glyph_names = False
    o.drop_tables += ['BASE', 'GDEF', 'STAT', 'gasp', 'DSIG', 'vhea', 'vmtx', 'VORG', 'meta', 'MVAR' if weight else 'meta']
    if name == 'latin': soften(f)
    s = subset.Subsetter(o); s.populate(unicodes=[ord(c) for c in chars]); s.subset(f)
    f.flavor = 'woff2'; out = os.path.join(HERE, name + '.woff2'); f.save(out)
    have = set(TTFont(out).getBestCmap()); miss = ''.join(sorted(c for c in chars if ord(c) not in have))
    return f'{name}: {len(have)} characters, {os.path.getsize(out) // 1024} KB, missing {miss[:80]!r}'

if __name__ == '__main__':
    with ProcessPoolExecutor() as ex:
        for line in ex.map(make, [j for j in JOBS if not ONLY or j[0] in ONLY]): print(line)
