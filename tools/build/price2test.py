# Pricing v2 test: chooser, fixed-price tiers, buy email, expert/visit codes -> WhatsApp, visit form, works block, PDF
# usage: python3 price2test.py <file> v1 v2 ...   (file: /home/claude/sylall/index.html or /home/claude/yaara/index.html with v=he)
import sys,hashlib,re,base64
from playwright.sync_api import sync_playwright
F=sys.argv[1];VS=sys.argv[2:]
def code(mail,tier,salt='MF-Sylvia-7c2e9b'):
  h=hashlib.sha256((salt+'|'+tier+'|'+mail.lower()).encode()).hexdigest().upper();return h[:4]+'-'+h[4:8]
EUR={'es','pt','el','it','de','fr','hr'}
fails=[]
def ok(c,msg):
  if not c: fails.append(msg);print('   FAIL',msg)
with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-angle=swiftshader','--enable-unsafe-swiftshader'])
  for V in VS:
    pg=b.new_page(viewport={'width':412,'height':860});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:200]))
    pg.add_init_script(path='/tmp/stub.js');pg.add_init_script(script="window.__opened=[];window.open=(u)=>{window.__opened.push(String(u));return {}}")
    pg.route('**/*',lambda r: r.continue_() if r.request.url.split(':')[0] in('file','data','blob') else r.abort())
    pg.goto('file://'+F);pg.wait_for_timeout(900)
    if V=='he': pg.evaluate("localStorage.setItem('mfIntro1','1');localStorage.setItem('mfIntro7','1');localStorage.setItem('mfx_hook6','1');localStorage.removeItem('mf_tier');localStorage.removeItem('mf_paid2')");pg.reload();pg.wait_for_timeout(1800)
    else: pg.evaluate(f"localStorage.setItem('mfIntro7','1');localStorage.setItem('mfx_hook6','1');localStorage.removeItem('mf_tier');localStorage.removeItem('mf_paid2');window.__mfBoot('{V}')");pg.wait_for_timeout(1600)
    pg.evaluate("document.querySelectorAll('.splash,#splash,#mfxHook').forEach(e=>e.remove())")
    cur='₪' if V=='he' else ('€' if V in EUR else '$')
    opts=pg.evaluate("[...document.querySelectorAll('#mfChoose .mf2-o')].map(b=>b.innerText.replace(/\\n/g,' | '))")
    print(V,'chooser',len(opts));[print('   ',o[:110]) for o in opts]
    ok(len(opts)==4,V+' chooser 4 opts');ok(sum(cur in o for o in opts)==3,V+' 3 prices with '+cur)
    wk=pg.query_selector('#mfWorksS');isr=V in('he','il','ru')
    ok(bool(wk)==isr,V+' works on start');
    if wk: n=pg.evaluate("document.querySelectorAll('#mfWorksS li').length");ok(n==33,V+' 33 services (%d)'%n)
    # visit form from chooser
    pg.evaluate("document.querySelectorAll('#mfChoose .mf2-o')[3].click()");pg.wait_for_timeout(300)
    ok(bool(pg.query_selector('#mfVisitM form')),V+' visit form')
    pg.evaluate("document.querySelector('#mfVisitM button[type=submit]').click()");ok(pg.evaluate("document.querySelectorAll('#mfVisitM .bad').length")>=3,V+' form validation')
    pg.fill('#mfVisitM [name=name]','Test Person');pg.fill('#mfVisitM [name=mail]','t@x.com');pg.fill('#mfVisitM [name=country]','C');pg.fill('#mfVisitM [name=town]','Town')
    pg.select_option('#mfVisitM [name=type]',index=1);pg.evaluate("document.querySelector('#mfVisitM button[type=submit]').click()");pg.wait_for_timeout(200)
    u=pg.evaluate("window.__opened.slice(-1)[0]||''");ok(u.startswith('mailto:modernforest.global@gmail.com') and 'Test%20Person' in u,V+' visit mailto')
    pg.screenshot(path=f'/tmp/p2_{V}_visit.png',full_page=False)
    pg.evaluate("document.getElementById('mfVisitM').remove()")
    pg.evaluate("document.getElementById('mfChoose').scrollIntoView()");pg.screenshot(path=f'/tmp/p2_{V}_start.png')
    # analysis
    pg.fill('#geTown','Testville');pg.select_option('#mfxSrc','ge');pg.set_input_files('#fGal','/tmp/test_aerial.jpg');pg.wait_for_timeout(2300)
    pg.click('#next');pg.wait_for_timeout(500);pg.query_selector('#panel button.fire, #panel .btn.fire').click();pg.wait_for_timeout(2000)
    try: pg.wait_for_selector('.pw .mf2-tier',timeout=10000)
    except Exception: pass
    tiers=pg.evaluate("[...document.querySelectorAll('.pw .mf2-tier .mf2-hd')].map(e=>e.innerText.replace(/\\n/g,' '))");print('   tiers',tiers)
    ok(len(tiers)==2,V+' 2 tiers');
    body=pg.inner_text('.pw') if pg.query_selector('.pw') else ''
    ok('4.99' not in body and '4,99' not in body and not pg.query_selector('.pw .pw-oth'),V+' no pay-what-you-want')
    pg.evaluate("document.querySelector('.pw').scrollIntoView()");pg.screenshot(path=f'/tmp/p2_{V}_pw.png')
    pg.fill('#pwMail','buyer@x.com');pg.evaluate("document.querySelectorAll('.pw .mf2-tier button')[0].click()");pg.wait_for_timeout(200)
    u=pg.evaluate("decodeURIComponent(window.__opened.slice(-1)[0]||'')");print('   buy',u[:140].replace('\n',' / '));ok('buyer@x.com' in u,V+' buy mail')
    ok(bool(pg.query_selector('#mfPrem')),V+' expert card');ok(bool(pg.query_selector('#mfWorksR'))==isr,V+' works on results')
    pg.evaluate("document.getElementById('mfPrem').scrollIntoView()");pg.screenshot(path=f'/tmp/p2_{V}_prem.png')
    ok(not pg.query_selector('a[href*="wa.me"]'),V+' no WhatsApp before payment')
    # basic code -> PDF, no phases
    pg.evaluate("document.querySelector('.pw-c').open=true");pg.fill('#pwCode',code('buyer@x.com','basic'));pg.click('#pwOk');pg.wait_for_timeout(1500)
    ok(pg.evaluate("localStorage.getItem('mf_tier')")=='basic',V+' basic unlock')
    if pg.query_selector('#mfxPdf'):
      pg.evaluate("window.__blob=null");pg.click('#mfxPdf');pg.wait_for_timeout(5000);d=pg.evaluate('window.__blob')
      if d: open(f'/tmp/p2_{V}_basic.pdf','wb').write(base64.b64decode(d.split(',')[1]));print('   basic pdf',len(d))
      ok(bool(d),V+' basic pdf')
    else: ok(False,V+' pdf button for basic')
    # expert code -> whatsapp
    pg.evaluate("document.querySelector('#mfPrem .mf2-btn').click()");pg.wait_for_timeout(300)
    pg.fill('#mfPremM .mf2-code input[type=email]','buyer@x.com');pg.fill('#mfPremM .mf2-code .mf2-r input',code('buyer@x.com','expert'))
    pg.evaluate("document.querySelector('#mfPremM .mf2-code .mf2-r button').click()");pg.wait_for_timeout(1500)
    ok(pg.evaluate("localStorage.getItem('mf_paid2')")=='expert' and pg.evaluate("localStorage.getItem('mf_tier')")=='full',V+' expert unlock')
    wa=pg.evaluate("[...document.querySelectorAll('a[href*=\"wa.me/972543020402\"]')].length");ok(wa>=1,V+' WhatsApp after payment (%d)'%wa)
    pg.screenshot(path=f'/tmp/p2_{V}_paid.png')
    if V=='tr': ok(not re.search('srail|Israel|ישראל',pg.evaluate("document.body.innerText")),'tr mentions Israel')
    print('   errs',errs[:3]);ok(not errs,V+' page errors')
    pg.close()
  b.close()
print('FAILS',len(fails),fails)
