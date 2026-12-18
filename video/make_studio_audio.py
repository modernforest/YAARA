#!/usr/bin/env python3
"""Score + sound design for the studio cut, from the event list written by make_studio.py.
Music on the same beat grid as the edit (one arrangement per act), an effect on every
transition, an ambience bed per shot. The final loudness is set in mux (ffmpeg loudnorm, -16 LUFS).
usage: make_studio_audio.py <out>.ev.json <out.wav>"""
import json, sys, wave
import numpy as np
from scipy.signal import butter, sosfilt, fftconvolve

ev = json.load(open(sys.argv[1], encoding='utf8'))
SR = 48000
T = ev['total'] + 0.6
N = int(T * SR)
BEAT = 60.0 / ev['bpm']; BAR = 4 * BEAT
rng = np.random.default_rng(11)
t_all = np.arange(N) / SR

def lp(x, f, o=2): return sosfilt(butter(o, f, 'low', fs=SR, output='sos'), x)
def hp(x, f, o=2): return sosfilt(butter(o, f, 'high', fs=SR, output='sos'), x)
def bp(x, a, b, o=2): return sosfilt(butter(o, [a, b], 'band', fs=SR, output='sos'), x)
def note(m): return 440.0 * 2 ** ((m - 69) / 12)

ML = np.zeros(N); MR = np.zeros(N)       # music bus
SL = np.zeros(N); SRt = np.zeros(N)      # sfx bus
AL = np.zeros(N); AR = np.zeros(N)       # ambience bus

def add(bufL, bufR, t0, x, g=1.0, pan=0.0):
    i0 = int(t0 * SR)
    if i0 >= N or i0 + len(x) <= 0: return
    if i0 < 0: x = x[-i0:]; i0 = 0
    x = x[:N - i0]
    bufL[i0:i0 + len(x)] += x * g * np.sqrt(0.5 * (1 - pan)) * 1.414
    bufR[i0:i0 + len(x)] += x * g * np.sqrt(0.5 * (1 + pan)) * 1.414

# ---------------------------------------------------------------- acts
cuts = [e for e in ev['events'] if e['e'] == 'cut']
acts = []
for i, c in enumerate(cuts):
    a = c.get('act') or (acts[-1][0] if acts else 'story')
    t1 = cuts[i + 1]['t'] if i + 1 < len(cuts) else ev['total']
    if acts and acts[-1][0] == a: acts[-1][2] = t1
    else: acts.append([a, c['t'], t1])
def act_at(t):
    for a, t0, t1 in acts:
        if t0 <= t < t1: return a
    return acts[-1][0]

# ---------------------------------------------------------------- instruments
def env_adsr(n, a=0.005, d=0.2, s=0.6, r=0.3, dur=None):
    dur = dur or n / SR
    tt = np.arange(n) / SR
    e = np.where(tt < a, tt / a, np.where(tt < a + d, 1 - (1 - s) * (tt - a) / d, s))
    rel = np.clip((tt - dur) / r, 0, 1)
    return e * (1 - rel)

def piano(m, dur, vel=0.5):
    f = note(m); n = int((dur + 1.6) * SR); tt = np.arange(n) / SR
    x = np.zeros(n)
    for h, a in ((1, 1), (2, .45), (3, .22), (4, .12), (5, .06), (6, .03)):
        x += a * np.sin(2 * np.pi * f * h * tt * (1 + 0.0004 * h * h)) * np.exp(-tt * (1.2 + h * 0.9))
    x *= np.minimum(1, tt / 0.003) * np.exp(-np.maximum(0, tt - dur) * 6)
    return x * vel * 0.32

def pad(ms, dur, bright=0.5):
    n = int((dur + 1.2) * SR); tt = np.arange(n) / SR; x = np.zeros(n)
    for m in ms:
        f = note(m)
        for det in (-0.12, 0.0, 0.11):
            ph = rng.uniform(0, 6.28)
            fr = f * 2 ** (det / 12)
            s = 2 * ((fr * tt + ph / 6.28) % 1) - 1
            x += s * 0.22
    x = lp(x, 500 + 1600 * bright)
    e = np.clip(tt / 0.7, 0, 1) * np.clip((dur + 1.0 - tt) / 1.0, 0, 1)
    return x * e * 0.08

