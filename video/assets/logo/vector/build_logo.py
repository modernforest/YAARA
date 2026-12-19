#!/usr/bin/env python3
"""Rebuild the Modern Forest logo as clean vector art from the official phone screenshots.

Inputs : ../official/mf_official_white_he.png  (master geometry + colours, white background)
         ../official/mf_official_black.png     (dark-background colours + white backing of the symbol)
Outputs: mf_logo_{black,white,transparent,transparent_dark}[_he].svg  + .png (4000 px wide)
         compare.jpg (original vs new)

Requires: python3, numpy, scipy, pillow, fonttools, uharfbuzz, potrace (CLI), rsvg-convert (CLI).
    apt-get install potrace librsvg2-bin ; pip install numpy scipy pillow fonttools uharfbuzz
Usage:  python3 build_logo.py [--no-png] [--no-compare]

All coordinates in the SVGs are in pixels of mf_official_white_he.png (1189 x 896), so the
vector geometry overlays the source 1:1.
"""
import os, re, io, sys, subprocess, tempfile
import numpy as np
from PIL import Image
from scipy import ndimage
import uharfbuzz as hb
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.transformPen import TransformPen

HERE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.normpath(os.path.join(HERE, '..', 'official'))
FONTS = os.path.join(HERE, 'fonts')
F_POPPINS = os.path.join(FONTS, 'Poppins-Bold-latin.ttf')
F_CARDO = os.path.join(FONTS, 'Cardo-Regular-latin.ttf')
F_HEB = os.path.join(FONTS, 'OpenSans-Medium-hebrew.ttf')
TMP = tempfile.mkdtemp(prefix='mflogo_')
import atexit, shutil
atexit.register(shutil.rmtree, TMP, True)

# ---------------------------------------------------------------- palette (sampled from the sources)
C = dict(
    red='#DB3622',        # MODERN FOREST, flame, left book cover (219,54,34)
    green_dark='#265C3C', # right half of the book / trees / roofs (38,92,60)
    green_mid='#316F48',  # left half (49,111,72)
    gold='#B79142',       # thin rules beside the tagline
    tag_light='#2E5641',  # CONTROLLING NATURE on white
    tag_dark='#A8D5B6',   # CONTROLLING NATURE on black
    heb_light='#424242',  # Hebrew line on white
    heb_dark='#FFFFFF',   # Hebrew line on black
    paper='#FFFFFF',      # white areas inside the symbol
)
CANVAS_W, CANVAS_H = 1189, 896

def load(fn):
    return np.asarray(Image.open(os.path.join(SRC, fn)).convert('RGB')).astype(float)

def disk(r):
    y, x = np.mgrid[-r:r + 1, -r:r + 1]
    return x * x + y * y <= r * r

def fmt(v):
    return ('%.3f' % v).rstrip('0').rstrip('.')

# ================================================================= symbol (traced)
SX0, SY0, SX1, SY1 = 360, 45, 810, 510      # symbol crop in master coordinates
K = 8                                         # upsampling factor for tracing
BLACK_DY = -20                                # black source = master shifted up 20 px (measured, IoU 0.994)
CLASS_OVERRIDES = [(688, 318, 722, 352, 1)]   # (x0,y0,x1,y1,class) class 1 = dark green
WINDOWS = [(555, 299, 573, 318), (498, 337, 516, 355), (665, 335, 684, 354), (575, 359, 602, 385)]

def window_geom(A, box):
    """subpixel outer edges of a 2x2-pane window -> (x0,y0,x1,y1)"""
    x0, y0, x1, y1 = box
    a = np.clip((253 - A[y0:y1, x0:x1].min(2)) / (253 - 40), 0, 1)
    out = []
    for prof, off in ((a.max(0), x0), (a.max(1), y0)):
        idx = np.where(prof > 0.5)[0]; i0, i1 = idx[0], idx[-1]
        l = i0 - 1 + (0.5 - prof[i0 - 1]) / (prof[i0] - prof[i0 - 1])
        r = i1 + (prof[i1] - 0.5) / (prof[i1] - prof[i1 + 1])
        out.append((off + l + 0.5, off + r + 0.5))   # pixel centres -> pixel edges
    (ax0, ax1), (ay0, ay1) = out
    s = ((ax1 - ax0) + (ay1 - ay0)) / 2              # windows are square
    cx, cy = (ax0 + ax1) / 2, (ay0 + ay1) / 2
    return cx - s / 2, cy - s / 2, cx + s / 2, cy + s / 2

