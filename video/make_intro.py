#!/usr/bin/env python3
"""Yaara/Sylvia intro: Kling footage + 3D film frames + app screens, burning captions, synthesized sound.
usage: make_intro.py <spec.json> <out.mp4> [--still t1,t2,...]"""
import json, sys, subprocess, os, math, glob
import numpy as np, cv2
from PIL import Image, ImageDraw, ImageFont, features

W, H, FPS = 720, 1280, 30
spec = json.load(open(sys.argv[1], encoding='utf8'))
OUT = sys.argv[2]
STILL = None
if '--still' in sys.argv:
    STILL = [float(x) for x in sys.argv[sys.argv.index('--still') + 1].split(',')]
FONT = '/usr/share/fonts/truetype/google-fonts/ofl/opensans/OpenSans[wdth,wght].ttf'
RTL = spec.get('rtl', False)
FONT_OVR = spec.get('font')  # e.g. Georgian font path
rng = np.random.default_rng(7)

def font(sz, w='ExtraBold'):
    f = ImageFont.truetype(FONT_OVR or FONT, sz, index=spec.get('font_index', 0))
    try:
        if not FONT_OVR: f.set_variation_by_name(w)
    except Exception:
        pass
    return f

# ---------- caption layer ----------
def wrap(draw, text, f, maxw):
    cj = any('\u3040' <= c <= '\u9fff' for c in text)
    if cj:
        lines, cur = [], ''
        for ch in text:
            t = cur + ch
            if draw.textlength(t, font=f) > maxw and cur and ch not in '。、」)!?ー・…':
                lines.append(cur); cur = ch
            else:
                cur = t
        if cur: lines.append(cur)
        return lines
    words, lines, cur = text.split(), [], ''
    for wd in words:
        t = (cur + ' ' + wd).strip()
        if draw.textlength(t, font=f, direction='rtl' if RTL else 'ltr') > maxw and cur:
            lines.append(cur); cur = wd
        else:
            cur = t
    if cur: lines.append(cur)
    return lines

def caption_layer(kicker, title, y_center, tsize=56):
    """returns (rgba float layer HxW, bbox, line bands)"""
    img = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    fk, ft = font(32, 'Condensed Bold'), font(tsize, 'Condensed ExtraBold')
    dr = 'rtl' if RTL else 'ltr'
    tl = wrap(d, title, ft, W - 80) if title else []
    blocks = []
    if kicker:
        for kl in wrap(d, kicker, fk, W - 80): blocks.append((kl, fk, 'k', 42))
    for l in tl: blocks.append((l, ft, 't', int(tsize * 1.2)))
    tot = sum(b[3] for b in blocks)
    if tsize > 34 and (y_center + tot / 2 > H - 40 or y_center - tot / 2 < 20):
        return caption_layer(kicker, title, y_center, tsize - 4)
    y = int(y_center - tot / 2)
    bands = []
    for t, f, kind, lh in blocks:
        tw = d.textlength(t, font=f, direction=dr)
        x = (W - tw) / 2
        d.text((x, y), t, font=f, fill=(255, 255, 255, 255), direction=dr, stroke_width=3 if kind == 't' else 2, stroke_fill=(255, 255, 255, 255))
        bands.append((y, y + lh, x, x + tw, kind))
        y += lh
    # separate fill mask (no stroke) for colouring
    fm = Image.new('L', (W, H), 0); dm = ImageDraw.Draw(fm)
    for (t, f, kind, lh), (y0, y1, x0, x1, _) in zip(blocks, bands):
        dm.text((x0, y0), t, font=f, fill=255, direction=dr)
    al = np.asarray(img)[..., 3].astype(np.float32) / 255.0
    fill = np.asarray(fm).astype(np.float32) / 255.0
    rgb = np.zeros((H, W, 3), np.float32)
    for (y0, y1, x0, x1, kind) in bands:
        y0, y1 = int(y0), int(y1)
        yy = np.linspace(0, 1, y1 - y0, dtype=np.float32)[:, None]
        a0, a1 = max(0, y0), min(H, y1)
        if a1 <= a0: continue
        yy = yy[a0 - y0:a1 - y0]
        if kind == 'k': top, bot = np.array([1.0, .86, .35]), np.array([1.0, .62, .15])
        else: top, bot = np.array([1.0, .985, .95]), np.array([1.0, .80, .48])
        rgb[a0:a1] = top + (bot - top) * yy[..., None]
    stroke = np.array([.16, .05, .02], np.float32)
    rgb = rgb * fill[..., None] + stroke * (1 - fill[..., None])
    a = np.concatenate([rgb, al[..., None]], 2)
    ys, xs = np.where(al > 0.01)
    if len(ys) == 0:
        return None
    bb = (max(0, xs.min() - 40), max(0, ys.min() - 40), min(W, xs.max() + 40), min(H, ys.max() + 40))
    return a, bb, bands

