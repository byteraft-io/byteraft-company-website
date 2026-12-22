#!/usr/bin/env python3
"""Cuts the master fonts down to the characters a page uses. build.mjs calls it once with every job on standard input:
  [{"master": "sung-900", "chars": "...", "upem": 1000, "alts": {"箱": 2}, "out": "/path/file.woff2"}]
`down` adds the measures for vertical type. `upem` redraws the letters on a coarser grid (small text does not need a fine one, and the file is a fifth smaller).
`alts` is for the handwriting: a character that is written twice on a page gets a second drawing, a third a third, so
no two look the same. They are ordinary alternates (features ss01 to ss05): the text itself stays real text."""
import sys, os, json, math, random, copy, io
from concurrent.futures import ProcessPoolExecutor
from fontTools import subset
from fontTools.ttLib import TTFont, newTable
from fontTools.ttLib.scaleUpem import scale_upem
from fontTools.ttLib.tables._g_l_y_f import Glyph
from fontTools.ttLib.tables.ttProgram import Program
from fontTools.feaLib.builder import addOpenTypeFeaturesFromString

HERE = os.path.dirname(os.path.abspath(__file__))
CACHE = os.path.join(HERE, '.cache')

def master(name):  # unpacked copy of the master, so that hundreds of jobs do not each unpack a megabyte
    src = os.path.join(HERE, name + '.woff2'); dst = os.path.join(CACHE, name + '.ttf')
    if not os.path.exists(dst) or os.path.getmtime(dst) < os.path.getmtime(src):
        f = TTFont(src); f.flavor = None; tmp = dst + '.' + str(os.getpid()); f.save(tmp); os.replace(tmp, dst)
    return dst

def redraw(glyf, name, seed, em):
    """The same character, written again: a slow bend, a little slant, a little size."""
    r = random.Random(seed); xy, ends, flags = glyf[name].getCoordinates(glyf)[:3]
    if not len(xy): return None
    a = [r.uniform(.010, .021) * em * r.choice((-1, 1)) for _ in range(4)]; w = [r.uniform(.55, 1.15) * em for _ in range(4)]; p = [r.uniform(0, 6.283) for _ in range(4)]
    slant, sx, sy, dy = r.uniform(-.075, .075), r.uniform(.94, 1.06), r.uniform(.94, 1.05), r.uniform(-.02, .02) * em
    cx = sum(x for x, _ in xy) / len(xy); cy = sum(y for _, y in xy) / len(xy); out = []
    for x, y in xy:
        u = x + a[0] * math.sin(y / w[0] * 6.283 + p[0]) + a[1] * math.sin(x / w[1] * 6.283 + p[1])
        v = y + a[2] * math.sin(x / w[2] * 6.283 + p[2]) + a[3] * math.sin(y / w[3] * 6.283 + p[3])
        out.append((round(cx + (u - cx) * sx + (v - cy) * slant), round(cy + (v - cy) * sy + dy)))
    g = Glyph(); g.numberOfContours = len(ends); g.endPtsOfContours = list(ends); g.flags = flags
    from fontTools.ttLib.tables._g_l_y_f import GlyphCoordinates
    g.coordinates = GlyphCoordinates(out); g.program = Program(); g.program.fromBytecode(b''); g.recalcBounds(glyf); return g

def upright(f, em):
    """Headings that run down the page: one em for every character, in every browser. The originals leave it out."""
    v, m = newTable('vhea'), newTable('vmtx'); glyf = f['glyf']; top = round(.88 * em)
    v.tableVersion, v.ascent, v.descent, v.lineGap, v.advanceHeightMax, v.yMaxExtent, v.numberOfVMetrics = 0x00010000, em // 2, -(em // 2), 0, em, em, 1
    v.minTopSideBearing = v.minBottomSideBearing = v.caretSlopeRise = v.caretOffset = v.metricDataFormat = 0; v.caretSlopeRun = 1
    v.reserved1 = v.reserved2 = v.reserved3 = v.reserved4 = 0
    m.metrics = {n: (em, top - (getattr(glyf[n], 'yMax', 0) if glyf[n].numberOfContours else 0)) for n in f.getGlyphOrder()}
    f['vhea'], f['vmtx'] = v, m

def run(job):
    f = TTFont(master(job['master']), lazy=True); em = f['head'].unitsPerEm
    o = subset.Options(); o.layout_features = [] if job.get('alts') is not None else ['kern', 'liga', 'ccmp', 'mark']
    o.hinting = False; o.name_IDs = [0, 13, 14]; o.notdef_outline = False; o.glyph_names = False
    o.drop_tables += ['BASE', 'GDEF', 'STAT', 'gasp', 'DSIG'] + ([] if job.get('down') else ['vhea', 'vmtx', 'VORG'])
    s = subset.Subsetter(o); s.populate(unicodes=[ord(c) for c in job['chars']]); s.subset(f)
    cmap = f.getBestCmap(); miss = [c for c in job['chars'] if ord(c) not in cmap]
    if job.get('alts'):
        glyf, hmtx, order, sub = f['glyf'], f['hmtx'], list(f.getGlyphOrder()), {}
        for c, n in sorted(job['alts'].items()):
            if ord(c) not in cmap: continue
            base = cmap[ord(c)]
            for k in range(1, n + 1):
                g = redraw(glyf, base, ord(c) * 31 + k, em)
                if g is None: continue
                name = f'{base}.v{k}'; order.append(name); glyf.glyphs[name] = g; hmtx.metrics[name] = (hmtx.metrics[base][0], g.xMin); sub.setdefault(k, []).append((base, name))
        f.setGlyphOrder(order); glyf.glyphOrder = order; f['maxp'].numGlyphs = len(order)
        addOpenTypeFeaturesFromString(f, '\n'.join(f'feature ss{k:02d} {{ ' + ' '.join(f'sub {a} by {b};' for a, b in v) + f' }} ss{k:02d};' for k, v in sorted(sub.items())))
    if job.get('down') and 'vmtx' not in f: upright(f, em)
    if job.get('upem') and job['upem'] != em: scale_upem(f, job['upem'])
    f.flavor = 'woff2'; tmp = job['out'] + '.tmp'; f.save(tmp); os.replace(tmp, job['out'])
    return [job['out'], os.path.getsize(job['out']), ''.join(miss)]

if __name__ == '__main__':
    jobs = json.load(sys.stdin); os.makedirs(CACHE, exist_ok=True)
    import logging; logging.disable(logging.WARNING)
    for m in {j['master'] for j in jobs}: master(m)
    if len(jobs) < 4: print(json.dumps([run(j) for j in jobs]))
    else:
        with ProcessPoolExecutor() as ex: print(json.dumps(list(ex.map(run, jobs, chunksize=2))))
