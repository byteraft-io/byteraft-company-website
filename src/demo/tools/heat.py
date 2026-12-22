"""Works out the cold lines behind every drawing.

A cold shape (24 degrees) stands on cold ground below a hot ceiling (33 degrees). The steady heat between
them is solved on a grid, and each line is the band between two temperatures, so it swells in open space
and thins where it is squeezed. Writes smooth SVG paths.

  python heat.py jobs.json lines.json

A job: domain [x, y, width, height], cell, ground, ceiling, cold [shape], hot [shape], bands [[low, high]],
digits (decimals kept), error (how far a curve may stray), extend (how far lines run on past both sides).
A shape: d (SVG path), optional stroke (width of a round pen), scale, at [x, y], round (radius for soft corners).
"""
import json
import sys

import contourpy
import numpy as np
from fontTools.pens.recordingPen import RecordingPen
from fontTools.svgLib.path import parse_path
from PIL import Image, ImageDraw
from scipy import ndimage, sparse
from scipy.sparse.linalg import spsolve
from shapely import affinity
from shapely.geometry import LineString, Polygon
from shapely.ops import unary_union


def flatten(d, n=24):
    """SVG path to lists of points."""
    pen = RecordingPen()
    parse_path(d, pen)
    out, cur, last = [], [], None
    for op, a in pen.value:
        if op == 'moveTo':
            if len(cur) > 1:
                out.append((cur, False))
            cur = [a[0]]
            last = a[0]
        elif op == 'lineTo':
            cur.append(a[0])
            last = a[0]
        elif op in ('curveTo', 'qCurveTo'):
            p = np.array([last, *a], float)
            if op == 'qCurveTo' and len(p) == 3:
                p = np.array([p[0], p[0] + 2 / 3 * (p[1] - p[0]), p[2] + 2 / 3 * (p[1] - p[2]), p[2]])
            for t in np.linspace(0, 1, n + 1)[1:]:
                cur.append(tuple((1 - t) ** 3 * p[0] + 3 * (1 - t) ** 2 * t * p[1] + 3 * (1 - t) * t * t * p[2] + t ** 3 * p[3]))
            last = a[-1]
        elif op in ('closePath', 'endPath'):
            if len(cur) > 1:
                out.append((cur, op == 'closePath'))
            cur = []
    if len(cur) > 1:
        out.append((cur, False))
    return out


def geometry(shape):
    parts = flatten(shape['d'])
    if shape.get('stroke'):
        g = unary_union([LineString(p + ([p[0]] if closed else [])).buffer(shape['stroke'] / 2, quad_segs=24) for p, closed in parts])
    else:
        g = unary_union([Polygon(p).buffer(0) for p, _ in parts if len(p) > 2])
    if shape.get('round'):
        r = shape['round']
        g = g.buffer(r).buffer(-2 * r).buffer(r)
    k = shape.get('s', 1)
    return affinity.translate(affinity.scale(g, k, k, origin=(0, 0)), *shape.get('at', (0, 0)))


def mask(g, x0, y0, w, h, r):
    im = Image.new('L', (w, h), 0)
    d = ImageDraw.Draw(im)
    for p in getattr(g, 'geoms', [g]):
        if p.is_empty:
            continue
        d.polygon([((x - x0) / r, (y - y0) / r) for x, y in p.exterior.coords], fill=255)
        for i in p.interiors:
            d.polygon([((x - x0) / r, (y - y0) / r) for x, y in i.coords], fill=0)
    return np.array(im) > 127


