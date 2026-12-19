/* Modern Forest · יערה app2 · engine
   Same professional process as app/: aerial photo → scale → analysis (same rules, prompt and schema) → bands,
   hydrants, plan, citations. Geometry and prompt texts are carried over from app/index.html unchanged. */
(function(){
'use strict';
const YD=window.YD,C=YD.C,SRC=YD.SRC;
const API=(window.YAARA_API||'https://yaara-api.modanyshay.workers.dev').replace(/\/+$/,'');
const LS={get(k,d=''){try{const v=localStorage.getItem(k);return v==null?d:v}catch(_){return d}},set(k,v){try{localStorage.setItem(k,v)}catch(_){}},del(k){try{localStorage.removeItem(k)}catch(_){}},
  json(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch(_){return d}},put(k,o){try{localStorage.setItem(k,JSON.stringify(o))}catch(_){}}};
const S={img:null,W:0,H:0,mpp:null,sp:[],dist:0,edge:[],closed:false,ff:null,bands:null,hyd:[],ai:null,cls:null,vegC:null,field:{},photos:[],det:[],maps:[],town:'',src:'',keepTrees:false,L:{b:1,p:1,v:0},reveal:1,st:null,demo:false,date:''};
const mk=()=>{const c=document.createElement('canvas');c.width=S.W;c.height=S.H;return c};

/* ---------- worker client (same contract as app/) ---------- */
const code=()=>LS.get('mfCode');
function b64(blob){return new Promise(ok=>{const f=new FileReader();f.onload=()=>ok(String(f.result).split(',')[1]);f.readAsDataURL(blob)})}
async function sample(prompt,opts={}){
  const imgs=await Promise.all((opts.images||[]).filter(Boolean).map(b64));
  const r=await fetch(API+'/',{method:'POST',headers:{'content-type':'application/json','x-yaara-code':code()},body:JSON.stringify({prompt,images:imgs,tier:opts.modelTier||'default'})});
  let j={};try{j=await r.json()}catch(_){}
  if(!r.ok){if(r.status===403){setCode('');E.onGate&&E.onGate(j.error)}const e=new Error(j.error||('HTTP '+r.status));if(r.status===429)e.code='rate_limited';throw e}
  return {text:j.text||''}}
sample.limits=async()=>({images:8});
async function checkCode(c){const r=await fetch(API+'/check',{method:'POST',headers:{'x-yaara-code':c}});let j={};try{j=await r.json()}catch(_){}return{ok:r.ok&&j.ok,err:j.error,status:r.status}}
function setCode(c){if(c){LS.set('mfCode',c);LS.set('mf_tier','full')}else{LS.del('mfCode');if(LS.get('mf_tier')==='full'&&!LS.get('mf_paid_full'))LS.del('mf_tier')}}
if(LS.get('mfCode'))LS.set('mf_tier','full');

/* ---------- tiers & unlock codes (same salt and format as app/) ---------- */
const PWSALT='MF-Sylvia-7c2e9b';
async function codeFor(mail,tier){const d=new TextEncoder().encode(PWSALT+'|'+tier+'|'+String(mail).trim().toLowerCase());const h=await crypto.subtle.digest('SHA-256',d);const hx=[...new Uint8Array(h)].map(b=>b.toString(16).padStart(2,'0')).join('').toUpperCase();return hx.slice(0,4)+'-'+hx.slice(4,8)}
const tier=()=>LS.get('mf_tier')||'';
async function redeem(mail,c){c=String(c||'').trim().toUpperCase().replace(/\s/g,'');if(!/^[0-9A-F]{4}-?[0-9A-F]{4}$/.test(c))return '';if(c.length===8)c=c.slice(0,4)+'-'+c.slice(4);
  for(const t of ['full','basic','expert','visit']){if(await codeFor(mail,t)===c){
    if(t==='expert'||t==='visit'){const p=new Set(LS.get('mf_paid2').split(' ').filter(Boolean));p.add(t);LS.set('mf_paid2',[...p].join(' '));LS.set('mf_tier','full')}
    else if(t==='full'||tier()!=='full')LS.set('mf_tier',t);
    if(t==='full')LS.set('mf_paid_full','1');LS.set('mf_mail',String(mail).trim().toLowerCase());return t}}
  return ''}
const paid2=()=>LS.get('mf_paid2').split(' ').filter(Boolean);

/* ---------- image ---------- */
function readImg(f){return new Promise((ok,no)=>{const rd=new FileReader();rd.onerror=no;rd.onload=()=>{const im=new Image();im.onload=()=>ok(im);im.onerror=no;im.src=rd.result};rd.readAsDataURL(f)})}
function setImage(src){const k=Math.min(1,1800/Math.max(src.width,src.height));S.W=Math.round(src.width*k);S.H=Math.round(src.height*k);
  const c=mk();c.getContext('2d').drawImage(src,0,0,S.W,S.H);S.img=c;Object.assign(S,{mpp:null,sp:[],dist:0,edge:[],closed:false,ff:null,bands:null,hyd:[],ai:null,det:[],st:null,_ax:0,_axOk:0,_axNo:0,_axErr:0,_axEst:0});classify()}
async function loadImage(f){const im=await readImg(f);S.demo=false;setImage(im)}
function classify(){const d=S.img.getContext('2d').getImageData(0,0,S.W,S.H).data;S.cls=new Uint8Array(S.W*S.H);const o=new ImageData(S.W,S.H);
  for(let i=0,p=0;i<d.length;i+=4,p++){const r=d[i],g=d[i+1],b=d[i+2],l=(r+g+b)/3;const c=(l<88&&r-b<35)?1:(r>g&&r>b+15&&l>110&&l<225)?2:0;S.cls[p]=c;if(c===1){o.data[i]=40;o.data[i+1]=220;o.data[i+2]=110;o.data[i+3]=150}}
  S.vegC=mk();S.vegC.getContext('2d').putImageData(o,0,0)}
function clsOf(c){const d=c.getContext('2d').getImageData(0,0,c.width,c.height).data,o=new Uint8Array(c.width*c.height);for(let i=0,p=0;i<d.length;i+=4,p++){const r=d[i],g=d[i+1],b=d[i+2],l=(r+g+b)/3;o[p]=(l<88&&r-b<35)?1:(r>g&&r>b+15&&l>110&&l<225)?2:0}return o}
function blobOf(c,max=1280){const k=Math.min(1,max/Math.max(c.width,c.height)),o=document.createElement('canvas');o.width=Math.round(c.width*k);o.height=Math.round(c.height*k);o.getContext('2d').drawImage(c,0,0,o.width,o.height);return new Promise(r=>o.toBlob(r,'image/jpeg',.85))}
async function addZoom(f){const im=await readImg(f);const k=Math.min(1,1400/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);
  S.det.push({c,W:c.width,H:c.height,cls:clsOf(c),rect:null,thumb:c.toDataURL('image/jpeg',.6)})}
async function addMap(f,kind){const im=await readImg(f);const k=Math.min(1,1400/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);S.maps.push({c,kind,thumb:c.toDataURL('image/jpeg',.6)})}
async function addPhoto(f){const im=await readImg(f);const c=document.createElement('canvas'),k=Math.min(1,1024/Math.max(im.width,im.height));c.width=im.width*k;c.height=im.height*k;c.getContext('2d').drawImage(im,0,0,c.width,c.height);S.photos.push(await blobOf(c,1024));S.photoThumbs=(S.photoThumbs||[]).concat(c.toDataURL('image/jpeg',.6))}

/* demo settlement: drawn here, so no third-party imagery is used. Numbers are for illustration only. */
function demoImage(){const W=1400,H=1000,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');let s=11;const r=()=>(s=(s*16807)%2147483647)/2147483647;
  x.fillStyle='#c9b98f';x.fillRect(0,0,W,H);for(let i=0;i<900;i++){x.fillStyle=`rgba(${170+r()*40|0},${150+r()*40|0},${100+r()*30|0},.35)`;x.fillRect(r()*W,r()*H,8+r()*30,8+r()*30)}
  const forest=(cx,cy,rx,ry,n)=>{for(let i=0;i<n;i++){const a=r()*6.283,d=Math.sqrt(r());const px=cx+Math.cos(a)*rx*d,py=cy+Math.sin(a)*ry*d,rr=9+r()*13;x.fillStyle=`rgb(${28+r()*20|0},${52+r()*24|0},${30+r()*14|0})`;x.beginPath();x.arc(px,py,rr,0,7);x.fill()}};
  forest(260,230,330,260,1500);forest(1210,180,260,190,900);forest(200,860,260,170,700);
  x.strokeStyle='#e8e1cf';x.lineWidth=22;x.lineCap='round';x.beginPath();x.moveTo(1400,640);x.bezierCurveTo(1100,600,900,560,760,520);x.stroke();
  x.lineWidth=12;x.strokeStyle='#ddd5c0';[[560,420,980,420],[560,520,980,560],[620,360,620,720],[800,360,800,740],[960,380,960,720],[560,640,980,660]].forEach(([a,b,c2,d])=>{x.beginPath();x.moveTo(a,b);x.lineTo(c2,d);x.stroke()});
  for(let gx=560;gx<1000;gx+=46)for(let gy=360;gy<740;gy+=46){if(r()<.18)continue;const w=22+r()*10,h=18+r()*10;x.save();x.translate(gx+r()*10,gy+r()*10);x.rotate((r()-.5)*.3);x.fillStyle=r()<.55?'#b5533a':'#d8d2c8';x.fillRect(-w/2,-h/2,w,h);x.fillStyle='rgba(0,0,0,.18)';x.fillRect(-w/2,0,w,h/2);x.restore();if(r()<.25){x.fillStyle='#3d5f35';x.beginPath();x.arc(gx+20,gy+24,7,0,7);x.fill()}}
  forest(470,560,70,120,160);return c}
async function loadDemo(){const c=demoImage();S.demo=true;setImage(c);S.town='יישוב הדגמה';S.src='';S.sp=[[S.W*.08,S.H*.93],[S.W*.22,S.H*.93]];S.dist=100;setScale();
  const r=await fetch('js/demo.json').then(r=>r.json());S.edge=r.edge.map(([a,b])=>[a*S.W,b*S.H]);S.ai=r;S.closed=true;S.ff=null;compute();S.date=new Date().toLocaleDateString('he-IL')}

/* ---------- scale ---------- */
function setScale(){if(S.sp.length<2)return;const[a,b]=S.sp;S.mpp=(S.dist||20)/Math.hypot(a[0]-b[0],a[1]-b[1])}
async function autoScale(){if(S._ax)return S._axOk;S._ax=1;try{const img=await blobOf(S.img,1600);
  const r=await sample(`This is an aerial or satellite image of a community. Look for a map scale bar (a short line or bar labelled with a distance such as "50 m", "100 m", "200 ft") or a measurement line drawn on the image with a distance label. If you find one, return the two end points of that bar or line in normalized image coordinates (x and y from 0 to 1, origin at the top-left corner) and its length converted to meters (1 ft = 0.3048 m). Return JSON only: {"found":true,"meters":50,"p1":[0.1,0.9],"p2":[0.2,0.9],"label":"text you read"} or {"found":false}. If there is no clear scale bar or labelled line, do NOT return found:false. Instead pick two clearly identifiable points that are far apart (at least a third of the image width), e.g. two road junctions or the corners of two distinct buildings, and estimate the real distance between them from typical sizes (a single house is about 10–14 m wide, a car about 4.5 m, a road lane about 3.2 m, a standard parking bay 2.5×5 m). Return {"found":true,"estimate":true,"meters":300,"p1":[x,y],"p2":[x,y]}. Round meters to a sensible number.`,{images:[img],modelTier:'default'});
  const j=JSON.parse(String(r.text).match(/\{[\s\S]*\}/)[0]);const ok=a=>Array.isArray(a)&&a.length===2&&a.every(v=>v>=0&&v<=1);
  if(j.found&&+j.meters>0&&ok(j.p1)&&ok(j.p2)&&Math.hypot((j.p1[0]-j.p2[0])*S.W,(j.p1[1]-j.p2[1])*S.H)>12){S.sp=[[j.p1[0]*S.W,j.p1[1]*S.H],[j.p2[0]*S.W,j.p2[1]*S.H]];S.dist=Math.round(+j.meters*10)/10;S._axOk=S.dist;S._axEst=!!j.estimate;setScale();return S.dist}
  S._axNo=1;return 0}catch(e){S._axErr=1;return 0}}

/* ---------- geometry (same as app/) ---------- */
function poly(c){c.beginPath();S.edge.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.closePath()}
function ring(dIn,dOut){const c=mk(),x=c.getContext('2d');x.lineJoin=x.lineCap='round';x.fillStyle=x.strokeStyle='#000';poly(x);x.lineWidth=2*dOut/S.mpp;x.stroke();x.fill();x.globalCompositeOperation='destination-out';poly(x);if(dIn>0){x.lineWidth=2*dIn/S.mpp;x.stroke()}x.fill();return c}
function ringG(E,mpp,W,H,dIn,dOut){const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d'),pl=()=>{x.beginPath();E.forEach((p,i)=>i?x.lineTo(...p):x.moveTo(...p));x.closePath()};x.lineJoin=x.lineCap='round';x.fillStyle=x.strokeStyle='#000';pl();x.lineWidth=2*dOut/mpp;x.stroke();x.fill();x.globalCompositeOperation='destination-out';pl();if(dIn>0){x.lineWidth=2*dIn/mpp;x.stroke()}x.fill();return c}
function measureG(m,cls,mpp){const a=m.getContext('2d').getImageData(0,0,m.width,m.height).data;let n=0,v=0,g=0;for(let i=3,p=0;i<a.length;i+=4,p++)if(a[i]>128){n++;if(cls[p]===1)v++;else if(cls[p]===2)g++}const q=mpp*mpp;return{a:n*q,v:v*q,g:g*q}}
function cutRects(m){const c=document.createElement('canvas');c.width=m.width;c.height=m.height;const x=c.getContext('2d');x.drawImage(m,0,0);S.det.forEach(d=>{if(d.rect)x.clearRect(d.rect[0],d.rect[1],d.rect[2]-d.rect[0],d.rect[3]-d.rect[1])});return c}
const FMAX=76;
function insideG(E,pt){let c=false;for(let i=0,j=E.length-1;i<E.length;j=i++){const[xi,yi]=E[i],[xj,yj]=E[j];if((yi>pt[1])!==(yj>pt[1])&&pt[0]<(xj-xi)*(pt[1]-yi)/(yj-yi)+xi)c=!c}return c}
function segN(E,i){const a=E[i],b=E[(i+1)%E.length],L=Math.hypot(b[0]-a[0],b[1]-a[1])||1;let nx=(b[1]-a[1])/L,ny=-(b[0]-a[0])/L;const m=[(a[0]+b[0])/2,(a[1]+b[1])/2],e=Math.max(1,L*.01);if(insideG(E,[m[0]+nx*e,m[1]+ny*e])){nx=-nx;ny=-ny}return[nx,ny,L]}
function autoForest(){const E=S.edge;return E.map((a,i)=>{const b=E[(i+1)%E.length],[nx,ny]=segN(E,i);let n=0,h=0;for(let t=.05;t<1;t+=.1)for(let d=8;d<=FMAX;d+=6){const x=Math.round(a[0]+(b[0]-a[0])*t+nx*d/S.mpp),y=Math.round(a[1]+(b[1]-a[1])*t+ny*d/S.mpp);if(x<0||y<0||x>=S.W||y>=S.H)continue;n++;if(S.cls[y*S.W+x]===1)h++}return n>=10&&h/n>=.12})}
function zoneMask(E,mpp,W,H){const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d'),R=80/mpp,f=S.ff||[];x.fillStyle='#000';
  E.forEach((a,i)=>{if(!f[i])return;const b=E[(i+1)%E.length],[nx,ny]=segN(E,i);x.beginPath();x.moveTo(a[0]-nx*R*.2,a[1]-ny*R*.2);x.lineTo(b[0]-nx*R*.2,b[1]-ny*R*.2);x.lineTo(b[0]+nx*R,b[1]+ny*R);x.lineTo(a[0]+nx*R,a[1]+ny*R);x.closePath();x.fill();if(f[(i+1)%E.length]){x.beginPath();x.arc(b[0],b[1],R,0,7);x.fill()}});return c}
function clip(m,z){const x=m.getContext('2d');x.globalCompositeOperation='destination-in';x.drawImage(z,0,0);x.globalCompositeOperation='source-over';return m}
function zoneStats(ovMask,dIn,dOut,cutRoad){const o=measureG(cutRects(ovMask),S.cls,S.mpp);let a=o.a,v=o.v,g=o.g;
  S.det.forEach(d=>{if(!d.rect)return;const[x0,y0,x1,y1]=d.rect,sx=d.W/(x1-x0),sy=d.H/(y1-y0),mpp=S.mpp/((sx+sy)/2),E=S.edge.map(([x,y])=>[(x-x0)*sx,(y-y0)*sy]);let m=clip(ringG(E,mpp,d.W,d.H,dIn,dOut),zoneMask(E,mpp,d.W,d.H));if(cutRoad){const r=ringG(E,mpp,d.W,d.H,20,26);const mx=m.getContext('2d');mx.globalCompositeOperation='destination-out';mx.drawImage(r,0,0)}const z=measureG(m,d.cls,mpp);a+=z.a;v+=z.v;g+=z.g});
  return{dun:a/1000,can:a?v/a:0,grass:a?g/a:0}}
function minus(a,b){const x=a.getContext('2d');x.globalCompositeOperation='destination-out';x.drawImage(b,0,0);x.globalCompositeOperation='source-over';return a}
function tint(m,col){const c=mk(),x=c.getContext('2d');x.drawImage(m,0,0);x.globalCompositeOperation='source-in';x.fillStyle=col;x.fillRect(0,0,S.W,S.H);return c}
function inside(pt){return insideG(S.edge,pt)}
const onImg=([x,y])=>x>2&&y>2&&x<S.W-2&&y<S.H-2;
function compute(){if(!S.ff||S.ff.length!==S.edge.length)S.ff=autoForest();const Z=zoneMask(S.edge,S.mpp,S.W,S.H);const inner=clip(minus(ring(0,26),ring(20,26)),Z),road=clip(ring(20,26),Z),outer=clip(ring(26,76),Z);let tot=0;
  S.bands={inner:tint(inner,'rgba(255,107,44,.45)'),road:tint(road,'rgba(120,70,30,.88)'),outer:tint(outer,'rgba(255,190,80,.30)')};
  S.hyd=[];let per=0,carry=0;const P=S.edge,step=80/S.mpp,off=23/S.mpp;
  for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length],L=Math.hypot(b[0]-a[0],b[1]-a[1]);if(!L)continue;const m=[(a[0]+b[0])/2,(a[1]+b[1])/2];if(!onImg(a)&&!onImg(b)&&!onImg(m))continue;tot+=L;if(!S.ff[i]){carry=0;continue}per+=L;
    let nx=(b[1]-a[1])/L,ny=-(b[0]-a[0])/L;if(inside([m[0]+nx*3,m[1]+ny*3])){nx=-nx;ny=-ny}
    let t=carry;for(;t<L;t+=step){const f=t/L,h=[a[0]+(b[0]-a[0])*f+nx*off,a[1]+(b[1]-a[1])*f+ny*off];if(onImg(h))S.hyd.push(h)}carry=t-L}
  const D=+S.field.d||6,crown=Math.PI*D*D/4;
  S.st={totM:tot*S.mpp,nF:S.ff.filter(Boolean).length,perM:per*S.mpp,mi:zoneStats(inner,0,26,true),mo:zoneStats(outer,26,76),D,crown,maxIn:Math.min(1,5*crown/1000),maxOut:crown/((D+5)**2)}}
function toggleSide(p,k){const E=S.edge;let bi=-1,bd=26*k;E.forEach((a,i)=>{const b=E[(i+1)%E.length],dx=b[0]-a[0],dy=b[1]-a[1],L2=dx*dx+dy*dy||1,t=Math.max(0,Math.min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dy)/L2)),d=Math.hypot(a[0]+dx*t-p[0],a[1]+dy*t-p[1]);if(d<bd){bd=d;bi=i}});if(bi>=0){S.ff[bi]=!S.ff[bi];compute();return true}return false}

