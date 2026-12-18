# תוכנית הפקה: שני סרטוני אולפן (9:16)

סטטוס: טיוטה הושלמה. ממתין לשוטי בדיקה.

## החלטות במאי (משותף לשני הסרטונים)

- **שפה ויזואלית:** צילום קולנועי מציאותי. עדשה אנמורפית, גרעין פילם, אור טבעי. בסיפור העבר שולטת שעת הזהב, ובלילה שולט אור כתום של אש מרחוק. ההווה (יערה הבוגרת) צבוע בירוק־זית ובאור בוקר נקי.
- **בלי אש על אנשים.** ילדות לא נמצאות ליד להבות. את האש רואים מרחוק, דרך זכוכית, בהשתקפות או בלי אנשים בפריים. הדרמה באה מפנים, מידיים על זכוכית, מבית שאבד ומפרידה.
- **מבנה של שתילה ותשלום:** בתחילת כל סרטון מראים את החצר הלא מטופלת: עשב יבש, ערימת עצים צמודה לקיר וענפים מעל הגג. בהמשך הספוטים (גיצים) נוחתים בדיוק שם.
- **קריינות:** הקריינות היא הטקסט שעל המסך, בגוף ראשון של יערה, בטיפוגרפיה מונפשת כמו ב־Studio cut. רוב הצפייה ברשתות היא בלי קול, ולכן הסרטון עובד גם כך. אם תגיע הקלטה של קול נשי (טלפון, חדר שקט, קריאה איטית של אותו טקסט), אשלב אותה. אם לא תגיע, הסרטון יוצא בלי קריינות קולית.
- **מוזיקה ופסקול:** נבנים בכלי האודיו שלנו (make_studio_audio.py). הקצב הוא 80 BPM (פעמה = 0.75 שנייה), ואורך כל שוט הוא מספר שלם של פעמות. הסאונד כולל אווירת יער, רוח, פצפוץ אש ודלתות מכונית.
- **טכני:** 720×1280 כמו הסרטון באפליקציה, H.264 ו־‎-16 LUFS. הקידוד בשני מעברים, כך שהקובץ יהיה קטן מ־20MB (יעד: 18MB). שוטי Kling ב־1080p יוקטנו ויצבעו לגרייד אחיד.
- **סיום קבוע:** מחירון, אחריו לוגו יערה, ואחריו הלוגו של Modern Forest עם CONTROLLING NATURE.

## הגדרות Kling (קבועות לכל השוטים)

**תמונה (Kling Image 4.0):** 2K, 9:16, 4 תוצאות לכל יצירה. תמונת הייחוס עולה בשדה ייחוס דמות/פנים, בעוצמה הגבוהה ביותר שמותרת. בוחרים את התמונה הטובה ביותר מתוך הארבע.

**וידאו (Kling Video):** Image to Video, התמונה שנבחרה משמשת כפריים פתיחה. 5 שניות, 1080p, 9:16, בלי סאונד. מצב האיכות הגבוה ביותר שזמין ב־1080p.

**Negative prompt לכל הנפשה (מדביקים בכל פעם):**
```
morphing face, changing identity, extra fingers, fused fingers, deformed hands, extra limbs, flicker, jitter, warped background, sudden camera shake, cartoon, CGI, illustration, painting, text, subtitles, watermark, logo, fire on people, burns, injury, blood, firefighter, fire truck, fast motion
```

**העלאה:** `video/kling/yaara/shotNN.mp4` לסרטון 1, ו־`video/kling/friend/shotNN.mp4` לסרטון 2. NN הוא מספר השוט בטבלה, למשל shot02.mp4.

**בדיקה לפני אישור (בכל שוט):**
- **פנים:** אותה דמות כמו בייחוס (שיער, עיניים, עור). אין עיוות במהלך 5 השניות, והעיניים סימטריות.
- **ידיים:** חמש אצבעות, בלי אצבעות שמתמזגות ובלי יד שנעלמת.
- **אש:** להבות וספוטים (גיצים) נראים אמיתיים. הספוטים נסחפים ברוח ולא נופלים כמו גשם. אין אש על אנשים, והאש בגודל הגיוני.
- **כללי:** אין טקסט, לוגו או סימן מים. המצלמה לא קופצת. אם רק השנייה האחרונה פגומה, זה בסדר: אחתוך אותה.

**דמויות (לכתיבת פרומפטים):**
- יערה הילדה (`yaara_kid.jpg`): 8-year-old girl, dark curly hair in a high ponytail, tanned skin, brown eyes, olive-green t-shirt and olive-green shorts.
- החברה (`friend_kid.jpg`): 8-year-old girl, long wavy brown hair, hazel eyes, freckles, faded yellow cotton dress.
- יערה הבוגרת (`yaara_adult.jpg` ו־`yaara_adult_face.jpg`, שתיווצר בשלב 0): 30-year-old woman, dark curly hair in a high ponytail, tanned skin, brown eyes, olive-green field uniform, sunglasses pushed up on her head. בתמונת הייחוס היא עם משקפי שמש. לכן בשלב 0 יוצרים פעם אחת תמונת פנים עם עיניים גלויות, ומאז מעלים אותה כייחוס.
- בית הילדות (סרטון 1): הבית מהרקע של `yaara_kid.jpg`. small old stone house, red clay tile roof, stone chimney, alone in a dense pine forest.

---

# סרטון 1: "הבית ביער" (יערה)

אורך: כ־95 שניות. 21 שוטים, מהם 17 של Kling.

## תסריט

