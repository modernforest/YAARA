import sys,time,base64
from playwright.sync_api import sync_playwright
V=sys.argv[1];F=sys.argv[2] if len(sys.argv)>2 else '/home/claude/sylall/index.html'
with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);pg=b.new_page(viewport={'width':412,'height':800},accept_downloads=True);errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:200]));pg.on('console',lambda m: m.type=='warning' and errs.append('W:'+m.text[:200]))
  pg.add_init_script(path=('/tmp/stub_'+V+'.js' if __import__('os').path.exists('/tmp/stub_'+V+'.js') else '/tmp/stub.js'))
  pg.route('**/*',lambda r: r.continue_() if r.request.url.split(':')[0] in('file','data','blob') else r.abort())
  pg.goto('file://'+F);pg.wait_for_timeout(1200)
  if V!='he': pg.evaluate(f"localStorage.setItem('mfIntro7','1');localStorage.setItem('mfx_hook6','1');localStorage.setItem('mf_tier','full');window.__mfBoot('{V}')")
  else: pg.evaluate("localStorage.setItem('mfIntro7','1');localStorage.setItem('mfx_hook6','1');localStorage.setItem('mf_tier','full')");pg.reload();
  pg.wait_for_timeout(1500)
  pg.evaluate("document.querySelectorAll('.splash,#splash').forEach(e=>e.remove())")
  pg.fill('#geTown','Testville');pg.select_option('#mfxSrc','ge')
  pg.set_input_files('#fGal','/tmp/test_aerial.jpg');pg.wait_for_timeout(2500)
  pg.screenshot(path=f'/tmp/f_{V}_scale.png')
  pg.click('#next');pg.wait_for_timeout(600)
  btn=pg.query_selector('#panel button.fire, #panel .btn.fire')
  btn.click();pg.wait_for_timeout(4000)
  pg.evaluate("document.getElementById('results').scrollIntoView()");pg.wait_for_timeout(500)
  pg.screenshot(path=f'/tmp/f_{V}_res.png')
  print('score',pg.inner_text('.mfx-score')[:80] if pg.query_selector('.mfx-score') else None)
  print('danger',pg.inner_text('.mfx-danger')[:120] if pg.query_selector('.mfx-danger') else None)
  print('btns',[x.inner_text() for x in pg.query_selector_all('#mfxPdf,#mfxIcs,#mfxRep,#mfxSup')]);print('sup',pg.inner_text('.mfx-sup')[:300] if pg.query_selector('.mfx-sup') else None)
  print('3d btns',[x.inner_text() for x in pg.query_selector_all('#mfxSimBtn,#mfxFilmBtn')])
  print('shots',len(pg.query_selector_all('.mfx-shot')),'avatar_ya',pg.evaluate("[...document.querySelectorAll('.ya-av img')].map(i=>i.getAttribute('data-ya')).join(',')"))
  print('t',pg.evaluate("(()=>{const t=performance.now();try{window.__mfxSim()}catch(e){return 'ERR '+e.stack}return performance.now()-t})()"));pg.wait_for_timeout(4000);print('sim open',pg.evaluate("!!document.getElementById('mfsim')"));pg.screenshot(path=f'/tmp/f_{V}_sim.png')
  pg.evaluate("document.querySelector('#mfsim .x').click()");pg.wait_for_timeout(500);print('sim closed',not pg.evaluate("!!document.getElementById('mfsim')"))
  print('tf',pg.evaluate("(()=>{const t=performance.now();try{window.__mfxFilm()}catch(e){return 'ERR '+e.stack}return performance.now()-t})()"));pg.wait_for_timeout(6000);print('film open',pg.evaluate("!!document.getElementById('mffilm')"));pg.screenshot(path=f'/tmp/f_{V}_film.png')
  pg.evaluate("document.querySelector('#mffilm .mffx').click()");pg.wait_for_timeout(500);print('film closed',not pg.evaluate("!!document.getElementById('mffilm')"))
  if pg.query_selector('#mfxPdf'):
    pg.click('#mfxPdf');pg.wait_for_timeout(5000);print('saved',pg.evaluate('window.__saved'));import base64;d=pg.evaluate('window.__blob');open(f'/tmp/f_{V}.pdf','wb').write(base64.b64decode(d.split(',')[1]))
  if pg.query_selector('#mfxCard'):
    pg.evaluate("window.__blob=null");pg.click('#mfxCard');pg.wait_for_timeout(3000);d=pg.evaluate('window.__blob');print('card',pg.evaluate('window.__saved'));d and open(f'/tmp/card_{V}.png','wb').write(base64.b64decode(d.split(',')[1]))
  else: print('NO CARD BTN')
  print('errs',[e for e in errs if not e.startswith('W:[.WebGL')][:5]);b.close()
