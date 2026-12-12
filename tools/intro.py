import sys, re
def snippet(src, skip, rtl):
    side = 'left' if rtl else 'right'
    js = ("window.__mfIntro=function(g){var K='mfIntro1';try{if(localStorage.getItem(K))return;localStorage.setItem(K,'1')}catch(x){}"
      "var o=document.createElement('div');o.style.cssText='position:fixed;inset:0;z-index:2147483000;background:#000;display:flex;align-items:center;justify-content:center';"
      "var v=document.createElement('video');v.src='%s';v.playsInline=true;v.setAttribute('playsinline','');v.preload='auto';v.style.cssText='width:100%%;height:100%%;object-fit:contain';"
      "var bs='position:absolute;z-index:2;background:rgba(0,0,0,.55);color:#fff;border:1px solid rgba(255,255,255,.55);font-family:system-ui,sans-serif;font-weight:700;cursor:pointer;';"
      "var s=document.createElement('button');s.textContent='%s';s.style.cssText=bs+'top:16px;%s:16px;border-radius:22px;padding:10px 18px;font-size:16px';"
      "var m=document.createElement('button');m.textContent='\\uD83D\\uDD0A';m.style.cssText=bs+'bottom:24px;%s:18px;border-radius:50%%;width:54px;height:54px;font-size:22px;display:none';"
      "var done=false;function end(){if(done)return;done=true;try{v.pause()}catch(x){}o.remove()}"
      "s.onclick=end;v.onended=end;v.onerror=end;m.onclick=function(){v.muted=false;m.style.display='none'};"
      "o.appendChild(v);o.appendChild(s);o.appendChild(m);document.body.appendChild(o);"
      "v.muted=!g;if(!g)m.style.display='block';var p=v.play();if(p&&p.catch)p.catch(function(){v.muted=true;m.style.display='block';var q=v.play();if(q&&q.catch)q.catch(end)});"
      "setTimeout(end,30000)};") % (src, skip, side, side)
    assert '"' not in js and '</' not in js
    return js
OLD = "function c(){if(d)return;d=true;"
NEW = "function c(e){if(d)return;d=true;try{window.__mfIntro&&window.__mfIntro(!!e)}catch(x){}"
SPL = "<script>(function(){var sp=document.getElementById('splash')"
def patch_plain(p, src, skip, rtl):
    s = open(p, encoding='utf-8').read()
    assert s.count(OLD) == 1 and s.count(SPL) == 1 and '__mfIntro' not in s
    s = s.replace(OLD, NEW).replace(SPL, '<script>' + snippet(src, skip, rtl) + '</script>' + SPL)
    open(p, 'w', encoding='utf-8').write(s)
def patch_sylvia(p):
    s = open(p, encoding='utf-8').read()
    assert '__mfIntro' not in s
    parts = s.split(SPL)
    print('sylvia splash copies', len(parts) - 1)
    out = parts[0]
    for i, seg in enumerate(parts[1:]):
        prev = out[-170000:]
        ar = prev.rfind('lang=\\"ar\\"') > prev.rfind('lang=\\"en\\"')
        src, skip, rtl = ('intro_ar.mp4', 'تخطَّ ›', True) if ar else ('intro_en.mp4', 'Skip ›', False)
        print(i, 'ar' if ar else 'en')
        out += '<script>' + snippet(src, skip, rtl) + '<\\/script>' + SPL + seg
    n = out.count(OLD); out = out.replace(OLD, NEW); print('c patched', n)
    open(p, 'w', encoding='utf-8').write(out)
if __name__ == '__main__':
    patch_plain('yaara-art/index.html', 'intro_he.mp4', 'דלג ›', True)
    patch_plain('yaara/app/index.html', 'intro_he.mp4', 'דלג ›', True)
    patch_sylvia('sylvia-art/index.html')
