import sys
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
  for V in sys.argv[1:]:
    pg=b.new_page(viewport={'width':412,'height':860});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:150]))
    pg.route('**/*',lambda r: r.continue_() if r.request.url.split(':')[0] in('file','data','blob') else r.abort())
    pg.goto('file:///home/claude/sylall/index.html');pg.wait_for_timeout(900)
    pg.evaluate(f"localStorage.setItem('mfIntro7','1');localStorage.setItem('mfx_hook6','1');window.__mfBoot('{V}')");pg.wait_for_timeout(1800)
    pg.evaluate("document.querySelectorAll('.splash,#splash,#mfxHook').forEach(e=>e.remove())")
    c=pg.query_selector('#mfChoose');print(V,'chooser',bool(c),pg.evaluate("(document.querySelector('#mfChoose')||{}).innerText||''").replace('\n',' | ')[:200])
    if c:
      c.scroll_into_view_if_needed();pg.wait_for_timeout(300);pg.screenshot(path=f'/tmp/st_{V}.png')
      bs=pg.query_selector_all('#mfChoose button')
      if V not in('il','ru'): bs[1].click();pg.wait_for_timeout(400);print(' modal',bool(pg.query_selector('#mfPremM')),pg.evaluate("[...document.querySelectorAll('#mfPremM div')].map(d=>d.textContent).find(t=>/code|Code|코드|コード|kod|رمز/.test(t))||''")[:90])
    print(' pw',pg.evaluate("(document.querySelector('.pw-oth')||{}).placeholder||''"),'errs',errs);pg.close()
  b.close()
