/* mfx share card + survey-sheet PDF (direction B) */
const MFC=({he:{btn:'כרטיס שיתוף',sub:'תוכנית הגנה מאש · טיוטה',of:'מוכנות מתוך 100',by:'הוכן ב־',date:'תאריך',ft:'גיליון סקר'},
en:{btn:'Share card',sub:'Fire protection plan · draft',of:'readiness out of 100',by:'Prepared with',date:'Date',ft:'SURVEY SHEET'},
ar:{btn:'بطاقة مشاركة',sub:'خطة حماية من الحرائق · مسودة',of:'الجاهزية من 100',by:'أُعدّ بواسطة',date:'التاريخ',ft:'ورقة مسح'},
es:{btn:'Tarjeta para compartir',sub:'Plan de protección contra incendios · borrador',of:'preparación sobre 100',by:'Preparado con',date:'Fecha',ft:'HOJA DE RELEVAMIENTO'},
pt:{btn:'Cartão para partilhar',sub:'Plano de proteção contra incêndios · rascunho',of:'prontidão em 100',by:'Preparado com',date:'Data',ft:'FOLHA DE LEVANTAMENTO'},
ka:{btn:'გასაზიარებელი ბარათი',sub:'ხანძრისგან დაცვის გეგმა · პროექტი',of:'მზადყოფნა 100-დან',by:'მომზადებულია',date:'თარიღი',ft:'კვლევის ფურცელი'},ja:{btn:'カードを共有',sub:'林野火災防護計画 · 下書き',of:'備え /100',by:'作成',date:'日付',ft:'調査シート'},hr:{"btn": "Podijeli karticu", "sub": "Plan zaštite od požara · nacrt", "of": "pripremljenost od 100", "by": "Izrađeno uz", "date": "Datum", "ft": "OBRAZAC OBILASKA"},ko:{"btn": "카드 공유", "sub": "산불 방호 계획 · 초안", "of": "대비 /100", "by": "작성", "date": "날짜", "ft": "조사표"},fr:{"btn": "Partager la fiche", "sub": "Plan de protection incendie · projet", "of": "préparation sur 100", "by": "Établi avec", "date": "Date", "ft": "FICHE DE VISITE"},tr:{"btn": "Kartı paylaş", "sub": "Yangın koruma planı · taslak", "of": "100 üzerinden hazırlık", "by": "Hazırlayan", "date": "Tarih", "ft": "SAHA FORMU"},de:{"btn": "Karte teilen", "sub": "Waldbrandschutzplan · Entwurf", "of": "Vorsorge von 100", "by": "Erstellt mit", "date": "Datum", "ft": "ERHEBUNGSBOGEN"},it:{"btn": "Condividi la scheda", "sub": "Piano antincendio · bozza", "of": "preparazione su 100", "by": "Preparato con", "date": "Data", "ft": "SCHEDA DI SOPRALLUOGO"},el:{"btn": "Κοινοποίηση κάρτας", "sub": "Σχέδιο πυροπροστασίας · προσχέδιο", "of": "ετοιμότητα στα 100", "by": "Σύνταξη με", "date": "Ημερομηνία", "ft": "ΦΥΛΛΟ ΑΥΤΟΨΙΑΣ"},
ru:{btn:'Карточка для отправки',sub:'План защиты от пожаров · черновик',of:'готовность из 100',by:'Подготовлено в',date:'Дата',ft:'ЛИСТ ОБСЛЕДОВАНИЯ'}})[{il:'ar',ma:'ar',sa:'ar'}[MFV]||MFV]||null;
const mfcDate=()=>{const d=new Date();return String(d.getDate()).padStart(2,'0')+'.'+String(d.getMonth()+1).padStart(2,'0')+'.'+d.getFullYear()};
const MFCF=(w,s)=>`${w} ${s}px Heebo,Cairo,"Noto Sans Georgian","Open Sans",system-ui,sans-serif`;
function mfcWrap(x,t,X,y,w,lh,max){const ws=String(t||'').split(/\s+/);let l='',n=0;for(const q of ws){const tt=l?l+' '+q:q;if(x.measureText(tt).width>w&&l){x.fillText(l,X,y);y+=lh;l=q;if(++n>=max-1){l=l+'…';break}}else l=tt}if(l){x.fillText(l,X,y);y+=lh}return y}
function mfcNeat(x,X,Y,W,H){x.strokeStyle='#0f2a3a';x.lineWidth=3;x.strokeRect(X,Y,W,H);x.lineWidth=1.2;x.strokeRect(X-9,Y-9,W+18,H+18);
  x.lineWidth=1.2;for(let i=1;i<10;i++){const tx=X+W*i/10,ty=Y+H*i/10;x.beginPath();x.moveTo(tx,Y-9);x.lineTo(tx,Y);x.moveTo(tx,Y+H);x.lineTo(tx,Y+H+9);x.moveTo(X-9,ty);x.lineTo(X,ty);x.moveTo(X+W,ty);x.lineTo(X+W+9,ty);x.stroke()}}
