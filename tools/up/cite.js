/* Modern Forest – source quotes under every recommendation (screen + PDF). Data: window.__MFSRC (verified at build time). */
(function(){if(document.documentElement.dataset.mfcite)return;document.documentElement.dataset.mfcite='1';
const D=window.__MFSRC;if(!D)return;
const KEYS=['thinning','pruning','grass','pine','homeline','road','roadbuffer','water','other'];
const docs={};D.docs.forEach(d=>docs[d.id]=d);const byId={};D.cites.forEach(c=>byId[c.id]=c);
function key(a){const t=String(a&&a.type||'').trim();const i=D.types.indexOf(t);if(i>=0)return KEYS[i];
  const s=(t+' '+(a&&a.text||'')).toLowerCase();if(/מים|ברז|water|hydrant|agua|hidrante|água|ماء|مياه|حنفي|вод|гидрант|წყალ|ჰიდრანტ|水|소방용수|wasser|eau|acqua|νερ|su |voda/.test(s))return'water';return 'other'}
function pick(a){if(!a)return null;if(a.__cite!==undefined)return a.__cite;const k=key(a);let c=a.src&&byId[String(a.src).trim()];
  if(c&&!(c.types.includes(k)||k==='other'))c=null;
  if(!c){const sc=q=>(q.types[0]===k?0:2)+(docs[q.doc].secondary?1:0)+(/\d/.test(q.quote)?0:.5);const cs=D.cites.filter(q=>q.types.includes(k)).sort((p,q)=>sc(p)-sc(q)||D.cites.indexOf(p)-D.cites.indexOf(q));c=cs[0]||null}
  try{Object.defineProperty(a,'__cite',{value:c,enumerable:false,configurable:true})}catch(_){}return c}
const E=s=>String(s==null?'':s).replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
function ref(c){const d=docs[c.doc];return d.short+(c.section?', '+D.L.sec+' '+c.section:'')+(d.secondary?' ('+D.L.second+')':'')}
window.__mfCiteH=function(a){const c=pick(a);
  if(!c)return `<div class="mf-cite mf-cite-f"><span class="mf-cite-k">${E(D.L.src)}</span> ${E(D.L.founder)}</div>`;
  const d=docs[c.doc];return `<div class="mf-cite" dir="auto"><span class="mf-cite-k">${E(D.L.src)}</span> <a href="${E(d.url)}" target="_blank" rel="noopener">${E(ref(c))}</a><q lang="${E(D.ql)}" dir="auto">${E(c.quote)}</q>${D.L.orig?`<span class="mf-cite-o">${E(D.L.orig)}</span>`:''}</div>`};
window.__mfBasisH=function(){const ds=D.docs.filter(d=>D.cites.some(c=>c.doc===d.id));if(!ds.length)return'';
  return `<div class="mf-basis"><b>${E(D.L.basis)}</b> ${ds.map(d=>`<a href="${E(d.url)}" target="_blank" rel="noopener">${E(d.title)}</a>${d.edition?` <span>(${E(d.edition)})</span>`:''}${d.secondary?` <span>– ${E(D.L.second)}</span>`:''}`).join(' · ')}</div>`};
/* PDF (canvas): x = 2d context, R = left/right margin, y = current y, w = width. Returns new y. */
function wrap(x,t,X,y,w,lh){if(typeof wrapText==='function')return wrapText(x,t,X,y,w,lh);x.fillText(t,X,y);return y+lh}
window.__mfCiteP=function(x,a,R,y,w){const c=pick(a);x.save();const rtl=x.direction==='rtl';
  const bar=(y0,y1)=>{x.fillStyle='#e4571b';x.fillRect(rtl?R-4:R,y0-22,4,y1-y0+8)};
  x.font='600 19px Heebo,sans-serif';x.fillStyle='#8a5a2b';const y0=y+2;let yy=y+2;const ind=18,Xi=rtl?R-ind:R+ind,wi=w-ind;
  if(!c){yy=wrap(x,D.L.src+' '+D.L.founder,Xi,yy,wi,27);bar(y0,yy-22);x.restore();return yy+10}
  yy=wrap(x,D.L.src+' '+ref(c),Xi,yy,wi,27);x.font='italic 400 19px Heebo,sans-serif';x.fillStyle='#4a5a52';yy=wrap(x,'“'+c.quote+'”',Xi,yy,wi,27);
  if(D.L.orig){x.font='400 16px Heebo,sans-serif';x.fillStyle='#7d8c84';yy=wrap(x,D.L.orig,Xi,yy,wi,24)}
  bar(y0,yy-22);x.restore();return yy+12};
window.__mfBasisP=function(x,R,y,w){const ds=D.docs.filter(d=>D.cites.some(c=>c.doc===d.id));if(!ds.length)return y;x.save();
  x.font='700 21px Heebo,sans-serif';x.fillStyle='#0b3d2a';y=wrap(x,D.L.basis,R,y,w,30);x.font='400 19px Heebo,sans-serif';x.fillStyle='#3d4d45';
  ds.forEach(d=>{y=wrap(x,'• '+d.title+(d.edition?' ('+d.edition+')':'')+(d.secondary?' – '+D.L.second:''),R,y,w,27)});x.restore();return y+14};
window.__mfSrcPrompt=function(){if(!D.cites.length)return'';
  return '\n[mfxSRC] SOURCES – for every action set "src" to the id of the ONE quote below that most directly supports that action, or null if none fits. Choose only from this list; never write a quote, a section number or a law name yourself.\n'+D.cites.map(c=>c.id+' | '+c.types.join(',')+' | '+c.topic).join('\n')};
})();
