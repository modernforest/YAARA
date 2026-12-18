"""Add one language to every per-language dictionary. usage: python3 add_lang.py el
Data comes from /home/claude/up/langs/lang_<code>.py. Entries are inserted after the 'ja' entries.
Idempotent: refuses if the code already exists in strings.json."""
import json, re, sys, importlib
sys.path.insert(0, '/home/claude/up'); sys.path.insert(0, '/home/claude/up/langs')
from mfutil import endval
code = sys.argv[1]
D = importlib.import_module('lang_' + code)
J = lambda o: json.dumps(o, ensure_ascii=False)

def jd(path, key, val, check_keys=True, **kw):
    o = json.load(open(path, encoding='utf8'))
    if check_keys and isinstance(val, dict) and 'en' in o and isinstance(o['en'], dict):
        assert set(val) == set(o['en']), (path, set(o['en']) ^ set(val))
    o[key] = val
    json.dump(o, open(path, 'w', encoding='utf8'), ensure_ascii=False, **kw)

S0 = json.load(open('/home/claude/up/strings.json', encoding='utf8'))
if code in S0 and '--force' not in sys.argv: sys.exit('already added: ' + code)
jd('/home/claude/up/strings.json', code, D.S, indent=1)
jd('/home/claude/up/hook_t.json', code, D.H, indent=1)
jd('/home/claude/pw/strings.json', code, D.P, check_keys=False, indent=1)
FC = {k: D.FILM_COMMON[k] for k in D.FILM_COMMON}
jd('/home/claude/innov/village/vstr.json', code, dict(D.V, **FC))
hp = '/home/claude/innov/house/index.html'
s = open(hp, encoding='utf8').read(); i = s.find('"he": {"rtl"'); j = s.rfind('{', 0, i)
o, e = json.JSONDecoder().raw_decode(s, j); o[code] = dict(D.HF, **FC)
open(hp, 'w', encoding='utf8').write(s[:j] + json.dumps(o, ensure_ascii=False) + s[e:])

def ins_after_ja(t, vals, pat=r"(?<![\w.])ja\s*:"):
    ms = list(re.finditer(pat, t)); assert len(ms) == len(vals), (pat, len(ms), len(vals))
    for m, v in reversed(list(zip(ms, vals))):
        vs = m.end()
        while t[vs] == ' ': vs += 1
        e = endval(t, vs); t = t[:e] + ',' + v + t[e:]
    return t
def edit(path, fn):
    t = open(path, encoding='utf8').read(); t2 = fn(t); assert t2 != t, path; open(path, 'w', encoding='utf8').write(t2)

c = code
edit('/home/claude/up/patch_card.js', lambda t: ins_after_ja(t, [f"{c}:{J(D.CARD)}"]))
edit('/home/claude/up/patch_value.js', lambda t: ins_after_ja(t, [f"{c}:{{mo:{D.VALUE_MO},{D.VALUE}}}"]))
edit('/home/claude/up/patch_value.js', lambda t: re.sub(r"(const WATER=/[^/]*)/i", lambda m: m.group(1) + '|' + D.WATER + '/i', t, count=1))
edit('/home/claude/up/patch_visit.js', lambda t: ins_after_ja(t, [f"{c}:{D.VISIT}", f"{c}:{J(D.VIDEO_BTN)}", f"{c}:{J(D.FILM_BTN)}", f"{c}:{J(D.TIP)}", f"{c}:{J(D.MAIL)}"]))
edit('/home/claude/up/patch_ui.js', lambda t: ins_after_ja(t, ['"%s": %s' % (c, J(D.UI))], pat=r'"ja"\s*:'))
edit('/home/claude/up/patch_ui.js', lambda t: re.sub(r"(const W_RE=/[^/]*)/i", lambda m: m.group(1) + '|' + D.WATER + '/i', t, count=1))
edit('/home/claude/innov/sim/sim_tpl.js', lambda t: ins_after_ja(t, [f"{c}:{J(D.SIM)}"]))
edit('/home/claude/up/patch_today.js', lambda t: ins_after_ja(t, [f"{c}:'{c}'", f"{c}:{J(D.TODAY)}"]))
edit('/home/claude/up/patch_brand.js', lambda t: ins_after_ja(t, [f"{c}:'{D.CC}'", f"{c}:'{c}'"]))
edit('/home/claude/up/hook.js', lambda t: t.replace("ja:' m',", f"ja:' m',{c}:{J(D.UNIT)},", 1))
ip = '/home/claude/up/inject.py'
edit(ip, lambda t: t.replace("'ja':'ja',", f"'ja':'ja','{c}':'{c}',", 1))
print('ok', c)
