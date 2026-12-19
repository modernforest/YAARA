/* Modern Forest · יערה app2 · PDF report: A4 pages drawn on canvas, written as a plain PDF 1.4 (no libraries, works offline) */
(function(){
'use strict';
const U=window.UI,E=window.ENG,C=window.YD.C,S=E.S;
const PW=1240,PH=1754,M=90,F='Plex,Arial,sans-serif';
const L2R=t=>String(t||'').replace(/\d[\d,.\/]*(?:\s*[–-]\s*\d[\d,.\/]*)?/g,m=>'\u2066'+m+'\u2069');
function wrap(x,t,X,y,w,lh){const words=L2R(t).split(/\s+/);let line='';for(const wd of words){const tst=line?line+' '+wd:wd;if(x.measureText(tst).width>w&&line){x.fillText(line,X,y);y+=lh;line=wd}else line=tst}if(line){x.fillText(line,X,y);y+=lh}return y}
function linesOf(x,t,w){const words=String(t||'').split(/\s+/);let n=0,line='';for(const wd of words){const tst=line?line+' '+wd:wd;if(x.measureText(tst).width>w&&line){n++;line=wd}else line=tst}return n+(line?1:0)}
const loadImg=src=>new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=src});

async function pages(){const T=U.planTier(),a=S.ai||{},sc=E.score(),logo=await loadImg('img/logo_light.webp');const out=[];let c,x,y;
  const isPad=s=>/רחבת כיבוי/.test(String(s||''));
  const page=()=>{c=document.createElement('canvas');c.width=PW;c.height=PH;x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,PW,PH);x.direction='rtl';x.textAlign='right';
    x.fillStyle='#FF6B2C';x.fillRect(0,0,PW,10);if(logo)x.drawImage(logo,M-10,34,170,170*logo.naturalHeight/logo.naturalWidth);
    x.fillStyle='#1C130E';x.font=`700 40px ${F}`;x.fillText((!S.demo&&window.V3A&&V3A.pdfTitle&&V3A.pdfTitle())||('תוכנית הגנה מאש – '+(S.town||'היישוב')),PW-M,82);x.fillStyle='#6B5A4C';x.font=`400 24px ${F}`;x.fillText((S.demo?'יישוב הדגמה · נתונים להמחשה · ':'')+(S.date||new Date().toLocaleDateString('he-IL')),PW-M,120);
    x.strokeStyle='#EADFD3';x.lineWidth=2;x.beginPath();x.moveTo(M,150);x.lineTo(PW-M,150);x.stroke();y=200;out.push(c)};
  const foot=()=>{const up=(!S.demo&&window.MFV3&&MFV3.forLine())?46:0;x.fillStyle='#8A7A6C';x.font=`400 19px ${F}`;x.textAlign='center';x.fillText(C.company.line+' · '+U.MAIL,PW/2,PH-60-up);x.fillText('עמוד '+out.length,PW/2,PH-32-up);x.textAlign='right'};
  const need=h=>{if(y+h>PH-110){foot();page()}};
  const h2=t=>{y+=24;need(80);x.fillStyle='#E2531A';x.font=`700 34px ${F}`;x.fillText(t,PW-M,y);y+=50};
  const para=(t,sz=24,col='#3A2C22',w=PW-2*M,X=PW-M)=>{x.font=`400 ${sz}px ${F}`;need(linesOf(x,t,w)*sz*1.5);x.fillStyle=col;y=wrap(x,t,X,y,w,sz*1.5)};
  page();
  /* map */
  const mc=document.createElement('canvas');E.render(mc,false,{});const mw=PW-2*M,mh=Math.min(820,mw*S.H/S.W),mw2=mh*S.W/S.H;x.drawImage(mc,(PW-mw2)/2,y,mw2,mh);y+=mh+50;
  x.font=`700 30px ${F}`;x.fillStyle='#1C130E';x.fillText(`מדד מוכנות: ${sc??'–'}/100   ·   סיכון: ${a.risk??'–'}/10   ·   ברזי כיבוי במעטפת: ${S.hyd.length}`,PW-M,y);y+=50;
  if(a.summary)para(a.summary,25);
  para('מקרא: כתום – רצועה פנימית 26 מ׳ · חום – דרך היקפית 6 מ׳ · צהוב – רצועה חיצונית 50 מ׳ · כחול – ברז כיבוי',21,'#6B5A4C');
  if(T==='free'){y+=20;para('הפעולות, סדר העבודה והמקורות הרשמיים נמצאים בתקציר ובדוח המלא.',24,'#E2531A')}
  else{
    const acts=(a.actions||[]).filter(t=>T==='full'||!isPad(t.text));h2('סדר העבודה');
    para('קודם קווי חיץ לפי רמת הסיכון – מהאזור עם הכי הרבה ביומסה, ומהעבודה הזולה. רשת המים היא אבן הדרך האחרונה. קו חיץ לא עוצר אש: הוא מאט אותה כדי שאפשר יהיה להשתלט עליה.',22,'#6B5A4C');y+=10;
    acts.forEach((t,k)=>{need(200);x.fillStyle='#FF6B2C';x.beginPath();x.arc(PW-M-22,y-10,22,0,7);x.fill();x.fillStyle='#fff';x.font=`700 24px ${F}`;x.textAlign='center';x.fillText(k+1,PW-M-22,y-2);x.textAlign='right';
      x.fillStyle='#1C130E';x.font=`700 25px ${F}`;x.fillText([t.type,t.priority,t.urgency==='דחוף'?'דחוף':''].filter(Boolean).join(' · '),PW-M-60,y);y+=38;
      para(t.text,23,'#2A1E16',PW-2*M-60,PW-M-60);para([t.cost&&'עלות: '+t.cost,t.when&&'מתי: '+t.when,t.owner&&'אחראי: '+t.owner].filter(Boolean).join('   ·   '),20,'#6B5A4C',PW-2*M-60,PW-M-60);
      if(t.alt&&T==='full')para('חלופה: '+t.alt,20,'#1E8E55',PW-2*M-60,PW-M-60);
      const ct=E.cite(t);para(ct?'מקור: '+ct.ref+' – ״'+String(ct.c.quote).replace(/^"|"$/g,'')+'״':'מקור: '+window.YD.SRC.L.founder,19,'#8A430C',PW-2*M-60,PW-M-60);y+=18});
    if(T==='full'&&(a.milestones||[]).length){h2('אבני דרך ותקציב');a.milestones.forEach(m=>{need(90);x.fillStyle='#1C130E';x.font=`700 25px ${F}`;x.fillText(L2R(m.name+(m.cost?' · '+m.cost:'')+(m.time?' · '+m.time:'')),PW-M,y);y+=36;(m.items||[]).forEach(it=>para('• '+it,22,'#3A2C22'));y+=10});if(a.totalCost)para('סה״כ משוער: '+a.totalCost,25,'#1C130E')}
    if(T==='full'){const cs=E.cons();if(cs.length){h2(C.mfx.alt_t);cs.forEach(k=>{para(C.mfx['k_'+k.kind]+': '+C.mfx['s_'+k.kind],22)})}}
    h2('המסמכים שעליהם נשען הניתוח');E.basisDocs().forEach(d=>para('• '+d.short,21,'#3A2C22'))}
  y+=20;para(C.mfx.ailabel+' '+C.summaryCard.ft+' אין בתוכנית הבטחה שהאש לא תגיע או שלא ייגרם נזק. '+C.mfx.indep,19,'#8A7A6C');foot();return out}

