# Videos screen data per variant. Only films that exist in the variant's own language are listed.
import json,os,base64
D=os.path.dirname(os.path.abspath(__file__))
def _p(n):return 'data:image/webp;base64,'+base64.b64encode(open(os.path.join(D,'vid',n+'.webp'),'rb').read()).decode()
LANG={'he':'he','en':'en','il':'ar','ma':'ar','sa':'ar','es':'es','pt':'pt','ka':'ka','ru':'ru','ja':'ja','el':'el','it':'it','de':'de','tr':'tr','fr':'fr','ko':'ko','hr':'hr'}
# nav label, heading, lead, play, close, intro title, intro subtitle
T={
'he':('סרטונים','סרטונים','כל סרטון מתחיל רק כשלוחצים עליו.','הפעלה','סגירה','סרט הפתיחה','בית ביער, קיץ אחד, ומה אפשר לעשות לפני שהאש מגיעה.'),
'en':('Videos','Videos','Each film starts only when you tap it.','Play','Close','Opening film','A house in the forest, one summer, and what can be done before the fire arrives.'),
'ar':('فيديوهات','فيديوهات','كل فيلم يبدأ فقط عند الضغط عليه.','تشغيل','إغلاق','فيلم الافتتاح','بيت في الغابة، صيف واحد، وما يمكن فعله قبل وصول النار.'),
'es':('Vídeos','Vídeos','Cada vídeo empieza solo cuando lo toca.','Reproducir','Cerrar','Película de apertura','Una casa en el bosque, un verano, y lo que se puede hacer antes de que llegue el fuego.'),
'pt':('Vídeos','Vídeos','Cada vídeo só começa quando toca nele.','Reproduzir','Fechar','Filme de abertura','Uma casa na floresta, um verão, e o que se pode fazer antes de o fogo chegar.'),
'ka':('ვიდეოები','ვიდეოები','თითოეული ფილმი მხოლოდ შეხებისას იწყება.','ჩართვა','დახურვა','შესავალი ფილმი','სახლი ტყეში, ერთი ზაფხული და რისი გაკეთება შეიძლება ცეცხლის მოსვლამდე.'),
'ru':('Видео','Видео','Каждый фильм запускается только по нажатию.','Смотреть','Закрыть','Вступительный фильм','Дом в лесу, одно лето и что можно сделать до того, как придёт огонь.'),
'ja':('動画','動画','動画はタップしたときだけ再生されます。','再生','閉じる','オープニング映像','森の中の家、ある夏、そして火が来る前にできること。'),
'el':('Βίντεο','Βίντεο','Κάθε ταινία ξεκινά μόνο όταν την πατήσετε.','Αναπαραγωγή','Κλείσιμο','Εισαγωγική ταινία','Ένα σπίτι στο δάσος, ένα καλοκαίρι, και τι μπορεί να γίνει πριν φτάσει η φωτιά.'),
'it':('Video','Video','Ogni filmato parte solo quando lo toccate.','Riproduci','Chiudi','Film di apertura','Una casa nel bosco, un’estate, e cosa si può fare prima che arrivi il fuoco.'),
'de':('Videos','Videos','Jeder Film startet erst, wenn Sie ihn antippen.','Abspielen','Schließen','Einführungsfilm','Ein Haus im Wald, ein Sommer und was man tun kann, bevor das Feuer kommt.'),
'tr':('Videolar','Videolar','Her film yalnızca dokunduğunuzda başlar.','Oynat','Kapat','Tanıtım filmi','Ormanda bir ev, bir yaz ve ateş gelmeden önce yapılabilecekler.'),
'fr':('Vidéos','Vidéos','Chaque film ne démarre que lorsque vous le touchez.','Lire','Fermer','Film d’ouverture','Une maison dans la forêt, un été, et ce qu’on peut faire avant que le feu n’arrive.'),
'ko':('영상','영상','영상은 누를 때만 재생됩니다.','재생','닫기','오프닝 영상','숲속의 집, 어느 여름, 그리고 불이 오기 전에 할 수 있는 일.'),
'hr':('Videozapisi','Videozapisi','Svaki film počinje tek kad ga dodirnete.','Pokreni','Zatvori','Uvodni film','Kuća u šumi, jedno ljeto i što se može učiniti prije nego što vatra stigne.'),
}
# contact button, replay, subject prefix ({t} = film title)
CT={'he':('צור קשר','צפייה חוזרת','פנייה מ{t}'),'en':('Contact us','Watch again','Message from the film “{t}”'),
'ar':('تواصلوا معنا','مشاهدة مرة أخرى','رسالة من الفيلم «{t}»'),'es':('Contacto','Ver de nuevo','Mensaje desde la película «{t}»'),
'pt':('Contacte-nos','Ver de novo','Mensagem a partir do filme «{t}»'),'ka':('დაგვიკავშირდით','ხელახლა ნახვა','შეტყობინება ფილმიდან „{t}“'),
'ru':('Связаться с нами','Смотреть снова','Обращение после фильма «{t}»'),'ja':('お問い合わせ','もう一度見る','映像「{t}」からのお問い合わせ'),
'el':('Επικοινωνία','Δείτε ξανά','Μήνυμα από την ταινία «{t}»'),'it':('Contattaci','Guarda di nuovo','Messaggio dal film «{t}»'),
'de':('Kontakt','Erneut ansehen','Nachricht zum Film „{t}“'),'tr':('İletişim','Tekrar izle','“{t}” filminden mesaj'),
'fr':('Nous contacter','Revoir','Message suite au film « {t} »'),'ko':('문의하기','다시 보기','영상 「{t}」 관련 문의'),
'hr':('Kontaktirajte nas','Pogledaj ponovno','Poruka iz filma „{t}”')}
# intro durations (seconds) of the files the apps already serve as intro_<lang>.mp4
DUR={'he':100,'_':96}
HE_EXTRA=[
 dict(src='film_yaara_he.mp4',p='yaara',d=71,t='הסרט של יערה',s='ילדה שהבית שלה נשרף, וגדלה ללמד איך מצילים בית.'),
 dict(src='film_friend_he.mp4',p='friend',d=72,t='הסרט על החברה',s='שתי חברות, אותה אש. בית אחד נשאר.'),
]
CO='Modern Forest מבית א.א.י.נ.ך מסחר בע״מ · ח.פ. 516402872'
WK={'he':('Modern Forest מבצעת גם את העבודות','בקשת הצעת מחיר לביצוע עבודות'),
    'ar':('Modern Forest تنفّذ الأعمال أيضًا','طلب عرض سعر لتنفيذ أعمال'),
    'ru':('Modern Forest выполняет и сами работы','Запросить цену на работы')}