def bass(m, dur, vel=0.6):
    f = note(m); n = int((dur + 0.1) * SR); tt = np.arange(n) / SR
    x = np.sin(2 * np.pi * f * tt) + 0.35 * np.sin(4 * np.pi * f * tt) + 0.15 * np.tanh(3 * np.sin(2 * np.pi * f * tt))
    return x * env_adsr(n, 0.006, 0.15, 0.55, 0.06, dur) * vel * 0.35

def pluck(m, vel=0.4):
    f = note(m); n = int(0.6 * SR); tt = np.arange(n) / SR
    s = 2 * ((f * tt) % 1) - 1
    x = lp(s, 2400) * np.exp(-tt * 7)
    return x * vel * 0.22

def kick(vel=1.0, deep=False):
    n = int(0.45 * SR); tt = np.arange(n) / SR
    f = 42 + (110 if not deep else 70) * np.exp(-tt * 28)
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * (7 if not deep else 4.5))
    x[:200] += rng.normal(0, 0.3, 200) * np.linspace(1, 0, 200)
    return x * vel * 0.9

def clap(vel=0.5):
    n = int(0.25 * SR); tt = np.arange(n) / SR
    x = bp(rng.standard_normal(n), 900, 3500) * (np.exp(-tt * 30) + 0.5 * np.exp(-np.maximum(0, tt - 0.012) * 18) * (tt > 0.012))
    return x * vel * 0.45

def hat(vel=0.3, open_=False):
    n = int((0.25 if open_ else 0.06) * SR); tt = np.arange(n) / SR
    x = hp(rng.standard_normal(n), 7000) * np.exp(-tt * (14 if open_ else 70))
    return x * vel * 0.3

def boom(vel=1.0):
    n = int(2.2 * SR); tt = np.arange(n) / SR
    f = 30 + 55 * np.exp(-tt * 6)
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 1.6)
    nz = lp(rng.standard_normal(n), 1800) * np.exp(-tt * 5) * 0.5
    return (x + nz) * vel

def whoosh(dur=0.42, up=True):
    n = int(dur * SR); tt = np.arange(n) / SR; u = tt / dur
    x = rng.standard_normal(n); out = np.zeros(n); seg = 512
    for i in range(0, n, seg):
        c = 300 + 5200 * (u[i] if up else 1 - u[i]) ** 1.5
        out[i:i + seg] = bp(x[i:i + seg + 0], max(80, c * 0.6), min(20000, c * 1.6), 1)[:len(out[i:i + seg])]
    e = np.sin(np.pi * np.clip(u, 0, 1)) ** 1.6
    return lp(out, 9000) * e * 0.55

def riser(dur):
    n = int(dur * SR); tt = np.arange(n) / SR; u = tt / dur
    x = rng.standard_normal(n); out = np.zeros(n); seg = 1024
    for i in range(0, n, seg):
        c = 200 + 6000 * u[i] ** 2.2
        out[i:i + seg] = bp(x[i:i + seg], c * 0.7, min(20000, c * 1.4), 1)[:len(out[i:i + seg])]
    tone = np.sin(2 * np.pi * np.cumsum(110 * 2 ** (u * 2)) / SR) * 0.15
    return (out + tone) * u ** 2 * 0.5

def tick(vel=0.5):
    n = int(0.12 * SR); tt = np.arange(n) / SR
    x = np.sin(2 * np.pi * 1850 * tt) * np.exp(-tt * 60) + 0.4 * np.sin(2 * np.pi * 2780 * tt) * np.exp(-tt * 80)
    return x * vel * 0.28

def shimmer(dur=1.4):
    n = int(dur * SR); tt = np.arange(n) / SR; x = np.zeros(n)
    for m in (86, 90, 93, 98):
        x += np.sin(2 * np.pi * note(m) * tt + rng.uniform(0, 6)) * (0.5 + 0.5 * np.sin(2 * np.pi * rng.uniform(5, 9) * tt))
    return x * np.sin(np.pi * tt / dur) ** 2 * 0.05

