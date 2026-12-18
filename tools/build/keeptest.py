import sys,os
from playwright.sync_api import sync_playwright
for V in sys.argv[1:]:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-angle=swiftshader','--enable-unsafe-swiftshader']);ctx=b.new_context(viewport={'width':412,'height':860});pg=ctx.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:200]))
  pg.add_init_script(path=('/tmp/stub_'+V+'.js' if os.path.exists('/tmp/stub_'+V+'.js') else '/tmp/stub.js'))
  pg.route('**/*',lambda r: r.continue_() if r.request.url.split(':')[0] in('file','data','blob') else r.abort())
  F='/home/claude/yaara/index.html' if V=='he' else '/home/claude/sylall/index.html'
  def boot():
    pg.goto('file://'+F);pg.wait_for_timeout(900)
    pg.evaluate("localStorage.setItem('mfIntro7','1');localStorage.setItem('mfIntro1','1');localStorage.setItem('mfx_hook6','1');localStorage.removeItem('mf_tier')")
    if V=='he': pg.reload()
    else: pg.evaluate(f"window.__mfBoot('{V}')")
    pg.wait_for_timeout(2000);pg.evaluate("window.__closeSplash&&window.__closeSplash();document.querySelectorAll('#mfxHook').forEach(e=>e.remove())");pg.wait_for_timeout(500)
  boot()
  pg.fill('#geTown','Testville');pg.select_option('#mfxSrc','ge');pg.set_input_files('#fGal','/tmp/test_aerial.jpg');pg.wait_for_timeout(2500)
  pg.eval_on_selector('#next','e=>e.click()');pg.wait_for_timeout(600);pg.eval_on_selector('#panel button.fire, #panel .btn.fire','e=>e.click()');pg.wait_for_timeout(4500)
  t1=pg.inner_text('#results .kpis')
  boot()
  ban=bool(pg.query_selector('#mfKeep'))
  pg.screenshot(path=f'/tmp/t/keep_{V}_banner.png')
  if ban:
    pg.eval_on_selector('#mfKeepOpen','e=>e.click()');pg.wait_for_timeout(3000)
  vis=pg.evaluate("!document.getElementById('results').hidden")
  t2=pg.inner_text('#results .kpis') if vis else ''
  pg.screenshot(path=f'/tmp/t/keep_{V}_restored.png')
  print(repr(t1[:300]),'\n',repr(t2[:300]));print(V,'banner',ban,'restored',vis,'same kpis',t1==t2,'pw',bool(pg.query_selector('.pw')),'errs',errs[:3])
  b.close()
