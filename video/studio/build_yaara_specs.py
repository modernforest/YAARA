#!/usr/bin/env python3
"""Writes studio/he_yaara.json (full cut, ~58s cinema) and studio/he_yaara_app.json (40s app cut)
from the approved Kling takes. Beat = 0.75s (80 BPM)."""
import json, os
K = 'kling/yaara/'; SH = 'kling/shared/'
def v(src, t0, beats, text=None, kick=None, act='story', amb=None, mv='push', amt=0.05, tr='cut', snd='', accent=None, embers=0):
    s = {'k': 'v', 'vert': True, 'src': src, 't0': t0, 'beats': beats, 'mv': mv, 'amt': amt, 'act': act, 'tr': tr}
    if amb: s['amb'] = amb
    if snd: s['snd'] = snd
    if embers: s['embers'] = embers; s['ember_op'] = 0.5
    if text:
        d = {'t': 'line', 'lines': [x.strip() for x in text.split('|')], 'atb': 0.4}
        if kick: d['kick'] = kick
        if accent: d['accent'] = accent
        s['text'] = [d]
    return s
CARD = {'k': 'black', 'beats': 4, 'tr': 'dip', 'act': 'close', 'snd': 'hit', 'text': [
    {'t': 'mid', 'lines': ['לא האש שרפה לנו את הבית.'], 'size': 50, 'y': 0.43, 'atb': 0.2},
    {'t': 'mid', 'lines': ['חוסר ההיערכות.'], 'accent': ['חוסר', 'ההיערכות.'], 'size': 64, 'y': 0.53, 'atb': 1.6}]}
PRICES = {'k': 'prices', 'beats': 8, 'tr': 'blur', 'act': 'prices', 'snd': 'rise', 'kick': 'המחירון', 'title': 'תשלום חד־פעמי',
          'rows': [['תקציר', '₪29'], ['דוח מלא', '₪49'], ['דוח מומחה', '₪99'], ['סיור שטח', 'הצעת מחיר']], 'hi': 2, 'badge': 'מומלץ',
          'extra': 'Modern Forest מבצעת גם את העבודות', 'card_t0': 1.0}
END = {'k': 'endcard', 'beats': 9, 'tr': 'flash', 'act': 'end', 'stamp': 0.9,
       'logo_img': 'assets/logo/vector/mf_logo_transparent_on-dark_he.png',   # official logo, Hebrew line included
       'works': 'Modern Forest | מבצעת גם את העבודות', 'works_big': True,
       'email': 'modernforest.global@gmail.com',
       'legal': 'Modern Forest מבית א.א.י.נ.ך מסחר בע״מ · ח.פ. 516402872'}

def film(full):
    b = (lambda f, a: f if full else a)
    S = []
    if full: S.append(v(K + '1-01_1080p_t3.mp4', 0.2, 5, 'הייתי בת שמונה. גרנו בבית בודד, בעומק היער.', amb='forest', amt=0.04))
    S.append(v(K + '1-02_1080p_t2.mp4', 0.2, b(6, 5), 'החצר לא טופלה שנים. אף אחד לא חשב על זה.' if full else 'הייתי בת שמונה. גרנו בבית בודד, בעומק היער.', amb='forest', tr='dip' if full else 'cut'))
    S.append(v(K + '1-03a_1080p_t3.mp4', 0.4, b(5, 4), 'השריפה פרצה ביער סמוך. אבא אמר שאין מה לדאוג.', amb='wind'))
    S.append(v(K + '1-03_1080p_t4.mp4', 1.2, b(5, 4), 'הם נחתו מהשמיים, בוערים.', kick='ואז הגיעו הספוטים (גיצים)', act='hook', amb='embers', embers=18))
    S.append(v(K + '1-04_1080p_t3.mp4', 1.0, b(5, 4), 'הם נחתו בחצר שלא טופלה. בעשב היבש. בערימת העצים שליד הקיר.', act='hook', amb='embers', tr='punch'))
    S.append(v(K + '1-05_1080p_t3.mp4', 0.6, b(5, 4), 'לאורנים היו ענפים עד הקרקע. האש טיפסה בהם עד הגג.', act='hook', amb='fire', mv='tiltU', amt=0.06))
    S.append(v(K + '1-06_1080p_t2.mp4', 1.4, b(5, 4), None, act='hook', amb='fire_far', tr='whip'))
    S.append(v(K + '1-07_1080p_t4.mp4', 0.3, b(7, 5), 'ניצלנו.', act='break', amb='wind', tr='dip', amt=0.03))
    S.append(v(K + '1-08_1080p_t3.mp4', 0.0, b(5, 4), 'הבית – לא.', act='break', amb='wind', accent=['לא.'], amt=0.03))
    S.append(dict(CARD))
    S.append(v(K + '1-09_1080p_t2.mp4', 0.0, b(5, 4), 'היום, ב־Modern Forest, אני מלמדת איך להציל את הבית.', act='turn', amb='forest', tr='leak'))
    S.append(v(K + '1-10_1080p_t3.mp4', 0.3, b(5, 4), 'מרחיקים את העצים מהקיר. מנקים את החצר. מרימים את הנוף.', act='turn'))
    S.append(v(SH + 'S1_1080p_t3.mp4', 0.6, b(5, 4), 'ספוטים (גיצים) שנוחתים על קרקע נקייה – נכבים.', act='product', amb='embers', accent=['נכבים.']))
    S.append(v(SH + 'S2_1080p_t3.mp4', 0.4, b(6, 5), 'קו חיץ מאט את האש – וניתן להשתלט עליה.', act='product', amb='fire_far', accent=['להשתלט', 'עליה.']))
    if full: S.append(v(K + '1-11_1080p_t3.mp4', 0.3, 5, 'היום גם אני גרה ביער. בבית שמוכן.', act='turn', amb='forest', tr='dip', accent=['שמוכן.']))
    S += [dict(PRICES), dict(END)]
    return {'lang': 'he', 'rtl': True, 'bpm': 80, 'shots': S}

here = os.path.dirname(os.path.abspath(__file__))
for name, full in (('he_yaara', True), ('he_yaara_app', False)):
    sp = film(full)
    json.dump(sp, open(os.path.join(here, name + '.json'), 'w'), ensure_ascii=False, indent=1)
    cin = sum(s['beats'] for s in sp['shots'] if s['k'] in ('v', 'black')) * 0.75
    print(name, 'cinema', cin, 's  total', sum(s['beats'] for s in sp['shots']) * 0.75, 's')
