from playwright.sync_api import sync_playwright
with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome');pg=b.new_page(viewport={'width':390,'height':844})
  pg.route('**/*',lambda r: r.continue_() if r.request.url.split(':')[0] in('file','data','blob') else r.abort())
  pg.goto('file:///home/claude/sylall/index.html');pg.wait_for_timeout(900)
  pg.evaluate("localStorage.setItem('mfIntro7','1');localStorage.setItem('mfx_hook6','1');localStorage.removeItem('mf_tier');window.__mfBoot('en')");pg.wait_for_timeout(2000)
  pg.evaluate("window.__mfBoot('de')");pg.wait_for_timeout(2500)
  pg.evaluate("document.querySelectorAll('.splash,#splash,#mfxHook').forEach(e=>e.remove())")
  pg.click('nav [data-v="let"]');pg.wait_for_timeout(800)
  print('dbg',pg.evaluate("[document.__mfLetGate,document.documentElement.lang,!!document.getElementById('mfTodayBtn'),typeof window.__mfLetGate]"))
  print('tags after switch',pg.evaluate("[...document.querySelectorAll('.mfLetTag')].map(t=>t.textContent.slice(0,30)+'@'+(t.parentElement.id||t.parentElement.className))"))
  pg.click('#lts .lt');pg.wait_for_timeout(500);print('gate modal',pg.evaluate("!!document.getElementById('mfLetGate')"))
  b.close()
