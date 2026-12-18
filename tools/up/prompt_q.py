# Prompt quality v2 (18.12.2026). Called from inject.py: h = prompt_q.apply(h, v).
# 1) bug fixes in the existing prompts: ru asked for Arabic output; "water is most important" contradicted the
#    priority order (8 variants had no priority order at all); "up to 10 actions" vs "up to 8" in the same call.
# 2) a quality block appended to RULES (wording, priority order, concrete actions with an example, costs,
#    consistency, no invention, style, self-check).
# 3) client-side: water actions sorted last whatever the model returns.
# Run only on sources that do not contain the marker yet (it inserts once): rebuild from the backed-up artifacts.
import re
Q_HE='''
[mfxQ2] מינוח מחייב: כתוב "ספוטים (גיצים)". קו חיץ ורצועת חיץ לא עוצרים את האש – הם מאטים אותה כדי שאפשר יהיה להשתלט עליה; כתוב כך ולעולם אל תבטיח שהאש תיעצר. הרמת נוף – עד 2/3 מגובה העץ, לא יותר.
סדר עדיפויות (גובר על כל מה שנכתב למעלה על מים ושלבים): חלק את השטח הסמוך לבתים לשלוש רמות סיכון לפי כמות הביומסה (עומס דלק, רצף צמרות, קרבה לבתים). קודם קווי חיץ – מהאזור המסוכן ביותר, ובאותה רמת סיכון מה שזול יותר קודם; מים לכיבוי (ברזים, קווים, לחץ) תמיד אחרונים – גם ברשימת הפעולות וגם באבני הדרך. עיקרון המים: מים חשובים, אבל זו שאלה של סדר עדיפויות. רשת מים היקפית יקרה מאוד, ולכן היא באה אחרי קווי החיץ, הדילול, הכריתה והרמת הנוף. לפי התקציב שנשאר קובעים איפה הכי דחוף להציב ברז כיבוי או רחבת כיבוי, כדי לשמור על רצף תפקודי. הכבאיות מגיעות עם מים משלהן: כשבוצעו כל ההכנות חוץ מרשת המים, האש מתפשטת לאט, צריך למלא מים פחות פעמים, ואין צורך במילוי מהיר. לעולם אל תכתוב שמים הם הדבר החשוב ביותר או שהם קודמים לקווי החיץ.
כל פעולה (text) היא הוראת עבודה במשפט או שניים קצרים: מה בדיוק (רוחב רצועה במטרים, אורך משוער, מספר עצים משוער), איפה (צד היישוב, רחוב או סימן שנראה בתצלום) ולמה. דוגמה לרמת הפירוט בלבד, לא להעתיק: "רצועה נקייה ברוחב 10 מ׳ לאורך 6 הבתים בקצה הצפון־מערבי, כ־180 מ׳: פינוי עשבייה יבשה וגזם, הרמת נוף לאורנים עד 2/3 מגובהם, והוצאת כ־15 אורנים עד 10 מ׳ מהקירות – האורנים הצפופים נוגעים בבתים במעלה המדרון." בלי ניסוחים כלליים כמו "לשפר את המוכנות". נקודת x,y של פעולה יושבת על הצמחייה שבה עובדים, לא על גג.
עלויות: טווח ריאלי בש״ח לכל פעולה; סכום אבני הדרך מתאים בערך ל־totalCost.
ציון הסיכון, riskWhy, summary ו־dangerSide מתאימים זה לזה ולמה שרואים בתצלום. מה שלא רואים – כתוב "לא נראה בתצלום" או שאל ב־questions; אל תמציא מספרים, חוקים, גופים או תוכניות מימון.
סגנון: עברית מקצועית ופשוטה של יועץ שטח, משפטים קצרים, בלי סימני קריאה, בלי אימוג׳י, בלי פתיחות וסיכומים כלליים, ובלי לכתוב שאתה בינה מלאכותית או מודל.
לפני שאתה עונה, בדוק בשקט: המצולע עוטף את הבתים ולא את היער; כל פעולה בתוך התמונה ובמקום הנכון; פעולות קווי החיץ לפני פעולות המים; אין סתירה בין המספרים; ה־JSON תקין.'''
Q_EN='''
[mfxQ2] Required wording: a fuel break does not stop a fire – it slows it so that it can be brought under control; write it that way and never promise that the fire will be stopped. Canopy raising: up to 2/3 of the tree height, no more. Wind-blown burning particles: "embers (spot fires)".
Priority order (this overrides anything above about water or phases): map the area next to the homes into three risk levels by biomass (fuel load, crown continuity, closeness to homes). Fuel breaks first – the highest-risk area first, and within the same risk level the cheaper work first; firefighting water (hydrants, mains, pressure) always last, in the actions list and in the milestones. Water principle: water matters, but it is a question of priorities. A perimeter water network is very expensive, so it comes after the fuel breaks, thinning, felling and canopy raising. With the budget that is left, decide where a hydrant or a fire-engine filling pad is most urgent, to keep functional continuity. Fire engines bring their own water: when all the preparation except the water network is done, the fire spreads slowly, they refill less often and fast refilling is not needed. Never write that water is the most important thing or that it comes before the fuel breaks.
Every action text is a work instruction in one or two short sentences: what exactly (strip width in metres, approximate length, approximate number of trees), where (side of the community, a street or a landmark visible in the photo) and why. An example of the level of detail only – do not copy it: "Clear a 10 m strip along the 6 houses on the north-west edge, about 180 m long: remove dry grass and slash, raise pine canopies to 2/3 of their height and remove about 15 pines within 10 m of the walls – the dense pines touch the homes uphill." No generic phrasing such as "improve readiness". An action's x,y sits on the vegetation to be worked, not on a roof.
Costs: a realistic range in the local currency for every action; the milestone costs add up roughly to totalCost.
risk, riskWhy, summary and dangerSide agree with each other and with what the photo shows. What cannot be seen – write "not visible in the photo" or ask in questions; never invent numbers, laws, agencies or funding programmes.
Style: plain professional language of a field consultant, short sentences, no exclamation marks, no emoji, no generic openings or wrap-ups, and never mention AI or a model. Every text value is in the output language this prompt requires.
Before answering, check silently: the polygon encloses the homes, not the forest; every action is inside the image and in the right place; fuel-break actions come before water actions; the numbers do not contradict each other; the JSON is valid.'''
# "water is always most important" -> "important, but a question of priorities; after fuel breaks, thinning, felling, canopy raising" (per variant language)
WATER_FIX=[
 ('is always very urgent and most important (functional continuity).','is important, but it is a question of priorities: a perimeter water network is very expensive, so it comes after the fuel breaks, thinning, felling and canopy raising (see the priority order below).'),
 ('مياه الإطفاء دائمًا عاجلة جدًا والأهم على الإطلاق (الاستمرارية الوظيفية).','مياه الإطفاء مهمة، لكنها مسألة أولويات: شبكة المياه المحيطية مكلفة جدًا، لذلك تأتي بعد خطوط العزل والتخفيف والقطع ورفع التاج (انظر ترتيب الأولويات أدناه).'),
 ('ხანძრის ჩასაქრობი წყალი ყოველთვის ძალიან გადაუდებელი და უმნიშვნელოვანესია (ფუნქციური უწყვეტობა).','ხანძრის ჩასაქრობი წყალი მნიშვნელოვანია, მაგრამ ეს პრიორიტეტების საკითხია: პერიმეტრული წყალსადენი ქსელი ძალიან ძვირია, ამიტომ ის სახანძრო ზოლების, გამოხშირვის, მოჭრისა და ვარჯის აწევის შემდეგ მოდის (იხ. პრიორიტეტების რიგი ქვემოთ).'),
 ('Вода для пожаротушения всегда очень срочна и важнее всего (функциональная непрерывность).','Вода для пожаротушения важна, но это вопрос приоритетов: периметральная водопроводная сеть очень дорогая, поэтому она идёт после противопожарных разрывов, прореживания, вырубки и подъёма кроны (см. порядок приоритетов ниже).'),
]
# the older "policy" sentence in the Israel/Arab variants says the same ("highest priority ... most important")
POLICY_FIX=[
 ('مياه الإطفاء (الحنفيات، الشبكة، الضغط، التدفق، الكهرباء الاحتياطية) – دائمًا أعلى أولوية ("إلزامي") ودرجة إلحاح "عاجل": فهي عاجلة جدًا والأهم على الإطلاق، لأنه بدون استمرارية وظيفية للمياه لا يوجد إطفاء؛ وبسبب ميزانيتها الكبيرة ليست بالضرورة المرحلة الأولى.',
  'مياه الإطفاء (الحنفيات، الشبكة، الضغط، التدفق، الكهرباء الاحتياطية) – درجة إلحاح "عاجل"، وهي مهمة، لكنها مسألة أولويات: تأتي بعد خطوط العزل والتخفيف والقطع ورفع التاج، لأن شبكة المياه المحيطية مكلفة جدًا؛ وبالميزانية المتبقية توضع حنفية أو ساحة تعبئة حيث الحاجة أكثر إلحاحًا.'),
 ('вода для пожаротушения (гидранты, сеть, давление, расход, резервное питание) – всегда наивысший приоритет («Обязательно») и срочность «Срочно»: это очень срочно и важнее всего, потому что без функциональной непрерывности водоснабжения тушить нечем; из-за большого бюджета это не обязательно первый этап.',
  'вода для пожаротушения (гидранты, сеть, давление, расход, резервное питание) – срочность «Срочно», это важно, но это вопрос приоритетов: она идёт после разрывов, прореживания, вырубки и подъёма кроны, потому что периметральная сеть очень дорогая; на оставшийся бюджет гидрант или площадку для заправки ставят там, где это срочнее всего.'),
]
TASK_FIX=[
 ('up to 10 actions at exact positions, ordered most severe first;','up to 8 actions at exact positions, in the priority order given above (fuel breaks from the most dangerous area, water last);'),
 ('עד 10 פעולות במיקום מדויק, מסודרות מהחמור ביותר;','עד 8 פעולות במיקום מדויק, לפי סדר העדיפויות (קווי חיץ מהאזור המסוכן ביותר, מים בסוף);'),
]
LANG_FIX={'ru':('Write all text values in Arabic (all text values in Arabic)','Write all text values in Russian (all text values in Russian)')}
SORT_OLD='.sort((p,q)=>(PR[p.priority]??3)-(PR[q.priority]??3))'
def _prompt_span(h):
  k=h.find('const prompt=`');assert k>0,'prompt';return k,h.find('`;',k)