ISR=('he','il','ru')
def data(v):
  l=LANG[v];t=T[l];pi=_p('intro') if v=='he' else '@@DATA6@@'  # Sylvia: shared image slot 6 (see logo_fix.sylvia_images)
  films=[dict(src='intro_%s.mp4'%l,p=pi,d=DUR.get(l,DUR['_']),t=t[5],s=t[6])]
  # MF_FILMS_HOLD=1: live build without films 1+2 until the final versions arrive
  if v=='he' and not os.environ.get('MF_FILMS_HOLD'):films+=[dict(x,p=_p(x['p'])) for x in HE_EXTRA]
  c=CT[l]
  for f in films:f['subj']=c[2].format(t=f['t'])
  o=dict(dir='rtl' if l in('he','ar') else 'ltr',nav=t[0],h=t[1],lead=t[2],play=t[3],close=t[4],contact=c[0],again=c[1],films=films,co='',wk=None)
  if v in ISR:
    o['co']=CO;w=WK[l];o['wk']=dict(t=w[0],b=w[1],m='modernforest.global@gmail.com')
  return o
def js(v):
  return open(os.path.join(D,'patch_videos.js'),encoding='utf8').read().replace('__VID__',json.dumps(data(v),ensure_ascii=False).replace('</','<\\/'))
