#!/usr/bin/env python3
"""Writes studio/he_friend.json (film 2, ~59s cinema) from the approved Kling takes. Beat = 0.75s (80 BPM)."""
import json, os, importlib.util
here = os.path.dirname(os.path.abspath(__file__))
spec = importlib.util.spec_from_file_location('y', os.path.join(here, 'build_yaara_specs.py'))
y = importlib.util.module_from_spec(spec)
import sys; sys.argv = ['x']; _w = sys.stdout; sys.stdout = open(os.devnull, 'w'); spec.loader.exec_module(y); sys.stdout = _w
v, PRICES, END = y.v, y.PRICES, y.END
F = 'kling/friend/'; SH = 'kling/shared/'
S0 = [
 v(F + '2-01_1080p_t1.mp4', 0.3, 5, 'זה קרה גם לי. וגם לחברה הכי טובה שלי.', amb='forest', accent=['הכי', 'טובה', 'שלי.']),
 v(F + '2-02_1080p_t2.mp4', 0.3, 5, 'אחרי השריפה עברנו למושב. היא גרה בבית ממול.', amb='forest', tr='dip'),
 v(F + '2-03_1080p_t2.mp4', 0.2, 6, 'כל לילה – שני הבהובים בפנס. זה היה ה"לילה טוב" שלנו.', amb='forest'),
 v(F + '2-04_1080p_t2.mp4', 0.2, 6, 'אצלם העצים היו צמודים לקיר. אמרתי לאבא שלה. הוא חייך: "אחרי הקיץ נסדר."'),
 v(F + '2-05_1080p_t2.mp4', 0.5, 5, 'הקיץ הגיע מוקדם. ואיתו – הספוטים (גיצים).', act='hook', amb='embers', tr='punch'),
 v(F + '2-05b_1080p_t1.mp4', 1.0, 5, 'הם נחתו בדיוק שם. בערימת העצים שליד הקיר.', act='hook', amb='fire'),
 v(F + '2-06_1080p_t1.mp4', 0.3, 6, 'פינו אותנו באמצע הלילה. כל משפחה במכונית אחרת.', act='hook', amb='wind', tr='whip'),
 v(F + '2-07_1080p_t2.mp4', 0.5, 4, 'לא הספקנו להיפרד.', act='break', amb='wind', accent=['להיפרד.']),
 v(F + '2-12_1080p_t1.mp4', 0.3, 5, None, act='break', amb='fire_far'),
 v(F + '2-08_1080p_t1.mp4', 0.2, 6, 'אותה אש. אותה רוח. הבית עם החצר הנקייה – נשאר.', act='break', amb='wind', tr='dip', accent=['נשאר.']),
 v(F + '2-09_1080p_t2.mp4', 0.3, 6, 'היא עברה לעיר רחוקה. כל לילה הבהבתי. אף אחד לא ענה.', act='break', amb='forest'),
 {'k': 'black', 'beats': 4, 'tr': 'dip', 'act': 'close', 'snd': 'hit', 'text': [
    {'t': 'mid', 'lines': ['לא האש שרפה לה את הבית.'], 'size': 50, 'y': 0.43, 'atb': 0.2},
    {'t': 'mid', 'lines': ['חוסר ההיערכות.'], 'accent': ['חוסר', 'ההיערכות.'], 'size': 64, 'y': 0.53, 'atb': 1.6}]},
 v(SH + 'S1_1080p_t3.mp4', 0.6, 4, 'ספוטים (גיצים) שנוחתים על קרקע נקייה – נכבים.', act='product', amb='embers', accent=['נכבים.']),
 v(SH + 'S2_1080p_t3.mp4', 0.4, 5, 'קו חיץ מאט את האש – וניתן להשתלט עליה.', act='product', amb='fire_far', accent=['להשתלט', 'עליה.']),
 v(F + '2-10_1080p_t1.mp4', 0.3, 8, 'היום, בכל בית|בו המלצותיי יושמו,|גם לאחר שריפה – מתוך הבית,|בהבהוב לשלום, בחזרה לי ענו.', act='turn', amb='forest', tr='leak', accent=['בחזרה', 'לי', 'ענו.']),
 {'k': 'black', 'beats': 6, 'tr': 'dip', 'act': 'close', 'snd': 'hit', 'text': [
    {'t': 'mid', 'lines': ['משאלתי – שתישמע קריאתי.'], 'size': 40, 'y': 0.41, 'atb': 0.2},
    {'t': 'mid', 'lines': ['וכשתגיע האש ותיבחן המלצתי –'], 'size': 40, 'y': 0.47, 'atb': 1.4},
    {'t': 'mid', 'lines': ['הבית שניצל, זו מתנתי.'], 'accent': ['הבית', 'שניצל,', 'זו', 'מתנתי.'], 'size': 50, 'y': 0.545, 'atb': 2.8}]},
 dict(PRICES), dict(END)]
S = S0
for sh in S:
    for d in sh.get('text', []):
        if any('ענו.' in ln for ln in d.get('lines', [])): d['size'] = 42
sp = {'lang': 'he', 'rtl': True, 'bpm': 80, 'shots': S}
json.dump(sp, open(os.path.join(here, 'he_friend.json'), 'w'), ensure_ascii=False, indent=1)
print('he_friend cinema', sum(s['beats'] for s in S if s['k'] in ('v', 'black')) * 0.75, 's  total', sum(s['beats'] for s in S) * 0.75)
