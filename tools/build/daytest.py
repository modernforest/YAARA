# day mode + action tracker (upgrade layer v1). usage: daytest.py V [V...]
import sys,os
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-angle=swiftshader','--enable-unsafe-swiftshader'])
 for V in sys.argv[1:]:
  F='/home/claude/yaara/index.html' if V=='he' else '/home/claude/sylall/index.html'
  pg=b.new_page(viewport={'width':390,'height':800});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:200]))
  pg.add_init_script(path=('/tmp/stub_'+V+'.js' if os.path.exists('/tmp/stub_'+V+'.js') else '/tmp/stub.js'))
  pg.route('**/*',lambda r: r.continue_() if r.request.url.split(':')[0] in('file','data','blob') else r.abort())
  pg.goto('file://'+F);pg.wait_for_timeout(1000)
  pg.evaluate("localStorage.setItem('mfIntro7','1');localStorage.setItem('mfx_hook6','1');localStorage.setItem('mf_tier','full');localStorage.removeItem('mf_day')")
  boot=(lambda:pg.reload()) if V=='he' else (lambda:pg.evaluate(f"window.__mfBoot('{V}')"))
  boot();pg.wait_for_timeout(1500);pg.evaluate("document.querySelectorAll('.splash,#splash,#mfxHook').forEach(e=>e.remove())")
  btn=pg.evaluate("!!document.getElementById('mfDay')");pg.evaluate("document.getElementById('mfDay').click()");d1=pg.evaluate("document.documentElement.classList.contains('mfday')")
  boot();pg.wait_for_timeout(1500);d2=pg.evaluate("document.documentElement.classList.contains('mfday')")
  pg.evaluate("document.querySelectorAll('.splash,#splash,#mfxHook').forEach(e=>e.remove());document.getElementById('mfDay').click()")
  pg.fill('#geTown','Testville');pg.select_option('#mfxSrc','ge');pg.set_input_files('#fGal','/tmp/test_aerial.jpg');pg.wait_for_timeout(2500)
  pg.eval_on_selector('#next','e=>e.click()');pg.wait_for_timeout(600);pg.eval_on_selector('#panel button.fire, #panel .btn.fire','e=>e.click()');pg.wait_for_timeout(4000)
  rows=pg.evaluate("(()=>{const t=[...document.querySelectorAll('nav .in button')].filter(b=>b.getBoundingClientRect().width>0).map(b=>Math.round(b.getBoundingClientRect().top));return new Set(t).size})()")
  n=pg.evaluate("document.querySelectorAll('.mfdone input').length");prog=pg.evaluate("!!document.querySelector('.mfprog')")
  if n: pg.evaluate("document.querySelector('.mfdone input').click()");pg.wait_for_timeout(300)
  txt=pg.evaluate("(document.querySelector('.mfprog b')||{}).textContent")
  ok=btn and d1 and d2 and rows==1 and n>0 and prog and not errs
  print(V,'btn',btn,'day',d1,'persist',d2,'navrows',rows,'checks',n,'prog',txt,'errs',errs[:2],'OK' if ok else 'FAIL');pg.close()
 b.close()
