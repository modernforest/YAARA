# Screenshots of the main screens for before/after comparison.
# usage: python3 shots.py <outdir> <file> v1 v2 ...   (he -> file is the Yaara html)
import sys,base64,os
from playwright.sync_api import sync_playwright
OUT=sys.argv[1];F=sys.argv[2];VS=sys.argv[3:];os.makedirs(OUT,exist_ok=True)
with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-angle=swiftshader','--enable-unsafe-swiftshader'])
  for V in VS:
    pg=b.new_page(viewport={'width':390,'height':844},device_scale_factor=2)
    pg.add_init_script(path='/tmp/stub.js');pg.add_init_script(script="window.open=()=>({})")
    pg.route('**/*',lambda r: r.continue_() if r.request.url.split(':')[0] in('file','data','blob') else r.abort())
    pg.goto('file://'+F);pg.wait_for_timeout(1000)
    if V=='he': pg.evaluate("localStorage.setItem('mfIntro1','1');localStorage.setItem('mfIntro7','1');localStorage.setItem('mfx_hook6','1');localStorage.setItem('mf_tier','full')");pg.reload();pg.wait_for_timeout(2000)
    else: pg.evaluate(f"localStorage.setItem('mfIntro7','1');localStorage.setItem('mfx_hook6','1');localStorage.setItem('mf_tier','full');window.__mfBoot('{V}')");pg.wait_for_timeout(1800)
    pg.evaluate("document.querySelectorAll('.splash,#splash,#mfxHook').forEach(e=>e.remove());document.body.classList.remove('splashing')");pg.evaluate("window.scrollTo(0,0)");pg.wait_for_timeout(400)
    pg.screenshot(path=f'{OUT}/{V}_1start.png')
    pg.fill('#geTown','Testville');pg.select_option('#mfxSrc','ge');pg.set_input_files('#fGal','/tmp/test_aerial.jpg');pg.wait_for_timeout(2500)
    pg.screenshot(path=f'{OUT}/{V}_2map.png')
    pg.click('#next');pg.wait_for_timeout(600);pg.screenshot(path=f'{OUT}/{V}_3step.png')
    pg.query_selector('#panel button.fire, #panel .btn.fire').click();pg.wait_for_timeout(5000)
    pg.evaluate("document.querySelectorAll('#mfxHook,.splash').forEach(e=>e.remove())")
    pg.evaluate("const r=document.querySelector('#results');if(r)window.scrollTo(0,r.getBoundingClientRect().top+scrollY-90)");pg.wait_for_timeout(900)
    pg.screenshot(path=f'{OUT}/{V}_4results.png')
    pg.evaluate("const s=document.querySelector('#results .sheet .bd')||document.scrollingElement;s.scrollTop=900;window.scrollBy(0,700)");pg.wait_for_timeout(400);pg.screenshot(path=f'{OUT}/{V}_5results2.png')
    if pg.query_selector('#mfxPdf'):
      pg.evaluate("window.__blob=null");pg.click('#mfxPdf');pg.wait_for_timeout(6000);d=pg.evaluate('window.__blob')
      if d: open(f'{OUT}/{V}_report.pdf','wb').write(base64.b64decode(d.split(',')[1]))
    pg.close()
  b.close()
