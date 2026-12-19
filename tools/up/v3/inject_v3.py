#!/usr/bin/env python3
"""Inject the v3 layer (mfv3.js/css + strings) into built app files. Idempotent.
usage: inject_v3.py <file> <variant>   (variant: he, en, il, ma, sa, es, pt, ka, ru, ja, el, it, de, tr, fr, ko, hr)"""
import json,re,sys,os
D=os.path.dirname(os.path.abspath(__file__))
SK={'he':'he','en':'en','il':'ar_il','ma':'ar','sa':'ar','ru':'ru'}
def strings(v):
  en=json.load(open(os.path.join(D,'str_en.json'),encoding='utf8'))
  s=json.load(open(os.path.join(D,'str_%s.json'%SK.get(v,v)),encoding='utf8'))
  for k,val in en.items():
    if k not in s: s[k]=val
  return s
def inject(h,v,app=None):
  h=re.sub(r'<style id="mfv3css">.*?</style>','',h,flags=re.S)
  h=re.sub(r'<script id="mfv3js">.*?</script>','',h,flags=re.S)
  h=re.sub(r'/\* ===== MF v3 host:.*?/\* ===== end v3 host ===== \*/\n','',h,flags=re.S)
  css=open(os.path.join(D,'mfv3.css'),encoding='utf8').read()
  js=open(os.path.join(D,'mfv3.js'),encoding='utf8').read()
  cfg='window.MFV3_V=%s;window.__V3S=%s;%s\n'%(json.dumps(v),json.dumps(strings(v),ensure_ascii=False),('window.MFV3_APP=%s;'%json.dumps(app)) if app else '')
  cfg=cfg.replace('</','<\\/').replace('\u2028','\\u2028').replace('\u2029','\\u2029')
  assert '</script' not in js.lower()
  h=h.replace('</head>','<style id="mfv3css">'+css+'</style></head>',1)
  h=h.replace('</head>','<script id="mfv3js">'+cfg+js+'</script></head>',1)
  host=open(os.path.join(D,'mfv3_host.js'),encoding='utf8').read()
  i=h.index('const S={');j=h.index('\n}\n</script>',i)
  h=h[:j+1]+host+h[j+1:]
  return h
if __name__=='__main__':
  f,v=sys.argv[1],sys.argv[2];h=open(f,encoding='utf8').read();open(f,'w',encoding='utf8').write(inject(h,v,sys.argv[3] if len(sys.argv)>3 else None));print('v3 ->',f,v)
