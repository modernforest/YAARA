window.__calls=[];
window.claude={use:async(n)=>{if(n==='sample'){const f=async(p,o)=>{window.__calls.push(p.slice(0,60));await new Promise(r=>setTimeout(r,300));
 if(/scale bar/.test(p))return{text:'{"found":true,"meters":50,"p1":[0.0333,0.954],"p2":[0.1167,0.954],"label":"50 m"}'};
 if(/"edge"/.test(p))return{text:JSON.stringify({edge:[[0.07,0.36],[0.6,0.36],[0.6,0.9],[0.07,0.9]],risk:7,riskWhy:'密なマツ林が住宅に接している',summary:'森林に接する東側で危険度が高い。',biomass:'高',species:'アカマツ',actions:[{x:0.6,y:0.5,type:'間伐',priority:'必須',urgency:'緊急',when:'11月〜1月',text:'住宅から26 m以内のマツを間伐',cost:'¥800,000',owner:'不明'}],milestones:[{name:'第1段階',items:['草と枝条の除去'],cost:'¥150,000',time:'1か月'}],totalCost:'¥2,400,000',fillSite:{x:0.1,y:0.9,text:'入口'},questions:[],dangerSide:{dir:'E',why:'東側に森林が連続し、上り斜面'},constraints:[{kind:'narrowRoad',x:0.62,y:0.4,why:'東側の急斜面'},{kind:'noWater',x:0.62,y:0.8,why:'岩盤'},{kind:'bogus',x:0.5,y:0.5}]})};
 return{text:'{}'}};f.limits=async()=>({images:7});return f}
 if(n==='downloads')return{save:async(o)=>{window.__saved=(window.__saved||[]).concat([o.filename]);const r=new FileReader();r.onload=()=>{window.__blob=r.result};r.readAsDataURL(o.data)}};throw 0}};

/* older tests: skip the report-type screen */
try{if(!localStorage.getItem('mf_lead'))localStorage.setItem('mf_lead','{"k":"x","n":"Test"}')}catch(e){}
