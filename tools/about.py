EMAIL = 'Modanys@hotmail.com'
A = {
 'he': dict(rtl=1, h='על המפתח', name='שי מודני', role='מומחה להגנה מאש לנכסים גובלי יער ולשטחים מיוערים',
   lines=['לוחם אש לשעבר','קצין היערות הארצי לשעבר בישראל','קצין יערות ותשתיות מים במחוז מרכז','מומחה ליעור ולהגנה מאש, מייסד Modern Forest'],
   p='את יערה פיתח כדי שכל יישוב יקבל את מה שעד היום דרש יועץ מומחה – מפה, סדרי עדיפויות, עלויות ומכתבים לגורמים.',
   q='שאלות, בקשות והצעות:', go='בואו נתחיל'),
 'en': dict(rtl=0, h='About the developer', name='Shai Modani', role='Fire protection expert for forest-adjacent properties and woodlands',
   lines=["Former firefighter","Former National Forestry Officer of Israel","Former Forest & Water Infrastructure Officer, Central District","Forestry and fire-protection expert, founder of Modern Forest"],
   p='He built Sylvia so every community gets what used to require an expert consultant – a map, priorities, costs and letters to the authorities.',
   q='Questions, requests, ideas:', go="Let's start"),
 'il': dict(rtl=1, h='عن المطوّر', name='شاي موداني', role='خبير في حماية الممتلكات المجاورة للغابات والمناطق الحرجية من الحرائق',
   lines=['رجل إطفاء سابق','ضابط الغابات القُطري سابقًا في إسرائيل','ضابط الغابات والبنى التحتية للمياه في المنطقة الوسطى سابقًا','خبير في التحريج والحماية من الحرائق، مؤسس Modern Forest'],
   p='طوّر سدرة لكي يحصل كل تجمّع سكني على ما كان يتطلّب حتى اليوم مستشارًا خبيرًا – خريطة، أولويات، تكاليف ورسائل إلى الجهات المسؤولة.',
   q='أسئلة، طلبات واقتراحات:', go='لنبدأ'),
 'ar': dict(rtl=1, h='عن المطوّر', name='شاي موداني', role='خبير في حماية الممتلكات المجاورة للغابات والمناطق الحرجية من الحرائق',
   lines=['رجل إطفاء سابق','ضابط غابات سابق','خبير في التحريج وإدارة الغابات','خبير في الحماية من حرائق الغابات، مؤسس Modern Forest'],
   p='طوّر سدرة لكي يحصل كل تجمّع سكني على ما كان يتطلّب حتى اليوم مستشارًا خبيرًا – خريطة، أولويات، تكاليف ورسائل إلى الجهات المسؤولة.',
   q='أسئلة، طلبات واقتراحات:', go='لنبدأ'),
 'es': dict(rtl=0, h='Sobre el desarrollador', name='Shai Modani', role='Experto en protección contra incendios de propiedades junto al bosque y zonas arboladas',
   lines=['Ex bombero','Ex Oficial Forestal Nacional de Israel','Ex Oficial de Montes e Infraestructuras Hidráulicas del Distrito Central','Experto en selvicultura y protección contra incendios, fundador de Modern Forest'],
   p='Creó Encina para que cada población tenga lo que antes exigía un consultor experto: un mapa, prioridades, costes y cartas a las administraciones.',
   q='Preguntas, solicitudes, ideas:', go='Empezar'),
 'pt': dict(rtl=0, h='Sobre o criador', name='Shai Modani', role='Especialista em proteção contra incêndios de propriedades junto à floresta e áreas arborizadas',
   lines=['Antigo bombeiro','Antigo Oficial Florestal Nacional de Israel','Antigo Oficial de Florestas e Infraestruturas de Água do Distrito Central','Especialista em silvicultura e proteção contra incêndios, fundador da Modern Forest'],
   p='Criou a Flora para que cada localidade tenha o que antes exigia um consultor especializado: um mapa, prioridades, custos e cartas às entidades.',
   q='Perguntas, pedidos, ideias:', go='Começar'),
 'ka': dict(rtl=0, h='დეველოპერის შესახებ', name='შაი მოდანი', role='ტყის მოსაზღვრე საკუთრებისა და ტყიანი ტერიტორიების ხანძრისგან დაცვის ექსპერტი',
   lines=['ყოფილი მეხანძრე','ისრაელის ყოფილი ეროვნული სატყეო ოფიცერი','ცენტრალური ოლქის ტყისა და წყლის ინფრასტრუქტურის ყოფილი ოფიცერი','მეტყევეობისა და ხანძრისგან დაცვის ექსპერტი, Modern Forest-ის დამფუძნებელი'],
   p='მან შექმნა ია, რათა ყველა დასახლებამ მიიღოს ის, რაც აქამდე ექსპერტ-კონსულტანტს მოითხოვდა – რუკა, პრიორიტეტები, ხარჯები და წერილები უწყებებისთვის.',
   q='კითხვები, თხოვნები, იდეები:', go='დავიწყოთ'),
}
def esc(t):
    t = t.replace('\\', '\\\\').replace("'", "\\'")
    return t
