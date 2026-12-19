/* Modern Forest · יערה · "life" layer: subtle real-world motion over the photographs.
   One canvas, attached only to the background that is on screen right now; stops when hidden.
   Embers rise from flames, smoke drifts, dust floats in the sun, pine needles fall, sprinklers spray,
   tree tops sway, and the light breathes. Respects prefers-reduced-motion. */
(function(){
'use strict';
if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
/* per-image presets. zones are fractions of the photograph (x0,y0,x1,y1); sun/flick are points */
const PRE={
 p_danger2:{embers:[.28,.44,.86,.78],smoke:[.05,.18,.7,.5],flick:[.58,.62],wind:22},
 p_danger:{embers:[.45,.2,1,.55],smoke:[.3,.0,1,.35],flick:[.75,.35],wind:18},
 sim_bg:{embers:[.3,.3,.85,.62],smoke:[.1,.02,.8,.4],flick:[.6,.48],wind:14},
 h_break:{embers:[.0,.08,.85,.55],smoke:[.0,.0,.6,.3],flick:[.35,.35],wind:20},
 fire_crew:{embers:[.5,.4,.98,.56],smoke:[.25,.0,.9,.35],flick:[.78,.48],wind:16},
 p_cover:{smoke:[.45,.07,1,.17],sun:[.6,.05],few:1},
 a_strip2:{dust:[0,.35,1,.9],sun:[.9,.05]},
 a_thin2:{dust:[0,.3,1,.85],sun:[.5,.02],needles:1,sway:[0,.42]},
 a_road2:{dust:[.3,.3,.95,.8],sun:[.85,.0]},
 a_grass:{dust:[0,.3,1,.9],sun:[.25,.02],swayB:[.62,1]},
 a_strip:{sun:[.3,.05],dust:[0,.3,1,.6],few:1},
 a_thin:{sun:[.5,.0],needles:1},
 a_road:{sun:[.5,.0],few:1},
 h_crew:{dust:[0,.3,1,.85],sun:[.12,.12],needles:1,sway:[0,.4]},
 house:{needles:1,sun:[.6,.35],sway:[0,.5]},
 help1:{sun:[.5,.02],dust:[0,.4,1,.9],sway:[0,.38],few:1},
 help2:{sun:[.5,.02],needles:1,sway:[0,.36]},
 h_plan2:{sun:[.12,.1],dust:[0,.2,1,.7],few:1},
 h_plan:{sun:[.5,.0],few:1},
 p_next2:{sun:[.5,.0],dust:[0,.3,1,.8],few:1},
 p_next:{sun:[.5,.0],few:1},
 prices:{sun:[.2,.2],needles:1,sway:[0,.3]},
 phone:{sun:[.25,.15],dust:[0,.3,1,.8],few:1},
 h_yours:{sun:[.9,.08],dust:[0,.2,1,.7],few:1},
 end:{sun:[.5,.1],dust:[0,.2,1,.6],few:1},
 run:{sun:[.5,.32],dust:[0,.2,1,.8],needles:1},
 h_letter:{sun:[.85,.0],dust:[0,.1,1,.6],few:1},
 demo_air:{sun:[.7,.0],few:1},
 sprinkler:{spray:[.625,.535,-1,-.55],sun:[.55,.05],sway:[0,.4]},
 poster_intro_he:{sun:[.6,.08],needles:1,sway:[0,.35]},
 yaara:{dust:[0,0,1,1],few:1},ops:{dust:[0,0,1,1],few:1}
};
const nameOf=el=>{const m=/url\(["']?[^"')]*?([a-z0-9_]+)\.(?:webp|png|jpe?g)/i.exec(el.style.backgroundImage||getComputedStyle(el).backgroundImage||'');return m?m[1]:''};
/* sprites, drawn once */
const spr=(r,f)=>{const c=document.createElement('canvas');c.width=c.height=r*2;f(c.getContext('2d'),r);return c};
const EMB=spr(8,(x,r)=>{const g=x.createRadialGradient(r,r,0,r,r,r);g.addColorStop(0,'rgba(255,240,190,1)');g.addColorStop(.25,'rgba(255,170,60,.9)');g.addColorStop(1,'rgba(255,90,20,0)');x.fillStyle=g;x.fillRect(0,0,r*2,r*2)});
const DUST=spr(4,(x,r)=>{const g=x.createRadialGradient(r,r,0,r,r,r);g.addColorStop(0,'rgba(255,236,200,.95)');g.addColorStop(1,'rgba(255,236,200,0)');x.fillStyle=g;x.fillRect(0,0,r*2,r*2)});
const DROP=spr(3,(x,r)=>{const g=x.createRadialGradient(r,r,0,r,r,r);g.addColorStop(0,'rgba(235,248,255,.95)');g.addColorStop(1,'rgba(235,248,255,0)');x.fillStyle=g;x.fillRect(0,0,r*2,r*2)});
const SMK=spr(64,(x,r)=>{for(let i=0;i<14;i++){const a=Math.random()*6.28,d=Math.random()*r*.45,cx=r+Math.cos(a)*d,cy=r+Math.sin(a)*d,rr=r*(.35+Math.random()*.4);const g=x.createRadialGradient(cx,cy,0,cx,cy,rr);g.addColorStop(0,'rgba(150,140,135,.22)');g.addColorStop(1,'rgba(150,140,135,0)');x.fillStyle=g;x.fillRect(0,0,r*2,r*2)}});
document.documentElement.style.setProperty('--smk',`url(${SMK.toDataURL()})`);
const cv=document.createElement('canvas');cv.className='lifecv';cv.setAttribute('aria-hidden','true');const x=cv.getContext('2d');
let host=null,pre=null,box=null,parts=[],W=0,H=0,last=0,lastScan=0,flk=0;const DPR=1;
/* map a photo fraction to canvas pixels, following background-size:cover and background-position */
function mapper(el){const r=el.getBoundingClientRect(),cs=getComputedStyle(el),iw=720,ih=1280;const contain=cs.backgroundSize==='contain';
  const s=contain?Math.min(r.width/iw,r.height/ih):Math.max(r.width/iw,r.height/ih);const pos=cs.backgroundPosition.split(' ').map(v=>/%/.test(v)?parseFloat(v)/100:.5);
  const ox=(r.width-iw*s)*(pos[0]??.5),oy=(r.height-ih*s)*(pos[1]??.5);return(fx,fy)=>[ox+fx*iw*s,oy+fy*ih*s]}
let M=null;const rnd=(a,b)=>a+Math.random()*(b-a);
function spawn(t){const p=pre,few=p.few?.45:1;
  const z=(q)=>{const a=M(q[0],q[1]),b=M(q[2],q[3]);return[rnd(a[0],b[0]),rnd(a[1],b[1])]};
  const cnt=k=>parts.filter(o=>o.k===k).length;
  if(p.embers&&cnt('e')<34){const [px,py]=z(p.embers);parts.push({k:'e',x:px,y:py,vx:rnd(-8,10)+(p.wind||12)*.6,vy:rnd(-95,-40),l:0,L:rnd(1.6,3.6),s:rnd(.35,.9),ph:rnd(0,6)})}
  if(p.dust&&cnt('d')<30*few){const [px,py]=z(p.dust);parts.push({k:'d',x:px,y:py,vx:rnd(-6,8),vy:rnd(-6,4),l:0,L:rnd(4,9),s:rnd(.4,1),ph:rnd(0,6)})}
  if(p.needles&&cnt('n')<7&&Math.random()<.03){parts.push({k:'n',x:rnd(-20,W),y:-10,vx:rnd(10,24),vy:rnd(22,40),l:0,L:30,r:rnd(0,3),vr:rnd(-2,2),s:rnd(5,9)})}
  if(p.spray&&cnt('w')<150){const [sx,sy]=M(p.spray[0],p.spray[1]);for(let i=0;i<4;i++){const sp=rnd(150,240)*(W/400),a=Math.atan2(p.spray[3],p.spray[2])+rnd(-.18,.18);parts.push({k:'w',x:sx,y:sy,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,l:0,L:rnd(.7,1.2),s:rnd(.5,1)})}}}
function step(t){requestAnimationFrame(step);if(document.hidden)return;
  if(t-lastScan>400){lastScan=t;scan()}
  if(!host||!pre){last=t;return}
  const dt=Math.min(.05,(t-last)/1000||.016);last=t;x.clearRect(0,0,W,H);
  for(let k=0;k<2;k++)spawn(t);
  const wind=(pre.wind||10)*(1+.4*Math.sin(t/2300));
  for(let i=parts.length-1;i>=0;i--){const o=parts[i];o.l+=dt;if(o.l>o.L||o.y<-80||o.x>W+120||o.y>H+40){parts.splice(i,1);continue}const f=o.l/o.L;
    if(o.k==='e'){o.vx+=(Math.sin(t/300+o.ph)*30+wind-o.vx)*dt*.8;o.x+=o.vx*dt;o.y+=o.vy*dt;const a=(1-f)*(.6+.4*Math.sin(t/60+o.ph));x.globalCompositeOperation='lighter';x.globalAlpha=Math.max(0,a);const s=16*o.s;x.drawImage(EMB,o.x-s/2,o.y-s/2,s,s)}
    else if(o.k==='s'){o.x+=(o.vx+wind*.4)*dt;o.y+=o.vy*dt;x.globalCompositeOperation='source-over';x.globalAlpha=o.a*Math.sin(Math.PI*f);const s=128*o.s*(1+f*.8);x.drawImage(SMK,o.x-s/2,o.y-s/2,s,s)}
    else if(o.k==='d'){o.x+=(o.vx+Math.sin(t/900+o.ph)*4)*dt;o.y+=(o.vy+Math.cos(t/1100+o.ph)*3)*dt;x.globalCompositeOperation='lighter';x.globalAlpha=Math.sin(Math.PI*f)*.55*o.s;const s=7*o.s;x.drawImage(DUST,o.x-s/2,o.y-s/2,s,s)}
    else if(o.k==='n'){o.x+=(o.vx+Math.sin(t/500+o.r)*12)*dt;o.y+=o.vy*dt;o.r+=o.vr*dt;x.globalCompositeOperation='source-over';x.globalAlpha=.55;x.save();x.translate(o.x,o.y);x.rotate(o.r);x.fillStyle='#3b2a17';x.fillRect(-o.s/2,-.6,o.s,1.2);x.restore()}
    else if(o.k==='w'){o.vy+=260*(W/400)*dt;o.x+=o.vx*dt;o.y+=o.vy*dt;x.globalCompositeOperation='lighter';x.globalAlpha=(1-f)*.7;const s=5*o.s;x.drawImage(DROP,o.x-s/2,o.y-s/2,s,s)}}
  x.globalAlpha=1;x.globalCompositeOperation='source-over'}
/* which background is on screen now */
function active(){const sc=[...document.querySelectorAll('.scene')].pop();if(sc)return sc.querySelector('.sbg');
  if(document.querySelector('.player')||document.querySelector('.busy2'))return null;
  const st=document.getElementById('story');if(st&&!st.hidden){const s=st.querySelector('.slide.on');return s?s.querySelector('.bg'):null}
  const m=document.getElementById('menu');if(m&&m.classList.contains('on'))return null;
  const ch=document.querySelector('.ch.in');return ch?ch.querySelector('.bg'):null}
function scan(){const el=active();if(el===host){if(host&&box){const r=host.getBoundingClientRect();if(Math.abs(r.width-box.width)>2||Math.abs(r.height-box.height)>2)fit()}return}
  host=el;parts=[];pre=el?PRE[nameOf(el)]:null;if(!el||!pre){cv.remove();host=pre?host:el;return}
  el.after(cv);fit();decorate(el)}
function fit(){const r=host.getBoundingClientRect();box=r;const fixed=getComputedStyle(host).position==='fixed';
  cv.style.cssText=`position:${fixed?'fixed':'absolute'};left:${fixed?0:host.offsetLeft}px;top:${fixed?0:host.offsetTop}px;width:${r.width}px;height:${r.height}px;pointer-events:none;z-index:0`;
  W=r.width;H=r.height;cv.width=Math.round(W*DPR);cv.height=Math.round(H*DPR);x.setTransform(DPR,0,0,DPR,0,0);M=mapper(host)}
/* CSS-only life on the photo itself: breathing light, swaying tree tops */
function decorate(el){if(el.dataset.life)return;el.dataset.life=1;const p=PRE[nameOf(el)];if(!p)return;
  if(p.sun){const s=document.createElement('i');s.className='lsun';s.style.setProperty('--sx',p.sun[0]*100+'%');s.style.setProperty('--sy',p.sun[1]*100+'%');el.appendChild(s)}
  if(p.flick){const f=document.createElement('i');f.className='lflick';f.style.setProperty('--fx',p.flick[0]*100+'%');f.style.setProperty('--fy',p.flick[1]*100+'%');el.appendChild(f)}
  if(p.smoke){const n=p.few?2:4,z=p.smoke;for(let i=0;i<n;i++){const m=document.createElement('i');m.className='lsmoke';m.style.left=(z[0]+(z[2]-z[0])*(i+.5)/n)*100-18+'%';m.style.top=(z[1]+(z[3]-z[1])*((i*37)%100)/100)*100-10+'%';m.style.animationDelay=(-i*4.3)+'s';m.style.animationDuration=(15+i*3)+'s';el.appendChild(m)}}
  if(p.sway){const s=document.createElement('i');s.className='lsway';s.style.setProperty('--m',p.sway[1]*100+'%');el.appendChild(s)}
  if(p.swayB){const s=document.createElement('i');s.className='lsway b';s.style.setProperty('--m',p.swayB[0]*100+'%');el.appendChild(s)}}
addEventListener('resize',()=>{if(host)fit()});
requestAnimationFrame(step);
window.LIFE={PRE};
})();
