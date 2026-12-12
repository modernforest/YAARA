import json,re
from ru1 import R as A
from ru2 import R as B
from ru3 import R as C
R={**A,**B,**C}
u=json.load(open('il_segs.json',encoding='utf-8'))
assert len(R)==len(u), (len(R),len(u), sorted(set(range(len(u)))-set(R)))
MAP={u[i]:R[i] for i in range(len(u))}
P='/home/claude/sylvia-art/index.html'
L=open(P,encoding='utf-8').read().split('\n')
M=json.loads(L[2][len('window.__MF='):].rstrip(';'))
h=M['H']['il']
AR='؀-ۿ'
def sub(m):
    s=m.group(0); core=s.strip()
    if not core: return s
    lead=s[:len(s)-len(s.lstrip())]; trail=s[len(s.rstrip()):]
    return lead+MAP[core]+trail
h=re.sub(r"[^<>'\"`\n{}]*["+AR+r"][^<>'\"`\n{}]*",sub,h)
h=h.replace('<html lang="ar" dir="rtl">','<html lang="ru" dir="ltr">')
h=h.replace("const LANG='ar',LOC='ar-u-nu-latn'","const LANG='ru',LOC='ru-RU'")
h=h.replace("direction='rtl'","direction='ltr'")
h=h.replace("intro_ar.mp4","intro_ru.mp4")
left=re.findall(r'.{30}['+AR+r'].{30}',h)
print('arabic left',len(left),left[:5])
M['H']['ru']=h
# pick button
p=M['H']['pick']
if 'data-l="ru"' not in p:
    a='<small>ია 🇬🇪</small></button>'
    assert p.count(a)==1
    M['H']['pick']=p.replace(a,a+'\n  <button type="button" data-l="ru"><span>Русский</span><small>Олеся 🇮🇱</small></button>')
L[2]='window.__MF='+json.dumps(M,ensure_ascii=False).replace('</','<\\/')+';'
open(P,'w',encoding='utf-8').write('\n'.join(L)); print('ok')
