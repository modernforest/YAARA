# תוכנית הפקה: שני סרטוני אולפן (9:16)

סטטוס: טיוטה הושלמה. שוט בדיקה 1-02 ב־720p נבדק (5 יחידות). ממתין לאישור המייסד.
מחליף את התוכנית הקודמת (95 שניות, 36 שוטים).

## החלטות במאי

- **אורך:** סרטון 1: חיתוך מלא של כ־55 שניות, וחיתוך של 40 שניות לפתיחת האפליקציה. סרטון 2: עד דקה של קולנוע, כדי שיהיה זמן לבנות את הדרמה. אחרי הקולנוע בשניהם: מחירון (6 שניות) וכרטיס סיום (5 שניות).
- **צילום:** לייב־אקשן מציאותי. עדשה אנמורפית 35 מ"מ, גרעין Kodak Vision3, עומק שדה רדוד ואור טבעי. העבר מצולם בשעת הזהב, ואחר כך בלילה באור כתום של אש מרחוק. ההווה מצולם באור בוקר נקי, בגווני ירוק־זית.
- **כל השוטים חדשים**, מ־Kling 4.0, ב־9:16 וב־1080p. לא משתמשים בהדמיות התלת־ממד הקיימות ולא בקליפים הישנים ב־16:9.
- **בלי אש על אנשים.** ילדות לא נמצאות ליד להבות. את האש רואים מרחוק, דרך זכוכית או בפריים בלי אנשים. הדרמה באה מהפנים, מהידיים על הזכוכית, מההחמצה ומהבית שאבד.
- **שתילה ותשלום:** החצר הלא מטופלת מופיעה בשוט הראשון (עשב יבש, ערימת עצים צמודה לקיר, ענפים מעל הגג). הספוטים (גיצים) נוחתים בדיוק שם.
- **קריינות = כתוביות** בגוף ראשון של יערה, בטיפוגרפיה מונפשת כמו ב־Studio cut. הסרטון עובד גם בלי קול. אם תגיע הקלטה של קול נשי, אשלב אותה.
- **מוזיקה:** פסקול מקורי שנבנה בכלי האודיו שלנו (make_studio_audio.py), בקצב 80 BPM. הסאונד הטבעי של Kling מוסר, ובמקומו בונים סאונד משלנו: רוח, ציפורים, צרצרים, פצפוץ אש ודלתות מכונית.
- **טכני:** 720×1280, H.264, ‎-16 LUFS, עד 20MB (יעד: 15MB). שוטי 1080p מוקטנים, וכולם מקבלים גרייד אחיד.
- **המסרים עוברים בתוך הסרט ולא רק בסוף:** היערכות מצילה את הבית. ספוטים (גיצים) נוחתים על שטח לא מטופל. קו חיץ מאט את האש. Modern Forest יודעת לעשות את זה (נאמר בכתובית של יערה הבוגרת: "היום, ב־Modern Forest...").

## סיום (חובה בכל סרטון)

1. **מחירון** (6 שניות, גרפיקה על רקע מטושטש של השוט האחרון):
   המחירון · תשלום חד־פעמי
   תקציר ₪29 · דוח מלא ₪49 · דוח מומחה ₪99 · סיור שטח – בהצעת מחיר
2. **כרטיס סיום** (5 שניות). מלמעלה למטה:
   - לוגו Modern Forest (הספר עם העצים והאש) + CONTROLLING NATURE
   - ישראל: "ייעוץ ותכנון להגנה מאש לנכסים גובלי יער ולשטחים מיוערים"
   - "Modern Forest מבצעת גם את העבודות" (בישראל: שורה בולטת, בצבע המותג)
   - modernforest.global@gmail.com (בלי טלפון)
   - שורה שמורה לאייקונים של הרשתות (‎@modernforest.global): המקום נשמר בפריסה, ובינתיים היא ריקה. היא תוצג רק כשהמייסד יודיע שהדפים פתוחים.
   - שורה קטנה בתחתית. ישראל: "Modern Forest מבית א.א.י.נ.ך מסחר בע״מ · ח.פ. 516402872". בינלאומי: "Modern Forest" בלבד.
   - גרסה טורקית: בלי אזכור של ישראל.

## Kling: הגדרות קבועות [אומת בתיעוד הרשמי, 18.12.2026]

