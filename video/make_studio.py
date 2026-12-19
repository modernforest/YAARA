#!/usr/bin/env python3
"""Studio cut of the intro film. The edit is built on a beat grid (BPM in the spec):
every shot lasts a whole number of beats, every shot has a camera move, and the transitions
are driven by motion (whip, punch, flash, dip). The typography is animated word by word
behind a mask. The script writes the picture (<out>.v.mp4) and an event list
(<out>.ev.json) that make_studio_audio.py turns into the soundtrack.
usage: make_studio.py <spec.json> <out.mp4> [--still t1,t2,...] [--fast]"""
import json, sys, subprocess, math, glob, os
import numpy as np, cv2
from PIL import Image, ImageDraw, ImageFont, ImageFilter

W, H, FPS = 720, 1280, 30
spec = json.load(open(sys.argv[1], encoding='utf8'))
OUT = sys.argv[2]
STILL = [float(x) for x in sys.argv[sys.argv.index('--still') + 1].split(',')] if '--still' in sys.argv else None
BPM = spec.get('bpm', 100); BEAT = 60.0 / BPM
RTL = spec.get('rtl', False)
FONT = spec.get('font', '/usr/share/fonts/truetype/google-fonts/ofl/opensans/OpenSans[wdth,wght].ttf')
FIDX = spec.get('font_index', 0)
FVAR = spec.get('font_var', FONT.endswith('].ttf'))
FONT_LAT = '/usr/share/fonts/truetype/google-fonts/ofl/montserrat/Montserrat[wght].ttf'
CJK = spec.get('cjk', False)
_fc = {}

FAM = spec.get('fam')      # static family in assets/fonts (OpenSans, NotoSansArabic, NotoSansGeorgian) or CJK-JP / CJK-KR
CJKW = {'ExtraBold': 'Black', 'Bold': 'Bold', 'SemiBold': 'Medium', 'Regular': 'Regular'}

def font(sz, w='ExtraBold', path=None, idx=None):
    if path is None and FAM:
        key = (FAM, sz, w)
        if key not in _fc:
            if FAM.startswith('CJK'):
                _fc[key] = ImageFont.truetype(f'/usr/share/fonts/opentype/noto/NotoSansCJK-{CJKW[w]}.ttc', sz, index=0 if FAM == 'CJK-JP' else 1)
            else:
                _fc[key] = ImageFont.truetype(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'assets/fonts', f'{FAM}-{w}.ttf'), sz)
        return _fc[key]
    p = path or FONT; key = (p, sz, w, idx)
    if key in _fc: return _fc[key]
    if not os.path.exists(p):   # fallback: static instances shipped in assets/fonts (OFL)
        fam = 'Montserrat' if 'ontserrat' in p else 'OpenSans'
        q = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'assets/fonts', f'{fam}-{w}.ttf')
        if os.path.exists(q):
            f = ImageFont.truetype(q, sz); _fc[key] = f; return f
    f = ImageFont.truetype(p, sz, index=FIDX if idx is None and p == FONT else (idx or 0))
    if p.endswith('].ttf'):
        try: f.set_variation_by_name(w)
        except Exception: pass
    _fc[key] = f; return f

def is_rtl_word(s): return any('\u0590' <= c <= '\u08ff' for c in s)
def ease_out(u): u = min(1.0, max(0.0, u)); return 1 - (1 - u) ** 3
def ease_out_x(u): u = min(1.0, max(0.0, u)); return 1 - 2 ** (-10 * u) if u < 1 else 1.0
def ease_io(u): u = min(1.0, max(0.0, u)); return 0.5 - 0.5 * math.cos(math.pi * u)

AMBER = [(255, 214, 110), (255, 150, 60)]   # gradient top -> bottom (RGB), from the app's CTA
WHITE = [(255, 250, 240), (244, 236, 222)]
GREEN = [(140, 236, 172), (88, 210, 140)]

# ------------------------------------------------------------------ type
class Word:
    """one word, pre-rendered: colour (BGR float), alpha, soft shadow alpha"""
    def __init__(self, txt, f, grad, pad=22, track=0):
        self.txt = txt
        dr = 'rtl' if is_rtl_word(txt) else 'ltr'
        if track:
            w = int(sum(f.getlength(c) for c in txt) + track * (len(txt) - 1))
        else:
            w = int(math.ceil(f.getlength(txt, direction=dr)))
        asc, desc = f.getmetrics()
        h = asc + desc
        im = Image.new('L', (w + 2 * pad, h + 2 * pad), 0); d = ImageDraw.Draw(im)
        if track:
            x = pad
            for c in txt: d.text((x, pad), c, font=f, fill=255); x += f.getlength(c) + track
        else:
            d.text((pad, pad), txt, font=f, fill=255, direction=dr)
        a = np.asarray(im).astype(np.float32) / 255.0
        self.a = a; self.w = w; self.h = h; self.pad = pad
        self.sh = cv2.GaussianBlur(a, (0, 0), max(3, f.size / 9)) * 0.85
        yy = np.linspace(0, 1, a.shape[0], dtype=np.float32)[:, None, None]
        top = np.array(grad[0][::-1], np.float32) / 255; bot = np.array(grad[1][::-1], np.float32) / 255
        self.col = np.broadcast_to(top + (bot - top) * yy, a.shape + (3,)).copy()

def blit(frame, wd, x, y, op, clip=None, scale=1.0, sh=0.75):
    """alpha-composite word wd at top-left (x,y) of its *text* box; clip = (ymin, ymax) visible rows"""
    if op <= 0.003: return
    a, col, s = wd.a, wd.col, wd.sh
    if scale != 1.0:
        a = cv2.resize(a, None, fx=scale, fy=scale, interpolation=cv2.INTER_LINEAR)
        col = cv2.resize(col, (a.shape[1], a.shape[0]), interpolation=cv2.INTER_LINEAR)
        s = cv2.resize(s, (a.shape[1], a.shape[0]), interpolation=cv2.INTER_LINEAR)
    p = int(wd.pad * scale)
    X0, Y0 = int(round(x)) - p, int(round(y)) - p
    h, w = a.shape
    fx0, fy0, fx1, fy1 = max(0, X0), max(0, Y0), min(W, X0 + w), min(H, Y0 + h)
    if clip:
        fy0 = max(fy0, int(clip[0])); fy1 = min(fy1, int(clip[1]))
    if fx1 <= fx0 or fy1 <= fy0: return
    sa = a[fy0 - Y0:fy1 - Y0, fx0 - X0:fx1 - X0] * op
    ss = s[fy0 - Y0:fy1 - Y0, fx0 - X0:fx1 - X0] * op * sh
    sc = col[fy0 - Y0:fy1 - Y0, fx0 - X0:fx1 - X0]
    reg = frame[fy0:fy1, fx0:fx1].astype(np.float32) / 255
    reg *= (1 - ss[..., None])
    reg = reg * (1 - sa[..., None]) + sc * sa[..., None]
    frame[fy0:fy1, fx0:fx1] = (reg * 255).astype(np.uint8)

