import json, re, sys
sys.path.insert(0, '/home/claude/gh/yaara/tools')
import tr_tr as L
N = L.NAME
s = open('/home/claude/gh/yaara/tools/out_tr.html', encoding='utf8').read()
PW = json.load(open('/home/claude/pw/strings.json', encoding='utf8'))['tr']
FW = 'Yangın suyu'
R = [
 ("Thank God for all His kindness", "Yaratan’a tüm iyiliği için şükranla"),
 ("Get ready – before the fire arrives", "Hazırlanın – ateş gelmeden önce"),
 ("Modern Forest – wildfire protection for communities bordering forests", "Modern Forest – ormana bitişik yerleşimler için orman yangını koruması"),
 ("Modern Forest · for forest-edge communities", "Modern Forest · orman kenarındaki yerleşimler için"),
 ("Modern Forest's advisor", "Modern Forest danışmanı"),
 ("Built on years of field experience protecting forest-adjacent communities, we created one tool that covers everything: from an aerial photo to a full wildfire protection plan – based on professional defensible-space principles, with priorities, costs and alternative solutions.",
  "Ormana yakın yerleşimleri korumada yılların saha deneyimiyle her şeyi kapsayan tek bir araç geliştirdik: bir hava fotoğrafından eksiksiz bir orman yangını koruma planına kadar – savunulabilir alan ilkelerine dayalı, öncelikler, maliyetler ve alternatif çözümlerle."),
 ("Additional wildfire protection measures", "Ek yangın koruma önlemleri"),
 ("To the water utility: network survey, hydrant testing, higher pressure.", "Su idaresine: şebeke kontrolü, hidrant testi, basınç artırımı."),
 ("Guiding principles", "Yol gösterici ilkeler"),
 ("NFPA · current edition", "NFPA · güncel baskı"),
 ("Protection zones – Modern Forest standard", "Koruma şeritleri – Modern Forest standardı"),
 ("A clear 6 m dirt perimeter road inside the inner zone, with access paths from the community to it.", "İç şerit içinde 6 m genişliğinde açık, toprak bir çevre yolu ve yerleşimden bu yola erişim yolları."),
 ("A building next to forest: 3 m clear against the house walls plus another 7 m under inner-zone rules.", "Ormana yakın bina: duvarlar boyunca 3 m tamamen boş ve iç şerit kurallarına göre 7 m daha."),
 ("Firefighting water", FW),
 ("Hydrants no more than 80 m apart along the protection perimeter, 6-inch main.", "Koruma çevresi boyunca en fazla 80 m arayla hidrantlar, 6 inçlik ana boru."),
 ("How the plan is built", "Plan nasıl oluşturulur"),
 ("The principles apply only to home-line segments with forest, woodland or dense natural vegetation within 70 m.", "İlkeler yalnızca 70 m içinde orman, ağaçlık alan veya sık doğal bitki örtüsü bulunan ev hattı bölümlerine uygulanır."),
 ("Timing: mow and clear grass only after the last rain, when it is curing – not in the wet season, because it will regrow. Every action is scheduled to finish before the fire season.",
  "Zamanlama: ot biçme ve temizlik yalnızca son yağmurdan sonra, otlar kururken yapılır – yağışlı dönemde değil, çünkü yeniden çıkar. Her iş, yangın sezonundan (yaklaşık haziran–ekim) önce bitecek şekilde planlanır."),
 ("Where a rule is hard to carry out (budget, terrain, ownership, trees to keep), an alternative that meets its purpose is proposed. An alternative is not an exemption: where required, it needs the competent authority’s approval.",
  "Bir kuralın uygulanması zor olduğunda (bütçe, arazi, mülkiyet, korunacak ağaçlar), amacını karşılayan bir alternatif önerilir. Alternatif bir muafiyet değildir: gerektiğinde yetkili makamın onayı gerekir."),
 ("Results are a preliminary assessment and do not replace a site visit, the applicable law or the decision of a competent authority.", "Sonuçlar ön değerlendirmedir; saha ziyaretinin, yürürlükteki mevzuatın veya yetkili bir makamın kararının yerine geçmez."),
 ("Get the full plan – you decide what it's worth to you.", PW['up']),
 ("I do this work as a service, because every community that gets ready in time is one less home lost to fire. So I leave it to you to decide what the plan is worth to you. Whatever you give helps me reach the next community.", PW['intro']),
 ("Full Readiness Plan", "Eksiksiz hazırlık planı"),
 ("Water supply and hydrant plan", "Su ve hidrant planı"),
 ("A summary report to share with your HOA, insurer or fire department (preliminary – not an approved plan)", "Site yönetimi, sigortacı veya itfaiye için özet rapor (ön değerlendirme – onaylı plan değildir)"),
 ("Draft formal letters to the relevant authorities, ready for your review and signature", "Yetkili kurumlara resmî yazı taslakları, incelemeye ve imzaya hazır"),
 ("Get my full plan", "Eksiksiz planı istiyorum"),
 ("Not happy? Full refund – no questions asked.", "Memnun kalmazsanız tam iade – soru sorulmadan."),
 ("Questions? Email us", "Sorunuz mu var? Bize yazın"),
 ("Enter the community name before the analysis:", "Analizden önce yerleşimin adını girin:"),
 ("The analysis took too long and was stopped. Try again – with fewer photos or a better connection.", "Analiz çok uzun sürdü ve durduruldu. Daha az fotoğrafla veya daha iyi bir bağlantıyla tekrar deneyin."),
 ("Access to the analysis was not approved on this page – approve it when asked", "Bu sayfada analize erişim onaylanmadı – sorulduğunda onaylayın"),
 (" – try again", " – tekrar deneyin"),
 ("📜 The analysis was carried out according to the Modern Forest field standard (NFPA 1140, Firewise USA) – see the \"Principles\" tab.", "📜 Analiz Modern Forest saha standardına (NFPA 1140, Firewise USA) göre yapıldı – «İlkeler» sekmesine bakın."),
 ("Modern Forest's founder and owner served as Israel's National Forestry Officer and as Forestry and Water-Infrastructure Officer of the Central District at Israel Fire and Rescue Services. That experience taught us that not every guideline can be carried out as written, in every community: sometimes because of budget, sometimes because of terrain, land ownership or trees worth keeping.", L.T[417]),
 (" when there is no budget for a water network along the whole perimeter road at once, build it in stages, starting with the section most exposed to the forest.", " çevre yolunun tamamı boyunca su şebekesi için bir defada bütçe yoksa, şebekeyi aşamalar hâlinde, ormana en açık kesimden başlayarak kurun."),
 ("Preliminary assessment based on published principles", "Yayımlanmış ilkelere dayalı ön değerlendirme"),
 ("Priorities set by budget", "Bütçeye göre öncelikler"),
 ("Talk to us · Modern Forest", "Bizimle konuşun · Modern Forest"),
 ("The founder served as Israel\\'s National Forestry Officer and as Central District Forestry and Water-Infrastructure Officer at Israel Fire and Rescue Services. Where a guideline is hard to carry out, we design alternatives that meet its purpose and support them with the authorities. modernforest.global@gmail.com", L.T[671]),
 ("Preliminary assessment and budget priorities. For a site survey, design and support with the authorities – Modern Forest.", "Ön değerlendirme ve bütçe öncelikleri. Saha ziyareti, tasarım ve kurumlar nezdinde destek için – Modern Forest."),
 ("Risk score: ${a.risk}/10 · estimated total cost: ", "Risk puanı: ${a.risk}/10 · tahmini toplam maliyet: "),
 ('<div class="when">When: <b>', '<div class="when">Ne zaman: <b>'),
 ("Raising the canopy up to about 2/3 of tree height", "Ağaç boyunun yaklaşık 2/3’üne kadar alt dal budaması"),
 (" · my email: ", " · email: "),
 ("Military / defense", "Askerî alan"), ("Utility / infrastructure", "Şebekeler / altyapı"),
 ("Pine (Ponderosa / Aleppo / other)", "Çam (kızılçam / karaçam / diğer)"), ("Cypress / juniper", "Servi / ardıç"),
 ("Chaparral / shrubland", "Maki / çalılık"),
 ("Tap the <b>start</b> of the scale bar in the photo (or one end of something whose length you know).", "Fotoğraftaki ölçek çubuğunun <b>başlangıcına</b> dokunun (ya da uzunluğunu bildiğiniz bir şeyin bir ucuna)."),
 ("Fire protection expert for forest-adjacent properties and woodlands", "Ormana bitişik mülkler ve ormanlık alanlar için yangın koruma uzmanı"),
 ("20 years of experience in wildfire protection of forests and open land", "Ormanları ve açık alanları yangından korumada 20 yıllık deneyim"),
 ("Former National Forestry Officer of Israel", "Eski Ulusal Orman Sorumlusu"),
 ("Former Forest & Water Infrastructure Officer, Central District", "Eski Merkez Bölge Orman ve Su Altyapısı Sorumlusu"),
 ("Forestry and fire-protection expert, founder of Modern Forest", "Orman ve yangın koruma uzmanı, Modern Forest’ın kurucusu"),
 (f"He built {N} to give every community an organized preliminary assessment – a map, priorities, cost ranges and draft letters – as a basis for a professional site survey.",
  f"{N}’yı, her yerleşimin profesyonel bir saha ziyaretine temel olacak düzenli bir ön değerlendirmeye – harita, öncelikler, maliyet aralıkları ve yazı taslakları – sahip olması için geliştirdi."),
 ("© 2026 Modern Forest – All rights reserved. The software, code, design, texts and content are protected by copyright law and international treaties. Copying, reproducing, decompiling, reverse engineering or any commercial use of the software, in whole or in part, without written permission is strictly prohibited. Any infringement will be pursued by legal action, including claims for damages and injunctive relief.",
  "© 2026 Modern Forest – Tüm hakları saklıdır. Yazılım, kod, tasarım, metinler ve içerik telif hakkı mevzuatı ve uluslararası anlaşmalarla korunmaktadır. Yazılımın tamamının veya bir kısmının yazılı izin olmadan kopyalanması, çoğaltılması, kaynak koda dönüştürülmesi, tersine mühendisliği veya her türlü ticari kullanımı kesinlikle yasaktır. Her ihlal, tazminat ve ihtiyati tedbir talepleri dahil olmak üzere hukuki yollarla takip edilecektir."),
 ("Let\\'s start", "Başlayalım"),
]
miss = []
def run(lst):
    global s
    for a, b in lst:
        if not s.count(a): miss.append(a[:60])
        s = s.replace(a, b)
