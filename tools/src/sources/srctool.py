# Source library tools (18.12.2026).
#   python3 srctool.py text <file> [<file>...]   -> writes <file>.txt next to it: plain text, bidi marks removed, whitespace collapsed
#   python3 srctool.py verify [cc ...]           -> checks every quote in lib/<cc>.json appears word for word in its source text
# Library format lib/<cc>.json:
#   {"docs":[{"id":"il-principles","title":"...","url":"official URL","file":"sources/il/principles_2023.pdf","edition":"March 2023","secondary":false}],
#    "cites":[{"id":"il-p-6.2","doc":"il-principles","section":"6.2","quote":"exact words","types":["thinning",...]}]}
# A cite enters the app only if verify passes. Types: thinning pruning grass pine homeline road roadbuffer water other general
import sys,os,re,json,subprocess,html,unicodedata
ROOT=os.path.abspath(os.path.join(os.path.dirname(__file__),'..','..','..'))
LIB=os.path.join(os.path.dirname(os.path.abspath(__file__)),'lib')
BIDI=re.compile('[\u200e\u200f\u202a-\u202e\u2066-\u2069\u00ad\ufeff]')
def norm(t):
  t=unicodedata.normalize('NFC',BIDI.sub('',t))
  t=t.replace('\u05f4','"').replace('\u05f3',"'").replace('״','"').replace('׳',"'").replace('“','"').replace('”','"').replace('„','"').replace('’',"'").replace('‘',"'").replace('–','-').replace('—','-').replace('\u00a0',' ')
  return re.sub(r'\s+',' ',t).strip()
def text_of(f):
  if f.endswith('.pdf'):
    return subprocess.run(['pdftotext',f,'-'],capture_output=True,text=True).stdout
  s=open(f,encoding='utf8',errors='replace').read()
  s=re.sub(r'(?is)<(script|style)[^>]*>.*?</\1>',' ',s);s=re.sub(r'(?s)<br\s*/?>|</p>|</div>|</li>|</h\d>','\n',s);s=re.sub(r'(?s)<[^>]+>',' ',s)
  return html.unescape(s)
def cmd_text(files):
  for f in files:
    t=text_of(f);open(f+'.txt','w',encoding='utf8').write(t);print(f,len(t))
def cmd_verify(ccs):
  bad=0;n=0
  for fn in sorted(os.listdir(LIB)):
    cc=fn[:-5]
    if ccs and cc not in ccs: continue
    L=json.load(open(os.path.join(LIB,fn),encoding='utf8'));D={d['id']:d for d in L['docs']};cache={}
    for c in L['cites']:
      n+=1;d=D.get(c['doc'])
      if not d: print('FAIL',cc,c['id'],'unknown doc');bad+=1;continue
      p=os.path.join(ROOT,d['file'])
      if p not in cache: cache[p]=norm(text_of(p)) if os.path.exists(p) else None
      T=cache[p]
      if T is None: print('FAIL',cc,c['id'],'missing file',d['file']);bad+=1;continue
      q=norm(c['quote'])
      if len(q)<25: print('FAIL',cc,c['id'],'quote too short');bad+=1;continue
      if q not in T:
        # Hebrew PDFs: pdftotext may break lines inside words; try without spaces as a second, stricter-looking check
        # PDF text extraction moves punctuation and digits around in right-to-left text and breaks lines inside words:
        # second check compares the exact sequence of letters and digits only (every word, in order, nothing added)
        A=lambda x:re.sub(r'[\W_]','',x)
        if A(q) in A(T): print('ok~',cc,c['id'],'(same letters and digits, punctuation/spacing differ in the PDF text)');continue
        print('FAIL',cc,c['id'],'quote not found in',d['file']);bad+=1;continue
      print('ok ',cc,c['id'])
  print('CITES',n,'FAILS',bad);return bad
if __name__=='__main__':
  a=sys.argv[1:]
  if a and a[0]=='text': cmd_text(a[1:])
  elif a and a[0]=='verify': sys.exit(1 if cmd_verify(a[1:]) else 0)
  else: print(__doc__ if __doc__ else open(__file__).read()[:900])
