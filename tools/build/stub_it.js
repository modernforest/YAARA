window.__calls=[];
window.claude={use:async(n)=>{if(n==='sample'){const f=async(p,o)=>{window.__calls.push(p.slice(0,60));await new Promise(r=>setTimeout(r,300));
 if(/scale bar/.test(p))return{text:'{"found":true,"meters":50,"p1":[0.0333,0.954],"p2":[0.1167,0.954],"label":"50 m"}'};
 if(/"edge"/.test(p))return{text:JSON.stringify({edge:[[0.07,0.36],[0.6,0.36],[0.6,0.9],[0.07,0.9]],risk:7,riskWhy:'Pineta fitta a ridosso delle case',summary:'Rischio alto sul lato est verso il bosco.',biomass:'Alta',species:'Pino d’Aleppo',actions:[{x:0.6,y:0.5,type:'Diradamento',priority:'Obbligatorio',urgency:'Urgente',when:'nov–gen',text:'Diradare i pini entro 26 m dalle case',cost:'€6.000',owner:'Sconosciuto'}],milestones:[{name:'Fase 1',items:['Rimozione di erba e ramaglie'],cost:'€1.200',time:'1 mese'}],totalCost:'€18.000',fillSite:{x:0.1,y:0.9,text:'ingresso'},questions:[],dangerSide:{dir:'E',why:'Bosco continuo a est, in salita'},constraints:[{kind:'narrowRoad',x:0.62,y:0.4,why:'Pendio ripido a est'},{kind:'noWater',x:0.62,y:0.8,why:'Terreno roccioso'},{kind:'bogus',x:0.5,y:0.5}]})};
 return{text:'{}'}};f.limits=async()=>({images:7});return f}
 if(n==='downloads')return{save:async(o)=>{window.__saved=(window.__saved||[]).concat([o.filename]);const r=new FileReader();r.onload=()=>{window.__blob=r.result};r.readAsDataURL(o.data)}};throw 0}};

/* older tests: skip the report-type screen */
try{if(!localStorage.getItem('mf_lead'))localStorage.setItem('mf_lead','{"k":"x","n":"Test"}')}catch(e){}