run(R)
T = L.T
R2 = [
 (f">{N}'s analysis and every plan she produces follow the principles on this page.<", f">{N}’nın analizi ve hazırladığı her plan bu sayfadaki ilkelere uyar.<"),
 ("<h2>Basis</h2>", "<h2>Dayanak</h2>"),
 (f"There is no single international law for homes at the forest edge. {N} applies the Modern Forest field standard, aligned with international defensible-space practice:", f"Orman kenarındaki evler için tek bir uluslararası yasa yoktur. {N}, savunulabilir alana ilişkin uluslararası uygulamayla uyumlu Modern Forest saha standardını uygular:"),
 (f"{T[40]} (NFPA, current edition).", f"{T[40]} (NFPA, güncel baskı)."),
 (f"{T[42]}: immediate 0–1.5 m (non-combustible), intermediate 1.5–9 m, extended 9–30 m.", f"{T[42]}: hemen yakın 0–1,5 m (yanmaz), ara 1,5–9 m, geniş 9–30 m."),
 ("Modern Forest planning criteria are independent professional recommendations. Binding local law always prevails; legally applicable local requirements must be identified and verified separately.", "Modern Forest planlama ölçütleri bağımsız mesleki önerilerdir. Bağlayıcı mevzuat her zaman önceliklidir; geçerli yerel gereklilikler ayrıca belirlenip doğrulanmalıdır (Türkiye’de: 6831 sayılı Orman Kanunu, Binaların Yangından Korunması Hakkında Yönetmelik, belediye düzenlemeleri)."),
 (f"{T[62]} from the home line: up to 5 trees per 1,000 m² (about 50 per hectare), 10 m between crowns, raise the canopy up to about 2/3 of tree height, no pines within 10 m of a building face, shrubs on no more than half the area and up to 1.2 m tall with clear 6 m gaps, remove slash.", f"Ev hattından itibaren {T[62]}: 1.000 m² başına en fazla 5 ağaç (hektarda yaklaşık 50), tepeler arası 10 m, boyun yaklaşık 2/3’üne kadar alt dal budaması, bina cephesine 10 m’den yakın çam yok, çalılar alanın en fazla yarısında ve 1,2 m’ye kadar, aralarında 6 m boşluk, budama artıkları kaldırılır."),
 (f"{T[64]}: at least 5 m between crowns, canopy raised up to about 2/3 of tree height, stem thinning in woodland, no continuous canopy.", f"{T[64]}: tepeler arası en az 5 m, boyun yaklaşık 2/3’üne kadar alt dal budaması, ormanda gövde seyreltmesi, kesintisiz tepe örtüsü yok."),
 ("Access roads: 3 m clear on each side plus another 7 m with 10 m between trees and 6 m between shrubs; thin trees that could fall onto the road.", "Giriş yolları: her iki yanda 3 m boş, ardından ağaçlar arası 10 m ve çalılar arası 6 m olan 7 m daha; yola devrilebilecek ağaçlar seyreltilir."),
 (f"{FW} is very urgent and most important: without functional continuity of the water supply there is no firefighting capability.", f"{FW} çok acil ve son derece önemlidir: su temininin kesintisiz çalışması olmadan söndürme kapasitesi olmaz."),
 (f"Priorities: fuel breaks first, by risk level – phase 1 in the highest-risk area (most biomass, closest to the homes), even on a zero budget: the home line, grass and slash removal; phase 2 – the medium-risk area; phase 3 – the low-risk area. {FW} is very urgent and comes right after the fuel breaks; a water network is expensive, so it is the last milestone.", f"Öncelikler: önce yangın şeritleri, risk düzeyine göre – 1. aşama en yüksek riskli alanda (en çok biyokütle, evlere en yakın), sıfır bütçeyle bile: ev hattı, ot ve budama artıklarının kaldırılması; 2. aşama – orta riskli alan; 3. aşama – düşük riskli alan. {FW} çok acildir ve yangın şeritlerinden hemen sonra gelir; su şebekesi pahalıdır, bu yüzden son kilometre taşıdır."),
 ("<span>Principles</span>", "<span>İlkeler</span>"),
 ("Şimdi dokunun: <b>end</b> of the scale bar.", "Şimdi ölçek çubuğunun <b>sonuna</b> dokunun."),
 (f"To get the measurements right, {N} needs to know how many meters the photo covers.", f"Doğru ölçmek için {N}’nın fotoğrafın kaç metreyi kapsadığını bilmesi gerekir."),
 (">Biomass: <b>", ">Biyokütle: <b>"),
 ("Flow ${flow} m³/h – firefighting needs at least 60 m³/h", "Debi ${flow} m³/h – söndürme için en az 60 m³/h gerekir"),
]
run(R2)
R3 = [
 ("/Water|hydrant/i.test(t)?'Water lines and fire hydrants designed by Modern Forest':/Thin|Prun|Pine/i.test(t)?", "/Water|hydrant|su |hidrant|ikmal/i.test(t)?'Borular ve hidrantlar Modern Forest tasarımı':/Thin|Prun|Pine|seyrelt|buda|çam/i.test(t)?"),
 ("/road|buffer/i.test(t)?'", "/road|buffer|yol|şerit/i.test(t)?'"),
 ("/Home line|Grass|clear/i.test(t)?", "/Home line|Grass|clear|ev hattı|ot|temiz/i.test(t)?"),
 (f"Hi, I want to buy the full {N} wildfire plan ($", f"Merhaba, {N} eksiksiz orman yangını koruma planını satın almak istiyorum ($"),
 (f"Hi, I want to buy the {N} Essentials plan ($", f"Merhaba, {N} Temel paketini satın almak istiyorum ($"),
 ("if(!d.town)miss.push('town')", "if(!d.town)miss.push('yerleşim')"),
 (f"'Hi, I prepared a letter with {N} ('+t.to+') and would like support:'", f"'Merhaba, {N} ile bir yazı hazırladım ('+t.to+') ve destek istiyorum:'"),
]
run(R3)
m = re.search(r'const PWT=(\{.*?\}),PWA=', s)
o = json.loads(m.group(1)); o.update({k: PW[k] for k in ['intro', 'other', 'empty', 'up', 'lo', 'hi', 'big']})
s = s[:m.start(1)] + json.dumps(o, ensure_ascii=False) + s[m.end(1):]
open('/home/claude/gh/yaara/tools/out_tr.html', 'w', encoding='utf8').write(s)
print('missing', miss)