def window_svg(g, fill):
    x0, y0, x1, y1 = g
    s = x1 - x0; gap = 0.11 * s; p = (s - gap) / 2; r = 0.08 * p
    out = []
    for i in range(2):
        for j in range(2):
            out.append('<rect x="%s" y="%s" width="%s" height="%s" rx="%s" fill="%s"/>' % (
                fmt(x0 + i * (p + gap)), fmt(y0 + j * (p + gap)), fmt(p), fmt(p), fmt(r), fill))
    return ''.join(out)

def symbol_masks(A):
    """A: master crop. returns up-sampled boolean masks ink / dark / red (K x).
    Every ink pixel gets one of three classes (mid green, dark green, red), decided from
    'confident' interior pixels only: the JPEG source has 2-4 px ringing rims and colour
    bleeding at every edge, so edge pixels are never trusted for their colour."""
    H, W = A.shape[:2]
    D = np.array([38, 92, 60.]); M = np.array([49, 111, 72.])
    edt = ndimage.distance_transform_edt
    mn = A.min(2)
    ink_n = mn < 148
    redness = A[:, :, 0] - A[:, :, 1]
    red_core = ndimage.binary_erosion(ink_n & (redness > 100), disk(1))
    green_n = ink_n & (redness < 0)
    # dark vs mid green
    conf = ndimage.binary_erosion(green_n, disk(5)) & ~ndimage.binary_dilation(red_core, disk(4))
    ax = M - D; score = np.clip(((A - D) @ ax) / (ax @ ax), -0.5, 1.5)
    idx = edt(~conf, return_distances=False, return_indices=True)
    sf = ndimage.median_filter(score[idx[0], idx[1]], size=7)
    lab = ndimage.gaussian_filter(sf, 1.5) < 0.5
    gl, gn = ndimage.label(green_n)
    gsz = ndimage.sum(np.ones_like(gl), gl, range(1, gn + 1))
    for cls in (True, False):
        cl, cn = ndimage.label(green_n & (lab == cls))
        sz = ndimage.sum(np.ones_like(cl), cl, range(1, cn + 1))
        for i, z in enumerate(sz):
            if z < 80:
                comp = cl == i + 1
                gid = np.bincount(gl[comp]).argmax()
                if gsz[gid - 1] > z + 2:
                    lab[comp] = not cls
    # red vs green: nearest confident pixel
    gcore = ndimage.binary_erosion(green_n, disk(1))
    isred = edt(~red_core) < edt(~gcore)
    cls_n = np.where(isred, 2, np.where(lab, 1, 0))
    # manual correction (checked by eye against the source): the right house's right eave is dark green;
    # it is a thin band next to the flame, so the automatic label above picks the wrong neighbour.
    for (x0, y0, x1, y1, c) in CLASS_OVERRIDES:
        box = (slice(y0 - SY0, y1 - SY0), slice(x0 - SX0, x1 - SX0))
        cls_n[box] = np.where(isred[box], cls_n[box], c)
    up = lambda img, f: np.asarray(Image.fromarray(img).resize((W * K, H * K), f))
    probs = []
    for c in range(3):
        p = up(((cls_n == c) * 255).astype(np.uint8), Image.BICUBIC).astype(float)
        probs.append(ndimage.gaussian_filter(p, K * 0.5))
    cls_u = np.argmax(np.stack(probs), 0)
    U = up(A.clip(0, 255).astype(np.uint8), Image.LANCZOS).astype(float)
    alpha = ndimage.gaussian_filter(253 - U.min(2), K * 0.3)    # smooth JPEG edge noise
    ink = alpha > 253 - 148
    # window panes are rebuilt geometrically -> blank them out of the traced ink
    for (x0, y0, x1, y1) in WINDOWS:
        ink[(y0 - SY0) * K:(y1 - SY0) * K, (x0 - SX0) * K:(x1 - SX0) * K] = False
    return ink, ink & (cls_u == 1), ink & (cls_u == 2)

