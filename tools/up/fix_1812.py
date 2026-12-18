"""Small source fixes applied by inject.py (idempotent): purchase e-mail in the right language (es/pt/ka) + a subject line."""
FIXB={'es':[("'Hi, I want to buy the full Sylvia wildfire plan ('+amt.full+' €) para: '","'Hola, quiero comprar el plan completo de Sylvia ('+amt.full+' €) para: '"),("'Hi, I want to buy the Sylvia Essentials plan ('+amt.basic+' €) para: '","'Hola, quiero comprar el resumen urgente de Sylvia ('+amt.basic+' €) para: '"),("' · my email: '","' · mi correo: '")],
 'pt':[("'Hi, I want to buy the full Sylvia wildfire plan ('+amt.full+' €) para: '","'Olá, quero comprar o plano completo da Sylvia ('+amt.full+' €) para: '"),("'Hi, I want to buy the Sylvia Essentials plan ('+amt.basic+' €) para: '","'Olá, quero comprar o resumo urgente da Sylvia ('+amt.basic+' €) para: '"),("' · my email: '","' · o meu e-mail: '")],
 'ka':[("'Hi, I want to buy the full wildfire plan ($'+amt.full+') – დასახლება: '","'გამარჯობა, მსურს სილვიას სრული გეგმის შეძენა ($'+amt.full+') – დასახლება: '"),("'Hi, I want to buy the Essentials plan ($'+amt.basic+') – დასახლება: '","'გამარჯობა, მსურს სილვიას შეჯამების შეძენა ($'+amt.basic+') – დასახლება: '"),("' · my email: '","' · ჩემი ელფოსტა: '")]}
SUBJ=("open('mailto:modernforest.global@gmail.com?body='+encodeURIComponent((t==='full'?",
      "open('mailto:modernforest.global@gmail.com?subject='+encodeURIComponent('Modern Forest – '+(t==='full'?'FULL':'SUMMARY')+' – '+(S.town||''))+'&body='+encodeURIComponent((t==='full'?")
def fix(h,v):
  i=h.find('function paywall(R)')
  if i<0: return h
  j=h.find('\nconst esc=',i);j=j if j>0 else h.find('\nfunction showResults',i)
  if j<0: return h
  s=h[i:j]
  for a,b in FIXB.get(v,[]): s=s.replace(a,b)
  if SUBJ[0] in s and SUBJ[1] not in s: s=s.replace(SUBJ[0],SUBJ[1])
  return h[:i]+s+h[j:]
