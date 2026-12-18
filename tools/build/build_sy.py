import json,re
src=open('/home/claude/gh/yaara/app/index.html',encoding='utf8').read()
a=src.index('<script>(function(){\n if(window.claude) return;');b=src.index('</script>',a)+len('</script>')
shim=src[a:b]
shim=shim.replace(" if(window.claude) return;\n","",1)
GT={'en':{'t':'Activate Sylvia','s':'Access is for subscribers and clients only.','ph':'Enter code','ok':'Enter','buy':'No code? Get access','chk':'Checking…','bad':'Invalid code','net':'Cannot reach the server, try again','msg':'Hi, I would like to get access to Sylvia'},
 'ar':{'t':'تفعيل سيلفيا','s':'الوصول للمشتركين والعملاء فقط.','ph':'أدخلوا الرمز','ok':'دخول','buy':'لا يوجد رمز؟ اطلبوا الوصول','chk':'جارٍ التحقق…','bad':'الرمز غير صحيح','net':'تعذّر الاتصال بالخادم، حاولوا مجددًا','msg':'مرحبًا، أرغب في الحصول على وصول إلى سيلفيا'},
 'es':{'t':'Activar Sylvia','s':'Acceso solo para suscriptores y clientes.','ph':'Introduzca el código','ok':'Entrar','buy':'¿Sin código? Solicite acceso','chk':'Comprobando…','bad':'Código no válido','net':'No se puede conectar con el servidor, inténtelo de nuevo','msg':'Hola, quisiera acceso a Sylvia'},
 'pt':{'t':'Ativar Sylvia','s':'Acesso apenas para subscritores e clientes.','ph':'Introduza o código','ok':'Entrar','buy':'Sem código? Peça acesso','chk':'A verificar…','bad':'Código inválido','net':'Sem ligação ao servidor, tente de novo','msg':'Olá, gostaria de ter acesso à Sylvia'},
 'ru':{'t':'Активировать Сильвию','s':'Доступ только для подписчиков и клиентов.','ph':'Введите код','ok':'Войти','buy':'Нет кода? Получить доступ','chk':'Проверка…','bad':'Неверный код','net':'Нет связи с сервером, попробуйте ещё раз','msg':'Здравствуйте, я хочу получить доступ к Сильвии'},
 'ka':{'t':'სილვიას გააქტიურება','s':'წვდომა მხოლოდ გამომწერებისა და კლიენტებისთვის.','ph':'შეიყვანეთ კოდი','ok':'შესვლა','buy':'კოდი არ გაქვთ? მოითხოვეთ წვდომა','chk':'მოწმდება…','bad':'კოდი არასწორია','net':'სერვერთან კავშირი ვერ დამყარდა, სცადეთ ხელახლა','msg':'გამარჯობა, მსურს სილვიაზე წვდომა'},
 'ja':{'t':'シルビアを有効化','s':'ご利用は契約者・お客様のみです。','ph':'コードを入力','ok':'入る','buy':'コードがない場合はこちら','chk':'確認中…','bad':'コードが正しくありません','net':'サーバーに接続できません。もう一度お試しください','msg':'シルビアの利用を希望します'},
 'el':{'t':'Ενεργοποίηση της Σίλβιας','s':'Η πρόσβαση είναι μόνο για συνδρομητές και πελάτες.','ph':'Εισαγάγετε κωδικό','ok':'Είσοδος','buy':'Δεν έχετε κωδικό; Αποκτήστε πρόσβαση','chk':'Έλεγχος…','bad':'Μη έγκυρος κωδικός','net':'Δεν είναι δυνατή η σύνδεση με τον διακομιστή, δοκιμάστε ξανά','msg':'Γεια σας, θα ήθελα πρόσβαση στη Σίλβια'},
 'it':{'t':'Attiva Silvia','s':'L’accesso è riservato ad abbonati e clienti.','ph':'Inserite il codice','ok':'Entra','buy':'Non avete un codice? Richiedete l’accesso','chk':'Verifica…','bad':'Codice non valido','net':'Impossibile raggiungere il server, riprovate','msg':'Buongiorno, vorrei avere accesso a Silvia'},
 'de':{'t':'Sylvia aktivieren','s':'Der Zugang ist nur für Abonnenten und Kunden.','ph':'Code eingeben','ok':'Weiter','buy':'Kein Code? Zugang anfragen','chk':'Wird geprüft…','bad':'Ungültiger Code','net':'Server nicht erreichbar, bitte erneut versuchen','msg':'Guten Tag, ich möchte Zugang zu Sylvia'},
 'tr':{'t':'Silvia’yı etkinleştir','s':'Erişim yalnızca aboneler ve müşteriler içindir.','ph':'Kodu girin','ok':'Gir','buy':'Kodunuz yok mu? Erişim isteyin','chk':'Kontrol ediliyor…','bad':'Geçersiz kod','net':'Sunucuya ulaşılamıyor, tekrar deneyin','msg':'Merhaba, Silvia’ya erişim istiyorum'},
 'fr':{'t':'Activer Sylvia','s':'L’accès est réservé aux abonnés et aux clients.','ph':'Saisissez le code','ok':'Entrer','buy':'Pas de code ? Demander l’accès','chk':'Vérification…','bad':'Code invalide','net':'Serveur injoignable, réessayez','msg':'Bonjour, je souhaite avoir accès à Sylvia'},
 'ko':{'t':'실비아 활성화','s':'구독자와 고객만 이용할 수 있습니다.','ph':'코드 입력','ok':'입장','buy':'코드가 없으신가요? 이용 신청','chk':'확인 중…','bad':'잘못된 코드입니다','net':'서버에 연결할 수 없습니다. 다시 시도하세요','msg':'안녕하세요, 실비아 이용을 신청합니다'},
 'hr':{'t':'Aktiviraj Silviju','s':'Pristup je samo za pretplatnike i klijente.','ph':'Upišite kod','ok':'Uđi','buy':'Nemate kod? Zatražite pristup','chk':'Provjera…','bad':'Neispravan kod','net':'Poslužitelj nije dostupan, pokušajte ponovno','msg':'Dobar dan, želim pristup Silviji'}}
