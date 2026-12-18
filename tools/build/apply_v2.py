# Applies pricing v2 + works block directly to built files (safe to run repeatedly).
# usage: python3 apply_v2.py FILE [FILE...]   (Sylvia multi-variant files or Yaara single file)
import json,re,sys,os
sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','prem'))
from gen import prem,pdf_hook
END='/* ===== end upgrade pack ===== */'
OLD=re.compile(r'\n/\* ===== Modern Forest Premium ===== \*/\n.*?observe\(document\.documentElement,\{childList:true,subtree:true\}\);all\(\)\}\)\(\)\}catch\(e\)\{\}\n',re.S)
NEW=re.compile(r'\n/\* ===== Modern Forest Pricing v2 ===== \*/\n.*?observe\(document\.documentElement,\{childList:true,subtree:true\}\);cards\(\)\}\)\(\)\}catch\(e\)\{\}\n',re.S)
def patch(h,v):
  h,n1=OLD.subn('\n',h);h,n2=NEW.subn('\n',h)
  assert h.count(END)==1,(v,'end marker')
  h=h.replace(END,prem(v,h).lstrip('\n')+END,1)
  h=pdf_hook(h,v)
  return h,n1,n2
def dump(o):
  return json.dumps(o,ensure_ascii=False,separators=(',',':')).replace('</','<\\/').replace('\u2028','\\u2028').replace('\u2029','\\u2029').replace('<!--','\\u003c!--')
for f in sys.argv[1:]:
  s=open(f,encoding='utf8').read()
  if 'window.__MF=' in s:
    i=s.find('window.__MF=')+len('window.__MF=');o,e=json.JSONDecoder().raw_decode(s,i)
    assert dump(o)==s[i:e],'roundtrip differs: '+f
    for v in o['H']:
      if v=='pick':continue
      o['H'][v],n1,n2=patch(o['H'][v],v);print(f,v,'old',n1,'v2',n2)
    s=s[:i]+dump(o)+s[e:]
  else:
    s,n1,n2=patch(s,'he');print(f,'he old',n1,'v2',n2)
  open(f,'w',encoding='utf8').write(s)
