#!/usr/bin/env python3
"""Films 1 (Yaara) and 2 (best friend) in the Sylvia languages, from the approved Hebrew specs
(studio/he_yaara.json, studio/he_friend.json) and studio/film_texts.py.
- Prices: Sylvia prices, $ or € (decisions of 18.12.2026), labels as in the app.
- "Modern Forest also does the works": Israel versions only (he, ru).
- End card: official logo without the Hebrew line + localized tagline + email (Hebrew keeps its own card).
Writes studio/f1_<l>.json and studio/f2_<l>.json.   usage: build_film_langs.py [lang ...]"""
import json, os, sys, copy
here = os.path.dirname(os.path.abspath(__file__)); vid = os.path.dirname(here)
sys.path.insert(0, here); sys.path.insert(0, vid)
from film_texts import TX, HE, ACCENT
import importlib.util
sp = importlib.util.spec_from_file_location('ml', os.path.join(vid, 'make_studio_langs.py'))
ml = importlib.util.module_from_spec(sp); sp.loader.exec_module(ml)

INV = {v: k for k, v in HE.items()}
LOGO = 'assets/logo/vector/mf_logo_transparent_on-dark.png'

def acc(l, key, txt):
    n = ACCENT.get(key, 0)
    if not n or l == 'ja': return []
    w = txt.split(); return w[-n:] if n < 99 else w

def build(l, src, out_name):
    he = json.load(open(os.path.join(here, src), encoding='utf8'))
    st = json.load(open(os.path.join(vid, f'spec_st4_{l}.json'), encoding='utf8'))
    tx = TX[l]
    out = {'lang': l, 'bpm': he['bpm'], **{k: v for k, v in st.items() if k in ('rtl', 'font', 'font_index')}}
    if l == 'ja': out['cjk'] = True
    shots = copy.deepcopy(he['shots'])
    for s in shots:
        for d in s.get('text', []):
            ln = '|'.join(d['lines'])
            key = INV[ln]                       # every Hebrew line must have a translation
            d['lines'] = [' '.join(tx[key].replace('|', ' ').split())]   # the renderer wraps to the frame
            d['accent'] = acc(l, key, tx[key].replace('|', ' '))
            if d.get('kick'): d['kick'] = tx[INV[d['kick']]]
        if s['k'] == 'prices':
            s_, f_, e_, v_, q_, per = ml.X[l]
            cur = (lambda n: f'{n} €') if l in ml.EURO else (lambda n: f'${n}')
            s.update(kick=ml.KICK[l], title=per, badge=tx['BADGE'],
                     rows=[[s_, cur(10)], [f_, cur(15)], [e_, cur(99)], [v_, q_]])
            if l in ml.WORKS: s['extra'] = ml.WORKS[l]
            else: s.pop('extra', None)
        if s['k'] == 'endcard':
            for k in ('works', 'works_big', 'legal'): s.pop(k, None)
            s['logo_img'] = LOGO; s['tag'] = tx['TAG']
            if l in ml.WORKS: s['works'] = ml.WORKS[l]
    out['shots'] = shots
    json.dump(out, open(os.path.join(here, out_name), 'w', encoding='utf8'), ensure_ascii=False, indent=1)

if __name__ == '__main__':
    for l in (sys.argv[1:] or sorted(TX)):
        build(l, 'he_yaara.json', f'f1_{l}.json'); build(l, 'he_friend.json', f'f2_{l}.json')
        print(l, 'ok')
