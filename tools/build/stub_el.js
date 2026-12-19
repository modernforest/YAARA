window.__calls=[];
window.claude={use:async(n)=>{if(n==='sample'){const f=async(p,o)=>{window.__calls.push(p.slice(0,60));await new Promise(r=>setTimeout(r,300));
 if(/scale bar/.test(p))return{text:'{"found":true,"meters":50,"p1":[0.0333,0.954],"p2":[0.1167,0.954],"label":"50 m"}'};
 if(/"edge"/.test(p))return{text:JSON.stringify({edge:[[0.07,0.36],[0.6,0.36],[0.6,0.9],[0.07,0.9]],risk:7,riskWhy:'Πυκνό πευκοδάσος ακουμπά στα σπίτια',summary:'Υψηλός κίνδυνος στην ανατολική πλευρά προς το δάσος.',biomass:'Υψηλή',species:'Χαλέπιος πεύκη',actions:[{x:0.6,y:0.5,type:'Αραίωση',priority:'Υποχρεωτικό',urgency:'Επείγον',when:'Νοέ–Ιαν',text:'Αραίωση πεύκων σε απόσταση 26 m από τα σπίτια',cost:'€6.000',owner:'Άγνωστο'}],milestones:[{name:'Φάση 1',items:['Απομάκρυνση χόρτων και κλαδεμάτων'],cost:'€1.200',time:'1 μήνας'}],totalCost:'€18.000',fillSite:{x:0.1,y:0.9,text:'είσοδος'},questions:[],dangerSide:{dir:'E',why:'Συνεχές δάσος ανατολικά, ανηφορική κλίση'},constraints:[{kind:'narrowRoad',x:0.62,y:0.4,why:'Απότομη κλίση ανατολικά'},{kind:'noWater',x:0.62,y:0.8,why:'Βραχώδες έδαφος'},{kind:'bogus',x:0.5,y:0.5}]})};
 return{text:'{}'}};f.limits=async()=>({images:7});return f}
 if(n==='downloads')return{save:async(o)=>{window.__saved=(window.__saved||[]).concat([o.filename]);const r=new FileReader();r.onload=()=>{window.__blob=r.result};r.readAsDataURL(o.data)}};throw 0}};

/* older tests: skip the report-type screen */
try{if(!localStorage.getItem('mf_lead'))localStorage.setItem('mf_lead','{"k":"x","n":"Test"}')}catch(e){}
