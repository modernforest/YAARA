/* Modern Forest · fire simulation on the user's own aerial image (v1) */
(function(){
'use strict';
const SIM_STR={
he:{rtl:1,title:'הדמיית אש על התמונה שלכם',a:'המצב היום',b:'עם רצועת הגנה',ca:'האש מתקדמת על הצמחייה שבתמונה, מהצד המסוכן שזוהה בניתוח',ca2:'בלי רצועת הגנה, האש והספוטים (גיצים) מגיעים עד הבתים',cb:'אותה שריפה, עם רצועה נקייה ומדוללת מסביב',cb2:'בכניסה לרצועת החיץ קצב ההתפשטות יורד וניתן להשתלט על האש',never:'לפי הצמחייה בתמונה, האש לא מגיעה עד הבתים בהדמיה הזאת',disc:'הדמיה להמחשה בלבד, לפי צבעי הצמחייה בתמונה. זו לא תחזית של שריפה אמיתית.',home:'הבתים',again:'▶ שוב',close:'סגור',nogl:'המכשיר לא תומך בהדמיה תלת־ממדית.'},
en:{rtl:0,title:'Fire simulation on your image',a:'Today',b:'With a defensible zone',ca:'The fire spreads over the vegetation in your image, from the risk side found in the analysis',ca2:'Without a defensible zone, flames and embers reach the homes',cb:'Same fire, with a cleared and thinned zone around',cb2:'The fire weakens as it enters the zone',never:'Based on the vegetation in the image, the fire does not reach the homes in this simulation',disc:'Illustration only, based on vegetation colours in the image. Not a forecast of a real fire.',home:'Homes',again:'▶ Again',close:'Close',nogl:'This device does not support 3D simulation.'},
ar:{rtl:1,title:'محاكاة الحريق على صورتكم',a:'الوضع اليوم',b:'مع نطاق حماية',ca:'النار تنتشر على النباتات في الصورة، من الجهة الخطرة التي حددها التحليل',ca2:'دون نطاق حماية، تصل النار والجمرات حتى البيوت',cb:'الحريق نفسه، مع نطاق نظيف ومخفَّف حول البيوت',cb2:'النار تضعف عند دخولها النطاق',never:'حسب النباتات في الصورة، لا تصل النار إلى البيوت في هذه المحاكاة',disc:'محاكاة توضيحية فقط، حسب ألوان النباتات في الصورة. ليست توقعًا لحريق حقيقي.',home:'البيوت',again:'▶ مرة أخرى',close:'إغلاق',nogl:'هذا الجهاز لا يدعم المحاكاة ثلاثية الأبعاد.'},
es:{rtl:0,title:'Simulación del fuego sobre tu imagen',a:'Hoy',b:'Con franja de protección',ca:'El fuego avanza por la vegetación de tu imagen, desde el lado de riesgo detectado en el análisis',ca2:'Sin franja de protección, las llamas y las pavesas llegan a las casas',cb:'El mismo incendio, con una franja limpia y aclarada alrededor',cb2:'El fuego se debilita al entrar en la franja',never:'Según la vegetación de la imagen, el fuego no llega a las casas en esta simulación',disc:'Solo ilustrativo, según los colores de la vegetación en la imagen. No es una previsión de un incendio real.',home:'Casas',again:'▶ Otra vez',close:'Cerrar',nogl:'Este dispositivo no admite la simulación 3D.'},
pt:{rtl:0,title:'Simulação do fogo na sua imagem',a:'Hoje',b:'Com faixa de proteção',ca:'O fogo avança pela vegetação da sua imagem, a partir do lado de risco detetado na análise',ca2:'Sem faixa de proteção, as chamas e as projeções chegam às casas',cb:'O mesmo incêndio, com uma faixa limpa e desbastada à volta',cb2:'O fogo enfraquece ao entrar na faixa',never:'Pela vegetação da imagem, o fogo não chega às casas nesta simulação',disc:'Apenas ilustrativo, com base nas cores da vegetação na imagem. Não é uma previsão de um incêndio real.',home:'Casas',again:'▶ De novo',close:'Fechar',nogl:'Este dispositivo não suporta a simulação 3D.'},
ru:{rtl:0,title:'Симуляция огня на вашем снимке',a:'Сейчас',b:'С защитной полосой',ca:'Огонь идёт по растительности на вашем снимке, со стороны риска, найденной анализом',ca2:'Без защитной полосы пламя и угли доходят до домов',cb:'Тот же пожар, но вокруг расчищенная и прореженная полоса',cb2:'Огонь слабеет, входя в полосу',never:'По растительности на снимке огонь в этой симуляции не доходит до домов',disc:'Только для наглядности, по цветам растительности на снимке. Это не прогноз реального пожара.',home:'Дома',again:'▶ Ещё раз',close:'Закрыть',nogl:'Это устройство не поддерживает 3D-симуляцию.'},
ka:{rtl:0,title:'ხანძრის სიმულაცია თქვენს სურათზე',a:'დღევანდელი მდგომარეობა',b:'დამცავი ზოლით',ca:'ცეცხლი სურათზე არსებულ მცენარეულობაზე ვრცელდება, ანალიზით გამოვლენილი სახიფათო მხრიდან',ca2:'დამცავი ზოლის გარეშე ალი და ნაპერწკლები სახლებამდე აღწევს',cb:'იგივე ხანძარი, გარშემო გასუფთავებული და გამოხშირული ზოლით',cb2:'ზოლში შესვლისას ცეცხლი სუსტდება',never:'სურათზე არსებული მცენარეულობის მიხედვით, ამ სიმულაციაში ცეცხლი სახლებამდე არ აღწევს',disc:'მხოლოდ საილუსტრაციოა, სურათზე მცენარეულობის ფერების მიხედვით. ეს არ არის რეალური ხანძრის პროგნოზი.',home:'სახლები',again:'▶ კიდევ',close:'დახურვა',nogl:'ეს მოწყობილობა 3D სიმულაციას არ უჭერს მხარს.'},ja:{rtl:0,title:'あなたの画像で延焼シミュレーション',a:'現在',b:'防御空間あり',ca:'火はあなたの画像の植生を伝って、分析で見つかった危険側から広がります',ca2:'防御空間がないと、炎と火の粉が住宅に届きます',cb:'同じ火災。周囲を整理・間伐した場合',cb2:'火は防御空間に入ると弱まります',never:'画像の植生からは、このシミュレーションで火は住宅に届きません',disc:'画像の植生の色に基づく説明用の表示です。実際の火災の予測ではありません。',home:'住宅',again:'▶ もう一度',close:'閉じる',nogl:'この端末は3Dシミュレーションに対応していません。'}};

const DIRV={N:[0,-1],NE:[.7071,-.7071],E:[1,0],SE:[.7071,.7071],S:[0,1],SW:[-.7071,.7071],W:[-1,0],NW:[-.7071,-.7071]};

function run(opts){
const LANG=(opts.lang||'he').slice(0,2),STR=SIM_STR[LANG]||SIM_STR.en,RTL=!!STR.rtl;
const LOWQ=!!opts.low;const DBG=opts.dbg|0;
/* ---------- DOM ---------- */
const root=document.createElement('div');root.id='mfsim';root.dir=RTL?'rtl':'ltr';
root.innerHTML=`<style>
#mfsim{position:fixed;inset:0;z-index:2147483200;background:#000;color:#f4f1ea;font-family:"Heebo","Rubik","Assistant",system-ui,sans-serif;-webkit-user-select:none;user-select:none}
#mfsim canvas{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none}
#mfsim .tp{position:absolute;inset-inline:12px;top:calc(env(safe-area-inset-top,0px) + 10px);display:flex;align-items:center;gap:8px;z-index:2}
#mfsim .tp b{font-size:14px;font-weight:800;color:#ffd400;flex:1;text-shadow:0 1px 6px #000}
#mfsim .x{width:38px;height:38px;border-radius:50%;border:0;background:rgba(0,0,0,.55);color:#fff;font-size:18px}
#mfsim .sc{position:absolute;inset-inline:0;top:calc(env(safe-area-inset-top,0px) + 56px);display:flex;justify-content:center;gap:8px;z-index:2}
#mfsim .sc button{font:inherit;font-weight:700;font-size:13px;border-radius:999px;padding:8px 14px;border:1px solid rgba(255,212,0,.6);background:rgba(0,0,0,.5);color:#fff}
#mfsim .sc button.on{background:#ffd400;color:#111;border-color:#ffd400}
#mfsim .cp{position:absolute;inset-inline:16px;bottom:calc(env(safe-area-inset-bottom,0px) + 92px);text-align:center;font-size:clamp(16px,4.4vw,22px);font-weight:800;line-height:1.35;text-shadow:0 2px 10px #000,0 0 2px #000;transition:opacity .5s;z-index:2}
#mfsim .ds{position:absolute;inset-inline:12px;bottom:calc(env(safe-area-inset-bottom,0px) + 10px);font-size:11px;color:#cfc8b8;text-align:center;text-shadow:0 1px 4px #000;z-index:2}
#mfsim .ag{position:absolute;bottom:calc(env(safe-area-inset-bottom,0px) + 40px);inset-inline-start:50%;transform:translateX(${RTL?'50%':'-50%'});font:inherit;font-weight:800;border:0;border-radius:12px;padding:10px 20px;background:#ffd400;color:#111;display:none;z-index:2}
#mfsim .hm{position:absolute;transform:translate(-50%,-140%);font-size:12px;font-weight:800;color:#111;background:#ffd400;border-radius:6px;padding:2px 7px;white-space:nowrap;pointer-events:none;z-index:1}
</style><canvas></canvas><div class="tp"><b></b><button class="x" aria-label="close">✕</button></div>
<div class="sc"><button data-s="0"></button><button data-s="1"></button></div><div class="cp"></div><div class="hm"></div>
<button class="ag"></button><div class="ds"></div>`;
document.body.appendChild(root);
const cv=root.querySelector('canvas'),capEl=root.querySelector('.cp'),hmEl=root.querySelector('.hm'),agEl=root.querySelector('.ag');
root.querySelector('.tp b').textContent=STR.title;root.querySelector('[data-s="0"]').textContent=STR.a;root.querySelector('[data-s="1"]').textContent=STR.b;
agEl.textContent=STR.again;hmEl.textContent=STR.home;
root.querySelector('.ds').textContent=STR.disc+(opts.credit?' · '+opts.credit:'');
const gl=cv.getContext('webgl2',{antialias:false,alpha:false,depth:false,stencil:false,powerPreference:'high-performance',preserveDrawingBuffer:!!opts.still});
let alive=true,raf=0;
function close(){alive=false;cancelAnimationFrame(raf);try{gl&&gl.getExtension('WEBGL_lose_context')&&gl.getExtension('WEBGL_lose_context').loseContext()}catch(_){}root.remove();opts.onClose&&opts.onClose();}
root.querySelector('.x').onclick=close;
if(!gl){capEl.textContent=STR.nogl;return{close};}
const HDR=!!gl.getExtension('EXT_color_buffer_float');const OUT=HDR?1:0.25;

/* ---------- math ---------- */
const V3={sub:(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],add:(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],mul:(a,s)=>[a[0]*s,a[1]*s,a[2]*s],
 dot:(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],cross:(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],
 len:a=>Math.hypot(a[0],a[1],a[2]),norm:a=>{const l=Math.hypot(a[0],a[1],a[2])||1;return[a[0]/l,a[1]/l,a[2]/l]},lerp:(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t]};
function persp(fy,a,n,f){const t=1/Math.tan(fy/2);return new Float32Array([t/a,0,0,0,0,t,0,0,0,0,(f+n)/(n-f),-1,0,0,2*f*n/(n-f),0]);}
function ortho(l,r,b,t,n,f){return new Float32Array([2/(r-l),0,0,0,0,2/(t-b),0,0,0,0,-2/(f-n),0,-(r+l)/(r-l),-(t+b)/(t-b),-(f+n)/(f-n),1]);}
function lookAt(e,c,u){const z=V3.norm(V3.sub(e,c)),x=V3.norm(V3.cross(u,z)),y=V3.cross(z,x);
 return new Float32Array([x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-V3.dot(x,e),-V3.dot(y,e),-V3.dot(z,e),1]);}
function mmul(a,b){const r=new Float32Array(16);for(let c=0;c<4;c++)for(let i=0;i<4;i++){let s=0;for(let k=0;k<4;k++)s+=a[k*4+i]*b[c*4+k];r[c*4+i]=s;}return r;}
const clamp=(x,a,b)=>x<a?a:x>b?b:x, sstep=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t);}, mix=(a,b,t)=>a+(b-a)*t;

/* ---------- noise (JS) ---------- */
function hash2(i,j){let h=Math.imul(i,374761393)+Math.imul(j,668265263)|0;h=Math.imul(h^(h>>>13),1274126177);return((h^(h>>>16))>>>0)/4294967295;}
function vn(x,z){const i=Math.floor(x),j=Math.floor(z),fx=x-i,fz=z-j,u=fx*fx*(3-2*fx),v=fz*fz*(3-2*fz);
 const a=hash2(i,j),b=hash2(i+1,j),c=hash2(i,j+1),d=hash2(i+1,j+1);return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v;}
function fbm(x,z){let s=0,a=.5,f=1;for(let k=0;k<5;k++){s+=a*vn(x*f+k*17.3,z*f-k*9.1);f*=2.03;a*=.5;}return s/0.97;}
let seed=1234567;function rnd(){seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;}


/* ---------- GL helpers ---------- */
function compile(t,s){const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS)){const e=gl.getShaderInfoLog(o);console.error(e,s.split('\n').map((l,i)=>(i+1)+': '+l).join('\n'));throw new Error(e);}return o;}
function program(vs,fs){const p=gl.createProgram();gl.attachShader(p,compile(gl.VERTEX_SHADER,vs));gl.attachShader(p,compile(gl.FRAGMENT_SHADER,fs));gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(p));p.u={};return p;}
function U(p,n){return p.u[n]!==undefined?p.u[n]:(p.u[n]=gl.getUniformLocation(p,n));}
function setU(p,vals){for(const k in vals){const v=vals[k],l=U(p,k);if(l===null)continue;
 if(typeof v==='number')gl.uniform1f(l,v);else if(v.length===16)gl.uniformMatrix4fv(l,false,v);else if(v.length===3)gl.uniform3fv(l,v);else if(v.length===2)gl.uniform2fv(l,v);else if(v.length===4)gl.uniform4fv(l,v);}}
