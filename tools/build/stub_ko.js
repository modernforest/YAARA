window.__calls=[];
window.claude={use:async(n)=>{if(n==='sample'){const f=async(p,o)=>{window.__calls.push(p.slice(0,60));await new Promise(r=>setTimeout(r,300));
 if(/scale bar/.test(p))return{text:'{"found":true,"meters":50,"p1":[0.0333,0.954],"p2":[0.1167,0.954],"label":"50 m"}'};
 if(/"edge"/.test(p))return{text:JSON.stringify({edge:[[0.07,0.36],[0.6,0.36],[0.6,0.9],[0.07,0.9]],risk:7,riskWhy:'빽빽한 소나무 숲이 주택에 붙어 있음',summary:'숲과 맞닿은 동쪽의 위험이 높습니다.',biomass:'높음',species:'소나무',actions:[{x:0.6,y:0.5,type:'솎아베기',priority:'필수',urgency:'긴급',when:'11월~1월',text:'주택 26 m 안의 소나무 솎아베기',cost:'₩8,000,000',owner:'알 수 없음'}],milestones:[{name:'1단계',items:['풀과 잔가지 제거'],cost:'₩1,500,000',time:'1개월'}],totalCost:'₩24,000,000',fillSite:{x:0.1,y:0.9,text:'입구'},questions:[],dangerSide:{dir:'E',why:'동쪽으로 숲이 이어진 오르막'},constraints:[{kind:'narrowRoad',x:0.62,y:0.4,why:'동쪽 급경사'},{kind:'noWater',x:0.62,y:0.8,why:'암반'},{kind:'bogus',x:0.5,y:0.5}]})};
 return{text:'{}'}};f.limits=async()=>({images:7});return f}
 if(n==='downloads')return{save:async(o)=>{window.__saved=(window.__saved||[]).concat([o.filename]);const r=new FileReader();r.onload=()=>{window.__blob=r.result};r.readAsDataURL(o.data)}};throw 0}};

/* older tests: skip the report-type screen */
try{if(!localStorage.getItem('mf_lead'))localStorage.setItem('mf_lead','{"k":"x","n":"Test"}')}catch(e){}
