window.__calls=[];
window.claude={use:async(n)=>{if(n==='sample'){const f=async(p,o)=>{window.__calls.push(p.slice(0,60));await new Promise(r=>setTimeout(r,300));
 if(/scale bar/.test(p))return{text:'{"found":true,"meters":50,"p1":[0.0333,0.954],"p2":[0.1167,0.954],"label":"50 m"}'};
 if(/"edge"/.test(p))return{text:JSON.stringify({edge:[[0.07,0.36],[0.6,0.36],[0.6,0.9],[0.07,0.9]],risk:7,riskWhy:'Dense pines touch the homes',summary:'Test summary',biomass:'High',species:'Aleppo pine',actions:[{x:0.6,y:0.5,type:'Thinning',priority:'Must',urgency:'Urgent',when:'Oct–Mar',text:'Thin pines',cost:'$5,000',owner:'Unknown'}],milestones:[{name:'Phase 1',items:['Clear grass'],cost:'$1,000',time:'1 month'}],totalCost:'$10,000',fillSite:{x:0.1,y:0.9,text:'entrance'},questions:[],dangerSide:{dir:'E',why:'Forest continuous to the east, uphill'},constraints:[{kind:'narrowRoad',x:0.62,y:0.4,why:'Steep slope east'},{kind:'noWater',x:0.62,y:0.8,why:'Rocky ground'},{kind:'bogus',x:0.5,y:0.5}]})};
 return{text:'{}'}};f.limits=async()=>({images:7});return f}
 if(n==='downloads')return{save:async(o)=>{window.__saved=(window.__saved||[]).concat([o.filename]);const r=new FileReader();r.onload=()=>{window.__blob=r.result};r.readAsDataURL(o.data)}};throw 0}};

/* older tests: skip the report-type screen */
try{if(!localStorage.getItem('mf_lead'))localStorage.setItem('mf_lead','{"k":"x","n":"Test"}')}catch(e){}