- **API:** `POST https://api-singapore.klingai.com/omni-video/kling-4.0` לייצור, ו־`GET /tasks?task_ids=…` לשאילתה. היתרה נבדקת ב־`GET /account/costs`.
- **ייחוס דמות:** התמונה מ־`video/kling/refs/` עולה כ־`refer_image` עם מזהה (`@yaara`, `@friend`, `@adult`), והפרומפט מורה לשמור פנים, שיער ובגדים. לא צריך פריימי פתיחה.
- **פרמטרים:** `aspect_ratio 9:16`, `duration 5` (שוטים ארוכים 6), `resolution 1080p` (בדיקה: 720p).
- **מחיר:** 1080p עולה 1.5 יחידות לשנייה, כלומר 7.5 לשוט של 5 שניות. 720p עולה 1.0 לשנייה, כלומר 5 לשוט.
- **כלי:** `video/kling/kling.py` שולח את השוט, ממתין, מוריד ל־`video/kling/<film>/<shot>.mp4` ומדווח כמה יחידות ירדו.
- **"להימנע" (מסיים כל פרומפט):** `Avoid: morphing face, identity change, extra or fused fingers, deformed hands, flicker, warped background, cartoon, CGI, illustration, text, subtitles, watermark, logo, fire touching people, injury, firefighters, fire trucks.`
- **סגנון (נכנס לכל פרומפט):** `Photorealistic live-action feature film, 35mm anamorphic, Kodak Vision3 film grain, natural skin texture, shallow depth of field, motivated natural light, emotional Spielberg-style framing.`

**דמויות:**
- `@yaara`: יערה בת 8 (`yaara_kid.jpg`). שיער כהה מתולתל בקוקו גבוה, משקפי שמש על הראש, עור שזוף, עיניים חומות, חולצה ומכנסיים קצרים בירוק־זית. משקפי השמש הם מוטיב: הם עוברים איתה להווה.
- `@friend`: החברה, בת 8 (`friend_kid.jpg`). שיער חום ארוך וגלי, עיני לוז, נמשים, שמלה צהובה דהויה.
- `@adult`: יערה בת 30 (`yaara_adult.jpg`). אותם תווי פנים, מדי שטח בירוק־זית, משקפי שמש.
- הבית ביער: בית האבן מהרקע של `yaara_kid.jpg`, עם גג רעפים אדום וארובת אבן.

## בדיקה לפני אישור (כל שוט)

- **פנים:** אותה דמות כמו בייחוס. אין עיוות לאורך השוט, והעיניים סימטריות.
- **ידיים:** חמש אצבעות. אין אצבעות שמתמזגות, ואין יד שנעלמת או חודרת לגוף.
- **אש:** להבות וספוטים (גיצים) נראים אמיתיים. הספוטים נסחפים ברוח ולא יורדים כמו גשם. אין אש על אנשים, וגודל האש הגיוני.
- **כללי:** אין טקסט, לוגו או סימן מים. המצלמה לא קופצת. שנייה אחרונה פגומה לא פוסלת שוט, כי היא נחתכת.

---

# סרטון 1: "הבית ביער"

שני חיתוכים מאותם שוטים. אין שוט שנזרק.
- **חיתוך מלא: כ־55 שניות של קולנוע.** 14 שוטים: 1-01 (פתיחה מהאוויר) בהתחלה, ואחריה הטבלה שלמטה, ובסוף 1-11 (הבית שלה היום, "היום גם אני גרה ביער. בבית שמוכן."). כל שוט מקבל בו עוד כשנייה.
- **חיתוך האפליקציה: 40 שניות של קולנוע,** לפי הטבלה שלמטה.

## תסריט

| # | זמן | מה רואים | כתובית (קריינות) | מוזיקה וסאונד |
|---|---|---|---|---|
| 1-02 | 0:00 | יערה על נדנדה בחצר מוזנחת | הייתי בת 8. גרנו בבית בודד, בעומק היער. | פסנתר: מוטיב של 3 תווים. ציפורים, חריקת חבל |
| 1-03a | 0:04 | עשן באופק, יד של אבא על הכתף | השריפה פרצה ביער סמוך. אבא אמר שאין מה לדאוג. | צליל נמוך נכנס מתחת לפסנתר |
| 1-03 | 0:07.5 | ספוטים ראשונים באוויר, מול הפנים שלה | ואז הגיעו הספוטים (גיצים). | הפסנתר נעצר. רוח, דופק |
| 1-04 | 0:10.5 | מאקרו: הם נוחתים בערימת העצים שליד הקיר | הם נחתו בחצר שלא טופלה. בעשב היבש. בערימת העצים שליד הקיר. | פצפוץ קרוב, דופק |
| 1-05 | 0:14 | האש מטפסת על האורן אל הגג | לאורנים היו ענפים עד הקרקע. האש טיפסה בהם עד הגג. | שאגת אש, מיתרים עולים |
| 1-06 | 0:17 | אמא חוטפת אותה ורצה | – | שיא, דופק מהיר |
| 1-07 | 0:19.5 | מהחלון האחורי: הבית בוער ומתרחק | ניצלנו. | חיתוך לשקט. מנוע מרחוק, תו פסנתר אחד |
| 1-08 | 0:23 | בוקר: חורבות, נדנדה שרופה | הבית – לא. | רוח, אפר, תו ארוך |
| כרטיס | 0:26 | מסך שחור | לא האש שרפה לנו את הבית. **חוסר ההיערכות.** | שקט, ואז "היט" |
| 1-09 | 0:28.5 | יערה הבוגרת מורידה משקפיים | היום, ב־Modern Forest, אני מלמדת איך להציל את הבית. | המוטיב חוזר במלואו, כלי מיתר |
| 1-10 | 0:31.5 | יערה וצוות מפנים ערימת עצים מקיר של בית | מרחיקים את העצים מהקיר. מנקים את החצר. מרימים את הנוף. | פעימה רצה |
| S1 | 0:34.5 | ספוטים (גיצים) נכבים על קרקע נקייה | ספוטים (גיצים) על קרקע נקייה – נכבים. | פעימה |
| S2 | 0:37 | האש מגיעה לקו החיץ ונחלשת | קו חיץ מאט את האש – וניתן להשתלט עליה. | פעימה, אקורד פתוח |
| מחירון | 0:40 | גרפיקה | (מחירון) | "רייז" |
| סיום | 0:46 | כרטיס סיום (ראו "סיום") | – | חותמת סיום |

