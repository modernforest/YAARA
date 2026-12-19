# Modern Forest – מסמך העברה

**של:** שי מודני · Modern Forest · Modanys@hotmail.com  
**עודכן:** 12.12.2026

> למי שמקבל את המסמך הזה (בינה מלאכותית או מתכנת/ת): המסמך מתאר את כל מה שנבנה עבור Modern Forest – שתי אפליקציות (יערה, סילביה), סרטונים, לוגו ומסמכים – איפה כל דבר נמצא, איך הוא בנוי ואיך ממשיכים לעבוד עליו. החלק הטכני (מסעיף 6) כתוב באנגלית.
> כללי עבודה עם שי: עונים לו בעברית; לא משתמשים במילה "כבאי" לתיאורו – אלא "מומחה להגנה מאש לנכסים גובלי יער ולשטחים מיוערים"; בלי מחמאות; הדרכה בטלפון – צעד אחד בכל פעם (הוא עובד מטלפון אנדרואיד, בלי מחשב).

---

## 1. מה יש

| מה | מה זה | איפה |
|---|---|---|
| **יערה** | אפליקציה בעברית: מצלום אוויר של יישוב → תוכנית הגנה מאש (רצועות חיץ, דילול, דרך היקפית, ברזים, עלויות, סדרי עדיפויות) + מכתבים לגורמים + בקשת רישיון כריתה | אתר עצמאי (עם קודי גישה): https://modernforest.github.io/YAARA/app/ · גרסת Claude: https://claude.ai/artifact/CUJsNrQqWmhbuaqUYCp7N6 |
| **סילביה** | אותה אפליקציה, בינלאומית: אנגלית (Sylvia), ערבית – ישראל/מרוקו/סעודיה (سدرة), ספרדית (Encina), פורטוגזית (Flora), גאורגית (ია), רוסית לישראל (Олеся) | גרסת Claude: https://claude.ai/artifact/PV2zoVWSMLTrmN6ATZngyD · קוד מלא בגיטהאב: github.com/modernforest/sylvia, תיקייה `full-app/` |
| **שרת הקודים והניתוח** | Cloudflare Worker בשם `yaara-api` – בודק קודי גישה, סופר ניתוחים ושולח את התמונות לבינה המלאכותית | https://yaara-api.modanyshay.workers.dev · ניהול קודים: `/admin` |
| **סרטוני פתיחה** | 7 סרטונים (~17 שניות), אחד לכל שפה | ZIP בדרייב + `full-app/` בגיטהאב של סילביה |
| **לוגו Controlling Nature** | 3 גרסאות: לבן, שקוף, לרקע כהה | ZIP בדרייב |
| **הצעת מחיר כוכב יאיר** | PDF + Word | ZIP בדרייב (לא בגיטהאב – מסמך פרטי) |
| **קבצי בדיקת תרגום** | קובץ Word לכל שפה, לבדיקה ע"י דובר שפת אם | ZIP בדרייב |
| **כלי הבנייה** | הסקריפטים שבנו את התרגומים, הסרטונים, הלוגו ותיקוני האפליקציה | github.com/modernforest/YAARA, תיקייה `tools/` |

גיבוי מלא: הקובץ **"Modern Forest - כל החומרים.zip"** בגוגל דרייב של modanyshay@gmail.com (וגם בטלפון, Download/Adobe Acrobat).

## 2. החשבונות – חייבים להיות בידי שי

| חשבון | למה | הערה |
|---|---|---|
| GitHub – הארגון `modernforest` | הקוד והאתר של יערה | בלי זה אי אפשר לעדכן את האתר |
| Cloudflare – חשבון ה-Worker `yaara-api` | קודי גישה וחיבור לבינה | שם יושב מפתח ה-API של הבינה (כ-Secret) |
| Google – modanyshay@gmail.com | דרייב, Google Play (בעתיד) | |
| Claude (claude.ai) | גרסאות Claude של יערה/סילביה | אם Claude נעלם – הגרסאות האלה נעלמות; האתר בגיטהאב נשאר |
| ספק הבינה (מפתח API) | הניתוח עצמו | המפתח שמור ב-Cloudflare; לשמור עותק במקום בטוח |

