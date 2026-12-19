# Two neighbors: price, limits, both names on PDF pages. usage: python3 pairtest.py <file> v...
import sys,re,json
from playwright.sync_api import sync_playwright
sys.path.insert(0,'/home/user/yaara/tools/up');import flow
F=sys.argv[1];VS=sys.argv[2:];fails=[]
def ok(c,m):
  print('   ok' if c else '   FAIL',m)
  if not c:fails.append(m)
with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-angle=swiftshader','--enable-unsafe-swiftshader'])
  for V in VS:
    d=flow.data(V);U=d['u'];P=d['P']
    pg=b.new_page(viewport={'width':412,'height':860});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:200]))
    pg.add_init_script(script="try{if(!sessionStorage.getItem('t0')){localStorage.clear();localStorage.setItem('mf_lead','{}');sessionStorage.setItem('t0','1')}}catch(e){}")
    pg.add_init_script(path='/tmp/stub.js');pg.add_init_script(script="window.open=(u)=>({})")
    pg.route('**/*',lambda r: r.continue_() if r.request.url.split(':')[0] in('file','data','blob') else r.abort())
    pg.goto('file://'+F);pg.wait_for_timeout(1200)
    pg.evaluate("localStorage.setItem('mfIntro1','1');localStorage.setItem('mfIntro7','1');localStorage.setItem('mfx_hook6','1')")
    if V=='he': pg.reload();pg.wait_for_timeout(1500)
    if V!='he': pg.evaluate(f"window.__mfBoot('{V}')");pg.wait_for_timeout(1600)
    pg.evaluate("document.querySelectorAll('.splash,#splash,#mfxHook').forEach(e=>e.remove());document.body.classList.remove('splashing')");pg.wait_for_timeout(3000)
    pg.click('#mfStart [data-k="pair"]');pg.wait_for_timeout(200)
    for k,v in [('n','Dana A'),('ph','050'),('em','a@x.com'),('ad','1 Oak'),('n2','Ron B'),('ad2','3 Oak')]: pg.fill(f'#mfStart [data-k="{k}"]',v)
    pg.click('#mfStart .go');pg.wait_for_timeout(400)
    ok('Ron B' in pg.evaluate("document.getElementById('mfStart').innerText"),V+' both names in the bar')
    pg.fill('#geTown','Testville')
    try: pg.select_option('#mfxSrc','ge')
    except Exception: pass
    pg.set_input_files('#fGal','/tmp/test_aerial.jpg');pg.wait_for_timeout(2500)
    if pg.query_selector('#next'): pg.click('#next');pg.wait_for_timeout(700)
    def mark(m2):
      pg.evaluate('__mfxFlow.S().mpp=0.12')  # small parcels need a finer scale to click
      pg.click('#mfMark' if pg.query_selector('#mfMark') else '#mfRedo');pg.wait_for_timeout(700)
      for q in range(4):
        x,y=pg.evaluate("""([m2,q])=>{const cv=document.getElementById('cv');{const b=cv.getBoundingClientRect();if(b.top<0||b.bottom>innerHeight)cv.scrollIntoView({block:'center'})}const r=cv.getBoundingClientRect(),S=__mfxFlow.S(),k=S.W/r.width,side=Math.sqrt(m2)/S.mpp,cx=S.W*.55,cy=S.H*.55;
          const P=[[cx-side/2,cy-side/2],[cx+side/2,cy-side/2],[cx+side/2,cy+side/2],[cx-side/2,cy+side/2]][q];return [r.left+P[0]/k,r.top+P[1]/k]}""",[m2,q])
        pg.mouse.click(x,y);pg.wait_for_timeout(150)
      pg.click('#doneEdge');pg.wait_for_timeout(500)
    mark(900)
    if not pg.query_selector('#mfDl'): pg.click('#analyze')
    pg.wait_for_selector('#mfDl',timeout=20000);pg.click('#mfDl');pg.wait_for_timeout(600)
    t=pg.evaluate("(document.getElementById('mfProj')||{}).innerText||''");ok(U['rev_h'] in t and pg.evaluate("document.getElementById('results').hidden"),V+' pair over 600 m2 -> founder review')
    mark(500);t=pg.evaluate("document.getElementById('mfArea').innerText");ok(not re.search(r'[₪€$]',t),V+' pair: no price before the report')
    if not pg.query_selector('#mfDl'): pg.click('#analyze')
    pg.wait_for_selector('#mfDl',timeout=20000);pg.click('#mfDl')
    pg.wait_for_selector('#results:not([hidden])',timeout=20000);pg.wait_for_timeout(1500)
    ok(pg.evaluate("(document.querySelector('.mf2-tier.best .mf2-pr')||{}).textContent")==P['pair'],V+' paywall pair price')
    txt=pg.evaluate("""async()=>{const seen=[];const pr=CanvasRenderingContext2D.prototype,f0=pr.fillText;pr.fillText=function(s){seen.push(String(s));return f0.apply(this,arguments)};
      try{const c=document.createElement('canvas');c.width=1240;c.height=2400;c.getContext('2d').fillRect(0,0,10,10);await __mfxFlow.pdf(c)}finally{pr.fillText=f0}return seen.filter(s=>/Dana A/.test(s)&&/Ron B/.test(s)).length}""")
    ok(txt>0,V+' both names on PDF pages ('+str(txt)+')')
    ok(not errs,V+' errors '+str(errs[:2]));pg.close()
  b.close()
print('FAILS',len(fails),fails)