## שוטים

### 1-01 · מהאוויר · 5 שניות (4) · ירידת רחפן איטית · בלי דמות (`@yaara` לבית בלבד)
```
Use the small stone house with the red clay tile roof and stone chimney from @yaara as the house; no person in the shot.
Golden hour. Aerial view high above an endless dense pine forest; in a tiny clearing a single small old stone house with a red clay tile roof sits completely alone, pines pressing in on all sides, their branches hanging over the roof, dry yellow grass around it. Warm low sun, long shadows, soft haze over the treetops.
Camera: slow smooth drone descent and push-in toward the house.
[STYLE] [AVOID]
```
בדיקה: הבית דומה לבית מהייחוס. אין בתים נוספים. התנועה חלקה.

### 1-02 · הנדנדה · 5 שניות (בשימוש 4.5) · דולי איטי פנימה · `@yaara` · **שוט הבדיקה**
```
@yaara is the girl: keep her face, dark curly hair in a high ponytail with black sunglasses resting on top of her head, tanned skin, brown eyes, olive-green t-shirt and olive-green shorts exactly as in @yaara. The small stone house with the red clay tile roof and stone chimney from @yaara is her house.
Golden hour deep in a pine forest. The yard around the stone house is neglected: knee-high dry yellow grass, a thick carpet of dry pine needles, a tall pile of firewood stacked directly against the stone wall, low pine branches hanging over the red tile roof. The girl sits on an old wooden swing hanging by ropes from a pine branch, swinging gently. She never looks at the camera: she looks off to the side toward the forest, lost in her own world, with a small private smile, her ponytail moving with the swing. Warm sunlight backlights her through the trunks, dust and pollen float in the light.
Camera: slow steady dolly-in from a medium-wide shot to a medium shot.
[STYLE] [AVOID]
```
בדיקה: פנים כמו בייחוס. שתי ידיים על החבלים. החבלים מחוברים לענף. העשב היבש וערימת העצים נראים בבירור.
צילום t2 (1080p): **מאושר**. היא בפרופיל ומסתכלת אל היער.

### 1-03a · עשן באופק · 5 שניות (4.5) · סטטי, פוקוס זז · `@yaara`
```
Late afternoon. Close-up of the girl @yaara standing in the dry grass yard, looking at the horizon with a worried face. Far away above the pine forest a tall column of grey-brown smoke rises into a hazy amber sky. A man's large hand rests reassuringly on her shoulder; the man is out of frame except his hand and a blurred arm. He gives her shoulder a gentle squeeze; she glances up at him, then back at the smoke, still uneasy.
Camera: static, slow focus pull from the distant smoke to her eyes.
[STYLE] [AVOID]
```
בדיקה: העשן רחוק. יד הגבר עם חמש אצבעות ולא מתמזגת בכתף.

### 1-03 · הספוטים מגיעים · 5 שניות (4) · דחיפה איטית · `@yaara`
```
One continuous shot, no cuts. Medium close-up of the girl @yaara sitting still on the old wooden swing, in the same yard of knee-high dry yellow grass and dry pine needles, the pine trunks soft and out of focus behind her. The swing has stopped. The golden light has turned hazy amber and smoky. A few small glowing orange embers and grey ash flakes drift slowly sideways through the air on the wind, passing close to her face. She is not smiling: she slowly looks up at them, her expression turning from wonder to quiet fear. No fire, no flames and no house are visible in the frame.
Camera: very slow push-in to a close-up of her face.
[STYLE] [AVOID]
```
בדיקה: שוט רציף בלי חיתוך. הספוטים נסחפים ולא יורדים כגשם. אין אש בפריים. היא לא מחייכת למצלמה.
צילום 1 (t2): פסול בגלל חיתוך פנימי ופיצוץ ליד הבית. מ־2.5 שניות ואילך יש קלוז־אפ טוב שנשמר כחלופה.