# ---------------------------------------------------------------- music
# D minor: Dm Bb F C (minor acts), F major lift: F C Dm Bb (turn / product / prices)
PROG_MIN = [(50, [62, 65, 69]), (46, [62, 65, 70]), (53, [60, 65, 69]), (48, [60, 64, 67])]
PROG_MAJ = [(53, [60, 65, 69]), (48, [60, 64, 67]), (50, [62, 65, 69]), (46, [62, 65, 70])]
ARR = {  # layers per act
    'hook':    dict(prog=PROG_MIN, pad=0.6, piano=0.0, kick='heart', bass=0, arp=0, hats=0, clap=0, drone=1.0),
    'story':   dict(prog=PROG_MIN, pad=0.9, piano=0.55, kick='heart', bass=0.4, arp=0, hats=0, clap=0, drone=0.5),
    'break':   dict(prog=PROG_MIN, pad=1.0, piano=0.35, kick=None, bass=0, arp=0, hats=0, clap=0, drone=0.3),
    'turn':    dict(prog=PROG_MAJ, pad=1.0, piano=0.6, kick='half', bass=0.6, arp=0.5, hats=0.15, clap=0, drone=0),
    'product': dict(prog=PROG_MAJ, pad=0.8, piano=0.35, kick='four', bass=0.8, arp=0.7, hats=0.4, clap=0.5, drone=0),
    'close':   dict(prog=PROG_MIN, pad=1.0, piano=0.5, kick=None, bass=0.3, arp=0, hats=0, clap=0, drone=0.4),
    'prices':  dict(prog=PROG_MAJ, pad=0.8, piano=0.4, kick='four', bass=0.7, arp=0.6, hats=0.35, clap=0.35, drone=0),
    'end':     dict(prog=PROG_MAJ, pad=1.0, piano=0.5, kick=None, bass=0.0, arp=0, hats=0, clap=0, drone=0),
}
nb = int(ev['total'] / BEAT) + 1
for b in range(nb):
    tb = b * BEAT; a = act_at(tb + 1e-3); A = ARR.get(a, ARR['story'])
    bar = b // 4; bi = b % 4
    root, ch = A['prog'][bar % 4]
    # act starts: first bar of an act gets a downbeat
    if bi == 0:
        if A['pad']: add(ML, MR, tb, pad(ch, BAR, 0.3 + 0.4 * (a in ('turn', 'product', 'prices', 'end'))), A['pad'])
        if A['piano']:
            for k, m in enumerate(ch): add(ML, MR, tb + k * 0.012, piano(m - 12, BAR * 0.9, A['piano']), 1, pan=-0.3 + 0.3 * k)
            add(ML, MR, tb, piano(root - 12, BAR, A['piano'] * 0.7), 1)
        if A['drone']:
            n = int(BAR * SR) + 4000; tt = np.arange(n) / SR
            dr = (np.sin(2 * np.pi * note(38) * tt) + 0.5 * np.sin(2 * np.pi * note(50) * tt * 1.002)) * np.clip(tt / 0.4, 0, 1) * np.clip((BAR + 0.08 - tt) / 0.08, 0, 1)
            add(ML, MR, tb, dr * 0.10 * A['drone'], 1)
    if a in ('story', 'close', 'break') and A['piano'] and bi == 2:
        mel = ch[(bar + 1) % 3] + 12
        add(ML, MR, tb, piano(mel - 12, BEAT * 1.8, A['piano'] * 0.55), 1, pan=0.25)
    k = A['kick']
    if k == 'heart' and bi in (0, 2):
        add(ML, MR, tb, kick(0.45, deep=True), 1); add(ML, MR, tb + 0.17, kick(0.25, deep=True), 1)
    elif k == 'half' and bi in (0, 2): add(ML, MR, tb, kick(0.7), 1)
    elif k == 'four': add(ML, MR, tb, kick(0.8), 1)
    if A['clap'] and bi in (1, 3): add(ML, MR, tb, clap(A['clap']), 1, pan=0.1)
    if A['hats']:
        add(ML, MR, tb + BEAT / 2, hat(A['hats']), 1, pan=0.35)
        if bi == 3: add(ML, MR, tb + BEAT * 0.75, hat(A['hats'] * 0.6), 1, pan=-0.3)
    if A['bass']:
        for h in (0, 1): add(ML, MR, tb + h * BEAT / 2, bass(root - 12 + (12 if h else 0), BEAT / 2 * 0.85, A['bass'] * (1 if h == 0 else 0.6)), 1)
    if A['arp']:
        seq = ch + [ch[1] + 12]
        for h in (0, 1): add(ML, MR, tb + h * BEAT / 2, pluck(seq[(bi * 2 + h) % 4] + 12, A['arp']), 1, pan=-0.4 + 0.8 * ((bi * 2 + h) % 2))