function buf(data,target=gl.ARRAY_BUFFER,usage=gl.STATIC_DRAW){const b=gl.createBuffer();gl.bindBuffer(target,b);gl.bufferData(target,data,usage);return b;}
function attr(p,name,b,size,stride=0,off=0,div=0){const l=gl.getAttribLocation(p,name);if(l<0)return;gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,size,gl.FLOAT,false,stride,off);gl.vertexAttribDivisor(l,div);}

/* ---------- noise texture ---------- */
const noiseTex=(function(){const N=256,d=new Uint8Array(N*N*4);
 function pn(x,y,per,sd){const i=Math.floor(x),j=Math.floor(y),fx=x-i,fy=y-j,u=fx*fx*(3-2*fx),v=fy*fy*(3-2*fy);
  const h=(a,b)=>hash2(((a%per)+per)%per+sd,((b%per)+per)%per-sd);const A=h(i,j),B=h(i+1,j),C=h(i,j+1),D=h(i+1,j+1);return A+(B-A)*u+(C-A)*v+(A-B-C+D)*u*v;}
 function pf(x,y,base,sd){let s=0,a=.5,f=base;for(let k=0;k<5;k++){s+=a*pn(x*f,y*f,f,sd+k*31);f*=2;a*=.5;}return s/0.97;}
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){const u=x/N,v=y/N,o=(y*N+x)*4;
  d[o]=clamp(pf(u,v,8,1)*255,0,255);d[o+1]=clamp(pf(u,v,4,77)*255,0,255);d[o+2]=clamp(pf(u,v,16,151)*255,0,255);d[o+3]=hash2(x,y+999)*255;}
 const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,N,N,0,gl.RGBA,gl.UNSIGNED_BYTE,d);
 gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.REPEAT);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.REPEAT);return t;})();