def backing_mask(Aw, Ab, ink_up):
    """white areas of the symbol (pages, gaps) as on the black source, without the cut-out halo."""
    ink = Aw.min(2) < 148
    nonblack = ndimage.binary_opening(Ab.sum(2) > 90, disk(1))
    pages = ndimage.binary_fill_holes(ndimage.binary_closing(ink, disk(10), border_value=0))
    hgap = ndimage.binary_closing(ink, np.ones((1, 51)), border_value=0)
    back = ndimage.binary_fill_holes((pages | hgap | ink) & nonblack)
    back = ndimage.binary_opening(back, disk(2)) | ink
    H, W = back.shape
    Bu = np.asarray(Image.fromarray((back * 255).astype(np.uint8)).resize((W * K, H * K), Image.BICUBIC)).astype(float) / 255
    Bu = ndimage.gaussian_filter(Bu, K * 0.6) > 0.5
    # keep only white that is visible (not under ink), grown 3 px (K-scale) under the neighbouring ink,
    # so no white hairline can appear outside the outer ink edge on dark backgrounds
    visible = Bu & ~ink_up
    Bu = ndimage.binary_dilation(visible, disk(3)) & Bu
    return Bu

def potrace(mask, turd=120, alpha=0.75, opt=0.4):
    """trace a boolean mask (K x master scale) -> SVG path data in master coordinates"""
    h, w = mask.shape
    pbm = os.path.join(TMP, 'm.pbm'); out = os.path.join(TMP, 'm.svg')
    Image.fromarray(((~mask) * 255).astype(np.uint8)).convert('1').save(pbm)
    subprocess.run(['potrace', '-s', '--flat', '-t', str(turd), '-a', str(alpha), '-O', str(opt),
                    '-u', '10', '-o', out, pbm], check=True)
    s = open(out).read()
    ds = ' '.join(' '.join(d.split()) for d in re.findall(r'<path d="([^"]*)"', s, re.S))
    # potrace svg: group transform translate(0,h) scale(0.1,-0.1) with -u 10, i.e. units of 0.1 px
    return ds, h

def path_group(d, h, fill):
    # potrace coords (0.1 px, y up, K x) -> master coordinates
    s = 0.1 / K
    return '<path transform="matrix(%r 0 0 %r %r %r)" fill="%s" d="%s"/>' % (
        s, -s, float(SX0), SY0 + h / K, fill, d)

def build_symbol():
    Aw = load('mf_official_white_he.png')
    Ab = load('mf_official_black.png')
    A = Aw[SY0:SY1, SX0:SX1]
    Abs = Ab[SY0 + BLACK_DY:SY1 + BLACK_DY, SX0:SX1]
    ink, dark, red = symbol_masks(A)
    dil = lambda m, r: ndimage.binary_dilation(m, disk(r)) & ndimage.binary_dilation(ink, disk(r))
    layers = {}
    layers['back'] = potrace(backing_mask(A, Abs, ink), turd=400, alpha=1.0)
    layers['mid'] = potrace(ink)
    layers['dark'] = potrace(dil(dark, 1))
    layers['red'] = potrace(dil(red, 1))
    wins = [window_geom(Aw, b) for b in WINDOWS]
    return layers, wins

def symbol_svg(layers, wins, backing):
    out = []
    if backing:
        out.append(path_group(*layers['back'], C['paper']))
    out.append(path_group(*layers['mid'], C['green_mid']))
    out.append(path_group(*layers['dark'], C['green_dark']))
    out.append(''.join(window_svg(w, C['green_dark']) for w in wins))
    out.append(path_group(*layers['red'], C['red']))
    return '<g id="symbol">' + ''.join(out) + '</g>'

# ================================================================= text (real fonts, as outlines)
_fc = {}
def font(path):
    if path not in _fc:
        data = open(path, 'rb').read()
        tt = TTFont(path)
        _fc[path] = (hb.Font(hb.Face(data)), tt, tt.getGlyphSet())
    return _fc[path]

def shape(path, text):
    f, tt, gs = font(path)
    buf = hb.Buffer(); buf.add_str(text); buf.guess_segment_properties()
    hb.shape(f, buf, {'kern': True, 'liga': False})
    order = tt.getGlyphOrder(); x = 0; out = []
    for info, pos in zip(buf.glyph_infos, buf.glyph_positions):   # visual (left-to-right) order
        out.append([order[info.codepoint], x + pos.x_offset, pos.y_offset])
        x += pos.x_advance
    return out

def gbounds(path, name):
    bp = BoundsPen(font(path)[2]); font(path)[2][name].draw(bp); return bp.bounds

