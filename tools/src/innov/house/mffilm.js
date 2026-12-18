(function(){"use strict";
const MF_FILM_STR={"he": {"rtl": 1, "c": [["08:40 · יום שרב קיצוני", "בית צמוד יער. בוקר רגיל."], ["", "שריפה פורצת ביער הסמוך. נראה שאין סיבה לדאגה"], ["רוח חזקה · מדרון", "האש מטפסת במדרון. בעלייה היא מהירה יותר"], ["לפני חזית האש", "ספוטים (גיצים) יגיעו לבית שלכם הרבה לפני השריפה – לפעמים ממרחק של יותר מ־1.5 ק״מ"], ["נקודות תורפה", "עלים במרזב, ברושים צמודים לקירות הבית, דק עץ וערימת עצים"], ["", "האש או הספוטים (גיצים): אחד מהם ישרוף את הבית"], ["רצועת הגנה · אזור 1", "בלי צמחייה דליקה ליד קירות הבית"], ["רצועת הגנה · אזור 2", "דילול עצים והרמת נוף עד כ־2/3 מגובה העץ"], ["", "האש מגיעה לקו החיץ, קצב התפשטותה יורד וניתן להשתלט עליה"], ["", "ספוטים (גיצים) נוחתים על משטח נקי ונכבים"]], "mid": ["אותו בית. אותה שריפה.", "הפעם עם רצועת הגנה מתוכננת"], "z": ["אזור 1", "אזור 2"], "tag": "מומחים להגנה מאש לנכסים גובלי יער ולשטחים מיוערים", "p2": "מרחק מהשריפה לא מגן. ספוטים (גיצים) מגיעים לבית הרבה לפני השריפה – לפעמים ממרחק של יותר מ־1.5 ק״מ. רצועת הגנה לא נותנת הבטחה, אבל היא משנה את התמונה.", "again": "▶ צפה שוב", "load": "טוען הדמיה…", "nogl": "המכשיר לא תומך בהדמיה תלת־ממדית."}, "en": {"rtl": 0, "c": [["08:40 · Extreme heatwave day", "A house next to the forest. An ordinary morning."], ["", "A fire breaks out far away. Nothing to worry about, it seems"], ["Strong wind · Slope", "The fire climbs the slope. Uphill it moves faster"], ["Ahead of the front", "Embers reach your home long before the fire does – sometimes from more than 1.5 km away"], ["Weak points", "Leaves in the gutter, cypresses against the wall, a wooden deck and a woodpile"], ["", "The fire or the embers: one of them will burn the house"], ["Defensible zone · Zone 1", "Nothing flammable next to the walls"], ["Defensible zone · Zone 2", "Trees thinned, lower branches pruned"], ["", "At the fuel break the fire spreads more slowly and can be brought under control"], ["", "Embers land on clean ground and die out"]], "mid": ["Same house. Same fire.", "This time with a planned defensible zone"], "z": ["Zone 1", "Zone 2"], "tag": "Fire protection experts for forest-adjacent properties and woodland", "p2": "Distance from the fire does not protect you. Embers reach a home long before the fire – sometimes from more than 1.5 km away. A defensible zone is no guarantee, but it changes the picture.", "again": "▶ Watch again", "load": "Loading simulation…", "nogl": "This device does not support 3D simulation."}, "ar": {"rtl": 1, "c": [["08:40 · يوم حرّ شديد", "بيت بجوار الغابة. صباح عادي."], ["", "حريق يندلع بعيدًا. يبدو أنه لا داعي للقلق"], ["رياح قوية · منحدر", "النار تصعد المنحدر، وفي الصعود تكون أسرع"], ["قبل جبهة النار", "تصل الجمرات إلى بيتكم قبل الحريق بوقت طويل – أحيانًا من مسافة تزيد على 1.5 كم"], ["نقاط ضعف", "أوراق في المزراب، سرو ملاصق للجدار، سطح خشبي وكومة حطب"], ["", "النار أو الجمرات: إحداهما ستحرق البيت"], ["نطاق الحماية · المنطقة 1", "لا نباتات قابلة للاشتعال بجوار الجدران"], ["نطاق الحماية · المنطقة 2", "تخفيف الأشجار وتقليم الأغصان السفلية"], ["", "عند نطاق الحماية يتباطأ انتشار النار ويمكن السيطرة عليها"], ["", "الجمرات تسقط على أرض نظيفة وتنطفئ"]], "mid": ["البيت نفسه. الحريق نفسه.", "هذه المرة مع نطاق حماية مخطَّط"], "z": ["المنطقة 1", "المنطقة 2"], "tag": "خبراء الحماية من الحرائق للعقارات المجاورة للغابات والمناطق المشجّرة", "p2": "البُعد عن الحريق لا يحمي. تصل الجمرات إلى البيوت قبل الحريق بوقت طويل – أحيانًا من أكثر من 1.5 كم. نطاق الحماية ليس ضمانًا، لكنه يغيّر الصورة.", "again": "▶ شاهد مرة أخرى", "load": "جارٍ تحميل المحاكاة…", "nogl": "هذا الجهاز لا يدعم المحاكاة ثلاثية الأبعاد."}, "es": {"rtl": 0, "c": [["08:40 · Día de calor extremo", "Una casa junto al bosque. Una mañana normal."], ["", "Se declara un incendio lejos. Parece que no hay de qué preocuparse"], ["Viento fuerte · Pendiente", "El fuego sube la ladera. Cuesta arriba avanza más rápido"], ["Por delante del frente", "Las pavesas llegan a tu casa mucho antes que el fuego, a veces desde más de 1,5 km"], ["Puntos débiles", "Hojas en el canalón, cipreses pegados a la pared, una tarima de madera y leña apilada"], ["", "El fuego o las pavesas: uno de los dos quemará la casa"], ["Franja de protección · Zona 1", "Nada inflamable junto a las paredes"], ["Franja de protección · Zona 2", "Árboles aclarados y ramas bajas podadas"], ["", "En la franja el fuego se propaga más despacio y se puede controlar"], ["", "Las pavesas caen sobre suelo limpio y se apagan"]], "mid": ["La misma casa. El mismo incendio.", "Esta vez con una franja de protección planificada"], "z": ["Zona 1", "Zona 2"], "tag": "Expertos en protección contra incendios para propiedades junto al bosque y zonas arboladas", "p2": "La distancia al incendio no te protege. Las pavesas llegan mucho antes que el fuego, a veces desde más de 1,5 km. Una franja de protección no es una garantía, pero cambia el panorama.", "again": "▶ Ver de nuevo", "load": "Cargando simulación…", "nogl": "Este dispositivo no admite la simulación 3D."}, "pt": {"rtl": 0, "c": [["08:40 · Dia de calor extremo", "Uma casa junto à floresta. Uma manhã normal."], ["", "Deflagra um incêndio ao longe. Parece não haver motivo para preocupação"], ["Vento forte · Encosta", "O fogo sobe a encosta. A subir, avança mais depressa"], ["À frente das chamas", "As projeções chegam à sua casa muito antes do fogo – por vezes a mais de 1,5 km"], ["Pontos fracos", "Folhas na caleira, ciprestes encostados à parede, um deck de madeira e lenha empilhada"], ["", "O fogo ou as projeções: um deles vai queimar a casa"], ["Faixa de proteção · Zona 1", "Nada inflamável junto às paredes"], ["Faixa de proteção · Zona 2", "Árvores desbastadas e ramos baixos podados"], ["", "Na faixa o fogo propaga-se mais devagar e pode ser controlado"], ["", "As projeções caem em solo limpo e apagam-se"]], "mid": ["A mesma casa. O mesmo incêndio.", "Desta vez com uma faixa de proteção planeada"], "z": ["Zona 1", "Zona 2"], "tag": "Especialistas em proteção contra incêndios para propriedades junto à floresta e áreas arborizadas", "p2": "A distância ao incêndio não protege. As projeções chegam muito antes do fogo – por vezes a mais de 1,5 km. Uma faixa de proteção não é garantia, mas muda o cenário.", "again": "▶ Ver de novo", "load": "A carregar simulação…", "nogl": "Este dispositivo não suporta a simulação 3D."}, "ru": {"rtl": 0, "c": [["08:40 · День аномальной жары", "Дом у леса. Обычное утро."], ["", "Пожар вспыхивает далеко. Кажется, волноваться не о чем"], ["Сильный ветер · Склон", "Огонь поднимается по склону. Вверх он идёт быстрее"], ["Впереди фронта", "Угли долетят до вашего дома задолго до огня – иногда с расстояния более 1,5 км"], ["Слабые места", "Листья в водостоке, кипарисы у стены, деревянный настил и поленница"], ["", "Огонь или угли: что-то одно сожжёт дом"], ["Защитная полоса · Зона 1", "Ничего горючего у стен"], ["Защитная полоса · Зона 2", "Деревья прорежены, нижние ветви обрезаны"], ["", "У защитной полосы огонь распространяется медленнее, и его можно взять под контроль"], ["", "Угли падают на чистую землю и гаснут"]], "mid": ["Тот же дом. Тот же пожар.", "На этот раз с продуманной защитной полосой"], "z": ["Зона 1", "Зона 2"], "tag": "Специалисты по защите от пожаров для участков у леса и лесных территорий", "p2": "Расстояние до пожара не защищает. Угли долетают задолго до огня – иногда с расстояния более 1,5 км. Защитная полоса не даёт гарантий, но меняет картину.", "again": "▶ Смотреть снова", "load": "Загрузка симуляции…", "nogl": "Это устройство не поддерживает 3D-симуляцию."}, "ka": {"rtl": 0, "c": [["08:40 · უკიდურესი სიცხის დღე", "სახლი ტყის პირას. ჩვეულებრივი დილა."], ["", "ხანძარი შორს ჩნდება. თითქოს სანერვიულო არაფერია"], ["ძლიერი ქარი · ფერდობი", "ცეცხლი ფერდობზე ადის. აღმართზე უფრო სწრაფად მოძრაობს"], ["ცეცხლის წინ", "ნაპერწკლები თქვენს სახლამდე ცეცხლზე ბევრად ადრე მიაღწევს – ზოგჯერ 1,5 კმ-ზე მეტი მანძილიდან"], ["სუსტი წერტილები", "ფოთლები წყალსადინარში, კედელთან მიდგმული კვიპაროსები, ხის ტერასა და შეშის გროვა"], ["", "ცეცხლი ან ნაპერწკლები: ერთ-ერთი სახლს დაწვავს"], ["დამცავი ზოლი · ზონა 1", "კედლებთან არაფერი წვადი"], ["დამცავი ზოლი · ზონა 2", "ხეები გამოხშირულია, ქვედა ტოტები შეჭრილია"], ["", "დამცავ ზოლთან ცეცხლის გავრცელება ნელდება და მისი კონტროლი შესაძლებელია"], ["", "ნაპერწკლები სუფთა მიწაზე ეცემა და ქრება"]], "mid": ["იგივე სახლი. იგივე ხანძარი.", "ამჯერად დაგეგმილი დამცავი ზოლით"], "z": ["ზონა 1", "ზონა 2"], "tag": "ხანძრისგან დაცვის ექსპერტები ტყის მიმდებარე საკუთრებისა და ტყიანი ტერიტორიებისთვის", "p2": "ხანძრიდან მანძილი არ გიცავთ. ნაპერწკლები ცეცხლზე ბევრად ადრე აღწევს – ზოგჯერ 1,5 კმ-ზე მეტი მანძილიდან. დამცავი ზოლი გარანტია არ არის, მაგრამ სურათს ცვლის.", "again": "▶ კვლავ ნახვა", "load": "სიმულაცია იტვირთება…", "nogl": "ეს მოწყობილობა 3D სიმულაციას არ უჭერს მხარს."}, "ja": {"rtl": 0, "c": [["08:40 · 記録的な猛暑の日", "森のそばの家。いつもの朝。"], ["", "遠くで火災が発生。心配はなさそうに見える"], ["強風 · 斜面", "火は斜面を駆け上がる。上り坂では速く進む"], ["延焼の前線より先に", "火の粉は火よりずっと前に家に届く――1.5 km以上先から届くこともある"], ["弱点", "雨どいの落ち葉、壁際の針葉樹、木製デッキ、薪の山"], ["", "火か火の粉か:どちらかが家を燃やす"], ["防御空間 · ゾーン1", "壁のそばに燃えるものがない"], ["防御空間 · ゾーン2", "間伐し、下枝を打った"], ["", "防火帯で延焼が遅くなり、火を制御できるようになる"], ["", "火の粉はきれいな地面に落ちて消える"]], "mid": ["同じ家。同じ火災。", "今回は計画された防御空間がある"], "z": ["ゾーン1", "ゾーン2"], "p2": "火災からの距離はあなたを守りません。火の粉は火よりずっと前に家に届きます――1.5 km以上先から届くこともあります。防御空間は保証ではありませんが、状況を変えます。", "tag": "森林に隣接する資産と森林のための林野火災防護の専門家", "again": "▶ もう一度見る", "load": "シミュレーションを読み込み中…", "nogl": "この端末は3Dシミュレーションに対応していません。"}};


window.MFFilm={open:function(opts){opts=opts||{};
 if(document.getElementById('mffilm'))return;
 const st=document.createElement('style');st.id='mffilm_css';st.textContent="\n#mffilm{position:fixed;inset:0;z-index:2147483300;margin:0;background:#000;overflow:hidden;font-family:\"Heebo\",\"Rubik\",system-ui,-apple-system,\"Segoe UI\",Arial,sans-serif;color:#f4f1ea;-webkit-user-select:none;user-select:none}\n#mffilm canvas{position:fixed;inset:0;width:100%;height:100%;display:block;touch-action:none}\n#mff_end{position:fixed;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;text-align:center;z-index:5;opacity:0;pointer-events:none;transition:opacity .9s;padding:24px}\n#mff_end.on{opacity:1;pointer-events:auto}\n#mff_end .lg{font-size:clamp(28px,8vw,52px);font-weight:800;letter-spacing:.5px;direction:ltr}\n#mff_end .lg i{font-style:normal;color:#ffd400}\n#mff_end p{margin:0;font-size:clamp(15px,4vw,20px);color:#d9d4c6;max-width:560px;line-height:1.45}\n#mff_end button{margin-top:10px;font:inherit;font-weight:700;font-size:16px;border:0;border-radius:12px;padding:12px 22px;background:#ffd400;color:#121212}\n#mffilm .lbl{position:fixed;z-index:2;transform:translate(-50%,-120%);background:rgba(10,10,8,.7);border:1px solid #ffd400;color:#ffd400;font-weight:800;font-size:13px;padding:3px 8px;border-radius:6px;white-space:nowrap;opacity:0;transition:opacity .5s;pointer-events:none}\n#mff_bar{position:fixed;inset-inline:14px;bottom:calc(env(safe-area-inset-bottom,0px) + 12px);display:flex;align-items:center;gap:12px;z-index:6;direction:ltr}\n#mff_pp{width:40px;height:40px;border-radius:50%;border:0;background:rgba(10,12,11,.6);color:#fff;font-size:16px;-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px)}\n#mff_tl{flex:1;height:28px;position:relative;touch-action:none}\n#mff_tl:before{content:\"\";position:absolute;left:0;right:0;top:12px;height:4px;border-radius:2px;background:rgba(255,255,255,.22)}\n#mff_tl i{position:absolute;left:0;top:12px;height:4px;border-radius:2px;background:#ffd400;width:0}\n#mff_tl s{position:absolute;top:8px;width:2px;height:12px;background:rgba(255,255,255,.55);left:55%}\n#mff_load{position:fixed;inset:0;display:flex;align-items:center;justify-content:center;z-index:9;background:#000;font-size:15px;color:#bbb;transition:opacity .6s}\n#mff_load.off{opacity:0;pointer-events:none}\n#mffilm .mffx{position:absolute;top:calc(env(safe-area-inset-top,0px) + 10px);inset-inline-end:12px;width:40px;height:40px;border-radius:50%;border:0;background:rgba(0,0,0,.55);color:#fff;font-size:18px;z-index:10}#mffilm *{box-sizing:border-box}#mffilm canvas{position:absolute}#mffilm .lbl,#mffilm #mff_end,#mffilm #mff_bar,#mffilm #mff_load{position:absolute}";document.head.appendChild(st);
 const root=document.createElement('div');root.id='mffilm';root.innerHTML="<canvas id=\"mff_c\"></canvas>\n<div class=\"lbl\" id=\"mff_l10\"></div>\n<div class=\"lbl\" id=\"mff_l30\"></div>\n<div id=\"mff_end\">\n  <div class=\"lg\">Modern <i>Forest</i></div>\n  <p id=\"mff_eTag\"></p>\n  <p id=\"mff_eP2\"></p>\n  <button id=\"mff_again\"></button>\n</div>\n<div id=\"mff_bar\"><button id=\"mff_pp\" aria-label=\"pause\">\u275a\u275a</button><div id=\"mff_tl\"><i></i><s></s></div></div>\n<div id=\"mff_load\"></div><button class=\"mffx\" aria-label=\"close\">\u2715</button>";document.body.appendChild(root);
 let alive=true,raf=0;
 function close(){alive=false;cancelAnimationFrame(raf);try{const c=root.querySelector('canvas');const g=c&&c.getContext('webgl2');g&&g.getExtension('WEBGL_lose_context')&&g.getExtension('WEBGL_lose_context').loseContext()}catch(_){}root.remove();st.remove();opts.onClose&&opts.onClose();}
 root.querySelector('.mffx').onclick=close;
 (function(){

const Q=new URLSearchParams(opts.q||'');
const LANG=(Q.get('lang')||opts.lang||'he').slice(0,2);const STR=MF_FILM_STR[LANG]||MF_FILM_STR.he;const RTL=!!STR.rtl;
root.lang=LANG;root.dir=RTL?'rtl':'ltr';
document.getElementById('mff_load').textContent=STR.load;document.getElementById('mff_eTag').textContent=STR.tag;document.getElementById('mff_eP2').textContent=STR.p2;document.getElementById('mff_again').textContent=STR.again;
document.getElementById('mff_l10').textContent=STR.z[0];document.getElementById('mff_l30').textContent=STR.z[1];
const cv=document.getElementById('mff_c');
const gl=cv.getContext('webgl2',{antialias:false,alpha:false,depth:false,stencil:false,powerPreference:'high-performance',preserveDrawingBuffer:Q.has('still')});
const loadEl=document.getElementById('mff_load');
if(!gl){loadEl.textContent=STR.nogl;return;}
const HDR=!!gl.getExtension('EXT_color_buffer_float');
const OUT=HDR?1:0.25;
const LOWQ=Q.get('q')==='low';const DBG=parseInt(Q.get('dbg')||'0');

/* ---------- math ---------- */
const V3={sub:(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],add:(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],mul:(a,s)=>[a[0]*s,a[1]*s,a[2]*s],
 dot:(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],cross:(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],
 len:a=>Math.hypot(a[0],a[1],a[2]),norm:a=>{const l=Math.hypot(a[0],a[1],a[2])||1;return[a[0]/l,a[1]/l,a[2]/l]},lerp:(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t]};
function persp(fy,a,n,f){const t=1/Math.tan(fy/2);return new Float32Array([t/a,0,0,0,0,t,0,0,0,0,(f+n)/(n-f),-1,0,0,2*f*n/(n-f),0]);}
function ortho(l,r,b,t,n,f){return new Float32Array([2/(r-l),0,0,0,0,2/(t-b),0,0,0,0,-2/(f-n),0,-(r+l)/(r-l),-(t+b)/(t-b),-(f+n)/(f-n),1]);}
function lookAt(e,c,u){const z=V3.norm(V3.sub(e,c)),x=V3.norm(V3.cross(u,z)),y=V3.cross(z,x);
 return new Float32Array([x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-V3.dot(x,e),-V3.dot(y,e),-V3.dot(z,e),1]);}
function mmul(a,b){const r=new Float32Array(16);for(let c=0;c<4;c++)for(let i=0;i<4;i++){let s=0;for(let k=0;k<4;k++)s+=a[k*4+i]*b[c*4+k];r[c*4+i]=s;}return r;}
const clamp=(x,a,b)=>x<a?a:x>b?b:x, sstep=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t);}, mix=(a,b,t)=>a+(b-a)*t;

/* ---------- noise (JS) ---------- */
function hash2(i,j){let h=Math.imul(i,374761393)+Math.imul(j,668265263)|0;h=Math.imul(h^(h>>>13),1274126177);return((h^(h>>>16))>>>0)/4294967295;}
function vn(x,z){const i=Math.floor(x),j=Math.floor(z),fx=x-i,fz=z-j,u=fx*fx*(3-2*fx),v=fz*fz*(3-2*fz);
 const a=hash2(i,j),b=hash2(i+1,j),c=hash2(i,j+1),d=hash2(i+1,j+1);return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v;}
function fbm(x,z){let s=0,a=.5,f=1;for(let k=0;k<5;k++){s+=a*vn(x*f+k*17.3,z*f-k*9.1);f*=2.03;a*=.5;}return s/0.97;}
let seed=1234567;function rnd(){seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;}

/* ---------- world ---------- */
const roadX=z=>3+6*Math.sin(z*0.02);
function rdist(x,z){const qx=Math.abs(x-2.5)-8.5,qz=Math.abs(z+1.75)-6.25;return Math.hypot(Math.max(qx,0),Math.max(qz,0))+Math.min(Math.max(qx,qz),0);}
function H(x,z){
 let h=0;
 if(z<-10)h-=(-z-10)*0.15;
 h+=Math.max(0,-z-470)*0.36;
 h+=Math.pow(Math.abs(x)/230,2)*26;
 const r=rdist(x,z),k=sstep(14,70,r);
 h+=(fbm(x*0.008+11,z*0.008+3)-0.5)*28*k+(fbm(x*0.045,z*0.045)-0.5)*3.2*k;
 if(z>14)h-=(z-14)*0.05;
 return h;
}
function tbAt(x,z){const dx=x+30,dz=z+520;const d=Math.sqrt(dx*dx+dz*dz)-0.62*dz;return 7+d/7+(fbm(x*0.02+5,z*0.02+9)-0.5)*5;}
function forestBase(x,z){
 if(z>120||z<-1500)return 0;
 let f=clamp(0.78+(fbm(x*0.012+3,z*0.012+1)-0.5)*1.9,0,1);
 f*=1-sstep(330,420,Math.abs(x));
 if(z>12)f*=mix(1,0.35,sstep(10,45,z));
 if(z>3&&Math.abs(x-roadX(z))<6)f*=sstep(4,6,Math.abs(x-roadX(z)));
 return f;
}

/* ---------- GL helpers ---------- */
function compile(t,s){const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS)){const e=gl.getShaderInfoLog(o);console.error(e,s.split('\n').map((l,i)=>(i+1)+': '+l).join('\n'));throw new Error(e);}return o;}
function program(vs,fs){const p=gl.createProgram();gl.attachShader(p,compile(gl.VERTEX_SHADER,vs));gl.attachShader(p,compile(gl.FRAGMENT_SHADER,fs));gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(p));p.u={};return p;}
function U(p,n){return p.u[n]!==undefined?p.u[n]:(p.u[n]=gl.getUniformLocation(p,n));}
function setU(p,vals){for(const k in vals){const v=vals[k],l=U(p,k);if(l===null)continue;
 if(typeof v==='number')gl.uniform1f(l,v);else if(v.length===16)gl.uniformMatrix4fv(l,false,v);else if(v.length===3)gl.uniform3fv(l,v);else if(v.length===2)gl.uniform2fv(l,v);else if(v.length===4)gl.uniform4fv(l,v);}}
function buf(data,target=gl.ARRAY_BUFFER,usage=gl.STATIC_DRAW){const b=gl.createBuffer();gl.bindBuffer(target,b);gl.bufferData(target,data,usage);return b;}
function attr(p,name,b,size,stride=0,off=0,div=0){const l=gl.getAttribLocation(p,name);if(l<0)return;gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,size,gl.FLOAT,false,stride,off);gl.vertexAttribDivisor(l,div);}