# risers into act changes, final ring
for i, (a, t0, t1) in enumerate(acts):
    if i > 0 and a in ('turn', 'product', 'prices'):
        add(SL, SRt, t0 - 2 * BAR / 2, riser(BAR), 0.7)
    if a == 'end':
        # resolve: D major, long tail
        n = int(5 * SR); tt = np.arange(n) / SR; x = np.zeros(n)
        for m in (50, 57, 62, 66, 69, 74): x += np.sin(2 * np.pi * note(m) * tt + rng.uniform(0, 6)) * np.exp(-tt * 0.7) * (0.6 if m < 60 else 0.35)
        add(ML, MR, t0, lp(x, 3000) * 0.18, 1)

# ---------------------------------------------------------------- sfx on events
for e in ev['events']:
    t = e['t']
    if e['e'] == 'cut':
        tr = e['tr']
        if tr == 'whip': add(SL, SRt, t - 0.26, whoosh(0.5), 0.8, pan=rng.uniform(-0.5, 0.5))
        elif tr == 'punch': add(SL, SRt, t, kick(0.7, deep=True), 0.8); add(SL, SRt, t - 0.08, whoosh(0.22, up=False), 0.45)
        elif tr == 'flash': add(SL, SRt, t, boom(0.6), 0.9)
        elif tr == 'leak': add(SL, SRt, t - 0.2, shimmer(1.8), 1.0)
        elif tr == 'blur': add(SL, SRt, t - 0.3, whoosh(0.6, up=False), 0.4)
        if e.get('snd') == 'hit': add(SL, SRt, t, boom(0.55), 0.8)
        if e.get('snd') == 'end': add(SL, SRt, t, boom(0.7), 0.9); add(SL, SRt, t, shimmer(2.4), 1.2)
    elif e['e'] == 'slam': add(SL, SRt, t, boom(0.75), 1.0); add(SL, SRt, t, kick(0.9), 0.7)
    elif e['e'] == 'tick': add(SL, SRt, t, tick(0.7), 1.0, pan=rng.uniform(-0.2, 0.2)); add(SL, SRt, t - 0.12, whoosh(0.18), 0.25)
    elif e['e'] == 'stamp':
        add(SL, SRt, t, boom(1.0), 1.0); add(SL, SRt, t, kick(1.0), 0.9)
        n = int(1.8 * SR); tt = np.arange(n) / SR
        metal = sum(np.sin(2 * np.pi * f * tt) * np.exp(-tt * d) for f, d in ((523, 2.5), (1046, 3.5), (1568, 4.5), (2093, 6)))
        add(SL, SRt, t, metal * 0.06, 1.0)

# ---------------------------------------------------------------- ambience
def crackle(n, dens, seed):
    r = np.random.default_rng(seed); x = np.zeros(n)
    k = int(n / SR * dens)
    for j in r.integers(0, max(1, n - 600), k):
        L = r.integers(80, 500); x[j:j + L] += r.uniform(.2, 1) * np.exp(-np.arange(L) / r.uniform(10, 60)) * r.choice([-1, 1])
    return bp(x, 900, 9000)

