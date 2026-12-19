import json,re
STR=json.load(open('/home/claude/up/strings.json',encoding='utf8'))
PATCH=open('/home/claude/up/patch.js',encoding='utf8').read()
HOOK=open('/home/claude/up/hook.js',encoding='utf8').read()
P3D=open('/home/claude/up/patch3d.js',encoding='utf8').read()
PYA=open('/home/claude/up/patch_ya.js',encoding='utf8').read()
PTH=open('/home/claude/up/patch_theme.js',encoding='utf8').read()+open('/home/claude/up/patch_card.js',encoding='utf8').read()
import base64
def _b64(f):return 'data:image/webp;base64,'+base64.b64encode(open(f,'rb').read()).decode()
SIMJS=open('/home/claude/innov/sim/mfsim.js',encoding='utf8').read()
FILMJS=open('/home/claude/innov/house/mffilm.js',encoding='utf8').read()
VILLJS=open('/home/claude/innov/village/mfvill.js',encoding='utf8').read()
import base64 as _b64m
import re as _re,logo_fix as _LF
_h2=open('/home/claude/up/hook2.html',encoding='utf8').read()
_h2,_n=_re.subn(r'(<div class="mf"><img alt="" src=")data:image/png;base64,[A-Za-z0-9+/=]+',lambda m:m.group(1)+_LF.uri('apple.png'),_h2);assert _n==1
HOOK2=_b64m.b64encode(_h2.encode('utf8')).decode()
PH2=open('/home/claude/up/patch_hook2.js',encoding='utf8').read()
PUI=open('/home/claude/up/patch_ui.js',encoding='utf8').read()
PTD='\n'+open('/home/claude/up/patch_today.js',encoding='utf8').read()
PTD+='\n'+open('/home/claude/up/patch_letters.js',encoding='utf8').read()
PBR='\n'+open('/home/claude/up/patch_brand.js',encoding='utf8').read()
PVIS='\n'+open('/home/claude/up/patch_visit.js',encoding='utf8').read()
PLV2='\n'+open('/home/claude/up/patch_lv2.js',encoding='utf8').read()
PKEEP='\n'+open('/home/claude/up/patch_keep.js',encoding='utf8').read()
import sys;sys.path.insert(0,'/home/claude/up');import fix_1812,prompt_q,water_fix,cite
PVAL='\ntry{window.__MFS=S}catch(_){}\n'+open('/home/claude/up/patch_value.js',encoding='utf8').read()
HTS=json.load(open('/home/claude/up/hook_t.json',encoding='utf8'))
SKEY={'en':'en','il':'ar','ma':'ar','sa':'ar','es':'es','pt':'pt','ka':'ka','ru':'ru','he':'he','ja':'ja','hr':'hr','ko':'ko','fr':'fr','tr':'tr','de':'de','it':'it','el':'el'}
import sys as _s;_s.path.insert(0,'/home/claude/up/prem');from gen import prem as PREM
import os
import videos as VIDS
import services as SVCS
import flow as FLOW
import logo_fix as LOGO
_UPD=os.path.dirname(os.path.abspath(__file__))
def inject(h,v):
  if 'Modern Forest upgrade pack' in h: h=re.sub(r'/\* ===== Modern Forest upgrade pack v1 =====.*?/\* ===== end upgrade pack ===== \*/\n','',h,flags=re.S)
  if 'first-run hook' in h: h=re.sub(r'/\* ===== Modern Forest first-run hook v1 =====.*?/\* ===== end first-run hook ===== \*/\n','',h,flags=re.S)
  h=fix_1812.fix(h,v)
  # MF upgrade layer v1 (day mode, action tracker, nav one row, readability) - from session 18.12 (8sR7)
  h=re.sub(r'<style id="mfup">.*?</style>','',h,flags=re.S);h=re.sub(r'<script id="mfupjs">.*?</script>','',h,flags=re.S)
  h=h.replace("s.style.display=''},5000)","s.style.display=''},1500)")
  _c=open(os.path.join(_UPD,'patch_mfup.css'),encoding='utf8').read();_j=open(os.path.join(_UPD,'patch_mfup.js'),encoding='utf8').read()
  assert h.count('</head>')>=1;h=h.replace('</head>','<style id="mfup">'+_c+'</style></head>',1)
  _k=h.rindex('</body>');h=h[:_k]+'<script id="mfupjs">'+_j+'</script>'+h[_k:]
  pk=PATCH.replace('/* ===== end upgrade pack ===== */',P3D+PTH+PH2+PUI+PVAL+PVIS+PTD+(PYA+PREM(v) if v=='he' else PBR.replace('@V@',v)+PREM(v))+'\n'+FLOW.js(v)+'\n'+PLV2+PKEEP+'\n/* ===== end upgrade pack ===== */')
  code=pk.replace('__STR__',json.dumps(STR[SKEY[v]],ensure_ascii=False)).replace("'__V__'",json.dumps(v))
  i=h.index('const S={');j=h.index('\n}\n</script>',i)
  code+=HOOK.replace('__HT__',json.dumps(HTS[SKEY[v]],ensure_ascii=False))
  h=h[:j+1]+code+h[j+1:]
  # prompt: exposed side
  if v=='he':
    a='7) שאלות רק על מידע חסר שישנה המלצה.';b=a+' 8) הצד החשוף ביותר של היישוב (dangerSide): הכיוון שממנו שריפה צפויה להגיע – לפי שיפוע, רציפות היער והרוח האופיינית בעונת השריפות באזור; אם לא ברור – כתוב זאת ב-why.'
  else:
    a='7) questions only about missing information that would change a recommendation.';b=a+' 8) the most exposed side of the community (dangerSide): the direction a wildfire would most likely come from – by slope, forest continuity and the typical fire-season wind in this region; if unclear, say so in why.'
  if '"dangerSide":{"dir"' not in h:
    assert h.count(a)==1,(v,'task');h=h.replace(a,b)
    q='"questions":["..."]';assert h.count(q)==1,(v,'json',h.count(q))
    h=h.replace(q,q+',"dangerSide":{"dir":"N|NE|E|SE|S|SW|W|NW","why":"one sentence"}')
  a2='if(a.risk){h(';k=h.find('async function saveReport');
  if k>0 and 'mfxRep' not in h:
    j=h.find(a2,k);assert j>0,(v,'rep')
    h=h[:j]+"/*mfxRep*/{const sc=mfxScore();if(sc!=null)h(MFX.score+': '+sc+'/100');const ds=a.dangerSide;if(ds&&ds.dir){const di=['N','NE','E','SE','S','SW','W','NW'].indexOf(String(ds.dir).toUpperCase());h(MFX.danger+': '+(di>=0?MFX.dirs[di]:ds.dir));if(ds.why)y=wrapText(x,ds.why,R,y,w,32)+10}}"+h[j:]
  a3="x.font='400 20px Heebo,sans-serif';x.fillStyle='#5a6b62';"
  if 'mfxSup' not in h and a3 in h:
    h=h.replace(a3,"/*mfxSup*/h(MFX.sup_t);y=wrapText(x,MFX.sup+(['il','ru','he'].includes(MFV)?'':' '+MFX.sup_ab),R,y,w,32);y=wrapText(x,MFX.sup_c,R,y,w,32)+10;"+a3,1)
  if '"constraints":[{"kind"' not in h:
    if v=='he':
      a4=' 8) הצד החשוף ביותר';b4=' 9) מקומות שבהם הדרישה הרגילה כנראה לא ניתנת לביצוע (constraints), רק מהסוגים: narrowRoad – לא ניתן לסלול דרך היקפית ברוחב 6 מ׳ (מצוק, שיפוע, מבנים, בעלות) וניתן רק 3–4 מ׳ או פחות; noWater – לא ניתן להניח רשת מים היקפית; highDanger – יער צפוף מאוד עם סכנה חמורה. לכל אחד x,y ונימוק קצר. אל תציע פתרון לאלה.'+a4
    else:
      a4=' 8) the most exposed side';b4=' 9) places where the standard rule likely cannot be met (constraints), only of these kinds: narrowRoad – a 6 m perimeter road cannot be built (cliff, steep slope, structures, ownership) and only 3–4 m or less is possible; noWater – a perimeter water network likely cannot be laid; highDanger – very dense forest with severe danger. For each give x,y and a short reason. Do not propose solutions for them.'+a4
    assert h.count(a4)==1,(v,'cons');h=h.replace(a4,b4)
    q2=',"dangerSide":{"dir":"N|NE|E|SE|S|SW|W|NW","why":"one sentence"}';assert h.count(q2)==1
    h=h.replace(q2,q2+',"constraints":[{"kind":"narrowRoad|noWater|highDanger","x":0-1,"y":0-1,"why":"short reason"}]')
  if 'mfxAlt' not in h and '/*mfxSup*/' in h:
    h=h.replace('/*mfxSup*/',"/*mfxAlt*/{const cs=mfxCons();if(cs.length){h(MFX.alt_t);[...new Set(cs.map(q=>q.kind))].forEach(k=>{y=wrapText(x,'• '+MFX['k_'+k]+': '+(mfxOpen()?MFX['s_'+k]:MFX.alt_teaser),R,y,w,32)});y+=10}}/*mfxSup*/",1)
  h=h.replace('c.height=3200;','c.height=6400;')
  if v=='he':
    h=re.sub(r'<!--mfx3d-src-->.*?<!--/mfx3d-src-->','',h,flags=re.S)
    Y='/home/claude/yaara_real/'
    im=json.dumps({'portrait':_b64(Y+'app_portrait.webp'),'ops':_b64(Y+'app_ops.webp'),'desk':_b64(Y+'app_desk.webp'),'field':_b64(Y+'app_field.webp')})
    blk='<!--mfx3d-src--><script type="text/plain" id="mfx_src_sim">'+SIMJS+'</script><script type="text/plain" id="mfx_src_film">'+FILMJS+'</script><script type="text/plain" id="mfx_src_vill">'+VILLJS+'</script><script type="text/plain" id="mfx_src_hook2">'+HOOK2+'</script><!--/mfx3d-src-->'
    k=h.index('const S={');h=h[:k]+'window.__YAIMG='+im+';'+h[k:] if 'window.__YAIMG=' not in h else re.sub(r'window\.__YAIMG=\{.*?\};',lambda m:'window.__YAIMG='+im+';',h,count=1,flags=re.S)
    i=h.rindex('</body>');h=h[:i]+blk+h[i:]
  # summary PDF: summary-tier heading, and no "no budget" heading when milestones are empty
  k=h.find('async function saveReport')
  if k>0 and '__mfSumH' not in h[k:k+20000]:
    seg=h[k:k+20000]
    seg,n1=re.subn(r'h\((("|\')[^"\'\n]{3,80}\2)\);\(a\.actions\|\|\[\]\)\.forEach',lambda m:'h(window.__mfSumH||'+m.group(1)+');(a.actions||[]).forEach',seg,count=1)
    seg,n2=re.subn(r'(?<![\w.])h\((("|\')[^"\'\n]{3,90}\2)\);\(a\.milestones\|\|\[\]\)\.forEach',lambda m:'if((a.milestones||[]).length)h('+m.group(1)+');(a.milestones||[]).forEach',seg,count=1)
    assert n1==1 and n2==1,(v,'sumH',n1,n2)
    h=h[:k]+seg+h[k+20000:]
  # PDF: section headings get an ember accent bar and more air (luxury report)
  _o="const h=t=>{x.font='800 30px Heebo,sans-serif';x.fillStyle='#0b3d2a';y=wrapText(x,t,R,y,w,40)+6;"
  _n="const h=t=>{/*mfxH2*/y+=12;if(window.__mfHC!==x.canvas){window.__mfHC=x.canvas;window.__mfHeads=[]}window.__mfHeads.push([t,y]);const _r=x.textAlign==='right'||x.direction==='rtl';x.fillStyle='#e4571b';x.fillRect(_r?R-5:R,y-27,5,32);x.font='800 30px Heebo,sans-serif';x.fillStyle='#0b3d2a';y=wrapText(x,t,_r?R-18:R+18,y,w-18,40)+10;"
  if '/*mfxH2*/' not in h: h=h.replace(_o,_n)
  h=prompt_q.apply(h,v)
  h=water_fix.apply(h,v)
  h=cite.apply(h,v)
  # design system v2 (last layer)
  h=re.sub(r'<style id="mfds">.*?</style>','',h,flags=re.S);h=re.sub(r'<script id="mfdsjs">.*?</script>','',h,flags=re.S)
  _c=open(os.path.join(_UPD,'patch_ds.css'),encoding='utf8').read();_j=open(os.path.join(_UPD,'patch_ds.js'),encoding='utf8').read()+'\n'+open(os.path.join(_UPD,'patch_pdfx.js'),encoding='utf8').read()+'\n'+VIDS.js(v)+'\n'+SVCS.js(v)
  h=h.replace('</head>','<style id="mfds">'+_c+'</style></head>',1)
  _k=h.rindex('</body>')
  if h[:_k].endswith('<!--/mfx3d-src-->'):_k-=len('<!--/mfx3d-src-->')
  h=h[:_k]+'<script id="mfdsjs">'+_j+'</script>'+h[_k:]
  h=LOGO.apply(h,v)
  return h