/* ---------- noise texture ---------- */
const noiseTex=(function(){const N=256,d=new Uint8Array(N*N*4);
 function pn(x,y,per,sd){const i=Math.floor(x),j=Math.floor(y),fx=x-i,fy=y-j,u=fx*fx*(3-2*fx),v=fy*fy*(3-2*fy);
  const h=(a,b)=>hash2(((a%per)+per)%per+sd,((b%per)+per)%per-sd);const A=h(i,j),B=h(i+1,j),C=h(i,j+1),D=h(i+1,j+1);return A+(B-A)*u+(C-A)*v+(A-B-C+D)*u*v;}
 function pf(x,y,base,sd){let s=0,a=.5,f=base;for(let k=0;k<5;k++){s+=a*pn(x*f,y*f,f,sd+k*31);f*=2;a*=.5;}return s/0.97;}
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){const u=x/N,v=y/N,o=(y*N+x)*4;
  d[o]=clamp(pf(u,v,8,1)*255,0,255);d[o+1]=clamp(pf(u,v,4,77)*255,0,255);d[o+2]=clamp(pf(u,v,16,151)*255,0,255);d[o+3]=hash2(x,y+999)*255;}
 const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,N,N,0,gl.RGBA,gl.UNSIGNED_BYTE,d);
 gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.REPEAT);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.REPEAT);return t;})();

/* ---------- shader chunks ---------- */
const HEAD=`#version 300 es
precision highp float;precision highp int;precision highp sampler2DShadow;
`;
const COMMON=`
uniform vec3 uCam,uSunDir,uSunCol,uSkyAmb,uGndAmb,uFogCol,uFireP,uFireCol;
uniform float uFogDen,uFireI,uT,uOut,uProt,uSmoke,uShBias;
uniform sampler2D uNoise;uniform sampler2DShadow uShadow;uniform mat4 uLVP;
float n2(vec2 p){return texture(uNoise,p).r;}
float shadowAt(vec3 P,vec3 N){vec4 q=uLVP*vec4(P+N*0.12,1.);vec3 s=q.xyz/q.w*.5+.5;
 if(s.x<0.||s.y<0.||s.x>1.||s.y>1.||s.z>1.)return 1.;vec2 tx=1./vec2(textureSize(uShadow,0));float r=0.;
 for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++)r+=texture(uShadow,vec3(s.xy+vec2(i,j)*tx*1.25,s.z-uShBias));
 float e=max(abs(s.x-.5),abs(s.y-.5));return mix(r/9.,1.,smoothstep(.44,.5,e));}
vec3 shade(vec3 alb,vec3 N,vec3 P,float sh,float ao){float nd=max(dot(N,uSunDir),0.);
 vec3 c=alb*(uSunCol*nd*sh+mix(uGndAmb,uSkyAmb,N.y*.5+.5)*ao);
 vec3 L=uFireP-P;float d2=dot(L,L);c+=alb*uFireCol*uFireI*max(dot(N,L*inversesqrt(d2))*.6+.4,0.)*(1600./(d2+1600.));return c;}
vec3 fogc(vec3 c,vec3 P){float d=length(P-uCam);float hgt=max(P.y+70.,0.);float f=1.-exp(-d*uFogDen*exp(-hgt*0.0035));
 vec3 V=normalize(P-uCam);float sa=pow(max(dot(V,uSunDir),0.),8.);vec3 fc=uFogCol+uSunCol*sa*.12;return mix(c,fc,clamp(f,0.,1.));}
vec3 lin(vec3 c){return pow(c,vec3(2.2));}
`;