| # | זמן | כתובית / קריינות | מוזיקה וסאונד |
|---|---|---|---|
| 01 | 0:00 | הייתי בת 8. | פסנתר: מוטיב של 3 תווים. ציפורים, רוח באורנים |
| 02 | 0:05 | גרנו בבית קטן בעומק היער, מוקף עצים מכל הצדדים. | פסנתר |
| 03 | 0:10 | החצר לא טופלה שנים. אף אחד לא חשב על זה. | פסנתר, זמזום חרקים |
| 04 | 0:13 | השריפה פרצה ביער סמוך. | צליל נמוך נכנס מתחת לפסנתר |
| 05 | 0:18 | אבא אמר שאין מה לדאוג. היא רחוקה. | פסנתר נעצר באמצע משפט |
| 06 | 0:22 | ואז הגיעו הספוטים (גיצים). | רוח מתגברת, דופק לב |
| 07 | 0:26 | הם נחתו בחצר. בעשבייה היבשה. | פצפוץ קרוב, דופק |
| 08 | 0:31 | לאורנים היו ענפים עד הקרקע. האש טיפסה בהם עד הצמרות. | שאגת אש, צליל עולה |
| 09 | 0:35 | אמא מצאה אותי בחצר. | שיא |
| 10 | 0:39 | ניצלנו. הבית – לא. | חיתוך לשקט. רק מנוע מכונית מרחוק |
| 11 | 0:44 | הבית שלנו ועוד כמה בתים נשרפו כליל. החצרות שלהם לא טופלו. | פסנתר, תו אחד ארוך |
| 12 | 0:49 | (מסך שחור) שנים אחר כך הבנתי: **לא האש שרפה לנו את הבית. חוסר ההיערכות.** | שקט, ואז "היט" |
| 13 | 0:54 | היום אני יערה. ואני לא מחכה שהאש תגיע. | כלי מיתר עולים, המוטיב חוזר בגדול |
| 14 | 0:58 | קו חיץ. חצר נקייה. הרמת נוף. | פעימה רצה |
| 15 | 1:03 | ספוטים (גיצים) שנוחתים על קרקע נקייה – נכבים. אין להם מה להדליק. | פעימה |
| 16 | 1:07 | האש מגיעה לקו החיץ, מאטה – וניתן להשתלט עליה. | פעימה |
| 17 | 1:11 | היום גם אני גרה בתוך היער. אבל בבית כזה. | חם, פתוח |
| 18 | 1:16 | היום אני מלמדת אתכם להציל את הבית שלכם. | חם, פתוח |
| 19 | 1:20 | (כרטיס) קק"ל · מדיניות למניעת שריפות יער · 2025 – קווי חיץ לא מונעים שריפה. הם מאטים את התפשטותה – ומאפשרים להשתלט עליה. | פעימה שקטה |
| 20 | 1:25 | מחירון (ראו בהמשך) | "רייז" |
| 21 | 1:30 | לוגו יערה ← Modern Forest · CONTROLLING NATURE | חותמת סיום |

**מחירון (שוט 20, גרפיקה על רקע מטושטש של שוט 17):** המחירון · תשלום חד־פעמי ליישוב / תקציר ₪29 / דוח מלא ₪49 / דוח מומחה ₪99 / סיור שטח – הצעת מחיר / Modern Forest מבצעת גם את העבודות.

## רשימת שוטים

### 1-01 · הבית מלמעלה · 5.25 שניות · דחיפה איטית מלמעלה
דמות: אין. ייחוס: `yaara_kid.jpg` (רק בשביל הבית).
```
IMAGE: Aerial view from high above a dense pine forest at golden hour, a single small old stone house with a red clay tile roof and stone chimney sits alone in a tiny clearing, surrounded by tall pines on all sides, overgrown dry yellow grass around the house, warm low sun, long shadows, soft haze. Photorealistic cinematic film still, anamorphic lens, Kodak Vision3 film grain, vertical 9:16, no text.
```
```
VIDEO: Slow smooth drone descent and push-in toward the stone house, pine tops sway gently in the wind, birds cross the frame far away, calm golden light. Steady camera, no cuts.
```
בדיקה: הבית דומה לבית שבייחוס (אבן ורעפים אדומים), אין בתים נוספים, התנועה חלקה.

### 1-02 · יערה בחצר · 4.5 שניות · דולי איטי פנימה
דמות: יערה הילדה. ייחוס: `yaara_kid.jpg`.
```
IMAGE: An 8-year-old girl with dark curly hair in a high ponytail, tanned skin, brown eyes, olive-green t-shirt and olive-green shorts, sits on an old wooden swing hanging from a pine branch in the yard of a small stone house with a red tile roof, deep in a pine forest. The yard is overgrown with knee-high dry yellow grass, pine needles everywhere. Golden hour backlight through the trees, dust in the air, she smiles softly and looks off-frame. Medium-wide shot. Photorealistic cinematic film still, anamorphic 50mm, shallow depth of field, Kodak Vision3 film grain, natural skin texture, vertical 9:16, no text.
```
```
VIDEO: The girl swings gently back and forth, her ponytail moves with the motion, dry grass sways in a light breeze, golden dust floats in the light. Slow dolly-in toward her. Calm, nostalgic.
```
בדיקה: פנים כמו בייחוס, ידיים על החבלים (5 אצבעות), החבלים מחוברים לענף, העשב יבש ונראה בבירור.

### 1-03 · פרטי החצר · 3.75 שניות · פאן איטי
דמות: אין.
```
IMAGE: Close-up detail of the side of an old stone house in a pine forest: a stack of firewood piled directly against the stone wall, dry tall yellow grass touching the wooden door frame, low pine branches hanging over the red tile roof, gutter full of dry pine needles. Warm late afternoon light. Photorealistic cinematic film still, macro detail, shallow depth of field, film grain, vertical 9:16, no text.
```
```
VIDEO: Slow lateral pan along the wall from the firewood pile up to the pine branches over the roof, dry grass and needles stir slightly in the breeze. Quiet, ominous calm.
```
בדיקה: ערימת העצים צמודה לקיר, ענפים מעל הגג, אין אש.

### 1-04 · עשן באופק · 4.5 שניות · מצלמה סטטית ונשימה קלה
דמות: יערה הילדה, מגב או מפרופיל. ייחוס: `yaara_kid.jpg`.
```
IMAGE: Over-the-shoulder shot from behind the same 8-year-old girl with dark curly hair in a high ponytail, olive-green t-shirt, standing in a dry grass yard at the edge of a pine forest, looking at a tall column of grey-brown smoke rising far away above the forest on the horizon. Sky turning hazy amber. Photorealistic cinematic film still, anamorphic lens, film grain, vertical 9:16, no text.
```
```
VIDEO: Wind gently moves the girl's ponytail and the dry grass, the distant smoke column slowly billows and drifts sideways, the light dims slightly. Nearly static camera with subtle handheld breathing.
```
בדיקה: העשן רחוק (לא בחצר), השיער מתנועע ברוח באופן טבעי.