def noise_field(h, w, seed):
    r = np.random.default_rng(seed)
    n = np.zeros((h, w), np.float32)
    for s, amp in ((8, 1.0), (20, .5), (50, .25)):
        g = r.random((max(2, h // s), max(2, w // s))).astype(np.float32)
        n += amp * cv2.resize(g, (w, h), interpolation=cv2.INTER_CUBIC)
    n -= n.min(); n /= n.max() + 1e-6
    return n

class Caption:
    def __init__(self, kicker, title, t0, t1, y, seed, tsize=56):
        self.t0, self.t1 = t0, t1
        r = caption_layer(kicker, title, y, tsize)
        self.ok = r is not None
        if not self.ok: return
        a, (x0, y0, x1, y1), bands = r
        self.bb = (x0, y0, x1, y1)
        self.rgb = a[y0:y1, x0:x1, :3]
        self.al = a[y0:y1, x0:x1, 3]
        h, w = self.al.shape
        # reading-order sweep: line by line, in reading direction
        sw = np.zeros((h, w), np.float32); n = len(bands)
        yc = np.array([(b0 + b1) / 2 - y0 for b0, b1, *_ in bands])
        rows = np.arange(h)[:, None]
        li = np.argmin(np.abs(rows - yc[None, :]), axis=1)
        xs = np.arange(w, dtype=np.float32) + x0
        for i, (b0, b1, lx0, lx1, _) in enumerate(bands):
            fr = np.clip((xs - lx0) / max(1, lx1 - lx0), 0, 1)
            if RTL: fr = 1 - fr
            sw[li == i] = (i + fr[None, :]) / n
        self.N = noise_field(h, w, seed)
        nz = noise_field(h, w, seed + 99)
        self.N2 = 0.82 * sw + 0.18 * nz
        self.N2 = (self.N2 - self.N2.min()) / (self.N2.max() - self.N2.min())
        self.parts = []
        self.r = np.random.default_rng(seed)
        D = t1 - t0
        self.bs = t0 + max(1.4, 0.45 * D)  # burn start
        self.be = t1 - 0.05                # whole text burned by the end

    def draw(self, frame, t):
        if not self.ok or t < self.t0 or t > self.t1: return
        x0, y0, x1, y1 = self.bb
        tin = 0.55
        u_in = min(1, (t - self.t0) / tin)
        u_out = 0 if t < self.bs else min(1, (t - self.bs) / max(.3, self.be - self.bs))
        e = lambda u: u * u * (3 - 2 * u)
        th_in = e(u_in) * 1.3 - 0.15
        vis = np.clip((th_in - self.N) / 0.07, 0, 1)
        edge = np.exp(-((self.N - th_in) / 0.045) ** 2) * (u_in < 1) * 0.7
        char = None
        if u_out > 0:
            th_out = u_out * 1.12 - 0.06
            dd = self.N2 - th_out
            vis *= np.clip(dd / 0.035, 0, 1)
            char = np.clip(1 - dd / 0.09, 0, 1)
            edge = edge + np.exp(-(dd / 0.028) ** 2) * 1.25
        al = self.al * vis
        glowm = np.clip(self.al * edge, 0, 1.5)
        reg = frame[y0:y1, x0:x1].astype(np.float32) / 255.0
        sh = cv2.GaussianBlur(al, (0, 0), 10) * 0.6
        reg *= (1 - sh[..., None])
        # soft warm halo behind letters
        halo = cv2.GaussianBlur(al, (0, 0), 6) * 0.18
        reg += halo[..., None] * np.array([0.10, 0.45, 1.0], np.float32)
        col_bgr = self.rgb[..., ::-1]
        if char is not None:
            c = char[..., None]
            ember = np.array([0.02, 0.10, 0.25], np.float32)  # charred dark red-brown (BGR)
            col_bgr = col_bgr * (1 - c) + c * ember
        reg = reg * (1 - al[..., None]) + col_bgr * al[..., None]
        if glowm.max() > 0.01:
            hh, ww = glowm.shape
            sm = cv2.resize(glowm, (max(1, ww // 4), max(1, hh // 4)), interpolation=cv2.INTER_AREA)
            sm = cv2.GaussianBlur(sm, (0, 0), 3)
            g = cv2.resize(sm, (ww, hh), interpolation=cv2.INTER_LINEAR)
            hot = np.array([0.25, 0.70, 1.0], np.float32)
            reg += (g[..., None] * 1.9 + glowm[..., None] * 1.4) * hot
            if u_out > 0 or u_in < 1:
                ys, xs = np.where(glowm > 0.5)
                if len(ys):
                    for k in self.r.integers(0, len(ys), size=min(len(ys), 7 if u_out > 0 else 1)):
                        self.parts.append([xs[k] + x0, ys[k] + y0, self.r.normal(0, 22), -self.r.uniform(50, 130), self.r.uniform(.5, 1.4), self.r.uniform(1.1, 2.6)])
        frame[y0:y1, x0:x1] = np.clip(reg * 255, 0, 255).astype(np.uint8)

    def draw_parts(self, frame, dt):
        if not self.parts: return
        ov = np.zeros_like(frame)
        keep = []
        for p in self.parts:
            p[0] += p[2] * dt; p[1] += p[3] * dt; p[2] += rng.normal(0, 30) * dt; p[4] -= dt
            if p[4] > 0 and 0 <= p[0] < W and 0 <= p[1] < H:
                a = min(1, p[4] * 1.5)
                cv2.circle(ov, (int(p[0] * 16), int(p[1] * 16)), int(p[5] * 16), (int(60 * a), int(170 * a), int(255 * a)), -1, cv2.LINE_AA, 4)
                keep.append(p)
        self.parts = keep
        ov = cv2.add(ov, cv2.GaussianBlur(ov, (0, 0), 4))
        cv2.add(frame, ov, dst=frame)

# ---------- sources ----------
def read_video(src, t0, dur, cx, z0=1.0, z1=1.06):
    cw = int(1080 * 9 / 16 / 2) * 2  # 606
    x = int(min(max(cx - cw / 2, 0), 1920 - cw))
    n = int(round(dur * FPS))
    cmd = ['ffmpeg', '-v', 'error', '-ss', str(t0), '-i', src, '-t', str(dur + 0.2),
           '-vf', f'fps={FPS},crop={cw}:1080:{x}:0,scale={W}:{H}:flags=lanczos', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-']
    p = subprocess.Popen(cmd, stdout=subprocess.PIPE)
    last = None
    for i in range(n):
        b = p.stdout.read(W * H * 3)
        if len(b) == W * H * 3:
            last = np.frombuffer(b, np.uint8).reshape(H, W, 3).copy()
        z = z0 + (z1 - z0) * i / max(1, n - 1)
        f = last
        if abs(z - 1) > 1e-3:
            M = cv2.getRotationMatrix2D((W / 2, H * 0.45), 0, z)
            f = cv2.warpAffine(last, M, (W, H), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT)
        yield f
    p.stdout.close(); p.wait()

def read_frames(d, i0, i1, z0=1.0, z1=1.04, hold=0):
    fs = sorted(glob.glob(d + '/*.jpg'))[i0:i1]
    fs = fs + [fs[-1]] * int(round(hold * FPS))
    n = len(fs)
    for i, fn in enumerate(fs):
        f = cv2.imread(fn)
        if f.shape[:2] != (H, W): f = cv2.resize(f, (W, H), interpolation=cv2.INTER_AREA)
        z = z0 + (z1 - z0) * i / max(1, n - 1)
        M = cv2.getRotationMatrix2D((W / 2, H / 2), 0, z)
        yield cv2.warpAffine(f, M, (W, H), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT)

def read_scroll(img, dur, y0, y1):
    im = cv2.imread(img)
    n = int(round(dur * FPS))
    for i in range(n):
        u = i / max(1, n - 1); u = u * u * (3 - 2 * u)
        y = int(y0 + (y1 - y0) * u)
        f = im[y:y + H]
        if f.shape[0] < H: f = cv2.copyMakeBorder(f, 0, H - f.shape[0], 0, 0, cv2.BORDER_CONSTANT)
        yield f.copy()

def read_img(img, dur, z0, z1, fit=False, cy=0.3):
    im = cv2.imread(img)
    if fit:
        h0, w0 = im.shape[:2]; k = min((W - 40) / w0, (H - 40) / h0)
        im2 = cv2.resize(im, (int(w0 * k), int(h0 * k)), interpolation=cv2.INTER_AREA)
        bg = np.zeros((H, W, 3), np.uint8); bg[:] = (22, 31, 26)
        y0 = (H - im2.shape[0]) // 2; x0 = (W - im2.shape[1]) // 2
        sh = np.zeros((H, W), np.float32); sh[y0 + 10:y0 + im2.shape[0] + 10, x0:x0 + im2.shape[1]] = 1
        sh = cv2.GaussianBlur(sh, (0, 0), 14); bg = (bg * (1 - 0.6 * sh[..., None])).astype(np.uint8)
        bg[y0:y0 + im2.shape[0], x0:x0 + im2.shape[1]] = im2; im = bg
    if im.shape[:2] != (H, W): im = cv2.resize(im, (W, H), interpolation=cv2.INTER_AREA)
    n = int(round(dur * FPS))
    g = np.clip((np.arange(H, dtype=np.float32) - H * 0.6) / (H * 0.3), 0, 1)[:, None, None] * 0.82
    for i in range(n):
        z = z0 + (z1 - z0) * i / max(1, n - 1)
        M = cv2.getRotationMatrix2D((W / 2, H * cy), 0, z)
        f = cv2.warpAffine(im, M, (W, H), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)
        yield (f * (1 - g)).astype(np.uint8)

def read_black(dur):
    for _ in range(int(round(dur * FPS))):
        yield np.zeros((H, W, 3), np.uint8)

def read_logo(logo, dur, line1, line2):
    L = Image.open(logo).convert('RGBA').resize((300, 300), Image.LANCZOS)
    bg = np.zeros((H, W, 3), np.float32)
    yy, xx = np.mgrid[0:H, 0:W]
    r = np.sqrt(((xx - W / 2) / W) ** 2 + ((yy - H * 0.42) / H) ** 2)
    bg[:] = (np.clip(1 - r * 2.2, 0, 1) ** 2)[..., None] * np.array([18, 40, 60], np.float32) + np.array([14, 18, 16], np.float32)
    base = Image.fromarray(bg.astype(np.uint8)[..., ::-1])
    b = base.convert('RGBA'); b.alpha_composite(L, ((W - 300) // 2, int(H * 0.42) - 150))
    f = np.asarray(b.convert('RGB'))[..., ::-1].copy()
    n = int(round(dur * FPS))
    for i in range(n):
        yield f.copy()

def read_endcard(dur):
    from PIL import ImageDraw, ImageFont, ImageFilter
    FL = ImageFont.truetype('/usr/share/fonts/truetype/google-fonts/ofl/montserrat/Montserrat[wght].ttf', 34)
    try: FL.set_variation_by_name('Bold')
    except Exception: pass
    def tw(d, txt, f, sp):
        return sum(d.textlength(c, font=f) for c in txt) + sp * (len(txt) - 1)
    def dtext(d, x, y, txt, f, sp, fill):
        for c in txt:
            d.text((x, y), c, font=f, fill=fill); x += d.textlength(c, font=f) + sp
    yy, xx = np.mgrid[0:H, 0:W]
    r = np.sqrt(((xx - W / 2) / W) ** 2 + ((yy - H * 0.47) / H) ** 2)
    bg = (np.clip(1 - r * 1.9, 0, 1) ** 2)[..., None] * np.array([20, 60, 120], np.float32) + np.array([8, 10, 12], np.float32)
    card = Image.fromarray(bg.astype(np.uint8)[..., ::-1]).convert('RGBA')
    T = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(T)
    lg = Image.open('assets/logo/mf_white.png').convert('RGBA'); lw = 600; lh = int(lg.height * lw / lg.width)
    lg = lg.resize((lw, lh), Image.LANCZOS); cy = int(H * 0.47)
    ly = cy - lh + 40; T.alpha_composite(lg, ((W - lw) // 2, ly))
    sub = 'CONTROLLING NATURE'; w2 = tw(d, sub, FL, 9)
    bx0, bx1 = (W - w2) / 2 - 24, (W + w2) / 2 + 24; by0, by1 = ly + lh + 34, ly + lh + 98
    d.rectangle([bx0, by0, bx1, by1], outline=(255, 140, 40, 255), width=4)
    dtext(d, (W - w2) / 2, by0 + 12, sub, FL, 9, (255, 165, 60, 255))
    glow = T.filter(ImageFilter.GaussianBlur(14))
    n = int(round(dur * FPS))
    for i in range(n):
        t = i / FPS
        if t < 0.35: z = 1.35 - 0.35 * (t / 0.35) ** 0.5; a = min(1, t / 0.2)
        else: z = 1.0 + 0.02 * (t - 0.35) / max(0.1, dur - 0.35); a = 1
        fr = card.copy()
        g2 = glow.copy(); g2.putalpha(g2.getchannel('A').point(lambda v: int(v * 0.8 * a)))
        fr.alpha_composite(g2)
        t2 = T.copy(); t2.putalpha(t2.getchannel('A').point(lambda v: int(v * a)))
        fr.alpha_composite(t2)
        f = np.asarray(fr.convert('RGB'))[..., ::-1].copy()
        if abs(z - 1) > 1e-3:
            M = cv2.getRotationMatrix2D((W / 2, cy), 0, z); f = cv2.warpAffine(f, M, (W, H), borderMode=cv2.BORDER_REPLICATE)
        if 0.3 <= t < 0.45:
            k = 1 - (t - 0.3) / 0.15; f = cv2.addWeighted(f, 1, np.full_like(f, 255), 0.35 * k, 0)
        yield f


def read_prices(s):
    """animated price list: title, rows slide in one after another, optional closing line (e.g. works)"""
    from PIL import ImageFilter
    dur = s['dur']; rows = s['rows']; dr = 'rtl' if RTL else 'ltr'
    yy, xx = np.mgrid[0:H, 0:W]
    r = np.sqrt(((xx - W / 2) / W) ** 2 + ((yy - H * 0.42) / H) ** 2)
    bg = (np.clip(1 - r * 1.7, 0, 1) ** 2)[..., None] * np.array([26, 52, 34], np.float32) + np.array([10, 14, 11], np.float32)
    base = Image.fromarray(bg.astype(np.uint8)[..., ::-1]).convert('RGBA')
    fT, fN, fP, fX = font(50, 'Condensed ExtraBold'), font(38, 'SemiBold'), font(44, 'Condensed ExtraBold'), font(36, 'Condensed Bold')
    def layer(draw_fn):
        L = Image.new('RGBA', (W, H), (0, 0, 0, 0)); draw_fn(ImageDraw.Draw(L)); return L
    def ctext(d, y, t, f, fill):
        lines = wrap(d, t, f, W - 100); 
        for ln in lines:
            w_ = d.textlength(ln, font=f, direction=dr); d.text(((W - w_) / 2, y), ln, font=f, fill=fill, direction=dr); y += int(f.size * 1.25)
        return y
    title = layer(lambda d: ctext(d, 250, s['title'], fT, (255, 246, 226, 255)))
    y0, rh, mx = 400, 118, 60
    row_layers = []
    for i, (nm, pr) in enumerate(rows):
        def dfn(d, i=i, nm=nm, pr=pr):
            y = y0 + i * rh
            d.rounded_rectangle([mx, y, W - mx, y + rh - 18], radius=26, fill=(255, 255, 255, 18), outline=(255, 255, 255, 46), width=2)
            if i == s.get('hi', 2): d.rounded_rectangle([mx, y, W - mx, y + rh - 18], radius=26, outline=(255, 170, 60, 255), width=3)
            nw = d.textlength(nm, font=fN, direction=dr); pw = d.textlength(pr, font=fP, direction='ltr' if any(c.isdigit() for c in pr) else dr)
            cy = y + (rh - 18) / 2
            if RTL:
                d.text((W - mx - 30 - nw, cy - 26), nm, font=fN, fill=(236, 240, 232, 255), direction=dr)
                d.text((mx + 30, cy - 30), pr, font=fP, fill=(255, 196, 70, 255), direction='ltr' if any(c.isdigit() for c in pr) else dr)
            else:
                d.text((mx + 30, cy - 26), nm, font=fN, fill=(236, 240, 232, 255))
                d.text((W - mx - 30 - pw, cy - 30), pr, font=fP, fill=(255, 196, 70, 255))
        row_layers.append(layer(dfn))
    extra = layer(lambda d: ctext(d, y0 + len(rows) * rh + 40, s['extra'], fX, (140, 230, 170, 255))) if s.get('extra') else None
    n = int(round(dur * FPS))
    def ease(u): u = max(0.0, min(1.0, u)); return 1 - (1 - u) ** 3
    for i in range(n):
        t = i / FPS; fr = base.copy()
        a = ease(t / 0.5); tl = title.copy(); tl.putalpha(tl.getchannel('A').point(lambda v, a=a: int(v * a))); fr.alpha_composite(tl, (0, int(30 * (1 - a))))
        for k, L in enumerate(row_layers):
            u = ease((t - 0.45 - k * 0.28) / 0.5)
            if u <= 0: continue
            l2 = L.copy(); l2.putalpha(l2.getchannel('A').point(lambda v, u=u: int(v * u)))
            dx = int((1 - u) * (-80 if RTL else 80)); fr.alpha_composite(l2, (dx if dx >= 0 else 0, 0)) if dx >= 0 else fr.alpha_composite(l2.crop((-dx, 0, W, H)), (0, 0))
        if extra is not None:
            u = ease((t - 0.6 - len(rows) * 0.28) / 0.6)
            if u > 0:
                e2 = extra.copy(); e2.putalpha(e2.getchannel('A').point(lambda v, u=u: int(v * u))); fr.alpha_composite(e2)
        yield np.asarray(fr.convert('RGB'))[..., ::-1].copy()

def segment_gen(s):
    k = s['k']
    if k == 'v': return read_video(s['src'], s['t0'], s['dur'], s['cx'], s.get('z0', 1.0), s.get('z1', 1.06))
    if k == 'f': return read_frames(s['dir'], s['i0'], s['i1'], s.get('z0', 1.0), s.get('z1', 1.04), s.get('hold', 0))
    if k == 'scroll': return read_scroll(s['img'], s['dur'], s['y0'], s['y1'])
    if k == 'black': return read_black(s['dur'])
    if k == 'img': return read_img(s['img'], s['dur'], s.get('z0', 1.0), s.get('z1', 1.08), s.get('fit', False), s.get('cy', 0.3))
    if k == 'logo': return read_logo(s['logo'], s['dur'], '', '')
    if k == 'endcard': return read_endcard(s['dur'])
    if k == 'prices': return read_prices(s)

def seg_dur(s):
    if s['k'] == 'f': return (s['i1'] - s['i0']) / FPS + int(round(s.get('hold', 0) * FPS)) / FPS
    return s['dur']

# ---------- timeline ----------
segs = spec['segs']
t = 0.0
caps = []
for i, s in enumerate(segs):
    s['T0'] = t; d = seg_dur(s); s['T1'] = t + d
    if s.get('cap'):
        kk, tt = s['cap']
        c0 = t + s.get('cap_d', 0.25); c1 = t + d - s.get('cap_e', 0.05)
        if s.get('cap_to'): c1 = s['T0'] + s['cap_to']
        caps.append(Caption(kk, tt, c0, c1, s.get('cap_y', 1060), 11 + i))
    t += d
TOTAL = t
print('total', round(TOTAL, 2), 's', file=sys.stderr)
# captions spanning into next segments
for c in spec.get('extra_caps', []):
    caps.append(Caption(c['k'], c['t'], c['t0'], c['t1'], c.get('y', 1060), 500 + len(caps), c.get('size', 56)))

# vignette + grade
yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
vig = 1 - 0.38 * np.clip((((xx - W / 2) / (W * 0.62)) ** 2 + ((yy - H * 0.5) / (H * 0.6)) ** 2) - 0.25, 0, 1)
vig = (vig[..., None] * 255).astype(np.uint8)
vig3 = np.repeat(vig, 3, axis=2)

# cinematic grade: filmic S-curve, teal shadows / warm highlights, fine grain
_x = np.arange(256, dtype=np.float32) / 255
_curve = np.clip(_x + 0.10 * np.sin((_x - 0.5) * np.pi) * (1 - np.abs(_x - 0.5) * 2) * 2.2, 0, 1)
LUT = np.zeros((256, 1, 3), np.uint8)
for ch, (sh_, hi_) in enumerate(((0.035, -0.03), (0.012, 0.0), (-0.025, 0.035))):  # B, G, R
    LUT[:, 0, ch] = np.clip((_curve + sh_ * (1 - _x) ** 2 + hi_ * _x ** 2) * 255, 0, 255).astype(np.uint8)
GRAIN = [(np.random.default_rng(100 + i).normal(0, 3.2, (H // 2, W // 2)).astype(np.float32)) for i in range(8)]
GRAIN = [cv2.resize(g, (W, H), interpolation=cv2.INTER_LINEAR)[..., None] for g in GRAIN]
_gi = [0]
def grade(f):
    if spec.get('no_grade'): return f
    f = cv2.LUT(f, LUT)
    _gi[0] = (_gi[0] + 1) % len(GRAIN)
    return np.clip(f.astype(np.float32) + GRAIN[_gi[0]], 0, 255).astype(np.uint8)

def post(f, s, tl):
    d = s['T1'] - s['T0']
    fi, fo = s.get('fi', 0.22), s.get('fo', 0.22)
    a = 1.0
    if fi > 0: a = min(a, tl / fi)
    if fo > 0: a = min(a, (d - tl) / fo)
    a = max(0.0, min(1.0, a))
    if s['k'] in ('v', 'f'): f = grade(f)
    f = cv2.multiply(f, vig3, scale=1 / 255)
    if a < 1: f = cv2.convertScaleAbs(f, alpha=a)
    return f

if not STILL:
    enc = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
                            '-c:v', 'libx264', '-preset', 'slow', '-crf', '18', '-maxrate', '6000k', '-bufsize', '12000k', '-tune', 'film', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', OUT + '.v.mp4'], stdin=subprocess.PIPE)
gi = 0
for s in segs:
    if STILL and not any(s['T0'] <= x < s['T1'] for x in STILL):
        continue
    for j, f in enumerate(segment_gen(s)):
        tg = s['T0'] + j / FPS
        if STILL and not any(abs(tg - x) < 0.5 / FPS for x in STILL):
            # still advance caption particles cheaply
            continue
        f = post(f, s, j / FPS)
        for c in caps:
            c.draw(f, tg)
        for c in caps:
            c.draw_parts(f, 1 / FPS)
        if STILL:
            cv2.imwrite(f'/tmp/intro_still_{tg:05.2f}.jpg', f, [cv2.IMWRITE_JPEG_QUALITY, 88])
        else:
            enc.stdin.write(f.tobytes())
        gi += 1
if not STILL:
    enc.stdin.close(); enc.wait()
    json.dump({'total': TOTAL, 'marks': [[s['T0'], s.get('snd', '')] for s in segs]}, open(OUT + '.tl.json', 'w'))
print('frames', gi, file=sys.stderr)
