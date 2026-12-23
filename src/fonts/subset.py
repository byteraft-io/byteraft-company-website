#!/usr/bin/env python3
"""Cuts the master fonts down to the characters a page uses. build.mjs calls it once with every job on standard input:
  [{"master": "hk-600", "chars": "...", "upem": 1000, "out": "/path/file.woff2"}]
`upem` redraws the letters on a coarser grid: small text does not need a fine one, and the file is a fifth smaller."""
import sys, os, json
from concurrent.futures import ProcessPoolExecutor
from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.ttLib.scaleUpem import scale_upem

HERE = os.path.dirname(os.path.abspath(__file__))
CACHE = os.path.join(HERE, '.cache')

def master(name):  # unpacked copy of the master, so that hundreds of jobs do not each unpack a megabyte
    src = os.path.join(HERE, name + '.woff2'); dst = os.path.join(CACHE, name + '.ttf')
    if not os.path.exists(dst) or os.path.getmtime(dst) < os.path.getmtime(src):
        f = TTFont(src); f.flavor = None; tmp = dst + '.' + str(os.getpid()); f.save(tmp); os.replace(tmp, dst)
    return dst

def run(job):
    f = TTFont(master(job['master']), lazy=True); em = f['head'].unitsPerEm
    o = subset.Options(); o.layout_features = ['kern', 'ccmp']; o.hinting = False; o.name_IDs = [0, 13, 14]; o.notdef_outline = False; o.glyph_names = False
    o.drop_tables += ['BASE', 'GDEF', 'STAT', 'gasp', 'DSIG', 'vhea', 'vmtx', 'VORG']
    s = subset.Subsetter(o); s.populate(unicodes=[ord(c) for c in job['chars']]); s.subset(f)
    cmap = f.getBestCmap(); miss = [c for c in job['chars'] if ord(c) not in cmap]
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
