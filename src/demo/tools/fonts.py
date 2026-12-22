"""Cuts the fonts down to the characters the pages use, and makes the numerals font.

  python fonts.py <ChironGoRoundTC[wght].ttf> <wanted.json> <folder>

Chiron GoRound TC: github.com/google/fonts, ofl/chirongoroundtc, SIL Open Font Licence 1.1.
The numerals are our own drawing (art/numerals.json).
"""
import json
import os
import sys

from fontTools import subset
from fontTools.fontBuilder import FontBuilder
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from shapely.geometry.polygon import orient
from shapely import affinity

from heat import geometry

source, wanted, folder = sys.argv[1:4]
need = json.load(open(wanted))
have = {}


def cut(key):
    lang, weight = key.split('-')
    chars = set(need[key]) | set(' ')
    if lang == 'en':
        chars |= {chr(c) for c in range(33, 127)} | set('’‘“”°½¾…')
    else:
        chars |= set('0123456789、。，：；！？「」（）')
    f = TTFont(source)
    o = subset.Options()
    o.layout_features = ['kern', 'ccmp', 'locl', 'mark']
    o.hinting = False
    o.notdef_outline = True
    o.name_IDs = [0, 1, 2, 3, 4, 5, 6, 13, 14]
    s = subset.Subsetter(o)
    s.populate(unicodes=[ord(c) for c in chars])
    s.subset(f)
    f = instantiateVariableFont(f, {'wght': int(weight)}, updateFontNames=False)
    got = set(map(chr, f.getBestCmap()))
    f.flavor = 'woff2'
    path = os.path.join(folder, f'round-{key}.woff2')
    f.save(path)
    have[key] = ''.join(sorted(got - {' '}))
    print(f'round-{key}: {len(got)} characters, {os.path.getsize(path) / 1024:.1f} KB')
    lost = chars - got
    if lost:
        print('  not in the typeface:', ''.join(sorted(lost)))


def numerals():
    data = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '../art/numerals.json')))
    order, cmap, glyphs, metrics = ['.notdef', 'space'], {32: 'space'}, {}, {'.notdef': (400, 0), 'space': (190, 0)}
    empty = TTGlyphPen(None).glyph()
    glyphs['.notdef'] = glyphs['space'] = empty
    side = 17
    for ch, g in data['glyphs'].items():
        name = f'n{ord(ch):04X}'
        lead = g.get('x', 0)
        shape = geometry({'d': g['d'], 'stroke': g['s']})
        shape = affinity.scale(shape, 1, -1, origin=(0, 0))
        shape = affinity.translate(shape, side + g['s'] / 2 + lead, 625).simplify(.45)
        pen = TTGlyphPen(None)
        for poly in getattr(shape, 'geoms', [shape]):
            poly = orient(poly, -1)
            for ring in [poly.exterior, *poly.interiors]:
                pts = [(round(x), round(y)) for x, y in ring.coords[:-1]]
                pen.moveTo(pts[0])
                for p in pts[1:]:
                    pen.lineTo(p)
                pen.closePath()
        order.append(name)
        cmap[ord(ch)] = name
        glyphs[name] = pen.glyph()
        metrics[name] = (round(g['w'] + g['s'] + 2 * side), glyphs[name].xMin if hasattr(glyphs[name], 'xMin') else side)
    fb = FontBuilder(1000, isTTF=True)
    fb.setupGlyphOrder(order)
    fb.setupCharacterMap(cmap)
    fb.setupGlyf(glyphs)
    fb.setupHorizontalMetrics({k: (w, fb.font['glyf'][k].xMin if fb.font['glyf'][k].numberOfContours else 0) for k, (w, _) in metrics.items()})
    fb.setupHorizontalHeader(ascent=970, descent=-210)
    fb.setupNameTable({'familyName': 'Twenty-Four Numerals', 'styleName': 'Regular'})
    fb.setupOS2(sTypoAscender=970, sTypoDescender=-210, sTypoLineGap=0, usWinAscent=970, usWinDescent=210, sCapHeight=700, sxHeight=500)
    fb.setupPost()
    fb.font.flavor = 'woff2'
    path = os.path.join(folder, 'numerals.woff2')
    fb.save(path)
    have['num'] = ''.join(data['glyphs'])
    print(f"numerals: {len(data['glyphs'])} characters, {os.path.getsize(path) / 1024:.1f} KB")


for k in sorted(need):
    if k != 'num':
        cut(k)
numerals()
json.dump(have, open(os.path.join(folder, 'have.json'), 'w'), ensure_ascii=False, indent=1, sort_keys=True)