/* ---------- shader chunks ---------- */
const HEAD=`#version 300 es
precision highp float;precision highp int;precision highp sampler2DShadow;
`;
const COMMON=`
uniform vec3 uCam,uSunDir,uSunCol,uSkyAmb,uGndAmb,uFogCol,uFireP,uFireCol;
uniform float uFogDen,uFireI,uT,uOut,uProt,uSmoke,uShBias;
uniform sampler2D uNoise;uniform sampler2DShadow uShadow;uniform mat4 uLVP;
float n2(vec2 p){return texture(uNoise,p).r;}
float shadowAt(vec3 P,vec3 N){vec4 q=uLVP*vec4(P+N*0.12,1.);vec3 s=q.xyz/q.w*.5+.5;
 if(s.x<0.||s.y<0.||s.x>1.||s.y>1.||s.z>1.)return 1.;vec2 tx=1./vec2(textureSize(uShadow,0));float r=0.;
 for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++)r+=texture(uShadow,vec3(s.xy+vec2(i,j)*tx*1.25,s.z-uShBias));
 float e=max(abs(s.x-.5),abs(s.y-.5));return mix(r/9.,1.,smoothstep(.44,.5,e));}
vec3 shade(vec3 alb,vec3 N,vec3 P,float sh,float ao){float nd=max(dot(N,uSunDir),0.);
 vec3 c=alb*(uSunCol*nd*sh+mix(uGndAmb,uSkyAmb,N.y*.5+.5)*ao);
 vec3 L=uFireP-P;float d2=dot(L,L);c+=alb*uFireCol*uFireI*max(dot(N,L*inversesqrt(d2))*.6+.4,0.)*(1600./(d2+1600.));return c;}
vec3 fogc(vec3 c,vec3 P){float d=length(P-uCam);float hgt=max(P.y+70.,0.);float f=1.-exp(-d*uFogDen*exp(-hgt*0.0035));
 vec3 V=normalize(P-uCam);float sa=pow(max(dot(V,uSunDir),0.),8.);vec3 fc=uFogCol+uSunCol*sa*.12;return mix(c,fc,clamp(f,0.,1.));}
vec3 lin(vec3 c){return pow(c,vec3(2.2));}
`;


/* particles */
const PART_HEAD=HEAD+`in vec2 aQ;in vec4 iP;in vec4 iS;in float iF;uniform mat4 uVP;uniform vec3 uCamR,uCamU,uCam;uniform float uT,uProt,uAsp,uPy,uResY,uWS,uFI;uniform vec3 uWind;
float h1(float x){return fract(sin(x*127.1+.31)*43758.5453);}
#define HIDE {gl_Position=vec4(2.,2.,2.,1.);return;}
float rdB(vec2 p){vec2 q=abs(p-vec2(2.5,-1.75))-vec2(8.5,6.25);return length(max(q,0.))+min(max(q.x,q.y),0.);}
`;
const fireP=program(PART_HEAD+`out vec2 vUV;out vec3 vCol;out float vSeed;
void main(){if(uProt>.5&&iF>.5)HIDE if(uProt<.5&&iF<-.5)HIDE float kind=iS.w;if(kind>2.5){float aw=uT-iP.w;if(aw<0.)HIDE float Lw=1.1;float u=fract((aw+iS.y*Lw)/Lw);float ang=iS.x*6.2832+aw*.9;vec3 dw=vec3(cos(ang),0.,sin(ang));vec3 pw=iP.xyz+dw*u*7.+vec3(0.,u*2.4-u*u*5.,0.);float sw2=.22+.35*u;vCol=vec3(.45,.65,1.)*.5*(1.-u)*smoothstep(0.,1.,aw);vUV=aQ;vSeed=iS.x*13.;gl_Position=uVP*vec4(pw+uCamR*aQ.x*sw2+uCamU*aQ.y*sw2,1.);return;}float bk=1.;if(uProt>.5){float rr=rdB(iP.xz);if(kind<.5&&rr<75.)HIDE bk=mix(.3,1.,smoothstep(30.,80.,rr));}float a=uT-iP.w;float dur=kind<.5?5.5:(kind<1.5?3.4:80.);
 if(a<0.||a>dur)HIDE
 float env=kind<1.5?smoothstep(0.,.7,a)*(1.-smoothstep(dur*.5,dur,a)):smoothstep(0.,2.5,a);
 float L=kind<.5?1.1+.8*iS.x:.8+.6*iS.x;float ph=(a+iS.y*L)/L;float k=floor(ph),u=fract(ph);
 float r1=h1(k+iS.x*91.),r2=h1(k*1.7+iS.y*53.),r3=h1(k*2.3+iS.x*17.);
 float g=kind>1.5?(.5+min(a/9.,1.1)):1.;float sz=iS.z*g*bk;
 vec3 p=iP.xyz+vec3(r1-.5,0.,r2-.5)*sz*1.3;
 float rise=kind<.5?(4.+5.*r3):(kind<1.5?1.5+2.*r3:2.4*g);
 p.y+=u*rise;p+=uWind*u*u*rise*.5;
 float s=sz*(.5+.65*sin(3.14159*min(u*1.25,1.)))*(1.-.3*u);
 vec3 c=mix(vec3(.55,.08,.01),vec3(1.,.42,.1),smoothstep(.15,.85,1.-u));c=mix(c,vec3(1.,.72,.32),pow(1.-u,7.));
 vCol=uFI*c*env*(1.-u)*(kind<1.5?1.25:.85);vUV=aQ;vSeed=iS.x*13.+k*.37;
 float d=length(p-uCam);vCol*=smoothstep(s*.6,s*2.6+1.,d);
 gl_Position=uVP*vec4(p+uCamR*aQ.x*s+uCamU*aQ.y*s*1.55,1.);}`,
HEAD+`in vec2 vUV;in vec3 vCol;in float vSeed;out vec4 o;uniform sampler2D uNoise;uniform float uT,uOut;
void main(){float r=length(vUV*vec2(1.,.85));float n=texture(uNoise,vUV*.3+vec2(vSeed,vSeed*.7)+vec2(0.,-uT*.7)).g;
 float n2=texture(uNoise,vUV*.6+vec2(vSeed*1.3,-uT*1.3)).b;float m=smoothstep(1.,.25,r+(n-.5)*1.3+(n2-.5)*.6);m=m*m*(1.5-.5*m);if(m<.004)discard;o=vec4(min(vCol*m,vec3(8.))*uOut,0.);}`);