def lay_bbox(path, lay):
    bs = [(b[0] + x, b[1] + y, b[2] + x, b[3] + y) for n, x, y in lay for b in [gbounds(path, n)] if b]
    return min(b[0] for b in bs), min(b[1] for b in bs), max(b[2] for b in bs), max(b[3] for b in bs)

def outline(path, lay, s, tx, ty):
    gs = font(path)[2]; ds = []
    for n, x, y in lay:
        pen = SVGPathPen(gs, ntos=fmt)
        gs[n].draw(TransformPen(pen, (s, 0, 0, -s, tx + s * x, ty - s * y)))
        ds.append(pen.getCommands())
    return ' '.join(d for d in ds if d)

def src_alpha(A, box, ink, bg=(253, 254, 253)):
    x0, y0, x1, y1 = box
    a = A[y0:y1, x0:x1]; ink = np.array(ink, float); bg = np.array(bg, float); d = bg - ink
    return np.clip(((bg - a) @ d) / (d @ d), 0, 1)

def upk(M, k):
    return np.asarray(Image.fromarray((M * 255).astype(np.uint8)).resize((M.shape[1] * k, M.shape[0] * k), Image.BICUBIC)) / 255.0

def blobs(M, th=0.35, mingap=1):
    xs = np.where((M > th).any(0))[0]; segs = []; s = p = xs[0]
    for c in xs[1:]:
        if c > p + mingap: segs.append((s, p + 1)); s = c
        p = c
    segs.append((s, p + 1)); return segs

def fit_text(A, path, text, box, ink, k=4, group_gap=None):
    """Place `text` so that each glyph (or each word if group_gap is set) is centred on the
    corresponding blob of the source; scale and baseline from the overall ink box.
    Returns (svg path d in master coords, IoU vs source at k x)."""
    x0, y0, x1, y1 = box
    M = src_alpha(A, box, ink); Mu = upk(M, k)
    rows = np.where((Mu > 0.5).any(1))[0]; sy0, sy1 = rows[0], rows[-1] + 1
    lay = shape(path, text)
    b = lay_bbox(path, lay)
    s = (sy1 - sy0) / (b[3] - b[1]); ty = sy0 + s * b[3]
    # groups of visible glyphs
    groups = []; cur = []
    for g in lay:
        if gbounds(path, g[0]) is None:
            if group_gap is not None and cur: groups.append(cur); cur = []
            continue
        cur.append(g)
        if group_gap is None: groups.append(cur); cur = []
    if cur: groups.append(cur)
    segs = blobs(M, mingap=group_gap or 1)
    assert len(segs) == len(groups), (text, len(segs), len(groups))
    new = []
    for grp, (a, bb) in zip(groups, segs):
        gb = lay_bbox(path, grp); cx = (a + bb) / 2 * k
        dx = cx / s - (gb[0] + gb[2]) / 2
        new += [[n, x + dx, y] for n, x, y in grp]
    d_local = outline(path, new, s, 0, ty)
    R = raster('<path d="%s"/>' % d_local, Mu.shape[1], Mu.shape[0], alpha=True)
    iou = ((Mu > .5) & (R > .5)).sum() / ((Mu > .5) | (R > .5)).sum()
    return outline(path, new, s / k, x0, y0 + ty / k), iou

def raster(body, W, H, alpha=False, bg=None, width=None):
    svg = '<svg xmlns="http://www.w3.org/2000/svg" width="%d" height="%d" viewBox="0 0 %d %d">%s%s</svg>' % (
        W, H, W, H, ('<rect width="100%%" height="100%%" fill="%s"/>' % bg) if bg else '', body)
    cmd = ['rsvg-convert', '-f', 'png'] + (['-w', str(width)] if width else [])
    p = subprocess.run(cmd, input=svg.encode(), capture_output=True, check=True)
    im = Image.open(io.BytesIO(p.stdout))
    return np.asarray(im.convert('RGBA'))[:, :, 3] / 255.0 if alpha else im

