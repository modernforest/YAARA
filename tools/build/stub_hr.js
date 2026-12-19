window.__calls=[];
window.claude={use:async(n)=>{if(n==='sample'){const f=async(p,o)=>{window.__calls.push(p.slice(0,60));await new Promise(r=>setTimeout(r,300));
 if(/scale bar/.test(p))return{text:'{"found":true,"meters":50,"p1":[0.0333,0.954],"p2":[0.1167,0.954],"label":"50 m"}'};
 if(/"edge"/.test(p))return{text:JSON.stringify({edge:[[0.07,0.36],[0.6,0.36],[0.6,0.9],[0.07,0.9]],risk:7,riskWhy:'Gusta borova šuma naslonjena na kuće',summary:'Visok rizik na istočnoj strani prema šumi.',biomass:'Visoka',species:'Alepski bor',actions:[{x:0.6,y:0.5,type:'Prorjeđivanje',priority:'Obavezno',urgency:'Hitno',when:'stu–sij',text:'Prorijediti borove unutar 26 m od kuća',cost:'€6.000',owner:'Nepoznato'}],milestones:[{name:'Faza 1',items:['Uklanjanje trave i granja'],cost:'€1.200',time:'1 mjesec'}],totalCost:'€18.000',fillSite:{x:0.1,y:0.9,text:'ulaz'},questions:[],dangerSide:{dir:'E',why:'Neprekinuta šuma na istoku, uzbrdo'},constraints:[{kind:'narrowRoad',x:0.62,y:0.4,why:'Strma padina na istoku'},{kind:'noWater',x:0.62,y:0.8,why:'Kamenito tlo'},{kind:'bogus',x:0.5,y:0.5}]})};
 return{text:'{}'}};f.limits=async()=>({images:7});return f}
 if(n==='downloads')return{save:async(o)=>{window.__saved=(window.__saved||[]).concat([o.filename]);const r=new FileReader();r.onload=()=>{window.__blob=r.result};r.readAsDataURL(o.data)}};throw 0}};

/* older tests: skip the report-type screen */
try{if(!localStorage.getItem('mf_lead'))localStorage.setItem('mf_lead','{"k":"x","n":"Test"}')}catch(e){}
