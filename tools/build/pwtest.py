import sys
from playwright.sync_api import sync_playwright
V=sys.argv[1]
with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-angle=swiftshader','--enable-unsafe-swiftshader']);pg=b.new_page(viewport={'width':412,'height':860});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:150]))
  pg.add_init_script(path=f'/tmp/stub_{V}.js')
  pg.route('**/*',lambda r: r.continue_() if r.request.url.split(':')[0] in('file','data','blob') else r.abort())
  pg.goto('file:///home/claude/sylall/index.html');pg.wait_for_timeout(1000)
  pg.evaluate(f"localStorage.setItem('mfIntro7','1');localStorage.setItem('mfx_hook6','1');localStorage.removeItem('mf_tier');window.__mfBoot('{V}')");pg.wait_for_timeout(1500)
  pg.evaluate("document.querySelectorAll('.splash,#splash').forEach(e=>e.remove())")
  pg.fill('#geTown','Testville');pg.select_option('#mfxSrc','ge');pg.set_input_files('#fGal','/tmp/test_aerial.jpg');pg.wait_for_timeout(2500)
  pg.click('#next');pg.wait_for_timeout(600);pg.query_selector('#panel button.fire, #panel .btn.fire').click();pg.wait_for_timeout(4000)
  c=pg.query_selector('.pw');c.scroll_into_view_if_needed();pg.wait_for_timeout(400)
  ip=pg.query_selector('.pw-oth[data-t="full"]');ip.fill('5');ip.dispatch_event('change');pg.wait_for_timeout(300)
  print(V,pg.evaluate("document.querySelector('.pw-oth[data-t=full]').placeholder"),'|',pg.evaluate("(document.querySelector('.pw-fl[data-t=full]')||{}).textContent"))
  c.screenshot(path=f'/tmp/pw_{V}.png');print(errs);b.close()