**שי: תוודא שהסיסמאות לכל החשבונות האלה שמורות אצלך (מנהל סיסמאות או מקום בטוח). אף אחד לא יוכל לעזור בלי גישה.**

## 3. אם Claude נעלם – מה עושים

1. **יערה ממשיכה לעבוד** באתר העצמאי (גיטהאב + Cloudflare). לא צריך לעשות כלום.
2. **אם הבינה שמאחורי הניתוח מפסיקה לעבוד:** נכנסים ל-Cloudflare → Workers → `yaara-api` → Edit code, ומחליפים את הקריאה לבינה בספק אחר (OpenAI, Google Gemini וכו'). צריך שהספק יקבל תמונות ויחזיר JSON. זה שינוי של כמה שורות לבינה/מתכנת.
3. **סילביה:** הקוד המלא נמצא ב-`full-app/` בגיטהאב של סילביה. הוא בנוי לעבוד בתוך Claude (משתמש ב-`window.claude`). כדי להריץ אותה בלי Claude, צריך לחבר אותה לאותו Worker כמו יערה העצמאית (ראו סעיף 7).
4. **נותנים לבינה/מתכנת החדשים:** את המסמך הזה + גישה לגיטהאב (ול-Cloudflare אם צריך לשנות את השרת).

## 4. מה עוד פתוח

1. **Google Play:** תשלום 25$ לחשבון מפתח → **מפתח חתימה חדש** (הישן נחשף בקישור שיתוף ב-12.12.2026 – לא להשתמש בו) → בניית חבילה (PWABuilder, מהאתר העצמאי של יערה) → בדיקה סגורה: 12 בודקים לפחות, 14 יום ברצף → פרסום.
2. **הגנה מהעתקה:** להעביר את ההוראות לבינה (ה-prompts) מתוך הדף אל ה-Worker, כדי שלא יהיו גלויות בקוד הדף. לרשום סימן מסחר ל-Modern Forest, יערה והלוגו.
3. **תרגומים:** להחזיר את קבצי הבדיקה מדוברי השפות ולהכניס את התיקונים.
4. **סילביה עצמאית:** לחבר את סילביה ל-Worker (כמו יערה), כדי שתעבוד גם מחוץ ל-Claude ובחנות.

## 5. החלטות שכבר התקבלו

- בגרסאות חו"ל (אנגלית, מרוקו, סעודיה, ספרד, פורטוגל, גאורגיה) **אין טלפונים** – רק המייל Modanys@hotmail.com. בעברית, בערבית לישראל וברוסית לישראל – הטלפונים נשארים.
- בגרסאות מרוקו וסעודיה לא מזכירים את ישראל במסך "על המפתח".
- מייל עסקי: **Modanys@hotmail.com** (לא gmail).
- סעיף זכויות יוצרים בכל השפות; בלי ® ובלי "פטנט" עד שיירשמו.
- קוד בודק = ניתוח אחד; קוד שנוצל לא נועל את האפליקציה.

---

## 6. Technical overview (for an AI or developer)

### 6.1 Yaara – standalone (the production base)
- Repo: `github.com/modernforest/YAARA` (GitHub Pages). App lives in `app/`.
- `app/index.html` – single-file app (HTML+CSS+JS, images inlined as data URIs). `app/config.js` sets `window.YAARA_API` (the Worker URL) and `window.APP`.
- Access gate (in `index.html`): code stored in `localStorage.mfCode`; `POST {API}/check` with header `x-yaara-code`. 403 → code used up → `lockout()`; users who had a valid code (`mfKnown`) can keep using the app without analysis.
- AI calls go through the Worker (not directly to a model). PWA: `manifest.webmanifest`, `sw.js`, icons, `privacy.html`.
- Intro video `intro_he.mp4` plays once (`localStorage.mfIntro1`), then the "about the developer" screen (`window.__mfAbout`).

### 6.2 Sylvia – multi-language (Claude artifact)
- One outer HTML page holding `window.__MF = {H:{en,il,ma,sa,es,pt,ka,ru,pick}, I:[images]}`. Each `H[k]` is a full locale document written with `document.write` by `__mfShow(k)`. Chosen locale saved in `localStorage.mf_lang`; `pick` is the language menu.
- Each locale document starts its main script with `const LANG,LOC,P1,P2,P3,URG,UNK` and contains: map sources `MSRC`, letter recipients `LT`, letter template `tplLetter`, tree-felling letter `defaultLetter`, the AI prompts, references block. Country law/recipients per locale are in the prompt text ("The community is in …").
- AI access uses Claude's in-artifact API (`window.claude.use('sample')`). To run outside Claude, replace `sample(prompt,{images})` with a `fetch` to the Worker (same pattern as Yaara standalone).
- Full source + intro videos: `github.com/modernforest/sylvia`, folder `full-app/`.

### 6.3 Worker `yaara-api` (Cloudflare)
- Endpoints known from the client: `POST /check` (validate code), analysis endpoint(s) used by Yaara standalone, `/admin` (create codes: expiry + number of analyses).
- Holds the AI provider API key as a Worker secret. To switch AI provider, edit the Worker code in the Cloudflare dashboard.
- The Worker source is only in Cloudflare – export it (Workers → yaara-api → Edit code → copy) and keep a copy in the repo.

### 6.4 Build tools (`tools/` in the YAARA repo)
- `loc.py` + `tr_es.py`, `tr_pt.py`, `tr_ka.py` – build a new Sylvia locale from the English document (`keep.json` = translatable strings by id).
- `build_ru.py` + `ru1.py`–`ru3.py`, `il_segs.json` – Russian locale built from the Arabic-Israel document (segment replacement).
- `about.py` (about-the-developer screen), `legal.py` (copyright notice), `fixes.py` (panel fix, 4-min timeout, town check), `nophone.py` (remove phones for abroad), `intro.py` (intro-video injection).
- `render.py` + `audio.py` – intro video renderer (PIL/OpenCV/ffmpeg, 1080×1920, 30 fps, 17.3 s; per-language texts in dict `T`). Run: `python3 render.py <lang> out.mp4`, then mux with `music.wav`.
- `logo_var.py` – Controlling Nature logo builder.
- Publishing a new Sylvia version: rebuild `__MF`, re-encode with `json.dumps(...).replace('</','<\\/')`, upload `index.html` + mp4s.

### 6.5 Scheduled check
- A daily 11:00 (Asia/Jerusalem) automated UI test of Yaara and Sylvia was set up in Claude (scheduled task "בדיקה יומית – יערה וסילביה"). If Claude is gone, replace with any uptime/UI test service.

## החלטות מחיר קבועות של שי – עדכון 17.12.2026 (גובר על כל מספר ישן בהוראות הבדיקה)
- דוח מלא: "שלם כמה שאתה רוצה", רצפה **$4.99** (בגרסאות האירו es/pt/el/it/de/fr/hr: **4,99 €**; ביערה: **₪19**). הרצפות הקודמות ($19 / 19 € / $10 / ₪50) בוטלו – אין להחזיר אותן.
- Modern Forest Premium (חוות דעת אישית של המייסד): **$100** / **100 €** בגרסאות האירו. בגרסאות il ו-ru וביערה: "סקר שטח של המומחה" בהצעת מחיר אישית, בלי מחיר קבוע.
- תשלום הפרימיום: חצי בהזמנה, חצי כשהדוח מוכן ולפני שליחתו.
- מכתבים לרשויות נפתחים רק אחרי תשלום.

## עדכון 18.12.2026 – מחירון קבוע (גובר על "שלם כמה שאתה רוצה" ועל $100)
| | סילביה $ | גרסאות אירו | יערה ₪ |
|---|---|---|---|
| תקציר (tier `basic`, בלי שלבי תקציב ובלי מכתבים) | $10 | 10 € | ₪29 |
| דוח מלא (tier `full`) | $15 | 15 € | ₪49 |
| דוח מומחה מרחוק, כולל סיור וידאו חי (tier `expert`, בית פרטי) | $99 | 99 € | ₪99 |
| סיור שטח של המייסד (tier `visit`) | הצעת מחיר | הצעת מחיר | הצעת מחיר |
- גרסאות il/ru של סילביה בדולר (לפי הטבלה). דוח מומחה וסיור: 50% בהזמנה, 50% כשהדוח מוכן ולפני שליחתו.
- אחרי הזנת קוד `expert`/`visit`: רשימת "מה להכין" + כפתור וואטסאפ ל־972543020402 (רק אחרי תשלום). קוד כזה פותח גם את הדוח המלא והמכתבים.
- תקציר משולם מקבל PDF (בלי שלבי תקציב). בגרסאות ישראל (he/il/ru) בלוק "Modern Forest מבצעת גם את העבודות" מופיע במסך הפתיחה, במסך התוצאות ובסוף כל PDF.
- קודים: `pwCodeFor(email,tier)` כמו קודם. מחולל קודים פרטי לשי (ארטיפקט): https://claude.ai/artifact/CqRcbhgAY3LNEQj1DwGLAd · מקור: `tools/codes/index.html`.

## Technical notes 18.12.2026
- Pricing UI: `tools/prem/gen.py` + `tools/prem/prem2.js` (one patch for all 17 variants incl. `he`; replaces the old premium card and Yaara's `#mfSite`). Texts: `v2_en_he.py`, `v2_a.py`, `v2_b.py`, `v2_c.py` (ka/ja/ko/ru + he/ru expert texts + short labels `X`), `works.py`.
- `tools/up/patch_lv2.js`: offline banner + warning before leaving an unexported report. `patch.js`: PDF button also for tier `basic`.
- Sylvia standalone (`app/`) is now split: `app/index.html` (~0.5 MB: language picker, images, 3D sources) + `app/v/<k>.html` per variant, fetched on demand; `app/sw.js` caches for offline. The artifacts and `full-app/index.html` stay single-file. Build: `tools/build/build_sy.py` (+ `sy_loader.js`, `sw_tpl.js`).
- Yaara `app/sw.js` (yaara-v40): network first with 4 s timeout, cache fallback, old caches deleted.
- Tests: `tools/build/run_all.sh` (all versions, flows in parallel) and `tools/build/price2test.py <file> <v…>` (prices, codes, WhatsApp after payment, visit form, works block, basic PDF). Local stand-in for `/home/claude`: see `tools/build/rebuild.sh` paths; extracted 3D sources live in `__MF.X` of the artifact.

## תוספות 18.12.2026 (סשן שני, על גבי הגרסה שלמעלה)
- **התוכנית האחרונה נשמרת במכשיר**: `tools/up/patch_keep.js`. אחרי ניתוח, התוכנית (תמונה, קו הבתים, תוצאות הניתוח) נשמרת ב-IndexedDB (`mf_keep`, מפתח `last_<v>`), 60 יום. בכניסה הבאה מופיע "התוכנית האחרונה שלכם שמורה במכשיר – פתיחה / מחיקה". חשוב כי התשלום במייל והקוד מגיע אחר כך – הלקוח לא צריך לנתח שוב (וביערה לא מבזבז ניתוח).
- **תוקן באג**: אחרי החלפת שפה נעלמו כרטיס "מה יש לכם עכשיו ביד" וכרטיס סיור השטח (guards על `window` ב-`patch_value.js`/`patch_visit.js` → הועברו ל-`document.documentElement`). בדיקה: `tools/build/sw2test.py <file> en de`.
- **תוקן**: מייל הרכישה ב-es/pt/ka יצא באנגלית; לכל מייל רכישה נוסף נושא `Modern Forest – FULL/SUMMARY – <יישוב>` (`tools/up/fix_1812.py`, מופעל מ-inject).
- **הצעת תיקון למייל** (gmial.com → gmail.com) בכל שדה מייל.
- מקורות שחסרו לבנייה נוספו לריפו: `tools/src/innov` (סימולציה/סרט/כפר), `tools/src/yaara_real` (תמונות יערה), `tools/up/hook2.html`. העתיקו ל-`/home/claude/innov`, `/home/claude/yaara_real`, `/home/claude/up/` לפני `rebuild.sh`.
- יערה `app/sw.js` = yaara-v41. בדיקות: `run_all.sh` + `keeptest.py <v>` + `sw2test.py`.

## הוראות לבינה – גרסה 2 (18.12.2026)
קובץ: `tools/up/prompt_q.py` (נקרא מ-`inject.py`, סמן `[mfxQ2]`). לבנות תמיד מגיבוי הארטיפקטים (bak) – הוא מוסיף פעם אחת.
- **באג שתוקן**: בגרסה הרוסית ההוראה הראשית ביקשה מהבינה לכתוב את כל הדוח **בערבית**. עכשיו ברוסית.
- **סתירה שתוקנה**: ב-13 גרסאות נכתב "מים לכיבוי – הכי חשובים", ובחלק מהן גם "תמיד עדיפות עליונה". ב-8 גרסאות (ja/el/it/de/tr/fr/ko/hr) לא היה בכלל סדר עדיפויות. עכשיו בכל הגרסאות: קווי חיץ לפי ביומסה, הזול קודם באותה רמת סיכון, מים אחרונים (גם בקוד – מיון).
- "עד 10 פעולות" מול "עד 8" באותה קריאה – אוחד ל-8.
- נוסף בלוק איכות: מינוח (ספוטים (גיצים), קו חיץ מאט ולא עוצר, הרמת נוף עד 2/3), פעולה = הוראת עבודה עם דוגמה לרמת פירוט, עלויות שמסתכמות ל-totalCost, התאמה בין ציון/סיכום/צד חשוף, איסור להמציא, סגנון יועץ שטח בלי סימני בינה, בדיקה עצמית לפני תשובה.
- לא נבדק מול הבינה עצמה (עולה כסף, חסום בבדיקות): נבדק שההוראות מגיעות בכל 17 הגרסאות, שהסתירות נעלמו ושהמים ממוינים אחרונים – `tools/build/prompttest.py <file> <v…>`.
- פתוח להחלטה: בגרסאות שאינן עבריות "סמוך יער" = 70 מ׳, בעברית 76 מ׳ (26+50). במסך העקרונות בגרסאות il/ru עדיין כתוב "מים – הכי חשובים" (טקסט תצוגה, לא הוראה לבינה).

## החלטות ותיקונים – ערב 18.12.2026
- **רק שיחה אחת עובדת על האפליקציות.** שאר הסשנים בארכיון. בדיקות הבוקר כבויות עד להודעה חדשה.
- **עיקרון המים (החלטת המייסד):** מים חשובים, אבל זו שאלה של סדר עדיפויות. רשת מים היקפית יקרה מאוד, ולכן היא באה אחרי קווי החיץ, הדילול, הכריתה והרמת הנוף. לפי התקציב שנשאר מחליטים איפה הכי דחוף להציב ברז כיבוי או רחבת כיבוי, לשמירה על רצף תפקודי. הכבאיות מגיעות עם מים משלהן: כשבוצעו כל ההכנות חוץ מרשת המים, האש מתפשטת לאט, צריך למלא פחות פעמים ואין צורך במילוי מהיר.
  - בהוראות לבינה: `tools/up/prompt_q.py`.
  - במסכים וב-PDF, בכל 15 השפות: `tools/up/water_fix.py`, שנקרא מ-inject אחרי prompt_q.
- **מרחק סמוך יער:** נשאר כמו שהוא. ישראל 76 מ׳, חו״ל לפי החוק המקומי.
- **Play (`?src=play` או אפליקציית אנדרואיד):** בלי מחירים ובלי קנייה. נשארת רק תיבת "יש לך קוד?", והיא מקבלת קודים מכל ארבע הרמות. בלוק העבודות (he/il/ru) נשאר. בדיקה: `tools/build/playtest.py <file> <v…>`.
- **`mf_paid2`** שומר את כל הרכישות, מופרדות ברווח, למשל `expert visit`. דוח מומחה וסיור שטח לא דורסים זה את זה.
- **PDF תקציר:** הכותרת היא שם התקציר, והכותרת "בלי תקציב" מוסתרת כשאין אבני דרך. התיקון ב-inject, על `saveReport`.
- **באג שתוקן ב-inject:** `dangerSide` ו-`constraints` לא נכנסו להוראות לבינה, כי בדיקת הכפילות מצאה את המילים בקוד של הפאץ'. עכשיו הבדיקה מחפשת את מחרוזת ה-JSON עצמה.
- **בנייה:** תמיד מהגיבוי של הארטיפקטים החיים (`/home/claude/bak4/*_art.html` → `sylall`, `sylka`, `yaara`), ואז `rebuild.sh`. הבנייה אידמפוטנטית: בנייה שנייה נותנת קובץ זהה.
- יערה `app/sw.js` = yaara-v43.
- בדיקת האתרים דרך HTTP: `tools/build/sitetest.py`.

## שלב 2 – ערב 18.12.2026 (19:20)
- ספריית ציטוטים לכל מדינה: `tools/src/sources/lib/<cc>.json`, המסמכים ב-`sources/<cc>/`. אימות: `python3 tools/src/sources/srctool.py verify` (הבנייה נכשלת אם ציטוט לא נמצא מילה במילה). שכבת התצוגה: `tools/up/cite.py` + `cite.js`. הבינה בוחרת רק `src` (מזהה). אין מקור → "המלצה מקצועית של המייסד, לפי ניסיון מעשי". שדה `edition` פנימי – לא מוצג.
- סעודיה: 5 ציטוטים ממתינים להחלטה ב-`lib_pending_sa.json`. ארה"ב: אין ציטוטים מ-1299.03 (התיקון מ-30.11.2026 שינה אותיות). טורקיה: בלי 21(5) (מתקני תעשייה).
- שכבת עיצוב אחרונה: `tools/up/patch_ds.css/js` (כתב לפי שפה, משוב לחיצה, אנימציות, שלב 2 בגריד). לא להוסיף `scroll-behavior:smooth` גלובלי.
- PDF: שבירת עמוד בשורה אחידה (`patch_card.js`), כותרות עם פס (`/*mfxH2*/` ב-inject.py).
- inject: הסקריפט האחרון נכנס לפני `<!--/mfx3d-src-->` (build_ya דורש את הסמן צמוד ל-`</body>`).
- סרטונים: `make_intro.py` – סצנה `prices`, grade + grain, CRF 18. צריך `opencv-python-headless`, `scipy` ופונטים OpenSans/Montserrat ב-`/usr/share/fonts/truetype/google-fonts/ofl/`. גרסה לאפליקציה: CRF 24.
- sw = yaara-v44.

## עדכון 19.12.2026 – יערה וסילביה (גרסאות Claude)

- סוג דוח לפני הכול: בית אחד / שני שכנים / פרויקט / רק מכתב. שם, טלפון ומייל חובה.
- גבולות שטח: בית אחד עד 250 מ״ר, שני בתים עד 600 מ״ר ביחד (ועד 400 מ׳ ביניהם), 10% סבילות לסימון.
- אין מחירים באפליקציה לפני "הורד את הדוח". אחרי הלחיצה: בתוך הגבול – מסך תשלום; מעל הגבול – הודעה שהמייסד עובר על הדוח וחוזר תוך 48 שעות, בלי תשלום באפליקציה, והטיוטה נשלחת ל-Modern Forest.
- מכתבים: מכתב אחד חינם עם דוח בתשלום; קודי מכתבים ('let'+מספר) בדף הקודים.
- סילביה (חו"ל): שאלון 28 שאלות; רישיון כריתה בחו"ל = מכתב בתשלום בלבד.
- סרטים 1+2 במסך הסרטונים של יערה ממתינים לגרסה הסופית (בנייה עם MF_FILMS_HOLD=1).
- המקור: branch apps-videos-logo, tools/up/flow.py + patch_flow.js. התיקייה app/ ו-app2/ בגיטהאב מתוחזקות בצ'אט נפרד.
