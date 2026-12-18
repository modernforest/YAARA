from playwright.sync_api import sync_playwright
import sys
with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome');pg=b.new_page(viewport={'width':412,'height':860})
  pg.route('**/*',lambda r: r.continue_() if r.request.url.split(':')[0] in('file','data','blob') else r.abort())
  pg.goto('file:///home/claude/sylall/index.html');pg.wait_for_timeout(1000)
  for l in sys.argv[1:]:
    pg.evaluate("localStorage.clear()");pg.reload();pg.wait_for_timeout(800)
    pg.click(f'button[data-l="{l}"]');pg.wait_for_timeout(2500)
    print(l,pg.evaluate("document.documentElement.lang"),pg.title())
  b.close()
