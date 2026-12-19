# Videos screen + official logo. usage: python3 vidtest.py <file> <shotdir|-> v1 v2 ...
# Checks: nav entry, one card per film in the variant's own language only, nothing plays until tapped,
# tap opens a player with the right file, close stops it; company/works lines only in he/il/ru; Turkish has no Israel;
# header/splash/report use the official logo images (no typed wordmark logo).
import sys,re
from playwright.sync_api import sync_playwright
F=sys.argv[1];OUT=sys.argv[2];VS=sys.argv[3:]
LANG={'he':'he','en':'en','il':'ar','ma':'ar','sa':'ar','es':'es','pt':'pt','ka':'ka','ru':'ru','ja':'ja','el':'el','it':'it','de':'de','tr':'tr','fr':'fr','ko':'ko','hr':'hr'}
fails=[]
def ok(c,msg):
  if not c: fails.append(msg);print('   FAIL',msg)
with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--autoplay-policy=no-user-gesture-required'])
  for V in VS:
    pg=b.new_page(viewport={'width':412,'height':860},device_scale_factor=2 if OUT!='-' else 1);errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:200]))
    pg.add_init_script(path='/tmp/stub.js')
    pg.add_init_script(script="window.__plays=[];const _pl=HTMLMediaElement.prototype.play;HTMLMediaElement.prototype.play=function(){window.__plays.push(this.currentSrc||this.src);return Promise.resolve()}")
    pg.route('**/*',lambda r: r.continue_() if r.request.url.split(':')[0] in('file','data','blob') else r.abort())
    pg.goto('file://'+F);pg.wait_for_timeout(900)
    pg.evaluate("localStorage.setItem('mfIntro1','1');localStorage.setItem('mfIntro7','1');localStorage.setItem('mfx_hook6','1')")
    if V=='he': pg.reload();pg.wait_for_timeout(1800)
    else: pg.evaluate(f"window.__mfBoot('{V}')");pg.wait_for_timeout(1600)
    # splash uses the official lockup
    sp=pg.evaluate("(()=>{const i=document.querySelector('[data-splogo] img');const t=document.querySelector('.plate .bt');return i&&t?[i.src===t.src,document.querySelectorAll('[data-splogo] img').length]:null})()")
    ok(sp and sp[0] and sp[1]==1,V+' splash official lockup '+str(sp))
    pg.evaluate("document.querySelectorAll('.splash,#splash,#mfxHook').forEach(e=>e.remove())")
    ok(pg.evaluate("!!document.getElementById('mfLgD')&&document.getElementById('mfLgD').naturalWidth>0"),V+' dark lockup loaded')
    ok(pg.evaluate("document.querySelector('.plate .bb').naturalWidth>0&&document.querySelector('.plate .bt').naturalWidth>0"),V+' header logo images load')
    n=pg.evaluate("document.querySelectorAll('nav button[data-v=vid]').length");ok(n==1,V+' nav entry (%d)'%n)
    ok(pg.evaluate("document.getElementById('vVid').hidden"),V+' screen hidden at start')
    pg.click('nav button[data-v=vid]');pg.wait_for_timeout(400)
    st=pg.evaluate("['vMap','vCut','vSite','vLet','vRul'].map(i=>document.getElementById(i)).filter(Boolean).every(e=>e.hidden)&&!document.getElementById('vVid').hidden")
    ok(st,V+' only videos view visible')
    films=pg.evaluate("[...document.querySelectorAll('#vVid .vd-c')].map(c=>c.querySelector('b').textContent)")
    want=3 if V=='he' else 1;ok(len(films)==want,V+' films %d'%len(films))
    ok(pg.evaluate("document.querySelectorAll('video').length")==0,V+' no <video> before tap')
    ok(pg.evaluate("window.__plays.length")==0,V+' nothing played before tap')
    txt=pg.evaluate("document.getElementById('vVid').innerText")
    isr=V in('he','il','ru')
    ok(('516402872' in txt)==isr,V+' company line only in Israel versions')
    ok(bool(pg.query_selector('#vVid .vd-w'))==isr,V+' works line only in Israel versions')
    if V=='tr': ok(not re.search(r'İsrail|Israel|ישראל',pg.evaluate("document.body.innerText")),V+' no Israel')
    ok(not re.search(r'\bAI\b|בינה מלאכותית',txt),V+' no AI word')
    if OUT!='-': pg.screenshot(path=f'{OUT}/vid_{V}.png')
    cl=pg.evaluate("[...document.querySelectorAll('#vVid .vd-k a.mfx-vct')].map(a=>a.href)")
    ok(len(cl)==want and all(h.startswith('mailto:modernforest.global@gmail.com?subject=') for h in cl),V+' contact under each film '+str(len(cl)))
    ok(not re.search(r'tel:|972|054',' '.join(cl)),V+' no phone in contact')
    ok(pg.evaluate("[...document.querySelectorAll('#vVid .vd-k')].every(k=>!k.nextElementSibling||!/(هاتف|טלפון|phone)/i.test(k.parentElement.innerText))"),V+' no phone hint')
    pg.click('#vVid .vd-c >> nth=0');pg.wait_for_timeout(500)
    src=pg.evaluate("(document.querySelector('#mfxVidPl video')||{}).src||''")
    ok(src.endswith('intro_%s.mp4'%LANG[V]),V+' first film is intro in own language: '+src[-24:])
    ok(pg.evaluate("window.__plays.length")==1,V+' plays after tap')
    if OUT!='-': pg.screenshot(path=f'{OUT}/vidplay_{V}.png')
    pg.evaluate("document.querySelector('#mfxVidPl video').dispatchEvent(new Event('ended'))");pg.wait_for_timeout(300)
    eh=pg.evaluate("(document.querySelector('#mfxVidEnd a.mfx-vct')||{}).href||''")
    ok(eh.startswith('mailto:modernforest.global@gmail.com?subject='),V+' contact at film end')
    if OUT!='-': pg.screenshot(path=f'{OUT}/vidend_{V}.png')
    pg.click('#mfxVidPl>button');pg.wait_for_timeout(300)
    ok(not pg.query_selector('#mfxVidPl'),V+' player closes')
    if V=='he':
      srcs=[]
      for i in (1,2):
        pg.click(f'#vVid .vd-c >> nth={i}');pg.wait_for_timeout(300);srcs.append(pg.evaluate("document.querySelector('#mfxVidPl video').src.split('/').pop()"));pg.keyboard.press('Escape');pg.wait_for_timeout(200)
      ok(srcs==['film_yaara_he.mp4','film_friend_he.mp4'],V+' he films '+str(srcs))
    pg.click('nav button[data-v=map]');pg.wait_for_timeout(300)
    ok(pg.evaluate("document.getElementById('vVid').hidden&&!document.getElementById('vMap').hidden"),V+' back to map')
    print(V,'films',films,'errs',errs[:3]);ok(not errs,V+' page errors')
    pg.close()
  b.close()
print('FAILS',len(fails));[print(' ',f) for f in fails]