/* sky */
const skyP=program(HEAD+`in vec2 aQ;out vec2 vN;void main(){vN=aQ;gl_Position=vec4(aQ,0.9999,1.);}`,
HEAD+COMMON+`in vec2 vN;out vec4 o;uniform vec3 uF,uR,uUp;uniform vec2 uTan;
void main(){vec3 V=normalize(uF+uR*vN.x*uTan.x+uUp*vN.y*uTan.y);float h=V.y;
 vec3 zen=mix(vec3(.16,.30,.58),vec3(.20,.10,.06),uSmoke);vec3 hor=uFogCol;
 vec3 c=mix(hor,zen,smoothstep(-.02,.5,h));float sd=max(dot(V,uSunDir),0.);
 c+=uSunCol*(pow(sd,900.)*18.*(1.-uSmoke*.8)+pow(sd,10.)*.18);
 vec2 sp=V.xz/(max(h,0.)+.18);float n=texture(uNoise,sp*.18+vec2(uT*.004,0.)).r*texture(uNoise,sp*.07-vec2(0.,uT*.002)).g;
 c=mix(c,c*vec3(.75,.6,.5)*(0.5+1.6*n),uSmoke*smoothstep(0.,.25,h)*.85);
 c=mix(c,c+vec3(.05,.06,.07)*smoothstep(.45,.75,n),(1.-uSmoke)*smoothstep(.05,.4,h));
 if(h<0.)c=uFogCol;o=vec4(min(c,vec3(30.))*uOut,1.);}`);

/* terrain */
const terP=program(HEAD+`in vec3 aPos;in vec3 aNor;in vec3 aD;uniform mat4 uVP;out vec3 vP;out vec3 vN;out vec3 vD;
void main(){vP=aPos;vN=aNor;vD=aD;gl_Position=uVP*vec4(aPos,1.);}`,
HEAD+COMMON+`in vec3 vP;in vec3 vN;in vec3 vD;out vec4 o;uniform float uRings;
float rd(vec2 p){vec2 q=abs(p-vec2(2.5,-1.75))-vec2(8.5,6.25);return length(max(q,0.))+min(max(q.x,q.y),0.);}
void main(){vec3 N=normalize(vN);vec2 p=vP.xz;
 float n1=n2(p*.011),n3=n2(p*.07+.3),n4=n2(p*.55+.7),n5=texture(uNoise,p*2.1).b;
 vec3 dry=vec3(.6,.52,.33)*(.78+.42*n1);vec3 fl=vec3(.3,.24,.15)*(.75+.5*n3);
 vec3 alb=mix(dry,fl,smoothstep(.25,.85,vD.y+(n3-.5)*.35));
 vec3 can=mix(vec3(.12,.16,.07),vec3(.22,.24,.12),n3)*(.55+.9*n5);alb=mix(alb,can,smoothstep(.1,.9,vD.z+(n5-.5)*.6));
 alb*=.82+.36*n4*(.8+.4*n5);
 alb=mix(alb,vec3(.55,.53,.48)*(.8+.4*n5),smoothstep(.70,.78,n2(p*.045+1.7))*.6*(1.-vD.z)*smoothstep(25.,60.,rd(p)));
 float r=rd(p);float rx=3.+6.*sin(p.y*.02);float dx=abs(p.x-rx);
 float road=(1.-smoothstep(2.1,2.5,dx))*smoothstep(3.,4.5,p.y);
 alb=mix(alb,vec3(.33,.32,.3)*(.85+.3*n4),road);
 float pad=0.;
 if(uProt>.5){pad=1.-smoothstep(.6,1.,r-1.2);
  float z1=1.-smoothstep(28.,31.,r),z0=1.-smoothstep(9.,11.,r);
  vec3 clean=mix(vec3(.46,.48,.27),vec3(.58,.54,.4),n3)*(.85+.3*n4);
  alb=mix(alb,clean,z1*(1.-road));alb=mix(alb,vec3(.64,.6,.52)*(.85+.3*n5),z0*(1.-road)*.9);
  alb=mix(alb,vec3(.7,.66,.58)*(.9+.2*n5),pad);}
 alb=lin(alb);
 float sh=shadowAt(vP,N);vec3 c=shade(alb,N,vP,sh,1.);
 float tb=vD.x;if(uProt>.5)tb+=1000.*(1.-smoothstep(23.,28.,r));
 float a=uT-tb;
 if(a>0.){float ch=smoothstep(0.,2.5,a);vec3 ash=lin(mix(vec3(.09,.085,.08),vec3(.42,.41,.39),smoothstep(.55,.9,n4)*smoothstep(8.,30.,a)));
  c=mix(c,shade(ash,N,vP,sh,1.),ch*(1.-road*.6));
  float fl2=n2(p*.35+vec2(0.,uT*.25));
  float g=exp(-a*1.1)*(.4+1.2*fl2)+smoothstep(.74,.95,n2(p*.42))*exp(-a*.15)*.6;
  c+=vec3(2.,.45,.07)*g*smoothstep(.3,.8,fl2+.2)*(1.-road);}
 if(uRings>0.){float l1=exp(-abs(r-10.)*3.),l2=exp(-abs(r-30.)*3.);vec3 y=vec3(1.,.75,.03);
  float sweep=smoothstep(.0,.2,fract(uT*.25-r*.012))*.0+1.;
  c+=y*(l1+l2)*2.2*uRings*sweep;c+=y*.03*uRings*(1.-smoothstep(29.,31.,r));}
 o=vec4(fogc(c,vP)*uOut,1.);}`);

/* trees */
const TREE_VS=HEAD+`float rdB(vec2 p){vec2 q=abs(p-vec2(2.5,-1.75))-vec2(8.5,6.25);return length(max(q,0.))+min(max(q.x,q.y),0.);}
in vec3 aPos;in vec3 aNor;in vec2 aM;in vec4 iA;in vec4 iB;in vec4 iC;
uniform mat4 uVP;uniform float uT,uProt;out vec3 vP;out vec3 vN;out vec3 vM;out vec2 vB;
void main(){float cat=iB.w;bool prot=uProt>.5;
 bool thin=prot&&cat>.5&&cat<1.5;if(prot&&cat>2.5){gl_Position=vec4(2.,2.,2.,1.);return;}
 if(thin&&(rdB(iA.xz)<10.||iC.y>.35)){gl_Position=vec4(2.,2.,2.,1.);return;}
 vec3 p=aPos,n=aNor;float tb=iC.x;if(prot&&cat>1.5&&cat<2.5)tb=1e4;if(prot&&cat<.5&&rdB(iA.xz)<75.)tb=1e4;if(thin)tb=1e4;float a=uT-tb;
 if(cat>2.5){if(aM.x<.5){gl_Position=vec4(2.,2.,2.,1.);return;}p.y=(p.y-.5)/.5*.97+.03;}
 if(prot&&cat>1.5&&cat<2.5&&aM.x>.5)p.y=mix(p.y,max(p.y,.66),.7);
 if(thin&&aM.x>.5)p.y=max(p.y,.66);
 if(iC.z>1.5){if(prot||aM.x<.5){gl_Position=vec4(2.,2.,2.,1.);return;}p.y=(p.y-.5)/.5*.97+.03;}
 else if(iC.z>.5&&aM.x>.5){if(prot)p.y=max(p.y,.66);else if(p.y<.76){p.y=max(.76-(.76-p.y)*3.4,.03);p.xz*=1.12;}}
 if(aM.x>.5){float s=mix(1.,.42,smoothstep(1.,5.,a));vec3 c=vec3(0.,.76,0.);p=c+(p-c)*s;}
 float cr=cos(iA.w),sr=sin(iA.w);mat2 R=mat2(cr,-sr,sr,cr);p.xz=R*p.xz;n.xz=R*n.xz;
 p.y*=iB.x;p.xz*=iB.y;n=normalize(n*vec3(1./iB.y,1./iB.x,1./iB.y));
 float sw=(sin(uT*1.1+iC.y*30.)*.5+sin(uT*2.3+iC.y*11.)*.25)*.010*p.y*p.y/iB.x;
 sw*=1.+2.5*smoothstep(-6.,0.,a)*(1.-smoothstep(0.,4.,a));p.z+=sw;p.x+=sw*.4;
 vP=p+iA.xyz;vN=n;vM=vec3(aM,iB.z);vB=vec2(a,iC.y);gl_Position=uVP*vec4(vP,1.);}`;
const treeP=program(TREE_VS,HEAD+COMMON+`in vec3 vP;in vec3 vN;in vec3 vM;in vec2 vB;out vec4 o;
void main(){vec3 N=normalize(vN);vec3 V=normalize(uCam-vP);if(dot(N,V)<0.)N=-N;float a=vB.x;vec3 alb;float ao=vM.y;float al=1.;
 if(vM.x<.5){float b=n2(vec2(vP.y*.9,vP.x*1.7+vP.z*1.3)+vB.y);alb=vec3(.22,.17,.13)*(.55+.6*b);}
 else{float l=n2(vP.xz*.45+vP.y*.31+vB.y*7.),l2=texture(uNoise,vP.xz*.9+vP.yy*.7).b,l3=texture(uNoise,vP.zy*.8+vP.x*.3).g;
  float leaf=l2*.6+l3*.4;
  alb=mix(vec3(.11,.17,.07),vec3(.24,.29,.12),vM.z*.7+l*.35)*(.45+1.05*leaf);if(vM.z>1.5)alb=mix(vec3(.30,.25,.11),vec3(.50,.43,.21),l)*(.55+.8*leaf);
  ao*=.5+.5*smoothstep(.3,.7,leaf);
  float e=1.-abs(dot(N,V));al=smoothstep(e*1.35-.4,e*1.35-.12,leaf+.14);if(a>0.)al*=smoothstep(.5,.62,leaf+.22-smoothstep(1.,4.,a)*.34);}
 alb=lin(alb);float sh=shadowAt(vP,N);vec3 c=shade(alb,N,vP,sh,ao);
 if(vM.x>.5){float tr=pow(max(dot(-V,uSunDir),0.),4.);c+=vec3(.05,.07,.015)*uSunCol*tr*sh;}
 if(a>-3.){float pre=smoothstep(-3.,0.,a)*(1.-smoothstep(0.,1.,a));c=mix(c,c*vec3(1.25,.85,.55),pre*.5);}
 if(a>0.){float ch=smoothstep(.4,3.,a);c=mix(c,shade(vec3(.0016,.0014,.0012),N,vP,sh,ao),ch);
  float fl=n2(vP.xz*.6+vec2(0.,-uT*1.4)+vB.y)*n2(vP.xy*.45-uT*.2);
  float g=(1.-smoothstep(0.,6.,a))*(vM.x>.5?1.:.6)+exp(-a*.2)*.35*step(vM.x,.5)*smoothstep(.4,.7,fl);
  c+=vec3(2.4,.6,.09)*g*smoothstep(.35,.8,fl)*1.4;}
 o=vec4(fogc(c,vP)*uOut,al);}`);
const shTreeP=program(TREE_VS,HEAD+`out vec4 o;void main(){o=vec4(0.);}`);

/* house */
const HOUSE_VS=HEAD+`in vec3 aPos;in vec3 aNor;in float aMat;uniform mat4 uVP;out vec3 vP;out vec3 vN;flat out int vMat;
void main(){vP=aPos;vN=aNor;vMat=int(aMat+.5);gl_Position=uVP*vec4(aPos,1.);}`;
const houseP=program(HOUSE_VS,HEAD+COMMON+`in vec3 vP;in vec3 vN;flat in int vMat;out vec4 o;uniform float uBurn;
float h1(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){vec3 N=normalize(vN);vec3 P=vP;vec3 V=normalize(uCam-P);int m=vMat;vec3 alb=vec3(.7);float spec=0.;vec3 em=vec3(0.);
 float nz=n2(P.xz*.9+P.y*.7),nb=texture(uNoise,P.xy*1.7+P.z*1.3).b;
 if(m==0){vec2 uv=vec2(abs(N.x)>.5?P.z:P.x,P.y);float row=floor(uv.y/.31);float off=mod(row,2.)*.33;float col=floor((uv.x+off)/.6);
  vec2 f=vec2(fract((uv.x+off)/.6),fract(uv.y/.31));
  float mort=smoothstep(0.,.035,f.x)*smoothstep(1.,.965,f.x)*smoothstep(0.,.07,f.y)*smoothstep(1.,.93,f.y);
  float h=h1(vec2(row,col));alb=mix(vec3(.6,.57,.5),vec3(.88,.8,.64)*(.86+.2*h)*(.88+.24*nb),mort);
  alb*=1.-.25*smoothstep(.6,.0,f.y)*mort*.3;}
 else if(m==1){float u=P.x/.23,v=P.y/.19;float h=h1(floor(vec2(u+floor(v)*.5,v)));
  float cur=.72+.28*sin(fract(u+floor(v)*.5)*3.14159);float rowS=mix(.55,1.,smoothstep(0.,.35,fract(v)));
  alb=vec3(.56,.24,.13)*(.82+.3*h)*cur*rowS*(.85+.3*nb);}
 else if(m==2){vec3 R=reflect(-V,N);float fr=.05+.95*pow(1.-max(dot(N,V),0.),5.);
  vec3 env=mix(uGndAmb*.6,uSkyAmb*1.4+uFogCol*.3,smoothstep(-.1,.3,R.y));alb=vec3(.02,.025,.03);
  em=env*fr*.9+uSunCol*pow(max(dot(R,uSunDir),0.),200.)*3.;
  em+=vec3(6.,1.8,.3)*uBurn*(.55+.45*sin(uT*9.+P.x*3.+P.z*2.))*smoothstep(.0,.3,uBurn);}
 else if(m==3)alb=vec3(.86,.86,.84);
 else if(m==4){float g=n2(vec2(P.x*.15+P.z*.15,P.y*6.+P.x*4.)*vec2(1.,.4));float pl=step(.04,fract((abs(N.y)>.5?P.x:P.y)/.14));
  alb=vec3(.48,.32,.2)*(.7+.5*g)*mix(.6,1.,pl);}
 else if(m==5)alb=vec3(.76,.73,.66)*(.84+.24*nb)*(.94+.06*n2(P.xy*3.+P.z));
 else if(m==6)alb=vec3(.62,.62,.6);
 else if(m==7)alb=vec3(.9,.9,.88);
 else if(m==8){alb=vec3(.04,.06,.11);float g=step(.94,fract(P.x/.5))+step(.92,fract(P.z/.4));alb=mix(alb,vec3(.6),min(g,1.)*.5);
  vec3 R=reflect(-V,N);em=uSkyAmb*.3*pow(1.-max(dot(N,V),0.),3.)+uSunCol*pow(max(dot(R,uSunDir),0.),120.)*2.;}
 else if(m==9){alb=vec3(.7,.68,.62)*(.75+.25*step(.25,fract(P.y/.055)));}
 else if(m==10)alb=vec3(.05);
 else if(m==11){float r=fract(P.y/.18+floor(P.z/.2)*.5);alb=vec3(.42,.29,.17)*(.6+.5*smoothstep(0.,.25,r)*smoothstep(1.,.75,r))*(.8+.4*nz);}
 alb=lin(alb);float sh=shadowAt(P,N);float ao=1.-.35*smoothstep(1.2,0.,P.y);vec3 c=shade(alb,N,P,sh,ao)+em;
 if(uBurn>0.&&m!=2){c*=1.-.6*uBurn*smoothstep(.5,2.8,P.y)*(.6+.4*nb);c+=vec3(2.,.5,.08)*uBurn*uBurn*smoothstep(.6,.9,nb)*(.5+.5*sin(uT*6.+P.x));}
 o=vec4(fogc(c,P)*uOut,1.);}`);