const smokeP=program(PART_HEAD+`out vec2 vUV;out vec4 vCol;out float vSeed;uniform vec3 uSunCol,uSkyAmb;
void main(){if(uProt>.5&&iF>.5)HIDE float a=uT-iP.w;float L=12.+5.*iS.x;
 if(a<0.)HIDE float age=mod(a+iS.y*L,L);float ts=a-age;if(ts>9.)HIDE
 vec3 W=uWind;float r1=h1(iS.x*31.),r2=h1(iS.y*17.);
 vec3 p=iP.xyz+vec3(r1-.5,0.,r2-.5)*6.+vec3(0.,age*(3.5+3.*iS.y)+2.,0.)+W*age*(5.+4.*iS.x)*uWS*(.4+.6*smoothstep(0.,6.,age));
 float s=(iS.z*.7+4.+age*3.6)*(.8+.4*r1);
 float al=.78*smoothstep(0.,3.,age)*(1.-smoothstep(L*.5,L,age));
 float d=length(p-uCam);al*=smoothstep(s*.5,s*1.8,d);if(al<.004)HIDE
 vec3 base=mix(vec3(.05,.045,.04),vec3(.28,.26,.24),r2*smoothstep(0.,8.,age));
 vec3 c=base*(uSunCol*.16+uSkyAmb*.5)+vec3(1.6,.4,.07)*exp(-age*.7)*.3;
 vCol=vec4(c,al);vUV=aQ;vSeed=iS.x*7.+iS.y;
 float an=iS.x*6.28+age*.15*(r1-.5);vec2 q=mat2(cos(an),-sin(an),sin(an),cos(an))*aQ;
 gl_Position=uVP*vec4(p+(uCamR*q.x+uCamU*q.y)*s,1.);}`,
HEAD+`in vec2 vUV;in vec4 vCol;in float vSeed;out vec4 o;uniform sampler2D uNoise;uniform float uT,uOut;
void main(){float r=length(vUV);float n=texture(uNoise,vUV*.28+vec2(vSeed,vSeed*.37)).r*.6+texture(uNoise,vUV*.6+vec2(vSeed*.7,uT*.01)).b*.4;
 float m=smoothstep(1.,.0,r+(.55-n)*1.1);m*=m;float a=vCol.a*m;if(a<.002)discard;
 o=vec4(vCol.rgb*(.75+.5*n)*a*uOut,a);}`);
const emberP=program(PART_HEAD+`out vec2 vUV;out float vI;
vec3 traj(float e,float v0,vec3 W){vec3 tw=vec3(sin(e*2.1+iS.y*40.),.5*sin(e*3.3+iS.x*20.),cos(e*1.7+iS.y*13.))*2.2*min(e,1.);
 return iP.xyz+W*e+vec3(0.,(v0*e-3.*e*e)*uWS,0.)+tw*uWS;}
void main(){if(uProt>.5&&iF>.5)HIDE float a=uT-iP.w;float fl=4.+4.*iS.y;float L=fl+1.2;
 if(a<0.)HIDE float age=mod(a+iS.x*L,L);float ts=a-age;if(ts>5.5)HIDE
 float v0=fl*3.;vec3 W=uWind*(22.+12.*iS.x)*uWS;
 vec3 p0=traj(age,v0,W),p1=traj(max(age-.07,0.),v0,W);
 vec4 c0=uVP*vec4(p0,1.),c1=uVP*vec4(p1,1.);if(c0.w<.3||c1.w<.3)HIDE
 vec2 s0=c0.xy/c0.w,s1=c1.xy/c1.w;vec2 d=(s0-s1)*vec2(uAsp,1.);float ln=length(d);vec2 dir=ln>1e-6?d/ln:vec2(0.,1.);
 vec2 nr=vec2(-dir.y,dir.x)/vec2(uAsp,1.);vec4 c=aQ.y>0.?c0:c1;
 float w=max((.05+.05*iS.y)*uWS*uPy/c.w,1.2/uResY);
 c.xy+=nr*aQ.x*w*c.w+dir/vec2(uAsp,1.)*aQ.y*w*c.w;
 vI=smoothstep(2.,8.,c0.w)*(1.8+1.4*sin(uT*23.+iS.y*60.))*smoothstep(0.,.3,age)*(1.-smoothstep(fl-.6,fl+1.,age));vUV=aQ;gl_Position=c;}`,
HEAD+`in vec2 vUV;in float vI;out vec4 o;uniform float uOut;
void main(){float m=(1.-vUV.x*vUV.x)*(1.-.5*abs(vUV.y));o=vec4(vec3(4.,1.25,.22)*vI*m*uOut,0.);}`);

/* post */
const QV=HEAD+`in vec2 aQ;out vec2 vUV;void main(){vUV=aQ*.5+.5;gl_Position=vec4(aQ,0.,1.);}`;
const brightP=program(QV,HEAD+`in vec2 vUV;out vec4 o;uniform sampler2D uTex;uniform float uIn,uThr;uniform vec2 uTx;
void main(){vec3 c=(texture(uTex,vUV+uTx*vec2(-.5,-.5)).rgb+texture(uTex,vUV+uTx*vec2(.5,-.5)).rgb+texture(uTex,vUV+uTx*vec2(-.5,.5)).rgb+texture(uTex,vUV+uTx*vec2(.5,.5)).rgb)*.25*uIn;c=min(c,vec3(60.));if(any(isnan(c)))c=vec3(0.);
 float l=max(c.r,max(c.g,c.b));c*=max(l-uThr,0.)/max(l,1e-4);o=vec4(c/uIn,1.);}`);
const downP=program(QV,HEAD+`in vec2 vUV;out vec4 o;uniform sampler2D uTex;uniform vec2 uTx;
void main(){vec3 c=texture(uTex,vUV).rgb*4.;c+=texture(uTex,vUV+uTx*vec2(-1,-1)).rgb+texture(uTex,vUV+uTx*vec2(1,-1)).rgb+texture(uTex,vUV+uTx*vec2(-1,1)).rgb+texture(uTex,vUV+uTx*vec2(1,1)).rgb;o=vec4(c/8.,1.);}`);
const upP=program(QV,HEAD+`in vec2 vUV;out vec4 o;uniform sampler2D uTex;uniform vec2 uTx;
void main(){vec3 c=vec3(0.);c+=texture(uTex,vUV+uTx*vec2(-1,0)).rgb*2.+texture(uTex,vUV+uTx*vec2(1,0)).rgb*2.+texture(uTex,vUV+uTx*vec2(0,-1)).rgb*2.+texture(uTex,vUV+uTx*vec2(0,1)).rgb*2.;
 c+=texture(uTex,vUV+uTx*vec2(-1,-1)).rgb+texture(uTex,vUV+uTx*vec2(1,-1)).rgb+texture(uTex,vUV+uTx*vec2(-1,1)).rgb+texture(uTex,vUV+uTx*vec2(1,1)).rgb;o=vec4(c/12.,1.);}`);
const compP=program(QV,HEAD+`in vec2 vUV;out vec4 o;uniform sampler2D uHdr,uBloom;uniform float uIn,uExp,uBloomK,uFade,uGr;
vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
void main(){vec3 c=min(texture(uHdr,vUV).rgb*uIn,vec3(60.));vec3 b=min(texture(uBloom,vUV).rgb*uIn,vec3(60.));if(any(isnan(c)))c=vec3(0.);if(any(isnan(b)))b=vec3(0.);c+=b*uBloomK;c*=uExp;c=aces(c);c=pow(c,vec3(1./2.2));
 float l=dot(c,vec3(.299,.587,.114));c=mix(vec3(l),c,1.06);c=mix(c,c*vec3(.95,1.,1.06),(1.-l)*.22);
 vec2 q=vUV-.5;c*=1.-.55*dot(q,q);c+=(fract(sin(dot(vUV*731.+uGr,vec2(12.9898,78.233)))*43758.5)-.5)*.022;
 o=vec4(c*(1.-uFade),1.);}`);


