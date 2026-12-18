#!/usr/bin/env python3
"""Rebuild the official Modern Forest logo as vector (SVG) + 4000 px PNG, identical to the founder's file.
Source: ../official/mf_official_white_he.png (phone screenshot). Nothing is redesigned:
- book symbol: traced with potrace from the source, in its 4 original colours (layers: white pages,
  dark green, light green, red), on an 8x enlarged, edge-smoothed copy;
- MODERN FOREST: Poppins Bold (IoU 0.95 vs source); CONTROLLING NATURE: Cormorant Garamond Medium,
  tracked to the source width; Hebrew line: Open Sans; all text converted to outlines (no font needed);
- gold rules with red dots, at the source positions. Layout = source coordinates.
usage: python3 build_logo.py   (needs: opencv-python, numpy, potracer, fonttools, cairosvg)"""
import os, numpy as np, cv2, potrace, cairosvg
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen

HERE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(HERE, '../official/mf_official_white_he.png')
FD = os.path.join(HERE, 'fonts')
RED, DG, LG, WHITE = '#D33824', '#245738', '#38704C', '#FFFFFF'
PAL = {'light': dict(mf='#D83824', cn='#2F5341', he='#454545', gold='#B09858', dot=RED),
       'dark':  dict(mf='#D83824', cn='#A0D1AF', he='#F4F4F2', gold='#B09858', dot=RED)}

# ------------------------------------------------------------------ symbol
WINDOWS = [(556.0, 300.0, 7.2, 9.4), (499.0, 338.0, 7.0, 9.0), (666.0, 336.0, 7.6, 9.6), (576.0, 360.0, 11.0, 14.0)]