### 1-04 · נחיתה בערימת העצים · 5 שניות (4) · מאקרו, דחיפה איטית · בלי דמות
```
Dusk, close-up at ground level, looking like real documentary wildfire footage shot on a cinema camera. A messy, real woodpile of split firewood logs of different sizes, stacked untidily and leaning directly against the rough old limestone wall of the house, with dry yellow grass and a thick layer of dry brown pine needles piled at its base. Real glowing orange embers, irregular in size, tumble in sideways on a gusty wind and lodge in the gaps between the logs and in the pine needles. Smoke starts to rise from the needles; then small, irregular, flickering real flames appear in the needles and on the dry bark at the bottom of the pile, growing slowly and unevenly, licking upward with turbulent shapes and real smoke. Background dark with soft orange bokeh.
Camera: very slow push-in at ground level.
[STYLE] [AVOID]
```
בדיקה: ערימת עצים אמיתית ולא מסודרת בעמודה, צמודה לקיר. להבות לא סדירות ואמיתיות, לא קווים זוהרים.
צילום t2: פסול. העצים מסודרים בעמודה מלאכותית, והאש נראית מצוירת.

### 1-05 · הסולם · 5 שניות (4) · הטיה למעלה · בלי דמות
```
Night, real wildfire documentary footage quality, shot on a cinema camera. A real Aleppo pine tree with dense, untrimmed, bushy branches growing all the way down to the ground, standing right next to the stone wall of a small house with a red clay tile roof. Burning dry grass at its base sends turbulent, irregular real flames and thick smoke into the lowest branches; the needles catch and the fire climbs branch by branch up the tree, with heavy smoke, flying sparks and real heat shimmer, until burning branches hang over the red tile roof. No people.
Camera: slow tilt up from the base of the tree to the crown, following the fire.
[STYLE] Avoid: glowing outlines, neon lines, silhouette illustration, stylized fire, CGI, cartoon, text, watermark, people.
```
בדיקה: אש אמיתית עם עשן וחום, לא קווים זוהרים. רואים בבירור ענפים נמוכים שמשמשים "סולם".
צילום t2: פסול. העץ צללית, והאש נראית כמו קווי ניאון.

### 1-06 · אמא · 5 שניות (4.5) · מצלמה ביד · `@yaara`
```
Night, smoky orange air. A mother seen from behind runs into the frame, kneels and scoops up the girl @yaara (same face, curly ponytail, sunglasses on head, olive-green clothes) in a tight embrace and carries her away toward a car with open doors. The girl's face is visible over her mother's shoulder, eyes wide, looking back. Far behind them, out of focus, an orange glow between the pine trunks. No flames near them.
Camera: handheld, follows them a few steps.
[STYLE] [AVOID]
```
בדיקה: פני הילדה מעל הכתף כמו בייחוס. ידי האם על הגב ולא חודרות לגוף. האש רק ברקע ומטושטשת.
צילום t2: **מאושר**. משתמשים ב־1.5–5 שניות.

### 1-07 · החלון האחורי · 6 שניות (5) · סטטי בתוך הרכב · `@yaara`
```
Night, dark. Inside the back of a car driving away down a dirt forest road. The girl @yaara (same face, curly ponytail, sunglasses on her head, olive-green t-shirt) kneels on the back seat facing backward and looks out through the REAR WINDOW. Through the rear glass, far away at the end of the dark road between black pine trees, the small stone house is burning: a bright orange fire glow and smoke rise above its red roof, and it slowly gets smaller as the car drives away. The orange glow lights the edge of her face softly. She does not move. A single tear runs down her cheek. The car bounces gently on the dirt road.
Camera: static, mounted inside the car, framing her face in three-quarter profile with the rear window and the distant burning house beside her.
[STYLE] [AVOID]
```
בדיקה: לילה. החלון האחורי, והבית בוער ומתרחק. אין פנים כפולות בהשתקפות. הדמעה עדינה.
צילום t2: הפנים והדמעה מצוינים, אבל השוט פסול: זה לא לילה, רואים רק חלון צד, והבית לא בוער.