def split_bidi(w):
    """RTL paragraphs: split a word at script boundaries (Hebrew/Arabic vs latin/digits) and split
    punctuation off latin runs, so each token has one direction. Tokens after the first are glued."""
    def cls(c):
        if '\u0590' <= c <= '\u08ff': return 'R'
        if c.isalnum(): return 'L'
        return 'N'
    toks, cur, cd = [], '', None
    for c in w:
        k = cls(c)
        if cur and k != 'N' and cd not in (None, 'N') and k != cd:
            toks.append(cur); cur, cd = c, k
        elif cur and cd == 'L' and k == 'N':
            toks.append(cur); cur, cd = c, 'N'
        else:
            cur += c
            if k != 'N': cd = k
            elif cd is None: cd = 'N'
    if cur: toks.append(cur)
    return toks

def bidi_visual(row, sp):
    """row: Word tokens in logical order (wd.glue = no space before it). RTL paragraph.
    Returns [(wd, x_offset)] left to right and the line width."""
    def d0(t):
        if is_rtl_word(t): return 'R'
        if any(c.isalnum() for c in t): return 'L'
        return 'N'
    dirs = [d0(w.txt) for w in row]
    strong = list(dirs)
    for i, d in enumerate(dirs):
        if d == 'N':
            p = next((strong[j] for j in range(i - 1, -1, -1) if strong[j] != 'N'), 'R')
            n = next((strong[j] for j in range(i + 1, len(strong)) if strong[j] != 'N'), 'R')
            dirs[i] = p if p == n else 'R'
    runs = []
    for wd, d in zip(row, dirs):
        if d == 'L' and runs and runs[-1][0] == 'L': runs[-1][1].append(wd)
        else: runs.append([d, [wd]])
    x, out = 0.0, []
    vis = list(reversed(runs))
    for ri, (d, ws) in enumerate(vis):
        if ri:   # boundary: between this run (logically earlier) and the run on its left (logically later)
            x += 0 if vis[ri - 1][1][0].glue else sp
        for k, wd in enumerate(ws):
            if k: x += 0 if wd.glue else sp
            out.append((wd, x)); x += wd.w
    return out, x

def split_words(s):
    if CJK and spec.get('lang') == 'ja':
        try:   # Japanese: natural phrase chunks (BudouX), punctuation never opens a chunk
            import budoux
            out = []
            for ch in budoux.load_default_japanese_parser().parse(s):
                ch = ch.strip()
                if out and ch and ch[0] in '、。，・：！？」）』':
                    out[-1] += ch[0]; ch = ch[1:]
                if ch: out.append(ch)
            return out
        except ImportError:
            pass
    if CJK:
        # CJK: break into short chunks at punctuation / every few characters, keep latin runs intact
        out, cur = [], ''
        for ch in s:
            cur += ch
            if ch in '、。，,・：:！？!?」）)' or (len(cur) >= 4 and ch != ' ' and not ch.isascii()):
                out.append(cur.strip()); cur = ''
        if cur.strip(): out.append(cur.strip())
        return [w for w in out if w]
    # a lone dash stays with the word before it, so it never opens a line (in RTL it would
    # also land on the wrong side)
    out = []
    pend = ''
    for w in s.split():
        if w in ('–', '-', '—', '»', ':', ';', '!', '?', '»,', '».') and out: out[-1] += ' ' + w
        elif w in ('«', '„') : pend += w + ' '
        else: out.append(pend + w); pend = ''
    return out

