# Pricing v2 + works block test. usage: python3 p2test.py SYLVIA_FILE YAARA_FILE OUTDIR STUB AERIAL [variants...]
import sys,json,os,re,hashlib
def pcode(m,t):
  h=hashlib.sha256(('MF-Sylvia-7c2e9b|'+t+'|'+m.strip().lower()).encode()).hexdigest().upper();return h[:4]+'-'+h[4:8]
from playwright.sync_api import sync_playwright
SY,YA,OUT,STUB,AER=sys.argv[1:6];VS=sys.argv[6:] or ['he','en','il','ma','sa','es','pt','ka','ru','ja','el','it','de','tr','fr','ko','hr']
CH='/opt/pw-browsers/chromium-1243/chrome-linux64/chrome'
EUR={'es','pt','el','it','de','fr','hr'};ISR={'he','il','ru'}
def price(v,k):
  if v=='he':return {'basic':'29 ₪','full':'49 ₪','expert':'99 ₪'}[k]
  n={'basic':10,'full':15,'expert':99}[k];return f'{n} €' if v in EUR else f'${n}'
fails=[]
def ck(v,c,msg):
  if not c:fails.append(f'{v}: {msg}');print('  FAIL',msg)
with sync_playwright() as p:
  b=p.chromium.launch(executable_path=CH,args=['--use-angle=swiftshader','--enable-unsafe-swiftshader'])
  for V in VS:
    print('==',V);pg=b.new_page(viewport={'width':412,'height':860});jc=lambda s:pg.evaluate('s=>document.querySelector(s).click()',s);errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:200]))
    pg.add_init_script(path=STUB);pg.add_init_script("window.__op=[];window.open=(u)=>{window.__op.push(String(u));return null};")
    pg.route('**/*',lambda r: r.continue_() if r.request.url.split(':')[0] in('file','data','blob') else r.abort())
    F=YA if V=='he' else SY
    pg.goto('file://'+F);pg.wait_for_timeout(1000)
    pg.evaluate("localStorage.setItem('mfIntro7','1');localStorage.setItem('mfx_hook6','1');localStorage.removeItem('mf_tier');localStorage.removeItem('mf_svc')")
    if V=='he':pg.reload()
    else:pg.evaluate(f"window.__mfBoot('{V}')")
    pg.wait_for_timeout(1600);pg.evaluate("document.querySelectorAll('.splash,#splash,#mfxHook,#mfGate').forEach(e=>e.remove())");pg.wait_for_timeout(400)
    # start screen
    ch=pg.query_selector('#mfChoose');ck(V,ch,'no chooser')
    if ch:
      t=ch.inner_text();ck(V,len(pg.query_selector_all('#mfChoose [data-opt]'))==4,'chooser options!=4')
      for k in ['basic','full','expert']:ck(V,price(V,k) in t,f'chooser missing {k} price {price(V,k)}')
      ck(V,'100' not in t and '4.99' not in t and '4,99' not in t,'old price in chooser')
      ch.scroll_into_view_if_needed();pg.screenshot(path=f'{OUT}/start_{V}.png')
    wk=pg.query_selector('#mfWorks');ck(V,bool(wk)==(V in ISR),'works on start screen: %s'%bool(wk))
    if wk:
      ck(V,len(pg.query_selector_all('#mfWorks li'))==33,'works items != 33');ck(V,len(pg.query_selector_all('#mfWorks details'))==6,'works groups != 6')
      hdr=pg.inner_text('#mfWorks');ck(V,'Modern Forest' in hdr,'works title')
      if V=='he':ck(V,'Modern Forest מבצעת גם את העבודות – עם דוח או בלי דוח' in hdr,'he works headline')
      ck(V,pg.get_attribute('#mfWorks .mf-wbtn','href').startswith('mailto:modernforest.global@gmail.com?subject='),'works mailto')
      wk.scroll_into_view_if_needed();pg.screenshot(path=f'{OUT}/works_{V}.png')
    # expert modal from chooser
    jc('#mfChoose [data-opt="expert"]');pg.wait_for_timeout(300);m=pg.query_selector('#mfPremM');ck(V,m,'expert modal')
    if m:
      mt=m.inner_text();ck(V,price(V,'expert') in mt,'expert price in modal');pg.screenshot(path=f'{OUT}/expert_{V}.png',full_page=False)
      ck(V,'wa.me' not in m.inner_html(),'WA visible before payment')
      ck(V,pg.get_attribute('#mfOrderE','href').startswith('mailto:modernforest.global@gmail.com'),'expert order mailto')
      pg.evaluate("document.getElementById('mfPremM').remove()")
    jc('#mfChoose [data-opt="visit"]');pg.wait_for_timeout(300)
    ck(V,len(pg.query_selector_all('#mfVisitF input,#mfVisitF select,#mfVisitF textarea'))==14,'visit form fields !=14')
    jc('#mfVisitSend');ck(V,pg.inner_text('.mf-fmsg').strip()!='','visit validation');n0=len(pg.evaluate('window.__op'))
    pg.fill('#mfVisitF [name=name]','Test Person');pg.fill('#mfVisitF [name=mail]','t@example.com');pg.fill('#mfVisitF [name=country]','Testland');pg.fill('#mfVisitF [name=town]','Testville')
    pg.select_option('#mfVisitF [name=type]',index=1);jc('#mfVisitSend');op=pg.evaluate('window.__op')
    ck(V,len(op)==n0+1 and op[-1].startswith('mailto:modernforest.global@gmail.com?subject=') and 'Test%20Person' in op[-1],'visit mailto')
    pg.screenshot(path=f'{OUT}/visit_{V}.png');pg.evaluate("document.getElementById('mfPremM').remove()")
    # analysis
    pg.fill('#geTown','Testville');pg.select_option('#mfxSrc','ge');pg.set_input_files('#fGal',AER);pg.wait_for_timeout(2300)
    jc('#next');pg.wait_for_timeout(500);pg.query_selector('#panel button.fire, #panel .btn.fire').click();pg.wait_for_timeout(4000)
    pw=pg.query_selector('#results .pw');ck(V,pw,'no paywall')
    if pw:
      t=pw.inner_text();ck(V,not pg.query_selector('.pw-oth'),'pay-what-you-want input still there')
      ck(V,price(V,'basic') in t and price(V,'full') in t,'paywall prices')
      ck(V,len(pg.query_selector_all('.pw [data-buy]'))==2,'buy buttons != 2')
      pw.scroll_into_view_if_needed();pg.screenshot(path=f'{OUT}/pw_{V}.png')
      pg.fill('#pwMail','');n0=len(pg.evaluate('window.__op'));jc('.pw [data-buy="full"]');ck(V,len(pg.evaluate('window.__op'))==n0,'bought without email')
      pg.fill('#pwMail','buyer@example.com');jc('.pw [data-buy="full"]');op=pg.evaluate('window.__op');num='49' if V=='he' else '15'
      ck(V,op and op[-1].startswith('mailto:') and num in op[-1].split('body=')[1],'full buy mail amount');jc('.pw [data-buy="basic"]');op=pg.evaluate('window.__op');num='29' if V=='he' else '10'
      ck(V,op[-1].startswith('mailto:') and num in op[-1].split('body=')[1],'basic buy mail amount')
      code=pcode('buyer@example.com','basic');pg.evaluate("document.querySelector('.pw-c').open=true");pg.fill('#pwCode',code);jc('#pwOk');pg.wait_for_timeout(1200)
      ck(V,pg.evaluate("localStorage.getItem('mf_tier')")=='basic','basic code');ck(V,pg.query_selector('#results .pw') and not pg.query_selector('.pw-basic'),'basic tier upgrade card')
    pc=pg.query_selector('#mfPrem');ck(V,pc,'expert card on results')
    if pc:ck(V,price(V,'expert') in pc.inner_text(),'expert price on results')
    wr=pg.query_selector('#mfWorksR');ck(V,bool(wr)==(V in ISR),'works on results')
    if pc:pc.scroll_into_view_if_needed();pg.screenshot(path=f'{OUT}/res_{V}.png')
    # pay expert: enter code in modal
    jc('#mfPrem [data-svc="expert"]');pg.wait_for_timeout(300)
    code=pcode('buyer@example.com','expert');pg.fill('#mfPremM .mf-cm','buyer@example.com');pg.fill('#mfPremM .mf-cc','0000-0000');jc('#mfPremM .mf-cgo');pg.wait_for_timeout(300)
    ck(V,pg.inner_text('#mfPremM .mf-cmsg').strip()!='','bad code message')
    pg.fill('#mfPremM .mf-cc',code);jc('#mfPremM .mf-cgo');pg.wait_for_timeout(900)
    ck(V,pg.query_selector('#mfPremM .mf-paid'),'paid box after expert code')
    ck(V,pg.get_attribute('#mfPremM .mf-wa','href')=='https://wa.me/972543020402','WA link')
    ck(V,pg.evaluate("localStorage.getItem('mf_tier')")=='full','expert code opens full report')
    pg.screenshot(path=f'{OUT}/paid_{V}.png');pg.evaluate("document.getElementById('mfPremM').remove()");pg.wait_for_timeout(600)
    ck(V,not pg.query_selector('#results .pw'),'paywall gone after expert')
    # visit code
    pg.wait_for_timeout(400);jc('#mfPrem [data-svc="visit"]');pg.wait_for_timeout(300);code=pcode('buyer@example.com','visit');pg.fill('#mfPremM .mf-cm','buyer@example.com');pg.fill('#mfPremM .mf-cc',code);jc('#mfPremM .mf-cgo');pg.wait_for_timeout(700)
    ck(V,pg.query_selector('#mfPremM .mf-paid[data-t="visit"] .mf-wa'),'visit paid + WA');pg.evaluate("document.getElementById('mfPremM').remove()")
    # PDF: works block appended for Israel versions
    hs=pg.evaluate("(async()=>{const c1=await window.__mfCap();const s=window.__mfWP;window.__mfWP=null;const c2=await window.__mfCap();window.__mfWP=s;return [c1.height,c2.height]})()")
    print('  pdf heights with/without works',hs);ck(V,(hs[0]>hs[1]+600) if V in ISR else hs[0]==hs[1],'pdf works block')
    body=pg.inner_text('body')
    if V=='tr':ck(V,not re.search('İsrail|Israel|ישראל',body),'tr mentions Israel')
    ck(V,not re.search(r'\b4[.,]99\b',body),'4.99 still visible')
    ck(V,not re.search('כבאי(?!ת)',body),'forbidden word')
    if V not in ISR:ck(V,'516402872' not in body,'company line in Sylvia')
    ck(V,not errs,'page errors %s'%errs)
    pg.close()
  b.close()
print('FAILS',len(fails));[print(' ',f) for f in fails]