def apply(h,v):
  if '[mfxQ2]' in h: return h
  assert '[mfxQ1]' not in h,(v,'old Q1 present: rebuild from the backed-up artifacts')
  if v in LANG_FIX:
    a,b=LANG_FIX[v];assert h.count(a)==1,(v,'lang');h=h.replace(a,b)
  k=h.find('const RULES=`');assert k>0,(v,'RULES');j=h.find('`;',k)
  r=h[k:j];n=0
  for a,b in WATER_FIX:
    if a in r: r=r.replace(a,b);n+=1
  assert n==1 or v=='he',(v,'water sentence',n)
  for a,b in POLICY_FIX:
    if a in r: r=r.replace(a,b)
  h=h[:k]+r+(Q_HE if v=='he' else Q_EN)+h[j:]
  k,j=_prompt_span(h);p=h[k:j];n=0
  for a,b in TASK_FIX:
    if a in p: p=p.replace(a,b);n+=1
  assert n==1,(v,'task 3',n)
  h=h[:k]+p+h[j:]
  if 'mfxWL' not in h:
    seg=h[h.find('const prompt='):]
    m=re.search(r'\\?"type\\?":\\?"([^"\\]*\|[^"\\]*)\\?"',seg);assert m,(v,'type enum')
    water=m.group(1).split('|')[7]
    assert h.count(SORT_OLD)==1,(v,'sort')
    new='.sort((p,q)=>{const w=a=>String(a.type||"").trim()===%s?1:0;/*mfxWL*/return (w(p)-w(q))||((PR[p.priority]??3)-(PR[q.priority]??3))})'%repr(water)
    h=h.replace(SORT_OLD,new)
  return h
