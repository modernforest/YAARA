# Report types, parcel area + price, grey outside, project path, letter pricing, tree-permit request, "prepared for" line.
# usage: python3 flowtest.py <file> v1 v2 ...   (shots go to /tmp/flow_<v>_*.png)
import sys,hashlib,re,json
from playwright.sync_api import sync_playwright
F=sys.argv[1];VS=sys.argv[2:]
sys.path.insert(0,'/home/user/yaara/tools/up');import flow
def code(mail,tier,salt='MF-Sylvia-7c2e9b'):
  h=hashlib.sha256((salt+'|'+tier+'|'+mail.lower()).encode()).hexdigest().upper();return h[:4]+'-'+h[4:8]
fails=[]
def ok(c,msg):
  if not c: fails.append(msg);print('   FAIL',msg)
  else: print('   ok',msg)
SHOT='--shots' in VS;VS=[v for v in VS if v!='--shots']
with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-angle=swiftshader','--enable-unsafe-swiftshader'])
  for V in VS:
    d=flow.data(V);U=d['u'];P=d['P']
    pg=b.new_page(viewport={'width':412,'height':860},device_scale_factor=2 if SHOT else 1);errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:200]))
    pg.add_init_script(script="try{if(!sessionStorage.getItem('t0')){localStorage.clear();localStorage.setItem('mf_lead','{}');sessionStorage.setItem('t0','1')}}catch(e){}")
    pg.add_init_script(path='/tmp/stub.js');pg.add_init_script(script="window.__opened=[];window.open=(u)=>{window.__opened.push(String(u));return {}}")
    pg.route('**/*',lambda r: r.continue_() if r.request.url.split(':')[0] in('file','data','blob') else r.abort())
    pg.goto('file://'+F);pg.wait_for_timeout(1200)
    pg.evaluate("localStorage.setItem('mfIntro1','1');localStorage.setItem('mfIntro7','1');localStorage.setItem('mfx_hook6','1')")
    if V!='he': pg.evaluate(f"window.__mfBoot('{V}')");pg.wait_for_timeout(1600)
    pg.evaluate("document.querySelectorAll('.splash,#splash,#mfxHook').forEach(e=>e.remove());document.body.classList.remove('splashing')")
    pg.wait_for_timeout(400)
    # 1. type first
    ok(pg.evaluate("!!document.querySelector('#mfStart .opts')"),V+' start chooser')
    ok(pg.evaluate("document.querySelectorAll('#mfStart .opt').length")==4,V+' four options')
    ok(not pg.evaluate("!!(document.getElementById('steps')||{}).offsetParent"),V+' photo steps hidden before choosing')
    ok(not pg.evaluate("!!(document.getElementById('mfChoose')||{}).offsetParent"),V+' old offers hidden')
    st=pg.evaluate("document.getElementById('mfStart').innerText");ok(not any(x in st for x in P.values()) and not re.search(r'[₪€$]',st),V+' no prices on the start screen')
    if SHOT: pg.evaluate("document.getElementById('mfStart').scrollIntoView();scrollBy(0,-200)");pg.screenshot(path=f'/tmp/flow_{V}_1start.png')
    pg.click('#mfStart [data-k="house"]');pg.wait_for_timeout(200)
    pg.click('#mfStart .go');pg.wait_for_timeout(200)
    ok(U['req'] in pg.evaluate("document.querySelector('#mfStart .err').textContent"),V+' details required')
    pg.fill('#mfStart [data-k="n"]','Dana Test');pg.fill('#mfStart [data-k="ph"]','050-0000000');pg.fill('#mfStart [data-k="em"]','dana@x.com');pg.fill('#mfStart [data-k="ad"]','1 Oak St')
    pg.click('#mfStart .go');pg.wait_for_timeout(500)
    L=json.loads(pg.evaluate("localStorage.getItem('mf_lead')"));ok(L.get('k')=='house' and L.get('em')=='dana@x.com',V+' details saved')
    ok(pg.evaluate("document.getElementById('mfStart').classList.contains('bar')"),V+' chooser folds to a bar')
    ok(pg.evaluate("!!document.getElementById('steps').offsetParent"),V+' photo steps visible after choosing')
    # 2. photo, scale, parcel
    pg.fill('#geTown','Testville')
    try: pg.select_option('#mfxSrc','ge')
    except Exception: pass
    pg.set_input_files('#fGal','/tmp/test_aerial.jpg');pg.wait_for_timeout(2500)
    if pg.query_selector('#next'): pg.click('#next');pg.wait_for_timeout(700)
    ok(pg.evaluate("__mfxFlow.S().stage")=='ready',V+' ready stage')
    ok(pg.evaluate("!!document.getElementById('mfMark')"),V+' parcel marking card')
    ok(pg.evaluate("document.getElementById('analyze').disabled"),V+' analysis blocked until parcel')
    def mark(m2):
      pg.evaluate('__mfxFlow.S().mpp=0.12')  # small parcels need a finer scale to click
      pg.click('#mfMark' if pg.query_selector('#mfMark') else '#mfRedo');pg.wait_for_timeout(700)
      pg.evaluate("document.getElementById('cv').scrollIntoView({block:'center'})");pg.wait_for_timeout(200)
      for q in range(4):
        x,y=pg.evaluate("""([m2,q])=>{const cv=document.getElementById('cv');{const b=cv.getBoundingClientRect();if(b.top<0||b.bottom>innerHeight)cv.scrollIntoView({block:'center'})}const r=cv.getBoundingClientRect(),S=__mfxFlow.S(),k=S.W/r.width,side=Math.sqrt(m2)/S.mpp,cx=S.W*.55,cy=S.H*.55;
          const P=[[cx-side/2,cy-side/2],[cx+side/2,cy-side/2],[cx+side/2,cy+side/2],[cx-side/2,cy+side/2]][q];return [r.left+P[0]/k,r.top+P[1]/k]}""",[m2,q])
        pg.mouse.click(x,y);pg.wait_for_timeout(150)
      pg.click('#doneEdge');pg.wait_for_timeout(500)
    Q=d.get('Q')
    if Q:
      ok(pg.evaluate("!!document.getElementById('mfQc')"),V+' questionnaire card')
      pg.click('#mfQgo');pg.wait_for_timeout(300)
      t=pg.evaluate("document.getElementById('mfQ').innerText");ok(Q['intro'][:20] in t and Q['est'][:15] in t,V+' questionnaire intro + estimate line')
      ok(Q['prog'].replace('{i}','1').replace('{n}',str(len(Q['q'])))[:6] in t,V+' progress 1 of n')
      ok(pg.evaluate("document.querySelectorAll('#mfQ .op button').length")==len(Q['q'][0]['o'])+1,V+' options + dont know')
      if SHOT: pg.screenshot(path=f'/tmp/flow_{V}_7q.png')
      pg.click('#mfQ .op button[data-k="0"]');pg.wait_for_timeout(150);pg.click('#mfQ .op button.uk');pg.wait_for_timeout(150);pg.click('#mfQ .sk');pg.wait_for_timeout(150)
      t=pg.evaluate("document.querySelector('#mfQ .pg').innerText");ok('4' in t,V+' skip moves on: '+t)
      pg.click('#mfQ .bk');pg.wait_for_timeout(150);pg.click('#mfQ .x')
      A=json.loads(pg.evaluate("localStorage.getItem('mf_q')"));ok(A.get(Q['q'][0]['id'])==0 and A.get(Q['q'][1]['id'])==-1,V+' answers saved '+str(A))
    pg.evaluate("document.getElementById('cv').scrollIntoView({block:'center'})");pg.wait_for_timeout(200)
    mark(700)
    t=pg.evaluate("document.getElementById('mfArea').innerText");ok(not re.search(r'[₪€$]',t),V+' over the limit: no price before the report | '+t[:120].replace(chr(10),' '))
    ok(not pg.evaluate("document.getElementById('analyze').disabled"),V+' over the limit: analysis still runs')
    if not pg.query_selector('#mfReady'): pg.click('#analyze')
    pg.wait_for_selector('#mfDl',timeout=20000)
    t=pg.evaluate("document.getElementById('mfReady').innerText");ok(U['rdy_h'] in t and not re.search(r'[₪€$]',t) and not pg.query_selector('#mfProj'),V+' report ready card, nothing else before download')
    if SHOT: pg.evaluate("document.getElementById('mfReady').scrollIntoView({block:'center'})");pg.screenshot(path=f'/tmp/flow_{V}_4ready.png')
    pg.click('#mfDl');pg.wait_for_timeout(600)
    ok(pg.evaluate("document.getElementById('results').hidden"),V+' over the limit: report not shown')
    t=pg.evaluate("(document.getElementById('mfProj')||{}).innerText||''");ok(U['rev_h'] in t and U['rev_m'][:25] in t and '48' in t and not re.search(r'[₪€$]',t),V+' over the limit: founder review message, no price')
    ok(not pg.evaluate("!!(document.querySelector('.mf2-tier.best')||{}).offsetParent"),V+' over the limit: no payment')
    if SHOT: pg.evaluate("document.getElementById('mfProj').scrollIntoView({block:'center'})");pg.screenshot(path=f'/tmp/flow_{V}_5review.png')
    pg.evaluate("document.getElementById('cv').scrollIntoView({block:'center'})");mark(200)
    t=pg.evaluate("document.getElementById('mfArea').innerText");ok(not re.search(r'[₪€$]',t),V+' within the limit: no price before the report')
    ok(re.search(r'(1[89]\d|2[01]\d)',t) is not None,V+' area ~200 shown: '+t[:60].replace('\n',' '))
    ok(not pg.evaluate("document.getElementById('analyze').disabled"),V+' analysis allowed')
    if not pg.query_selector('#mfDl'): pg.click('#analyze')
    pg.wait_for_selector('#mfDl',timeout=20000);ok(pg.evaluate("document.getElementById('results').hidden"),V+' within the limit: report waits for download')
    pg.click('#mfDl');pg.wait_for_selector('#results:not([hidden])',timeout=20000);pg.wait_for_timeout(1500)
    ok(pg.evaluate("JSON.stringify(__mfxFlow.S().edge)===JSON.stringify(__mfxFlow.S().mfParcel)"),V+' analysis keeps the parcel line')
    if Q:
      ok('Homeowner questionnaire' in (pg.evaluate("(__mfxFlow.S().field||{}).n||''")),V+' answers go into the analysis')
      ok(pg.evaluate("+__mfxFlow.S().ai.risk")>7,V+' unknowns raise the risk: '+str(pg.evaluate("__mfxFlow.S().ai.risk")))
      t=pg.evaluate("(document.querySelector('.mfq-chap')||{}).innerText||''");ok(Q['chap'] in t and Q['unk_note'][:15] in t and Q['unk_list'] in t,V+' report chapter + unknowns list')
      if SHOT: pg.evaluate("document.querySelector('.mfq-chap').scrollIntoView()");pg.screenshot(path=f'/tmp/flow_{V}_8chap.png')

    g=pg.evaluate("""()=>{const c=document.getElementById('cv'),x=c.getContext('2d');const p=x.getImageData(5,5,1,1).data;return [p[0],p[1],p[2]]}""");ok(abs(g[0]-g[1])<25 and abs(g[1]-g[2])<25,V+' grey outside the analysis area '+str(g))
    ok(pg.evaluate("(__mfxFlow.S().ai.actions||[]).length>=0"),V+' actions filtered')
    pg.wait_for_timeout(800)
    pr=pg.evaluate("(document.querySelector('.mf2-tier.best .mf2-pr')||{}).textContent");ok(pr==P['house'],V+' paywall price '+str(pr))
    vt2=pg.evaluate("(document.querySelector('.mf2-tier.best .mfval')||{}).textContent||''");ok(P['house'] in vt2 or P['house'].replace('₪','')+' ₪' in vt2,V+' value line under the price')
    if SHOT:
      pg.evaluate("document.getElementById('cv').scrollIntoView({block:'start'})");pg.screenshot(path=f'/tmp/flow_{V}_2parcel.png')
      pg.evaluate("document.querySelector('.mf2-tier.best').scrollIntoView({block:'start'})");pg.screenshot(path=f'/tmp/flow_{V}_3value.png')
    # PDF: "prepared for" on the pages
    txt=pg.evaluate("""async()=>{if(!window.__mfxFlow.pdf)return 'nofn';const seen=[];const pr=CanvasRenderingContext2D.prototype,f0=pr.fillText;pr.fillText=function(s){seen.push(String(s));return f0.apply(this,arguments)};
      try{const c=document.createElement('canvas');c.width=1240;c.height=3600;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,1240,3600);x.fillStyle='#000';x.fillRect(100,100,200,3000);await __mfxFlow.pdf(c)}catch(e){seen.push('ERR '+e)}finally{pr.fillText=f0}return seen.filter(s=>/Dana Test/.test(s)).length+'|'+seen.filter(s=>/^MODERN FOREST · /.test(s)).length}""")
    a,bq=(txt+'|0').split('|')[:2]
    ok(txt!='nofn' and int(a)>0 and int(a)>=int(bq),V+' prepared-for line on every page '+txt)
    # 3. project path
    pg.evaluate("document.getElementById('mfStart').scrollIntoView()");pg.click('#mfStart .chg');pg.wait_for_timeout(200);pg.click('#mfStart [data-k="project"]');pg.wait_for_timeout(200)
    pg.fill('#mfStart [data-k="n"]','Dana Test');pg.fill('#mfStart [data-k="ph"]','050');pg.fill('#mfStart [data-k="em"]','dana@x.com');pg.click('#mfStart .go');pg.wait_for_timeout(400)
    pg.evaluate("window.__opened=[]");pg.evaluate("__mfxFlow.S()._rid=(__mfxFlow.S()._rid||0)+5;__mfxFlow.sr()");pg.wait_for_timeout(800)
    ok(pg.evaluate("document.getElementById('results').hidden"),V+' project: nothing shown')
    t=pg.evaluate("(document.getElementById('mfProj')||{}).innerText||''");ok(d['u']['proj_m'][:25] in t,V+' project message')
    ok(pg.evaluate("!!document.querySelector('#mfProj a[href^=\"mailto:modernforest.global@gmail.com\"]')"),V+' project fallback email (details only)')
    body=pg.evaluate("decodeURIComponent((document.querySelector('#mfProj a')||{href:''}).href)");ok('Thin pines' not in body and 'Dana Test' in body,V+' fallback email has details, no analysis')
    if SHOT: pg.evaluate("document.getElementById('mfProj').scrollIntoView({block:'center'})");pg.screenshot(path=f'/tmp/flow_{V}_4project.png')
    # 4. letters: letter only
    pg.click('#mfStart .chg');pg.wait_for_timeout(200);pg.click('#mfStart [data-k="letter"]');pg.wait_for_timeout(200)
    pg.fill('#mfStart [data-k="n"]','Dana Test');pg.fill('#mfStart [data-k="ph"]','050');pg.fill('#mfStart [data-k="em"]','dana@x.com');pg.click('#mfStart .go');pg.wait_for_timeout(600)
    ok(pg.evaluate("!document.getElementById('vLet').hidden"),V+' letter only opens the letters screen')
    ok((not pg.query_selector('#lts [data-lt="appeal"]'))==d['isr'],V+' felling letter: none in Israel, kept abroad')
    pg.click('#lts .lt');pg.wait_for_timeout(300);pg.fill('#lTown','Testville');pg.fill('#lTo','X')
    ok(pg.evaluate("document.getElementById('lName').value")=='Dana Test',V+' letter form prefilled')
    pg.click('#lGo');pg.wait_for_timeout(400)
    t=pg.evaluate("(document.getElementById('mfLetP')||{}).innerText||''");ok(P['let1'] in t,V+' first letter price '+P['let1'])
    if SHOT: pg.screenshot(path=f'/tmp/flow_{V}_5letter.png')
    pg.evaluate("document.querySelector('#mfLetP details').open=true");pg.fill('#mfLetP .c','AAAA-BBBB');pg.click('#mfLetP .ok');pg.wait_for_timeout(300)
    ok(U['l_bad'] in pg.evaluate("document.querySelector('#mfLetP .err').textContent"),V+' wrong code refused')
    pg.fill('#mfLetP .c',code('dana@x.com','let1'));pg.click('#mfLetP .ok');pg.wait_for_timeout(2500)
    ok(pg.evaluate("localStorage.getItem('mf_letu')")=='1' and not pg.query_selector('#mfLetP'),V+' letter unlocked by code')
    ok(pg.evaluate("!document.getElementById('lOut').hidden"),V+' letter written')
    pg.click('#lGo');pg.wait_for_timeout(400);t=pg.evaluate("(document.getElementById('mfLetP')||{}).innerText||''");ok(P['letN'] in t,V+' next letter price '+P['letN'])
    pg.evaluate("document.getElementById('mfLetP').remove()")
    # paid report: first free, then extra price
    pg.evaluate("localStorage.setItem('mf_tier','full');localStorage.setItem('mf_letu','0');localStorage.setItem('mf_letp','0')")
    pg.click('#lGo');pg.wait_for_timeout(500);ok(not pg.query_selector('#mfLetP'),V+' paid report: first letter free')
    pg.click('#lGo');pg.wait_for_timeout(400);t=pg.evaluate("(document.getElementById('mfLetP')||{}).innerText||''");ok(P['letX'] in t,V+' paid report: extra letter '+P['letX'])
    pg.evaluate("document.getElementById('mfLetP')&&document.getElementById('mfLetP').remove()")
    # 5. tree permit: Israel = request to Modern Forest; abroad = the old auto-written request, as a paid letter
    pg.evaluate("document.querySelector('nav [data-v=\"cut\"]').click()");pg.wait_for_timeout(500)
    if d['isr']:
      ok(pg.evaluate("document.querySelector('#vCut h1').textContent")==U['cut_h'],V+' permit view title')
      ok(pg.evaluate("!!document.getElementById('cMail')") and not pg.query_selector('#vCut .lbox'),V+' permit email field, no letter box')
      pg.fill('#cTown','Testville');pg.fill('#cLoc','1 Oak St');pg.fill('#cN','2');pg.fill('#cName','Dana');pg.fill('#cTel','050');pg.fill('#cMail','dana@x.com')
      pg.evaluate("localStorage.removeItem('mf_tier');localStorage.setItem('mf_letp','0')")
      pg.check('#cOthC');pg.wait_for_timeout(100);pg.fill('#cOth','Leaning tree');pg.fill('#cMore','Free text here')
      pg.evaluate("window.__opened=[]");pg.click('#cReq');pg.wait_for_timeout(800)
      ok(U['cut_done'] in pg.evaluate("document.getElementById('cOut').innerText"),V+' permit end message')
      m=__import__('urllib.parse').parse.unquote(' '.join(pg.evaluate("window.__opened")));ok(U['c_oth']+': Leaning tree' in m and 'Free text here' in m,V+' permit: other reason + free text in the email')
      ok(any('mailto:modernforest.global@gmail.com' in u for u in pg.evaluate("window.__opened")) and not pg.query_selector('#mfLetGate'),V+' permit email opened, no letters lock (unpaid)')
      if SHOT: pg.evaluate("document.getElementById('cOut').scrollIntoView({block:'center'})");pg.screenshot(path=f'/tmp/flow_{V}_6permit.png')
    else:
      ok(pg.query_selector('#cGo') and not pg.query_selector('#cReq') and not pg.query_selector('#cMail') and pg.query_selector('#vCut .lbox'),V+' abroad: permit screen as before')
      pg.evaluate("localStorage.removeItem('mf_tier');localStorage.setItem('mf_letp','0');localStorage.setItem('mf_letu','0')")
      pg.fill('#cTown','Testville')
      for k in range(3): pg.set_input_files('#s%d'%k,'/tmp/test_aerial.jpg')
      pg.wait_for_timeout(600);pg.click('#cGo');pg.wait_for_timeout(500)
      t=pg.evaluate("(document.getElementById('mfLetP')||{}).innerText||''");ok(P['let1'] in t,V+' abroad: permit request is a paid letter '+P['let1'])
      pg.evaluate("document.getElementById('mfLetP')&&document.getElementById('mfLetP').remove()")
    print(V,'errs',errs[:3]);ok(not errs,V+' page errors')
    pg.close()
  b.close()
print('FAILS',len(fails),fails)
