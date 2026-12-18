# expert/visit code must open the full report + letters. usage: codetest.py V [file]
import sys,hashlib
from playwright.sync_api import sync_playwright
V=sys.argv[1];F=sys.argv[2] if len(sys.argv)>2 else ('/home/claude/yaara/index.html' if V=='he' else '/home/claude/sylall/index.html')
def pc(m,t):
  h=hashlib.sha256(('MF-Sylvia-7c2e9b|'+t+'|'+m.strip().lower()).encode()).hexdigest().upper();return h[:4]+'-'+h[4:8]
M='t@example.com'
def run(path,tier):
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-angle=swiftshader','--enable-unsafe-swiftshader']);pg=b.new_page(viewport={'width':412,'height':800});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:200]))
  import os;pg.add_init_script(path=('/tmp/stub_'+V+'.js' if os.path.exists('/tmp/stub_'+V+'.js') else '/tmp/stub.js'))
  pg.add_init_script("window.open=(u)=>{(window.__op=window.__op||[]).push(String(u));return null}")
  pg.route('**/*',lambda r: r.continue_() if r.request.url.split(':')[0] in('file','data','blob') else r.abort())
  pg.goto('file://'+F);pg.wait_for_timeout(1200)
  pg.evaluate("localStorage.setItem('mfIntro7','1');localStorage.setItem('mfx_hook6','1');localStorage.removeItem('mf_tier');localStorage.removeItem('mf_paid2');localStorage.removeItem('mf_svc')")
  if V!='he': pg.evaluate(f"window.__mfBoot('{V}')")
  else: pg.reload()
  pg.wait_for_timeout(1500);pg.evaluate("document.querySelectorAll('.splash,#splash,#mfxHook').forEach(e=>e.remove())")
  pg.fill('#geTown','Testville');pg.select_option('#mfxSrc','ge')
  pg.set_input_files('#fGal','/tmp/test_aerial.jpg');pg.wait_for_timeout(2500)
  pg.eval_on_selector('#next','e=>e.click()');pg.wait_for_timeout(600)
  pg.eval_on_selector('#panel button.fire, #panel .btn.fire','e=>e.click()');pg.wait_for_timeout(4000)
  pre=pg.evaluate("!!document.getElementById('pwOk')")
  if path=='pw':
    pg.evaluate("([m,c])=>{document.getElementById('pwMail').value=m;document.getElementById('pwCode').value=c;document.getElementById('pwOk').click()}",[M,pc(M,tier)])
  else:
    pg.evaluate(f"document.querySelector('#mfPrem .mf2-btn{'.sec' if tier=='visit' else ':not(.sec)'}').click()");pg.wait_for_timeout(600)
    pg.evaluate("""([m,c])=>{const b=[...document.querySelectorAll('.mf2-code')].pop();const i=b.querySelectorAll('input');i[0].value=m;i[1].value=c;b.querySelector('button').click()}""",[M,pc(M,tier)])
  pg.wait_for_timeout(1500)
  st=pg.evaluate("[localStorage.getItem('mf_tier'),localStorage.getItem('mf_paid2'),typeof pwTier=='function'?pwTier():'?',!!document.getElementById('pwOk')]")
  pg.evaluate("document.querySelectorAll('.mf2-modal,#mfPremM,[id^=mfPrem][id$=M]').forEach(e=>e.remove())")
  pg.evaluate("document.querySelector('nav [data-v=\"let\"]').click()");pg.wait_for_timeout(700)
  pg.evaluate("document.querySelector('#lts .lt').click()");pg.wait_for_timeout(500)
  gate=pg.evaluate("!!document.getElementById('mfLetGate')");tags=pg.evaluate("document.querySelectorAll('.mfLetTag').length")
  wa=pg.evaluate("document.documentElement.innerHTML.includes('wa.me/972')")
  ok=pre and st[0]=='full' and st[2]=='full' and not st[3] and not gate and tags==0
  print(V,path,tier,'paywall-before',pre,'state',st,'letgate',gate,'tags',tags,'wa',wa,'errs',errs[:3],'OK' if ok else 'FAIL');b.close()
for path,t in [('pw','expert'),('pw','visit'),('card','expert'),('card','visit')]:run(path,t)