### 1-08 · הבוקר שאחרי · 5 שניות (4) · דחיפה איטית · `@yaara` (קטנה בפריים)
```
Grey, misty morning. The burned ruins of the small stone house in the pine forest: only the blackened stone walls and the stone chimney still stand, the red roof is gone, black ash covers the yard, thin wisps of smoke rise. The burned ropes of the wooden swing hang from a charred pine branch, the seat lying in the ash. The girl @yaara stands small at the edge of the frame, seen from behind and slightly to the side, looking at the ruins. Muted, desaturated colors.
Camera: very slow push-in toward the chimney.
[STYLE] [AVOID]
```
בדיקה: הארובה והקירות דומים לבית. אין להבות. הילדה לא פגועה.

### כרטיס · 3 שניות · גרפיקה
"לא האש שרפה לנו את הבית." / "חוסר ההיערכות." (באדום־כתום)

### 1-09 · יערה היום · 5 שניות (4) · מעקב צדי, ואז היא מסתובבת · `@adult`
```
@adult is the woman: keep her face, dark curly hair in a high ponytail, tanned skin, black sunglasses, olive-green field uniform and boots exactly as in @adult.
Sunrise at the edge of a pine forest. She walks along a wide cleared firebreak strip of clean bare soil between the forest and a small village of stone houses. The pines along the strip are pruned high with clean trunks and no low branches, the yards beyond are tidy. She stops, turns toward camera and takes off her sunglasses with one hand, calm and determined.
Camera: smooth side tracking, ending in a medium close-up.
[STYLE] [AVOID]
```
בדיקה: פנים כמו בייחוס. יד אחת עם המשקפיים, חמש אצבעות. ההליכה טבעית. אין סמלים או כיתוב על המדים.
צילום t2: **מאושר**. משתמשים ב־0–4.0 שניות, כי בסוף המשקפיים מתעוותות.

### 1-10 · עבודה בשטח · 5 שניות (4) · מעקב עדין · `@adult`
```
@adult (same face, dark curly ponytail, olive-green field uniform, sunglasses pushed up on her head) stands in the yard of a stone house at the edge of a pine forest on a bright morning, talking with an older homeowner couple and pointing at a pile of firewood stacked against the house wall. Behind her, two workers in plain work clothes carry armfuls of logs away from the wall to a spot far from the house, and another worker on a ladder trims the low pine branches that hang over the roof. Dry grass in the yard has been cut short. Purposeful, calm.
Camera: gentle tracking shot around her.
[STYLE] [AVOID]
```
בדיקה: אין לוגו או כיתוב על הבגדים. אין כלים מעוותים. פני יערה כמו ב־1-09.

### S1 · קרקע נקייה (משותף) · 5 שניות (3.5) · מאקרו סטטי · בלי דמות
```
Dusk. Macro close-up at ground level on clean bare mineral soil and small gravel, no grass and no needles anywhere. Glowing orange embers drift down and land on the bare ground, glow for a moment, fade to dark grey and die out, each leaving a tiny wisp of smoke. Nothing around them catches.
Camera: static macro.
[STYLE] [AVOID]
```
בדיקה: הגיצים נכבים ולא מתלקחים. אין צמחייה בפריים.

### S2 · קו החיץ (משותף) · 6 שניות (4) · מנוף איטי למעלה · בלי דמות
```
Dusk, high wide angle. A low ground fire burns through dry grass under pine trees and creeps forward until it reaches the edge of a wide cleared firebreak strip of bare soil. At the strip the flames drop low, weaken and slow down. Beyond the strip, pines pruned high and the tidy yards and houses of a village stand untouched. Smoke drifts. No people.
Camera: slow crane-up revealing the strip and the village behind it.
[STYLE] [AVOID]
```
בדיקה: האש מאטה ונחלשת אבל לא נעלמת בבת אחת. אין להבות מעבר לרצועה.

### 1-11 · הבית שלה היום · 5 שניות (4) · דחיפה איטית · `@adult`
```
Warm evening. @adult (same face, dark curly ponytail, olive-green field uniform, sunglasses pushed up on her head) sits on the stone step of her own small stone house with a red tile roof deep in a pine forest, holding a mug. Around the house: a wide ring of clean gravel with no dry grass, the pines pruned high with clean trunks, the firewood stacked neatly far away from the house. She sips and looks out at the forest, calm and at peace.
Camera: slow push-in.
[STYLE] [AVOID]
```
בדיקה: הבית מזכיר את בית הילדות, אבל החצר נקייה. יד על הספל עם חמש אצבעות.

---

# סרטון 2: "שני הבהובים"

קולנוע: כ־40 שניות. 9 שוטי Kling (אחד מהם משותף) וכרטיס אחד.

## הסיפור

