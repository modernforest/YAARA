#!/usr/bin/env python3
"""Builds studio/<lang>.json from the Hebrew studio cut (structure, timing, camera, transitions)
and the texts of spec_st4_<lang>.json (captions), plus the price scene from the app's own strings.
usage: python3 studio/make_lang.py <lang>   (inside video/)"""
import json, sys, re, copy, os
L = sys.argv[1]
he = json.load(open('studio/he.json', encoding='utf8'))
old = json.load(open(f'spec_st4_{L}.json', encoding='utf8'))
P = json.load(open('studio/prices.json', encoding='utf8'))[L]
CJK = L in ('ja', 'ko')
SYNTH = {'de', 'el', 'fr', 'hr', 'it', 'ja', 'ka', 'ko', 'tr'}  # their PDF capture is the synthetic test map

def okey(s, blacks):
    k = s['k']
    if k == 'f': return os.path.basename(s['dir'])
    if k == 'v':
        b = os.path.basename(s['src']).split('.')[0]
        if b == 'field_il_clean': return 'field'
        if b == 'girl_embers_a': return 'girl_embers_a' + ('_late' if s['t0'] > 3 else '')
        return b
    if k == 'img':
        b = os.path.basename(s['img'])
        if 'field' in b: return 'field'
        for t in ('3map', '5sim', 'pdf'):
            if t in b: return t
        if b == 'ops_fire.jpg': return 'pdf'
        return b
    if k == 'black':
        blacks.append(s); return 'black%d' % (len(blacks) - 1)
    return k

def hkey(s, blacks):
    if s['k'] == 'phone':
        b = os.path.basename(s['img'])
        return '3map' if '3map' in b else '5sim' if '5sim' in b else 'pdf'
    return okey(s, blacks)

ob = []; omap = {okey(s, ob): s for s in old['segs']}
hb = []
def last_word(t):
    if L == 'ja': return ['__last__']
    w = t.split()
    return [w[-1]] if w else []
def sentences(t):
    if CJK: parts = [p for p in re.split(r'(?<=[。！？])', t) if p.strip()]
    else: parts = [p for p in re.split(r'(?<=[.!?؟])\s+', t) if p.strip()]
    return parts

shots = []
for s in he['shots']:
    k = hkey(s, hb)
    n = copy.deepcopy(s); tx = s.get('text', [])
    if k == 'count':
        continue  # the Israeli statistic stays in the Hebrew/Israeli films only
    if k == 'field':
        o = omap.get('field')
        if o and o['k'] == 'img':
            n = dict(k='img', img=o['img'], beats=s['beats'], tr=s.get('tr'), mv='push', amt=0.08, act=s['act'], snd=s.get('snd', ''), amb='wind')
    if k in ('3map', '5sim', 'pdf'):
        o = omap.get(k)
        n['img'] = o['img']
        if k == '5sim': n['crop'] = [0, 0.165, 1, 0.66]; n['pw'] = 0.84; n['cy'] = 0.40
        if k == 'pdf' and ('ops_fire' in o['img'] or L in SYNTH):
            n = dict(k='img', img='assets/intro/cap/ops_fire.jpg', beats=s['beats'], tr=s.get('tr'), mv='push', amt=0.09, act=s['act'])
        if k == '3map' and L != 'he':
            n['crop'] = [0.02, 0.112, 0.98, 0.525]
    if k == 'logo':
        o = omap['logo']; n['logo'] = o['logo']
    if k == 'prices':
        n.update(kick=P['kick'], title=P['title'], rows=P['rows'], badge='EXPERT')
        if P.get('extra'): n['extra'] = P['extra']
        else: n.pop('extra', None)
        shots.append(n); continue
    o = omap.get(k)
    cap = (o or {}).get('cap') or ['', '']
    kick, title = cap[0], cap[1]
    new = []
    if k == 'fr_f1':
        big = old.get('extra_caps', [{}])[0].get('t', '')
        new.append(dict(tx[0], lines=[big], accent=[]))
        new.append(dict(tx[1], kick=kick, lines=[title]))
    elif k in ('black0', 'black1'):
        ss = sentences(title)
        a = ' '.join(ss[:-1]) if len(ss) > 1 else ''
        b = ss[-1] if ss else ''
        t0 = dict(tx[0], lines=[a] if a else [b], accent=[] if a else last_word(b))
        if kick: t0['kick'] = kick
        else: t0.pop('kick', None)
        new.append(t0)
        if a: new.append(dict(tx[1], lines=[b], accent=last_word(b)))
    elif k == 'black2':
        t0 = dict(tx[0], lines=[title])
        if kick: t0['kick'] = kick
        else: t0.pop('kick', None)
        new.append(t0)
    elif k in ('3map', '5sim', 'pdf'):
        d0 = dict(tx[0], kick={'3map': '01', '5sim': '02', 'pdf': '03'}[k], lines=[title])
        if n['k'] == 'img': d0.pop('y', None)
        new.append(d0)
    else:
        for d in tx:
            d2 = dict(d, lines=[title])
            if kick: d2['kick'] = kick
            else: d2.pop('kick', None)
            d2['accent'] = last_word(title) if d.get('accent') else []
            new.append(d2)
    if any(not d['lines'][0] for d in new if d.get('lines')):
        new = [d for d in new if d.get('lines') and d['lines'][0]]
    n['text'] = new
    shots.append(n)
# first story shot follows the hook directly: dip in
for i, s in enumerate(shots):
    if s['k'] == 'v' and 'girl_clean' in s.get('src', ''): s['tr'] = 'flash'
out = dict(lang=L, rtl=bool(old.get('rtl')), bpm=he['bpm'], shots=shots)
FONTS = {'ja': ('/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc', 0), 'ko': ('/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc', 1),
         'ar': ('/usr/share/fonts/truetype/noto/NotoSansArabic-Bold.ttf', 0), 'ka': ('/usr/share/fonts/truetype/noto/NotoSansGeorgian-Bold.ttf', 0)}
if L in FONTS: out['font'], out['font_index'] = FONTS[L]
if L == 'ja': out['cjk'] = True
json.dump(out, open(f'studio/{L}.json', 'w'), ensure_ascii=False, indent=1)
print(L, len(shots), 'shots', round(sum(s['beats'] for s in shots) * 60 / he['bpm'], 1), 's')
