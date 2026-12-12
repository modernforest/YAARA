import numpy as np
from scipy.signal import butter, sosfilt
from scipy.io import wavfile

SR = 44100
DUR = 17.3
N = int(SR * DUR)
t = np.arange(N) / SR
rng = np.random.default_rng(5)
L = np.zeros(N); R = np.zeros(N)

def lp(x, f, o=2): return sosfilt(butter(o, f, 'low', fs=SR, output='sos'), x)
def hp(x, f, o=2): return sosfilt(butter(o, f, 'high', fs=SR, output='sos'), x)
def bp(x, a, b, o=2): return sosfilt(butter(o, [a, b], 'band', fs=SR, output='sos'), x)
def env(n, a, d):
    e = np.ones(n); ai = int(a * SR); e[:ai] = np.linspace(0, 1, ai) if ai else 1
    e *= np.exp(-np.arange(n) / SR / d); return e
def add(sig, at, gain=1.0, pan=0.0):
    i = int(at * SR); n = min(len(sig), N - i)
    if n <= 0: return
    L[i:i + n] += sig[:n] * gain * (1 - max(0, pan)); R[i:i + n] += sig[:n] * gain * (1 + min(0, pan))
def saw(f, n, det=0):
    ph = np.cumsum(np.full(n, f * (1 + det)) / SR); return 2 * (ph % 1) - 1

# ---- boom (sub drop + noise) ----
def boom(length=3.0, f0=70, f1=28, nz=0.6):
    n = int(length * SR); tt = np.arange(n) / SR
    f = f1 + (f0 - f1) * np.exp(-tt * 6)
    s = np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, 0.003, 0.9)
    z = lp(rng.standard_normal(n), 900) * env(n, 0.001, 0.25) * nz
    return np.tanh((s + z) * 1.6)

# ---- braam (low brass-like cluster) ----
def braam(length, notes, cutoff=900, att=0.04, dec=1.4):
    n = int(length * SR)
    s = np.zeros(n)
    for f in notes:
        for d in (-0.006, 0, 0.007):
            s += saw(f, n, d)
    s = lp(s / (len(notes) * 3), cutoff, 3)
    e = env(n, att, dec)
    return np.tanh(s * e * 2.2)

# ---- taiko ----
def taiko(length=1.2):
    n = int(length * SR); tt = np.arange(n) / SR
    f = 55 + 90 * np.exp(-tt * 30)
    s = np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, 0.001, 0.32)
    z = bp(rng.standard_normal(n), 80, 600) * env(n, 0.0005, 0.06) * 0.8
    return np.tanh((s + z) * 1.8)

# 1. fire crackle bed 0-3.6
n = int(3.8 * SR)
cr = np.zeros(n)
for _ in range(260):
    i = rng.integers(0, n - 2000); k = rng.integers(60, 900)
    cr[i:i + k] += rng.standard_normal(k) * np.exp(-np.arange(k) / (k / 4)) * rng.uniform(0.2, 1)
cr = hp(cr, 1500) * 0.35
roar = lp(rng.standard_normal(n), 300) * 0.5
fade = np.minimum(1, np.arange(n) / SR / 0.8) * np.clip((3.8 - np.arange(n) / SR) / 0.6, 0, 1)
add((cr + roar) * fade, 0.0, 0.8, 0.1)
add(cr[::-1] * fade, 0.0, 0.5, -0.2)

# 2. drone, swelling 0 -> 12.3
n = int(14.2 * SR); tt = np.arange(n) / SR
dr = np.zeros(n)
for f, g in ((36.7, 1.0), (55.0, 0.6), (58.3, 0.35), (73.4, 0.4)):
    dr += saw(f, n, 0.003) * g + saw(f, n, -0.004) * g
w_ = (tt / 14.2) ** 2
dr = lp(dr, 220, 2) * (1 - w_) + lp(dr, 720, 2) * w_
trem = 0.75 + 0.25 * np.sin(2 * np.pi * (0.5 + tt * 0.35) * tt)
dr *= (0.15 + 0.85 * (tt / 14.2) ** 1.6) * trem
dr[-int(0.15 * SR):] *= np.linspace(1, 0, int(0.15 * SR))
add(dr * 0.22, 0.0, 1, 0)