def solve(job):
    r = job.get('cell', 3)
    x0, y0, w, h = job['domain']
    W, H = int(w / r), int(h / r)
    X, Y = x0 + (np.arange(W) + .5) * r, y0 + (np.arange(H) + .5) * r
    cold, hot = np.zeros((H, W), bool), np.zeros((H, W), bool)
    if 'ground' in job:
        cold |= (Y >= job['ground'])[:, None]
    for s in job.get('cold', []):
        cold |= mask(geometry(s), x0, y0, W, H, r)
    if 'ceiling' in job:
        hot |= (Y <= job['ceiling'])[:, None]
    if job.get('frame'):  # the four sides are hot: for a shape in the middle of nowhere
        hot[0] = hot[-1] = True
        hot[:, 0] = hot[:, -1] = True
    for s in job.get('hot', []):
        hot |= mask(geometry(s), x0, y0, W, H, r)
    hot &= ~cold
    free = ~cold & ~hot
    index = -np.ones((H, W), int)
    n = int(free.sum())
    index[free] = np.arange(n)
    yy, xx = np.nonzero(free)
    me = index[yy, xx]
    rows, cols, b, diag = [], [], np.zeros(n), np.zeros(n)
    for dy, dx in ((1, 0), (-1, 0), (0, 1), (0, -1)):
        a, c = yy + dy, xx + dx
        ok = (a >= 0) & (a < H) & (c >= 0) & (c < W)
        m = me[ok]
        np.add.at(diag, m, 1)
        q = index[a[ok], c[ok]]
        rows.append(m[q >= 0])
        cols.append(q[q >= 0])
        np.add.at(b, m[hot[a[ok], c[ok]]], 1.)
    rows, cols = np.concatenate(rows), np.concatenate(cols)
    A = sparse.csc_matrix((np.r_[-np.ones(len(rows)), diag], (np.r_[rows, np.arange(n)], np.r_[cols, np.arange(n)])), shape=(n, n))
    F = np.zeros((H, W))
    F[free] = spsolve(A, b)
    F[hot] = 1
    return X, Y, F, r


def fit(points, err):
    """Points to a few cubic curves (Schneider's method)."""
    def unit(v):
        m = np.linalg.norm(v)
        return v / m if m else v

    def at(c, t):
        t = t[:, None]
        return (1 - t) ** 3 * c[0] + 3 * (1 - t) ** 2 * t * c[1] + 3 * (1 - t) * t * t * c[2] + t ** 3 * c[3]

    def curve(p, u, t1, t2):
        b0, b1, b2, b3 = (1 - u) ** 3, 3 * u * (1 - u) ** 2, 3 * u * u * (1 - u), u ** 3
        A1, A2 = t1 * b1[:, None], t2 * b2[:, None]
        c = np.array([[np.sum(A1 * A1), np.sum(A1 * A2)], [np.sum(A1 * A2), np.sum(A2 * A2)]])
        rest = p - (p[0] * (b0 + b1)[:, None] + p[-1] * (b2 + b3)[:, None])
        x = np.array([np.sum(A1 * rest), np.sum(A2 * rest)])
        det, length = np.linalg.det(c), np.linalg.norm(p[0] - p[-1])
        a1 = a2 = 0
        if abs(det) > 1e-12:
            a1, a2 = (x[0] * c[1, 1] - x[1] * c[0, 1]) / det, (c[0, 0] * x[1] - c[1, 0] * x[0]) / det
        if a1 < 1e-3 * length or a2 < 1e-3 * length:
            a1 = a2 = length / 3
        return np.array([p[0], p[0] + t1 * a1, p[-1] + t2 * a2, p[-1]])

    def split(p, t1, t2):
        if len(p) == 2:
            m = np.linalg.norm(p[0] - p[1]) / 3
            return [np.array([p[0], p[0] + t1 * m, p[1] + t2 * m, p[1]])]
        s = np.r_[0, np.cumsum(np.linalg.norm(np.diff(p, axis=0), axis=1))]
        u = s / s[-1]
        for _ in range(6):
            c = curve(p, u, t1, t2)
            q = at(c, u)
            e = np.sum((q - p) ** 2, 1)
            k = int(np.argmax(e))
            if e[k] < err * err:
                return [c]
            if e[k] > err * err * 40:
                break
            d1 = 3 * (c[1:] - c[:-1])
            d2 = 2 * (d1[1:] - d1[:-1])
            v = u[:, None]
            q1 = (1 - v) ** 2 * d1[0] + 2 * (1 - v) * v * d1[1] + v * v * d1[2]
            q2 = (1 - v) * d2[0] + v * d2[1]
            den = np.sum(q1 * q1, 1) + np.sum((q - p) * q2, 1)
            step = np.divide(np.sum((q - p) * q1, 1), den, out=np.zeros_like(den), where=abs(den) > 1e-9)
            u = np.maximum.accumulate(np.clip(u - step, 0, 1))
        k = min(max(k, 1), len(p) - 2)
        mid = unit(p[max(0, k - 3)] - p[min(len(p) - 1, k + 3)])
        return split(p[:k + 1], t1, mid) + split(p[k:], -mid, t2)

    P = np.asarray(points, float)
    n = min(4, len(P) - 1)
    if np.allclose(P[0], P[-1]):
        t = unit(P[n] - P[-1 - n])
        return split(P, t, -t)
    return split(P, unit(P[n] - P[0]), unit(P[-1 - n] - P[-1]))