const CF=HDR?gl.RGBA16F:gl.RGBA8;
function colTex(w,h){const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texStorage2D(gl.TEXTURE_2D,1,CF,w,h);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
 const f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);return{t,f,w,h};}
let RT=null;const MAXS=Math.min(4,gl.getParameter(gl.MAX_SAMPLES)||0);
function makeRT(w,h){if(RT){for(const o of RT.del)o();}
 const del=[];const res=colTex(w,h);let ms=null,msS=MAXS;
 const mk=(samples)=>{const f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);
  const c=gl.createRenderbuffer();gl.bindRenderbuffer(gl.RENDERBUFFER,c);if(samples)gl.renderbufferStorageMultisample(gl.RENDERBUFFER,samples,CF,w,h);
  if(samples)gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.RENDERBUFFER,c);
  const d=gl.createRenderbuffer();gl.bindRenderbuffer(gl.RENDERBUFFER,d);if(samples)gl.renderbufferStorageMultisample(gl.RENDERBUFFER,samples,gl.DEPTH_COMPONENT24,w,h);else gl.renderbufferStorage(gl.RENDERBUFFER,gl.DEPTH_COMPONENT24,w,h);
  gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,d);
  return{f,c,d,ok:gl.checkFramebufferStatus(gl.FRAMEBUFFER)===gl.FRAMEBUFFER_COMPLETE};};
 if(msS){ms=mk(msS);if(!ms.ok)ms=null;}
 if(!ms){gl.bindFramebuffer(gl.FRAMEBUFFER,res.f);const d=gl.createRenderbuffer();gl.bindRenderbuffer(gl.RENDERBUFFER,d);gl.renderbufferStorage(gl.RENDERBUFFER,gl.DEPTH_COMPONENT24,w,h);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,d);}
 const bl=[];let bw=w>>1,bh=h>>1;for(let i=0;i<5;i++){bl.push(colTex(Math.max(bw,1),Math.max(bh,1)));bw>>=1;bh>>=1;}
 RT={w,h,res,ms,bl,del};}



/* ---------- inputs ---------- */
const img=opts.img;const W=opts.W||img.width,H=opts.H||img.height;
const mpp=opts.mpp>0?opts.mpp:(opts.widthM?opts.widthM/W:1);
const Wm=W*mpp,Hm=H*mpp;
const G=LOWQ?160:224;const gk=G/Math.max(W,H);const gw=Math.max(8,Math.round(W*gk)),gh=Math.max(8,Math.round(H*gk));const cs=Wm/gw;
// fuel grid
const px=document.createElement('canvas');px.width=gw;px.height=gh;const pc=px.getContext('2d',{willReadFrequently:true});pc.drawImage(img,0,0,gw,gh);
const pd=pc.getImageData(0,0,gw,gh).data;const fuel=new Float32Array(gw*gh);
if(opts.cls&&opts.cls.length===W*H){const cnt=new Float32Array(gw*gh),tot=new Float32Array(gw*gh);
 for(let y=0;y<H;y+=2)for(let x=0;x<W;x+=2){const g=Math.min(gh-1,Math.floor(y*gk))*gw+Math.min(gw-1,Math.floor(x*gk));tot[g]++;if(opts.cls[y*W+x]===1)cnt[g]++;}
 for(let i=0;i<fuel.length;i++)fuel[i]=tot[i]?cnt[i]/tot[i]:0;}
else for(let i=0;i<gw*gh;i++){const r=pd[i*4]/255,g=pd[i*4+1]/255,b=pd[i*4+2]/255;const mx=Math.max(r,g,b),mn=Math.min(r,g,b),v=mx,sat=mx?(mx-mn)/mx:0;
 let hue=0;if(mx>mn){if(mx===r)hue=((g-b)/(mx-mn))%6;else if(mx===g)hue=(b-r)/(mx-mn)+2;else hue=(r-g)/(mx-mn)+4;hue*=60;if(hue<0)hue+=360;}
 let f=0;if(hue>55&&hue<170&&sat>0.1&&v<0.8)f=clamp((sat-0.08)*3,0,1)*clamp((0.85-v)*2.2,0,1);
 if(v<0.32&&g>=r*0.9&&g>=b*0.95)f=Math.max(f,0.75);fuel[i]=f;}
// smooth
{const t=fuel.slice();for(let y=1;y<gh-1;y++)for(let x=1;x<gw-1;x++){let s2=0;for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++)s2+=t[(y+j)*gw+x+i]*(i||j?1:2);fuel[y*gw+x]=s2/10;}}
// homes polygon (image px) -> grid
const edge=(opts.edge&&opts.edge.length>=3)?opts.edge:null;
let home=opts.home||[W/2,H/2];const homeR=opts.homeR||30;
function inPoly(x,y,P){let c=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const a=P[i],b=P[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])c=!c;}return c;}
const inside=new Uint8Array(gw*gh);
for(let y=0;y<gh;y++)for(let x=0;x<gw;x++){const ix=(x+.5)/gk,iy=(y+.5)/gk;inside[y*gw+x]=edge?(inPoly(ix,iy,edge)?1:0):(Math.hypot(ix-home[0],iy-home[1])*mpp<homeR?1:0);}
if(edge){let sx=0,sy=0;for(const p of edge){sx+=p[0];sy+=p[1];}home=[sx/edge.length,sy/edge.length];}
// distance (m) from homes area (chamfer)
const dEdge=new Float32Array(gw*gh);for(let i=0;i<dEdge.length;i++)dEdge[i]=inside[i]?0:1e9;
for(let pass=0;pass<2;pass++){const xs=pass?-1:1;const y0=pass?gh-1:0,y1=pass?-1:gh,x0=pass?gw-1:0,x1=pass?-1:gw;
 for(let y=y0;y!==y1;y+=xs)for(let x=x0;x!==x1;x+=xs){const i=y*gw+x;let d=dEdge[i];
  const tst=(xx,yy,w)=>{if(xx<0||yy<0||xx>=gw||yy>=gh)return;const v=dEdge[yy*gw+xx]+w;if(v<d)d=v;};
  tst(x-xs,y,cs);tst(x,y-xs,cs);tst(x-xs,y-xs,cs*1.4142);tst(x+xs,y-xs,cs*1.4142);dEdge[i]=d;}}
const zones=opts.zones||[26,76];
// danger direction
let dv=DIRV[(opts.dir||'').toUpperCase()];
if(!dv){let sx=0,sy=0,sw=0;for(let y=0;y<gh;y++)for(let x=0;x<gw;x++){const i=y*gw+x;if(inside[i])continue;const w=fuel[i];sx+=((x+.5)/gk-home[0])*w;sy+=((y+.5)/gk-home[1])*w;sw+=w;}
 const l=Math.hypot(sx,sy)||1;dv=sw?[sx/l,sy/l]:[0,-1];}