const shHouseP=program(HOUSE_VS,HEAD+`out vec4 o;void main(){o=vec4(0.);}`);

/* particles */
const PART_HEAD=HEAD+`in vec2 aQ;in vec4 iP;in vec4 iS;in float iF;uniform mat4 uVP;uniform vec3 uCamR,uCamU,uCam;uniform float uT,uProt,uAsp,uPy,uResY;
float h1(float x){return fract(sin(x*127.1+.31)*43758.5453);}
#define HIDE {gl_Position=vec4(2.,2.,2.,1.);return;}
float rdB(vec2 p){vec2 q=abs(p-vec2(2.5,-1.75))-vec2(8.5,6.25);return length(max(q,0.))+min(max(q.x,q.y),0.);}
`;
const fireP=program(PART_HEAD+`out vec2 vUV;out vec3 vCol;out float vSeed;
void main(){if(uProt>.5&&iF>.5)HIDE if(uProt<.5&&iF<-.5)HIDE float kind=iS.w;if(kind>2.5){float aw=uT-iP.w;if(aw<0.)HIDE float Lw=1.1;float u=fract((aw+iS.y*Lw)/Lw);float ang=iS.x*6.2832+aw*.9;vec3 dw=vec3(cos(ang),0.,sin(ang));vec3 pw=iP.xyz+dw*u*7.+vec3(0.,u*2.4-u*u*5.,0.);float sw2=.22+.35*u;vCol=vec3(.45,.65,1.)*.5*(1.-u)*smoothstep(0.,1.,aw);vUV=aQ;vSeed=iS.x*13.;gl_Position=uVP*vec4(pw+uCamR*aQ.x*sw2+uCamU*aQ.y*sw2,1.);return;}float bk=1.;if(uProt>.5){float rr=rdB(iP.xz);if(kind<.5&&rr<75.)HIDE bk=mix(.3,1.,smoothstep(30.,80.,rr));}float a=uT-iP.w;float dur=kind<.5?5.5:(kind<1.5?3.4:80.);
 if(a<0.||a>dur)HIDE
 float env=kind<1.5?smoothstep(0.,.7,a)*(1.-smoothstep(dur*.5,dur,a)):smoothstep(0.,2.5,a);
 float L=kind<.5?1.1+.8*iS.x:.8+.6*iS.x;float ph=(a+iS.y*L)/L;float k=floor(ph),u=fract(ph);
 float r1=h1(k+iS.x*91.),r2=h1(k*1.7+iS.y*53.),r3=h1(k*2.3+iS.x*17.);
 float g=kind>1.5?(.5+min(a/9.,1.1)):1.;float sz=iS.z*g*bk;
 vec3 p=iP.xyz+vec3(r1-.5,0.,r2-.5)*sz*1.3;
 float rise=kind<.5?(4.+5.*r3):(kind<1.5?1.5+2.*r3:2.4*g);
 p.y+=u*rise;p+=vec3(.25,0.,1.)*u*u*rise*.5;
 float s=sz*(.5+.65*sin(3.14159*min(u*1.25,1.)))*(1.-.3*u);
 vec3 c=mix(vec3(.55,.08,.01),vec3(1.,.42,.1),smoothstep(.15,.85,1.-u));c=mix(c,vec3(1.,.72,.32),pow(1.-u,7.));
 vCol=c*env*(1.-u)*(kind<1.5?1.25:.85);vUV=aQ;vSeed=iS.x*13.+k*.37;
 float d=length(p-uCam);vCol*=smoothstep(s*.6,s*2.6+1.,d);
 gl_Position=uVP*vec4(p+uCamR*aQ.x*s+uCamU*aQ.y*s*1.55,1.);}`,
HEAD+`in vec2 vUV;in vec3 vCol;in float vSeed;out vec4 o;uniform sampler2D uNoise;uniform float uT,uOut;
void main(){float r=length(vUV*vec2(1.,.85));float n=texture(uNoise,vUV*.3+vec2(vSeed,vSeed*.7)+vec2(0.,-uT*.7)).g;
 float n2=texture(uNoise,vUV*.6+vec2(vSeed*1.3,-uT*1.3)).b;float m=smoothstep(1.,.25,r+(n-.5)*1.3+(n2-.5)*.6);m=m*m*(1.5-.5*m);if(m<.004)discard;o=vec4(min(vCol*m,vec3(8.))*uOut,0.);}`);
const smokeP=program(PART_HEAD+`out vec2 vUV;out vec4 vCol;out float vSeed;uniform vec3 uSunCol,uSkyAmb;
void main(){if(uProt>.5&&iF>.5)HIDE float a=uT-iP.w;float L=12.+5.*iS.x;
 if(a<0.)HIDE float age=mod(a+iS.y*L,L);float ts=a-age;if(ts>9.)HIDE
 vec3 W=vec3(.18,0.,1.);float r1=h1(iS.x*31.),r2=h1(iS.y*17.);
 vec3 p=iP.xyz+vec3(r1-.5,0.,r2-.5)*6.+vec3(0.,age*(3.5+3.*iS.y)+2.,0.)+W*age*(5.+4.*iS.x)*(.4+.6*smoothstep(0.,6.,age));
 float s=(iS.z*.7+4.+age*3.6)*(.8+.4*r1);
 float al=.78*smoothstep(0.,3.,age)*(1.-smoothstep(L*.5,L,age));
 float d=length(p-uCam);al*=smoothstep(s*.5,s*1.8,d);if(al<.004)HIDE
 vec3 base=mix(vec3(.05,.045,.04),vec3(.28,.26,.24),r2*smoothstep(0.,8.,age));
 vec3 c=base*(uSunCol*.16+uSkyAmb*.5)+vec3(1.6,.4,.07)*exp(-age*.55)*.8;
 vCol=vec4(c,al);vUV=aQ;vSeed=iS.x*7.+iS.y;
 float an=iS.x*6.28+age*.15*(r1-.5);vec2 q=mat2(cos(an),-sin(an),sin(an),cos(an))*aQ;
 gl_Position=uVP*vec4(p+(uCamR*q.x+uCamU*q.y)*s,1.);}`,
HEAD+`in vec2 vUV;in vec4 vCol;in float vSeed;out vec4 o;uniform sampler2D uNoise;uniform float uT,uOut;
void main(){float r=length(vUV);float n=texture(uNoise,vUV*.28+vec2(vSeed,vSeed*.37)).r*.6+texture(uNoise,vUV*.6+vec2(vSeed*.7,uT*.01)).b*.4;
 float m=smoothstep(1.,.0,r+(.55-n)*1.1);m*=m;float a=vCol.a*m;if(a<.002)discard;
 o=vec4(vCol.rgb*(.75+.5*n)*a*uOut,a);}`);
const emberP=program(PART_HEAD+`out vec2 vUV;out float vI;
vec3 traj(float e,float v0,vec3 W){vec3 tw=vec3(sin(e*2.1+iS.y*40.),.5*sin(e*3.3+iS.x*20.),cos(e*1.7+iS.y*13.))*2.2*min(e,1.);
 return iP.xyz+W*e+vec3(0.,v0*e-3.*e*e,0.)+tw;}
void main(){if(uProt>.5&&iF>.5)HIDE float a=uT-iP.w;float fl=4.+4.*iS.y;float L=fl+1.2;
 if(a<0.)HIDE float age=mod(a+iS.x*L,L);float ts=a-age;if(ts>5.5)HIDE
 float v0=fl*3.;vec3 W=normalize(vec3(.18,0.,1.))*(22.+12.*iS.x);
 vec3 p0=traj(age,v0,W),p1=traj(max(age-.07,0.),v0,W);
 vec4 c0=uVP*vec4(p0,1.),c1=uVP*vec4(p1,1.);if(c0.w<.3||c1.w<.3)HIDE
 vec2 s0=c0.xy/c0.w,s1=c1.xy/c1.w;vec2 d=(s0-s1)*vec2(uAsp,1.);float ln=length(d);vec2 dir=ln>1e-6?d/ln:vec2(0.,1.);
 vec2 nr=vec2(-dir.y,dir.x)/vec2(uAsp,1.);vec4 c=aQ.y>0.?c0:c1;
 float w=max((.05+.05*iS.y)*uPy/c.w,1.2/uResY);
 c.xy+=nr*aQ.x*w*c.w+dir/vec2(uAsp,1.)*aQ.y*w*c.w;
 vI=smoothstep(2.,8.,c0.w)*(1.8+1.4*sin(uT*23.+iS.y*60.))*smoothstep(0.,.3,age)*(1.-smoothstep(fl-.6,fl+1.,age));vUV=aQ;gl_Position=c;}`,
HEAD+`in vec2 vUV;in float vI;out vec4 o;uniform float uOut;
void main(){float m=(1.-vUV.x*vUV.x)*(1.-.5*abs(vUV.y));o=vec4(vec3(4.,1.25,.22)*vI*m*uOut,0.);}`);

/* post */
const QV=HEAD+`in vec2 aQ;out vec2 vUV;void main(){vUV=aQ*.5+.5;gl_Position=vec4(aQ,0.,1.);}`;
const brightP=program(QV,HEAD+`in vec2 vUV;out vec4 o;uniform sampler2D uTex;uniform float uIn,uThr;uniform vec2 uTx;
void main(){vec3 c=(texture(uTex,vUV+uTx*vec2(-.5,-.5)).rgb+texture(uTex,vUV+uTx*vec2(.5,-.5)).rgb+texture(uTex,vUV+uTx*vec2(-.5,.5)).rgb+texture(uTex,vUV+uTx*vec2(.5,.5)).rgb)*.25*uIn;c=min(c,vec3(60.));if(any(isnan(c)))c=vec3(0.);
 float l=max(c.r,max(c.g,c.b));c*=max(l-uThr,0.)/max(l,1e-4);o=vec4(c/uIn,1.);}`);
const downP=program(QV,HEAD+`in vec2 vUV;out vec4 o;uniform sampler2D uTex;uniform vec2 uTx;
void main(){vec3 c=texture(uTex,vUV).rgb*4.;c+=texture(uTex,vUV+uTx*vec2(-1,-1)).rgb+texture(uTex,vUV+uTx*vec2(1,-1)).rgb+texture(uTex,vUV+uTx*vec2(-1,1)).rgb+texture(uTex,vUV+uTx*vec2(1,1)).rgb;o=vec4(c/8.,1.);}`);
const upP=program(QV,HEAD+`in vec2 vUV;out vec4 o;uniform sampler2D uTex;uniform vec2 uTx;
void main(){vec3 c=vec3(0.);c+=texture(uTex,vUV+uTx*vec2(-1,0)).rgb*2.+texture(uTex,vUV+uTx*vec2(1,0)).rgb*2.+texture(uTex,vUV+uTx*vec2(0,-1)).rgb*2.+texture(uTex,vUV+uTx*vec2(0,1)).rgb*2.;
 c+=texture(uTex,vUV+uTx*vec2(-1,-1)).rgb+texture(uTex,vUV+uTx*vec2(1,-1)).rgb+texture(uTex,vUV+uTx*vec2(-1,1)).rgb+texture(uTex,vUV+uTx*vec2(1,1)).rgb;o=vec4(c/12.,1.);}`);
const compP=program(QV,HEAD+`in vec2 vUV;out vec4 o;uniform sampler2D uHdr,uBloom;uniform float uIn,uExp,uBloomK,uFade,uGr;
vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
void main(){vec3 c=min(texture(uHdr,vUV).rgb*uIn,vec3(60.));vec3 b=min(texture(uBloom,vUV).rgb*uIn,vec3(60.));if(any(isnan(c)))c=vec3(0.);if(any(isnan(b)))b=vec3(0.);c+=b*uBloomK;c*=uExp;c=aces(c);c=pow(c,vec3(1./2.2));
 float l=dot(c,vec3(.299,.587,.114));c=mix(vec3(l),c,1.06);c=mix(c,c*vec3(.95,1.,1.06),(1.-l)*.22);
 vec2 q=vUV-.5;c*=1.-.55*dot(q,q);c+=(fract(sin(dot(vUV*731.+uGr,vec2(12.9898,78.233)))*43758.5)-.5)*.022;
 o=vec4(c*(1.-uFade),1.);}`);

