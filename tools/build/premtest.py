import sys
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-angle=swiftshader','--enable-unsafe-swiftshader']);pg=b.new_page(viewport={'width':412,'height':860})
  for V in sys.argv[1:]:
    pg=b.new_page(viewport={"width":412,"height":860})
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:150]))
    pg.add_init_script(path='/tmp/stub.js')
    pg.route('**/*',lambda r: r.continue_() if r.request.url.split(':')[0] in('file','data','blob') else r.abort())
    pg.goto('file:///home/claude/sylall/index.html');pg.wait_for_timeout(900)
    pg.evaluate(f"localStorage.setItem('mfIntro7','1');localStorage.setItem('mfx_hook6','1');localStorage.removeItem('mf_tier');window.__mfBoot('{V}')");pg.wait_for_timeout(1500)
    pg.evaluate("document.querySelectorAll('.splash,#splash,#mfxHook').forEach(e=>e.remove())")
    pg.fill('#geTown','Testville');pg.select_option('#mfxSrc','ge');pg.set_input_files('#fGal','/tmp/test_aerial.jpg');pg.wait_for_timeout(2300)
    pg.click('#next');pg.wait_for_timeout(500);pg.query_selector('#panel button.fire, #panel .btn.fire').click();pg.wait_for_timeout(3800)
    c=pg.query_selector('#mfPrem');print(V,'card',bool(c),pg.evaluate("(document.querySelector('#mfPrem')||{}).innerText||''").replace('\n',' | ')[:160])
    c.scroll_into_view_if_needed();pg.wait_for_timeout(300);pg.screenshot(path=f'/tmp/prem_{V}.png')
    bt=pg.query_selector('#mfPrem button')
    if bt:
      bt.click();pg.wait_for_timeout(500);pg.screenshot(path=f'/tmp/premM_{V}.png');print(' modal',bool(pg.query_selector('#mfPremM')),pg.evaluate("document.querySelector('#mfPremM a').href.slice(0,90)"))
      pg.evaluate("document.querySelector('#mfPremM').remove()")
    print(' errs',errs)
  b.close()
