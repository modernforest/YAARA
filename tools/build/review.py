import json, sys, io, builtins, importlib, re
code = sys.argv[1]
sys.path.insert(0, '/home/claude/gh/yaara/tools'); sys.path.insert(0, '/home/claude/up/langs')
L = importlib.import_module('tr_' + code)
NAMES = {'el': 'Greek', 'ja': 'Japanese', 'it': 'Italian', 'de': 'German', 'tr': 'Turkish', 'fr': 'French', 'ko': 'Korean', 'hr': 'Croatian'}
rows = []  # (section, english, translation)
keep = dict((i, t) for i, t in json.load(open('/home/claude/gh/yaara/tools/keep.json')))
for i, t in sorted(L.T.items()):
    if i in keep and keep[i] != t: rows.append(('App screens', keep[i], t))
for a, b in L.EXTRA: rows.append(('Letters', a.replace('\\n', ' / '), b.replace('\\n', ' / ')))
for k, v in L.SHORT_EXTRA.items(): rows.append(('Short labels', k, v))
# post-script pairs: run the post file with file writes disabled
ro = builtins.open
class W(io.StringIO):
    def __exit__(self, *a): pass
def fake(p, m='r', *a, **k):
    if 'w' in m: return W()
    return ro(p, m, *a, **k)
ns = {'__name__': 'rv', 'open': fake, 'print': lambda *a, **k: None}
src = ro(f'/home/claude/gh/yaara/tools/{code}_post.py', encoding='utf8').read()
exec(compile(src, 'post', 'exec'), ns)
for nm in ('R', 'R2', 'R3'):
    for a, b in ns.get(nm, []):
        if '.test(' in a or 'miss.push' in a: continue
        rows.append(('App screens (more)', re.sub('<[^>]+>', '', a), re.sub('<[^>]+>', '', b)))
def flat(sec, en, tr, pre=''):
    if isinstance(en, dict):
        for k in en:
            if k in tr: flat(sec, en[k], tr[k], pre + k + '.')
    elif isinstance(en, list):
        for i, (x, y) in enumerate(zip(en, tr)): flat(sec, x, y, pre)
    elif isinstance(en, str) and isinstance(tr, str) and en != tr and len(en) > 1:
        rows.append((sec, en, tr))
for path, sec in [('/home/claude/up/strings.json', 'Results & scale'), ('/home/claude/up/hook_t.json', 'Opening screen'), ('/home/claude/pw/strings.json', 'Payment'), ('/home/claude/innov/village/vstr.json', 'Film: village')]:
    o = json.load(ro(path, encoding='utf8')); flat(sec, o['en'], o[code])
hs = ro('/home/claude/innov/house/index.html', encoding='utf8').read(); i = hs.find('"he": {"rtl"'); j = hs.rfind('{', 0, i)
o, _ = json.JSONDecoder().raw_decode(hs, j); flat('Film: house', o['en'], o[code])
D = importlib.import_module('lang_' + code)
def jsdict(path, sec, key_en, key_tr):
    pass
for nm, sec in [('UI', 'Plan summary'), ('SIM', 'Fire simulation'), ('TODAY', 'Your home today'), ('CARD', 'Share card'), ('MAIL', 'Email note')]:
    tr = getattr(D, nm)
    en = getattr(importlib.import_module('lang_en'), nm)
    flat(sec, en, tr)
for nm, sec in [('VIDEO_BTN', 'Buttons'), ('FILM_BTN', 'Buttons'), ('TIP', 'Field photo tip')]:
    flat(sec, getattr(importlib.import_module('lang_en'), nm), getattr(D, nm))
# intro video captions
se = json.load(ro('/home/claude/intro/spec_st4_en.json', encoding='utf8')); st = json.load(ro(f'/home/claude/intro/spec_st4_{code}.json', encoding='utf8'))
for a, b in zip(se['segs'], st['segs']):
    for x, y in zip(a.get('cap', []), b.get('cap', [])):
        if x and x != y and not x.isdigit(): rows.append(('Intro video captions', x, y))
for a, b in zip(se['extra_caps'], st['extra_caps']): rows.append(('Intro video captions', a['t'], b['t']))
def clean(e):
    e = e.replace("Modern Forest's founder and owner, Shai Modani,", "Modern Forest's founder").replace('Founder Shai Modani', 'The founder')
    e = re.sub(r'\s*(WhatsApp:\s*)?\+972[-\d ]+\s*·?', ' ', e); e = e.replace('Modanys@hotmail.com', 'modernforest.global@gmail.com')
    if code == 'tr':
        e = e.replace("Israel\\'s ", '').replace("Israel's ", '').replace(' of Israel', '').replace(' at Israel Fire and Rescue Services', ' at the national fire and rescue service').replace('Outside Israel: r', 'R')
    return e.strip()
rows = [(a, clean(b), c) for a, b, c in rows if not re.search(r'WhatsApp|Shai|Mobile$|^Office$', b) or 'founder' in clean(b).lower()]
rows = [r for r in rows if 'Shai' not in r[1] and '+972' not in r[1] and 'WhatsApp' not in r[1]]
seen = set(); out = []
for r in rows:
    k = (r[1], r[2])
    if k in seen or not r[1].strip(): continue
    seen.add(k); out.append(r)
from openpyxl import Workbook
from openpyxl.styles import Font, Alignment, PatternFill
wb = Workbook(); ws = wb.active; ws.title = 'Review'
lang = NAMES.get(code, code)
ws.append([f'Sylvia · Modern Forest – {lang} texts for native-speaker review']); ws['A1'].font = Font(bold=True, size=14)
ws.append(['Please read the ' + lang + ' column. If a line is wrong, unnatural or unclear, write the correct text in "Correction" and a short note if needed. Leave correct lines empty. Text in ${...} or {…} is filled in by the app – keep it as is.'])
ws.merge_cells('A2:F2'); ws['A2'].alignment = Alignment(wrap_text=True); ws.row_dimensions[2].height = 45
ws.append(['#', 'Section', 'English (source)', lang, 'Correction', 'Note'])
for c in ws[3]: c.font = Font(bold=True, color='FFFFFF'); c.fill = PatternFill('solid', fgColor='0B3D2A')
for n, (sec, en, tr) in enumerate(out, 1): ws.append([n, sec, en, tr, '', ''])
for col, w in zip('ABCDEF', [6, 20, 60, 60, 40, 25]): ws.column_dimensions[col].width = w
for row in ws.iter_rows(min_row=4):
    for c in row: c.alignment = Alignment(wrap_text=True, vertical='top')
ws.freeze_panes = 'A4'
fn = f'/home/claude/review/Sylvia_{lang}_review.xlsx'
import os; os.makedirs('/home/claude/review', exist_ok=True); wb.save(fn); print(fn, len(out))