async function mfxCard(){if(!MFC)return;const b=$('mfxCard'),t=b.textContent;b.disabled=true;
  try{const W=1080,H=1350,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');const R=MFRTL,a=S.ai||{},sc=mfxScore();
    x.fillStyle='#f2f6f3';x.fillRect(0,0,W,H);x.fillStyle='#fff';x.fillRect(40,40,W-80,H-80);mfcNeat(x,40,40,W-80,H-80);
    const mx=56,my=56,mw=W-112,mh=760,src=$('cv');x.save();x.beginPath();x.rect(mx,my,mw,mh);x.clip();x.fillStyle="#0f2a3a";x.fillRect(mx,my,mw,mh);
    if(src&&src.width){const k=Math.min(mw/src.width,mh/src.height),dw=src.width*k,dh=src.height*k;x.drawImage(src,mx+(mw-dw)/2,my+(mh-dh)/2,dw,dh)}x.restore();
    x.strokeStyle='#0f2a3a';x.lineWidth=2;x.strokeRect(mx,my,mw,mh);
    if(sc!=null){const bw=250,bh=170,bx=R?mx+mw-bw-22:mx+22,by=my+22;x.fillStyle='#fff';x.fillRect(bx,by,bw,bh);x.lineWidth=2.5;x.strokeRect(bx,by,bw,bh);
      x.fillStyle=sc>=70?'#2f6b3f':sc>=45?'#b77d10':'#e5391b';x.textAlign='center';x.font=MFCF(800,104);x.fillText(String(sc),bx+bw/2,by+112);x.fillStyle='#0f2a3a';x.font=MFCF(700,24);x.fillText(MFC.of,bx+bw/2,by+150)}
    const ds=a.dangerSide;if(ds&&ds.dir){let dd=String(ds.dir).toUpperCase().replace(/[^NSEW]/g,'');if(dd.length===3)dd=dd.slice(1);const i=['N','NE','E','SE','S','SW','W','NW'].indexOf(dd);const lab='🔥 '+MFX.danger+': '+(i>=0?MFX.dirs[i]:ds.dir);
      x.font=MFCF(800,32);const tw=x.measureText(lab).width+44,px=R?mx+22:mx+mw-tw-22,py=my+22;x.fillStyle='#e5391b';x.fillRect(px,py,tw,58);x.fillStyle='#fff';x.textAlign='center';x.fillText(lab,px+tw/2,py+40)}
    x.fillStyle='#0f2a3a';x.fillRect(40,my+mh+16,W-80,3);
    const colW=250,sx=R?56+colW:56,tx=R?W-80:sx+28,tw2=W-56-colW-80;x.direction=R?'rtl':'ltr';x.textAlign=R?'right':'left';
    let y=my+mh+92;x.font=MFCF(800,62);x.fillStyle='#0f2a3a';y=mfcWrap(x,(S.town||'').trim()||'—',tx,y,tw2,66,2);x.font=MFCF(600,30);x.fillStyle='#5b6f78';x.fillText(MFC.sub,tx,y);y+=58;
    const acts=(a.actions||[]).slice(0,3);x.font=MFCF(600,30);acts.forEach((q,i)=>{x.fillStyle=i<2?'#e5391b':'#d99a1e';const dx=R?tx+6:tx-6;x.beginPath();x.arc(R?tx-4:tx+4,y-10,9,0,7);x.fill();x.fillStyle='#0f2a3a';y=mfcWrap(x,q.text||q.type||'',R?tx-28:tx+28,y,tw2-30,40,2)+6});
    const lx=R?56:W-56-colW,ly=my+mh+19;x.fillStyle='#0f2a3a';x.fillRect(R?lx+colW:lx,ly,3,H-40-ly);x.textAlign='center';x.direction='ltr';const cx=lx+colW/2;
    x.font=MFCF(600,22);x.fillStyle='#5b6f78';x.fillText(MFC.date,cx,ly+60);x.font=MFCF(800,30);x.fillStyle='#0f2a3a';x.fillText(mfcDate(),cx,ly+98);
    const lg=document.querySelector('.plate img,.top img');if(lg&&lg.complete&&lg.naturalWidth){const s=Math.min(150/lg.naturalWidth,110/lg.naturalHeight);x.drawImage(lg,cx-lg.naturalWidth*s/2,ly+130,lg.naturalWidth*s,lg.naturalHeight*s)}
    x.font=MFCF(600,22);x.fillStyle='#5b6f78';x.fillText(MFC.by,cx,ly+290);x.font=MFCF(800,30);x.fillStyle='#0f2a3a';x.fillText('Modern Forest',cx,ly+326);
    const blob=await new Promise(r=>c.toBlob(r,'image/png'));await mfxDeliver(blob,`Modern-Forest-${(S.town||'card').replace(/[^\p{L}\p{N}]+/gu,'-')}.png`,'image/png')}catch(e){console.warn(e)}finally{b.disabled=false;b.textContent=t}}
{const MR=mfxResults;mfxResults=function(){MR.apply(this,arguments);try{const row=$('redraw')&&$('redraw').parentElement;if(MFC&&row&&!$('mfxCard')){const p=$('mfxPdf');(p||row.firstChild)?(p||row.firstChild).insertAdjacentHTML(p?'afterend':'beforebegin',`<button class="btn" id="mfxCard">🖼 ${esc(MFC.btn)}</button>`):row.insertAdjacentHTML('beforeend',`<button class="btn" id="mfxCard">🖼 ${esc(MFC.btn)}</button>`);$('mfxCard').onclick=mfxCard}}catch(e){console.warn(e)}}}
/* survey-sheet PDF pages: neatline frame, ticks, footer */
mfxPdfBlob=(function(OLD){return async function(c){if(!MFC)return OLD(c);const W=c.width,PH0=841.89,PW0=595.28,ph=Math.round(W*PH0/PW0),m=Math.round(W*.055),fh=Math.round(W*.035),s=(W-2*m)/W,innerH=ph-2*m-fh,sh=Math.floor(innerH/s);
  /* page breaks fall on a uniform pixel row (between lines), never through text */
  const cx=c.getContext('2d'),B=[0];{let y=0;while(y+sh<c.height){let end=y+sh;const band=Math.round(sh*.22),t0=end-band;let cut=end;
    try{const d=cx.getImageData(0,t0,W,band).data;for(let r=band-1;r>=0;r--){const o=r*W*4;let ok=true;const R0=d[o+Math.round(W*.02)*4],G0=d[o+Math.round(W*.02)*4+1],B0=d[o+Math.round(W*.02)*4+2];
      for(let px=Math.round(W*.02);px<W*.98;px+=3){const k=o+px*4;if(Math.abs(d[k]-R0)+Math.abs(d[k+1]-G0)+Math.abs(d[k+2]-B0)>24){ok=false;break}}if(ok){cut=t0+r;break}}}catch(_){}
    B.push(cut);y=cut}}
  const N0=B.length,FR=(window.__mfPdfFront&&window.__mfPdfFront(c,W,ph,B,{acts:(typeof S!=='undefined'&&S.ai&&S.ai.actions)||[],p1:typeof P1!=='undefined'?P1:null,p2:typeof P2!=='undefined'?P2:null}))||[],NF=FR.length,N=N0;
  const big=document.createElement('canvas');big.width=W;big.height=ph*(N+NF);const x=big.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,W,big.height);FR.forEach((f,k)=>x.drawImage(f,0,k*ph));
  for(let i=0;i<N;i++){const y=B[i],h=Math.min((i+1<N?B[i+1]:c.height)-y,sh),oy=(i+NF)*ph;x.drawImage(c,0,y,W,h,m,oy+m,W*s,h*s);x.save();x.translate(0,oy);mfcNeat(x,m-8,m-8,W-2*m+16,innerH+16);
    x.fillStyle='#0f2a3a';x.font=MFCF(700,Math.round(W*.016));x.direction='ltr';x.textAlign='left';x.fillText('MODERN FOREST · '+MFC.ft,m-8,m+innerH+fh*.95);x.textAlign='right';x.fillText((i+1+NF)+' / '+(N+NF)+'  ·  '+mfcDate(),W-m+8,m+innerH+fh*.95);x.restore()}
  return OLD(big)}})(mfxPdfBlob);