# ================================================================= rules + dots beside the tagline
def measure_rules(A):
    """returns list of (x0,x1) for the two gold rules, their centre y, and the two dots (cx,cy,r)"""
    band = A[660:690]
    gold = np.clip((255 - band[:, :, 2]) / 195.0, 0, 1) * ((band[:, :, 0] - band[:, :, 2]) > 40) * ((band[:, :, 1] - band[:, :, 2]) > 25)
    rules = []
    for xa, xb in ((40, 170), (1020, 1150)):
        g = gold[:, xa:xb]; col = g.sum(0); on = np.where(col > col.max() * 0.5)[0]
        runs = np.split(on, np.where(np.diff(on) > 1)[0] + 1); on = max(runs, key=len)   # drop dot fringe
        rows = g[:, on].mean(1); y = 660 + (rows * np.arange(len(rows))).sum() / rows.sum() + 0.5
        rules.append((xa + on[0], xa + on[-1] + 1, y))
    dots = []
    for xa, xb in ((25, 46), (1144, 1165)):
        sub = A[662:686, xa:xb]
        a = np.clip((sub[:, :, 0] - sub[:, :, 1]) / 165.0, 0, 1) * (sub[:, :, 0] > 120)
        a[a < 0.15] = 0
        ys, xs = np.mgrid[0:a.shape[0], 0:a.shape[1]]
        cx = xa + (a * xs).sum() / a.sum() + 0.5; cy = 662 + (a * ys).sum() / a.sum() + 0.5
        dots.append((cx, cy, np.sqrt(a.sum() / np.pi)))
    return rules, dots

def rules_svg(rules, dots):
    out = []
    for x0, x1, y in rules:
        out.append('<rect x="%s" y="%s" width="%s" height="3" fill="%s"/>' % (fmt(x0), fmt(y - 1.5), fmt(x1 - x0), C['gold']))
    for cx, cy, r in dots:
        out.append('<circle cx="%s" cy="%s" r="%s" fill="%s"/>' % (fmt(cx), fmt(cy), fmt(r), C['red']))
    return ''.join(out)

# ================================================================= compose
def main():
    os.makedirs(HERE, exist_ok=True)
    A = load('mf_official_white_he.png')
    print('tracing symbol ...')
    layers, wins = build_symbol()
    print('fitting text ...')
    d_mf, iou_mf = fit_text(A, F_POPPINS, 'MODERN FOREST', (70, 512, 1125, 618), (219, 54, 34), k=2)
    d_cn, iou_cn = fit_text(A, F_CARDO, 'CONTROLLING NATURE', (180, 650, 1008, 697), (43, 80, 62), k=4)
    d_h1, iou_h1 = fit_text(A, F_HEB, 'ייעוץ ותכנון להגנה מאש', (370, 728, 815, 788), (63, 63, 63), k=3, group_gap=10)
    d_h2, iou_h2 = fit_text(A, F_HEB, 'לנכסים גובלי יער ולשטחים מיוערים', (275, 796, 915, 845), (63, 63, 63), k=3, group_gap=10)
    print('IoU  MODERN FOREST %.3f | CONTROLLING NATURE %.3f | Hebrew %.3f / %.3f' % (iou_mf, iou_cn, iou_h1, iou_h2))
    rules, dots = measure_rules(A)
    print('rules', [tuple(round(v, 2) for v in r) for r in rules], 'dots', [tuple(round(v, 2) for v in d) for d in dots])

    top = 63.0                                   # source top margin above the symbol
    tag_bottom = max(max(r[2] for r in rules) + 5, 691)
    h_no = round(tag_bottom + top)
    variants = {
        'white':            dict(bg='#FFFFFF', tag=C['tag_light'], heb=C['heb_light'], backing=False),
        'black':            dict(bg='#000000', tag=C['tag_dark'],  heb=C['heb_dark'],  backing=True),
        'transparent':      dict(bg=None,      tag=C['tag_light'], heb=C['heb_light'], backing=True),
        'transparent_dark': dict(bg=None,      tag=C['tag_dark'],  heb=C['heb_dark'],  backing=True),
    }
    outputs = []
    for name, v in variants.items():
        for he in (True, False):
            W, H = CANVAS_W, (CANVAS_H if he else h_no)
            body = []
            if v['bg']:
                body.append('<rect width="%d" height="%d" fill="%s"/>' % (W, H, v['bg']))
            body.append(symbol_svg(layers, wins, v['backing']))
            body.append('<path id="modern-forest" fill="%s" d="%s"/>' % (C['red'], d_mf))
            body.append('<g id="tagline">' + rules_svg(rules, dots) +
                        '<path fill="%s" d="%s"/></g>' % (v['tag'], d_cn))
            if he:
                body.append('<path id="hebrew" fill="%s" d="%s %s"/>' % (v['heb'], d_h1, d_h2))
            svg = ('<?xml version="1.0" encoding="UTF-8"?>\n'
                   '<svg xmlns="http://www.w3.org/2000/svg" width="%d" height="%d" viewBox="0 0 %d %d">\n'
                   '<title>Modern Forest - Controlling Nature</title>\n%s\n</svg>\n') % (W, H, W, H, '\n'.join(body))
            fn = 'mf_logo_%s%s' % (name, '_he' if he else '')
            open(os.path.join(HERE, fn + '.svg'), 'w').write(svg)
            outputs.append(fn)
    if '--no-png' not in sys.argv:
        for fn in outputs:
            subprocess.run(['rsvg-convert', '-w', '4000', '-o', os.path.join(HERE, fn + '.png'),
                            os.path.join(HERE, fn + '.svg')], check=True)
            print('wrote', fn + '.svg/.png')
    if '--no-compare' not in sys.argv:
        make_compare()

