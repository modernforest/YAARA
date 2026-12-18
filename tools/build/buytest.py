# Purchase e-mail test, fixed prices (pricing v2, 18.12.2026). usage: python3 buytest.py V [FILE] [STUB] [AERIAL]
import sys,urllib.parse
from playwright.sync_api import sync_playwright
V=sys.argv[1];F=sys.argv[2] if len(sys.argv)>2 else ('/home/claude/yaara/index.html' if V=='he' else '/home/claude/sylall/index.html')
STUB=sys.argv[3] if len(sys.argv)>3 else '/tmp/stub.js';AER=sys.argv[4] if len(sys.argv)>4 else '/tmp/test_aerial.jpg'
EUR={'es','pt','el','it','de','fr','hr'}
EXP={'basic':'29','full':'49'} if V=='he' else {'basic':'10','full':'15'}
with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/opt/pw-browsers/chromium-1243/chrome-linux64/chrome',args=['--use-angle=swiftshader','--enable-unsafe-swiftshader']);pg=b.new_page(viewport={'width':412,'height':860});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:150]))
  pg.add_init_script(path=STUB);pg.add_init_script("window.__op=[];window.open=(u)=>{window.__op.push(String(u));return null};")
  pg.route('**/*',lambda r: r.continue_() if r.request.url.split(':')[0] in('file','data','blob') else r.abort())
  pg.goto('file://'+F);pg.wait_for_timeout(900)
  if V=='he': pg.evaluate("localStorage.setItem('mfIntro7','1');localStorage.setItem('mfx_hook6','1');localStorage.removeItem('mf_tier');localStorage.removeItem('mf_mail')");pg.reload()
  else: pg.evaluate(f"localStorage.setItem('mfIntro7','1');localStorage.setItem('mfx_hook6','1');localStorage.removeItem('mf_tier');localStorage.removeItem('mf_mail');window.__mfBoot('{V}')")
  pg.wait_for_timeout(1600);pg.evaluate("document.querySelectorAll('.splash,#splash,#mfxHook').forEach(e=>e.remove())")
  pg.fill('#geTown','Testville');pg.select_option('#mfxSrc','ge');pg.set_input_files('#fGal',AER);pg.wait_for_timeout(2300)
  pg.evaluate("document.getElementById('next').click()");pg.wait_for_timeout(500);pg.query_selector('#panel button.fire, #panel .btn.fire').click();pg.wait_for_timeout(3800)
  ok=not pg.query_selector('.pw-oth')
  pg.fill('#pwMail','a@b.co')
  for t in ['basic','full']:
    pg.evaluate(f"document.querySelector('[data-buy={t}]').click()");pg.wait_for_timeout(300)
    u=urllib.parse.unquote(pg.evaluate("window.__op[window.__op.length-1]||''"));good=u.startswith('mailto:modernforest.global@gmail.com') and EXP[t] in u.split('body=')[-1] and 'a@b.co' in u
    ok=ok and good;print(V,t,'OK' if good else 'FAIL','->',u[:200].replace('\n',' '))
  print(V,'RESULT','PASS' if ok and not errs else 'FAIL',errs)
  b.close()