### 1-05 · היד של אבא · 3.75 שניות · קלוז אפ, פוקוס זז
דמות: יערה הילדה, ואבא בלי פנים. ייחוס: `yaara_kid.jpg`.
```
IMAGE: Close-up of the same 8-year-old girl with dark curly hair in a high ponytail, brown eyes, looking up with a worried expression; a man's large hand rests reassuringly on her shoulder, the man is out of frame except his hand and blurred arm. Amber hazy light, smoke-tinted sky behind. Photorealistic cinematic film still, 85mm, shallow depth of field, natural skin texture, film grain, vertical 9:16, no text.
```
```
VIDEO: The man's hand gives a gentle squeeze on her shoulder, the girl looks up and then turns her eyes back toward the horizon, still uneasy. Slow focus shift from the hand to her eyes.
```
בדיקה: יד הגבר עם 5 אצבעות ולא מתמזגת בכתף, פני הילדה יציבים.

### 1-06 · אפר יורד · 4.5 שניות · מצלמה סטטית
דמות: יערה הילדה. ייחוס: `yaara_kid.jpg`.
```
IMAGE: Medium close-up of the same 8-year-old girl with dark curly hair in a high ponytail, olive-green t-shirt, holding out her open palm, tiny flakes of grey ash and a few small glowing orange embers drifting down around her like snow, orange-red sky behind dark pine silhouettes, wind in her hair. Photorealistic cinematic film still, anamorphic lens, film grain, vertical 9:16, no text.
```
```
VIDEO: Ash flakes and small glowing embers drift slowly through the air carried by the wind, one grey ash flake lands softly on her palm, she looks at it, then up at the sky. Static camera, wind moves her hair.
```
בדיקה: יד פתוחה עם 5 אצבעות. מה שנוחת על היד הוא אפר אפור ולא גץ בוער. הספוטים נסחפים ולא נופלים ישר.

### 1-07 · ספוטים (גיצים) בעשב · 4.5 שניות · מאקרו, דחיפה איטית
דמות: אין.
```
IMAGE: Extreme macro close-up at ground level in a dry overgrown yard: several glowing orange embers lying in dry yellow grass and pine needles, thin curls of white smoke rising, one tiny flame just starting to catch on a dry grass blade, dark background with orange bokeh. Photorealistic cinematic film still, macro lens, shallow depth of field, film grain, vertical 9:16, no text.
```
```
VIDEO: More glowing embers drift down and land in the dry grass, smoke thickens, the tiny flame grows and spreads to neighboring grass blades. Very slow push-in at ground level.
```
בדיקה: האש נראית אמיתית ולא מצוירת, הגידול הדרגתי, אין פיצוץ.

### 1-08 · האש מטפסת · 4.5 שניות · הטיה למעלה
דמות: אין.
```
IMAGE: Low-angle shot of a tall pine tree with dense branches all the way down to the ground, flames climbing from burning dry grass at its base up the low branches toward the crown, dusk sky glowing orange, sparks rising. No people. Photorealistic cinematic film still, anamorphic lens, film grain, vertical 9:16, no text.
```
```
VIDEO: The flames climb branch by branch up the tree like a ladder, sparks rise into the sky. Slow tilt up from the base to the crown, following the fire.
```
בדיקה: רואים בבירור ענפים נמוכים שמשמשים "סולם", האש עולה מלמטה ולא מופיעה פתאום למעלה.

### 1-09 · אמא · 3.75 שניות · מצלמה ביד
דמות: יערה הילדה ואמא (מגב). ייחוס: `yaara_kid.jpg`.
```
IMAGE: Dusk, smoky orange air, a woman seen from behind kneels and wraps her arms tightly around the same 8-year-old girl with dark curly hair in a high ponytail and olive-green t-shirt; the girl's face is visible over the woman's shoulder, eyes wide. Far in the background, out of focus, an orange glow between the trees. Photorealistic cinematic film still, 50mm, shallow depth of field, film grain, vertical 9:16, no text.
```
```
VIDEO: The mother holds the girl tightly, then stands up lifting her and turns away from the glow, walking away from camera. Handheld camera follows slightly. Smoke drifts across the frame.
```
בדיקה: פני הילדה מעל הכתף כמו בייחוס, ידי האם על הגב של הילדה ולא חודרות לגוף, האש רק ברקע ומטושטשת.

### 1-10 · החלון האחורי · 5.25 שניות · מצלמה סטטית בתוך הרכב
דמות: יערה הילדה. ייחוס: `yaara_kid.jpg`.
```
IMAGE: Night, inside a moving car, the same 8-year-old girl with dark curly hair in a high ponytail kneels on the back seat looking out through the rear window; through the glass, far away down a forest road, a small stone house glows orange among dark pines. Her face is lit by faint orange light and partly reflected in the glass. Photorealistic cinematic film still, anamorphic lens, shallow depth of field, film grain, vertical 9:16, no text.
```
```
VIDEO: The car drives away, the glowing house slowly recedes and gets smaller through the rear window, the car gently bounces on the dirt road, the girl does not move, a single tear runs down her cheek. Static camera inside the car.
```
בדיקה: ההשתקפות בזכוכית לא יוצרת פנים כפולות מעוותות. הבית מתרחק ולא מתקרב. הדמעה עדינה, בלי בכי מוגזם.

### 1-11 · הבוקר שאחרי · 5.25 שניות · דחיפה איטית
דמות: יערה הילדה (קטנה בפריים). ייחוס: `yaara_kid.jpg`.
```
IMAGE: Grey morning, the burned ruins of a small stone house in a pine forest: only the stone walls and the chimney still stand, the roof is gone, black ash covers the ground, thin wisps of smoke, the burned remains of a wooden swing hang from a charred branch. The same 8-year-old girl with dark curly hair in a high ponytail stands small at the edge of the frame, looking at the ruins. Muted desaturated colors. Photorealistic cinematic film still, wide shot, film grain, vertical 9:16, no text.
```
```
VIDEO: Thin smoke wisps rise slowly from the ash, a light wind stirs grey ash on the ground, the girl stands still. Very slow push-in toward the chimney.
```
בדיקה: הארובה והקירות דומים לבית משוט 01, הילדה בלי פגיעה, אין להבות.