/* ---------- geometry: quad ---------- */
const quadBuf=buf(new Float32Array([-1,-1,1,-1,-1,1,1,1]));
const fsTri=buf(new Float32Array([-1,-1,3,-1,-1,3]));

/* ---------- terrain mesh ---------- */
const TN=LOWQ?200:300,TX0=-900,TX1=900,TZ0=-1500,TZ1=300;
const ter=(function(){const nv=(TN+1)*(TN+1),pos=new Float32Array(nv*3),nor=new Float32Array(nv*3),dd=new Float32Array(nv*3);let k=0;
 for(let j=0;j<=TN;j++)for(let i=0;i<=TN;i++){const x=mix(TX0,TX1,i/TN),z=mix(TZ0,TZ1,j/TN),y=H(x,z),e=2;
  const nx=H(x-e,z)-H(x+e,z),nz=H(x,z-e)-H(x,z+e),n=V3.norm([nx,2*e,nz]);
  pos.set([x,y,z],k*3);nor.set(n,k*3);
  const fb=forestBase(x,z);const treeZone=(z>-610&&z<125&&Math.abs(x)<335);
  const scrub=clamp((fbm(x*0.018+7,z*0.018-4)-0.38)*2.6,0,0.9);dd.set([tbAt(x,z),fb,treeZone?scrub*0.35*(1-sstep(5,25,-z)*0)*sstep(20,60,rdist(x,z)):clamp(Math.max(fb*1.1,scrub),0,1)],k*3);k++;}
 const idx=new Uint32Array(TN*TN*6);k=0;
 for(let j=0;j<TN;j++)for(let i=0;i<TN;i++){const a=j*(TN+1)+i,b=a+1,c=a+TN+1,d=c+1;idx.set([a,c,b,b,c,d],k);k+=6;}
 const vao=gl.createVertexArray();gl.bindVertexArray(vao);
 attr(terP,'aPos',buf(pos),3);attr(terP,'aNor',buf(nor),3);attr(terP,'aD',buf(dd),3);
 buf(idx,gl.ELEMENT_ARRAY_BUFFER);gl.bindVertexArray(null);return{vao,count:idx.length};})();

/* ---------- tree meshes ---------- */
function icosphere(sub){const t=(1+Math.sqrt(5))/2;let v=[[-1,t,0],[1,t,0],[-1,-t,0],[1,-t,0],[0,-1,t],[0,1,t],[0,-1,-t],[0,1,-t],[t,0,-1],[t,0,1],[-t,0,-1],[-t,0,1]].map(V3.norm);
 let f=[[0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],[1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],[3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],[4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1]];
 for(let s=0;s<sub;s++){const cache={},nf=[];const mid=(a,b)=>{const key=a<b?a+'_'+b:b+'_'+a;if(cache[key]!==undefined)return cache[key];v.push(V3.norm(V3.mul(V3.add(v[a],v[b]),.5)));return cache[key]=v.length-1;};
  for(const[a,b,c]of f){const ab=mid(a,b),bc=mid(b,c),ca=mid(c,a);nf.push([a,ab,ca],[b,bc,ab],[c,ca,bc],[ab,bc,ca]);}f=nf;}return{v,f};}
function treeMesh(hi){const P=[],N=[],M=[],I=[];seed=hi?777:778;
 const seg=hi?7:4;
 const limb=(x0,y0,z0,x1,y1,z1,r0,r1)=>{const b=P.length/3;const ax=V3.norm([x1-x0,y1-y0,z1-z0]);let t=V3.norm(V3.cross(ax,[0,0,1]));if(V3.len(V3.cross(ax,[0,0,1]))<0.1)t=[1,0,0];const bt=V3.cross(ax,t);
  for(let r=0;r<=3;r++){const k=r/3,c=[mix(x0,x1,k),mix(y0,y1,k),mix(z0,z1,k)],rad=mix(r0,r1,k);
   for(let s2=0;s2<=seg;s2++){const an=s2/seg*Math.PI*2,n=V3.add(V3.mul(t,Math.cos(an)),V3.mul(bt,Math.sin(an)));P.push(...V3.add(c,V3.mul(n,rad)));N.push(...n);M.push(0,0.45+0.55*k*(y1>0.3?1:0.6));}}
  for(let r=0;r<3;r++)for(let s2=0;s2<seg;s2++){const a=b+r*(seg+1)+s2,bb=a+1,c=a+seg+1,d=c+1;I.push(a,c,bb,bb,c,d);}};
 limb(0,0,0,0.03,0.5,0.01,0.017,0.011);
 if(hi){limb(0.03,0.48,0.01,-0.12,0.74,0.05,0.009,0.004);limb(0.03,0.48,0.01,0.16,0.78,-0.06,0.009,0.004);limb(0.03,0.5,0.01,0.04,0.84,0.12,0.008,0.004);}
 else limb(0.03,0.5,0.01,0.02,0.8,0.0,0.01,0.005);
 const ico=icosphere(hi?1:0);const cc=[0,0.76,0];
 const clumps=[];if(hi){clumps.push([0.0,0.9,0.0,0.13]);
  for(let c=0;c<6;c++){const an=c/6*Math.PI*2+rnd()*0.5,rr=0.17+0.08*rnd();clumps.push([Math.cos(an)*rr,0.74+0.1*rnd(),Math.sin(an)*rr,0.09+0.035*rnd()]);}
  for(let c=0;c<5;c++){const an=c/5*Math.PI*2+1+rnd()*0.6,rr=0.08+0.06*rnd();clumps.push([Math.cos(an)*rr,0.84+0.08*rnd(),Math.sin(an)*rr,0.1+0.03*rnd()]);}
  for(let c=0;c<3;c++){const an=rnd()*6.28,rr=0.2+0.05*rnd();clumps.push([Math.cos(an)*rr,0.62+0.06*rnd(),Math.sin(an)*rr,0.07+0.02*rnd()]);}}
 else{clumps.push([0,0.86,0,0.2],[0.15,0.74,0.05,0.15],[-0.13,0.75,0.1,0.15],[0.02,0.73,-0.16,0.15]);}
 for(const[cx,cy,cz,r]of clumps){const b=P.length/3;
  for(const v of ico.v){const nn=0.8+0.4*vn(v[0]*2.6+cx*20,v[2]*2.6+v[1]*1.9+cz*20);const p=[cx+v[0]*r*nn,cy+v[1]*r*0.55*nn,cz+v[2]*r*nn];
   P.push(...p);const on=V3.norm(V3.sub(p,cc));N.push(...V3.norm(V3.lerp(v,on,0.6)));
   const outer=V3.len([p[0],0,p[2]])/0.28;M.push(1,clamp(0.3+0.45*sstep(0.6,0.98,p[1])+0.35*outer*(v[1]>-0.3?1:0.5),0.25,1));}
  for(const f of ico.f)I.push(b+f[0],b+f[1],b+f[2]);}
 const vao=gl.createVertexArray();gl.bindVertexArray(vao);
 const pb=buf(new Float32Array(P)),nb=buf(new Float32Array(N)),mb=buf(new Float32Array(M));
 buf(new Uint16Array(I),gl.ELEMENT_ARRAY_BUFFER);
 return{vao,pb,nb,mb,count:I.length};}
const meshHi=treeMesh(true),meshLo=treeMesh(false);

/* ---------- trees placement ---------- */
seed=42;
const trees=[];const grid=new Map();const GC=5;
function near(x,z,r){const gi=Math.floor(x/GC),gj=Math.floor(z/GC),k=Math.ceil(r/GC);for(let i=gi-k;i<=gi+k;i++)for(let j=gj-k;j<=gj+k;j++){const l=grid.get(i+','+j);if(l)for(const t of l)if((t[0]-x)**2+(t[2]-z)**2<r*r)return true;}return false;}
function addTree(x,z,h,w,cat,tb){const y=H(x,z);const t=[x,y-0.3,z,rnd()*6.283,h,w,rnd(),cat,tb,rnd(),0,0];trees.push(t);const key=Math.floor(x/GC)+','+Math.floor(z/GC);if(!grid.has(key))grid.set(key,[]);grid.get(key).push(t);return t;}
// cypress hedge (A only)
const hedge=[[-7.4,-3.2],[-7.4,-1.4],[-7.4,0.4],[-7.4,2.2],[-7.4,3.9],[-6.8,-5.6]];
for(const[x,z]of hedge)addTree(x,z,4.6+rnd()*0.8,2.0+rnd()*0.3,3,29.6+rnd()*1.2);
const MAXT=LOWQ?2600:4300;
for(let n=0;n<70000&&trees.length<MAXT;n++){
 const x=(rnd()*2-1)*330,z=-605+rnd()*725;const r=rdist(x,z);if(r<3.2)continue;
 const f=forestBase(x,z)*sstep(3,4.2,r);if(rnd()>f)continue;
 const dh=Math.hypot(x,z);const sp=4.3+4.5*sstep(70,420,dh);if(near(x,z,sp))continue;
 const h=(9.5+rnd()*5.5)*(0.85+0.3*fbm(x*0.03,z*0.03));
 let cat=0;if(r<10)cat=1;else if(r<30)cat=(rnd()<0.36&&!near(x,z,9))?2:1;
 addTree(x,z,h,h*(0.95+rnd()*0.35),cat,tbAt(x,z)+rnd()*0.8);}
// yard tree: ladder fuels + dry grass (A) / canopy raised to 2/3, bare ground (B)
const YT=[-8,-10],YL=[-6.6,-9.2];let ys=91;const yr=()=>{ys=(ys*16807)%2147483647;return ys/2147483647;};
for(let i=trees.length-1;i>=0;i--){const t=trees[i];if(t[7]!==3&&Math.hypot(t[0]-YT[0],t[2]-YT[1])<2.8)trees.splice(i,1);}
trees.push([YT[0],H(YT[0],YT[1])-0.3,YT[1],0.7,7.6,6.6,0.5,2,33.9,0.37,1,0]);
const TUFTS=[];for(let i=0;i<46;i++){const an=yr()*6.283,rr=0.6+3.4*Math.sqrt(yr());const x=YT[0]+Math.cos(an)*rr,z=YT[1]+Math.sin(an)*rr;
 const tb=32.75+Math.hypot(x-YL[0],z-YL[1])*0.3+yr()*0.2;TUFTS.push([x,z,tb]);trees.push([x,H(x,z)-0.05,z,yr()*6.283,0.5+0.3*yr(),0.9+0.5*yr(),2.5,2,tb,yr(),2,0]);}
const NT=trees.length;
const treeData=new Float32Array(NT*12);trees.forEach((t,i)=>treeData.set(t,i*12));
const hiInst=gl.createBuffer(),loInst=gl.createBuffer();
gl.bindBuffer(gl.ARRAY_BUFFER,hiInst);gl.bufferData(gl.ARRAY_BUFFER,treeData.byteLength,gl.DYNAMIC_DRAW);
gl.bindBuffer(gl.ARRAY_BUFFER,loInst);gl.bufferData(gl.ARRAY_BUFFER,treeData.byteLength,gl.DYNAMIC_DRAW);
function treeVao(prog,mesh,inst){const vao=gl.createVertexArray();gl.bindVertexArray(vao);
 attr(prog,'aPos',mesh.pb,3);attr(prog,'aNor',mesh.nb,3);attr(prog,'aM',mesh.mb,2);
 attr(prog,'iA',inst,4,48,0,1);attr(prog,'iB',inst,4,48,16,1);attr(prog,'iC',inst,4,48,32,1);
 gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,null);
 // rebind element buffer from mesh vao
 return vao;}
// element buffers: rebuild per vao
function treeVaoFull(prog,mesh,inst){const vao=treeVao(prog,mesh,inst);gl.bindVertexArray(mesh.vao);const eb=gl.getParameter(gl.ELEMENT_ARRAY_BUFFER_BINDING);gl.bindVertexArray(vao);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,eb);gl.bindVertexArray(null);return vao;}
const vTreeHi=treeVaoFull(treeP,meshHi,hiInst),vTreeLo=treeVaoFull(treeP,meshLo,loInst);
const vShHi=treeVaoFull(shTreeP,meshHi,hiInst),vShLo=treeVaoFull(shTreeP,meshLo,loInst);
const stageHi=new Float32Array(NT*12),stageLo=new Float32Array(NT*12);

