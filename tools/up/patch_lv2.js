
/* ===== reliability v2: offline banner + unsaved-report guard ===== */
try{(function(){const DE=document.documentElement;if(DE.__mfLv2)return;DE.__mfLv2=1;
const T={he:'אין חיבור לאינטרנט – הניתוח יחזור לפעול כשהחיבור יחזור',ar:'لا يوجد اتصال بالإنترنت – سيعود التحليل للعمل عند عودة الاتصال',en:'No internet connection – analysis will work again once you are back online',es:'Sin conexión a internet – el análisis volverá a funcionar cuando recupere la conexión',pt:'Sem ligação à internet – a análise volta a funcionar quando a ligação voltar',fr:'Pas de connexion internet – l’analyse fonctionnera à nouveau dès le retour de la connexion',it:'Nessuna connessione internet – l’analisi tornerà a funzionare quando la connessione sarà ripristinata',de:'Keine Internetverbindung – die Analyse funktioniert wieder, sobald Sie online sind',hr:'Nema internetske veze – analiza će ponovno raditi kad se veza vrati',tr:'İnternet bağlantısı yok – bağlantı geri geldiğinde analiz yeniden çalışacak',el:'Δεν υπάρχει σύνδεση στο διαδίκτυο – η ανάλυση θα λειτουργήσει ξανά μόλις επανέλθει η σύνδεση',ka:'ინტერნეტთან კავშირი არ არის – ანალიზი კავშირის აღდგენისთანავე იმუშავებს',ja:'インターネットに接続されていません – 接続が戻ると分析を再開できます',ko:'인터넷에 연결되어 있지 않습니다 – 연결되면 분석이 다시 작동합니다',ru:'Нет подключения к интернету – анализ снова заработает, когда связь восстановится'};
const L=({il:'ar',ma:'ar',sa:'ar'})[MFV]||MFV;const msg=T[L]||T.en;const rtl=['he','ar'].includes(L);
function bar(){let b=document.getElementById('mfOff');if(navigator.onLine){b&&b.remove();return}if(b)return;b=document.createElement('div');b.id='mfOff';b.dir=rtl?'rtl':'ltr';b.setAttribute('role','status');
 b.style.cssText='position:fixed;left:10px;right:10px;bottom:calc(74px + env(safe-area-inset-bottom,0px));z-index:2147482000;padding:11px 14px;border-radius:14px;background:#3a1c0c;border:1px solid #ff9d4d;color:#ffe2c9;font:600 14px/1.45 inherit;font-family:inherit;box-shadow:0 8px 24px rgba(0,0,0,.45);text-align:center';
 b.textContent='📶 '+msg;document.body.appendChild(b)}
addEventListener('online',bar);addEventListener('offline',bar);setTimeout(bar,800);
/* warn before leaving while a fresh report is on screen and was not exported */
let saved=false;document.addEventListener('click',e=>{const t=e.target&&e.target.closest&&e.target.closest('#mfxPdf,#mfxCard,#dlRep');if(t)saved=true},true);
addEventListener('beforeunload',e=>{try{const R=document.getElementById('results');if(!saved&&S&&S.ai&&R&&!R.hidden){e.preventDefault();e.returnValue='';return ''}}catch(_){}});
})()}catch(e){console.warn(e)}