def tidy(line, r, sigma):
    closed = bool(np.allclose(line[0], line[-1]))
    if not closed and line[0][0] > line[-1][0]:
        line = line[::-1]
    keep = [0]
    for i in range(1, len(line)):
        if np.linalg.norm(line[i] - line[keep[-1]]) >= r * 1.2:
            keep.append(i)
    q = line[keep]
    if keep[-1] != len(line) - 1:
        q = np.vstack([q, line[-1]])
    s = ndimage.gaussian_filter1d(q, sigma, axis=0, mode='wrap' if closed else 'nearest')
    if closed:
        s[-1] = s[0]
    else:
        s[0], s[-1] = q[0], q[-1]
        s[0][1], s[-1][1] = s[1][1], s[-2][1]
    return s, closed


class Pen:
    """Writes short relative path data."""
    def __init__(self, digits):
        self.n, self.o, self.x, self.y = digits, '', 0, 0

    def f(self, v):
        s = f'{v:.{self.n}f}'
        s = s.rstrip('0').rstrip('.') if self.n else s
        return '0' if s in ('-0', '') else s

    def nums(self, v):
        o = ''
        for a in v:
            t = self.f(a)
            o += t if not o or t[0] == '-' else ' ' + t
        return o

    def move(self, x, y):
        self.x, self.y = round(x, self.n), round(y, self.n)
        self.o += 'M' + self.nums((self.x, self.y))

    def h(self, x):
        self.x = round(x, self.n)
        self.o += 'H' + self.f(self.x)

    def v(self, y):
        self.y = round(y, self.n)
        self.o += 'V' + self.f(self.y)

    def curves(self, cs):
        for c in cs:
            r = []
            for p in c[1:]:
                r += [round(p[0], self.n) - self.x, round(p[1], self.n) - self.y]
            self.o += 'c' + self.nums(r)
            self.x, self.y = round(c[3][0], self.n), round(c[3][1], self.n)


def run(job):
    X, Y, F, r = solve(job)
    gen = contourpy.contour_generator(X, Y, F)
    err, sigma, far = job.get('error', .6), job.get('sigma', 2.2), job.get('extend', 2600)

    def lines(level):
        through, loops = [], []
        for line in gen.lines(level):
            if np.sum(np.linalg.norm(np.diff(line, axis=0), axis=1)) < job.get('shortest', 150):
                continue
            s, closed = tidy(line, r, sigma)
            (loops if closed else through).append(s)
        return sorted(through, key=lambda s: s[0][1]), loops

    out = []
    for low, high in job['bands']:
        (below, rings1), (above, rings2) = lines(low), lines(high)
        pen = Pen(job.get('digits', 0))
        for top, bottom in zip(above, below):
            left, right = top[0][0] - far, top[-1][0] + far
            pen.move(left, top[0][1])
            pen.h(top[0][0])
            pen.curves(fit(top, err))
            pen.h(right)
            pen.v(bottom[-1][1])
            pen.h(bottom[-1][0])
            pen.curves(fit(bottom[::-1], err))
            pen.h(left)
            pen.o += 'z'
        for ring in rings1 + rings2:
            pen.move(*ring[0])
            pen.curves(fit(ring, err))
            pen.o += 'z'
        out.append(pen.o)
    return out


def trace(job):
    """The cold shapes themselves as one smooth outline."""
    pen = Pen(job.get('digits', 0))
    g = unary_union([geometry(s) for s in job['cold']])
    for p in getattr(g, 'geoms', [g]):
        ring = p.exterior.segmentize(2)
        pts = ndimage.gaussian_filter1d(np.array(ring.coords)[:-1], 1.5, axis=0, mode='wrap')
        pts = np.vstack([pts, pts[0]])
        pen.move(*pts[0])
        pen.curves(fit(pts, job.get('error', .6)))
        pen.o += 'z'
    return pen.o


if __name__ == '__main__':
    jobs = json.load(open(sys.argv[1]))
    result = {}
    for name, job in jobs.items():
        result[name] = run(job)
        if job.get('trace'):
            result[name + '-shape'] = [trace(job)]
        print(f'{name}: {len(result[name])} lines, {sum(map(len, result[name]))} characters')
    json.dump(result, open(sys.argv[2], 'w'))