const wind=[-dv[0],0,-dv[1]];
/* ---------- fire spread (Dijkstra) ---------- */
function spread(prot){const F=new Float32Array(gw*gh);
 for(let i=0;i<F.length;i++){let f=fuel[i];if(inside[i])f=prot?0:Math.min(f,0.25)*0.6;else if(prot){const d=dEdge[i];if(d<Math.max(zones[0],cs*3))f=0;else if(d<zones[1])f*=0.3;}F[i]=f;}
 const T=new Float64Array(gw*gh).fill(Infinity);
 let pmax=-1e9;const proj=new Float32Array(gw*gh);for(let y=0;y<gh;y++)for(let x=0;x<gw;x++){const i=y*gw+x;proj[i]=((x+.5)/gk-home[0])*dv[0]+((y+.5)/gk-home[1])*dv[1];if(F[i]>0.2&&!inside[i])pmax=Math.max(pmax,proj[i]);}
 const heap=[];const push=(t,i)=>{heap.push([t,i]);let k=heap.length-1;while(k){const p=(k-1)>>1;if(heap[p][0]<=heap[k][0])break;[heap[p],heap[k]]=[heap[k],heap[p]];k=p;}};
 const pop=()=>{const top=heap[0],last=heap.pop();if(heap.length){heap[0]=last;let k=0;for(;;){const l=2*k+1,r=l+1;let m=k;if(l<heap.length&&heap[l][0]<heap[m][0])m=l;if(r<heap.length&&heap[r][0]<heap[m][0])m=r;if(m===k)break;[heap[m],heap[k]]=[heap[k],heap[m]];k=m;}}return top;};
 for(let i=0;i<F.length;i++)if(F[i]>0.2&&!inside[i]&&proj[i]>=pmax*0.78){const t=(pmax-proj[i])*mpp*0.02+hash2(i,7)*0.3;T[i]=t;push(t,i);}
 const nb=[[1,0,1],[-1,0,1],[0,1,1],[0,-1,1],[1,1,1.4142],[-1,1,1.4142],[1,-1,1.4142],[-1,-1,1.4142]];
 while(heap.length){const[t,i]=pop();if(t>T[i])continue;const x=i%gw,y=(i/gw)|0;
  for(const[dx,dy,l]of nb){const xx=x+dx,yy=y+dy;if(xx<0||yy<0||xx>=gw||yy>=gh)continue;const j=yy*gw+xx;
   const f=F[j];if(prot&&f<0.05)continue;const al=(dx*wind[0]+dy*wind[2])/l;const wf=1+0.9*Math.max(0,al)-0.45*Math.max(0,-al);
   const v=(f>0.12?(0.25+f):0.012)*wf;const nt=t+l*cs/v/40;if(nt<T[j]){T[j]=nt;push(nt,j);}}}
 return{T,F};}
const SA=spread(false),SB=spread(true);
// time normalisation: impact on homes area (today) at ~12 s after ignition
let tImp=Infinity;for(let i=0;i<gw*gh;i++)if(inside[i]&&SA.T[i]<tImp)tImp=SA.T[i];
let tMaxOut=0;for(let i=0;i<gw*gh;i++)if(!inside[i]&&isFinite(SA.T[i]))tMaxOut=Math.max(tMaxOut,SA.T[i]);
const reaches=isFinite(tImp)&&tImp<tMaxOut*3+1;
const tRef=reaches?tImp:Math.max(tMaxOut*0.6,1e-3);const K=11/tRef;const T0=2.0,TCAP=40;
const toSec=t=>isFinite(t)?Math.min(T0+t*K,TCAP):-1;
const impactA=reaches?T0+tImp*K:-1;
/* ---------- textures ---------- */
const imgTex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,imgTex);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);
gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img);gl.generateMipmap(gl.TEXTURE_2D);{const an=gl.getExtension('EXT_texture_filter_anisotropic');if(an)gl.texParameterf(gl.TEXTURE_2D,an.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(8,gl.getParameter(an.MAX_TEXTURE_MAX_ANISOTROPY_EXT)));}
gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
const mapD=new Uint8Array(gw*gh*4);
for(let i=0;i<gw*gh;i++){const a=toSec(SA.T[i]),b=toSec(SB.T[i]);mapD[i*4]=a<0?255:Math.round(a/TCAP*254);mapD[i*4+1]=b<0?255:Math.round(b/TCAP*254);mapD[i*4+2]=Math.round(clamp(fuel[i],0,1)*255);mapD[i*4+3]=inside[i]?0:Math.round(clamp(dEdge[i]/(zones[1]*1.6),0,1)*254)+1;}
const mapTex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,mapTex);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,gw,gh,0,gl.RGBA,gl.UNSIGNED_BYTE,mapD);
gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
/* ---------- ground ---------- */
const groundP=program(HEAD+`in vec2 aQ;uniform mat4 uVP;uniform vec2 uSz;out vec2 vUV;out vec3 vP;
void main(){vec2 e=aQ*1.6;vUV=e*.5+.5;vP=vec3((vUV.x-.5)*uSz.x,0.,(vUV.y-.5)*uSz.y);gl_Position=uVP*vec4(vP,1.);}`,
HEAD+COMMON+`in vec2 vUV;in vec3 vP;out vec4 o;uniform sampler2D uImg,uMap;uniform float uRings,uTc,uZ0,uZ1,uZs;uniform vec3 uAvg;uniform vec2 uSz;
void main(){vec2 uv=vUV;float inb=step(0.,uv.x)*step(uv.x,1.)*step(0.,uv.y)*step(uv.y,1.);
 vec3 col=lin(texture(uImg,clamp(uv,0.,1.)).rgb);
 float ed=max(max(-uv.x,uv.x-1.),max(-uv.y,uv.y-1.));col=mix(col,uAvg*(.75+.5*n2(vP.xz*.004)),smoothstep(-.03,.02,ed));
 vec4 m=texture(uMap,clamp(uv,0.,1.));float arr=(uProt>.5?m.g:m.r);float fuel=m.b;float dz=m.a;
 float n=n2(vP.xz*.03),nh=texture(uNoise,vP.xz*.12).b;
 vec3 c=col*(uSunCol*.32+uSkyAmb*.6);
 if(arr<.999&&inb>.5){float tb=arr*uTc+(n-.5)*.8;float a=uT-tb;
  if(a>-1.5){float pre=smoothstep(-1.5,0.,a)*(1.-smoothstep(0.,1.,a));c=mix(c,c*vec3(1.3,.8,.5),pre*.6*fuel);}
  if(a>0.){float burn=smoothstep(0.,2.5,a)*(.35+.65*fuel);vec3 ash=lin(mix(vec3(.06,.055,.05),vec3(.3,.29,.28),smoothstep(.6,.9,nh)*smoothstep(6.,20.,a)));
   c=mix(c,ash*(uSkyAmb*.6+uSunCol*.25),burn);
   float g=exp(-a*.55)*(.5+1.5*n)*(.35+fuel)+smoothstep(.7,.95,nh)*exp(-a*.12)*.8*fuel;c+=vec3(2.6,.62,.1)*g;}}
 if(uRings>0.&&dz>0.){float d=(dz*255.-1.)/254.*uZs;float l1=exp(-abs(d-uZ0)/max(uZ0*.06,1.2)),l2=exp(-abs(d-uZ1)/max(uZ1*.04,1.5));
  vec3 y=vec3(1.,.75,.03);c+=y*(l1+l2)*1.8*uRings;c=mix(c,c*vec3(1.05,1.04,.9)+y*.05,step(d,uZ1)*uRings*.5);}
 o=vec4(fogc(c,vP)*uOut,1.);}`);