old_T=re.search(r" var T=he\?\{.*?\};\n",shim,flags=re.S).group(0)
shim=shim.replace(old_T," var GT="+json.dumps(GT,ensure_ascii=False)+";var T=GT[A.lang]||GT.en;\n",1)
shim=shim.replace("d.dir=he?'rtl':'ltr'","d.dir=A.lang==='ar'?'rtl':'ltr'")
VL={'en':'en','il':'ar','ma':'ar','sa':'ar','es':'es','pt':'pt','ka':'ka','ru':'ru','ja':'ja','el':'el','it':'it','de':'de','tr':'tr','fr':'fr','ko':'ko','hr':'hr'}
s=open('/home/claude/sylall/index.html',encoding='utf8').read();i=s.find('window.__MF=')+len('window.__MF=');o,e=json.JSONDecoder().raw_decode(s,i)
for v,l in VL.items():
  h=o['H'][v];k=h.find('<head>')+len('<head>');assert k>5,v
  cfg='<script>window.YAARA_API="https://yaara-api.modanyshay.workers.dev";window.APP={name:"Sylvia",lang:"%s"};</script>'%l
  o['H'][v]=h[:k]+cfg+shim+h[k:]
# split build (18.12.2026): loader holds pick + images + 3D sources; every variant is a separate file app/v/<k>.html, fetched on demand
import hashlib,os
OUT='/home/claude/gh/sylvia/app/'
os.makedirs(OUT+'v',exist_ok=True)
keys=[k for k in o['H'] if k!='pick']
for k in keys: open(OUT+'v/'+k+'.html','w',encoding='utf8').write(o['H'][k])
B=hashlib.sha256(''.join(o['H'][k] for k in keys).encode()).hexdigest()[:10]
lo={'H':{'pick':o['H']['pick']},'K':keys,'B':B,'I':o['I'],'X':o['X']}
js=json.dumps(lo,ensure_ascii=False,separators=(',',':')).replace('</','<\\/').replace('\u2028','\\u2028').replace('\u2029','\\u2029').replace('<!--','\\u003c!--')
pre=s[:i].replace('<title>Sylvia · Modern Forest</title>','<title>Sylvia · Modern Forest</title><link rel="manifest" href="manifest.webmanifest"><meta name="theme-color" content="#0b3d2a">')
tail=open('/home/user/yaara/tools/build/sy_loader.js',encoding='utf8').read()
open(OUT+'index.html','w',encoding='utf8').write(pre+js+';\n'+tail+'</script></body></html>')
sw=open('/home/user/yaara/tools/build/sw_tpl.js',encoding='utf8').read().replace('@NAME@','sylvia-'+B).replace('@PRE@',json.dumps(['./','./index.html','./icon-192.png']))
open(OUT+'sw.js','w',encoding='utf8').write(sw)
print('ok loader',len(pre+js+tail),'variants',len(keys),'build',B)