def trace_symbol():
    im = cv2.imread(SRC)
    x0, y0, x1, y1 = 375, 53, 801, 505            # symbol box (+10 px margin)
    S = 8
    crop = im[y0:y1, x0:x1]
    BL = float(os.environ.get("BL", "1.2")); crop = cv2.GaussianBlur(crop, (0, 0), BL) if BL > 0 else crop   # soften the screenshot sharpening rings
    up = cv2.resize(crop, None, fx=S, fy=S, interpolation=cv2.INTER_CUBIC).astype(np.float32)
    cols = np.array([[255, 255, 255], [0x38, 0x57, 0x24], [0x4C, 0x70, 0x38], [0x24, 0x38, 0xD3]], np.float32)  # BGR: W, DG, LG, R
    lab = cv2.cvtColor((up / 255).astype(np.float32), cv2.COLOR_BGR2Lab)
    clab = cv2.cvtColor((cols[None] / 255).astype(np.float32), cv2.COLOR_BGR2Lab)[0]
    d = ((lab[..., None, :] - clab[None, None]) ** 2).sum(-1)
    cls = d.argmin(-1)
    # smooth class boundaries: blur one-hot maps, argmax again (removes jpeg noise and stair steps)
    oh = np.stack([(cls == k).astype(np.float32) for k in range(4)], -1)
    oh = np.stack([cv2.GaussianBlur(oh[..., k], (0, 0), S * 0.55) for k in range(4)], -1)
    cls = oh.argmax(-1)
    # the source is a sharpened phone screenshot: every colour edge carries a 1-3 px ring of a
    # neighbouring colour (dark green around light green and red, light green around dark green).
    # Coloured bands thinner than ~3.2 source px that touch another colour are such rings, not
    # design: give them to the nearest other colour. Small details surrounded only by white
    # (windows) are kept.
    k = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (int(S * float(os.environ.get("KK", "2.4"))) | 1,) * 2)
    near = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (int(S * 2.0) | 1,) * 2)
    for it in range(2):
        votes = np.stack([cv2.GaussianBlur((cls == j).astype(np.float32), (0, 0), S * 1.5) for j in range(4)], -1)
        fix = np.zeros(cls.shape, bool)
        for j in (1, 2, 3):
            m = (cls == j).astype(np.uint8)
            thin = (m > 0) & (cv2.morphologyEx(m, cv2.MORPH_OPEN, k) == 0)
            other = cv2.dilate(((cls != j) & (cls != 0)).astype(np.uint8), near) > 0
            fix |= thin & other
        v = votes.copy()
        for j in (1, 2, 3):
            v[..., j][cls == j] = -1          # never vote for own colour
        cls[fix] = v.argmax(-1)[fix]
    # house windows (2x2 panes, a few px each) are too small to trace from the screenshot:
    # measured from the source and drawn as exact squares. (x, y of top-left pane, pane size, pitch)
    for wx, wy, ps, pp in WINDOWS:
        a0, b0 = int((wx - 1.5 - x0) * S), int((wy - 1.5 - y0) * S)
        a1, b1 = int((wx + pp + ps + 1.5 - x0) * S), int((wy + pp + ps + 1.5 - y0) * S)
        cls[b0:b1, a0:a1] = 0
    # background = white connected to the border
    # white backing: on dark backgrounds the official logo keeps its pages and a thin white rim
    # (see official/mf_official_black.png). = the coloured shape, gaps closed, holes filled, +1.5 px.
    ink = (cls != 0).astype(np.uint8)
    # fill each column from its top-most to its bottom-most coloured pixel: closes the pages and the
    # gaps between spine and page frame, keeps the notch between the two pages open
    has = ink.any(0); top = ink.argmax(0); bot = ink.shape[0] - 1 - ink[::-1].argmax(0)
    yy = np.arange(ink.shape[0])[:, None]
    colf = (yy >= top[None]) & (yy <= bot[None]) & has[None]
    # and each row from left-most to right-most, below the bottom of the notch (spine/page gaps)
    hr = ink.any(1); lft = ink.argmax(1); rgt = ink.shape[1] - 1 - ink[:, ::-1].argmax(1)
    xx = np.arange(ink.shape[1])[None]
    notch = colf[:, ink.shape[1] // 2].argmax()
    rowf = (xx >= lft[:, None]) & (xx <= rgt[:, None]) & hr[:, None] & (yy >= notch)
    ink = (colf | rowf).astype(np.uint8)
    sil = cv2.dilate(ink, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (S * 2 | 1,) * 2)) > 0
    layers = [('white', WHITE, sil), ('dg', DG, cls == 1), ('lg', LG, cls == 2), ('red', RED, cls == 3)]
    paths = []
    for name, col, m in layers:
        m = m.astype(np.uint8)
        if name != 'white': m = cv2.dilate(m, np.ones((3, 3), np.uint8))   # cover seams between layers
        bm = potrace.Bitmap(~m.astype(bool))   # potracer: False = ink
        pl = bm.trace(turdsize=int(S * S * 5), alphamax=1.0, opticurve=True, opttolerance=0.2)
        dd = []
        for c in pl:
            sp = c.start_point; dd.append(f'M{sp.x / S + x0:.3f},{sp.y / S + y0:.3f}')
            for s in c.segments:
                if s.is_corner:
                    dd.append(f'L{s.c.x / S + x0:.3f},{s.c.y / S + y0:.3f}L{s.end_point.x / S + x0:.3f},{s.end_point.y / S + y0:.3f}')
                else:
                    dd.append(f'C{s.c1.x / S + x0:.3f},{s.c1.y / S + y0:.3f} {s.c2.x / S + x0:.3f},{s.c2.y / S + y0:.3f} {s.end_point.x / S + x0:.3f},{s.end_point.y / S + y0:.3f}')
            dd.append('Z')
        paths.append((col, ''.join(dd)))
    win = ''.join(f'M{wx + i * pp:.2f},{wy + j * pp:.2f}h{ps}v{ps}h{-ps}Z' for wx, wy, ps, pp in WINDOWS for i in (0, 1) for j in (0, 1))
    paths.append((DG, win))
    return paths

# ------------------------------------------------------------------ text as outlines
def glyph_run(fontfile, text, axes=None, track=0.0):
    """returns list of (glyph path in font units, x advance offset) and total advance (font units)"""
    f = TTFont(fontfile)
    if axes:
        from fontTools.varLib.instancer import instantiateVariableFont
        f = instantiateVariableFont(f, axes)
    gs = f.getGlyphSet(); cmap = f.getBestCmap(); upm = f['head'].unitsPerEm
    out, x = [], 0.0
    for ch in text:
        g = cmap.get(ord(ch))
        if g is None: x += upm * 0.25; continue
        out.append((g, x)); x += gs[g].width + track * upm
    return f, gs, out, x - track * upm, upm

