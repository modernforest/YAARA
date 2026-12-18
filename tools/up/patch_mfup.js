/* ===== MF UPGRADE LAYER v1 ===== */
(function(){
var D=document,L=(D.documentElement.lang||'en').slice(0,2);
var T={
he:['מצב יום','מצב לילה','בוצע','{d} מתוך {n} פעולות בוצעו','הדפסה / שמירה כ־PDF'],
en:['Day mode','Night mode','Done','{d} of {n} actions done','Print / save as PDF'],
ar:['وضع النهار','وضع الليل','تم','تم تنفيذ {d} من {n} إجراءات','طباعة / حفظ PDF'],
es:['Modo día','Modo noche','Hecho','{d} de {n} acciones hechas','Imprimir / guardar PDF'],
pt:['Modo dia','Modo noite','Feito','{d} de {n} ações feitas','Imprimir / guardar PDF'],
ka:['დღის რეჟიმი','ღამის რეჟიმი','შესრულდა','შესრულდა {d} / {n} ქმედება','ბეჭდვა / PDF'],
ru:['Дневной режим','Ночной режим','Сделано','Выполнено {d} из {n} действий','Печать / PDF'],
ja:['昼モード','夜モード','完了','{n}件中{d}件完了','印刷 / PDF保存'],
el:['Λειτουργία ημέρας','Λειτουργία νύχτας','Έγινε','{d} από {n} ενέργειες ολοκληρώθηκαν','Εκτύπωση / PDF'],
it:['Modalità giorno','Modalità notte','Fatto','{d} di {n} azioni fatte','Stampa / salva PDF'],
de:['Tagmodus','Nachtmodus','Erledigt','{d} von {n} Maßnahmen erledigt','Drucken / als PDF'],
tr:['Gündüz modu','Gece modu','Yapıldı','{n} işlemden {d} tanesi yapıldı','Yazdır / PDF'],
fr:['Mode jour','Mode nuit','Fait','{d} sur {n} actions faites','Imprimer / PDF'],
ko:['주간 모드','야간 모드','완료','{n}개 중 {d}개 완료','인쇄 / PDF 저장'],
hr:['Dnevni način','Noćni način','Gotovo','Gotovo {d} od {n} radnji','Ispis / PDF']
}[L]||null;if(!T)T=['Day mode','Night mode','Done','{d} of {n} actions done','Print / save as PDF'];
function get(k){try{return localStorage.getItem(k)}catch(e){return null}}
function set(k,v){try{localStorage.setItem(k,v)}catch(e){}}
var SUN='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
var MOON='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z"/></svg>';
/* day / night */
var day=get('mf_day')==='1';
function applyDay(){D.documentElement.classList.toggle('mfday',day);var b=D.getElementById('mfDay');if(b){b.innerHTML=(day?MOON:SUN)+'<span>'+(day?T[1]:T[0])+'</span>';b.setAttribute('aria-pressed',day?'true':'false');b.title=b.ariaLabel=day?T[1]:T[0]}
  var m=D.querySelector('meta[name=theme-color]');if(m)m.content=day?'#f4f7f5':'#0b3d2a'}
function bar(){var nm=D.querySelector('.top .id .nm');if(!nm||D.getElementById('mfDay'))return;var w=D.createElement('div');w.className='mfbar';
  var lg=nm.querySelector('.lgsw');if(lg)w.appendChild(lg);
  var b=D.createElement('button');b.type='button';b.id='mfDay';b.onclick=function(){day=!day;set('mf_day',day?'1':'0');applyDay()};w.appendChild(b);nm.appendChild(w);applyDay()}
/* action tracker on the full plan */
function town(){try{return (typeof S!=='undefined'&&S.town)||''}catch(e){return ''}}
function track(){var R=D.getElementById('results');if(!R||R.hidden)return;
  var ul=null,secs=R.querySelectorAll('.sec');for(var i=0;i<secs.length;i++){var u=secs[i].querySelector('ul.acts');if(u&&u.querySelector('.pin')){ul=u;break}}
  if(!ul||ul.closest('.pwb')||ul.dataset.mf)return;ul.dataset.mf='1';
  var key='mf_done:'+(D.querySelector('.sheet .hd b')||{}).textContent;var st={};try{st=JSON.parse(get(key)||'{}')||{}}catch(e){}
  var lis=[].slice.call(ul.children).filter(function(li){return li.tagName==='LI'});
  var pg=D.createElement('div');pg.className='mfprog';pg.innerHTML='<b></b><div><i></i></div>';ul.parentNode.insertBefore(pg,ul);
  function upd(){var d=lis.filter(function(li){return li.classList.contains('mfok')}).length;pg.querySelector('b').textContent=T[3].replace('{d}',d).replace('{n}',lis.length);pg.querySelector('i').style.width=(lis.length?d*100/lis.length:0)+'%'}
  lis.forEach(function(li){var t=(li.querySelector('div')||li).textContent.replace(/\s+/g,' ').trim().slice(0,80);
    var lb=D.createElement('label');lb.className='mfdone';var cb=D.createElement('input');cb.type='checkbox';cb.checked=!!st[t];
    lb.appendChild(cb);lb.appendChild(D.createTextNode(T[2]));li.appendChild(lb);li.classList.toggle('mfok',cb.checked);
    cb.onchange=function(){li.classList.toggle('mfok',cb.checked);if(cb.checked)st[t]=Date.now();else delete st[t];set(key,JSON.stringify(st));upd()}});
  upd();
}
function boot(){bar();track();var R=D.getElementById('results');if(R)new MutationObserver(function(){track()}).observe(R,{childList:true,subtree:false,attributes:true,attributeFilter:['hidden']})}
applyDay();if(D.readyState==='loading')D.addEventListener('DOMContentLoaded',boot);else boot();
})();