/* ---------- house mesh ---------- */
function houseMesh(aOnly){const P=[],N=[],Mt=[];
 const quad=(a,b,c,d,n,m)=>{for(const p of[a,b,c,a,c,d]){P.push(...p);N.push(...n);Mt.push(m);}};
 const tri=(a,b,c,n,m)=>{for(const p of[a,b,c]){P.push(...p);N.push(...n);Mt.push(m);}};
 const box=(x0,y0,z0,x1,y1,z1,m)=>{
  quad([x1,y0,z0],[x1,y1,z0],[x1,y1,z1],[x1,y0,z1],[1,0,0],m);quad([x0,y0,z1],[x0,y1,z1],[x0,y1,z0],[x0,y0,z0],[-1,0,0],m);
  quad([x0,y1,z0],[x0,y1,z1],[x1,y1,z1],[x1,y1,z0],[0,1,0],m);quad([x0,y0,z0],[x1,y0,z0],[x1,y0,z1],[x0,y0,z1],[0,-1,0],m);
  quad([x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1],[0,0,1],m);quad([x1,y0,z0],[x0,y0,z0],[x0,y1,z0],[x1,y1,z0],[0,0,-1],m);};
 const win=(axis,c,u0,u1,y0,y1,shut)=>{const t=0.05,f=0.07;
  if(axis==='z'){const s=Math.sign(c),zz=c+s*0.015;box(u0,y0,Math.min(zz,zz+s*t),u1,y1,Math.max(zz,zz+s*t),2);
   box(u0-f,y0-f,Math.min(c,c+s*0.1),u1+f,y0,Math.max(c,c+s*0.1),3);box(u0-f,y1,Math.min(c,c+s*0.1),u1+f,y1+f,Math.max(c,c+s*0.1),3);
   box(u0-f,y0,Math.min(c,c+s*0.1),u0,y1,Math.max(c,c+s*0.1),3);box(u1,y0,Math.min(c,c+s*0.1),u1+f,y1,Math.max(c,c+s*0.1),3);
   box((u0+u1)/2-0.025,y0,Math.min(c,c+s*0.08),(u0+u1)/2+0.025,y1,Math.max(c,c+s*0.08),3);
   if(shut)box(u0,y1-(y1-y0)*shut,Math.min(c,c+s*0.12),u1,y1,Math.max(c,c+s*0.12),9);}
  else{const s=Math.sign(c),xx=c+s*0.015;box(Math.min(xx,xx+s*t),y0,u0,Math.max(xx,xx+s*t),y1,u1,2);
   box(Math.min(c,c+s*0.1),y0-f,u0-f,Math.max(c,c+s*0.1),y0,u1+f,3);box(Math.min(c,c+s*0.1),y1,u0-f,Math.max(c,c+s*0.1),y1+f,u1+f,3);
   box(Math.min(c,c+s*0.1),y0,u0-f,Math.max(c,c+s*0.1),y1,u0,3);box(Math.min(c,c+s*0.1),y0,u1,Math.max(c,c+s*0.1),y1,u1+f,3);
   if(shut)box(Math.min(c,c+s*0.12),y1-(y1-y0)*shut,u0,Math.max(c,c+s*0.12),y1,u1,9);}};
 if(aOnly){box(-8.7,0,-7.3,-7.4,1.15,-5.9,11);box(-8.8,-0.2,-7.4,-7.3,0.05,-5.8,4);
  // dry leaves in north gutter
  box(-6.4,2.58,-4.72,6.4,2.66,-4.6,11);return P.length?{P,N,Mt}:null;}
 box(-6.15,-0.8,-4.15,6.15,0.18,4.15,5);box(6,-0.8,-1.1,11.1,0.18,4.15,5);
 box(-6,0.18,-4,6,3,4,0);
 const ry=5.31;tri([6,3,-4],[6,3,4],[6,ry,0],[1,0,0],0);tri([-6,3,4],[-6,3,-4],[-6,ry,0],[-1,0,0],0);
 const ey=2.654,ox=6.45,oz=4.6;
 quad([-ox,ey,-oz],[ox,ey,-oz],[ox,ry+0.02,0],[-ox,ry+0.02,0],[0,.866,-.5],1);
 quad([ox,ey,oz],[-ox,ey,oz],[-ox,ry+0.02,0],[ox,ry+0.02,0],[0,.866,.5],1);
 quad([-ox,ey-0.1,-oz],[-ox,ry-0.1,0],[ox,ry-0.1,0],[ox,ey-0.1,-oz],[0,-.866,.5],5);
 quad([-ox,ey-0.1,oz],[ox,ey-0.1,oz],[ox,ry-0.1,0],[-ox,ry-0.1,0],[0,-.866,-.5],5);
 box(-ox,ry-0.04,-0.12,ox,ry+0.1,0.12,1);
 box(-ox,ey-0.16,-oz-0.03,ox,ey+0.02,-oz+0.02,5);box(-ox,ey-0.16,oz-0.02,ox,ey+0.02,oz+0.03,5);
 box(-ox,2.46,-4.76,ox,2.62,-4.62,6);box(-ox,2.46,4.62,ox,2.62,4.76,6);
 box(-6.3,0.1,-4.72,-6.2,2.5,-4.62,6);box(6.2,0.1,4.62,6.3,2.5,4.72,6);
 // annex flat roof
 box(6,0.18,-1,11,3.2,4,5);box(5.95,3.2,-1.05,11.05,3.6,-0.85,5);box(5.95,3.2,3.85,11.05,3.6,4.05,5);box(10.85,3.2,-1.05,11.05,3.6,4.05,5);
 // solar water heater
 box(7.2,3.55,0.0,9.2,4.35,0.6,7);box(7.3,3.2,0.1,7.4,3.6,0.5,6);box(9.0,3.2,0.1,9.1,3.6,0.5,6);
 quad([7.1,3.3,2.6],[9.3,3.3,2.6],[9.3,4.25,0.75],[7.1,4.25,0.75],V3.norm([0,0.89,0.45]),8);
 // windows & doors
 win('z',-4,-3.2,0.8,0.32,2.6,0);win('z',-4,2.2,4.4,1.0,2.3,0.25);
 win('z',4,-4.8,-2.6,1.0,2.3,0.45);win('z',4,1.6,3.8,1.0,2.3,0.35);
 box(-0.9,0.18,4,0.3,2.35,4.09,4);box(-1.0,2.35,4,0.4,2.43,4.12,3);
 win('x',-6,-1.2,1.2,1.0,2.3,0.3);win('z',4,7.4,9.6,1.0,2.3,0.4);win('x',11,0.2,2.6,1.0,2.3,0.2);
 // deck + pergola (north, facing the forest)
 box(-5,0.0,-8.2,3,0.36,-4.05,4);
 for(const[x,z]of[[-4.9,-8.1],[2.8,-8.1],[-4.9,-4.3],[2.8,-4.3]])box(x,0.36,z,x+0.14,2.75,z+0.14,4);
 box(-5,2.75,-8.15,3,2.9,-7.95,4);box(-5,2.75,-4.35,3,2.9,-4.15,4);
 for(let x=-4.9;x<=2.9;x+=0.55)box(x,2.9,-8.3,x+0.07,3.0,-4.0,4);
 // gas cabinet, low wall south
 box(-6.8,0.0,1.6,-6.2,1.3,2.6,7);
 return{P,N,Mt};}
function meshVao(prog,g){const vao=gl.createVertexArray();gl.bindVertexArray(vao);attr(prog,'aPos',buf(new Float32Array(g.P)),3);attr(prog,'aNor',buf(new Float32Array(g.N)),3);attr(prog,'aMat',buf(new Float32Array(g.Mt)),1);gl.bindVertexArray(null);return{vao,count:g.P.length/3};}
const hG=houseMesh(false),hA=houseMesh(true);
const vHouse=meshVao(houseP,hG),vHouseA=meshVao(houseP,hA),vShHouse=meshVao(shHouseP,hG),vShHouseA=meshVao(shHouseP,hA);

/* ---------- particles ---------- */
function partSet(prog,list){const n=list.length/9,d=new Float32Array(list);const b=buf(d);const vao=gl.createVertexArray();gl.bindVertexArray(vao);
 attr(prog,'aQ',quadBuf,2);attr(prog,'iP',b,4,36,0,1);attr(prog,'iS',b,4,36,16,1);attr(prog,'iF',b,1,36,32,1);gl.bindVertexArray(null);return{vao,n};}
const FIRE=[],SMOKE=[],EMB=[];seed=99;
for(const t of trees){if(t[10]>0.5)continue;const[x,y,z,,h,w,,cat,tb]=t;const aOnly=cat>0?1:0;const isHedge=cat===3;
 const nf=isHedge?8:(LOWQ?4:6);
 for(let k=0;k<nf;k++){const an=rnd()*6.283,rr=rnd()*0.26*w;const yy=isHedge?h*(0.1+0.8*rnd()):h*(0.58+0.36*rnd());
  FIRE.push(x+Math.cos(an)*rr,y+yy,z+Math.sin(an)*rr,tb+rnd()*1.2,rnd(),rnd(),(isHedge?1.1:2.4)+rnd()*2.0*h/12,0,aOnly);}
 if(!isHedge&&rnd()<(LOWQ?0.3:0.45))SMOKE.push(x,y+h*0.9,z,tb+0.5,rnd(),rnd(),9+rnd()*7,0,aOnly);
 const ne=isHedge?1:(rnd()<0.6?1:0);for(let k=0;k<ne;k++)EMB.push(x,y+h*(0.7+0.3*rnd()),z,tb+rnd()*1.5,rnd(),rnd(),0,0,aOnly);}
// ground fire
for(let n=0;n<(LOWQ?3500:6500);n++){const x=(rnd()*2-1)*340,z=-600+rnd()*700;const fb=forestBase(x,z);const r=rdist(x,z);if(r<2)continue;
 const tb=tbAt(x,z)+rnd()*0.6;FIRE.push(x,H(x,z)+0.1,z,tb,rnd(),rnd(),1.0+rnd()*1.2*(0.5+fb),1,r<27?1:0);
 if(rnd()<0.05)SMOKE.push(x,H(x,z)+2,z,tb,rnd(),rnd(),5+rnd()*4,0,r<27?1:0);}
// house ignition (A only)
const spots=[];
for(let x=-5.8;x<=5.8;x+=0.6)spots.push([x,2.62,-4.68,29.2+Math.abs(x+2)*0.18,0.55]);
for(let i=0;i<14;i++)spots.push([-5+rnd()*8,0.4,-8.1+rnd()*4,30.2+rnd()*1.5,0.7]);
for(let i=0;i<10;i++)spots.push([-8.6+rnd()*1.2,0.6+rnd()*0.5,-7.2+rnd()*1.3,29.6+rnd(),0.8]);
for(let x=-3;x<=0.6;x+=0.5)spots.push([x,1.4,-4.25,33.5+rnd(),0.9]);
for(let x=-6;x<=6;x+=0.7)spots.push([x,3.2+(1-Math.abs(x)/7)*0.1,-2.5,35+rnd()*2,1.2]);
for(let x=-6;x<=6;x+=0.8)spots.push([x,5.2,0,37+rnd()*2,1.4]);
for(const s of spots)for(let k=0;k<5;k++)FIRE.push(s[0]+(rnd()-.5)*0.4,s[1],s[2]+(rnd()-.5)*0.4,s[3]+rnd()*0.6,rnd(),rnd(),s[4]*(0.7+0.6*rnd()),2,1);
for(let i=0;i<8;i++)SMOKE.push(-2+rnd()*4,6,-3+rnd()*4,33+i*1.2,rnd(),rnd(),12,0,1);
{let q=7;const qr=()=>{q=(q*16807)%2147483647;return q/2147483647;};const gy=(x,z)=>H(x,z);
 for(let k=0;k<4;k++)FIRE.push(YL[0]+(qr()-.5)*.2,gy(YL[0],YL[1])+0.05,YL[1]+(qr()-.5)*.2,32.55+k*0.05,qr(),qr(),0.7,1,1);
 for(const[x,z,tb]of TUFTS)for(let k=0;k<4;k++)FIRE.push(x+(qr()-.5)*.6,gy(x,z)+0.1,z+(qr()-.5)*.6,tb+qr()*0.6,qr(),qr(),1.5+0.8*qr(),1,1);
 for(let k=0;k<40;k++){const u=qr(),an=qr()*6.283,rr=(0.12+0.3*qr())*6.6*(0.4+0.6*u);FIRE.push(YT[0]+Math.cos(an)*rr,gy(YT[0],YT[1])+0.2+u*7.2,YT[1]+Math.sin(an)*rr,33.9+u*0.9+qr()*0.4,qr(),qr(),2.0+1.8*qr(),0,1);}
 for(let k=0;k<3;k++)SMOKE.push(YT[0],gy(YT[0],YT[1])+6,YT[1],33.6+k*0.8,qr(),qr(),10,0,1);
 {const bx=YT[0]+0.9,bz=YT[1]+1.4;for(let k=0;k<5;k++)FIRE.push(bx+(qr()-.5)*.15,gy(bx,bz)+0.05,bz+(qr()-.5)*.15,31.7+k*0.05,qr(),qr(),0.9,1,-1);}}
{let w=11;const wr=()=>{w=(w*16807)%2147483647;return w/2147483647;};for(let k=0;k<420;k++)FIRE.push(-0.5,6.0,-0.8,14.3+wr()*0.6,wr(),wr(),0.3,3,-1);}
const pFire=partSet(fireP,FIRE),pSmoke=partSet(smokeP,SMOKE),pEmb=partSet(emberP,EMB);

/* ---------- framebuffers ---------- */
const SHN=LOWQ?1024:2048;
const shTex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,shTex);gl.texStorage2D(gl.TEXTURE_2D,1,gl.DEPTH_COMPONENT24,SHN,SHN);
gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_COMPARE_FUNC,gl.LEQUAL);
gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
const shFbo=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,shFbo);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,shTex,0);gl.drawBuffers([gl.NONE]);gl.readBuffer(gl.NONE);
const CF=HDR?gl.RGBA16F:gl.RGBA8;
function colTex(w,h){const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texStorage2D(gl.TEXTURE_2D,1,CF,w,h);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
 const f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);return{t,f,w,h};}
let RT=null;const MAXS=Math.min(4,gl.getParameter(gl.MAX_SAMPLES)||0);
function makeRT(w,h){if(RT){for(const o of RT.del)o();}
 const del=[];const res=colTex(w,h);let ms=null,msS=MAXS;
 const mk=(samples)=>{const f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);
  const c=gl.createRenderbuffer();gl.bindRenderbuffer(gl.RENDERBUFFER,c);if(samples)gl.renderbufferStorageMultisample(gl.RENDERBUFFER,samples,CF,w,h);
  if(samples)gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.RENDERBUFFER,c);
  const d=gl.createRenderbuffer();gl.bindRenderbuffer(gl.RENDERBUFFER,d);if(samples)gl.renderbufferStorageMultisample(gl.RENDERBUFFER,samples,gl.DEPTH_COMPONENT24,w,h);else gl.renderbufferStorage(gl.RENDERBUFFER,gl.DEPTH_COMPONENT24,w,h);
  gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,d);
  return{f,c,d,ok:gl.checkFramebufferStatus(gl.FRAMEBUFFER)===gl.FRAMEBUFFER_COMPLETE};};
 if(msS){ms=mk(msS);if(!ms.ok)ms=null;}
 if(!ms){gl.bindFramebuffer(gl.FRAMEBUFFER,res.f);const d=gl.createRenderbuffer();gl.bindRenderbuffer(gl.RENDERBUFFER,d);gl.renderbufferStorage(gl.RENDERBUFFER,gl.DEPTH_COMPONENT24,w,h);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,d);}
 const bl=[];let bw=w>>1,bh=h>>1;for(let i=0;i<5;i++){bl.push(colTex(Math.max(bw,1),Math.max(bh,1)));bw>>=1;bh>>=1;}
 RT={w,h,res,ms,bl,del};}