/* ---------- drawing ---------- */
const logoI=new Image();logoI.src='img/logo_light.webp';
function render(cv,forAI,opt={}){if(!S.img||!cv)return;if(cv.width!==S.W)cv.width=S.W;if(cv.height!==S.H)cv.height=S.H;const ctx=cv.getContext('2d');const dk=S.W/(cv.clientWidth||S.W);ctx.clearRect(0,0,S.W,S.H);ctx.drawImage(S.img,0,0);const u=Math.max(2,S.W/450);const stage=opt.stage||'';
  if(S.L.v&&S.vegC&&!forAI)ctx.drawImage(S.vegC,0,0);
  if(S.bands&&S.L.b&&!forAI){ctx.globalAlpha=S.reveal;[S.bands.outer,S.bands.inner,S.bands.road].forEach(c=>ctx.drawImage(c,0,0));ctx.globalAlpha=1;
    S.hyd.forEach(([x,y])=>{ctx.beginPath();ctx.arc(x,y,u*4.5*S.reveal,0,7);ctx.fillStyle='#2f7bf5';ctx.fill();ctx.lineWidth=u;ctx.strokeStyle='#fff';ctx.stroke()})}
  {const Z=S.v3;if(Z&&Z.img===S.img&&Z.grey)ctx.drawImage(Z.grey,0,0)}
  if(S.edge.length&&!forAI){ctx.setLineDash([dk*5,dk*4]);ctx.lineWidth=dk*1.8;ctx.strokeStyle='#fff';ctx.beginPath();S.edge.forEach((p,i)=>i?ctx.lineTo(...p):ctx.moveTo(...p));if(S.closed)ctx.closePath();ctx.stroke();ctx.setLineDash([]);
    if(S.closed&&S.ff){ctx.lineWidth=dk*5;ctx.strokeStyle='#ff5a1f';ctx.lineCap='round';S.edge.forEach((a,i)=>{if(!S.ff[i])return;const b=S.edge[(i+1)%S.edge.length];ctx.beginPath();ctx.moveTo(...a);ctx.lineTo(...b);ctx.stroke()});ctx.lineCap='butt'}
    if(stage==='edit')S.edge.forEach((p,i)=>{ctx.beginPath();ctx.arc(p[0],p[1],dk*(i?7:11),0,7);ctx.fillStyle=i?'#fff':'#FF6B2C';ctx.fill();ctx.lineWidth=dk*1.5;ctx.strokeStyle='#000';ctx.stroke()})}
  if(stage==='scale'&&!forAI){ctx.strokeStyle='#ffd23f';ctx.lineWidth=dk*3;if(S.sp.length===2){ctx.beginPath();ctx.moveTo(...S.sp[0]);ctx.lineTo(...S.sp[1]);ctx.stroke();if(S.dist){const m=[(S.sp[0][0]+S.sp[1][0])/2,(S.sp[0][1]+S.sp[1][1])/2];ctx.font=`700 ${Math.round(dk*14)}px Plex,sans-serif`;ctx.textAlign='center';ctx.fillStyle='#000';ctx.fillText(S.dist+' מ׳',m[0]+dk,m[1]-dk*14+dk);ctx.fillStyle='#ffd23f';ctx.fillText(S.dist+' מ׳',m[0],m[1]-dk*14)}}
    S.sp.forEach((p,i)=>{ctx.beginPath();ctx.arc(p[0],p[1],dk*13,0,7);ctx.fillStyle='rgba(255,210,63,.35)';ctx.fill();ctx.lineWidth=dk*2;ctx.strokeStyle='#ffd23f';ctx.stroke();ctx.beginPath();ctx.arc(p[0],p[1],dk*3,0,7);ctx.fillStyle='#000';ctx.fill();
      const y=p[1]-dk*26;ctx.beginPath();ctx.arc(p[0],y,dk*10,0,7);ctx.fillStyle='#ffd23f';ctx.fill();ctx.fillStyle='#000';ctx.font=`700 ${Math.round(dk*12)}px Plex,sans-serif`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(i?'ב':'א',p[0],y+dk*.5);ctx.textBaseline='alphabetic'})}
  if(S.loupe&&!forAI){const L=Math.min(S.W,S.H)*.34,R=L/2,z=3,lx=S.loupe[0]<S.W/2?S.W-R-u*4:R+u*4,ly=S.loupe[1]<S.H/2?S.H-R-u*4:R+u*4;ctx.save();ctx.beginPath();ctx.arc(lx,ly,R,0,7);ctx.clip();ctx.drawImage(S.img,S.loupe[0]-R/z,S.loupe[1]-R/z,2*R/z,2*R/z,lx-R,ly-R,2*R,2*R);ctx.strokeStyle='#ff3b30';ctx.lineWidth=u;ctx.beginPath();ctx.moveTo(lx-R,ly);ctx.lineTo(lx+R,ly);ctx.moveTo(lx,ly-R);ctx.lineTo(lx,ly+R);ctx.stroke();ctx.restore();ctx.beginPath();ctx.arc(lx,ly,R,0,7);ctx.lineWidth=u*1.5;ctx.strokeStyle='#fff';ctx.stroke()}
  if(forAI){ctx.strokeStyle='rgba(255,255,255,.55)';ctx.lineWidth=Math.max(1,S.W/900);ctx.fillStyle='#fff';ctx.font=`700 ${Math.round(S.W/45)}px sans-serif`;for(let i=1;i<10;i++){const x=S.W*i/10,y=S.H*i/10;ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,S.H);ctx.moveTo(0,y);ctx.lineTo(S.W,y);ctx.stroke();ctx.fillText((i/10).toFixed(1),x+3,S.W/40);ctx.fillText((i/10).toFixed(1),3,y-3)}}
  {const fz=Math.round(Math.max(dk*13,forAI?S.W/45:0));S.det.forEach((d,i)=>{if(!d.rect)return;const[x0,y0,x1,y1]=d.rect;ctx.setLineDash([dk*6,dk*4]);ctx.lineWidth=Math.max(dk*2.5,forAI?S.W/400:0);ctx.strokeStyle='#0bc5d6';ctx.strokeRect(x0,y0,x1-x0,y1-y0);ctx.setLineDash([]);ctx.font=`700 ${fz}px Plex,sans-serif`;ctx.textAlign='left';ctx.textBaseline='top';const t='זום '+(i+1),tw=ctx.measureText(t).width;ctx.fillStyle='#0bc5d6';ctx.fillRect(x0,y0,tw+fz*.6,fz*1.3);ctx.fillStyle='#002b30';ctx.fillText(t,x0+fz*.3,y0+fz*.15);ctx.textBaseline='alphabetic'})}
  if(S.ai&&S.L.p&&!forAI&&opt.acts!==false){ctx.font=`700 ${Math.round(u*8)}px Plex,sans-serif`;ctx.textAlign='center';ctx.textBaseline='middle';
    (S.ai.actions||[]).forEach((a,i)=>{const x=a.x*S.W,y=a.y*S.H,c=a.priority==='חובה'?'#FF6B2C':a.priority==='חשוב'?'#FFB347':'#3FCB82';ctx.beginPath();ctx.arc(x,y,u*8.5,0,7);ctx.fillStyle='#120c09';ctx.fill();ctx.lineWidth=u*2;ctx.strokeStyle=c;ctx.stroke();ctx.fillStyle='#fff';ctx.fillText(i+1,x,y+u*.5)});ctx.textBaseline='alphabetic'}
  if(!forAI&&stage!=='scale'&&logoI.complete&&logoI.naturalWidth){const bw=Math.max(90,S.W*.17),bh=bw*logoI.naturalHeight/logoI.naturalWidth+bw*.12,x0=S.W-bw-u*4,y0=S.H-bh-u*4;ctx.globalAlpha=.93;ctx.fillStyle='#fff';ctx.beginPath();ctx.roundRect?ctx.roundRect(x0,y0,bw,bh,u*3):ctx.rect(x0,y0,bw,bh);ctx.fill();ctx.globalAlpha=1;const iw=bw*.88,ih=iw*logoI.naturalHeight/logoI.naturalWidth;ctx.drawImage(logoI,x0+(bw-iw)/2,y0+(bh-ih)/2,iw,ih)}
  const cr=credit();if(cr&&!forAI){ctx.save();const fs=Math.max(11,Math.round(11*dk));ctx.font=`600 ${fs}px Plex,sans-serif`;ctx.direction='ltr';ctx.textAlign='left';const w=ctx.measureText(cr).width,h=fs*1.5;const x0=(S.W-w)/2-6;ctx.fillStyle='rgba(0,0,0,.55)';ctx.fillRect(x0,S.H-h-4,w+12,h);ctx.fillStyle='#fff';ctx.fillText(cr,x0+6,S.H-h*.3-4);ctx.restore()}}
