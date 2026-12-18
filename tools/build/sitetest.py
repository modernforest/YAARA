# deployed sites over HTTP: Sylvia split loader (picker, on-demand variants, ?v=, service worker) and Yaara app
import subprocess,time,sys
from playwright.sync_api import sync_playwright
srv=[subprocess.Popen([sys.executable,'-m','http.server',str(pt),'-d',d],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL) for pt,d in ((8771,'/home/user/sylvia/app'),(8772,'/home/user/yaara/app'))]
time.sleep(1.5);fails=[]
def ok(c,m):
  print(('ok  ' if c else 'FAIL'),m)
  if not c: fails.append(m)
try:
  with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
    for url,chk in [('http://localhost:8771/',"!!document.querySelector('button')"),('http://localhost:8771/?v=il',"document.documentElement.dir==='rtl'&&!!document.getElementById('steps')"),('http://localhost:8771/?v=ja',"!!document.getElementById('steps')"),('http://localhost:8772/',"!!document.getElementById('steps')")]:
      c=b.new_context(viewport={'width':412,'height':860});pg=c.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:160]))
      pg.route('**/*',lambda r: r.continue_() if 'localhost' in r.request.url or r.request.url.startswith(('data:','blob:')) else r.abort())
      pg.goto(url);pg.wait_for_timeout(3500)
      ok(pg.evaluate(chk),url+' loaded');ok(not errs,url+' no errors '+str(errs[:2]))
      sw=pg.evaluate("navigator.serviceWorker.getRegistration().then(r=>!!r)");ok(sw,url+' service worker')
      c.close()
    b.close()
finally:
  [s.terminate() for s in srv]
print('FAILS',len(fails),fails)
