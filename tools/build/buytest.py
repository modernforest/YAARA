import sys
from playwright.sync_api import sync_playwright
V=sys.argv[1];F='/home/claude/yaara/index.html' if V=='he' else '/home/claude/sylall/index.html'
with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-angle=swiftshader','--enable-unsafe-swiftshader']);pg=b.new_page(viewport={'width':412,'height':860});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:150]))
  pg.add_init_script(path='/tmp/stub.js');pg.add_init_script("window.open=(u)=>{window.__op=u;return null};")
  pg.route('**/*',lambda r: r.continue_() if r.request.url.split(':')[0] in('file','data','blob') else r.abort())
  pg.goto('file://'+F);pg.wait_for_timeout(900)
  if V=='he': pg.evaluate("localStorage.setItem('mfIntro7','1');localStorage.setItem('mfx_hook6','1');localStorage.removeItem('mf_tier')");pg.reload()
  else: pg.evaluate(f"localStorage.setItem('mfIntro7','1');localStorage.setItem('mfx_hook6','1');localStorage.removeItem('mf_tier');window.__mfBoot('{V}')")
  pg.wait_for_timeout(1600);pg.evaluate("document.querySelectorAll('.splash,#splash,#mfxHook').forEach(e=>e.remove())")
  pg.fill('#geTown','Testville');pg.select_option('#mfxSrc','ge');pg.set_input_files('#fGal','/tmp/test_aerial.jpg');pg.wait_for_timeout(2300)
  pg.click('#next');pg.wait_for_timeout(500);pg.query_selector('#panel button.fire, #panel .btn.fire').click();pg.wait_for_timeout(3800)
  ip=pg.query_selector('.pw-oth[data-t="full"]');ip.fill('3');ip.dispatch_event('change');pg.wait_for_timeout(200)
  print(V,'value',ip.input_value(),'|',pg.evaluate("(document.querySelector('.pw-fl[data-t=full]')||{}).textContent")[:120])
  pg.fill('#pwMail','a@b.co');pg.evaluate("document.querySelector('[data-buy=full]').click()");pg.wait_for_timeout(500)
  import urllib.parse;u=pg.evaluate("window.__op||location.href");print(' buy ->',urllib.parse.unquote(u)[:300]);print(' errs',errs)
  b.close()
