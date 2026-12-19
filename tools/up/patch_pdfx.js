/* MF report front matter: cover + contents/action-summary page, prepended to the framed PDF pages (patch_card.js) */
(function(){if(window.__mfPdfFront)return;
const T={en:['Contents','Action summary','Priority','Action','When','Page'],he:['תוכן עניינים','סיכום הפעולות','עדיפות','פעולה','מתי','עמוד'],
 ar:['المحتويات','ملخص الإجراءات','الأولوية','الإجراء','متى','صفحة'],es:['Índice','Resumen de acciones','Prioridad','Acción','Cuándo','Página'],
 pt:['Índice','Resumo das ações','Prioridade','Ação','Quando','Página'],fr:['Sommaire','Synthèse des actions','Priorité','Action','Quand','Page'],
 it:['Indice','Sintesi delle azioni','Priorità','Azione','Quando','Pagina'],de:['Inhalt','Maßnahmen im Überblick','Priorität','Maßnahme','Wann','Seite'],
 el:['Περιεχόμενα','Σύνοψη ενεργειών','Προτεραιότητα','Ενέργεια','Πότε','Σελίδα'],ru:['Содержание','Сводка мер','Приоритет','Мера','Когда','Стр.'],
 tr:['İçindekiler','Eylem özeti','Öncelik','Eylem','Ne zaman','Sayfa'],hr:['Sadržaj','Pregled mjera','Prioritet','Mjera','Kada','Stranica'],
 ka:['სარჩევი','ღონისძიებების შეჯამება','პრიორიტეტი','ღონისძიება','როდის','გვერდი'],ja:['目次','対策の概要','優先度','対策','時期','ページ'],ko:['목차','조치 요약','우선순위','조치','시기','페이지']};
const F=(w,s)=>`${w} ${s}px Heebo,Cairo,"Noto Sans Georgian","Hiragino Sans","Noto Sans JP","Noto Sans KR","Open Sans",system-ui,sans-serif`;
const q=s=>document.querySelector(s),tx=s=>{const e=q(s);return e?e.textContent.replace(/\s+/g,' ').trim():''};
function wrapL(x,t,w){const cj=/[\u3040-\u9fff\uac00-\ud7af]/.test(t);const parts=cj?[...t]:t.split(' ');const out=[];let cur='';
 for(const p of parts){const n=cur?(cj?cur+p:cur+' '+p):p;if(x.measureText(n).width>w&&cur){out.push(cur);cur=p}else cur=n}if(cur)out.push(cur);return out}
function fit(x,t,w){if(x.measureText(t).width<=w)return t;while(t.length>1&&x.measureText(t+'…').width>w)t=t.slice(0,-1);return t+'…'}
window.__mfPdfFront=function(c,W,ph,B,DT){try{DT=DT||{};
 const lang=(document.documentElement.lang||'en').slice(0,2),L=T[lang]||T.en,rtl=document.documentElement.dir==='rtl'||/^(he|ar)/.test(lang);
 const acts=(DT.acts||[]).slice(0,16);
 const m=Math.round(W*.065),X=v=>rtl?W-v:v,AL=a=>rtl?(a==='left'?'right':a==='right'?'left':a):a;
 const mk=()=>{const k=document.createElement('canvas');k.width=W;k.height=ph;const x=k.getContext('2d');x.direction=rtl?'rtl':'ltr';return[k,x]};
 /* ---------- cover ---------- */
 const [cv,x]=mk();x.fillStyle='#08140e';x.fillRect(0,0,W,ph);
 const img=q('#cv'),ih=Math.round(ph*.55);
 if(img&&img.width>10){const s=Math.max(W/img.width,ih/img.height),dw=img.width*s,dh=img.height*s;x.save();x.beginPath();x.rect(0,0,W,ih);x.clip();x.drawImage(img,(W-dw)/2,(ih-dh)/2,dw,dh);x.restore()}
 let g=x.createLinearGradient(0,ih*.35,0,ih+2);g.addColorStop(0,'rgba(8,20,14,0)');g.addColorStop(1,'rgba(8,20,14,1)');x.fillStyle=g;x.fillRect(0,0,W,ih+2);
 g=x.createLinearGradient(0,0,0,ih*.3);g.addColorStop(0,'rgba(8,20,14,.75)');g.addColorStop(1,'rgba(8,20,14,0)');x.fillStyle=g;x.fillRect(0,0,W,ih*.3);
 const ld=q('#mfLgD'),ls=Math.round(W*.1);
 if(ld&&ld.complete&&ld.naturalWidth){const lh=Math.round(W*.15),lw=ld.naturalWidth*lh/ld.naturalHeight;x.drawImage(ld,rtl?W-m-lw:m,m,lw,lh)}
 let y=ih+Math.round(W*.02);x.fillStyle='#ff8a3d';x.fillRect(rtl?W-m-90:m,y,90,8);y+=Math.round(W*.07);
 x.fillStyle='#fff';x.font=F(800,Math.round(W*.05));const tl=wrapL(x,tx('#results .sheet .hd b')||document.title,W-2*m);tl.slice(0,3).forEach(l=>{x.fillText(l,X(m),y);y+=Math.round(W*.06)});
 x.fillStyle='#b8c8bd';x.font=F(500,Math.round(W*.02));wrapL(x,tx('#results .sheet .hd span'),W-2*m).slice(0,2).forEach(l=>{x.fillText(l,X(m),y);y+=Math.round(W*.03)});
 /* key figures */
 const kp=[[tx('#mfxSum .v small'),((tx('#mfxSum .g .n').match(/\d+/)||[''])[0]+' / 100'),tx('#mfxSum .v b')],[tx('#mfxSum .cs .l'),tx('#mfxSum .cs .vv'),''],[tx('#results .gauge b').replace(/\d+\s*\/\s*10/,'').trim(),((tx('#results .gauge b').match(/\d+\s*\/\s*10/)||[''])[0]),'']].filter(k=>k[1]&&k[1].trim()!=='/ 100'&&k[0]);
 y+=Math.round(W*.025);const n=kp.length||1,gap=Math.round(W*.02),bw=(W-2*m-gap*(n-1))/n,bh=Math.round(W*.15);
 kp.forEach((k,i)=>{const bx=rtl?W-m-(i+1)*bw-i*gap:m+i*(bw+gap);x.fillStyle='rgba(255,255,255,.06)';x.strokeStyle='rgba(255,255,255,.14)';x.lineWidth=2;
   x.beginPath();x.roundRect?x.roundRect(bx,y,bw,bh,22):x.rect(bx,y,bw,bh);x.fill();x.stroke();
   const cx=rtl?bx+bw-24:bx+24;x.textAlign=AL('left');x.fillStyle='#a7b7ac';x.font=F(700,Math.round(W*.0145));x.fillText(fit(x,k[0],bw-48),cx,y+Math.round(W*.04));
   x.fillStyle=i===0?'#ffc24a':'#fff';x.font=F(800,Math.round(W*.034));x.fillText(/^[\d\s\/$€.,]+$/.test(k[1])?'\u2066'+k[1]+'\u2069':fit(x,k[1],bw-48),cx,y+Math.round(W*.088));
   if(k[2]){x.fillStyle='#d9e3dc';x.font=F(600,Math.round(W*.0145));x.fillText(fit(x,k[2],bw-48),cx,y+Math.round(W*.124))}});
 y+=bh+Math.round(W*.05);
 const SR=window.__MFSRC;if(SR&&SR.docs){const ds=SR.docs.filter(d=>SR.cites.some(c2=>c2.doc===d.id));if(ds.length){x.textAlign=AL('left');
   x.fillStyle='#ffc24a';x.font=F(800,Math.round(W*.016));x.fillText(SR.L.basis,X(m),y);y+=Math.round(W*.03);x.fillStyle='#d9e3dc';x.font=F(500,Math.round(W*.0165));
   ds.slice(0,5).forEach(d=>{wrapL(x,'▪ '+d.title+(d.secondary?' – '+SR.L.second:''),W-2*m).slice(0,2).forEach(l=>{if(y<ph-m*1.6){x.fillText(l,X(m),y);y+=Math.round(W*.025)}})})}}
 x.fillStyle='rgba(255,255,255,.12)';x.fillRect(m,ph-m*1.2,W-2*m,2);x.fillStyle='#7f9487';x.font=F(600,Math.round(W*.013));x.textAlign=AL('left');
 x.fillText(tx('.mfx-ai')||'',X(m),ph-m*.7,W-2*m);
 /* ---------- contents + action summary ---------- */
 const [tc,y2]=mk();const z=y2;z.fillStyle='#fff';z.fillRect(0,0,W,ph);
 const head=(t,yy)=>{z.fillStyle='#ff7a32';z.fillRect(rtl?W-m-8:m,yy-Math.round(W*.032),8,Math.round(W*.04));z.fillStyle='#0b3d2a';z.font=F(800,Math.round(W*.034));z.textAlign=AL('left');z.fillText(t,X(m+26),yy);return yy+Math.round(W*.04)};
 let yy=m+Math.round(W*.05);yy=head(L[0],yy);
 const heads=(window.__mfHeads||[]).filter((h,i,a)=>h[0]&&!/[:：]\s*[\d$€₪]/.test(h[0])&&a.findIndex(o=>o[0]===h[0])===i).slice(0,14);
 z.font=F(500,Math.round(W*.0165));
 heads.forEach(([t,hy])=>{const pg=B.filter(b=>b<=hy).length+2;z.fillStyle='#1d2a23';z.textAlign=AL('left');const tt=fit(z,t,W-2*m-140);z.fillText(tt,X(m),yy);
   const tw=z.measureText(tt).width;z.fillStyle='#b6c2bb';const d0=m+tw+14,d1=W-m-70;for(let dx=d0;dx<d1;dx+=12)z.fillRect(X(dx)-(rtl?3:0),yy-5,3,3);
   z.fillStyle='#0b3d2a';z.font=F(800,Math.round(W*.0165));z.textAlign=AL('right');z.fillText(String(pg),X(W-m),yy);z.font=F(500,Math.round(W*.0165));yy+=Math.round(W*.034)});
 if(acts.length){yy+=Math.round(W*.03);yy=head(L[1],yy)+6;
   const cols=rtl?[W-m,W-m-60,W-m-60-Math.round(W*.2),m+Math.round(W*.2)]:[m,m+60,m+60+Math.round(W*.2),W-m-Math.round(W*.2)];
   const rh=Math.round(W*.046);z.fillStyle='#0b3d2a';z.fillRect(m,yy-rh*.7,W-2*m,rh);z.fillStyle='#fff';z.font=F(700,Math.round(W*.0155));z.textAlign=AL('left');
   ['#',L[2],L[3],L[4]].forEach((h,i)=>z.fillText(h,cols[i]+(rtl?-14:14),yy));yy+=rh;
   const p1=DT.p1,p2=DT.p2;
   acts.forEach((a,i)=>{if(yy>ph-m)return;if(i%2===0){z.fillStyle='#f3f6f4';z.fillRect(m,yy-rh*.7,W-2*m,rh)}
     const pr=String(a.priority||''),lv=pr&&(pr===p1||/^(must|urgent|חובה|דחוף)/i.test(pr))?1:pr&&(pr===p2||/^(should|important|רצוי|חשוב)/i.test(pr))?2:3,pc=lv===1?'#e5483f':lv===2?'#e09a2a':'#2f9e66';
     z.fillStyle='#1d2a23';z.font=F(800,Math.round(W*.0155));z.textAlign=AL('left');z.fillText(String(i+1),cols[0]+(rtl?-14:14),yy);
     z.fillStyle=pc;z.beginPath();z.arc(cols[1]+(rtl?-20:20),yy-7,8,0,7);z.fill();z.fillStyle='#1d2a23';z.font=F(600,Math.round(W*.0155));
     z.fillText(fit(z,pr,Math.round(W*.2)-60),cols[1]+(rtl?-36:36),yy);
     z.font=F(500,Math.round(W*.0155));z.fillText(fit(z,(a.type?a.type+' – ':'')+(a.text||''),Math.abs(cols[3]-cols[2])-30),cols[2]+(rtl?-14:14),yy);
     z.fillStyle='#55645b';z.fillText(fit(z,String(a.when||''),Math.round(W*.2)-24),cols[3]+(rtl?-14:14),yy);yy+=rh});
 }
 return[cv,tc]}catch(e){return[]}};
})();