### 1-12 · כרטיס שחור (גרפיקה, בלי Kling) · 4.5 שניות
"שנים אחר כך הבנתי:" / "לא האש שרפה לנו את הבית. חוסר ההיערכות."

### 1-13 · יערה הבוגרת · 4.5 שניות · דולי פנימה איטי (חיתוך תואם לשוט 10)
דמות: יערה הבוגרת. ייחוס: `yaara_adult_face.jpg` + `yaara_adult.jpg`.
```
IMAGE: Close-up of a 30-year-old woman with dark curly hair in a high ponytail, tanned skin, brown eyes, sunglasses pushed up on her head, olive-green field uniform shirt, standing at the edge of a pine forest at sunrise, calm determined expression, looking straight past the camera. Clean morning light, green pines behind. Photorealistic cinematic film still, 85mm, shallow depth of field, natural skin texture, film grain, vertical 9:16, no text.
```
```
VIDEO: The woman takes a slow breath, a slight wind moves loose curls, she turns her eyes to the forest with quiet confidence. Slow dolly-in toward her face.
```
בדיקה: דומה ליערה הילדה (אותן עיניים ואותו שיער), המשקפיים יציבים על הראש, בלי מדים עם סמלים או טקסט.

### 1-14 · קו החיץ · 4.5 שניות · מעקב צדי
דמות: יערה הבוגרת (מלאה, מרחוק). ייחוס: `yaara_adult.jpg`.
```
IMAGE: Wide shot, the same 30-year-old woman in olive-green field uniform and boots walks along a wide cleared firebreak strip between a pine forest and a small village of houses; the ground in the strip is clean bare soil, the pine trees at the edge are pruned high with no low branches, the yards beyond are tidy. Soft morning light. Photorealistic cinematic film still, anamorphic lens, film grain, vertical 9:16, no text.
```
```
VIDEO: The woman walks steadily along the firebreak, camera tracks sideways with her, morning light flickers through the pruned trunks. Smooth steady tracking.
```
בדיקה: רצועה נקייה ועצים עם גזעים חשופים עד גובה. ההליכה טבעית, בלי רגליים שמתחלפות.

### 1-15 · ספוטים (גיצים) על קרקע נקייה (שוט משותף לשני הסרטונים) · 3.75 שניות · מאקרו
דמות: אין.
```
IMAGE: Macro close-up at ground level on clean bare mineral soil and small gravel, no grass, no needles; a few glowing orange embers have just landed on the bare ground, dusk orange light, nothing around them to burn. Photorealistic cinematic film still, macro lens, shallow depth of field, film grain, vertical 9:16, no text.
```
```
VIDEO: Embers drift down and land on the bare soil, glow briefly, fade to dark grey and die out with a tiny wisp of smoke. Static macro camera.
```
בדיקה: הגיצים נכבים ולא מתלקחים. אין שום צמחייה בפריים.

### 1-16 · האש מגיעה לקו החיץ (שוט משותף) · 4.5 שניות · מנוף איטי
דמות: אין.
```
IMAGE: High wide angle at dusk: a low ground fire burns through dry grass under pine trees and reaches the edge of a wide cleared firebreak strip of bare soil; at the strip the flames are low and weak, beyond the strip the pruned trees and the houses of a village are untouched. No people. Photorealistic cinematic film still, anamorphic lens, film grain, vertical 9:16, no text.
```
```
VIDEO: The fire line creeps forward slowly, reaches the bare strip and loses strength, flames shrink and slow down at the edge, smoke drifts. Slow crane-up revealing the strip and the village behind.
```
בדיקה: האש מאטה ונחלשת, אבל לא נעלמת בבת אחת (לא "קיר בלתי עביר"). אין להבות מעבר לרצועה, ואין אנשים.

### 1-17 · הבית של יערה היום · 4.5 שניות · דחיפה איטית
דמות: יערה הבוגרת. ייחוס: `yaara_adult_face.jpg` + `yaara_adult.jpg`.
```
IMAGE: The same 30-year-old woman with dark curly hair in a high ponytail, olive-green uniform, sits on the stone step of her small stone house with a red tile roof in a pine forest, holding a mug; around the house a wide ring of clean gravel, no dry grass, pines pruned high with no low branches, firewood stacked far from the house, a roof sprinkler visible. Warm evening light. Photorealistic cinematic film still, anamorphic lens, film grain, vertical 9:16, no text.
```
```
VIDEO: The woman sips from the mug and looks out at the forest, calm; light breeze in the pines. Slow push-in.
```
בדיקה: הבית מזכיר את בית הילדות אבל החצר נקייה. יד על הספל עם 5 אצבעות.

### 1-18 · מלמדת · 4.5 שניות · מצלמה ביד, עדינה
דמות: יערה הבוגרת וזוג מבוגר (בלי ייחוס). ייחוס: `yaara_adult_face.jpg` + `yaara_adult.jpg`.
```
IMAGE: The same 30-year-old woman with dark curly hair in a high ponytail, olive-green uniform, stands in the yard of a house at the forest edge with an older couple, pointing up at a pine branch that hangs over their roof; the couple listens attentively. Afternoon light. Photorealistic cinematic film still, 35mm, film grain, vertical 9:16, no text.
```
```
VIDEO: The woman points at the branch and then down at a woodpile by the wall, explaining; the older man nods. Gentle handheld camera drift.
```
בדיקה: אצבע מצביעה אחת וברורה, הפנים של הזוג לא מתעוותים.

### 1-19 · כרטיס קק"ל (גרפיקה) · 4.5 שניות
### 1-20 · מחירון (גרפיקה על רקע שוט 17) · 6 שניות
### 1-21 · לוגו יערה ← Modern Forest + CONTROLLING NATURE · 4.5 שניות

