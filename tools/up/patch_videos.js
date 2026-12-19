/* mfxVid: "Videos" screen – thumbnails with a play button, nothing plays until tapped. Idempotent. */
try{(function(){
const DE=document.documentElement;if(DE.__mfxVidOn)return;DE.__mfxVidOn=1;
const V=__VID__;if(!V||!V.films||!V.films.length)return;
const D=document,$i=id=>D.getElementById(id);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
const MAIL='modernforest.global@gmail.com';
const ico='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>';
const cta=f=>'<a class="mfx-vct" data-mft="1" href="mailto:'+MAIL+'?subject='+encodeURIComponent(f.subj)+'">'+ico+'<span>'+esc(V.contact)+'</span></a>';
const mmss=s=>Math.floor(s/60)+':'+String(Math.round(s%60)).padStart(2,'0');
const css=`#vVid{direction:${V.dir}}
#vVid .vd-h{margin:0;font-size:clamp(24px,4.6vw,34px);font-weight:900;line-height:1.1}
#vVid .vd-l{margin:6px 0 0;color:var(--mut,#9fb5a8)}
#vVid .vd-g{display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:12px;max-width:760px}
#vVid .vd-k{display:flex;flex-direction:column;background:var(--panel,rgba(255,255,255,.04));border:1px solid var(--line,rgba(255,255,255,.12));border-radius:18px;overflow:hidden}
#vVid .vd-c{display:flex;flex-direction:column;flex:1;background:none;border:0;cursor:pointer;text-align:start;font:inherit;color:inherit;padding:0}
#vVid .vd-c:focus-visible{outline:3px solid var(--gold,#ffc23d);outline-offset:2px}
#vVid .vd-t{position:relative;aspect-ratio:4/5;background:#0b0f0d center/cover no-repeat}
#vVid .vd-t:after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,transparent 55%,rgba(0,0,0,.55))}
#vVid .vd-p{position:absolute;z-index:1;left:50%;top:50%;width:56px;height:56px;margin:-28px 0 0 -28px;border-radius:50%;background:rgba(10,14,12,.55);border:2px solid rgba(255,255,255,.9);display:grid;place-items:center;transition:transform .15s,background .15s}
#vVid .vd-c:hover .vd-p{transform:scale(1.07);background:linear-gradient(135deg,#ff6a2b,#d9431a)}
#vVid .vd-p svg{width:28px;height:28px;margin-inline-start:4px;fill:#fff}
#vVid .vd-d{position:absolute;z-index:1;bottom:10px;inset-inline-end:10px;background:rgba(0,0,0,.6);color:#fff;font-size:13px;font-weight:700;border-radius:8px;padding:2px 8px;direction:ltr}
#vVid .vd-b{padding:12px 14px 14px;display:grid;gap:4px}
#vVid .vd-b b{font-size:16px;line-height:1.25}
#vVid .vd-b span{font-size:13px;color:var(--mut,#9fb5a8);line-height:1.4}
.mfx-vct{display:flex;align-items:center;justify-content:center;gap:8px;margin:0 12px 12px;min-height:44px;border-radius:999px;background:linear-gradient(135deg,#ff6a2b,#d9431a);color:#fff!important;font-weight:800;font-size:15px;text-decoration:none!important;box-shadow:0 8px 22px -10px rgba(255,106,43,.7)}
.mfx-vct svg{width:18px;height:18px;flex:none}
#mfxVidEnd{position:absolute;inset:0;z-index:3;display:grid;place-items:center;align-content:center;gap:16px;background:rgba(0,0,0,.72);text-align:center;padding:24px;color:#fff;font:700 18px system-ui,sans-serif}
#mfxVidEnd .mfx-vct{margin:0;min-height:58px;padding:0 34px;font-size:20px}
#mfxVidEnd button.again{cursor:pointer;background:none;border:0;color:#fff;text-decoration:underline;font-size:15px;padding:6px}
#vVid .vd-f{font-size:12.5px;color:var(--mut,#9fb5a8);line-height:1.6;display:grid;gap:6px}
#vVid .vd-w{display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px;font-weight:700;color:inherit}
#vVid .vd-w a{color:var(--gold,#ffc23d)}
#mfxVidPl{position:fixed;inset:0;z-index:2147483000;background:#000;display:flex;align-items:center;justify-content:center}
#mfxVidPl video{width:100%;height:100%;object-fit:contain;background:#000}
#mfxVidPl>button{position:absolute;top:14px;${V.dir==='rtl'?'left':'right'}:14px;z-index:4;background:rgba(0,0,0,.55);color:#fff;border:1px solid rgba(255,255,255,.55);border-radius:22px;padding:10px 18px;font:700 16px system-ui,sans-serif;cursor:pointer}`;
function build(){
 if($i('vVid'))return;const nav=D.querySelector('nav .in'),last=$i('vRul')||$i('vLet')||$i('vMap');if(!nav||!last)return;
 const st=D.createElement('style');st.id='mfxVidCss';st.textContent=css;D.head.appendChild(st);
 const b=D.createElement('button');b.dataset.v='vid';b.type='button';
 b.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m10 9 5 3-5 3Z" fill="currentColor"/></svg><span>'+esc(V.nav)+'</span>';
 nav.appendChild(b);
 const w=D.createElement('div');w.className='wrap';w.id='vVid';w.hidden=true;w.dir=V.dir;
 let h='<div><h1 class="vd-h">'+esc(V.h)+'</h1><p class="vd-l">'+esc(V.lead)+'</p></div><div class="vd-g">';
 V.films.forEach((f,i)=>{h+='<div class="vd-k"><button type="button" class="vd-c" data-i="'+i+'" aria-label="'+esc(V.play+': '+f.t)+'"><div class="vd-t" style="background-image:url('+f.p+')"><span class="vd-p"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l13-7.5Z"/></svg></span><span class="vd-d">'+mmss(f.d)+'</span></div><div class="vd-b"><b>'+esc(f.t)+'</b><span>'+esc(f.s)+'</span></div></button>'+cta(f)+'</div>'});
 h+='</div>';
 if(V.co||V.wk){h+='<div class="vd-f">';if(V.wk)h+='<div class="vd-w"><span>🛠️ '+esc(V.wk.t)+'</span><a data-mft="1" href="mailto:'+V.wk.m+'?subject='+encodeURIComponent(V.wk.b)+'">'+esc(V.wk.b)+'</a></div>';if(V.co)h+='<div dir="rtl">'+esc(V.co)+'</div>';h+='</div>'}
 w.innerHTML=h;last.insertAdjacentElement('afterend',w);
 w.querySelectorAll('.vd-c').forEach(c=>c.onclick=()=>play(V.films[+c.dataset.i]));
 const views=()=>['vMap','vCut','vSite','vLet','vRul'].map($i).filter(Boolean);
 b.onclick=()=>{D.querySelectorAll('nav button').forEach(x=>x.classList.toggle('on',x===b));views().forEach(e=>e.hidden=true);w.hidden=false;scrollTo(0,0)};
 nav.querySelectorAll('button').forEach(x=>{if(x!==b)x.addEventListener('click',()=>{w.hidden=true;b.classList.remove('on')})});
}
function play(f){
 const o=D.createElement('div');o.id='mfxVidPl';o.setAttribute('role','dialog');o.setAttribute('aria-label',f.t);
 const v=D.createElement('video');v.src=f.src;v.controls=true;v.playsInline=true;v.setAttribute('playsinline','');v.preload='auto';v.poster=f.p;
 const x=D.createElement('button');x.type='button';x.textContent=V.close+' ✕';
 const end=()=>{try{v.pause()}catch(_){}o.remove();D.removeEventListener('keydown',k)};const k=e=>{if(e.key==='Escape')end()};
 v.addEventListener('ended',()=>{if(o.querySelector('#mfxVidEnd'))return;const e=D.createElement('div');e.id='mfxVidEnd';e.dir=V.dir;e.innerHTML='<div>'+esc(f.t)+'</div>'+cta(f)+'<button type="button" class="again">↺ '+esc(V.again)+'</button>';e.querySelector('.again').onclick=()=>{e.remove();try{v.currentTime=0;v.play()}catch(_){}};o.appendChild(e);const a=e.querySelector('a');a&&a.focus({preventScroll:true})});
 x.onclick=end;D.addEventListener('keydown',k);o.appendChild(v);o.appendChild(x);D.body.appendChild(o);
 const p=v.play();if(p&&p.catch)p.catch(()=>{});x.focus({preventScroll:true});
}
window.__mfxVidPlay=i=>play(V.films[i]);
if(D.readyState==='loading')D.addEventListener('DOMContentLoaded',build);else build();
})()}catch(e){}