אחרי השריפה עוברת המשפחה של יערה למושב בקצה היער. בבית העץ ממול גרה ילדה בשמלה צהובה, והן נעשות החברות הכי טובות. כל לילה הן מהבהבות זו לזו פעמיים בפנס מהחלון: זה ה"לילה טוב" שלהן. החצר של יערה נקייה. בחצר של החברה יש עשב יבש, וערימת עצים צמודה לקיר. יערה כבר יודעת איך זה נגמר. היא מושכת בשרוול של אבא של החברה, והוא מחייך: "אחרי הקיץ נסדר". הקיץ מגיע מוקדם. בלילה אחד הספוטים (גיצים) נוחתים בערימת העצים. מפנים אותם באמצע הלילה, כל משפחה במכונית אחרת. כף יד על זכוכית, ואין זמן להיפרד. בבוקר, אחרי אותה אש ואותה רוח, הבית עם החצר הנקייה עומד, והבית ממול איננו. החברה עוברת לעיר רחוקה. כל לילה יערה מהבהבת פעמיים, ואף אחד לא עונה. היום יערה עוברת מבית לבית. מול בית מוגן היא מהבהבת פעמיים, ומחלון שם ילדה מהבהבת חזרה.

## תסריט

קולנוע: כ־58 שניות. 13 שוטי Kling, 2 שוטים משותפים (S1, S2) וכרטיס אחד.

| # | זמן | מה רואים | כתובית (קריינות) | מוזיקה וסאונד |
|---|---|---|---|---|
| 2-01 | 0:00 | לילה. יערה הבוגרת על מדרגה, מחזיקה פנס ישן | זה קרה גם לי. וגם לחברה הכי טובה שלי. | צלסטה: שני תווים, כמו שני הבהובים. צרצרים |
| 2-02 | 0:04 | שתי ילדות רצות ביער, יד ביד | אחרי השריפה עברנו למושב. היא גרה בבית ממול. | צלסטה ופסנתר, צחוק |
| 2-03 | 0:08 | לילה, שני חלונות, שני פנסים | כל לילה – שני הבהובים בפנס. זה היה ה"לילה טוב" שלנו. | שני התווים, מסונכרנים להבהובים |
| 2-04 | 0:12.5 | יערה מצביעה על הערימה, האבא מחייך | אצלם העצים היו צמודים לקיר. אמרתי לאבא שלה. הוא חייך: "אחרי הקיץ נסדר." | המוטיב במינור, נעצר |
| 2-05 | 0:16.5 | לילה: מהחלון, ספוטים נסחפים אל הבית ממול | הקיץ הגיע מוקדם. ואיתו הספוטים (גיצים). | רוח, דופק |
| 2-05b | 0:20.5 | מאקרו: הספוטים נוחתים בערימת העצים שליד קיר העץ | הם נחתו בדיוק שם. | פצפוץ, דופק |
| 2-06 | 0:24 | החברה במכונית, כף יד על הזכוכית | פינו אותנו באמצע הלילה. כל משפחה במכונית אחרת. | הכול נבלע, נשאר צליל גבוה |
| 2-07 | 0:28.5 | יערה במכונית השנייה, כף יד על הזכוכית | לא הספקנו להיפרד. | שני תווים, איטיים |
| 2-12 | 0:31.5 | החברה מול החלון האחורי, הבית שלה בוער | – | פסנתר, מיתרים נמוכים |
| 2-08 | 0:35.5 | בוקר: בית שלם מול אפר | אותה אש. אותה רוח. הבית עם החצר הנקייה – נשאר. | שקט, רוח |
| 2-09 | 0:40 | יערה בחלון, מהבהבת אל מגרש ריק | היא עברה לעיר רחוקה. כל לילה הבהבתי. אף אחד לא ענה. | שני תווים... ושקט |
| כרטיס | 0:44 | מסך שחור | לא האש שרפה לה את הבית. **חוסר ההיערכות.** | "היט" |
| S1 | 0:47 | ספוטים (גיצים) נכבים על קרקע נקייה | ספוטים (גיצים) על קרקע נקייה – נכבים. | מיתרים עולים |
| S2 | 0:50 | האש נחלשת בקו החיץ | קו חיץ מאט את האש – וניתן להשתלט עליה. | פעימה |
| 2-10 | 0:53.5 | יערה הבוגרת מהבהבת, וילדה בחלון עונה | היום, ב־Modern Forest, אני עוברת מבית לבית. ובכל בית מוכן – מישהו עונה. | שני תווים, והתשובה: המוטיב נפתח במלואו |
| מחירון | 0:58.5 | גרפיקה | (מחירון) | "רייז" |
| סיום | 1:04.5 | כרטיס סיום | – | חותמת סיום |

ההבהובים בפנס: Kling מייצר פנס דולק ויציב, ואת ההבהובים אני מייצר בעריכה, מסונכרנים לתווים.

## שוטים

בית החברה: weathered wooden house with a green door. הבית של יערה במושב: small white plastered house across a narrow village road.

