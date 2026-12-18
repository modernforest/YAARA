# Source quotes layer (18.12.2026). Called from inject.py: h = cite.apply(h, v).
# Embeds the VERIFIED library for the variant's country (tools/src/sources/lib/<cc>.json; build stops if verify fails),
# asks the model to pick a quote id per action ("src"), and shows the quote under every action on screen and in the PDF.
# Without a verified quote the line reads "professional recommendation of the founder, based on practical experience".
import json,os,re,subprocess,sys
HERE=os.path.dirname(os.path.realpath(__file__))
SRC=os.path.abspath(os.path.join(HERE,'..','src','sources'))
CC={'he':'il','il':'il','ru':'il','en':'us'}  # others: same code
QL={'il':'he','us':'en','el':'el'}
L={
 'he':dict(src='מקור:',sec='סעיף',basis='הניתוח בוצע לפי:',founder='המלצה מקצועית של המייסד, לפי ניסיון מעשי',second='מקור משני',orig=''),
 'en':dict(src='Source:',sec='§',basis='This analysis follows:',founder='Professional recommendation of the founder, based on practical experience',second='secondary source',orig=''),
 'ar':dict(src='المصدر:',sec='البند',basis='أُجري التحليل وفق:',founder='توصية مهنية من المؤسس، بناءً على خبرة عملية',second='مصدر ثانوي',orig='اقتباس حرفي من الوثيقة الرسمية بالعبرية'),
 'ru':dict(src='Источник:',sec='раздел',basis='Анализ выполнен по:',founder='Профессиональная рекомендация основателя, основанная на практическом опыте',second='вторичный источник',orig='Дословная цитата из официального документа на иврите'),
 'es':dict(src='Fuente:',sec='art.',basis='El análisis sigue:',founder='Recomendación profesional del fundador, basada en la experiencia práctica',second='fuente secundaria',orig=''),
 'pt':dict(src='Fonte:',sec='art.',basis='A análise segue:',founder='Recomendação profissional do fundador, com base na experiência prática',second='fonte secundária',orig=''),
 'fr':dict(src='Source :',sec='art.',basis='Analyse établie selon :',founder='Recommandation professionnelle du fondateur, fondée sur l’expérience de terrain',second='source secondaire',orig=''),
 'de':dict(src='Quelle:',sec='§',basis='Die Analyse folgt:',founder='Fachliche Empfehlung des Gründers aus der Praxis',second='Sekundärquelle',orig=''),
 'it':dict(src='Fonte:',sec='art.',basis='L’analisi segue:',founder='Raccomandazione professionale del fondatore, basata sull’esperienza pratica',second='fonte secondaria',orig=''),
 'el':dict(src='Πηγή:',sec='άρθρο',basis='Η ανάλυση ακολουθεί:',founder='Επαγγελματική σύσταση του ιδρυτή, με βάση την πρακτική εμπειρία',second='δευτερεύουσα πηγή',orig=''),
 'hr':dict(src='Izvor:',sec='čl.',basis='Analiza je izrađena prema:',founder='Stručna preporuka osnivača, na temelju praktičnog iskustva',second='sekundarni izvor',orig=''),
 'tr':dict(src='Kaynak:',sec='madde',basis='Analiz şu belgelere göre yapıldı:',founder='Kurucunun pratik deneyime dayanan profesyonel önerisi',second='ikincil kaynak',orig=''),
 'ka':dict(src='წყარო:',sec='მუხლი',basis='ანალიზი შესრულდა შემდეგი დოკუმენტების მიხედვით:',founder='დამფუძნებლის პროფესიული რეკომენდაცია, პრაქტიკულ გამოცდილებაზე დაყრდნობით',second='მეორადი წყარო',orig=''),
 'ja':dict(src='出典:',sec='',basis='この分析の根拠:',founder='実務経験に基づく創設者の専門的な推奨',second='二次資料',orig=''),
 'ko':dict(src='출처:',sec='',basis='이 분석의 근거:',founder='실무 경험에 기반한 창립자의 전문 권고',second='2차 자료',orig=''),
}
LK={'he':'he','en':'en','il':'ar','ma':'ar','sa':'ar','ru':'ru','es':'es','pt':'pt','fr':'fr','de':'de','it':'it','el':'el','hr':'hr','tr':'tr','ka':'ka','ja':'ja','ko':'ko'}
JS=open(os.path.join(HERE,'cite.js'),encoding='utf8').read()
CSS=('.mf-cite{margin:8px 0 2px;padding:8px 12px;border-inline-start:3px solid var(--fire,#e4571b);background:color-mix(in oklab,var(--fire,#e4571b) 7%,transparent);'
 'border-radius:0 10px 10px 0;font-size:13.5px;line-height:1.5;color:var(--ink)}[dir=rtl] .mf-cite{border-radius:10px 0 0 10px}'
 '.mf-cite-k{font-weight:800;color:var(--fire,#e4571b)}.mf-cite a{color:inherit;font-weight:700;text-decoration:underline;text-decoration-color:color-mix(in oklab,currentColor 35%,transparent);text-underline-offset:3px}'
 '.mf-cite q{display:block;margin-top:4px;font-style:italic;opacity:.88;quotes:"“" "”"}.mf-cite-o{display:block;margin-top:3px;font-size:11.5px;opacity:.65}'
 '.mf-cite-f{border-inline-start-color:var(--gold,#e9a817);background:color-mix(in oklab,var(--gold,#e9a817) 8%,transparent)}.mf-cite-f .mf-cite-k{color:var(--gold,#e9a817)}'
 '.mf-basis{margin:0 0 14px;padding:12px 14px;border:1px solid var(--line);border-radius:16px;background:rgba(255,255,255,.025);font-size:13.5px;line-height:1.5;color:var(--mut)}.mf-basis b{display:block;color:var(--ink);font-size:14px;margin-bottom:6px}.mf-basis ul{margin:0;padding:0;list-style:none;display:grid;gap:6px}.mf-basis li{padding-inline-start:22px;position:relative}.mf-basis li::before{content:'';position:absolute;inset-inline-start:2px;top:.35em;width:11px;height:13px;border:1.5px solid currentColor;border-radius:2px;opacity:.7}.mf-basis a{color:var(--ink);text-decoration:none;border-bottom:1px solid rgba(255,255,255,.2)}')