const credit=()=>S.src==='ge'?'Imagery © Google':S.demo?'יישוב הדגמה · נתונים להמחשה':'';

/* ---------- analysis prompt (same rules and schema as app/) ---------- */
const RULES=`עקרונות מנחים (כבאות והצלה, מחוז מרכז, אגף הגנה מאש): רצועה פנימית 26 מ' מקו הבתים – עד 5 עצים לדונם, או מספר עצים שבו המרווח בין הצמרות לא קטן מ־10 מ' (עצים בגובה עד 15 מ') ומ־15 מ' (עצים בגובה 15 מ' ומעלה), הרמת נוף עד כ־2/3 מגובה העץ, אין אורנים עד 10 מ' מחזית מבנה, שיחים עד חצי מהשטח בגובה עד 2 מ', ללא שיחים מתחת לצמרות העצים עם מעברים נקיים של 6 מ', פינוי גזם; דרכים מהיישוב לדרך ההיקפית. דרך עפר היקפית 6 מ' נקייה בתוך הרצועה הפנימית. רצועה חיצונית 50 מ' – 5 מ' לפחות בין צמרות, הרמת נוף עד כ־2/3 מגובה העץ, דילול גזעים חזק בחורש, בלי רצף צמרות. מבנה סמוך יער: 3 מ' נקיים צמוד לקירות הבית ועוד 7 מ' לפי כללי הרצועה הפנימית. דרכי גישה: 3 מ' נקיים מכל צד ועוד 7 מ' עם 10 מ' בין עצים ו־6 מ' בין שיחים; עצים בסכנת קריסה על ציר הגישה לדלל. מים: במעטפת ההגנה ברזים כל 80 מ' לכל היותר, צינור ראשי 6". מים לכיבוי חשובים, אבל זו שאלה של סדר עדיפויות: רשת מים היקפית יקרה מאוד, ולכן היא באה אחרי קווי החיץ, הדילול, הכריתה והרמת הנוף, ולפי התקציב שנשאר מציבים ברז כיבוי או רחבת כיבוי היכן שהכי דחוף. רחבת כיבוי: לעולם אל תכניס אותה לרשימת הפעולות (actions), לא לשאלות ולא לסיכום. רק בתוך אבן הדרך האחרונה של המים (milestones), אחרי רשת המים, הוסף פריט חלופי אחד: 'אם אין תקציב לרשת מים – רחבת כיבוי בכניסה ליישוב או בכניסה ליער: 2–3 ברזי כיבוי 3" עם שתי יציאות בכל ברז, 4–5 מ' בין ברז לברז, רחבה של כ־15–20 מ' שבה כמה רכבי כיבוי עומדים וממלאים במקביל.' לעולם לא 15 מ' בין ברזים.
הגדרת סמוך יער: העקרונות חלים רק על קטעי קו בתים שיש יער, חורש או צמחייה טבעית צפופה עד 76 מ' מהם; קטע שהיער רחוק ממנו יותר מ־76 מ' אינו סמוך יער – אין לתת לו רצועות, דרך או ברזים. תזמון עונתי (חובה לכל פעולה, שדה when): ניקוש ופינוי עשבייה – רק אחרי הגשם האחרון, כשהעשב כבר מצהיב (בדרך כלל אפריל–מאי), לא בחורף כי העשב יצמח שוב; פעולה שצריכה להסתיים לפני עונת השריפות – לציין עד מתי. לכל פעולה אחרת הצע חודשים מתאימים לפי העונה בישראל ונמק בקצרה. מדיניות היועץ (Modern Forest): קודם מפה את השטח הסמוך לבתים לשלוש רמות סיכון לפי כמות הביומסה (עומס דלק, רצף צמרות, קרבה לבתים). אבני דרך לפי סיכון ולפי עלות – מתחילים במה שעולה פחות: שלב 1 "חובה מיידית" גם בתקציב אפס: קווי חיץ באזור המסוכן ביותר (הכי הרבה ביומסה) – קו הבתים (3 מ' נקיים + 7 מ' צמוד לבתים החיצוניים), פינוי עשבייה וגזם; שלב 2: קווי חיץ באזור בסיכון בינוני; שלב 3: קווי חיץ באזור בסיכון נמוך, דרכי גישה; השלב האחרון: מים לכיבוי (ברזים, רשת, לחץ, ספיקה, גיבוי חשמל) – רשת מים עולה הרבה כסף, ולכן היא אבן הדרך האחרונה. גם ברשימת הפעולות: קודם פעולות קווי החיץ, מהאזור המסוכן ביותר לפחות מסוכן, ורק אחריהן פעולות המים. למים urgency "דחוף" – הם דחופים מאוד – אבל לעולם אל תשים אותם ראשונים. כשהנחיה קשה לביצוע (תקציב, שטח, בעלות, עצים לשימור) – הצע פתרון חלופי שעונה על מטרתה, למשל ביצוע רשת המים בשלבים, החל מהקטע החשוף ביותר, או רחבת כיבוי כחלופה בתוך אבן הדרך האחרונה.
[mfxQ2] מינוח מחייב: כתוב "ספוטים (גיצים)". קו חיץ ורצועת חיץ לא עוצרים את האש – הם מאטים אותה כדי שאפשר יהיה להשתלט עליה; כתוב כך ולעולם אל תבטיח שהאש תיעצר. הרמת נוף – עד 2/3 מגובה העץ, לא יותר.
סדר עדיפויות (גובר על כל מה שנכתב למעלה על מים ושלבים): חלק את השטח הסמוך לבתים לשלוש רמות סיכון לפי כמות הביומסה (עומס דלק, רצף צמרות, קרבה לבתים). קודם קווי חיץ – מהאזור המסוכן ביותר, ובאותה רמת סיכון מה שזול יותר קודם; מים לכיבוי (ברזים, קווים, לחץ) תמיד אחרונים – גם ברשימת הפעולות וגם באבני הדרך. עיקרון המים: מים חשובים, אבל זו שאלה של סדר עדיפויות. רשת מים היקפית יקרה מאוד, ולכן היא באה אחרי קווי החיץ, הדילול, הכריתה והרמת הנוף. לפי התקציב שנשאר קובעים איפה הכי דחוף להציב ברז כיבוי או רחבת כיבוי, כדי לשמור על רצף תפקודי. הכבאיות מגיעות עם מים משלהן: כשבוצעו כל ההכנות חוץ מרשת המים, האש מתפשטת לאט, צריך למלא מים פחות פעמים, ואין צורך במילוי מהיר. לעולם אל תכתוב שמים הם הדבר החשוב ביותר או שהם קודמים לקווי החיץ.
כל פעולה (text) היא הוראת עבודה במשפט או שניים קצרים: מה בדיוק (רוחב רצועה במטרים, אורך משוער, מספר עצים משוער), איפה (צד היישוב, רחוב או סימן שנראה בתצלום) ולמה. דוגמה לרמת הפירוט בלבד, לא להעתיק: "רצועה נקייה ברוחב 10 מ׳ לאורך 6 הבתים בקצה הצפון־מערבי, כ־180 מ׳: פינוי עשבייה יבשה וגזם, הרמת נוף לאורנים עד 2/3 מגובהם, והוצאת כ־15 אורנים עד 10 מ׳ מהקירות – האורנים הצפופים נוגעים בבתים במעלה המדרון." בלי ניסוחים כלליים כמו "לשפר את המוכנות". נקודת x,y של פעולה יושבת על הצמחייה שבה עובדים, לא על גג.
עלויות: טווח ריאלי בש״ח לכל פעולה; סכום אבני הדרך מתאים בערך ל־totalCost.
ציון הסיכון, riskWhy, summary ו־dangerSide מתאימים זה לזה ולמה שרואים בתצלום. מה שלא רואים – כתוב "לא נראה בתצלום" או שאל ב־questions; אל תמציא מספרים, חוקים, גופים או תוכניות מימון.
סגנון: עברית מקצועית ופשוטה של יועץ שטח, משפטים קצרים, בלי סימני קריאה, בלי אימוג׳י, בלי פתיחות וסיכומים כלליים, ובלי לכתוב שאתה בינה מלאכותית או מודל.
לפני שאתה עונה, בדוק בשקט: המצולע עוטף את הבתים ולא את היער; כל פעולה בתוך התמונה ובמקום הנכון; פעולות קווי החיץ לפני פעולות המים; אין סתירה בין המספרים; ה־JSON תקין.`;
const srcPrompt=()=>'\n[mfxSRC] SOURCES – for every action set "src" to the id of the ONE quote below that most directly supports that action, or null if none fits. Choose only from this list; never write a quote, a section number or a law name yourself.\n'+SRC.cites.map(c=>c.id+' | '+c.types.join(',')+' | '+c.topic).join('\n');
const fixQ=x=>x.replace(/([א-ת])"([א-ת])/g,'$1״$2').replace(/(\d)"(?=\s*[א-ת(–-])/g,'$1״').replace(/(\d)"(?=\s+(?:עם|או|ו|ראש|ברזים|צינור)\b)/g,'$1״');
const parse=t=>{let x=fixQ(String(t||'').replace(/```(?:json)?/g,''));const a=x.indexOf('{');if(a<0)throw{code:'no_json',message:'לא התקבלה תשובה במבנה הנכון'};x=x.slice(a);
  try{return JSON.parse(x.slice(0,x.lastIndexOf('}')+1))}catch(_){}
  {let y=x.slice(0,x.lastIndexOf('}')+1);for(let n=0;n<40;n++){try{return JSON.parse(y)}catch(err){const m=/position (\d+)/.exec(err.message);if(!m)break;const pos=+m[1];const q=y.lastIndexOf('"',pos-1);if(q<0)break;y=y.slice(0,q)+'״'+y.slice(q+1)}}}
  let st=[],inS=false,esc2=false,out='';for(const ch of x){out+=ch;if(inS){if(esc2)esc2=false;else if(ch==='\\')esc2=true;else if(ch==='"')inS=false;continue}if(ch==='"')inS=true;else if(ch==='{'||ch==='[')st.push(ch);else if(ch==='}'||ch===']')st.pop()}
  if(inS)out+='"';out=out.replace(/,\s*$/,'').replace(/,\s*"[^"]*"\s*:?\s*$/,'');while(st.length)out+=st.pop()==='{'?'}':']';return JSON.parse(out)};
const errMsg=e=>e&&e.code==='rate_limited'?'יותר מדי בקשות – חכו דקה ונסו שוב':'הניתוח לא הצליח'+(e&&(e.code||e.message)?` (${e.code||''} ${String(e.message||'').slice(0,100)})`:'')+'. נסו שוב.';

/* settlement file (תיק היישוב) */
const QS=C.readinessQuestions.map(q=>[q.id,q.q,q.opts]);
function site(){const o=LS.json('mf2_site',null);if(o)return o;const s={q:{},fm:[],fmOther:'',sDist:C.districts[0],sRisk:C.risks[0],sRiskSrc:'',wSrc:'לא ידוע',wNet:'לא ידוע',wDia:'',wBar:'',wFlow:'',wVol:'',wHyd:'',wHydT:'',wMap:'לא ידוע',wGen:'לא ידוע',wNote:'',holders:[],contacts:C.contactsDefault.map(r=>({role:r,name:'',tel:''}))};return s}
function saveSite(s){LS.put('mf2_site',s)}
function siteText(){const T=site(),v=k=>T[k]||'';return `מוכנות היישוב: ${QS.map(([k,t])=>t+' '+(T.q[k]||'לא נענה')).join('; ')}. מכפילי כוח קיימים: ${[...T.fm,...(T.fmOther?[T.fmOther]:[])].join(', ')||'לא סומנו'}. מחזיקי שטח ידועים: ${(T.holders||[]).map(h=>h.body+(h.area?' – '+h.area:'')).join('; ')||'לא הוזנו'}. מחוז כב״ה: ${v('sDist')}. סיווג סיכון רשמי של כב״ה: ${v('sRisk')}${v('sRiskSrc')?' ('+v('sRiskSrc')+')':''}. רשת מים: מקור ${v('wSrc')}, מבנה ${v('wNet')}, צינור ראשי ${v('wDia')||'?'}", לחץ ${v('wBar')||'?'} בר, ספיקה ${v('wFlow')||'?'} מ״ק/שעה, מאגר ${v('wVol')||'?'} מ״ק, ברזים קיימים ${v('wHyd')||'?'} (${v('wHydT')||'?'}), מיפוי ברזים ${v('wMap')}, גיבוי חשמל ${v('wGen')}. ${v('wNote')}`}
function riskFactors(){const T=site(),q=T.q,up=[],down=[];if(q.entr==='1')up.push('דרך כניסה אחת בלבד');if(q.escape==='לא')up.push('אין דרך מילוט חלופית');if(q.plan==='לא')up.push('אין תוכנית הגנה מאש');if(q.drill==='לא')up.push('לא תורגל פינוי');if(q.team==='לא')up.push('אין צוות כיבוי יישובי');if(q.alert==='לא')up.push('אין מערכת התרעה');
  if(q.plan==='כן')down.push('קיימת תוכנית הגנה');if(q.drill==='כן')down.push('תורגל פינוי');if(q.entr==='2'||q.entr==='3+')down.push('יותר מדרך כניסה אחת');[...T.fm,...(T.fmOther?[T.fmOther]:[])].forEach(f=>down.push('מכפיל כוח: '+f));return{up,down}}
function waterIssues(){const T=site(),v=k=>T[k]||'',out=[],dia=+v('wDia'),hyd=+v('wHyd'),flow=+v('wFlow');
  if(dia&&dia<6)out.push(['bad',`צינור ראשי ${dia}" – ההנחיה היא 6" לפחות במעטפת ההגנה`]);else if(dia>=6)out.push(['ok',`צינור ראשי ${dia}" – עומד בהנחיה`]);
  if(v('wNet')==='קצה עיוור')out.push(['bad','רשת בקצה עיוור – מומלץ לסגור לטבעת כדי לשמור לחץ בכמה ברזים במקביל']);
  const need=S.hyd&&S.hyd.length?S.hyd.length:0;if(need&&v('wHyd')!=='')out.push([hyd>=need?'ok':'bad',`ברזים במעטפת: ${hyd} קיימים מול כ־${need} נדרשים (ברז כל 80 מ׳)`]);
  if(flow&&flow<60)out.push(['bad',`ספיקה ${flow} מ״ק/שעה – לכיבוי נדרשת ספיקה של 60 מ״ק/שעה לפחות`]);
  if(v('wMap')==='לא'||v('wMap')==='חלקית')out.push(['bad','ברזים לא ממופים במלואם – למפות, לחשוף ולסמן']);
  if(v('wGen')==='לא')out.push(['bad','אין גיבוי חשמל למשאבות – בשריפה צפויות הפסקות חשמל']);return out}

async function analyze(step){const lim=await sample.limits();const forAI=document.createElement('canvas');render(forAI,true);const img=await blobOf(forAI);const f=S.field;
  const zb=[];for(let k=0;k<S.det.length&&zb.length<7;k++){const d=S.det[k],c=document.createElement('canvas');c.width=d.W;c.height=d.H;const x=c.getContext('2d');x.drawImage(d.c,0,0);const fz=Math.round(d.W/18);x.font=`900 ${fz}px sans-serif`;x.fillStyle='#0bc5d6';x.fillRect(0,0,fz*4,fz*1.4);x.fillStyle='#002b30';x.fillText('זום '+(k+1),fz*.3,fz*1.05);zb.push(await blobOf(c,1024))}
  const mb=[];for(const m of S.maps.slice(0,3)){const c=document.createElement('canvas');c.width=m.c.width;c.height=m.c.height;const x=c.getContext('2d');x.drawImage(m.c,0,0);const fz=Math.round(c.width/22);x.font=`900 ${fz}px sans-serif`;const t='מפת '+m.kind;x.fillStyle='#ffd23f';x.fillRect(0,0,x.measureText(t).width+fz*.6,fz*1.4);x.fillStyle='#000';x.fillText(t,fz*.3,fz*1.05);mb.push(await blobOf(c,1024))}
  const cap=Math.max(1,lim.images||6);const imgs=[img,...zb.slice(0,3),...mb.slice(0,1),...S.photos.slice(0,1)].slice(0,cap);const zSent=Math.min(3,zb.length);const mSent=Math.min(1,mb.length);
  const zDesc=S.det.slice(0,zSent).map((d,k)=>d.rect?`זום ${k+1}: מכסה במבט העילי את המלבן x ${(d.rect[0]/S.W).toFixed(2)}–${(d.rect[2]/S.W).toFixed(2)}, y ${(d.rect[1]/S.H).toFixed(2)}–${(d.rect[3]/S.H).toFixed(2)}.`:`זום ${k+1}: מיקומו במבט העילי לא ידוע – מצא אותו.`).join(' ');
  const keep=S.keepTrees?' התושבים מבקשים לשמור על עצים בתוך רצועת החיץ – התחשב בזה והצע חלופות.':'';
  const prompt=`אתה יועץ בכיר להגנה מאש ליישובים סמוכי יער בישראל, שעובד עבור Modern Forest. יישוב: ${S.town||'לא צוין'}.
התמונה הראשונה: תצלום אוויר עם רשת קואורדינטות (0.0–1.0, ראשית בפינה השמאלית העליונה). ${zSent?`אחריה ${zSent} תצלומי זום מלמעלה של חלקים מהיישוב, ברזולוציה גבוהה יותר, מסומנים 'זום N' בפינתם. ${zDesc} השתמש בהם לזיהוי עצים בודדים, צפיפות, מינים וגובה; כל הקואורדינטות שאתה מחזיר הן תמיד של המבט העילי.`:''} ${mSent?`אחריהן ${mSent} צילומי מפות (מסומנים 'מפת סטטוטוריקה' או 'מפת צומח'), של אותו אזור בקנה מידה ובמסגור שונים – התאם אותם לפי רחובות וצורת היישוב. מהן קבע מי אחראי על כל שטח (קק״ל / רשות מקומית / רמ״י / פרטי) ואילו תצורות צומח יש.`:''} ${S.photos.length?'אחריהן צילומי שטח של עצים מהקרקע – הערך מהן גובה, מין וצמחיית תשתית.':''}
קנה מידה: פיקסל = ${S.mpp.toFixed(3)} מ'; התמונה כ־${Math.round(S.W*S.mpp)}×${Math.round(S.H*S.mpp)} מ'.
${RULES}${srcPrompt()}
תיק היישוב: ${siteText()}
נתוני שטח: גובה עצים ${f.h||'?'}, קוטר צמרת ${f.d||'?'}, עצים עיקריים ${f.s||'?'}, גובה שיחים ${f.b||'?'}. מחירון היועץ: ${f.p||'לא נמסר – השתמש בהערכה גסה של מחירי שוק בישראל וציין שזו הערכה'}. הערות ותשובות: ${(f.n||'אין')+keep}.
משימות: 1) מצולע סגור של קו הבתים הקיצוניים שעוטף את כל האזור הבנוי; בצד היער הקו עובר על חזיתות הבתים החיצוניים; אם היישוב ממשיך מעבר לשולי התמונה, הוצא את המצולע לשוליים (0 או 1). 6–20 נקודות. 2) נתח צמחייה, ביומסה, רצף צמרות ומינים. 3) עד 8 פעולות במיקום מדויק, לפי סדר העדיפויות (קווי חיץ מהאזור המסוכן ביותר, מים בסוף); לכל אחת חשיבות (priority) ודחיפות (urgency: דחוף = לפני עונת השריפות הקרובה / סכנה מיידית לבתים), עדיפות ועלות משוערת בש"ח (טווח). 4) ספור את הכניסות / דרכי הגישה ליישוב שנראות בתצלום (readiness.entrances). כניסה אחת בלבד מעלה את ציון הסיכון – כוחות הכיבוי מתקשים להיכנס והתושבים מתקשים להימלט; ציין זאת ב-riskWhy ובפעולות. אם לא ניתן לראות – שאל על כך ב-questions. 5) קודם ניתוח מלא של כל הנדרש; אחר כך, בהיעדר תקציב, אבני דרך בשלושה–ארבעה שלבים מהחמור ביותר לפחות חמור, לפי המדיניות, עם עלות משוערת לכל שלב. 6) ציון סיכון 1–10 – שקלל גם את מוכנות היישוב: דרך כניסה אחת, היעדר דרך מילוט, היעדר תוכנית הגנה ותרגול מעלים סיכון; מכפילי כוח (ממטרות, תותחי מים, קו מים רחב) מורידים. אם מספר הכניסות או דרך המילוט לא נענו – הערך מהתצלום. 7) שאלות רק על מידע חסר שישנה המלצה. 9) מקומות שבהם הדרישה הרגילה כנראה לא ניתנת לביצוע (constraints), רק מהסוגים: narrowRoad – לא ניתן לסלול דרך היקפית ברוחב 6 מ׳ (מצוק, שיפוע, מבנים, בעלות) וניתן רק 3–4 מ׳ או פחות; noWater – לא ניתן להניח רשת מים היקפית; highDanger – יער צפוף מאוד עם סכנה חמורה. לכל אחד x,y ונימוק קצר. אל תציע פתרון לאלה. 8) הצד החשוף ביותר של היישוב (dangerSide): הכיוון שממנו שריפה צפויה להגיע – לפי שיפוע, רציפות היער והרוח האופיינית בעונת השריפות באזור; אם לא ברור – כתוב זאת ב-why. אל תמציא מה שלא נראה.
החזר JSON בלבד: {"edge":[[x,y]],"risk":1-10,"riskWhy":"משפט","summary":"2-3 משפטים","biomass":"נמוכה|בינונית|גבוהה|גבוהה מאוד","species":"...","treeHeight":"... או null","actions":[{"x":0-1,"y":0-1,"type":"דילול|גיזום|פינוי עשבייה|הרחקת אורן|קו בתים|דרך היקפית|חיץ דרך|מים|אחר","priority":"חובה|חשוב|משלים","urgency":"דחוף|לא דחוף","when":"מתי לבצע – חודשים, למשל אפריל–מאי","text":"מה ולמה","cost":"למשל 8,000–12,000 ₪","alt":"פתרון חלופי אם קשה לבצע כפי שכתוב בהנחיות, או null","owner":"קק״ל|רשות מקומית|רמ״י|פרטי|לא ידוע","src":"id from SOURCES or null"}],"vegetation":[{"type":"למשל אורן ירושלים / חורש אלון / בתה / עשבוני","share":"אחוז משוער מהשטח הסמוך","biomass":"נמוכה|בינונית|גבוהה|גבוהה מאוד","where":"איפה ביישוב"}],"landOwners":[{"area":"איזה שטח","owner":"קק״ל|רשות מקומית|רמ״י|פרטי|לא ידוע","source":"מאיזו מפה"}],"milestones":[{"name":"שלב 1 – חובה מיידית","items":["..."],"cost":"טווח ₪","time":"משך משוער"}],"totalCost":"טווח ₪","field":["לבדוק בסיור"],"questions":["..."],"dangerSide":{"dir":"N|NE|E|SE|S|SW|W|NW","why":"one sentence"},"constraints":[{"kind":"narrowRoad|noWater|highDanger","x":0-1,"y":0-1,"why":"short reason"}],"readiness":{"entrances":"מספר דרכי הכניסה שנראות בתצלום או null","escapeRoute":"כן|לא|לא ידוע","note":"מה ראית"},"riskFactors":{"up":["גורם שמעלה סיכון"],"down":["גורם שמוריד סיכון"]},"water":{"summary":"הערכת רשת המים במשפט–שניים","gaps":["פער מול ההנחיות"],"recommendations":["המלצה"]},"forestSegments":[true,false],"zoomBoxes":[{"n":1,"x0":0-1,"y0":0-1,"x1":0-1,"y1":0-1}]} – zoomBoxes רק לתצלומי זום שמיקומם לא ידוע; owner ו־landOwners רק כשהם נראים בבירור במפת סטטוטוריקה שצורפה, אחרת "לא ידוע"; forestSegments: ערך לכל צלע של מצולע edge (מנקודה i לנקודה i+1, האחרונה לראשונה) – true רק אם יש יער או חורש עד 76 מ' מהצלע. הכל בעברית.`;
  const SHORT='\nחשוב: בתוך טקסט בעברית אל תשתמש במירכאות רגילות (") – כתוב קיצורים וצולים עם גרשיים ״ או גרש ׳, למשל קק״ל, מ״ק, 3״. תשובה תמציתית – עד 6 פעולות, כל פעולה עד 35 מילים, summary ו־riskWhy עד שני משפטים, עד 4 אבני דרך, עד 12 נקודות במצולע. אל תוותר על milestones. JSON תקין בלבד, בלי טקסט לפניו או אחריו.';
  let P=prompt;const HK=window.V3A;if(HK&&HK.prompt)P=HK.prompt(P);if(HK&&HK.project&&await HK.project(P+SHORT,imgs))return 'project';
  let r,j;step&&step(1);
  const whole=t=>/\}\s*(```)?\s*$/.test(String(t||'').trim());
  const ok=(t,o)=>whole(t)&&o&&(o.actions||[]).length&&(o.milestones||[]).length;
  try{r=await sample(P+SHORT,{modelTier:'complex',images:imgs});j=parse(r.text);if(!ok(r.text,j))throw{code:'cut'}}
  catch(e1){if(e1&&(e1.code==='rate_limited'))throw e1;const j0=j;
    try{r=await sample(P+SHORT+'\nהניסיון הקודם נקטע באמצע – קצר עוד יותר: עד 5 פעולות, כל פעולה עד 25 מילים, 3 אבני דרך, עד 10 נקודות במצולע.',{modelTier:'default',images:imgs.slice(0,3)});j=parse(r.text)}catch(e2){if(!j0)throw e2;j=j0}
    if(!whole(r&&r.text)&&j&&Array.isArray(j.actions)&&j.actions.length>1){const L=j.actions[j.actions.length-1];if(!L||!L.cost||!L.text||/[,\d–-]$/.test(String(L.cost)))j.actions.pop()}}
  step&&step(2);return applyResult(j)}
function applyResult(j){if(window.V3A&&V3A.result&&j&&V3A.result(j)==='multi')return 'multi';const E=(j.edge||[]).filter(p=>Array.isArray(p)&&p.length===2&&p.every(v=>v>=-0.05&&v<=1.05)).map(([x,y])=>[x*S.W,y*S.H]);
  const PR={'חובה':0,'חשוב':1,'משלים':2};j.actions=(j.actions||[]).filter(a=>a.x>=0&&a.x<=1&&a.y>=0&&a.y<=1).sort((p,q)=>{const w=a=>isWater(a)?1:0;return (w(p)-w(q))||((PR[p.priority]??3)-(PR[q.priority]??3))});S.ai=j;
  (j.zoomBoxes||[]).forEach(b=>{const d=S.det[(+b.n)-1];if(!d||d.rect)return;const v=[b.x0,b.y0,b.x1,b.y1].map(Number);if(v.some(n=>!(n>=-0.05&&n<=1.05))||v[2]<=v[0]||v[3]<=v[1])return;d.rect=[v[0]*S.W,v[1]*S.H,v[2]*S.W,v[3]*S.H]});
  if(E.length<3){S.edge=[];S.closed=false;return 'edit'}
  S.edge=E;S.ff=Array.isArray(j.forestSegments)&&j.forestSegments.length===E.length?j.forestSegments.map(Boolean):null;S.closed=true;compute();S.date=new Date().toLocaleDateString('he-IL');return 'done'}
const isWater=a=>String(a&&a.type||'').trim()==='מים';

/* ---------- citations (same library and rules as app/) ---------- */
const KEYS=['thinning','pruning','grass','pine','homeline','road','roadbuffer','water','other'];
const docs={};SRC.docs.forEach(d=>docs[d.id]=d);const byId={};SRC.cites.forEach(c=>byId[c.id]=c);
function ckey(a){const t=String(a&&a.type||'').trim();const i=SRC.types.indexOf(t);if(i>=0)return KEYS[i];const s=(t+' '+(a&&a.text||''));if(/מים|ברז/.test(s))return'water';return'other'}
function cite(a){if(!a)return null;const k=ckey(a);let c=a.src&&byId[String(a.src).trim()];if(c&&!(c.types.includes(k)||k==='other'))c=null;
  if(!c){const sc=q=>(q.types[0]===k?0:2)+(docs[q.doc].secondary?1:0)+(/\d/.test(q.quote)?0:.5);const cs=SRC.cites.filter(q=>q.types.includes(k)).sort((p,q)=>sc(p)-sc(q)||SRC.cites.indexOf(p)-SRC.cites.indexOf(q));c=cs[0]||null}
  if(!c)return null;const d=docs[c.doc];return{doc:d,c,ref:d.short+(c.section?', '+SRC.L.sec+' '+c.section:'')+(d.secondary?' ('+SRC.L.second+')':'')}}
const basisDocs=()=>SRC.docs.filter(d=>SRC.cites.some(c=>c.doc===d.id));

/* ---------- score ---------- */
function score(){const a=S.ai||{};const rk=parseFloat(a.risk);if(!isFinite(rk))return null;let s=100-(Math.max(1,Math.min(10,rk))-1)*10;try{s-=3*riskFactors().up.length}catch(_){}return Math.max(5,Math.min(99,Math.round(s)))}
const MFXK=['narrowRoad','noWater','highDanger','keepTrees'];
function cons(){const a=S.ai||{};const c=(Array.isArray(a.constraints)?a.constraints:[]).filter(x=>x&&MFXK.includes(x.kind));if(S.keepTrees&&!c.some(x=>x.kind==='keepTrees'))c.push({kind:'keepTrees'});return c}

/* ---------- persistence: last plan in IndexedDB (works offline) ---------- */
const DB='yaara2',ST='plans';
function idb(){return new Promise((ok,no)=>{const r=indexedDB.open(DB,1);r.onupgradeneeded=()=>r.result.createObjectStore(ST);r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)})}
async function savePlan(){if(!S.img||!S.ai||S.demo)return;try{const blob=await new Promise(r=>S.img.toBlob(r,'image/jpeg',.88));const o={blob,W:S.W,H:S.H,mpp:S.mpp,edge:S.edge,ff:S.ff,ai:S.ai,field:S.field,town:S.town,src:S.src,keepTrees:S.keepTrees,date:S.date,sp:S.sp,dist:S.dist,t:Date.now(),v3:S.v3&&S.v3.img===S.img?{poly:S.v3.poly,houses:S.v3.houses,danger:S.v3.danger,cen:S.v3.cen,A:S.v3.A,margin:S.v3.margin,stripW:S.v3.stripW,stripLen:S.v3.stripLen,hd:S.v3.hd,tier:S.v3.tier}:null};
  const db=await idb();await new Promise((ok,no)=>{const tx=db.transaction(ST,'readwrite');tx.objectStore(ST).put(o,'last');tx.oncomplete=ok;tx.onerror=()=>no(tx.error)})}catch(e){}}
async function loadPlan(){try{const db=await idb();const o=await new Promise((ok,no)=>{const tx=db.transaction(ST,'readonly');const r=tx.objectStore(ST).get('last');r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});if(!o)return false;
  const url=URL.createObjectURL(o.blob);const im=await new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=url});setImage(im);URL.revokeObjectURL(url);
  Object.assign(S,{mpp:o.mpp,edge:o.edge,ff:o.ff,ai:o.ai,field:o.field||{},town:o.town,src:o.src,keepTrees:o.keepTrees,date:o.date,sp:o.sp||[],dist:o.dist||0,closed:true,demo:false});if(o.v3&&window.MFV3&&MFV3.buildZone){try{const Z=Object.assign({},o.v3);MFV3.buildZone(Z,S.W,S.H,S.mpp);Z.img=S.img;Z.mpp=S.mpp;S.v3=Z}catch(_){}}compute();return true}catch(e){return false}}
async function hasPlan(){try{const db=await idb();return await new Promise(ok=>{const tx=db.transaction(ST,'readonly');const r=tx.objectStore(ST).getKey?tx.objectStore(ST).getKey('last'):tx.objectStore(ST).get('last');r.onsuccess=()=>ok(!!r.result);r.onerror=()=>ok(false)})}catch(_){return false}}

const E=window.ENG={S,LS,C,SRC,sample,checkCode,setCode,code,codeFor,redeem,tier,paid2,loadImage,loadDemo,setScale,autoScale,compute,render,analyze,applyResult,parse,errMsg,cite,basisDocs,score,cons,riskFactors,waterIssues,site,saveSite,siteText,isWater,addZoom,addMap,addPhoto,toggleSide,savePlan,loadPlan,hasPlan,credit,blobOf,RULES};
})();