def about_js(code):
    a = A[code]; d = 'rtl' if a['rtl'] else 'ltr'
    L = "[" + ",".join("'" + esc(x) + "'" for x in a['lines']) + "]"
    js = ("window.__mfAbout=function(){var D=document,o=D.createElement('div');o.dir='%s';"
      "o.style.cssText='position:fixed;inset:0;z-index:2147483001;background:radial-gradient(600px 420px at 50%% 10%%,rgba(255,106,43,.30),transparent 60%%),#050b08;display:flex;align-items:center;justify-content:center;padding:20px;overflow:auto;font-family:Heebo,Cairo,system-ui,sans-serif;color:#eef6f0';"
      "var c=D.createElement('div');c.style.cssText='max-width:420px;width:100%%;display:grid;gap:12px;text-align:center';"
      "function E(t,x,st){var e=D.createElement(t);e.textContent=x;if(st)e.style.cssText=st;c.appendChild(e);return e}"
      "E('div','MODERN FOREST · CONTROLLING NATURE','font-size:11px;letter-spacing:2px;color:#ffc23d;direction:ltr');"
      "E('div','%s','font-size:14px;font-weight:700;color:#9fb8a8');"
      "E('div','%s','font-size:38px;font-weight:900;line-height:1.1;background:linear-gradient(90deg,#ff6a2b,#ffc23d 50%%,#3ee08a);-webkit-background-clip:text;background-clip:text;color:transparent');"
      "E('div','%s','font-size:16px;font-weight:800;color:#ffd59a');"
      "var u=D.createElement('div');u.style.cssText='display:grid;gap:6px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.1);border-radius:14px;padding:12px';"
      "%s.forEach(function(x){var i=D.createElement('div');i.textContent='• '+x;i.style.cssText='font-size:15px';u.appendChild(i)});c.appendChild(u);"
      "E('div','%s','font-size:15px;line-height:1.6;color:#cfe2d6');"
      "E('div','%s','font-size:13px;color:#9fb8a8;margin-bottom:-6px');"
      "var m=D.createElement('a');m.href='mailto:%s';m.textContent='%s';m.style.cssText='direction:ltr;font-size:18px;font-weight:800;color:#fff;text-decoration:none;background:rgba(255,255,255,.08);border:1px solid rgba(255,194,61,.5);border-radius:12px;padding:12px';c.appendChild(m);"
      "var b=D.createElement('button');b.type='button';b.textContent='%s';b.style.cssText='font:inherit;font-size:19px;font-weight:800;min-height:56px;border:0;border-radius:14px;color:#fff;cursor:pointer;background:linear-gradient(135deg,#ff7a3d,#e0400c);box-shadow:0 8px 30px rgba(255,106,43,.4)';"
      "b.onclick=function(){o.remove()};c.appendChild(b);o.appendChild(c);D.body.appendChild(o)};"
      ) % (d, esc(a['h']), esc(a['name']), esc(a['role']), L, esc(a['p']), esc(a['q']), EMAIL, EMAIL, esc(a['go']))
    assert '"' not in js and '</' not in js
    return js
OLD_END = "o.remove()}s.onclick=end"
NEW_END = "o.remove();try{window.__mfAbout&&window.__mfAbout()}catch(x){}}s.onclick=end"
def patch(doc, code):
    assert doc.count(OLD_END) == 1 and doc.count('window.__mfIntro=function') == 1, code
    doc = doc.replace(OLD_END, NEW_END)
    doc = doc.replace('window.__mfIntro=function', about_js(code) + 'window.__mfIntro=function')
    return doc
