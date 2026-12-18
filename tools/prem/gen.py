# Modern Forest pricing v2 (18.12.2026): fixed prices, 4 offers, site-visit form,
# post-payment WhatsApp, works block (Israel versions). prem(v) -> JS injected into variant v.
import json,sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import en,tr1,tr2,start as SM,extra as XM,works as WM,v2_en_he,v2_a,v2_b,v2_c
T={**en.T,**tr1.T,**tr2.T,**v2_c.T}
V2={**v2_en_he.L,**v2_a.L,**v2_b.L,**v2_c.L}
ST={**SM.ST,**v2_c.ST}
EX={**XM.EX,**v2_c.EX}
LANG={'en':'en','il':'ar','ma':'ar','sa':'ar','es':'es','pt':'pt','ka':'ka','ja':'ja','el':'el','it':'it','de':'de','tr':'tr','fr':'fr','ko':'ko','hr':'hr','ru':'ru','he':'he'}
EUR={'es','pt','el','it','de','fr','hr'}
ISRAEL={'he','il','ru'}
WA='972543020402'
HEAD={'he':'Modern Forest מבצעת גם את העבודות – עם דוח או בלי דוח','ar':'Modern Forest تنفّذ الأعمال أيضًا – مع تقرير أو بدونه','ru':'Modern Forest выполняет и сами работы – с отчётом или без'}
WALL={'he':'כל השירותים','ar':'كل الخدمات','ru':'Все услуги'}
def prices(v):
  if v=='he': return {'basic':'₪29','full':'₪49','expert':'₪99'}
  if v in EUR: return {'basic':'10 €','full':'15 €','expert':'99 €'}
  return {'basic':'$10','full':'$15','expert':'$99'}
JS=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'prem2.js'),encoding='utf8').read()
def prem(v):
  if v not in LANG: return ''
  l=LANG[v];P=prices(v)
  E=dict(T[l]);E['p']=E['p'].replace('{P}',P['expert'])
  E['more'],E['let']=EX[l]
  st=ST[l]
  W=None
  if v in ISRAEL:
    W=dict(WM.W[l]);W['head']=HEAD[l];W['all']=WALL[l]
  C=dict(v=v,rtl=l in('ar','he'),P=P,V=V2[l],E=E,ST=st[:5],X=v2_c.X[l],W=W,WA=WA)
  return JS.replace('@C@',json.dumps(C,ensure_ascii=False))