gl.bindAttribLocation(groundP,0,'aQ');gl.linkProgram(groundP);groundP.u={};
let avg=[0,0,0];for(let i=0;i<gw*gh;i++){avg[0]+=pd[i*4];avg[1]+=pd[i*4+1];avg[2]+=pd[i*4+2];}avg=avg.map(v=>Math.pow(v/(gw*gh)/255,2.2)*0.8);
/* ---------- particles ---------- */
const quadBuf=buf(new Float32Array([-1,-1,1,-1,-1,1,1,1]));const fsTri=buf(new Float32Array([-1,-1,3,-1,-1,3]));
seed=1337;const flameS=Math.max(6,Wm/100),smokeS=Math.max(16,Wm/16);
function build(S){const FI=[],SM=[],EM=[];let nfire=0;const cap=LOWQ?16000:30000;
 const cells=[];for(let i=0;i<gw*gh;i++){const t=toSec(S.T[i]);if(t<0||S.F[i]<0.12)continue;cells.push(i);}
 const per=Math.max(0.25,Math.min(3,cap/Math.max(cells.length,1)/1.6));FI_K=clamp(0.55/per,0.22,0.75);
 for(const i of cells){const x=i%gw,y=(i/gw)|0,t=toSec(S.T[i]),f=S.F[i];let k=per*(0.4+f*1.4);let n=Math.floor(k)+(rnd()<k%1?1:0);
  for(let q=0;q<n;q++){const wx=((x+rnd())/gw-.5)*Wm,wz=((y+rnd())/gh-.5)*Hm;const crown=f>0.5&&rnd()<0.7;
   FI.push(wx,crown?flameS*0.5:0.2,wz,t+rnd()*0.8,rnd(),rnd(),(crown?flameS:flameS*0.55)*(0.6+0.8*rnd()),crown?0:1,0);}
  if(rnd()<0.05*per*(0.5+f))SM.push(((x+rnd())/gw-.5)*Wm,flameS,((y+rnd())/gh-.5)*Hm,t+0.4,rnd(),rnd(),smokeS,0,0);
  if(rnd()<0.08*per*f)EM.push(((x+rnd())/gw-.5)*Wm,flameS*1.2,((y+rnd())/gh-.5)*Hm,t+rnd(),rnd(),rnd(),0,0,0);}
 if(S===SA&&reaches){for(let i=0;i<gw*gh;i++){if(!inside[i]||dEdge[i]>0)continue;let near=false;const x=i%gw,y=(i/gw)|0;
   for(let j=-2;j<=2&&!near;j++)for(let q=-2;q<=2;q++){const xx=x+q,yy=y+j;if(xx<0||yy<0||xx>=gw||yy>=gh)continue;if(!inside[yy*gw+xx]&&isFinite(SA.T[yy*gw+xx])){near=true;break;}}
   if(near&&rnd()<0.3){const tt=toSec(SA.T[i])>0?toSec(SA.T[i]):impactA+1+rnd()*3;for(let q=0;q<3;q++)FI.push(((x+rnd())/gw-.5)*Wm,1,((y+rnd())/gh-.5)*Hm,tt+rnd()*2,rnd(),rnd(),flameS*0.6,1,0);}}}
 return{fire:partSet(fireP,FI),smoke:partSet(smokeP,SM),emb:partSet(emberP,EM)};}
function partSet(prog,list){const n=list.length/9;const b=buf(new Float32Array(list.length?list:[0,0,0,0,0,0,0,0,0]));const vao=gl.createVertexArray();gl.bindVertexArray(vao);
 attr(prog,'aQ',quadBuf,2);attr(prog,'iP',b,4,36,0,1);attr(prog,'iS',b,4,36,16,1);attr(prog,'iF',b,1,36,32,1);gl.bindVertexArray(null);return{vao,n};}
let FI_K=1;const PA=build(SA),PB=build(SB);
const postVao=gl.createVertexArray();
[brightP,downP,upP,compP].forEach(p=>{gl.bindAttribLocation(p,0,'aQ');gl.linkProgram(p);p.u={};});
function drawQuad(){gl.bindBuffer(gl.ARRAY_BUFFER,fsTri);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);gl.vertexAttribDivisor(0,0);gl.drawArrays(gl.TRIANGLES,0,3);}
/* ---------- camera ---------- */
let camT=null;
const hw=[(home[0]/W-.5)*Wm,0,(home[1]/H-.5)*Hm];const R=Math.max(Wm,Hm);
let az0=Math.atan2(-dv[1],-dv[0]),azU=0,elU=0;let drag=null;
cv.addEventListener('pointerdown',e=>{drag=[e.clientX,e.clientY,azU,elU];cv.setPointerCapture(e.pointerId);});
cv.addEventListener('pointermove',e=>{if(!drag)return;azU=drag[2]+(e.clientX-drag[0])*0.006;elU=clamp(drag[3]+(e.clientY-drag[1])*0.004,-0.5,0.6);});
cv.addEventListener('pointerup',()=>{drag=null;});
/* ---------- timeline ---------- */
const DUR=reaches?Math.min(impactA+9,30):22;let scen=opts.start===1?1:0,t=0,playing=true,last=0,autoB=!opts.noAuto;
const scBtns=root.querySelectorAll('.sc button');function setScen(s){scen=s;t=0;camT=null;playing=true;agEl.style.display='none';scBtns.forEach(b=>b.classList.toggle('on',+b.dataset.s===s));}
scBtns.forEach(b=>b.onclick=()=>{autoB=false;setScen(+b.dataset.s);});agEl.onclick=()=>setScen(scen);setScen(scen);
let lastCap='';function caption(){let c='';
 if(scen===0){c=!reaches?(t>4?STR.never:STR.ca):(t<impactA-0.5?STR.ca:STR.ca2);}else{c=(t<(reaches?impactA-1:8))?STR.cb:STR.cb2;}
 if(t<0.6)c='';if(c!==lastCap){lastCap=c;capEl.style.opacity=0;setTimeout(()=>{capEl.textContent=c;capEl.style.opacity=c?1:0;},250);}}
