/* Yaara real-person images v1 */
{const IM=window.__YAIMG||{};
 const swap=()=>{document.querySelectorAll('.ya-av img').forEach(i=>{if(IM.portrait&&i.getAttribute('data-ya')!=='1'){i.src=IM.portrait;i.setAttribute('data-ya','1')}});
  const rd=document.querySelector('.radar');if(rd&&IM.desk&&!rd.parentElement.querySelector('.mfx-shot')){rd.insertAdjacentHTML('beforebegin',`<img class="mfx-shot" alt="" src="${IM.desk}">`)}
  const vl=document.getElementById('vLet');if(vl&&IM.ops&&!vl.querySelector('.mfx-shot')){vl.insertAdjacentHTML('afterbegin',`<img class="mfx-shot" alt="" src="${IM.ops}">`)}
  const R=document.getElementById('results');const bd=R&&R.querySelector('.sheet .bd');if(bd&&IM.field&&!bd.querySelector('.mfx-shot')){bd.insertAdjacentHTML('afterbegin',`<img class="mfx-shot" alt="" src="${IM.field}">`)}};
 swap();new MutationObserver(()=>{try{swap()}catch(_){}}).observe(document.body,{childList:true,subtree:true})}

/* ===== on-site expert survey (Israel only) ===== */
try{(function(){if(document.documentElement.__mfSite)return;document.documentElement.__mfSite=1;
function add(){const pw=document.querySelector('.pw');if(!pw||document.getElementById('mfSite'))return;
 const c=document.createElement('div');c.id='mfSite';c.dir='rtl';
 c.style.cssText='margin:14px 0;padding:14px;border-radius:14px;background:rgba(255,194,61,.08);border:1px solid rgba(255,194,61,.45);text-align:center';
 c.innerHTML='<div style="font-weight:800;font-size:17px;margin-bottom:6px">🧭 סקר שטח של המומחה</div><div style="font-size:15px;line-height:1.55;opacity:.92">רוצים שהדוח יוכן במקום, בשטח, על ידי המומחה עצמו? כתבו לנו במייל, ונחזור אליכם עם הצעת מחיר לפי הבקשה.</div><a href="mailto:modernforest.global@gmail.com?subject='+encodeURIComponent('בקשה לסקר שטח של המומחה')+'" style="display:block;margin-top:10px;padding:12px;border-radius:12px;background:#ffc23d;color:#111;font-weight:800;text-decoration:none">✉️ בקשת הצעת מחיר לסקר שטח</a>';
 pw.insertAdjacentElement('afterend',c)}
let t=0;new MutationObserver(()=>{clearTimeout(t);t=setTimeout(add,250)}).observe(document.documentElement,{childList:true,subtree:true});add()})()}catch(e){}
