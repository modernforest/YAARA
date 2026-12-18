import sys,json
from playwright.sync_api import sync_playwright
V=sys.argv[1];F=sys.argv[2] if len(sys.argv)>2 else '/home/claude/sylall/index.html';DEG=float(sys.argv[3]) if len(sys.argv)>3 else 90;TMP=float(sys.argv[4]) if len(sys.argv)>4 else 37
hours=[f"2026-12-17T{h:02d}:00" for h in range(24)]
fc={"hourly":{"time":hours,"temperature_2m":[TMP-8+min(h,14)*0.6 for h in range(24)],"relative_humidity_2m":[60]*24,"wind_speed_10m":[10]*24,"wind_gusts_10m":[20]*24,"wind_direction_10m":[DEG]*24}}
geo={"results":[{"name":"Testville","latitude":31.8,"longitude":35}]}
with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-angle=swiftshader','--enable-unsafe-swiftshader']);pg=b.new_page(viewport={'width':412,'height':860});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:200]));pg.on('console',lambda m: m.type in('error','warning') and errs.append(m.text[:150]))
  pg.add_init_script(path='/tmp/stub.js')
  def rt(r):
    u=r.request.url
    if 'geocoding-api' in u: return r.fulfill(status=200,content_type='application/json',headers={'access-control-allow-origin':'*'},body=json.dumps(geo))
    if 'api.open-meteo' in u: return r.fulfill(status=200,content_type='application/json',headers={'access-control-allow-origin':'*'},body=json.dumps(fc))
    if 'geocoding-api' in u: return r.fulfill(status=200,content_type='application/json',headers={'access-control-allow-origin':'*'},body=json.dumps(geo))
    return r.continue_() if u.split(':')[0] in('file','data','blob') else r.abort()
  pg.route('**/*',rt)
  pg.goto('file://'+F);pg.wait_for_timeout(1200)
  if V!='he': pg.evaluate(f"localStorage.setItem('mfIntro7','1');localStorage.setItem('mfx_hook6','1');localStorage.setItem('mf_tier','full');window.__mfBoot('{V}')")
  else: pg.evaluate("localStorage.setItem('mfIntro7','1');localStorage.setItem('mfx_hook6','1')");pg.reload()
  pg.wait_for_timeout(1800);pg.evaluate("document.querySelectorAll('.splash,#splash').forEach(e=>e.remove())")
  pg.evaluate("window.scrollTo(0,0)");pg.wait_for_timeout(300);pg.screenshot(path=f'/tmp/td0_{V}.png')
  pg.click('#mfTodayBtn');pg.wait_for_timeout(500);pg.screenshot(path=f'/tmp/td1_{V}.png')
  pg.fill('#mfTt','Testville');pg.click('#mfTg');pg.wait_for_timeout(1500);pg.screenshot(path=f'/tmp/td2_{V}.png')
  pg.evaluate("document.getElementById('mfToday').scrollTop=600");pg.wait_for_timeout(300);pg.screenshot(path=f'/tmp/td3_{V}.png')
  print(V,pg.evaluate("(document.querySelector('#mfToday .msg')||{}).textContent"),errs)
  b.close()
