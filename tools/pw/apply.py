import json,re,sys
STR=json.load(open('/home/claude/pw/strings.json'))
VL={'en':'en','il':'ar','ma':'ar','sa':'ar','es':'es','pt':'pt','ka':'ka','ru':'ru'}
SETAMT=r"""const setAmt=(t,x)=>{x=Math.round(+x*100)/100;if(isNaN(x)||x<=0)return false;const fl=card.querySelector(`.pw-fl[data-t="${t}"]`);let k=0;try{k=+localStorage.getItem('mf_pwi')||0;localStorage.setItem('mf_pwi',k+1)}catch(_){k=Math.floor(Math.random()*9)}const pick=L=>L[k%L.length];let msg;if(x<PWA[t].min){x=PWA[t].min;msg=pick(PWT.lo)}else msg=pick(x>=50?PWT.big:PWT.hi);if(fl){fl.textContent=msg;fl.hidden=false}amt[t]=x;const ip=card.querySelector(`.pw-oth[data-t="${t}"]`);if(ip){ip.value=x;ip.dataset.done=String(x)}return true};
  const pwOth=t=>{const n=card.querySelector(`.pw-oth[data-t="${t}"]`);const v=n?String(n.value).trim():'';if(n&&v!==''&&n.dataset.done===v)return true;if(v===''||!setAmt(t,parseFloat(v.replace(',','.')))){const fl=card.querySelector(`.pw-fl[data-t="${t}"]`);if(fl){fl.textContent=PWT.empty;fl.hidden=false}n&&n.focus();return false}return true};"""
def fix(h,v):
  L=STR[VL[v]]
  m=re.search(r'const PWT=(\{.*?\}),PWA=',h);old=json.loads(m.group(1))
  new=dict(old);new.update({k:L[k] for k in ['intro','other','empty','up','lo','hi','big']})
  h=h[:m.start(1)]+json.dumps(new,ensure_ascii=False)+h[m.end(1):]
  def R(a,b,cnt=1):
    nonlocal h
    c=h.count(a);assert c==cnt,(v,a[:80],c);h=h.replace(a,b)
  R(old['intro'],L['intro']);R(old['up'],L['up'])
  R("${PWA[t].opts.map(x=>`<button type=\"button\" class=\"pw-chip${x===amt[t]?' on':''}\" data-v=\"${x}\">$${x}</button>`).join('')}","")
  h,c=re.subn(r'<b class="pw-amt" data-t="full">\$\d+</b>','',h);assert c==1,v
  h,c=re.subn(r'<div class="pw-rib">[^<]*</div>','',h);assert c==1,v
  h,c=re.subn(r'(data-buy="full">)[^<]*?(?:&nbsp;|\s)*–\s*(?:<bdi dir="ltr">)?<span class="pw-bv" data-t="full">\$\d+</span>(?:</bdi>)?',lambda m:m.group(1)+L['btn'],h);assert c==1,v
  h,c=re.subn(r"\$\{tier==='basic'\?'':`<div class=\"pw-t\">.*?</button></div>`\}",'',h,flags=re.S);assert c==1,v
  i=h.index('const setAmt=(t,x)=>{');j=h.index("card.querySelectorAll('.pw-chip')",i)
  h=h[:i]+SETAMT+'\n  '+h[j:]
  R("const t=btn.dataset.buy;pwOth(t);","const t=btn.dataset.buy;if(!pwOth(t))return;")
  R('.pw .pw-oth{width:auto;flex:1 1 120px;max-width:170px;margin:0;min-height:40px}','.pw .pw-oth{width:100%;flex:1 1 100%;max-width:300px;margin:0 auto;min-height:48px;font-size:18px;font-weight:800;text-align:center}')
  return h
for f in sys.argv[1:]:
  s=open(f).read();i=s.find('window.__MF=')+12;o,e=json.JSONDecoder().raw_decode(s,i)
  for v in VL: o['H'][v]=fix(o['H'][v],v)
  js=json.dumps(o,ensure_ascii=False,separators=(',',':')).replace('</','<\\/').replace('\u2028','\\u2028').replace('\u2029','\\u2029').replace('<!--','\\u003c!--')
  open(f,'w').write(s[:i]+js+s[e:]);print('ok',f)
