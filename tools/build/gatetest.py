import sys
from playwright.sync_api import sync_playwright
V=sys.argv[1];F='/home/claude/yaara/index.html' if V=='he' else '/home/claude/sylall/index.html'
with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome');pg=b.new_page(viewport={'width':390,'height':844});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:150]))
  pg.route('**/*',lambda r: r.continue_() if r.request.url.split(':')[0] in('file','data','blob') else r.abort())
  pg.goto('file://'+F);pg.wait_for_timeout(1000)
  boot="" if V=='he' else f"window.__mfBoot('{V}')"
  pg.evaluate("localStorage.setItem('mfIntro7','1');localStorage.setItem('mfx_hook6','1');localStorage.removeItem('mf_tier');"+boot)
  if V=='he': pg.reload()
  pg.wait_for_timeout(2500);pg.evaluate("document.querySelectorAll('.splash,#splash,#mfxHook').forEach(e=>e.remove())")
  pg.click('nav [data-v="let"]');pg.wait_for_timeout(800)
  print(V,'tags',pg.evaluate("[...document.querySelectorAll('.mfLetTag')].length"))
  pg.screenshot(path=f'/tmp/gate_{V}_tab.png')
  pg.click('#lts .lt');pg.wait_for_timeout(500);print('modal on tile',pg.evaluate("!!document.getElementById('mfLetGate')"))
  pg.screenshot(path=f'/tmp/gate_{V}_modal.png')
  pg.click('#mfLgGo');pg.wait_for_timeout(800);print('after go modal gone',not pg.evaluate("!!document.getElementById('mfLetGate')"),'map visible',pg.evaluate("!document.getElementById('vMap').hidden"))
  pg.click('nav [data-v="let"]');pg.wait_for_timeout(500)
  pg.evaluate("document.getElementById('lGo').click()");pg.wait_for_timeout(400);print('modal on lGo',pg.evaluate("!!document.getElementById('mfLetGate')"),'lOut shown',pg.evaluate("!document.getElementById('lOut').hidden"))
  pg.evaluate("document.getElementById('mfLetGate')&&document.getElementById('mfLetGate').remove();localStorage.setItem('mf_tier','full')");pg.wait_for_timeout(600)
  pg.evaluate("document.querySelector('#lts .lt').click()");pg.wait_for_timeout(400);print('paid: modal',pg.evaluate("!!document.getElementById('mfLetGate')"),'tags',pg.evaluate("[...document.querySelectorAll('.mfLetTag')].length"))
  print('errs',errs);b.close()