class Text:
    """kinetic text block. kind: 'line' (lower third), 'big' (slam), 'mid' (centre statement), 'kick' only"""
    def __init__(self, d, t0, t1):
        self.t0, self.t1 = t0, t1
        self.kind = d.get('t', 'line')
        size = d.get('size', {'line': 50, 'mid': 58, 'big': 150}[self.kind])
        wt = d.get('w', 'ExtraBold')
        accent = set(d.get('accent', []))
        green = set(d.get('green', []))
        self.yc = d.get('y', {'line': 0.80, 'mid': 0.47, 'big': 0.43}[self.kind]) * H
        self.stag = d.get('stagger', 0.07 if self.kind != 'big' else 0.16)
        self.slam = self.kind == 'big'
        maxw = W - 2 * d.get('mx', 54)
        f = font(size, wt)
        sp = f.getlength(' ') if not CJK else 0
        lines = []
        for ln in d.get('lines', []):
            row, cw = [], 0
            for wtxt in split_words(ln):
                g = AMBER if (wtxt in accent or wtxt.strip('.,:;!?') in accent) else GREEN if wtxt in green else WHITE
                parts = split_bidi(wtxt) if RTL and not CJK else [wtxt]
                wds = [Word(p_, f, g) for p_ in parts]
                for k_, wd in enumerate(wds): wd.glue = k_ > 0
                ww = sum(wd.w for wd in wds)
                if row and cw + sp + ww > maxw:
                    lines.append((row, cw)); row, cw = [], 0
                cw += (sp if row else 0) + ww; row.extend(wds)
            if row: lines.append((row, cw))
        lh = int(size * (1.22 if not CJK else 1.3))
        kick = d.get('kick')
        self.kwd = None
        kh = 0
        if kick:
            kf = font(d.get('ksize', 27), 'SemiBold') if not FONT_LAT_ONLY(kick) else font(d.get('ksize', 26), 'Bold', FONT_LAT)
            self.kwd = Word(kick.upper() if kick.isascii() else kick, kf, AMBER, pad=14, track=3 if kick.isascii() else 0)
            ks = kf.size; up = kick.isascii()
            while self.kwd.w > W - 110 and ks > 16:   # long translated kicker: sentence case, then shrink to fit one line
                if up: up = False
                else: ks -= 1
                kf = font(ks, 'SemiBold') if not FONT_LAT_ONLY(kick) else font(ks, 'Bold', FONT_LAT)
                self.kwd = Word(kick.upper() if up else kick, kf, AMBER, pad=14, track=3 if up else 0)
            kh = int(self.kwd.h + 18)
        tot = kh + lh * len(lines)
        y = self.yc - tot / 2
        self.kpos = None
        if self.kwd:
            kw = self.kwd.w + 22
            kx = (W - kw) / 2
            self.kpos = (kx, y); y += kh
        self.items = []   # (word, x, y, line_top, line_bottom, order)
        k = 0
        for row, cw in lines:
            x = (W - cw) / 2
            if RTL:
                vis, vw = bidi_visual(row, sp)
                x = (W - vw) / 2
                seq = [w for w, _ in vis]; xs = [x + o for _, o in vis]
            else:
                seq = row
                xs = []
                for wd in seq:
                    xs.append(x); x += wd.w + sp
            order = row  # reading order
            pos = dict(zip([id(w) for w in seq], xs))
            for wd in order:
                self.items.append((wd, pos[id(wd)], y, y - 6, y + lh + 4, k)); k += 1
            y += lh
        self.n = k
        self.box = (self.yc - tot / 2, self.yc + tot / 2)

    def shift(self, dy):
        if self.kpos: self.kpos = (self.kpos[0], self.kpos[1] + dy)
        self.items = [(wd, x, y + dy, a + dy, b + dy, k) for wd, x, y, a, b, k in self.items]
        self.box = (self.box[0] + dy, self.box[1] + dy); self.yc += dy

    def draw(self, frame, t):
        if t < self.t0 or t > self.t1: return
        lt = t - self.t0; out = self.t1 - t
        fo = min(1.0, out / 0.2)
        if self.kwd:
            u = ease_out_x(lt / 0.5)
            kx, ky = self.kpos
            bar = int(22 * u)
            bx = kx + self.kwd.w + 8 if RTL else kx
            if bar > 0:
                x0 = int(bx + (22 - bar if RTL else 0)); y0 = int(ky + self.kwd.h * 0.18); y1 = int(ky + self.kwd.h * 0.82)
                cv2.rectangle(frame, (x0, y0), (x0 + max(2, bar // 5), y1), (60, 150, 255), -1, cv2.LINE_AA)
            tx = kx if RTL else kx + 14
            blit(frame, self.kwd, tx + (1 - u) * (12 if RTL else -12), ky, ease_out(lt / 0.45) * fo, sh=0.9)
            lt -= 0.12
        for wd, x, y, lt0, lb, k in self.items:
            st = k * self.stag
            u = (lt - st) / (0.34 if not self.slam else 0.22)
            if u <= 0: continue
            if self.slam:
                e = ease_out(u)
                sc = 1.0 + 0.55 * (1 - e)
                op = min(1.0, u * 2.2) * fo
                cx, cy = x + wd.w / 2, y + wd.h / 2
                blit(frame, wd, cx - wd.w * sc / 2, cy - wd.h * sc / 2, op, scale=sc, sh=0.9)
            else:
                e = ease_out_x(u)
                dy = (1 - e) * (lb - lt0) * 0.95
                blit(frame, wd, x, y + dy - (1 - fo) * 10, min(1.0, u * 1.6) * fo, clip=(lt0, lb + 26))

    def word_times(self):
        return [self.t0 + k * self.stag for k in range(self.n)]

def FONT_LAT_ONLY(s): return all(ord(c) < 0x250 for c in s)

# ------------------------------------------------------------------ camera
def cam_matrix(mv, u, t, amt, shake=0.0):
    s, dx, dy, rot = 1.0, 0.0, 0.0, 0.0
    e = ease_io(u) * 0.35 + u * 0.65   # mostly constant speed, soft ends
    A = amt
    if mv == 'push': s = 1.0 + A * e
    elif mv == 'pull': s = 1.0 + A * (1 - e)
    elif mv == 'panL': s = 1.0 + A * 0.9; dx = (0.5 - e) * W * A * 0.9
    elif mv == 'panR': s = 1.0 + A * 0.9; dx = (e - 0.5) * W * A * 0.9
    elif mv == 'tiltU': s = 1.0 + A * 0.9; dy = (0.5 - e) * H * A * 0.8
    elif mv == 'tiltD': s = 1.0 + A * 0.9; dy = (e - 0.5) * H * A * 0.8
    elif mv == 'rise': s = 1.0 + A * (0.4 + 0.6 * e); dy = (0.5 - e) * H * A * 0.5
    elif mv == 'orbit': s = 1.0 + A * (0.5 + 0.5 * e); dx = (e - 0.5) * W * A * 0.6; rot = (e - 0.5) * 1.2
    # handheld micro drift
    dx += 2.4 * math.sin(2 * math.pi * 0.31 * t + 1.3) + 1.3 * math.sin(2 * math.pi * 0.83 * t)
    dy += 2.0 * math.sin(2 * math.pi * 0.27 * t + 0.4) + 1.1 * math.sin(2 * math.pi * 0.71 * t + 2)
    rot += 0.10 * math.sin(2 * math.pi * 0.23 * t)
    if shake > 0:
        dx += shake * 14 * math.sin(t * 91); dy += shake * 11 * math.sin(t * 73 + 1); rot += shake * 0.5 * math.sin(t * 57)
    M = cv2.getRotationMatrix2D((W / 2, H / 2), rot, s)
    M[0, 2] += dx; M[1, 2] += dy
    return M

# ------------------------------------------------------------------ sources (yield raw BGR frames W x H)
def src_frames(sh, n):
    k = sh['k']
    if k == 'f':
        fs = sorted(glob.glob(sh['dir'] + '/*.jpg'))[sh.get('i0', 0):sh.get('i1', None)]
        idx = np.linspace(0, len(fs) - 1, n) if sh.get('fit_time', True) else np.minimum(np.arange(n), len(fs) - 1)
        cache = {}
        for i in idx:
            j = int(round(i))
            if j not in cache:
                cache.clear(); im = cv2.imread(fs[j])
                if im.shape[:2] != (H, W): im = cv2.resize(im, (W, H), interpolation=cv2.INTER_AREA)
                cache[j] = im
            yield cache[j]
    elif k == 'v':
        cw = int(1080 * 9 / 16 / 2) * 2
        sp = sh.get('speed', 1.0)
        if sh.get('vert'):   # native 9:16 source (Kling 1080x1920)
            vf = f'setpts=PTS/{sp},fps={FPS},scale={W}:{H}:flags=lanczos'
        else:
            x = int(min(max(sh['cx'] - cw / 2, 0), 1920 - cw))
            vf = f'setpts=PTS/{sp},fps={FPS},crop={cw}:1080:{x}:0,scale={W}:{H}:flags=lanczos'
        cmd = ['ffmpeg', '-v', 'error', '-ss', str(sh['t0']), '-i', sh['src'], '-t', str(n / FPS * sp + 0.3),
               '-vf', vf, '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-']
        p = subprocess.Popen(cmd, stdout=subprocess.PIPE)
        last = None
        for i in range(n):
            b = p.stdout.read(W * H * 3)
            if len(b) == W * H * 3: last = np.frombuffer(b, np.uint8).reshape(H, W, 3)
            yield last
        p.stdout.close(); p.wait()
    elif k == 'img':
        im = cv2.imread(sh['img'])
        im = cover(im)
        for i in range(n): yield im
    elif k in GEN:
        yield from GEN[k](sh, n)

def cover(im):
    h0, w0 = im.shape[:2]; s = max(W / w0, H / h0)
    im = cv2.resize(im, (int(math.ceil(w0 * s)), int(math.ceil(h0 * s))), interpolation=cv2.INTER_AREA if s < 1 else cv2.INTER_CUBIC)
    y0 = (im.shape[0] - H) // 2; x0 = (im.shape[1] - W) // 2
    return im[y0:y0 + H, x0:x0 + W].copy()

# ------------------------------------------------------------------ generated scenes
yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)

def bg_glow(cx, cy, col, base, k=1.9):
    r = np.sqrt(((xx - W * cx) / W) ** 2 + ((yy - H * cy) / H) ** 2)
    return (np.clip(1 - r * k, 0, 1) ** 2)[..., None] * np.array(col, np.float32) + np.array(base, np.float32)

class Embers:
    def __init__(self, n, seed, area=(0, W, H * 0.5, H), speed=1.0, hot=1.0):
        self.r = np.random.default_rng(seed); self.p = []
        self.area = area; self.n = n; self.speed = speed; self.hot = hot
        for _ in range(n): self.p.append(self._new(True))
    def _new(self, anywhere=False):
        x0, x1, y0, y1 = self.area; r = self.r
        return [r.uniform(x0, x1), r.uniform(0, H) if anywhere else r.uniform(y0, y1), r.normal(0, 12), -r.uniform(40, 120) * self.speed, r.uniform(1.0, 3.2), r.uniform(.4, 1.0), r.uniform(0, 6)]
    def draw(self, frame, dt, op=1.0):
        ov = np.zeros((H // 2, W // 2, 3), np.uint8)
        for p in self.p:
            p[0] += p[2] * dt + math.sin(p[6]) * 0.6; p[1] += p[3] * dt; p[6] += dt * 2.3
            if p[1] < -10: p[:] = self._new()
            fl = 0.6 + 0.4 * math.sin(p[6] * 3.1)
            a = p[5] * fl * op * self.hot
            cv2.circle(ov, (int(p[0] / 2), int(p[1] / 2)), max(1, int(p[4] / 2)), (int(40 * a), int(150 * a), int(255 * a)), -1, cv2.LINE_AA)
        ov = cv2.resize(ov, (W, H), interpolation=cv2.INTER_LINEAR)
        g = cv2.GaussianBlur(ov, (0, 0), 6)
        cv2.add(frame, ov, dst=frame); cv2.add(frame, g, dst=frame)

def gen_black(sh, n):
    base = bg_glow(0.5, 0.45, sh.get('glow', (10, 16, 22)), (6, 8, 7), 1.6).astype(np.uint8)
    for i in range(n): yield base

def gen_phone(sh, n):
    """an app screen in a floating phone over a blurred, darkened copy of itself; slow 3D drift"""
    scr = cv2.imread(sh['img'])
    if sh.get('crop'):
        x0, y0, x1, y1 = sh['crop']; hh, ww = scr.shape[:2]; scr = scr[int(y0 * hh):int(y1 * hh), int(x0 * ww):int(x1 * ww)]
    pw = int(W * sh.get('pw', 0.74)); ph = int(pw * scr.shape[0] / scr.shape[1])
    ph = min(ph, int(H * 0.78)); pw2 = int(ph * scr.shape[1] / scr.shape[0]) if ph == int(H * 0.78) else pw
    scr = cv2.resize(scr, (pw2, ph), interpolation=cv2.INTER_AREA)
    bez = 14; R = 46
    pf = np.zeros((ph + 2 * bez, pw2 + 2 * bez, 3), np.uint8); pf[:] = (18, 22, 20)
    pf[bez:bez + ph, bez:bez + pw2] = scr
    m = np.zeros(pf.shape[:2], np.uint8)
    cv2.rectangle(m, (R, 0), (pf.shape[1] - R, pf.shape[0]), 255, -1); cv2.rectangle(m, (0, R), (pf.shape[1], pf.shape[0] - R), 255, -1)
    for cx_, cy_ in ((R, R), (pf.shape[1] - R, R), (R, pf.shape[0] - R), (pf.shape[1] - R, pf.shape[0] - R)): cv2.circle(m, (cx_, cy_), R, 255, -1, cv2.LINE_AA)
    # glossy edge
    edge = cv2.morphologyEx(m, cv2.MORPH_GRADIENT, np.ones((3, 3), np.uint8))
    pf[edge > 0] = (90, 104, 96)
    bgim = cv2.GaussianBlur(cover(cv2.imread(sh.get('bg', sh['img']))), (0, 0), 28)
    bgim = (bgim.astype(np.float32) * 0.32 + bg_glow(0.5, 0.35, (20, 70, 120), (6, 10, 8), 1.4) * 0.8).clip(0, 255).astype(np.uint8)
    hh, ww = pf.shape[:2]
    src = np.float32([[0, 0], [ww, 0], [ww, hh], [0, hh]])
    mf = (m.astype(np.float32) / 255)
    sha = cv2.GaussianBlur(mf, (0, 0), 26)
    em = Embers(26, 5, speed=0.6, hot=0.55) if sh.get('embers', True) else None
    for i in range(n):
        u = i / max(1, n - 1); e = ease_io(u)
        ang = (sh.get('a0', -7) + (sh.get('a1', 5) - sh.get('a0', -7)) * e) * math.pi / 180
        sc = sh.get('s0', 0.96) + (sh.get('s1', 1.04) - sh.get('s0', 0.96)) * e
        cx, cy = W / 2, H * sh.get('cy', 0.47)
        hw, hh2 = ww * sc / 2, hh * sc / 2
        k = math.sin(ang) * 0.12
        dst = np.float32([[cx - hw * (1 - k), cy - hh2 * (1 + k * 0.4)], [cx + hw * (1 + k), cy - hh2 * (1 - k * 0.4)],
                          [cx + hw * (1 + k), cy + hh2 * (1 - k * 0.4)], [cx - hw * (1 - k), cy + hh2 * (1 + k * 0.4)]])
        dst[:, 1] += -8 * e
        P = cv2.getPerspectiveTransform(src, dst)
        f = bgim.copy()
        so = cv2.warpPerspective(sha, P, (W, H)); so = np.roll(so, 22, axis=0)
        f = (f.astype(np.float32) * (1 - 0.7 * so[..., None])).astype(np.uint8)
        wp = cv2.warpPerspective(pf, P, (W, H), flags=cv2.INTER_LINEAR)
        wm = cv2.warpPerspective(mf, P, (W, H))[..., None]
        f = (f * (1 - wm) + wp * wm).astype(np.uint8)
        if em: em.draw(f, 1 / FPS, 0.8)
        yield f

def gen_prices(sh, n):
    """premium price scene: glass cards slide in on the beat, amber prices, badge on the expert tier"""
    base = bg_glow(0.5, 0.30, (24, 64, 38), (8, 12, 9), 1.3)
    base += bg_glow(0.85, 0.95, (10, 40, 90), (0, 0, 0), 2.2)
    base = base.clip(0, 255).astype(np.uint8)
    rows = sh['rows']; hi = sh.get('hi', 2)
    mx = 52; y0 = int(H * 0.27); rh = 132; gap = 16
    OS = lambda w: os.path.join(os.path.dirname(os.path.abspath(__file__)), 'assets/fonts', f'OpenSans-{w}.ttf')
    # prices (₪ € $ and digits) always in Open Sans, so every script shows the same numerals
    fN, fP = font(37, 'Bold'), font(54, 'ExtraBold', OS('ExtraBold'))
    bt = sh.get('badge') or ''
    fB = font(19, 'Bold', FONT_LAT) if FONT_LAT_ONLY(bt) else font(21, 'Bold')
    bdr = 'rtl' if is_rtl_word(bt) else 'ltr'
    cards = []
    for i, (nm, pr) in enumerate(rows):
        cw_, ch_ = W - 2 * mx, rh
        L = Image.new('RGBA', (cw_ + 40, ch_ + 40), (0, 0, 0, 0)); d = ImageDraw.Draw(L)
        sel = i == hi
        d.rounded_rectangle([20, 20, 20 + cw_, 20 + ch_], radius=28, fill=(255, 255, 255, 26 if not sel else 34),
                            outline=(255, 190, 90, 255) if sel else (255, 255, 255, 52), width=3 if sel else 2)
        # inner highlight line
        d.line([(48, 22), (cw_ - 8, 22)], fill=(255, 255, 255, 70), width=1)
        numeric = any(c.isdigit() for c in pr)
        pdr = 'ltr' if numeric else ('rtl' if RTL else 'ltr')
        ndr = 'rtl' if RTL else 'ltr'
        nw = d.textlength(nm, font=fN, direction=ndr)
        fp = fP if numeric else font(34, 'ExtraBold')
        pw_ = d.textlength(pr, font=fp, direction=pdr)
        cy = 20 + ch_ / 2
        Lg = Image.new('L', L.size, 0); dg = ImageDraw.Draw(Lg)
        fNr, nsz = fN, 37
        while numeric and nw + pw_ + 34 * 2 + 30 > cw_ and nsz > 26:   # long label next to a price: smaller label, price stays big
            nsz -= 1; fNr = font(nsz, 'Bold'); nw = d.textlength(nm, font=fNr, direction=ndr)
        stack = nw + pw_ + 34 * 2 + 30 > cw_          # long label + long value: two lines in the card
        if stack:
            fp = font(30, 'ExtraBold'); pw_ = d.textlength(pr, font=fp, direction=pdr)
        ny, py = (cy - 50, cy + 6) if stack else (cy - 27, cy - (40 if numeric else 26))
        if RTL:
            d.text((20 + cw_ - 34 - nw, ny), nm, font=fNr, fill=(240, 244, 236, 255), direction=ndr)
            dg.text((20 + cw_ - 34 - pw_ if stack else 20 + 34, py), pr, font=fp, fill=255, direction=pdr)
        else:
            d.text((54, ny), nm, font=fNr, fill=(240, 244, 236, 255))
            dg.text((54 if stack else 20 + cw_ - 34 - pw_, py), pr, font=fp, fill=255, direction=pdr)
        gr = Image.linear_gradient('L').resize(L.size)
        amber = Image.merge('RGB', [Image.new('L', L.size, 255), gr.point(lambda v: int(214 - v * 0.33)), gr.point(lambda v: int(110 - v * 0.2))])
        L.paste(amber, (0, 0), Lg)
        if sel and sh.get('badge'):
            bw = d.textlength(bt, font=fB, direction=bdr) + 28
            bx = 20 + cw_ - bw - 24 if not RTL else 44
            d.rounded_rectangle([bx, 6, bx + bw, 38], radius=16, fill=(255, 180, 70, 255))
            asc_, desc_ = fB.getmetrics()
            d.text((bx + 14, 22 - (asc_ + desc_) / 2 + 1), bt, font=fB, fill=(28, 16, 4, 255), direction=bdr)
        a = np.asarray(L).astype(np.float32) / 255
        cards.append(a)
    title = Text({'t': 'mid', 'kick': sh.get('kick'), 'lines': [sh['title']], 'size': 44, 'y': 0.17}, 0.0, n / FPS)
    extra = None
    if sh.get('extra'):
        extra = Text({'t': 'mid', 'lines': [sh['extra']], 'size': 34, 'y': (y0 + len(rows) * (rh + gap) + 60) / H, 'green': sh['extra'].split(), 'w': 'Bold'}, 0.0, n / FPS)
    em = Embers(34, 9, speed=0.55, hot=0.6)
    st = sh.get('card_t0', 2 * BEAT / 2)
    for i in range(n):
        t = i / FPS
        f = base.copy()
        em.draw(f, 1 / FPS, 0.7)
        title.draw(f, t)
        for k, a in enumerate(cards):
            u = (t - st - k * BEAT / 2) / 0.42
            if u <= 0: continue
            e = ease_out_x(u)
            x = mx - 20 + (1 - e) * (-90 if RTL else 90)
            y = y0 + k * (rh + gap) - 20 + (1 - e) * 14
            op = min(1.0, u * 1.8)
            X0, Y0 = int(x), int(y); hh, ww = a.shape[:2]
            fx0, fx1 = max(0, X0), min(W, X0 + ww); fy0, fy1 = max(0, Y0), min(H, Y0 + hh)
            sub = a[fy0 - Y0:fy1 - Y0, fx0 - X0:fx1 - X0]
            al = sub[..., 3:4] * op
            reg = f[fy0:fy1, fx0:fx1].astype(np.float32) / 255
            # frosted glass: blur what's behind the card
            if k == hi:
                pass
            reg = reg * (1 - al) + sub[..., 2::-1] * al
            f[fy0:fy1, fx0:fx1] = (reg * 255).astype(np.uint8)
        if extra: extra.t0 = st + len(cards) * BEAT / 2 + 0.25; extra.draw(f, t)
        yield f

def gen_count(sh, n):
    """big animated count, e.g. 7 -> 30"""
    base = bg_glow(0.5, 0.42, (14, 40, 90), (6, 8, 8), 1.5).astype(np.uint8)
    a0, a1 = sh['from'], sh['to']
    f_big = font(sh.get('size', 210), 'ExtraBold', FONT_LAT)
    t_ct0, t_ct1 = sh.get('c0', 0.9), sh.get('c1', 2.2)
    cache = {}
    for i in range(n):
        t = i / FPS; f = base.copy()
        u = ease_io((t - t_ct0) / (t_ct1 - t_ct0)); v = int(round(a0 + (a1 - a0) * u))
        if v not in cache: cache[v] = Word(str(v), f_big, AMBER if v == a1 else WHITE, pad=30)
        wd = cache[v]
        op = ease_out(t / 0.3)
        pop = 1.0 + (0.08 * math.exp(-(t - t_ct1) * 9) if t >= t_ct1 else 0)
        blit(f, wd, W / 2 - wd.w * pop / 2, H * sh.get('y', 0.40) - wd.h * pop / 2, op, scale=pop, sh=0.9)
        yield f

def gen_logo(sh, n):
    L = Image.open(sh['logo']).convert('RGBA'); s = 330
    L = L.resize((s, s), Image.LANCZOS)
    la = np.asarray(L).astype(np.float32) / 255
    base = bg_glow(0.5, 0.40, (26, 60, 100), (8, 11, 10), 1.7)
    for i in range(n):
        t = i / FPS; f = base.copy()
        u = ease_out_x(t / 0.7)
        sc = 0.86 + 0.14 * u + 0.015 * t
        ring = (t * 1.5) % 1.0
        a = cv2.resize(la, None, fx=sc, fy=sc, interpolation=cv2.INTER_LINEAR)
        hh, ww = a.shape[:2]; X0, Y0 = int(W / 2 - ww / 2), int(H * 0.40 - hh / 2)
        cv2.circle(f, (W // 2, int(H * 0.40)), int(s * 0.62 + 40 * u), (40 * u, 110 * u, 200 * u), 2, cv2.LINE_AA)
        g = cv2.GaussianBlur(f, (0, 0), 8); f = np.maximum(f, g)
        al = a[..., 3:4] * min(1, t / 0.25)
        f[Y0:Y0 + hh, X0:X0 + ww] = f[Y0:Y0 + hh, X0:X0 + ww] * (1 - al) + a[..., 2::-1] * 255 * al
        yield f.clip(0, 255).astype(np.uint8)

def gen_endcard(sh, n):
    FL = font(34, 'Bold', FONT_LAT)
    def tw(d, txt, f, sp): return sum(d.textlength(c, font=f) for c in txt) + sp * (len(txt) - 1)
    def dtext(d, x, y, txt, f, sp, fill):
        for c in txt: d.text((x, y), c, font=f, fill=fill); x += d.textlength(c, font=f) + sp
    bg = bg_glow(0.5, 0.47, (20, 60, 120), (8, 10, 12), 1.9)
    card = Image.fromarray(bg.astype(np.uint8)[..., ::-1]).convert('RGBA')
    T = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(T)
    lg = Image.open('assets/logo/mf_white.png').convert('RGBA'); lw = 600; lh = int(lg.height * lw / lg.width)
    xtra = any(sh.get(k) for k in ('tag', 'works', 'email', 'legal'))
    if xtra: lw = 520; lh = int(lg.height * lw / lg.width)
    lg = lg.resize((lw, lh), Image.LANCZOS); cy = int(H * (0.36 if xtra else 0.47)); ly = cy - lh + 40
    T.alpha_composite(lg, ((W - lw) // 2, ly))
    sub = 'CONTROLLING NATURE'; w2 = tw(d, sub, FL, 9)
    bx0, bx1 = (W - w2) / 2 - 24, (W + w2) / 2 + 24; by0, by1 = ly + lh + 34, ly + lh + 98
    S = Image.new('RGBA', (W, H), (0, 0, 0, 0)); ds = ImageDraw.Draw(S)
    ds.rectangle([bx0, by0, bx1, by1], outline=(255, 140, 40, 255), width=4)
    dtext(ds, (W - w2) / 2, by0 + 12, sub, FL, 9, (255, 165, 60, 255))
    glowT = T.filter(ImageFilter.GaussianBlur(14)); glowS = S.filter(ImageFilter.GaussianBlur(12))
    # extra lines under the stamp: tagline, works line (accent), email, reserved social row, legal line
    X = Image.new('RGBA', (W, H), (0, 0, 0, 0)); dx = ImageDraw.Draw(X)
    def cline(y, txt, f, fill):
        dr = 'rtl' if is_rtl_word(txt) else 'ltr'
        w_ = dx.textlength(txt, font=f, direction=dr); dx.text(((W - w_) / 2, y), txt, font=f, fill=fill, direction=dr)
    def wrap(txt, f, maxw):
        if '|' in txt: return [y for x in txt.split('|') for y in wrap(x.strip(), f, maxw)]
        out, cur = [], ''
        for w_ in txt.split():
            t2 = (cur + ' ' + w_).strip()
            if dx.textlength(t2, font=f, direction='rtl' if is_rtl_word(t2) else 'ltr') > maxw and cur: out.append(cur); cur = w_
            else: cur = t2
        return out + ([cur] if cur else [])
    y = by1 + 44
    if sh.get('tag'):
        ft = font(31, 'SemiBold')
        for ln in wrap(sh['tag'], ft, W - 110): cline(y, ln, ft, (236, 230, 216, 255)); y += 44
        y += 18
    if sh.get('works'):
        fw = font(40 if sh.get('works_big') else 32, 'ExtraBold')
        for ln in wrap(sh['works'], fw, W - 90): cline(y, ln, fw, (255, 176, 70, 255) if sh.get('works_big') else (236, 230, 216, 255)); y += 54
        y += 22
    if sh.get('email'):
        cline(y, sh['email'], font(30, 'SemiBold', FONT_LAT), (255, 250, 240, 255)); y += 50
    y += 70   # reserved: social icons row (@modernforest.global) - left empty until the pages are live
    if sh.get('legal'):
        fl_ = font(21, 'Regular', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'assets/fonts/OpenSans-Regular.ttf'))  # legal line keeps the Hebrew company name
        cline(H - 70, sh['legal'].replace('״', '"'), fl_, (180, 176, 166, 220))
    xt0 = sh.get("stamp", 0.9) + 0.35
    stamp = sh.get('stamp', 0.9)
    for i in range(n):
        t = i / FPS
        if t < 0.35: z = 1.35 - 0.35 * (t / 0.35) ** 0.5; a = min(1, t / 0.2)
        else: z = 1.0 + 0.02 * (t - 0.35) / max(0.1, n / FPS - 0.35); a = 1
        fr = card.copy()
        for G, k in ((glowT, 0.8 * a), (T, a)):
            g2 = G.copy(); g2.putalpha(g2.getchannel('A').point(lambda v, k=k: int(v * k))); fr.alpha_composite(g2)
        if t >= stamp:
            us = min(1.0, (t - stamp) / 0.16); zs = 1.5 - 0.5 * ease_out(us)
            S2 = S.resize((int(W * zs), int(H * zs)), Image.BILINEAR)
            ox, oy = (W - S2.width) // 2, int(by0 + (by1 - by0) / 2 - (by0 + (by1 - by0) / 2) * zs)
            tmp = Image.new('RGBA', (W, H), (0, 0, 0, 0))
            tmp.alpha_composite(S2.crop((max(0, -ox), max(0, -oy), max(0, -ox) + W, max(0, -oy) + H)), (max(0, ox), max(0, oy)))
            g2 = glowS.copy(); g2.putalpha(g2.getchannel('A').point(lambda v, k=us: int(v * 0.9 * k))); fr.alpha_composite(g2)
            tmp.putalpha(tmp.getchannel('A').point(lambda v, k=us: int(v * k))); fr.alpha_composite(tmp)
        if xtra and t >= xt0:
            ux = min(1.0, (t - xt0) / 0.5); x2 = X.copy(); x2.putalpha(x2.getchannel('A').point(lambda v, k=ux: int(v * k))); fr.alpha_composite(x2)
        f = np.asarray(fr.convert('RGB'))[..., ::-1].copy()
        if abs(z - 1) > 1e-3:
            M = cv2.getRotationMatrix2D((W / 2, cy), 0, z); f = cv2.warpAffine(f, M, (W, H), borderMode=cv2.BORDER_REPLICATE)
        if stamp <= t < stamp + 0.12:
            f = cv2.addWeighted(f, 1, np.full_like(f, 255), 0.22 * (1 - (t - stamp) / 0.12), 0)
        yield f

GEN = {'black': gen_black, 'phone': gen_phone, 'prices': gen_prices, 'count': gen_count, 'logo': gen_logo, 'endcard': gen_endcard}

# ------------------------------------------------------------------ grade
_x = np.arange(256, dtype=np.float32) / 255
_curve = np.clip(_x + 0.09 * np.sin((_x - 0.5) * np.pi) * (1 - np.abs(_x - 0.5) * 2) * 2.2, 0, 1)
LUT = np.zeros((256, 1, 3), np.uint8)
for ch, (s_, h_) in enumerate(((0.045, -0.035), (0.016, 0.0), (-0.03, 0.04))):  # B G R: teal shadows, warm highlights
    LUT[:, 0, ch] = np.clip((_curve + s_ * (1 - _x) ** 2 + h_ * _x ** 2) * 255, 0, 255).astype(np.uint8)
vig = 1 - 0.34 * np.clip((((xx - W / 2) / (W * 0.64)) ** 2 + ((yy - H * 0.5) / (H * 0.62)) ** 2) - 0.25, 0, 1)
VIG = np.repeat((vig[..., None] * 255).astype(np.uint8), 3, 2)
SCRIM = {}
def scrim(y0f, k):
    key = (round(y0f, 2), round(k, 2))
    if key not in SCRIM:
        g = np.clip((yy[:, :1] - H * y0f) / (H * (1 - y0f) * 0.75), 0, 1) ** 1.3 * k
        SCRIM[key] = np.repeat(((1 - g) * 255).astype(np.uint8)[..., None], W, 1).repeat(3, 2)
    return SCRIM[key]

def expo_gain(frame, target):
    m = float(cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY).mean()) / 255
    return float(np.clip(target / max(m, 0.04), 0.8, 1.3))

# ------------------------------------------------------------------ build timeline
shots = spec['shots']
t = 0.0
for s in shots:
    s['T0'] = t; s['n'] = int(round(s['beats'] * BEAT * FPS)); t += s['n'] / FPS; s['T1'] = t
TOTAL = t
texts = []
for s in shots:
    for d in s.get('text', []):
        a = s['T0'] + d.get('at', 0.12) * (1 if d.get('at', 0.12) < 0 or True else 1)
        if 'atb' in d: a = s['T0'] + d['atb'] * BEAT
        e = s['T1'] - d.get('end_pad', 0.0)
        if 'dur_b' in d: e = a + d['dur_b'] * BEAT
        if 'endb' in d: e = s['T0'] + d['endb'] * BEAT
        tx = Text(d, a, e); tx.shot = s
        texts.append(tx)
    # statements stacked in one shot: when a long translation wraps to more lines, push the
    # next block down so they never overlap, then re-centre the group
    mids = [tx for tx in texts if tx.shot is s and tx.kind == 'mid']
    pushed = 0
    for i in range(1, len(mids)):
        need = mids[i - 1].box[1] + 22 - mids[i].box[0]
        if need > 0:
            for m in mids[i:]: m.shift(need)
            pushed += need
    if pushed:
        for m in mids: m.shift(-pushed / 2)
print(f'total {TOTAL:.2f}s  shots {len(shots)}  beats {TOTAL / BEAT:.1f}', file=sys.stderr)

events = []
for i, s in enumerate(shots):
    events.append({'t': s['T0'], 'e': 'cut', 'tr': s.get('tr', 'cut'), 'k': s['k'], 'snd': s.get('snd', ''), 'act': s.get('act')})
    if s.get('amb'): events.append({'t': s['T0'], 'e': 'amb', 'amb': s['amb'], 't1': s['T1']})
for tx in texts:
    if tx.slam:
        for wt in tx.word_times(): events.append({'t': wt, 'e': 'slam'})
for s in shots:
    if s['k'] == 'prices':
        st = s.get('card_t0', BEAT)
        for k in range(len(s['rows'])): events.append({'t': s['T0'] + st + k * BEAT / 2, 'e': 'tick'})
    if s['k'] == 'endcard': events.append({'t': s['T0'] + s.get('stamp', 0.9), 'e': 'stamp'})
    if s['k'] == 'count': events.append({'t': s['T0'] + s.get('c1', 2.2), 'e': 'slam'})
json.dump({'total': TOTAL, 'bpm': BPM, 'events': sorted(events, key=lambda e: e['t']), 'acts': spec.get('acts', [])}, open(OUT + '.ev.json', 'w'), ensure_ascii=False, indent=0)

# ------------------------------------------------------------------ transitions
TR_N = {'whip': 4, 'punch': 5, 'flash': 6, 'dip': 7, 'leak': 14, 'cut': 0, 'blur': 6}
KH = {}
def mblur(f, L, horiz=True):
    L = max(3, int(L) | 1)
    key = (L, horiz)
    if key not in KH:
        k = np.zeros((L, L), np.float32)
        if horiz: k[L // 2, :] = 1.0 / L
        else: k[:, L // 2] = 1.0 / L
        KH[key] = k
    return cv2.filter2D(f, -1, KH[key])

def apply_tr(f, s, j, nxt):
    """j: frame index in shot. outgoing effect uses nxt's transition, incoming uses s's."""
    n = s['n']
    tr = s.get('tr', 'cut'); N = TR_N.get(tr, 0)
    if N and j < N:
        u = j / N
        if tr == 'whip':
            d = s.get('wdir', -1 if RTL else 1)
            f = mblur(np.roll(f, int(d * (1 - u) * W * 0.18), axis=1), 90 * (1 - u) + 3)
        elif tr == 'punch':
            sc = 1.12 - 0.12 * ease_out(u)
            M = cv2.getRotationMatrix2D((W / 2, H / 2), 0, sc); f = cv2.warpAffine(f, M, (W, H), borderMode=cv2.BORDER_REFLECT)
            f = cv2.addWeighted(f, 1 - 0.4 * (1 - u), cv2.GaussianBlur(f, (0, 0), 6), 0.4 * (1 - u), 0)
        elif tr == 'flash':
            k = (1 - u) ** 2
            f = cv2.addWeighted(f, 1, np.full_like(f, (150, 200, 255)), 0.55 * k, 0)
        elif tr == 'dip':
            f = cv2.convertScaleAbs(f, alpha=ease_io(u))
        elif tr == 'leak':
            k = math.sin(math.pi * u) * 0.9
            g = (np.clip(1 - np.sqrt(((xx - W * (0.2 + 0.6 * u)) / W) ** 2 + ((yy - H * 0.3) / H) ** 2) * 2.2, 0, 1) ** 2)[..., None]
            f = np.clip(f + g * np.array([60, 150, 255], np.float32) * k, 0, 255).astype(np.uint8)
            if u < 0.5: f = cv2.convertScaleAbs(f, alpha=0.4 + 1.2 * u)
        elif tr == 'blur':
            f = cv2.GaussianBlur(f, (0, 0), 14 * (1 - u) + 0.1)
    if nxt is not None:
        tr2 = nxt.get('tr', 'cut'); N2 = TR_N.get(tr2, 0)
        r = n - 1 - j
        if N2 and r < N2:
            u = 1 - r / N2
            if tr2 == 'whip':
                d = nxt.get('wdir', -1 if RTL else 1)
                f = mblur(np.roll(f, -int(d * u * W * 0.18), axis=1), 90 * u + 3)
            elif tr2 == 'dip':
                f = cv2.convertScaleAbs(f, alpha=1 - ease_io(u))
            elif tr2 == 'blur':
                f = cv2.GaussianBlur(f, (0, 0), 14 * u + 0.1)
            elif tr2 == 'punch' and r < 3:
                sc = 1.0 + 0.06 * u
                M = cv2.getRotationMatrix2D((W / 2, H / 2), 0, sc); f = cv2.warpAffine(f, M, (W, H), borderMode=cv2.BORDER_REFLECT)
    return f

# ------------------------------------------------------------------ render
if not STILL:
    enc = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
                            '-c:v', 'libx264', '-preset', 'medium', '-crf', '12', '-pix_fmt', 'yuv420p', OUT + '.v.mp4'], stdin=subprocess.PIPE)
slam_t = [e['t'] for e in events if e['e'] == 'slam']
frames = 0
for si, s in enumerate(shots):
    nxt = shots[si + 1] if si + 1 < len(shots) else None
    if STILL and not any(s['T0'] <= x < s['T1'] for x in STILL): continue
    n = s['n']; gain = None
    em = Embers(s.get('embers', 0), 30 + si, speed=s.get('ember_speed', 1.0)) if s.get('embers') else None
    stxt = [tx for tx in texts if tx.shot is s]
    for j, raw in enumerate(src_frames(s, n)):
        tg = s['T0'] + j / FPS
        if em and STILL is None: pass
        if STILL and not any(abs(tg - x) < 0.5 / FPS for x in STILL):
            if em: em.draw(np.zeros((H, W, 3), np.uint8), 1 / FPS)
            continue
        f = raw
        if s['k'] in ('f', 'v', 'img'):
            if gain is None: gain = expo_gain(raw, s.get('expo', 0.36))
            sk = sum(max(0, 1 - (tg - st) / 0.35) for st in slam_t if 0 <= tg - st < 0.35)
            M = cam_matrix(s.get('mv', 'push'), j / max(1, n - 1), tg, s.get('amt', 0.07), shake=min(1, sk) * s.get('shake', 1.0))
            f = cv2.warpAffine(f, M, (W, H), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT)
            if abs(gain - 1) > 0.02: f = cv2.convertScaleAbs(f, alpha=gain)
            f = cv2.LUT(f, LUT)
            f = cv2.multiply(f, VIG, scale=1 / 255)
        else:
            f = f.copy()
        if em: em.draw(f, 1 / FPS, s.get('ember_op', 1.0))
        sc = s.get('scrim')
        if sc is None and any(tx.kind == 'line' for tx in stxt) and s['k'] in ('f', 'v', 'img'): sc = 0.62
        if sc: f = cv2.multiply(f, scrim(s.get('scrim_y', 0.55), sc), scale=1 / 255)
        if s.get('dark'): f = cv2.convertScaleAbs(f, alpha=s['dark'])
        for tx in stxt: tx.draw(f, tg)
        if s['k'] in ('black', 'count', 'prices', 'logo'):
            u = j / max(1, n - 1); z = 1.0 + s.get('gpush', 0.045) * (0.35 * ease_io(u) + 0.65 * u)
            M = cv2.getRotationMatrix2D((W / 2, H * 0.46), 0.25 * math.sin(2 * math.pi * 0.11 * tg), z)
            M[1, 2] += 1.6 * math.sin(2 * math.pi * 0.29 * tg)
            f = cv2.warpAffine(f, M, (W, H), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT)
        f = apply_tr(f, s, j, nxt)
        if si == 0 and j < 8: f = cv2.convertScaleAbs(f, alpha=j / 8)
        if si == len(shots) - 1 and n - j <= 18: f = cv2.convertScaleAbs(f, alpha=(n - j) / 18)
        if STILL:
            cv2.imwrite(f'{os.environ.get("STILL_DIR", "/tmp")}/studio_still_{tg:06.2f}.jpg', f, [cv2.IMWRITE_JPEG_QUALITY, 90])
        else:
            enc.stdin.write(f.tobytes())
        frames += 1
if not STILL:
    enc.stdin.close(); enc.wait()
print('frames', frames, file=sys.stderr)
