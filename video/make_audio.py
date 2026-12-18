#!/usr/bin/env python3
"""Synthesized score for the intro: wind, crackle, low drone, hits, warm pad. usage: make_audio.py tl.json out.wav"""
import json, sys, wave
import numpy as np
from scipy.signal import butter, sosfilt

tl = json.load(open(sys.argv[1]))
T = tl['total'] + 0.3
SR = 48000
N = int(T * SR)
t = np.arange(N) / SR
r = np.random.default_rng(3)
marks = tl['marks']

def env_seg(a, b, fi=0.4, fo=0.6):
    e = np.zeros(N, np.float32)
    i0, i1 = int(a * SR), min(N, int(b * SR))
    if i1 <= i0: return e
    x = np.arange(i1 - i0) / SR
    d = b - a
    e[i0:i1] = np.minimum(1, np.minimum(x / max(fi, 1e-3), (d - x) / max(fo, 1e-3))).clip(0, 1)
    return e

def lp(x, f, o=2): return sosfilt(butter(o, f, 'low', fs=SR, output='sos'), x)
def bp(x, lo, hi, o=2): return sosfilt(butter(o, [lo, hi], 'band', fs=SR, output='sos'), x)

seg_t = {}
for i, (a, k) in enumerate(marks):
    b = marks[i + 1][0] if i + 1 < len(marks) else tl['total']
    seg_t.setdefault(k, []).append((a, b))
starts = [m[0] for m in marks]
def t_of(k, n=0): return seg_t[k][n][0] if k in seg_t else None

fire_a = t_of('fire') or 8; boom0 = t_of('boom') or 0; hug = t_of('hit') or 18; rise = t_of('rise') or 22; end = t_of('end') or T - 3
L = np.zeros(N); R = np.zeros(N)

# wind: brown-ish noise, slow gusts, throughout, stronger in fire part
wn = lp(r.standard_normal(N), 500); wn2 = lp(r.standard_normal(N), 500)
gust = 0.55 + 0.45 * np.sin(2 * np.pi * 0.17 * t + 1) * np.sin(2 * np.pi * 0.07 * t)
pre = np.clip((t - fire_a + 1.0) / 1.5, 0, 1)
wamp = (0.02 + 0.08 * pre) + 0.25 * env_seg(fire_a, hug + 3.5, 1.5, 2.5)
L += wn * gust * wamp * 0.9; R += wn2 * gust * wamp * 0.9

# fire roar: band noise, + crackle impulses
roar_e = env_seg(fire_a + 0.5, hug + 0.5, 2.0, 1.5) * 0.9 + env_seg(seg_t.get('fire', [(0, 0)])[0][0], hug, 0.2, 1.0) * 0.6
roar = bp(r.standard_normal(N), 60, 900)
L += roar * roar_e * 0.22; R += np.roll(roar, 400) * roar_e * 0.22
crk = np.zeros(N)
dens = 6 + 70 * roar_e
for i in range(0, N, SR // 100):
    k = r.poisson(dens[i] / 100)
    for _ in range(k):
        j = i + r.integers(0, SR // 100)
        if j < N - 400:
            crk[j:j + 300] += r.uniform(.2, 1) * np.exp(-np.arange(300) / r.uniform(15, 60)) * r.choice([-1, 1])
crk = bp(crk, 900, 9000)
cm = 0.25 * pre + 0.75 * roar_e + 0.3 * env_seg(t_of('embers') or 0, (t_of('embers') or 0) + 4, .3, 1)
pan = r.uniform(0.3, 0.7)
L += crk * cm * 0.35 * 0.7; R += np.roll(crk, 900) * cm * 0.35 * 0.7

# low drone (tension) until hug, then shift
dr_e = env_seg(0.0, hug + 3.2, 3.0, 2.5)
drone = (np.sin(2 * np.pi * 55 * t) + 0.5 * np.sin(2 * np.pi * 82.4 * t + .3) + 0.25 * np.sin(2 * np.pi * 110.2 * t)) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.11 * t))
tension = 0.35 + 0.65 * np.clip((t - fire_a) / max(1, hug - fire_a), 0, 1)
L += drone * dr_e * tension * pre * 0.10; R += drone * dr_e * tension * pre * 0.10

# hits: sub boom + noise burst
def hit(at, amp=1.0, f0=48):
    if at is None: return
    i0 = int(at * SR); n = int(2.6 * SR); x = np.arange(n) / SR
    s = np.sin(2 * np.pi * (f0 + 30 * np.exp(-x * 8)) * x) * np.exp(-x * 2.2)
    s += lp(r.standard_normal(n), 1800) * np.exp(-x * 9) * 0.5
    s *= amp
    e = min(N, i0 + n); L[i0:e] += s[:e - i0] * 0.55; R[i0:e] += s[:e - i0] * 0.55
hit(boom0, 1.0); hit(fire_a, 0.9, 42);
for m_ in seg_t.get('boom', [])[1:2]: hit(m_[0], 0.85, 45)
hit(hug, 0.9, 40); hit(end, 0.6, 50)
if t_of('stamp') is not None: hit(t_of('stamp') + 0.35, 1.15, 38)