def text_path(fontfile, text, box, axes=None, track=None, rtl=False):
    """fit text into box (x0,y0,x1,y1) = its ink bbox in the source: height and width both matched"""
    f, gs, run, adv, upm = glyph_run(fontfile, text, axes, track or 0.0)
    if rtl:   # Hebrew: lay out in visual order (reverse characters; no shaping needed for these letters)
        f, gs, run, adv, upm = glyph_run(fontfile, text[::-1], axes, track or 0.0)
    # ink bounds at unit scale
    bp = BoundsPen(gs)
    for g, x in run:
        gs[g].draw(TransformPen(bp, (1, 0, 0, 1, x, 0)))
    bx0, by0, bx1, by1 = bp.bounds
    sx = (box[2] - box[0]) / (bx1 - bx0); sy = (box[3] - box[1]) / (by1 - by0)
    s = sy if track is None else sy
    # keep glyph proportions (scale by height); spread any width difference as tracking
    extra = ((box[2] - box[0]) - (bx1 - bx0) * s) / max(1, len(run) - 1)
    pen = SVGPathPen(gs)
    for k, (g, x) in enumerate(run):
        tx = box[0] - bx0 * s + x * s + k * extra
        gs[g].draw(TransformPen(pen, (s, 0, 0, -s, tx, box[3] + by0 * s)))
    return pen.getCommands()

# ------------------------------------------------------------------ assemble
W0, H0 = 1189, 896
SYMBOL = trace_symbol() if __name__ == '__main__' else None
MF = text_path(os.path.join(FD, 'Poppins-Bold.ttf'), 'MODERN FOREST', (77, 520, 1117, 611))
CN = text_path(os.path.join(FD, 'CormorantGaramond[wght].ttf'), 'CONTROLLING NATURE', (185, 655, 1004, 692), axes={'wght': 500})
HE1 = text_path(os.path.join(FD, 'OpenSans[wdth,wght].ttf'), 'ייעוץ ותכנון להגנה מאש', (381, 735, 806, 780), axes={'wght': 500, 'wdth': 100}, rtl=True)
HE2 = text_path(os.path.join(FD, 'OpenSans[wdth,wght].ttf'), 'לנכסים גובלי יער ולשטחים מיוערים', (284, 802, 907, 838), axes={'wght': 500, 'wdth': 100}, rtl=True)

def svg(bg, pal, hebrew):
    P = PAL[pal]
    top, bottom = 40, (868 if hebrew else 712)
    vb = f'0 {top} {W0} {bottom - top}'
    o = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}" width="{W0}" height="{bottom - top}">',
         '<title>Modern Forest</title>']
    if bg: o.append(f'<rect x="0" y="{top}" width="{W0}" height="{bottom - top}" fill="{bg}"/>')
    o.append('<g id="symbol">' + ''.join(f'<path fill="{c}" fill-rule="evenodd" d="{d}"/>' for c, d in SYMBOL) + '</g>')
    o.append(f'<path id="modern-forest" fill="{P["mf"]}" d="{MF}"/>')
    o.append(f'<path id="controlling-nature" fill="{P["cn"]}" d="{CN}"/>')
    o.append(f'<g id="rules"><rect x="41" y="672" width="113" height="2.6" fill="{P["gold"]}"/><rect x="1035" y="672" width="113" height="2.6" fill="{P["gold"]}"/>'
             f'<circle cx="36.3" cy="673.3" r="4.6" fill="{P["dot"]}"/><circle cx="1153.7" cy="673.3" r="4.6" fill="{P["dot"]}"/></g>')
    if hebrew: o.append(f'<g id="hebrew" fill="{P["he"]}"><path d="{HE1}"/><path d="{HE2}"/></g>')
    o.append('</svg>')
    return '\n'.join(o)

VARIANTS = [('black', '#000000', 'dark'), ('white', '#FFFFFF', 'light'),
            ('transparent_on-light', None, 'light'), ('transparent_on-dark', None, 'dark')]
for name, bg, pal in (VARIANTS if __name__ == '__main__' else []):
    for he in (True, False):
        fn = f'mf_logo_{name}{"_he" if he else ""}'
        s = svg(bg, pal, he)
        open(os.path.join(HERE, fn + '.svg'), 'w', encoding='utf8').write(s)
        cairosvg.svg2png(bytestring=s.encode(), write_to=os.path.join(HERE, fn + '.png'), output_width=4000)
        print(fn)
