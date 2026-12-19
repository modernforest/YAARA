python3 - <<'P'
import json,sys
sys.path.insert(0,'/home/claude/up');import inject
for f in ['/home/claude/sylall/index.html','/home/claude/sylka/index.html']:
  s=open(f,encoding='utf8').read();i=s.find('window.__MF=')+len('window.__MF=')
  obj,end=json.JSONDecoder().raw_decode(s,i);H=obj['H']
  for v in ['en','il','ma','sa','es','pt','ka','ru','ja','el','it','de','tr','fr','ko','hr']: H[v]=inject.inject(H[v],v)
  inject.LOGO.sylvia_images(obj['I'])
  obj['X']={'sim':inject.SIMJS,'film':inject.FILMJS,'vill':inject.VILLJS,'hook2':inject.HOOK2}
  js=json.dumps(obj,ensure_ascii=False,separators=(',',':')).replace('</','<\\/').replace('\u2028','\\u2028').replace('\u2029','\\u2029').replace('<!--','\\u003c!--')
  open(f,'w',encoding='utf8').write(s[:i]+js+s[end:])
y=open('/home/claude/yaara/index.html',encoding='utf8').read();open('/home/claude/yaara/index.html','w',encoding='utf8').write(inject.inject(y,'he'))
print('rebuilt')
P