---

# סרטון 2: "שני אורות" (החברה הכי טובה)

אורך: כ־105 שניות. 24 שוטים: 19 שוטי Kling חדשים, 2 שוטים משותפים מסרטון 1 ו־3 שוטי גרפיקה.

## הסיפור

אחרי השריפה, המשפחה של יערה עוברת למושב בקצה היער. בבית ממול גרה ילדה בשמלה צהובה, והן נעשות חברות הכי טובות. כל לילה הן מהבהבות זו לזו פעמיים בפנס מהחלון: זה ה"לילה טוב" שלהן. אבא של יערה למד את הלקח, והחצר שלהם נקייה. בחצר של החברה יש עשב יבש, ערימת עצים צמודה לקיר וענפים מעל הגג. יערה בת השמונה כבר יודעת איך זה נגמר. היא אומרת לאבא של החברה, והוא מחייך: "אחרי הקיץ נסדר". הקיץ מגיע מוקדם. בלילה אחד הספוטים (גיצים) חוזרים ונוחתים בערימת העצים. פינוי באמצע הלילה, כל משפחה במכונית אחרת. שתי ידיים על שתי שמשות, ואין זמן להיפרד. בבוקר מאותה אש ומאותה רוח נשאר הבית עם החצר הנקייה, והבית ממול איננו. החברה עוברת לעיר רחוקה. כל לילה יערה מהבהבת פעמיים, ואף אחד לא עונה. באותו לילה היא מחליטה. היום יערה עוברת בית־בית, ובסוף מהבהבת פעמיים מול בית מוגן. מחלון שם ילדה מהבהבת חזרה.

## תסריט

| # | זמן | כתובית / קריינות | מוזיקה וסאונד |
|---|---|---|---|
| 01 | 0:00 | זה קרה גם לי. / וגם לחברה הכי טובה שלי. | צלסטה (תיבת נגינה): שני תווים, "שני הבהובים". צרצרים |
| 02 | 0:05 | אחרי השריפה עברנו למושב בקצה היער. בבית ממול גרה היא. | צלסטה ופסנתר, צחוק ילדות |
| 03 | 0:10 | כל לילה – שני הבהובים בפנס. זה היה ה"לילה טוב" שלנו. | שני התווים מסונכרנים להבהובים |
| 04 | 0:14 | אצלה בחצר – עשב יבש, ערימת עצים צמודה לקיר, ענפים מעל הגג. | המוטיב בסולם מינורי |
| 05 | 0:19 | אבא שלי למד את הלקח. החצר שלנו הייתה נקייה. | המוטיב |
| 06 | 0:23 | אמרתי לאבא שלה. הוא חייך: "אחרי הקיץ נסדר." | המוטיב נעצר |
| 07 | 0:27 | הקיץ הגיע מוקדם. ולילה אחד ראיתי אותם שוב: ספוטים (גיצים). | רוח, צליל נמוך, דופק |
| 08 | 0:32 | הם נחתו בערימת העצים שליד הקיר. | פצפוץ |
| 09 | 0:37 | פינו אותנו באמצע הלילה. כל משפחה למכונית אחרת. | צפירות מכונית, דלתות, דופק מהיר |
| 10 | 0:41 | לא הספקנו להיפרד. | כל הסאונד נבלע, נשאר צליל גבוה אחד |
| 11 | 0:45 | – | שני תווי הצלסטה, איטיים |
| 12 | 0:48 | היא ראתה את הבית שלה בוער מהחלון האחורי. | פסנתר ומיתרים נמוכים |
| 13 | 0:53 | אותה אש. אותה רוח. הבית עם החצר הנקייה – נשאר עומד. | שקט כמעט מוחלט, רוח |
| 14 | 0:58 | הם עברו לעיר רחוקה. לא חזרו. | פסנתר |
| 15 | 1:02 | כל לילה הבהבתי פעמיים. אף אחד לא ענה. | שני תווים... ושקט |
| 16 | 1:08 | אז החלטתי: זה לא יקרה לאף אחד אחר. | מיתרים עולים |
| 17 | 1:12 | (מסך שחור) **לא האש שרפה לה את הבית. חוסר ההיערכות.** | "היט" |
| 18 | 1:16 | היום אני עוברת בית־בית, ומראה מה צריך לתקן. | פעימה רצה |
| 19 | 1:20 | ספוטים (גיצים) שנוחתים על קרקע נקייה – נכבים. | פעימה |
| 20 | 1:24 | קו חיץ מאט את האש – וניתן להשתלט עליה. | פעימה |
| 21 | 1:28 | ועכשיו, בכל בית שאני מגינה עליו – | שני תווים |
| 22 | 1:32 | – מישהו עונה. | שני תווים עונים, והמוטיב נפתח במלואו |
| 23 | 1:37 | מחירון | "רייז" |
| 24 | 1:42 | לוגו יערה ← Modern Forest · CONTROLLING NATURE | חותמת סיום |

**מחירון:** זהה לסרטון 1, על רקע מטושטש של שוט 21.
**ההבהובים בפנס:** מבקשים מ־Kling פנס דולק ויציב. את ההבהובים אני מייצר בעריכה, מסונכרנים לתווים.

## רשימת שוטים

בית החברה: weathered wooden house with a green door and a small porch. הבית של יערה במושב: small white plastered house, across a narrow village road.

### 2-01 · יערה הבוגרת בלילה · 5.25 שניות · דחיפה איטית
דמות: יערה הבוגרת. ייחוס: `yaara_adult_face.jpg` + `yaara_adult.jpg`.
```
IMAGE: Night, the same 30-year-old woman with dark curly hair in a high ponytail, tanned skin, brown eyes, olive-green uniform, sits alone on a porch step at the edge of a dark pine forest, holding a small old metal flashlight in her lap, looking out into the darkness, thoughtful and sad. Moonlight and a warm porch lamp. Photorealistic cinematic film still, anamorphic lens, shallow depth of field, film grain, vertical 9:16, no text.
```
```
VIDEO: She turns the old flashlight slowly in her hands, then looks up toward the dark forest; crickets atmosphere, porch lamp flickers softly. Slow push-in.
```
בדיקה: פנים כמו בשוט 1-13, הפנס כבוי, אצבעות סביב הפנס.

