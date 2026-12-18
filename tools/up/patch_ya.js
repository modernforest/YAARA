/* Yaara real-person images v1 */
{const IM=window.__YAIMG||{};
 const swap=()=>{document.querySelectorAll('.ya-av img').forEach(i=>{if(IM.portrait&&i.getAttribute('data-ya')!=='1'){i.src=IM.portrait;i.setAttribute('data-ya','1')}});
  const rd=document.querySelector('.radar');if(rd&&IM.desk&&!rd.parentElement.querySelector('.mfx-shot')){rd.insertAdjacentHTML('beforebegin',`<img class="mfx-shot" alt="" src="${IM.desk}">`)}
  const vl=document.getElementById('vLet');if(vl&&IM.ops&&!vl.querySelector('.mfx-shot')){vl.insertAdjacentHTML('afterbegin',`<img class="mfx-shot" alt="" src="${IM.ops}">`)}
  const R=document.getElementById('results');const bd=R&&R.querySelector('.sheet .bd');if(bd&&IM.field&&!bd.querySelector('.mfx-shot')){bd.insertAdjacentHTML('afterbegin',`<img class="mfx-shot" alt="" src="${IM.field}">`)}};
 swap();new MutationObserver(()=>{try{swap()}catch(_){}}).observe(document.body,{childList:true,subtree:true})}