for e in ev['events']:
    if e['e'] != 'amb': continue
    a, t0, t1 = e['amb'], e['t'], e['t1']
    n = int((t1 - t0 + 0.5) * SR); tt = np.arange(n) / SR
    fade = np.clip(tt / 0.25, 0, 1) * np.clip((t1 - t0 + 0.5 - tt) / 0.45, 0, 1)
    nL, nR = rng.standard_normal(n), rng.standard_normal(n)
    if a in ('fire', 'fire_far'):
        g = 1.0 if a == 'fire' else 0.45
        roar = bp(nL, 50, 700) * (0.7 + 0.3 * np.sin(2 * np.pi * 0.4 * tt))
        add(AL, AR, t0, (roar * 0.16 + crackle(n, 140 * g, int(t0 * 10)) * 0.5) * fade * g, 1, -0.2)
        add(AL, AR, t0, (bp(nR, 50, 700) * 0.16 + crackle(n, 120 * g, int(t0 * 10) + 1) * 0.5) * fade * g, 1, 0.2)
    elif a == 'embers':
        add(AL, AR, t0, (lp(nL, 400) * 0.10 + crackle(n, 45, int(t0 * 7)) * 0.55) * fade, 1, -0.3)
        add(AL, AR, t0, (lp(nR, 400) * 0.10 + crackle(n, 40, int(t0 * 7) + 3) * 0.55) * fade, 1, 0.3)
    elif a in ('smoke', 'wind'):
        gust = 0.6 + 0.4 * np.sin(2 * np.pi * 0.21 * tt + 1)
        add(AL, AR, t0, lp(nL, 600) * 0.14 * gust * fade, 1, -0.4); add(AL, AR, t0, lp(nR, 600) * 0.14 * gust * fade, 1, 0.4)
    elif a == 'forest':
        add(AL, AR, t0, lp(nL, 500) * 0.07 * fade, 1, -0.3); add(AL, AR, t0, lp(nR, 500) * 0.07 * fade, 1, 0.3)
        r = np.random.default_rng(int(t0 * 100))
        for _ in range(int((t1 - t0) * 1.4)):
            tc = r.uniform(0, t1 - t0 - 0.4); m = int(0.12 * SR); u = np.arange(m) / SR
            f0 = r.uniform(2800, 4200); chirp = np.sin(2 * np.pi * np.cumsum(f0 + 1600 * np.sin(np.pi * u / 0.12)) / SR) * np.sin(np.pi * u / 0.12) ** 2
            add(AL, AR, t0 + tc, chirp * 0.035, 1, r.uniform(-0.8, 0.8))

# ---------------------------------------------------------------- mix
def reverb(x, sec=2.2, seed=1):
    n = int(sec * SR); r = np.random.default_rng(seed)
    ir = r.standard_normal(n) * np.exp(-np.arange(n) / SR * 3.2)
    ir = lp(ir, 5000); ir /= np.sqrt(np.sum(ir ** 2))
    return fftconvolve(x, ir)[:len(x)]

ML += reverb(ML, seed=1) * 0.28; MR += reverb(MR, seed=2) * 0.28
SL += reverb(SL, 1.6, 3) * 0.18; SRt += reverb(SRt, 1.6, 4) * 0.18
# sidechain: music ducks under impacts
duck = np.ones(N)
for e in ev['events']:
    if e['e'] in ('slam', 'stamp') or (e['e'] == 'cut' and e['tr'] in ('flash', 'punch')):
        i0 = int(e['t'] * SR); m = int(0.5 * SR)
        if i0 < N:
            seg = 1 - 0.45 * np.exp(-np.arange(min(m, N - i0)) / SR * 7)
            duck[i0:i0 + len(seg)] = np.minimum(duck[i0:i0 + len(seg)], seg)
L = ML * duck * 0.85 + SL * 0.9 + AL * 0.8
R = MR * duck * 0.85 + SRt * 0.9 + AR * 0.8
fade = np.clip((T - 0.1 - t_all) / 1.2, 0, 1); L *= fade; R *= fade
pk = max(np.abs(L).max(), np.abs(R).max()); L /= pk / 0.8; R /= pk / 0.8
L = np.tanh(L * 1.2) / np.tanh(1.2); R = np.tanh(R * 1.2) / np.tanh(1.2)
out = (np.stack([L, R], 1) * 32000).astype(np.int16)
with wave.open(sys.argv[2], 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(out.tobytes())
print('audio', round(T, 2), 's', file=sys.stderr)