### 2-02 · שתי חברות ביער · 4.5 שניות · מעקב
דמויות: יערה הילדה והחברה. ייחוס: `yaara_kid.jpg` + `friend_kid.jpg`. אם הממשק מקבל רק תמונה אחת, מעלים את `friend_kid.jpg`, ואת יערה מתארים במילים.
```
IMAGE: Golden hour in a pine forest, two 8-year-old girls run laughing hand in hand along a forest path toward camera: one with dark curly hair in a high ponytail, tanned skin, olive-green t-shirt and shorts; the other with long wavy brown hair, freckles, faded yellow cotton dress. Backlight, dust and light rays. Photorealistic cinematic film still, anamorphic lens, film grain, vertical 9:16, no text.
```
```
VIDEO: The two girls run toward the camera laughing, holding hands, hair bouncing, camera tracks backward with them. Warm, joyful.
```
בדיקה: שתי הילדות שונות זו מזו וכל אחת דומה לייחוס שלה. ידיים אחוזות בלי אצבעות שמתמזגות. ריצה טבעית.

### 2-03 · שני חלונות · 4.5 שניות · סטטי
דמויות: יערה והחברה, קטנות בחלונות. ייחוס: `friend_kid.jpg` + `yaara_kid.jpg`.
```
IMAGE: Night, wide shot across a narrow quiet village road: on the left a lit window of a small white house with the girl with dark curly hair in a high ponytail, on the right a lit window of a weathered wooden house with the girl with long wavy brown hair in a yellow dress; each holds a small flashlight pointing its beam at the other across the road. Pine forest dark behind, stars. Photorealistic cinematic film still, film grain, vertical 9:16, no text.
```
```
VIDEO: The two flashlight beams cross the dark road, the girls smile at each other through their windows, a moth flutters near a streetlamp. Static camera.
```
בדיקה: שתי קרני אור ברורות, שני בתים שונים (לבן ועץ). ההבהוב ייווסף בעריכה.

### 2-04 · החצר של החברה · 4.5 שניות · פאן
דמויות: יערה (מגב) והחברה ברקע. ייחוס: `yaara_kid.jpg` + `friend_kid.jpg`.
```
IMAGE: Afternoon, the yard of a weathered wooden house with a green door at the edge of a pine forest: dry knee-high yellow grass, a big pile of firewood stacked right against the wooden wall, pine branches hanging over the roof. In the foreground, seen from behind, the girl with dark curly hair in a high ponytail and olive-green t-shirt stands still staring at the woodpile; in the background, out of focus, the girl in the yellow dress plays on a rope swing. Photorealistic cinematic film still, anamorphic lens, film grain, vertical 9:16, no text.
```
```
VIDEO: Slow pan from the girl's back across to the firewood pile against the wall and up to the branches over the roof; behind, the girl in yellow swings, dry grass sways. Quiet, ominous.
```
בדיקה: ערימת העצים צמודה לקיר העץ, העשב יבש, הילדה בצהוב מטושטשת ובלי עיוותים.

### 2-05 · החצר שלנו נקייה · 3.75 שניות · סטטי
דמות: אבא מגב (בלי ייחוס).
```
IMAGE: Morning, the yard of a small white plastered house at the forest edge: a man seen from behind rakes clean gravel, the ground around the house is bare and tidy, pine trees pruned high with no low branches, firewood stacked far from the house. Clean bright light. Photorealistic cinematic film still, film grain, vertical 9:16, no text.
```
```
VIDEO: The man rakes the gravel with steady strokes, a few pine needles are pulled away, morning birds. Static camera.
```
בדיקה: המגרפה בידיים ולא מרחפת, החצר נקייה בבירור.

### 2-06 · אבא של החברה · 4.5 שניות · קלוז אפ על יערה
דמות: יערה הילדה, ואבא של החברה מגב או בטשטוש. ייחוס: `yaara_kid.jpg`.
```
IMAGE: Close-up of the girl with dark curly hair in a high ponytail, brown eyes, olive-green t-shirt, looking up seriously and pointing toward a woodpile off-frame; in the soft-focus foreground a smiling man in a work shirt crouches, seen from the side, his face blurred. Afternoon light. Photorealistic cinematic film still, 85mm, shallow depth of field, film grain, vertical 9:16, no text.
```
```
VIDEO: The man gently pats the girl's head and stands up, the girl keeps looking at him, not convinced, then glances back at the woodpile. Slow focus pull to her face.
```
בדיקה: היד על הראש לא חודרת לשיער. ההבעה של יערה רצינית ולא מחייכת.

### 2-07 · הלילה · 5.25 שניות · סטטי מאחורי הילדה
דמות: יערה הילדה. ייחוס: `yaara_kid.jpg`.
```
IMAGE: Night, from inside a dark bedroom, over the shoulder of the girl with dark curly hair in a high ponytail standing at the window holding a small flashlight; across the road the weathered wooden house stands dark, and behind it the sky glows orange above the pine forest; small glowing embers drift through the air past the window. Photorealistic cinematic film still, anamorphic lens, film grain, vertical 9:16, no text.
```
```
VIDEO: Glowing embers drift on the wind across the road and toward the wooden house, the orange glow behind the trees pulses, the girl presses closer to the glass. Static camera.
```
בדיקה: הגיצים נסחפים (לא יורדים כגשם), אין להבות ליד החלון, הזוהר רחוק.

### 2-08 · ספוטים (גיצים) בערימת העצים · 4.5 שניות · מאקרו
דמות: אין.
```
IMAGE: Night macro close-up of a firewood pile stacked against a weathered wooden wall with dry grass at its base; several glowing orange embers have landed in the gaps between the logs, smoke curls up, a small flame begins on the dry bark. Photorealistic cinematic film still, macro lens, shallow depth of field, film grain, vertical 9:16, no text.
```
```
VIDEO: More embers drift in and settle between the logs, the small flame grows and starts licking the wooden wall. Very slow push-in.
```
בדיקה: הקיר מעץ (כמו בשוט 04), גידול הדרגתי, אין אנשים.