# 3. high tension string (eerie) 3.4 -> 12.3
n = int(11.0 * SR); tt = np.arange(n) / SR
hi = (np.sin(2 * np.pi * 880 * tt + 3 * np.sin(2 * np.pi * 5.5 * tt) * 0.01) + np.sin(2 * np.pi * 932.3 * tt)) * 0.5
hi = hi * (tt / 11.0) ** 2 * 0.06
hi[-int(0.1 * SR):] *= np.linspace(1, 0, int(0.1 * SR))
add(hi, 3.2, 1, 0.3)

# 4. hits at scene starts
add(boom(3.0), 0.05, 0.9)
add(braam(2.5, [36.7, 55.0, 73.4]), 0.05, 0.55)
for at, ch in ((3.2, [38.9, 58.3, 77.8]), (6.2, [41.2, 61.7, 82.4]), (9.0, [43.7, 65.4, 87.3]), (11.4, [46.2, 69.3, 92.5])):
    add(boom(2.2, 80, 30, 0.4), at, 0.75)
    add(braam(2.2, ch, 700), at, 0.5)

# 5. taiko heartbeat accelerating 3.4 -> 12.2
beats = []
x = 3.7; gap = 0.8
while x < 14.05:
    beats.append(x); x += gap; gap = max(0.17, gap * 0.925)
for i, b in enumerate(beats):
    g = 0.35 + 0.5 * (i / len(beats))
    add(taiko(), b, g, (-0.3 if i % 2 else 0.3))

# 6. riser 9.8 -> 12.25
n = int(2.75 * SR); tt = np.arange(n) / SR
fz = 200 + 6000 * (tt / 2.75) ** 3
nz = rng.standard_normal(n)
# time-varying filter approx: chunks
out = np.zeros(n); ch = 2048
for i in range(0, n, ch):
    f = fz[min(i + ch // 2, n - 1)]
    out[i:i + ch] = bp(nz[i:i + ch], max(60, f * 0.6), min(SR / 2 - 100, f * 1.4), 1)
rs = out * (tt / 2.75) ** 2 * 0.6
pitch = np.sin(2 * np.pi * np.cumsum(150 * 2 ** (tt / 2.75 * 3)) / SR) * (tt / 2.75) ** 2 * 0.15
add(rs + pitch, 11.4, 1, 0)

# 7. payoff at 12.4: huge braam + boom, then hopeful D major pad
add(boom(3.0, 90, 26, 0.9), 14.3, 1.1)
add(braam(3.0, [36.7, 55.0, 73.4, 110.0], 1400, 0.01, 1.2), 14.3, 0.7)
n = int(3.0 * SR); tt = np.arange(n) / SR
pad = np.zeros(n)
for f in (146.8, 185.0, 220.0, 293.7, 370.0):
    for d in (-0.004, 0.004):
        pad += saw(f, n, d)
pad = lp(pad / 10, 1800, 2) * np.minimum(1, tt / 0.6) * np.clip((3.0 - tt) / 1.2, 0, 1)
add(pad * 0.5, 14.35, 1, 0)
bell = np.sin(2 * np.pi * 587.3 * tt) * env(n, 0.002, 1.0) * 0.18 + np.sin(2 * np.pi * 880 * tt) * env(n, 0.002, 0.8) * 0.1
add(bell, 15.1, 1, 0.2)

# master
mix = np.stack([L, R], 1)
mix = mix / (np.max(np.abs(mix)) + 1e-9) * 0.95
mix = np.tanh(mix * 1.4) / np.tanh(1.4)
mix[-int(0.3 * SR):] *= np.linspace(1, 0, int(0.3 * SR))[:, None]
wavfile.write('music.wav', SR, (mix * 32000).astype(np.int16))
print('ok')
