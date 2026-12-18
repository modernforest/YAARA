import json,sys
c=sys.argv[1]
for f in ['/home/claude/sylall/index.html','/home/claude/sylka/index.html']:
  s=open(f,encoding='utf8').read();i=s.find('window.__MF=')+len('window.__MF=')
  o,e=json.JSONDecoder().raw_decode(s,i);o['H'][c]=open(f'/home/claude/gh/yaara/tools/out_{c}.html',encoding='utf8').read()
  js=json.dumps(o,ensure_ascii=False,separators=(',',':')).replace('</','<\\/').replace('\u2028','\\u2028').replace('\u2029','\\u2029').replace('<!--','\\u003c!--')
  open(f,'w',encoding='utf8').write(s[:i]+js+s[e:])
