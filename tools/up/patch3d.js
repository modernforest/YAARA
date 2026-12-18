/* mfx 3D v1 – film + on-image fire simulation */
function mfxLoad(n){if(n==='sim'&&window.MFSim)return true;if(n==='film'&&window.MFFilm)return true;
 let src=null;try{src=window.__MF&&window.__MF.X&&window.__MF.X[n]}catch(_){}
 if(!src){const el=document.getElementById('mfx_src_'+n);src=el&&el.textContent}
 if(!src)return false;try{(0,eval)(src);return true}catch(e){console.error('mfxLoad',n,e);return false}}
const MFLANG=(document.documentElement.lang||'he').slice(0,2);
function mfxFilm(){if(mfxLoad('film'))MFFilm.open({lang:MFLANG})}
function mfxSim(){if(!S.img||!mfxLoad('sim'))return;const a=S.ai||{};const ds=a.dangerSide||{};
 MFSim.open({img:S.img,W:S.W,H:S.H,cls:(S.cls&&S.cls.length===S.W*S.H)?S.cls:null,mpp:S.mpp||0,widthM:S.mpp?0:800,
  edge:(S.closed&&S.edge&&S.edge.length>=3)?S.edge:null,dir:String(ds.dir||'').toUpperCase(),lang:MFLANG,credit:(typeof mfxCredit==='function'?mfxCredit():'')||'',zones:[26,76]})}
function mfxFilmForced(cb){let fin=false;const done=()=>{if(fin)return;fin=true;clearInterval(w);clearTimeout(tm);try{cb&&cb()}catch(_){}};if(!mfxLoad('film')){done();return}
  const st=document.createElement('style');st.id='mfxForced';st.textContent='#mff_bar,#mff_again{display:none!important}';document.head.appendChild(st);
  MFFilm.open({lang:MFLANG,onClose:()=>{st.remove();done()}});let endAt=0;
  const w=setInterval(()=>{const e=document.getElementById('mff_end');if(!document.getElementById('mffilm')){st.remove();done();return}if(e&&e.classList.contains('on')){if(!endAt)endAt=Date.now();else if(Date.now()-endAt>6000){const x=document.querySelector('#mffilm .mffx');x&&x.click()}}},400);
  const tm=setTimeout(()=>{const x=document.querySelector('#mffilm .mffx');x?x.click():done()},110000)}
function mfxVill(cb){if(mfxLoad('vill'))MFVillage.open({lang:MFLANG,onClose:cb});else cb&&cb()}
window.__mfxVill=mfxVill;window.__mfxFilm=mfxFilm;window.__mfxFilmForced=mfxFilmForced;window.__mfxSim=mfxSim;
{const _r3=mfxResults;mfxResults=function(){_r3.apply(this,arguments);
 const R=$('results');const bd=R&&R.querySelector('.sheet .bd');if(!bd||$('mfxSimBtn'))return;
 bd.insertAdjacentHTML('afterbegin',`<div class="mfx-3d"><button class="btn pri" id="mfxSimBtn">${esc(MFX.sim_btn)}</button><button class="btn" id="mfxFilmBtn">${esc(MFX.film_btn)}</button></div>`);
 $('mfxSimBtn').onclick=mfxSim;$('mfxFilmBtn').onclick=mfxFilm}}
{const st=document.createElement('style');st.textContent='.mfx-3d{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 12px}.mfx-3d .btn{flex:1 1 180px}.mfx-shot{display:block;width:100%;border-radius:14px;margin:0 0 10px;aspect-ratio:16/10;object-fit:cover}';document.head.appendChild(st)}
