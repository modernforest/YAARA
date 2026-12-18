# Play mode (?src=play): no prices and no buying anywhere; the code box stays and accepts all four tiers
# usage: python3 playtest.py <file> v1 v2 ...
import sys,hashlib,re
from playwright.sync_api import sync_playwright
F=sys.argv[1];VS=sys.argv[2:]
def code(mail,tier,salt='MF-Sylvia-7c2e9b'):
  h=hashlib.sha256((salt+'|'+tier+'|'+mail.lower()).encode()).hexdigest().upper();return h[:4]+'-'+h[4:8]
fails=[]
def ok(c,msg):
  if not c: fails.append(msg);print('   FAIL',msg)
PRICE=re.compile(r'(₪\s?\d|\d\s?₪|\$\s?\d|\d\s?€|€\s?\d)')
with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-angle=swiftshader','--enable-unsafe-swiftshader'])
  for V in VS:
    pg=b.new_page(viewport={'width':412,'height':860});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:200]))
    pg.add_init_script(path='/tmp/stub.js');pg.add_init_script(script="window.__opened=[];window.open=(u)=>{window.__opened.push(String(u));return {}}")
    pg.route('**/*',lambda r: r.continue_() if r.request.url.split(':')[0] in('file','data','blob') else r.abort())
    pg.goto('file://'+F+'?src=play');pg.wait_for_timeout(900)
    pg.evaluate("localStorage.setItem('mfPlay','1');localStorage.setItem('mfIntro1','1');localStorage.setItem('mfIntro7','1');localStorage.setItem('mfx_hook6','1');localStorage.removeItem('mf_tier');localStorage.removeItem('mf_paid2')")
    if V=='he': pg.reload();pg.wait_for_timeout(1800)
    else: pg.evaluate(f"window.__mfBoot('{V}')");pg.wait_for_timeout(1600)
    pg.evaluate("document.querySelectorAll('.splash,#splash,#mfxHook').forEach(e=>e.remove())")
    ok(pg.evaluate("document.body.classList.contains('mfx-play')"),V+' play class')
    ok(not pg.query_selector('#mfChoose'),V+' no price chooser in Play')
    vis=lambda: pg.evaluate("document.body.innerText")
    m=PRICE.findall(vis());ok(not m,V+' prices on start '+str(m[:3]))
    pg.fill('#geTown','Testville');pg.select_option('#mfxSrc','ge');pg.set_input_files('#fGal','/tmp/test_aerial.jpg');pg.wait_for_timeout(2300)
    pg.click('#next');pg.wait_for_timeout(500);pg.query_selector('#panel button.fire, #panel .btn.fire').click();pg.wait_for_timeout(2000)
    try: pg.wait_for_selector('.pw',timeout=10000)
    except Exception: pass
    pg.wait_for_timeout(800)
    m=PRICE.findall(pg.evaluate("[...document.querySelectorAll('.pw,#mfChoose,#mfPrem,#mfWorksR,#mfWorksS')].map(e=>e.innerText).join(' ')"));ok(not m,V+' prices on results '+str(m[:3]))  # plan cost estimates are not prices
    buy=pg.evaluate("[...document.querySelectorAll('[data-buy],.mf2-tier button,#mfPrem,.pw-g')].filter(e=>e.offsetParent).length");ok(buy==0,V+' buy buttons visible (%d)'%buy)
    ok(bool(pg.query_selector('#pwCode')) and pg.evaluate("!!document.querySelector('.pw-c')"),V+' code box')
    pg.evaluate("document.querySelector('.pw').scrollIntoView()");pg.screenshot(path=f'/tmp/play_{V}.png')
    pg.evaluate("document.querySelector('.pw-c').open=true");pg.fill('#pwMail','buyer@x.com');pg.fill('#pwCode',code('buyer@x.com','expert'));pg.click('#pwOk');pg.wait_for_timeout(1500)
    ok(pg.evaluate("localStorage.getItem('mf_tier')")=='full' and 'expert' in (pg.evaluate("localStorage.getItem('mf_paid2')") or ''),V+' expert code unlocks in Play')
    print(V,'errs',errs[:3]);ok(not errs,V+' page errors')
    pg.close()
  b.close()
print('FAILS',len(fails),fails)