async function pdfBlob(cs){const enc=new TextEncoder();const parts=[];let len=0;const offs=[];const push=b=>{if(typeof b==='string')b=enc.encode(b);parts.push(b);len+=b.length};
  const jpgs=await Promise.all(cs.map(c=>new Promise(r=>c.toBlob(b=>b.arrayBuffer().then(ab=>r(new Uint8Array(ab))),'image/jpeg',.86))));
  const n=cs.length,pw=595.28,ph=841.89;push('%PDF-1.4\n%\xE2\xE3\xCF\xD3\n');const obj=(id,body)=>{offs[id]=len;push(id+' 0 obj\n');body();push('\nendobj\n')};
  obj(1,()=>push('<< /Type /Catalog /Pages 2 0 R >>'));obj(2,()=>push(`<< /Type /Pages /Count ${n} /Kids [${cs.map((_,k)=>(3+k*3)+' 0 R').join(' ')}] >>`));
  cs.forEach((c,k)=>{const p=3+k*3,im=p+1,ct=p+2,cmd=`q ${pw} 0 0 ${ph} 0 0 cm /I Do Q`;
    obj(p,()=>push(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pw} ${ph}] /Resources << /XObject << /I ${im} 0 R >> >> /Contents ${ct} 0 R >>`));
    obj(im,()=>{push(`<< /Type /XObject /Subtype /Image /Width ${c.width} /Height ${c.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpgs[k].length} >>\nstream\n`);push(jpgs[k]);push('\nendstream')});
    obj(ct,()=>push(`<< /Length ${cmd.length} >>\nstream\n${cmd}\nendstream`))});
  const xref=len,N=3+n*3;push(`xref\n0 ${N}\n0000000000 65535 f \n`);for(let k=1;k<N;k++)push(String(offs[k]).padStart(10,'0')+' 00000 n \n');push(`trailer\n<< /Size ${N} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`);
  return new Blob(parts,{type:'application/pdf'})}

U.pdf=async btn=>{const old=btn&&btn.innerHTML;if(btn){btn.disabled=true;btn.innerHTML='<span class="spin"></span>מכינים את הדוח…'}
  try{await document.fonts.ready;const cs=await pages();const blob=await pdfBlob(cs);const name=`Modern-Forest-${(S.town||'plan').replace(/\s+/g,'-')}.pdf`;const file=new File([blob],name,{type:'application/pdf'});U._lastPdf=blob;
    if(navigator.canShare&&navigator.canShare({files:[file]})){try{await navigator.share({files:[file],title:'תוכנית הגנה מאש – '+(S.town||'')});return}catch(e){if(e.name==='AbortError')return}}
    const u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000);U.toast('הדוח נשמר')}
  catch(e){U.toast('לא הצלחתי להכין את הדוח. נסו שוב')}finally{if(btn){btn.disabled=false;btn.innerHTML=old}}};
U._pdfPages=pages;U._pdfBlob=pdfBlob;
})();