# ================================================================= comparison sheet
def make_compare():
    from PIL import ImageDraw, ImageFont
    try:
        lab = ImageFont.truetype(F_POPPINS, 28)
    except Exception:
        lab = ImageFont.load_default()
    def render(fn, w):
        return Image.open(io.BytesIO(subprocess.run(['rsvg-convert', '-w', str(w), os.path.join(HERE, fn)],
                                                     capture_output=True, check=True).stdout)).convert('RGB')
    ow = Image.open(os.path.join(SRC, 'mf_official_white_he.png')).convert('RGB')
    ob = Image.open(os.path.join(SRC, 'mf_official_black.png')).convert('RGB')
    nw = render('mf_logo_white_he.svg', CANVAS_W)
    nb_full = render('mf_logo_black_he.svg', CANVAS_W)
    # the black source is framed 20 px higher; shift the new one the same way for a fair side-by-side
    nb = Image.new('RGB', ob.size, 'black'); nb.paste(nb_full, (0, BLACK_DY))
    gap = 30; W = CANVAS_W * 2 + gap * 3
    rows = [('ORIGINAL (white)', ow, 'NEW VECTOR (white)', nw), ('ORIGINAL (black)', ob, 'NEW VECTOR (black)', nb)]
    # zoom rows: houses/flame and tagline, 3x
    Z = 3
    big_w = render('mf_logo_white_he.svg', CANVAS_W * Z)
    big_b = Image.new('RGB', (CANVAS_W * Z, ob.height * Z), 'black')
    big_b.paste(render('mf_logo_black_he.svg', CANVAS_W * Z), (0, BLACK_DY * Z))
    def zoom(src, big, box, dy=0):
        x0, y0, x1, y1 = box
        o = src.crop((x0, y0 + dy, x1, y1 + dy)).resize(((x1 - x0) * Z, (y1 - y0) * Z), Image.LANCZOS)
        n = big.crop((x0 * Z, (y0 + dy) * Z, x1 * Z, (y1 + dy) * Z))
        return o, n
    zb1 = (450, 240, 820, 400); zb2 = (20, 645, 400, 700); zb3 = (390, 725, 800, 845)
    zrows = []
    for box in (zb1, zb2, zb3):
        o, n = zoom(ow, big_w, box); zrows.append(('ORIGINAL 3x', o, 'NEW 3x', n))
    o, n = zoom(ob, big_b, zb1, BLACK_DY); zrows.append(('ORIGINAL 3x (black)', o, 'NEW 3x (black)', n))
    allrows = rows + zrows
    H = sum(max(r[1].height, r[3].height) + 60 for r in allrows) + gap
    sheet = Image.new('RGB', (W, H), (128, 128, 128)); d = ImageDraw.Draw(sheet); y = gap
    for la, a, lb, b in allrows:
        if a.width > CANVAS_W:   # zoom rows are wider than half the sheet: scale both to fit
            f = CANVAS_W / a.width; a = a.resize((CANVAS_W, round(a.height * f)), Image.LANCZOS); b = b.resize((CANVAS_W, round(b.height * f)), Image.LANCZOS)
        d.text((gap, y), la, fill='white', font=lab); d.text((gap * 2 + CANVAS_W, y), lb, fill='white', font=lab)
        sheet.paste(a, (gap, y + 40)); sheet.paste(b, (gap * 2 + CANVAS_W, y + 40))
        y += max(a.height, b.height) + 60
    sheet = sheet.crop((0, 0, W, y))
    sheet.save(os.path.join(HERE, 'compare.jpg'), quality=92)
    print('wrote compare.jpg', sheet.size)

if __name__ == '__main__':
    main()