### 2-01 · הפנס הישן · 5 שניות (4) · דחיפה איטית · `@adult`
```
@adult is the woman: keep her face, dark curly hair in a high ponytail, tanned skin, olive-green field uniform exactly as in @adult; her sunglasses are pushed up on top of her head.
Night. She sits alone on the wooden step of a porch at the edge of a dark pine forest, holding a small, old, scratched metal flashlight in both hands, switched off. She turns it slowly in her fingers and looks out into the darkness, remembering, eyes glistening. A warm porch lamp behind her, moonlight on the pines, crickets.
Camera: slow push-in from a medium shot to a close-up of her face and the flashlight.
[STYLE] [AVOID]
```
בדיקה: פנים כמו בייחוס. האצבעות סביב הפנס תקינות. היא לא מסתכלת למצלמה.

### 2-02 · שתיהן · 5 שניות (4) · מעקב לאחור · `@yaara` + `@friend`
```
@yaara is the first girl (dark curly ponytail, sunglasses on head, olive-green t-shirt and shorts). @friend is the second girl (long wavy brown hair, hazel eyes, freckles, faded yellow cotton dress). Keep both faces and outfits exactly as in their references.
Golden hour in a pine forest. The two 8-year-old girls run laughing hand in hand along a forest path toward the camera, hair bouncing, dust and light rays behind them.
Camera: steady tracking backward in front of them.
[STYLE] [AVOID]
```
בדיקה: שתי ילדות שונות, וכל אחת דומה לייחוס שלה. ידיים אחוזות בלי מיזוג. הריצה טבעית.

### 2-03 · שני חלונות · 5 שניות (4.5) · סטטי · `@yaara` + `@friend` (קטנות)
```
Night, wide shot across a narrow quiet village road at the edge of a pine forest. Left: the lit window of a small white plastered house, with @yaara in it. Right: the lit window of a weathered wooden house with a green door, with @friend in it. Each girl holds a small flashlight and points its beam at the other across the road. In the light of a street lamp, the yard of the wooden house shows dry tall grass and a firewood pile stacked against its wall. Stars, dark pines behind.
Camera: static.
[STYLE] [AVOID]
```
בדיקה: שתי קרני אור ברורות ושני בתים שונים. ערימת העצים צמודה לקיר העץ.

### 2-04 · "אחרי הקיץ" · 5 שניות (4) · קלוז אפ על יערה · `@yaara`
```
Afternoon, the yard of the weathered wooden house. Close-up of @yaara looking up seriously and pointing at a firewood pile stacked against the wooden wall. In the soft-focus foreground a friendly man in a work shirt, seen from the side with his face blurred, smiles, gently pats her head and stands up. She keeps looking at him, not convinced, then glances back at the woodpile.
Camera: slow focus pull from the man's hand to her face.
[STYLE] [AVOID]
```
בדיקה: היד על הראש לא חודרת לשיער. ההבעה של יערה רצינית.

### 2-05 · הספוטים בערימה · 5 שניות (4.5) · סטטי מאחורי יערה · `@yaara`
```
Night, inside a dark bedroom, over the shoulder of @yaara standing at the window. Across the road the weathered wooden house stands dark. Behind it the sky glows orange above the pine forest. Glowing embers drift on the wind across the road and settle into the firewood pile stacked against the wooden wall; a small flame starts in the dry grass at its base. The girl presses her palm to the glass.
Camera: static.
[STYLE] [AVOID]
```
בדיקה: הספוטים נסחפים. אין להבות ליד החלון. האש קטנה ובהתחלה.

### 2-05b · הספוטים בערימה של החברה · 5 שניות (3.5) · מאקרו · בלי דמות
```
Night, close-up at ground level, real documentary wildfire footage quality. A messy, real woodpile of split firewood stacked directly against the weathered wooden plank wall of a house, dry yellow grass and dry pine needles at its base. Real glowing orange embers tumble in sideways on a gusty wind and lodge between the logs and in the needles; smoke rises, small irregular real flames start in the needles and creep up the logs toward the dry wooden wall. Orange glow from far behind.
Camera: very slow push-in.
[STYLE] [AVOID]
```
בדיקה: קיר עץ, לא אבן. ערימה אמיתית ולא מסודרת. אש אמיתית.

### 2-06 · כף יד על הזכוכית · 6 שניות (5) · קלוז אפ · `@friend` · **שוט השיא**
```
Night, close-up through the side window of a car: @friend (same face, freckles, hazel eyes, long wavy brown hair, faded yellow dress) presses her open palm flat against the glass and looks out, tears in her eyes, searching for someone. Orange glow and passing headlights slide across the glass as the car starts to move. Smoke drifts outside.
Camera: static, locked to the car.
[STYLE] [AVOID]
```
בדיקה: כף יד שטוחה עם חמש אצבעות. נמשים ועיני לוז כמו בייחוס. הדמעה עדינה.