_cache={}
def lib(cc):
  if cc in _cache: return _cache[cc]
  f=os.path.join(SRC,'lib',cc+'.json')
  if not os.path.exists(f): _cache[cc]=None;return None
  r=subprocess.run([sys.executable,os.path.join(SRC,'srctool.py'),'verify',cc],capture_output=True,text=True)
  assert r.returncode==0,('source library failed verification',cc,r.stdout[-800:])
  L0=json.load(open(f,encoding='utf8'))
  docs=[{k:d.get(k,'') for k in ('id','title','short','url','edition','secondary')} for d in L0['docs']]
  cites=[{k:c.get(k,'') for k in ('id','doc','section','quote','types','topic')} for c in L0['cites']]
  _cache[cc]=(docs,cites);return _cache[cc]
def apply(h,v):
  if 'id="mfsrc"' in h: h=re.sub(r'<script id="mfsrc">.*?</script>','',h,flags=re.S);h=re.sub(r'<style id="mfsrccss">.*?</style>','',h,flags=re.S)
  cc=CC.get(v,v);got=lib(cc);docs,cites=got if got else ([],[])
  seg=h[h.find('const prompt='):];m=re.search(r'\\?"type\\?":\\?"([^"\\]*\|[^"\\]*)\\?"',seg);assert m,(v,'type enum')
  types=m.group(1).split('|')
  lab=dict(L[LK[v]])
  if not (v in('il','ru') ): lab['orig']=''
  data={'cc':cc,'ql':QL.get(cc,cc),'types':types,'docs':docs,'cites':cites,'L':lab}
  js=json.dumps(data,ensure_ascii=False).replace('</','<\\/')
  blk='<style id="mfsrccss">'+CSS+'</style><script id="mfsrc">window.__MFSRC='+js+';\n'+JS+'</script>'
  h=h.replace('</head>',blk+'</head>',1)
  # prompt: one more field per action, and the list of quote ids at the end of RULES
  if '/*mfxSRCP*/' not in h:
    k=h.find('const prompt=`');j=h.find('`;',k);p=h[k:j]
    p2,n=re.subn(r'("owner\\?":\\?"[^"\\]*\\?")\}\]',lambda m:m.group(1)+',"src":"id from SOURCES or null"}]',p,count=1);assert n==1,(v,'src field')
    h=h[:k]+p2+h[j:]
    k=h.find('const RULES=`');j=h.find('`;',k);assert k>0
    h=h[:j]+'${/*mfxSRCP*/window.__mfSrcPrompt?window.__mfSrcPrompt():""}'+h[j:]
  # screen: under each action, and the basis line at the top of the plan sheet
  k=h.find('function showResults(')
  if k>0 and '__mfCiteH' not in h[k:k+30000]:
    seg=h[k:k+30000]
    seg,n=re.subn(r'(<a class="cta" href="#mf">\$\{cta\(x\.type\)\})',r'${window.__mfCiteH?window.__mfCiteH(x):""}\1',seg,count=1);assert n==1,(v,'cite screen')
    seg,n=re.subn(r'<div class="bd">','<div class="bd">${window.__mfBasisH?window.__mfBasisH():""}',seg,count=1);assert n==1,(v,'basis screen')
    h=h[:k]+seg+h[k+30000:]
  # PDF
  k=h.find('async function saveReport')
  if k>0 and '__mfCiteP' not in h[k:k+20000]:
    seg=h[k:k+20000]
    seg,n=re.subn(r'\(a\.actions\|\|\[\]\)\.forEach\(\(t,i\)=>y=wrapText\(x,(`[^`]*`),R,y,w,32\)\)',lambda m:'(a.actions||[]).forEach((t,i)=>{y=wrapText(x,'+m.group(1)+',R,y,w,32);if(window.__mfCiteP)y=window.__mfCiteP(x,t,R,y,w)})',seg,count=1);assert n==1,(v,'cite pdf')
    seg,n=re.subn(r'(const R=[^;\n]*w2=W-100;)',r'\1if(window.__mfBasisP)y=window.__mfBasisP(x,R,y,w);',seg,count=1);assert n==1,(v,'basis pdf')
    h=h[:k]+seg+h[k+20000:]
  return h