### 2-09 · פינוי · 4.5 שניות · מצלמה ביד, רחב
דמויות: משפחות מרחוק, בלי פנים בולטות.
```
IMAGE: Night, wide shot of a narrow village road at the forest edge filled with drifting smoke, two cars with headlights and open doors on opposite sides of the road, parents carrying bags and leading children into the cars, an orange glow behind the trees in the distance. Silhouettes, no clear faces. Photorealistic cinematic film still, anamorphic lens, film grain, vertical 9:16, no text.
```
```
VIDEO: Parents hurry children into the two cars, doors close, headlights sweep through the smoke, the cars begin to pull away in opposite directions. Handheld camera, urgent but not chaotic.
```
בדיקה: צלליות בלבד, בלי כבאים ורכבי כיבוי, ובלי אש על הכביש.

### 2-10 · החברה בחלון · 3.75 שניות · קלוז אפ
דמות: החברה. ייחוס: `friend_kid.jpg`.
```
IMAGE: Night, close-up through a car side window: the 8-year-old girl with long wavy brown hair, hazel eyes, freckles, yellow dress, presses her open palm flat against the glass, looking out with tears in her eyes; orange glow and passing lights reflected on the glass. Photorealistic cinematic film still, 85mm, shallow depth of field, natural skin texture, film grain, vertical 9:16, no text.
```
```
VIDEO: The car starts to move, reflections of orange light slide across the glass, the girl keeps her palm on the window and her eyes follow something outside. Static camera locked to the car.
```
בדיקה: כף יד על הזכוכית עם 5 אצבעות שטוחות, נמשים ועיני לוז כמו בייחוס, דמעה עדינה.

### 2-11 · יערה בחלון · 3 שניות · קלוז אפ (תמונת מראה ל־2-10)
דמות: יערה הילדה. ייחוס: `yaara_kid.jpg`.
```
IMAGE: Night, close-up through a car side window: the 8-year-old girl with dark curly hair in a high ponytail, brown eyes, presses her open palm flat against the glass, looking out, eyes wet; orange glow reflected on the glass. Mirror composition, facing the opposite direction. Photorealistic cinematic film still, 85mm, shallow depth of field, film grain, vertical 9:16, no text.
```
```
VIDEO: The car moves, reflections slide across the glass, the girl slowly lowers her palm from the window. Static camera locked to the car.
```
בדיקה: כמו ב־2-10. מבט לכיוון ההפוך כדי שהחיתוך ביניהן יעבוד.

### 2-12 · החלון האחורי של החברה · 4.5 שניות · סטטי
דמות: החברה מגב. ייחוס: `friend_kid.jpg`.
```
IMAGE: Night, inside a car, the girl with long wavy brown hair in a yellow dress seen from behind kneels on the back seat looking through the rear window; far down the village road a weathered wooden house glows orange among the pines. Photorealistic cinematic film still, anamorphic lens, film grain, vertical 9:16, no text.
```
```
VIDEO: The car drives away, the glowing house recedes through the rear window, the girl's silhouette does not move. Static camera inside the car.
```
בדיקה: תמונת הד לשוט 1-10, הבית מתרחק.

### 2-13 · הבוקר: שני בתים · 5.25 שניות · מנוף איטי למעלה
דמות: יערה הילדה (קטנה בפריים). ייחוס: `yaara_kid.jpg`.
```
IMAGE: Grey smoky morning, high wide view of a narrow village road: on one side a small white plastered house stands untouched with a clean gravel yard and pruned trees; directly across the road only black ash and the burned frame of a wooden house remain, with a charred rope swing on a burned tree. The girl with dark curly hair in a high ponytail stands small in the middle of the road between them. Photorealistic cinematic film still, film grain, vertical 9:16, no text.
```
```
VIDEO: Thin smoke drifts from the ashes, light wind; slow crane-up revealing both houses side by side.
```
בדיקה: הניגוד ברור (בית שלם מול אפר), בלי להבות, הילדה בלי פגיעה.

### 2-14 · עוזבים · 4.5 שניות · סטטי
דמויות: יערה מגב, והחברה בחלון המכונית. ייחוס: `yaara_kid.jpg` + `friend_kid.jpg`.
```
IMAGE: Day, a car loaded with a few boxes drives away down a village road; in the back window the girl with long wavy brown hair raises a small flashlight; in the foreground, seen from behind, the girl with dark curly hair in a high ponytail stands at the roadside holding her own small flashlight. Overcast light. Photorealistic cinematic film still, film grain, vertical 9:16, no text.
```
```
VIDEO: The car slowly drives away and turns out of sight, the girl at the roadside lifts her flashlight a little. Static camera.
```
בדיקה: בחלון האחורי ילדה אחת, ברורה, עם פנס.

### 2-15 · אף אחד לא ענה · 5.25 שניות · סטטי
דמות: יערה הילדה. ייחוס: `yaara_kid.jpg`.
```
IMAGE: Night, from outside looking in: the girl with dark curly hair in a high ponytail stands in her lit bedroom window holding a lit flashlight pointed across the road; across the road an empty dark lot where a house used to be, only darkness and pines. Lonely wide composition. Photorealistic cinematic film still, anamorphic lens, film grain, vertical 9:16, no text.
```
```
VIDEO: The girl holds the flashlight beam toward the empty lot and waits, nothing answers, she slowly lowers the flashlight. Static camera.
```
בדיקה: המגרש ממול ריק וחשוך. הפנס דולק (ההבהובים בעריכה).

### 2-16 · ההחלטה · 4.5 שניות · דולי פנימה
דמות: יערה הילדה. ייחוס: `yaara_kid.jpg`.
```
IMAGE: Night, extreme close-up of the girl with dark curly hair in a high ponytail, brown eyes, face lit softly by the flashlight beam reflected from the window glass, a dried tear on her cheek, her expression changing from sadness to quiet determination. Photorealistic cinematic film still, 100mm, shallow depth of field, natural skin texture, film grain, vertical 9:16, no text.
```
```
VIDEO: She wipes her cheek with the back of her hand, her eyes harden with determination. Very slow dolly-in.
```
בדיקה: יד על הלחי בלי עיוות. החיתוך התואם לשוט 2-18 נעשה בעריכה.