/* ---------- render ---------- */
let RTs=null;
const BIN=0.5,NB=Math.ceil(TCAP/BIN)+1;function bins(S){const sx=new Float32Array(NB),sz=new Float32Array(NB),sw=new Float32Array(NB);for(let i=0;i<gw*gh;i++){const t=toSec(S.T[i]);if(t<0||S.F[i]<0.15)continue;const b=Math.floor(t/BIN);const w=S.F[i];sx[b]+=((i%gw+.5)/gw-.5)*Wm*w;sz[b]+=(((i/gw|0)+.5)/gh-.5)*Hm*w;sw[b]+=w;}return{sx,sz,sw};}
const BA=bins(SA),BB=bins(SB);
function frontAt(T,prot){const B=prot?BB:BA;let x=0,z=0,w=0;for(let b=Math.max(0,Math.floor((T-2)/BIN));b<=Math.min(NB-1,Math.floor(T/BIN));b++){x+=B.sx[b];z+=B.sz[b];w+=B.sw[b];}return w>0.5?[x/w,0,z/w]:null;}
function render(){
 const dpr=Math.min(window.devicePixelRatio||1,2),sc=LOWQ?0.6:1;let w=Math.round(cv.clientWidth*dpr*sc),h=Math.round(cv.clientHeight*dpr*sc);
 const mp=LOWQ?800000:2000000;if(w*h>mp){const k=Math.sqrt(mp/(w*h));w=Math.round(w*k);h=Math.round(h*k);}w=Math.max(w,64);h=Math.max(h,64);
 if(!RT||RT.w!==w||RT.h!==h){cv.width=w;cv.height=h;makeRT(w,h);}
 const asp=w/h,prot=scen;const T=t;
 const prog=reaches?clamp((T-2)/(impactA-2),0,1):clamp((T-2)/12,0,1);
 const az=az0+azU+0.22*Math.sin(T*0.09)+(prot?0.2:0),el=clamp(1.0-prog*0.15+elU,0.25,1.35);
 const dist=R*mix(0.78,0.58,sstep(0,1,prog))*(asp<1?1.35:1);
 const fcN=frontAt(T,prot);const want=fcN?V3.lerp(hw,fcN,0.55):[hw[0]-wind[0]*R*0.22,0,hw[2]-wind[2]*R*0.22];
 camT=camT?V3.lerp(camT,want,opts.still?1:0.04):want;const tgt=camT;
 const pos=[tgt[0]+Math.cos(az)*Math.cos(el)*dist,Math.sin(el)*dist,tgt[2]+Math.sin(az)*Math.cos(el)*dist];
 let fov=(asp<1?62:48)*Math.PI/180;
 const view=lookAt(pos,tgt,[0,1,0]),proj=persp(fov,asp,dist*0.02,R*6),vp=mmul(proj,view);
 const fwd=V3.norm(V3.sub(tgt,pos)),right=V3.norm(V3.cross(fwd,[0,1,0])),up=V3.cross(right,fwd);
 const sm=sstep(1,impactA>0?impactA:12,T)*(prot?0.75:1);
 const sunDir=V3.norm([0.5,0.7,0.45]);const sunCol=V3.mul(V3.lerp([2.6,2.4,2.1],[2.0,0.8,0.3],sm),mix(1,0.55,sm));
 const skyAmb=V3.mul(V3.lerp([.5,.6,.75],[.45,.26,.15],sm),0.75),gndAmb=V3.mul(skyAmb,0.5);
 const fogCol=V3.lerp([.58,.62,.66],[.38,.21,.12],sm);const fogDen=mix(0.08,0.7,sm)/R;
 const common={uVP:vp,uCam:pos,uSunDir:sunDir,uSunCol:sunCol,uSkyAmb:skyAmb,uGndAmb:gndAmb,uFogCol:fogCol,uFogDen:fogDen,uFireP:[0,-1e5,0],uFireCol:[0,0,0],uFireI:0,uT:T,uOut:OUT,uProt:prot,uSmoke:sm,uLVP:new Float32Array(16),uShBias:0};
 gl.bindFramebuffer(gl.FRAMEBUFFER,RT.ms?RT.ms.f:RT.res.f);gl.viewport(0,0,w,h);
 const fc=V3.mul(fogCol,OUT);gl.clearColor(fc[0],fc[1],fc[2],1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
 gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);gl.disable(gl.CULL_FACE);gl.disable(gl.BLEND);gl.depthMask(true);
 gl.useProgram(groundP);setU(groundP,common);setU(groundP,{uSz:[Wm,Hm],uRings:prot?sstep(0.3,1.5,T):0,uTc:TCAP,uZ0:zones[0],uZ1:zones[1],uZs:zones[1]*1.6,uAvg:avg});
 gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,noiseTex);gl.uniform1i(U(groundP,'uNoise'),0);
 gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,imgTex);gl.uniform1i(U(groundP,'uImg'),2);
 gl.activeTexture(gl.TEXTURE3);gl.bindTexture(gl.TEXTURE_2D,mapTex);gl.uniform1i(U(groundP,'uMap'),3);
 gl.bindVertexArray(postVao);gl.bindBuffer(gl.ARRAY_BUFFER,quadBuf);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);gl.vertexAttribDivisor(0,0);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
 const P=prot?PB:PA;
 gl.depthMask(false);gl.enable(gl.BLEND);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,noiseTex);
 const pc2={uVP:vp,uCamR:right,uCamU:up,uCam:pos,uT:T,uProt:0,uAsp:asp,uPy:proj[5],uResY:h,uOut:OUT,uSunCol:sunCol,uSkyAmb:skyAmb,uWind:wind,uWS:Math.max(1,Wm/450),uFI:FI_K};
 gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.useProgram(smokeP);setU(smokeP,pc2);gl.uniform1i(U(smokeP,'uNoise'),0);gl.bindVertexArray(P.smoke.vao);if(P.smoke.n&&!(DBG&1))gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,P.smoke.n);
 gl.blendFunc(gl.ONE,gl.ONE);gl.useProgram(fireP);setU(fireP,pc2);gl.uniform1i(U(fireP,'uNoise'),0);gl.bindVertexArray(P.fire.vao);if(P.fire.n&&!(DBG&2))gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,P.fire.n);
 gl.useProgram(emberP);setU(emberP,pc2);gl.bindVertexArray(P.emb.vao);if(P.emb.n&&!(DBG&4))gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,P.emb.n);
 gl.disable(gl.BLEND);gl.depthMask(true);gl.disable(gl.DEPTH_TEST);
 if(RT.ms){gl.bindFramebuffer(gl.READ_FRAMEBUFFER,RT.ms.f);gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER,RT.res.f);gl.blitFramebuffer(0,0,w,h,0,0,w,h,gl.COLOR_BUFFER_BIT,gl.NEAREST);}
 gl.bindVertexArray(postVao);const bl=RT.bl;
 gl.useProgram(brightP);gl.bindFramebuffer(gl.FRAMEBUFFER,bl[0].f);gl.viewport(0,0,bl[0].w,bl[0].h);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,RT.res.t);
 gl.uniform1i(U(brightP,'uTex'),0);setU(brightP,{uIn:1/OUT,uThr:1.3,uTx:[1/w,1/h]});drawQuad();
 gl.useProgram(downP);gl.uniform1i(U(downP,'uTex'),0);
 for(let i=1;i<bl.length;i++){gl.bindFramebuffer(gl.FRAMEBUFFER,bl[i].f);gl.viewport(0,0,bl[i].w,bl[i].h);gl.bindTexture(gl.TEXTURE_2D,bl[i-1].t);setU(downP,{uTx:[1/bl[i-1].w,1/bl[i-1].h]});drawQuad();}
 gl.useProgram(upP);gl.uniform1i(U(upP,'uTex'),0);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);
 for(let i=bl.length-1;i>0;i--){gl.bindFramebuffer(gl.FRAMEBUFFER,bl[i-1].f);gl.viewport(0,0,bl[i-1].w,bl[i-1].h);gl.bindTexture(gl.TEXTURE_2D,bl[i].t);setU(upP,{uTx:[1/bl[i].w,1/bl[i].h]});drawQuad();}
 gl.disable(gl.BLEND);
 gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,w,h);gl.useProgram(compP);
 gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,RT.res.t);gl.uniform1i(U(compP,'uHdr'),0);
 gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,bl[0].t);gl.uniform1i(U(compP,'uBloom'),1);
 setU(compP,{uIn:1/OUT,uExp:0.95,uBloomK:0.45,uFade:T<0.5?1-T/0.5:0,uGr:(T*60)%97});drawQuad();
 // homes label
 const hp=[hw[0],8,hw[2]];const c=[vp[0]*hp[0]+vp[4]*hp[1]+vp[8]*hp[2]+vp[12],vp[1]*hp[0]+vp[5]*hp[1]+vp[9]*hp[2]+vp[13],0,vp[3]*hp[0]+vp[7]*hp[1]+vp[11]*hp[2]+vp[15]];
 if(c[3]>0){hmEl.style.left=((c[0]/c[3]*.5+.5)*cv.clientWidth)+'px';hmEl.style.top=((1-(c[1]/c[3]*.5+.5))*cv.clientHeight)+'px';hmEl.style.opacity=T>0.5?1:0;}
 caption();}
function tick(ts){if(!alive)return;const dt=last?Math.min((ts-last)/1000,0.1):0;last=ts;
 if(playing){t+=dt;if(t>=DUR){if(autoB&&scen===0){autoB=false;setScen(1);}else{t=DUR;playing=false;agEl.style.display='block';}}}
 render();raf=requestAnimationFrame(tick);}
if(opts.still){t=opts.t||0;render();}else raf=requestAnimationFrame(tick);
return{close,renderAt:(tt,s)=>{if(s!==undefined)scen=s;t=tt;render();},info:{gw,gh,reaches,impactA,cells:PA.fire.n,dir:dv}};}
window.MFSim={open:run};
})();
