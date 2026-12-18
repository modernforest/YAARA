# after switching language: do results-side patches still run? (hold card, visit card, premium, chooser, letters gate, keep)
import sys,os
from playwright.sync_api import sync_playwright
F=sys.argv[1];A=sys.argv[2];B=sys.argv[3]
with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-angle=swiftshader','--enable-unsafe-swiftshader']);pg=b.new_page(viewport={'width':412,'height':860});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:200]))
  pg.add_init_script(path='/tmp/stub.js')
  pg.route('**/*',lambda r: r.continue_() if r.request.url.split(':')[0] in('file','data','blob') else r.abort())
  pg.goto('file://'+F);pg.wait_for_timeout(900)
  pg.evaluate(f"localStorage.setItem('mfIntro7','1');localStorage.setItem('mfx_hook6','1');localStorage.removeItem('mf_tier');window.__mfBoot('{A}')");pg.wait_for_timeout(2000)
  pg.evaluate(f"window.__mfBoot('{B}')");pg.wait_for_timeout(2500)
  pg.evaluate("window.__closeSplash&&window.__closeSplash();document.querySelectorAll('#mfxHook').forEach(e=>e.remove())");pg.wait_for_timeout(300)
  pg.fill('#geTown','Testville');pg.select_option('#mfxSrc','ge');pg.set_input_files('#fGal','/tmp/test_aerial.jpg');pg.wait_for_timeout(2500)
  pg.eval_on_selector('#next','e=>e.click()');pg.wait_for_timeout(600);pg.eval_on_selector('#panel button.fire, #panel .btn.fire','e=>e.click()');pg.wait_for_timeout(4500)
  print('after switch',A,'->',B,{k:bool(pg.query_selector(s)) for k,s in [('hold','#mfxHold'),('visit','#mfxVisit'),('prem','#mfPrem'),('choose','#mfChoose'),('pw','.pw'),('today','#mfTodayBtn')]},'errs',errs[:3])
  b.close()
