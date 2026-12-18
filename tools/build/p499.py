import json,re,sys
EUR={'es','pt','el','it','de','fr','hr'}
def conv(h,v):
  n0=h
  if v=='he':
    h=re.sub(r'(?<!\d)50 ₪','19 ₪',h); h=re.sub(r'₪ ?50(?!\d)','₪19',h)
    h=h.replace('PWA={full:{min:50,opts:[]},basic:{min:50,opts:[]}},amt={full:50,basic:50}','PWA={full:{min:19,opts:[]},basic:{min:19,opts:[]}},amt={full:19,basic:19}')
  else:
    h=re.sub(r'(?<![\d.,])\$ ?(?:19|10)(?![\d.,])','$4.99',h)
    h=re.sub(r'(?<![\d.,])(?:19|10)\$','4.99$',h)
    h=re.sub(r'(?<![\d.,])(?:19|10) €','4,99 €',h)
    h=h.replace('PWA={full:{min:19,opts:[19,29,49,99]},basic:{min:10,opts:[10,19,29]}},amt={full:19,basic:10}','PWA={full:{min:4.99,opts:[4.99,9.99,19,49]},basic:{min:4.99,opts:[4.99,9.99,19]}},amt={full:4.99,basic:4.99}')
  h=h.replace('x=Math.round(+x);if(isNaN(x)||x<=0)return false;','x=Math.round(+x*100)/100;if(isNaN(x)||x<=0)return false;')
  h=h.replace('class="pw-oth" data-t="${t}" type="number" inputmode="decimal" min="0" step="1"','class="pw-oth" data-t="${t}" type="number" inputmode="decimal" min="0" step="0.01"')
  return h
if __name__=='__main__':
  for f in ['/home/claude/sylall/index.html','/home/claude/sylka/index.html']:
    s=open(f,encoding='utf-8').read();i=s.find('window.__MF=')+len('window.__MF=');d,e=json.JSONDecoder().raw_decode(s,i)
    for k in d['H']:
      if k=='pick': continue
      d['H'][k]=conv(d['H'][k],k)
    js=json.dumps(d,ensure_ascii=False,separators=(',',':')).replace('</','<\\/').replace('\u2028','\\u2028').replace('\u2029','\\u2029').replace('<!--','\\u003c!--')
    open(f,'w',encoding='utf-8').write(s[:i]+js+s[e:])
  f='/home/claude/yaara/index.html';s=open(f,encoding='utf-8').read();open(f,'w',encoding='utf-8').write(conv(s,'he'))
  print('done')