/* ---------- timeline ---------- */
const FA=44,FB0=47,FEND=75,FTOT=81;
const camKeys=[
 [0,[17,2.0,25],[1,2.6,0],40],[5,[22,3.4,15],[0,3.2,-2],42],[9.5,[12,24,22],[-10,-18,-130],50],
 [13.5,[40,70,-70],[-30,-55,-440],50],[18.5,[75,88,-210],[-20,-45,-390],50],[23,[55,58,-150],[-10,-28,-265],52],
 [27,[-24,24,-34],[2,6,-100],56],[30.5,[4.2,3.1,-12.5],[-2,2.4,-4.4],50],[34,[-16,4.2,-17],[-1.5,2,-3],48],
 [39,[24,8,25],[0,3,0],45],[44,[36,18,40],[0,3,-4],45],
 [47,[10,95,66],[0,0,-12],50],[53,[-22,58,46],[0,0,-20],50],[58,[30,40,-28],[0,-6,-95],52],
 [63,[-30,13,-9],[0,1,-36],56],[68,[12,3,13],[-3,6,-20],55],[72,[22,7,24],[0,3,0],45],[81,[34,13,38],[0,3,-3],45]];
const camA=camKeys.slice(0,11),camB=camKeys.slice(11);
function camAt(f){const K=f<FB0?camA:camB;f=Math.min(f,K[K.length-1][0]);let i=0;while(i<K.length-2&&K[i+1][0]<=f)i++;
 const k1=K[i],k2=K[i+1],k0=K[Math.max(i-1,0)],k3=K[Math.min(i+2,K.length-1)];
 const t=clamp((f-k1[0])/Math.max(k2[0]-k1[0],1e-3),0,1),s=t*t*(3-2*t);
 const cr=(a,b,c,d)=>a.map((_,j)=>{const p0=a[j],p1=b[j],p2=c[j],p3=d[j];return 0.5*((2*p1)+(-p0+p2)*s+(2*p0-5*p1+4*p2-p3)*s*s+(-p0+3*p1-3*p2+p3)*s*s*s);});
 return{pos:cr(k0[1],k1[1],k2[1],k3[1]),tgt:cr(k0[2],k1[2],k2[2],k3[2]),fov:mix(k1[3],k2[3],s)};}
const CT=[[0.6,6.2],[9.5,15.6],[16.5,23.2],[24,30.2],[30.5,36.6],[37,43.4],[48,54.2],[54.6,60.4],[61,67.2],[67.6,74.4]];
const caps=CT.map((t,i)=>[t[0],t[1],STR.c[i][0],STR.c[i][1],false]);caps.push([FA+0.5,FB0+0.7,STR.mid[1],STR.mid[0],true]);
function sceneT(f){return f<FB0?Math.min(f,FA+1):14+(f-FB0);}
function zFront(T){let lo=-600,hi=-11;if(tbAt(0,hi)<T)return hi;if(tbAt(0,lo)>T)return lo;for(let i=0;i<30;i++){const m=(lo+hi)/2;if(tbAt(0,m)<T)lo=m;else hi=m;}return lo;}

/* ---------- DOM ---------- */
const endEl=document.getElementById('mff_end'),l10=document.getElementById('mff_l10'),l30=document.getElementById('mff_l30');
const ppEl=document.getElementById('mff_pp'),tlEl=document.getElementById('mff_tl'),tlFill=tlEl.querySelector('i');
tlEl.querySelector('s').style.left=(FB0/FTOT*100)+'%';
function updDom(f,vp,W,Hh){
 endEl.classList.toggle('on',f>=FEND+0.5);
 const show=f>=FB0+1&&f<62;for(const[el,z]of[[l10,-18],[l30,-38]]){const p=[2.5,H(2.5,z)+0.5,z];
  const c=[vp[0]*p[0]+vp[4]*p[1]+vp[8]*p[2]+vp[12],vp[1]*p[0]+vp[5]*p[1]+vp[9]*p[2]+vp[13],0,vp[3]*p[0]+vp[7]*p[1]+vp[11]*p[2]+vp[15]];
  if(c[3]>0.1&&show){el.style.left=((c[0]/c[3]*.5+.5)*W)+'px';el.style.top=((1-(c[1]/c[3]*.5+.5))*Hh)+'px';el.style.opacity=1;}else el.style.opacity=0;}
 tlFill.style.width=(f/FTOT*100)+'%';}


/* ---------- burning captions ---------- */
const capP=program(HEAD+`in vec2 aQ;uniform vec4 uRect;out vec2 vUV;void main(){vUV=vec2(aQ.x*.5+.5,.5-aQ.y*.5);gl_Position=vec4(mix(uRect.xy,uRect.zw,aQ*.5+.5),0.,1.);}`,
HEAD+`in vec2 vUV;out vec4 o;uniform sampler2D uTex,uNoise;uniform float uIn,uBo,uT,uOut,uAsp,uRtl;
float hh(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*45758.5);}
void main(){vec4 c=texture(uTex,vUV);vec2 nu=vUV*vec2(uAsp,1.);
 float n=texture(uNoise,nu*.55).r*.62+texture(uNoise,nu*2.3+.37).b*.38;
 float x=uRtl>.5?1.-vUV.x:vUV.x;float rv=x*.78+n*.22;float R=uIn*1.3-.12;
 float vis=smoothstep(R+.015,R-.035,rv);float eIn=exp(-abs(rv-R)*26.)*step(uIn,.999);
 float nb=n*.72+vUV.y*.28;float B=uBo*1.2-.1;float bo=step(.001,uBo);
 float alive=mix(1.,smoothstep(B-.005,B+.03,nb),bo);float eOut=exp(-abs(nb-B)*30.)*bo;
 float ch=smoothstep(B+.16,B+.01,nb)*bo;
 float halo=texture(uTex,vUV+vec2(0.,.012)).a+texture(uTex,vUV-vec2(0.,.012)).a+texture(uTex,vUV+vec2(.006,0.)).a+texture(uTex,vUV-vec2(.006,0.)).a;
 vec3 col=c.a>0.?c.rgb/c.a:vec3(0.);col=mix(col,col*vec3(.3,.13,.06),ch);
 float a=c.a*vis*alive;float fl=.8+.2*sin(uT*19.+n*40.);
 vec3 g=vec3(5.,1.45,.22)*fl;
 vec3 rgb=col*a*1.75+g*(eIn*vis+eOut)*max(c.a,halo*.12)*1.1;
 float sp=step(.986,hh(floor(vUV*vec2(uAsp*70.,70.))+floor(uT*9.)))*exp(-max(B-nb,0.)*22.)*step(nb,B)*bo*step(.02,halo+c.a);
 rgb+=vec3(4.,1.2,.2)*sp;
 o=vec4(rgb*uOut,a);}`);
const fadeP=program(HEAD+`in vec2 aQ;void main(){gl_Position=vec4(aQ,0.,1.);}`,HEAD+`out vec4 o;uniform float uA;void main(){o=vec4(0.,0.,0.,uA);}`);
[capP,fadeP].forEach(p=>{gl.bindAttribLocation(p,0,'aQ');gl.linkProgram(p);});
const capCv=document.createElement('canvas'),cx2=capCv.getContext('2d');
const capTex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,capTex);
gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
const FONT='"Heebo","Rubik","Assistant","Noto Sans Hebrew","Noto Sans Arabic","Noto Sans Georgian","Segoe UI",Roboto,system-ui,sans-serif';
let capKey='',capBox=null;
function wrap(t,maxW){const cj=/[\u3040-\u30ff\u4e00-\u9fff]/.test(t),sp=cj?'':' ',w=cj?Array.from(t):t.split(' '),L=[];let cur='';for(const x of w){const tr=cur?cur+sp+x:x;if(cx2.measureText(tr).width>maxW&&cur){L.push(cur);cur=x;}else cur=tr;}if(cur)L.push(cur);return L;}
function buildCap(k,t,center,cssW){const dpr=Math.min(window.devicePixelRatio||1,2);
 const maxW=Math.min(cssW-44,center?760:620);const ft=center?clamp(cssW*.078,28,58):clamp(cssW*.062,21,36),fk=center?clamp(ft*.42,15,24):clamp(ft*.44,12,16);
 cx2.font=`800 ${ft}px ${FONT}`;const lines=wrap(t,maxW);const lw=Math.max(...lines.map(l=>cx2.measureText(l).width));
 cx2.font=`700 ${fk}px ${FONT}`;const kl=k?(center?wrap(k,maxW):[k]):[];const kw=kl.length?Math.max(...kl.map(l=>cx2.measureText(l).width))+(center?0:26):0;
 const pad=Math.round(ft*.75),lh=ft*1.18,kh=fk*1.5;
 const w=Math.ceil(Math.max(lw,kw)+pad*2),h=Math.ceil(pad*2+lines.length*lh+kl.length*kh+(kl.length&&!center?ft*.15:0));
 capCv.width=Math.ceil(w*dpr);capCv.height=Math.ceil(h*dpr);cx2.setTransform(dpr,0,0,dpr,0,0);cx2.clearRect(0,0,w,h);
 cx2.direction=RTL?'rtl':'ltr';cx2.textBaseline='alphabetic';
 const ax=center?w/2:(RTL?w-pad:pad);cx2.textAlign=center?'center':(RTL?'right':'left');let y=pad;
 if(kl.length&&!center){cx2.font=`700 ${fk}px ${FONT}`;try{cx2.letterSpacing=(fk*.08)+'px'}catch(_){}
  cx2.fillStyle='#ffd400';cx2.shadowColor='rgba(0,0,0,.8)';cx2.shadowBlur=8;y+=fk*1.05;
  const bx=RTL?ax:ax;cx2.fillRect(RTL?bx-14:bx,y-fk*.42,14,3);cx2.fillText(k,RTL?bx-22:bx+22,y);y+=fk*.45+ft*.15;try{cx2.letterSpacing='0px'}catch(_){}}
 cx2.font=`800 ${ft}px ${FONT}`;
 for(const l of lines){y+=lh*.86;const g=cx2.createLinearGradient(0,y-ft*.85,0,y+ft*.15);g.addColorStop(0,'#fffef8');g.addColorStop(.55,'#ffeccc');g.addColorStop(1,'#ffb84d');
  cx2.fillStyle=g;cx2.shadowColor='rgba(0,0,0,.9)';cx2.shadowBlur=ft*.9;cx2.fillText(l,ax,y);cx2.shadowBlur=ft*.35;cx2.fillText(l,ax,y);cx2.shadowBlur=0;cx2.fillText(l,ax,y);y+=lh*.14;}
 if(kl.length&&center){cx2.font=`600 ${fk}px ${FONT}`;cx2.fillStyle='#ffd400';cx2.shadowColor='rgba(0,0,0,.85)';cx2.shadowBlur=10;for(const l of kl){y+=kh;cx2.fillText(l,ax,y);}}
 gl.bindTexture(gl.TEXTURE_2D,capTex);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,capCv);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);
 return{w,h};}
function drawOverlays(f,T){const cssW=cv.clientWidth,cssH=cv.clientHeight;
 const fade=Math.max(sstep(FA-0.5,FA+0.6,f)*(1-sstep(FB0-0.2,FB0+0.9,f)),f<0.6?1-f/0.6:0,sstep(FEND,FEND+1.5,f)*0.8);
 gl.bindVertexArray(postVao);gl.bindBuffer(gl.ARRAY_BUFFER,quadBuf);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);gl.vertexAttribDivisor(0,0);
 gl.enable(gl.BLEND);
 if(fade>0){gl.useProgram(fadeP);gl.uniform1f(U(fadeP,'uA'),fade);gl.blendFunc(gl.ZERO,gl.ONE_MINUS_SRC_ALPHA);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);}
 let ci=-1;if(!Q.has('nocap'))for(let i=0;i<caps.length;i++)if(f>=caps[i][0]&&f<caps[i][1])ci=i;
 if(ci>=0){const c=caps[ci];const key=ci+'|'+cssW+'|'+cssH;if(key!==capKey){capKey=key;capBox=buildCap(c[2],c[3],c[4],cssW);}
  const inP=clamp((f-c[0])/1.0,0,1),bo=clamp((f-(c[1]-1.15))/1.15,0,1);
  const top=c[4]?(cssH-capBox.h)/2:Math.max(14,(cv.getBoundingClientRect().top||0))+10;
  const left=c[4]?(cssW-capBox.w)/2:(RTL?cssW-capBox.w-8:8);
  const x0=left/cssW*2-1,x1=(left+capBox.w)/cssW*2-1,y1=1-top/cssH*2,y0=1-(top+capBox.h)/cssH*2;
  gl.useProgram(capP);setU(capP,{uRect:[x0,y0,x1,y1],uIn:1-Math.pow(1-inP,2),uBo:bo,uT:f,uOut:OUT,uAsp:capBox.w/capBox.h,uRtl:RTL?1:0});
  gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,capTex);gl.uniform1i(U(capP,'uTex'),0);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,noiseTex);gl.uniform1i(U(capP,'uNoise'),1);
  gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);}
 gl.disable(gl.BLEND);}

