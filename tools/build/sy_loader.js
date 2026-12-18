(function(){var M=window.__MF;
function has(k){return M.K.indexOf(k)>-1||k==='pick'}
function write(h){h=h.replace(/@@DATA(\d)@@/g,function(_,i){return M.I[+i]});document.open();document.write(h);document.close();try{window.scrollTo(0,0)}catch(e){}}
function wait(k,err){var b=document.body||document.documentElement;var c='position:fixed;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;background:#08130e;color:#eef6f0;font:600 17px system-ui,sans-serif;text-align:center;padding:24px;z-index:2147483647';
 var d=document.getElementById('mfLoad');if(!d){d=document.createElement('div');d.id='mfLoad';b.appendChild(d)}d.style.cssText=c;
 d.innerHTML=err?'<div style="font-size:40px">📶</div><div>Connection problem · בעיית חיבור · مشكلة اتصال</div><button style="padding:14px 26px;border:0;border-radius:14px;background:#ffc23d;color:#111;font:800 17px system-ui">↻</button>':'<div style="width:44px;height:44px;border-radius:50%;border:4px solid rgba(255,255,255,.15);border-top-color:#3ee08a;animation:mfsp .8s linear infinite"></div><style>@keyframes mfsp{to{transform:rotate(360deg)}}</style><div style="opacity:.7;letter-spacing:2px;font-size:12px">MODERN FOREST</div>';
 if(err)d.querySelector('button').onclick=function(){window.__mfShow(k)}}
function get(k){if(M.H[k])return Promise.resolve(M.H[k]);if(!M.P)M.P={};if(!M.P[k])M.P[k]=fetch('v/'+k+'.html?b='+M.B).then(function(r){if(!r.ok)throw new Error(r.status);return r.text()}).then(function(t){M.H[k]=t;return t},function(e){delete M.P[k];throw e});return M.P[k]}
window.__mfShow=function(k){if(!has(k))k='pick';if(M.H[k]){write(M.H[k]);return}wait(k,false);get(k).then(write,function(){wait(k,true)})};
window.__mfPrefetch=function(k){if(has(k)&&k!=='pick')get(k).catch(function(){})};
window.__mfBoot=function(l){try{localStorage.setItem('mf_lang',l)}catch(e){}window.__mfCur=l;window.__mfShow(l)};
window.__mfLang=function(){try{localStorage.removeItem('mf_lang')}catch(e){}window.__mfShow('pick')};
var l=null;try{l=localStorage.getItem('mf_lang')}catch(e){}try{var q=/[?&]v=([a-z]{2,4})/.exec(location.search);if(q&&has(q[1]))l=q[1]}catch(e){}
if(l&&has(l)&&l!=='pick')window.__mfBoot(l);else window.__mfShow('pick');
if('serviceWorker' in navigator&&/^https?:$/.test(location.protocol))try{navigator.serviceWorker.register('sw.js').catch(function(){})}catch(e){}
})();