# dramatic opening score (minor, strings-like pad + ostinato + low drums) until the fire takes over
mus_e = env_seg(0.0, fire_a + 1.6, 0.6, 2.2)
calm = seg_t.get('calm', [(fire_a, fire_a)])[0]
mus_e *= 1 - 0.35 * env_seg(calm[0], calm[1], 0.8, 0.8)
def saw(f, ph=0):
    return sum(np.sin(2 * np.pi * f * k * t + ph * k) / k for k in range(1, 7))
padm = np.zeros(N)
for f, a in ((73.42, .5), (110.0, .35), (146.83, .35), (174.61, .3), (220.0, .25)):
    for det in (-0.35, 0.35):
        padm += a * saw(f + det, r.uniform(0, 6))
padm = lp(padm, 1400) * (0.8 + 0.2 * np.sin(2 * np.pi * 0.25 * t))
swell = 0.55 + 0.45 * np.clip(t / max(1, fire_a), 0, 1)
L += padm * mus_e * swell * 0.05; R += np.roll(padm, 300) * mus_e * swell * 0.05
notes = [293.66, 293.66, 349.23, 293.66, 440.0, 293.66, 349.23, 293.66]
ost = np.zeros(N); step = 0.25
for k, b0 in enumerate(np.arange(0.6, fire_a + 1.6, step)):
    i0 = int(b0 * SR); n = int(0.22 * SR); x = np.arange(n) / SR
    f = notes[k % 8]; e_ = min(N, i0 + n)
    tone = (np.sin(2 * np.pi * f * x) + 0.4 * np.sin(4 * np.pi * f * x) + 0.2 * np.sin(6 * np.pi * f * x)) * np.exp(-x * 14) * (1 - np.exp(-x * 400))
    ost[i0:e_] += tone[:e_ - i0]
ost = lp(ost, 3500)
L += ost * mus_e * 0.06; R += np.roll(ost, 600) * mus_e * 0.06
drum = np.zeros(N)
for k, b0 in enumerate(np.arange(0.6, fire_a + 1.6, 1.0)):
    i0 = int(b0 * SR); n = int(0.9 * SR); x = np.arange(n) / SR; e_ = min(N, i0 + n)
    acc = 1.0 if k % 4 == 0 else 0.6
    d = np.sin(2 * np.pi * (52 + 40 * np.exp(-x * 25)) * x) * np.exp(-x * 5.5) * acc
    d += lp(r.standard_normal(n), 700) * np.exp(-x * 30) * 0.3 * acc
    drum[i0:e_] += d[:e_ - i0]
L += drum * mus_e * 0.32; R += drum * mus_e * 0.32
# riser into the fire
rf0 = fire_a - 2.0; rfe = env_seg(rf0, fire_a + 0.1, 1.8, 0.05)
swf = bp(r.standard_normal(N), 1500, 7000) * rfe * np.clip((t - rf0) / 2.0, 0, 1)
L += swf * 0.10; R += swf * 0.10

# riser before hug
ri0 = hug - 1.6; ri = env_seg(ri0, hug, 1.5, 0.05)
sw = bp(r.standard_normal(N), 2000, 8000) * ri * np.clip((t - ri0) / 1.6, 0, 1)
L += sw * 0.12; R += sw * 0.12

# warm pad from 'rise' to end (A major add9), slow attack
pad_e = env_seg(rise - 0.4, T, 2.5, 1.8)
pad = np.zeros(N)
for f, a in ((110, .5), (164.8, .35), (220, .35), (277.2, .28), (329.6, .25), (493.9, .12)):
    for det in (-0.6, 0.6):
        pad += a * np.sin(2 * np.pi * (f + det) * t + r.uniform(0, 6))
pad = lp(pad, 2400) * (0.75 + 0.25 * np.sin(2 * np.pi * 0.2 * t))
L += pad * pad_e * 0.075; R += np.roll(pad, 240) * pad_e * 0.075
# soft pulse in the Yaara part
pl = env_seg(rise + 3.5, end + 0.4, 1, .8)
beat = np.zeros(N)
for b0 in np.arange(rise + 3.5, end, 0.75):
    i0 = int(b0 * SR); n = int(.5 * SR); x = np.arange(n) / SR
    e = min(N, i0 + n); beat[i0:e] += (np.sin(2 * np.pi * 55 * x) * np.exp(-x * 9))[:e - i0]
L += beat * pl * 0.35; R += beat * pl * 0.35
# end shimmer
sh = env_seg(end, T, 0.2, 2.2)
shim = sum(np.sin(2 * np.pi * f * t) * a for f, a in ((880, .3), (1318.5, .2), (1760, .12)))
L += shim * sh * 0.05; R += shim * sh * 0.05
# master fade
fade = np.minimum(1, np.minimum(t / 0.4, (T - t) / 1.0)).clip(0, 1)
st = np.stack([L * fade, R * fade], 1)
st = np.tanh(st * 1.6) / 1.6
st /= np.abs(st).max() + 1e-9
st *= 0.89
with wave.open(sys.argv[2], 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((st * 32767).astype(np.int16).tobytes())
print('audio', T)