/* ---------- render ---------- */
let scale=LOWQ?0.6:1,frameMs=16;
function resize(){const dpr=Math.min(window.devicePixelRatio||1,2);let w=Math.round(cv.clientWidth*dpr*scale),h=Math.round(cv.clientHeight*dpr*scale);
 const maxPix=LOWQ?900000:2300000;if(w*h>maxPix){const k=Math.sqrt(maxPix/(w*h));w=Math.round(w*k);h=Math.round(h*k);}
 w=Math.max(w,64);h=Math.max(h,64);if(!RT||RT.w!==w||RT.h!==h){cv.width=w;cv.height=h;makeRT(w,h);}}
function drawQuad(){gl.bindBuffer(gl.ARRAY_BUFFER,fsTri);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);gl.drawArrays(gl.TRIANGLES,0,3);}
[skyP,brightP,downP,upP,compP].forEach(p=>gl.bindAttribLocation(p,0,'aQ'));
[skyP,brightP,downP,upP,compP].forEach(p=>gl.linkProgram(p));
const postVao=gl.createVertexArray();

function render(f){
 resize();const W=RT.w,Hh=RT.h,asp=W/Hh;
 const prot=f>=FB0?1:0;const T=sceneT(f);
 const cam=camAt(f);let fov=cam.fov*Math.PI/180;
 if(asp<16/9){const hf=2*Math.atan(Math.tan(fov/2)*16/9);const vf=2*Math.atan(Math.tan(hf/2)/asp);fov=Math.min(mix(fov,vf,0.62),88*Math.PI/180);}
 const pos=cam.pos.slice(),tgt=cam.tgt;const gh=H(pos[0],pos[2])+1.2;if(pos[1]<gh)pos[1]=gh;
 const view=lookAt(pos,tgt,[0,1,0]),proj=persp(fov,asp,0.3,3200),vp=mmul(proj,view);
 const fwd=V3.norm(V3.sub(tgt,pos)),right=V3.norm(V3.cross(fwd,[0,1,0])),up=V3.cross(right,fwd);
 // atmosphere
 const sm=sstep(8,30,T)*(prot?mix(1,0.8,sstep(36,44,T)):1);
 const sunDir=V3.norm([0.62,0.52,0.58]);
 const sunCol=V3.mul(V3.lerp([3.0,2.7,2.25],[2.2,0.85,0.32],sm),mix(1,0.42,sm));
 const skyAmb=V3.mul(V3.lerp([.40,.52,.72],[.42,.24,.14],sm),mix(0.5,0.42,sm));
 const gndAmb=V3.mul(V3.lerp([.30,.25,.17],[.3,.13,.06],sm),0.38);
 const fogCol=V3.lerp([.60,.64,.66],[.40,.22,.12],sm);
 const fogDen=mix(0.0007,0.0040,sm);
 const zf=zFront(T);let fireLP=[0,H(0,zf)+5,zf],fireI=2.2*sstep(9,14,T)*(0.85+0.15*Math.sin(T*7.3));
 const burn=prot?0:sstep(30.5,40,T);
 if(prot){if(zf>-36)fireLP=[0,H(0,-38)+4,-38];fireI*=1-sstep(36,44,T);}
 else if(burn>0){fireLP=V3.lerp(fireLP,[0,4,-3],sstep(0,0.4,burn));fireI=Math.max(fireI,2.6*burn);}
 const fireCol=[1.0,0.42,0.12];
 const rings=prot?sstep(FB0+0.4,FB0+2,f)*(1-0.65*sstep(60,64,f)):0;
 // shadow
 const dcam=V3.len(V3.sub(tgt,pos));const E=clamp(dcam*0.9,30,320);const C=tgt;
 const lview=lookAt(V3.add(C,V3.mul(sunDir,500)),C,[0,1,0]),lproj=ortho(-E,E,-E,E,1,1100),lvp=mmul(lproj,lview);
 // tree LOD lists
 let nh=0,nl=0;const lod=110;
 for(let i=0;i<NT;i++){const o=i*12;const dx=treeData[o]-pos[0],dy=treeData[o+1]-pos[1],dz=treeData[o+2]-pos[2];
  const ff=dx*fwd[0]+dy*fwd[1]+dz*fwd[2];const d2=dx*dx+dy*dy+dz*dz;
  const inSh=Math.abs(treeData[o]-C[0])<E&&Math.abs(treeData[o+2]-C[2])<E*1.6;
  if(ff<-20&&!inSh)continue;
  if(d2<lod*lod){stageHi.set(treeData.subarray(o,o+12),nh*12);nh++;}else{stageLo.set(treeData.subarray(o,o+12),nl*12);nl++;}}
 gl.bindBuffer(gl.ARRAY_BUFFER,hiInst);gl.bufferSubData(gl.ARRAY_BUFFER,0,stageHi,0,nh*12);
 gl.bindBuffer(gl.ARRAY_BUFFER,loInst);gl.bufferSubData(gl.ARRAY_BUFFER,0,stageLo,0,nl*12);
 gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);gl.disable(gl.CULL_FACE);gl.disable(gl.BLEND);
 // shadow pass
 gl.bindFramebuffer(gl.FRAMEBUFFER,shFbo);gl.viewport(0,0,SHN,SHN);gl.clear(gl.DEPTH_BUFFER_BIT);gl.depthMask(true);
 gl.useProgram(shTreeP);setU(shTreeP,{uVP:lvp,uT:T,uProt:prot});
 gl.bindVertexArray(vShHi);if(nh)gl.drawElementsInstanced(gl.TRIANGLES,meshHi.count,gl.UNSIGNED_SHORT,0,nh);
 gl.bindVertexArray(vShLo);if(nl)gl.drawElementsInstanced(gl.TRIANGLES,meshLo.count,gl.UNSIGNED_SHORT,0,nl);
 gl.useProgram(shHouseP);setU(shHouseP,{uVP:lvp});gl.bindVertexArray(vShHouse.vao);gl.drawArrays(gl.TRIANGLES,0,vShHouse.count);
 if(!prot){gl.bindVertexArray(vShHouseA.vao);gl.drawArrays(gl.TRIANGLES,0,vShHouseA.count);}
 // main
 const target=RT.ms?RT.ms.f:RT.res.f;gl.bindFramebuffer(gl.FRAMEBUFFER,target);gl.viewport(0,0,W,Hh);
 gl.clearColor(0,0,0,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
 const common={uVP:vp,uCam:pos,uSunDir:sunDir,uSunCol:sunCol,uSkyAmb:skyAmb,uGndAmb:gndAmb,uFogCol:fogCol,uFogDen:fogDen,uFireP:fireLP,uFireCol:fireCol,uFireI:fireI,uT:T,uOut:OUT,uProt:prot,uSmoke:sm,uLVP:lvp,uShBias:0.0007+E*0.000006};
 const bindTex=(p)=>{gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,noiseTex);gl.uniform1i(U(p,'uNoise'),0);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,shTex);const l=U(p,'uShadow');if(l)gl.uniform1i(l,1);};
 // sky
 gl.depthMask(false);gl.useProgram(skyP);setU(skyP,common);bindTex(skyP);const th=Math.tan(fov/2);setU(skyP,{uF:fwd,uR:right,uUp:up,uTan:[th*asp,th]});
 gl.bindVertexArray(postVao);drawQuad();gl.depthMask(true);
 // terrain
 gl.useProgram(terP);setU(terP,common);setU(terP,{uRings:rings});bindTex(terP);gl.bindVertexArray(ter.vao);gl.drawElements(gl.TRIANGLES,ter.count,gl.UNSIGNED_INT,0);
 // house
 gl.useProgram(houseP);setU(houseP,common);setU(houseP,{uBurn:burn});bindTex(houseP);gl.bindVertexArray(vHouse.vao);gl.drawArrays(gl.TRIANGLES,0,vHouse.count);
 if(!prot){gl.bindVertexArray(vHouseA.vao);gl.drawArrays(gl.TRIANGLES,0,vHouseA.count);}
 // trees
 gl.useProgram(treeP);setU(treeP,common);bindTex(treeP);if(RT.ms)gl.enable(gl.SAMPLE_ALPHA_TO_COVERAGE);
 gl.bindVertexArray(vTreeHi);if(nh&&!(DBG&8))gl.drawElementsInstanced(gl.TRIANGLES,meshHi.count,gl.UNSIGNED_SHORT,0,nh);
 gl.bindVertexArray(vTreeLo);if(nl&&!(DBG&8))gl.drawElementsInstanced(gl.TRIANGLES,meshLo.count,gl.UNSIGNED_SHORT,0,nl);
 gl.disable(gl.SAMPLE_ALPHA_TO_COVERAGE);
 // particles
 gl.depthMask(false);gl.enable(gl.BLEND);
 const pc={uVP:vp,uCamR:right,uCamU:up,uCam:pos,uT:T,uProt:prot,uAsp:asp,uPy:proj[5],uResY:Hh,uOut:OUT,uSunCol:sunCol,uSkyAmb:skyAmb};
 gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.useProgram(smokeP);setU(smokeP,pc);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,noiseTex);gl.uniform1i(U(smokeP,'uNoise'),0);
 if(!(DBG&1))gl.bindVertexArray(pSmoke.vao),gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,pSmoke.n);
 gl.blendFunc(gl.ONE,gl.ONE);gl.useProgram(fireP);setU(fireP,pc);gl.uniform1i(U(fireP,'uNoise'),0);
 if(!(DBG&2))gl.bindVertexArray(pFire.vao),gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,pFire.n);
 gl.useProgram(emberP);setU(emberP,pc);if(!(DBG&4))gl.bindVertexArray(pEmb.vao),gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,pEmb.n);
 gl.disable(gl.BLEND);gl.depthMask(true);gl.disable(gl.DEPTH_TEST);
 drawOverlays(f,T);
 // resolve
 if(RT.ms){gl.bindFramebuffer(gl.READ_FRAMEBUFFER,RT.ms.f);gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER,RT.res.f);gl.blitFramebuffer(0,0,W,Hh,0,0,W,Hh,gl.COLOR_BUFFER_BIT,gl.NEAREST);}
 // bloom
 gl.bindVertexArray(postVao);const bl=RT.bl;
 gl.useProgram(brightP);gl.bindFramebuffer(gl.FRAMEBUFFER,bl[0].f);gl.viewport(0,0,bl[0].w,bl[0].h);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,RT.res.t);
 gl.uniform1i(U(brightP,'uTex'),0);setU(brightP,{uIn:1/OUT,uThr:1.4,uTx:[1/W,1/Hh]});drawQuad();
 gl.useProgram(downP);gl.uniform1i(U(downP,'uTex'),0);
 for(let i=1;i<bl.length;i++){gl.bindFramebuffer(gl.FRAMEBUFFER,bl[i].f);gl.viewport(0,0,bl[i].w,bl[i].h);gl.bindTexture(gl.TEXTURE_2D,bl[i-1].t);setU(downP,{uTx:[1/bl[i-1].w,1/bl[i-1].h]});drawQuad();}
 gl.useProgram(upP);gl.uniform1i(U(upP,'uTex'),0);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);
 for(let i=bl.length-1;i>0;i--){gl.bindFramebuffer(gl.FRAMEBUFFER,bl[i-1].f);gl.viewport(0,0,bl[i-1].w,bl[i-1].h);gl.bindTexture(gl.TEXTURE_2D,bl[i].t);setU(upP,{uTx:[1/bl[i].w,1/bl[i].h]});drawQuad();}
 gl.disable(gl.BLEND);
 // composite
 gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,W,Hh);gl.useProgram(compP);
 gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,RT.res.t);gl.uniform1i(U(compP,'uHdr'),0);
 gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,bl[0].t);gl.uniform1i(U(compP,'uBloom'),1);
 const fade=Math.max(sstep(FA-0.5,FA+0.6,f)*(1-sstep(FB0-0.2,FB0+0.9,f)),sstep(0,0,-f)*0,f<0.6?1-f/0.6:0,sstep(FEND,FEND+1.5,f)*0.78);
 setU(compP,{uIn:1/OUT,uExp:mix(0.92,1.0,sm),uFade0:0,uBloomK:(DBG&16)?0:0.4,uFade:0,uGr:(f*60)%97});drawQuad();
 updDom(f,vp,cv.clientWidth,cv.clientHeight);
}

/* ---------- loop & controls ---------- */
let film=0,playing=!Q.has('still'),last=0;
function tick(ts){const dt=last?Math.min((ts-last)/1000,0.1):0;last=ts;
 if(playing){film+=dt;if(film>=FTOT){film=FTOT;playing=false;ppEl.textContent='▶';}}
 const t0=performance.now();render(film);
 frameMs=mix(frameMs,dt*1000||16,0.05);
 if(!LOWQ&&dt>0){if(frameMs>40&&scale>0.55){scale=Math.max(0.55,scale-0.1);frameMs=25;}else if(frameMs<20&&scale<1){scale=Math.min(1,scale+0.05);frameMs=25;}}
 if(alive)raf=requestAnimationFrame(tick);}
ppEl.onclick=()=>{if(film>=FTOT)film=0;playing=!playing;ppEl.textContent=playing?'❚❚':'▶';};
document.getElementById('mff_again').onclick=()=>{film=0;playing=true;ppEl.textContent='❚❚';};
function seek(e){const r=tlEl.getBoundingClientRect();film=clamp((e.clientX-r.left)/r.width,0,1)*FTOT;}
tlEl.addEventListener('pointerdown',e=>{tlEl.setPointerCapture(e.pointerId);seek(e);tlEl.onpointermove=seek;});
tlEl.addEventListener('pointerup',()=>{tlEl.onpointermove=null;});
cv.addEventListener('click',()=>ppEl.click());
loadEl.classList.add('off');
if(Q.has('still')){render(film=parseFloat(Q.get('f')||'0'));}else raf=requestAnimationFrame(tick);

 })();
 return{close};}};

})();