### 2-07 · יערה במכונית השנייה · 5 שניות (3) · קלוז אפ · `@yaara`
```
Night, close-up through the side window of a different car: @yaara (same face, curly ponytail with sunglasses on her head, olive-green t-shirt) presses her open palm flat against the glass and looks out toward the other side of the road, searching, eyes wet. Orange glow and passing headlights slide across the glass as the car pulls away. Smoke outside. Mirror composition of the previous shot: she faces the opposite direction.
Camera: static, locked to the car.
[STYLE] [AVOID]
```
בדיקה: כף יד שטוחה עם חמש אצבעות. המבט בכיוון ההפוך מ־2-06.

### 2-12 · החלון האחורי של החברה · 5 שניות (4) · סטטי בתוך הרכב · `@friend`
```
Night. Inside a car driving away down a narrow village road. @friend (same face, freckles, long wavy brown hair, faded yellow dress) kneels on the back seat and looks back through the rear window. Far down the road, through the glass, her weathered wooden house is burning, an orange glow and smoke rising between dark pines, slowly receding. Soft orange light on her face, a tear on her cheek.
Camera: static inside the car, her face in three-quarter profile beside the rear window.
[STYLE] [AVOID]
```
בדיקה: הבית מעץ, מתרחק. אין פנים כפולות בהשתקפות.

### 2-08 · הבוקר · 5 שניות (4.5) · מנוף איטי למעלה · `@yaara` (קטנה)
```
Grey smoky morning, high wide view of a narrow village road. Left: a small white plastered house stands untouched, with a clean gravel yard and pines pruned high. Directly across the road: only black ash and the burned frame of a wooden house, a charred rope swing hanging from a burned tree. @yaara stands small in the middle of the road between them, looking at the ashes.
Camera: slow crane-up revealing both sides.
[STYLE] [AVOID]
```
בדיקה: הניגוד ברור. אין להבות. הילדה לא פגועה.

### 2-09 · אף אחד לא עונה · 5 שניות (4) · סטטי מבחוץ · `@yaara`
```
Night, from outside looking in: @yaara stands in her lit bedroom window holding a lit flashlight pointed across the road. Across the road: an empty dark lot where a house used to be, only darkness and pine silhouettes. She waits, nothing answers, she slowly lowers the flashlight.
Camera: static, lonely wide composition.
[STYLE] [AVOID]
```
בדיקה: המגרש ריק וחשוך. הפנס דולק.

### כרטיס · 3 שניות · גרפיקה
"לא האש שרפה לה את הבית." / "חוסר ההיערכות."

### S2 · משותף עם סרטון 1

### 2-10 · מישהו עונה · 6 שניות (5) · דחיפה איטית · `@adult`
```
@adult (same face, curly ponytail, olive-green field uniform; sunglasses pushed up on top of her head) stands at blue hour on a village road at the edge of a pine forest, in front of a house with a clean gravel yard and pines pruned high. She raises a small old metal flashlight toward the house and switches it on, holding the beam steady. In a lit upstairs window a little girl of about 7 with short blond hair in pajamas raises her own small flashlight and points it back. The woman smiles.
Camera: slow push-in past her shoulder toward the window.
[STYLE] [AVOID]
```
בדיקה: הילדה בחלון שונה בבירור מהחברה. שני פנסים דולקים. אצבעות סביב הפנס.

---

# סדר ייצור ותקציב

**תקציב:** עד 5 חבילות של 64 יחידות, כלומר 320 יחידות (כולל החבילה שנקנתה). [נמסר] שוט שלא מושלם מייצרים שוב. כשהיחידות בחבילה נגמרות, כותבים לך "צריך עוד $9". אחרי סרטון 1 מקבל דיווח על ההוצאה בפועל.

| שלב | מה | יחידות (הערכה) |
|---|---|---|
| 1 | שוט בדיקה 1-02 ב־720p | 5 |
| 2 | 1-02 ב־1080p | 7.5 |
| 3 | סרטון 1: 1-03 עד 1-09, S1, S2 (8 שוטים) | 62 |
| 4 | סרטון 2: 8 שוטים | 62 |
| 5 | צילומים חוזרים (בערך 100% מהשוטים, כלומר כל שוט פעמיים) | 127 |
| **סה"כ** | | **כ־264 מתוך 320** |

אחרי כל שוט אתה מקבל: את הקליפ, כמה יחידות ירדו וכמה נשארו.
הסדר: קודם סרטון 1 בעברית, עריכה ואישור. אחר כך סרטון 2. שפות אחרות רק אחרי אישור.