### 2-17 · כרטיס שחור (גרפיקה) · 3.75 שניות
"לא האש שרפה לה את הבית. חוסר ההיערכות."

### 2-18 · יערה עוברת בית־בית · 4.5 שניות · מעקב
דמות: יערה הבוגרת, אישה בעלת בית ופועלים ברקע. ייחוס: `yaara_adult_face.jpg` + `yaara_adult.jpg`.
```
IMAGE: Day, the same 30-year-old woman with dark curly hair in a high ponytail, sunglasses on her head, olive-green uniform, stands with a homeowner woman next to a wooden house at a forest edge, pointing at a firewood pile against the wall; in the background two workers in work clothes prune low pine branches and carry firewood away from the house. Photorealistic cinematic film still, anamorphic lens, film grain, vertical 9:16, no text.
```
```
VIDEO: The woman explains and points, the homeowner nods; in the background a worker lifts logs off the pile and carries them away, another trims a low branch. Gentle tracking shot.
```
בדיקה: אין לוגו או כיתוב על בגדי העובדים, אין מסורים מעוותים, פני יערה כמו בשוט 1-13.

### 2-19 = שוט 1-15 · 2-20 = שוט 1-16 (בלי ייצור נוסף)

### 2-21 · יערה מהבהבת · 4.5 שניות · סטטי
דמות: יערה הבוגרת. ייחוס: `yaara_adult_face.jpg` + `yaara_adult.jpg`.
```
IMAGE: Dusk, the same 30-year-old woman with dark curly hair in a high ponytail, olive-green uniform, stands on a village road at the edge of a pine forest, holding the same small old metal flashlight lit and pointed toward a row of houses with clean gravel yards and high-pruned pines. Blue hour, warm windows. Photorealistic cinematic film still, anamorphic lens, film grain, vertical 9:16, no text.
```
```
VIDEO: She raises the lit flashlight toward the houses and holds it, a soft smile; evening breeze. Static camera.
```
בדיקה: אותו פנס כמו בשוט 2-01 (קטן, מתכתי, ישן).

### 2-22 · מישהו עונה · 4.5 שניות · דחיפה איטית
דמות: ילדה חדשה (בלי ייחוס, לא דומה לחברה).
```
IMAGE: Blue hour, a lit window of a tidy house with a clean yard at the forest edge; a little girl of about 7 with short blond hair in pajamas holds a small flashlight pointed out of the window and smiles. Warm interior light. Photorealistic cinematic film still, 85mm, shallow depth of field, film grain, vertical 9:16, no text.
```
```
VIDEO: The girl in the window waves the lit flashlight gently and smiles. Slow push-in toward the window.
```
בדיקה: ילדה שונה בבירור מהחברה, כדי שלא ייווצר רושם שזו היא.

### 2-23 · מחירון (גרפיקה על רקע שוט 21) · 5.25 שניות
### 2-24 · לוגו יערה ← Modern Forest + CONTROLLING NATURE · 4.5 שניות

---

# סדר ייצור

**שלב 0: כיול (5 תמונות + 4 הנפשות).** בודקים רמה, דמיון לייחוס ומחיר אמיתי לקליפ.
1. שוט 1-02: יערה הילדה. בודקים פנים, ידיים ובית.
2. תמונת פנים ליערה הבוגרת, תמונה בלבד בלי הנפשה. נשמרת כ־`video/kling/refs/yaara_adult_face.jpg`:
```
IMAGE: Portrait of the same 30-year-old woman, dark curly hair in a high ponytail, tanned skin, brown eyes clearly visible, no sunglasses on the eyes, sunglasses pushed up on top of her head, olive-green field uniform shirt, neutral calm expression, soft daylight, plain blurred forest background. Photorealistic, natural skin texture, 85mm, vertical 9:16, no text.
```
   ייחוס: `yaara_adult.jpg` + `yaara_kid.jpg`. בוחרים את התמונה שהכי דומה ליערה הילדה.
3. שוט 1-07: ספוטים (גיצים). בודקים אש.
4. שוט 2-10: החברה בחלון. בודקים רגש, זכוכית ויד.
5. שוט 1-13: יערה הבוגרת עם תמונת הפנים החדשה.

אחרי שלב 0 אני בודק, מתקן פרומפטים וקובע אם ממשיכים.

**שלב 1:** השוטים המשותפים 1-15 ו־1-16.
**שלב 2:** סרטון 1 לפי סדר הסיפור. אני מרכיב עריכה גסה עם ממלאי מקום כבר כשמגיעים השוטים הראשונים.
**שלב 3:** סרטון 2 לפי סדר הסיפור.
**שלב 4:** צילומים חוזרים מהרזרבה, ואחריהם עריכה סופית, מוזיקה וקידוד.

# הערכת קרדיטים

[השערה] מחיר קליפ וידאו של 5 שניות ב־1080p בלי סאונד: כ־35 עד 60 קרדיטים, לפי הדגם. אחרי ההנפשה הראשונה תכתוב לי כמה Kling חייב, ואעדכן את הטבלה.

| פריט | כמות | חישוב | קרדיטים |
|---|---|---|---|
| תמונות: 36 שוטים + תמונת פנים | 37 | 4 תוצאות × 2 קרדיטים × 1.5 סבבים בממוצע | 444 |
| הנפשות | 36 | 1.5 ניסיונות בממוצע = 54 קליפים × 50 | 2,700 |
| **סה"כ** | | | **3,144** |
| רזרבה | | 3,700 − 3,144 | 556 |

- אם הקליפ עולה 35: סה"כ 2,334, ורזרבה של 1,366.
- אם הקליפ עולה מעל 60: מוותרים על השוטים 1-05, 1-18 ו־2-05, ואת הטקסט שלהם מעבירים לשוטים הסמוכים. זה חוסך 3 שוטים, כ־260 קרדיטים.
