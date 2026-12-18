# Prompt quality test (v2): instructions reach the AI in every variant, old prompt bugs are gone, water actions are sorted last.
# usage: python3 prompttest.py <file> v1 v2 ...
import sys,json
from playwright.sync_api import sync_playwright
F=sys.argv[1];VS=sys.argv[2:]
WATER={'en':'Water','il':'مياه','ma':'مياه','sa':'مياه','es':'Agua','pt':'Água','ka':'წყალი','ru':'Вода','ja':'水利','el':'Νερό','it':'Acqua','de':'Wasser','tr':'Su','fr':'Eau','ko':'소방용수','hr':'Voda','he':'מים'}
fails=[]
with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-angle=swiftshader','--enable-unsafe-swiftshader'])
  for V in VS:
    pg=b.new_page(viewport={'width':412,'height':860});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:150]))
    W=json.dumps(WATER[V])
    pg.add_init_script(path='/tmp/stub.js')
    pg.add_init_script(script="""(()=>{const U=window.claude.use;window.__full=[];window.claude.use=async n=>{const s=await U(n);if(n!=='sample')return s;const f=async(p,o)=>{window.__full.push(p);if(/"edge"/.test(p)){const r=await s(p,o);const j=JSON.parse(r.text);
 j.actions=[{x:.5,y:.5,type:%s,priority:j.actions[0].priority,urgency:j.actions[0].urgency,when:'x',text:'WATER-ACTION',cost:'1'},{x:.3,y:.6,type:j.actions[0].type,priority:'IMPORTANT_PLACEHOLDER',urgency:j.actions[0].urgency,when:'x',text:'FUEL-ACTION',cost:'1'},...j.actions];return{text:JSON.stringify(j)}}return s(p,o)};f.limits=s.limits;return f}})()"""%W)
    pg.route('**/*',lambda r: r.continue_() if r.request.url.split(':')[0] in('file','data','blob') else r.abort())
    pg.goto('file://'+F);pg.wait_for_timeout(900)
    if V=='he': pg.evaluate("localStorage.setItem('mfIntro1','1');localStorage.setItem('mfIntro7','1');localStorage.setItem('mfx_hook6','1');localStorage.setItem('mf_tier','full')");pg.reload();pg.wait_for_timeout(1800)
    else: pg.evaluate(f"localStorage.setItem('mfIntro7','1');localStorage.setItem('mfx_hook6','1');localStorage.setItem('mf_tier','full');window.__mfBoot('{V}')");pg.wait_for_timeout(1600)
    pg.evaluate("document.querySelectorAll('.splash,#splash,#mfxHook').forEach(e=>e.remove())")
    pg.fill('#geTown','Testville');pg.select_option('#mfxSrc','ge');pg.set_input_files('#fGal','/tmp/test_aerial.jpg');pg.wait_for_timeout(2300)
    pg.click('#next');pg.wait_for_timeout(500);pg.query_selector('#panel button.fire, #panel .btn.fire').click();pg.wait_for_timeout(4000)
    pr=pg.evaluate("window.__full.find(p=>/\"edge\"/.test(p))||''")
    order=pg.evaluate("(window.__MFS&&window.__MFS.ai||{}).actions?.map(a=>a.text)||[]")
    ok1='[mfxQ2]' in pr and ('ספוטים (גיצים)' in pr if V=='he' else 'slows it' in pr)
    bad=[t for t in ['most important (functional','الأهم على الإطلاق','უმნიშვნელოვანესია','важнее всего','up to 10 actions','עד 10 פעולות','[mfxQ1]'] if t in pr]
    if V=='ru' and ('in Arabic' in pr or 'in Russian' not in pr): bad.append('ru language')
    if not ('up to 8 actions at exact' in pr and 'Water keeps the urgent value of urgency' in pr or 'עד 8 פעולות' in pr): bad.append('task3')
    if bad: fails.append(V+' prompt bugs '+repr(bad));print('   BAD',bad)
    ok2=bool(order) and order[-1]=='WATER-ACTION'
    print(V,'prompt',ok1,len(pr),'order',order,'errs',errs[:2])
    if not ok1: fails.append(V+' prompt')
    if not ok2: fails.append(V+' water last')
    if errs: fails.append(V+' errors')
    pg.close()
  b.close()
print('FAILS',fails)
