import json, re, sys
sys.path.insert(0, '/home/claude/gh/yaara/tools')
import tr_hr as L
N = L.NAME
s = open('/home/claude/gh/yaara/tools/out_hr.html', encoding='utf8').read()
PW = json.load(open('/home/claude/pw/strings.json', encoding='utf8'))['hr']
FW = 'Voda za gašenje'
R = [
 ("Thank God for all His kindness", "Uz zahvalnost Stvoritelju za svu Njegovu dobrotu"),
 ("Get ready – before the fire arrives", "Pripremite se – prije nego što vatra stigne"),
 ("Modern Forest – wildfire protection for communities bordering forests", "Modern Forest – zaštita od šumskih požara za naselja uz šumu"),
 ("Modern Forest · for forest-edge communities", "Modern Forest · za naselja na rubu šume"),
 ("Modern Forest's advisor", "savjetnica tvrtke Modern Forest"),
 ("Built on years of field experience protecting forest-adjacent communities, we created one tool that covers everything: from an aerial photo to a full wildfire protection plan – based on professional defensible-space principles, with priorities, costs and alternative solutions.",
  "Na temelju godina terenskog iskustva u zaštiti naselja uz šumu izradili smo jedan alat koji pokriva sve: od zračne snimke do potpunog plana zaštite od šumskih požara – prema stručnim načelima obrambenog prostora, s prioritetima, troškovima i alternativnim rješenjima."),
 ("Additional wildfire protection measures", "Dodatne mjere zaštite od požara"),
 ("To the water utility: network survey, hydrant testing, higher pressure.", "Vodovodu: pregled mreže, ispitivanje hidranata, veći tlak."),
 ("Guiding principles", "Vodeća načela"),
 ("NFPA · current edition", "NFPA · važeće izdanje"),
 ("Protection zones – Modern Forest standard", "Zaštitne zone – standard Modern Forest"),
 ("A clear 6 m dirt perimeter road inside the inner zone, with access paths from the community to it.", "Čist zemljani obodni put širine 6 m unutar unutarnje zone, s pristupima iz naselja."),
 ("A building next to forest: 3 m clear against the house walls plus another 7 m under inner-zone rules.", "Zgrada uz šumu: 3 m potpuno čisto uz zidove i još 7 m prema pravilima unutarnje zone."),
 ("Firefighting water", FW),
 ("Hydrants no more than 80 m apart along the protection perimeter, 6-inch main.", "Hidranti najviše svakih 80 m duž zaštitnog oboda, glavna cijev od 6 cola."),
 ("How the plan is built", "Kako nastaje plan"),
 ("The principles apply only to home-line segments with forest, woodland or dense natural vegetation within 70 m.", "Načela vrijede samo za dionice linije kuća sa šumom, šumskim zemljištem ili gustom prirodnom vegetacijom unutar 70 m."),
 ("Timing: mow and clear grass only after the last rain, when it is curing – not in the wet season, because it will regrow. Every action is scheduled to finish before the fire season.",
  "Rokovi: košnja i čišćenje trave tek nakon zadnje kiše, kad se suši – ne u vlažnom razdoblju, jer opet naraste. Svaka mjera planira se tako da završi prije požarne sezone (1. lipnja – 31. listopada)."),
 ("Where a rule is hard to carry out (budget, terrain, ownership, trees to keep), an alternative that meets its purpose is proposed. An alternative is not an exemption: where required, it needs the competent authority’s approval.",
  "Gdje je pravilo teško provesti (proračun, teren, vlasništvo, stabla koja želite sačuvati), predlaže se alternativa koja ispunjava njegovu svrhu. Alternativa nije izuzeće: gdje je potrebno, traži odobrenje nadležnog tijela."),
 ("Results are a preliminary assessment and do not replace a site visit, the applicable law or the decision of a competent authority.", "Rezultati su preliminarna procjena i ne zamjenjuju obilazak terena, važeće propise ni odluku nadležnog tijela."),
 ("Get the full plan – you decide what it's worth to you.", PW['up']),
 ("I do this work as a service, because every community that gets ready in time is one less home lost to fire. So I leave it to you to decide what the plan is worth to you. Whatever you give helps me reach the next community.", PW['intro']),
 ("Full Readiness Plan", "Potpuni plan pripremljenosti"),
 ("Water supply and hydrant plan", "Plan vode i hidranata"),
 ("A summary report to share with your HOA, insurer or fire department (preliminary – not an approved plan)", "Sažeto izvješće za mjesni odbor, osiguravatelja ili vatrogasce (preliminarno – nije odobreni plan)"),
 ("Draft formal letters to the relevant authorities, ready for your review and signature", "Nacrti službenih dopisa nadležnim tijelima, spremni za pregled i potpis"),
 ("Get my full plan", "Želim potpuni plan"),
 ("Not happy? Full refund – no questions asked.", "Niste zadovoljni? Puni povrat novca – bez pitanja."),
 ("Questions? Email us", "Pitanja? Pišite nam"),
 ("Enter the community name before the analysis:", "Prije analize upišite naziv naselja:"),
 ("The analysis took too long and was stopped. Try again – with fewer photos or a better connection.", "Analiza je trajala predugo i prekinuta je. Pokušajte ponovno – s manje snimaka ili boljom vezom."),
 ("Access to the analysis was not approved on this page – approve it when asked", "Pristup analizi nije odobren na ovoj stranici – odobrite ga kad se zatraži"),
 (" – try again", " – pokušajte ponovno"),
 ("📜 The analysis was carried out according to the Modern Forest field standard (NFPA 1140, Firewise USA) – see the \"Principles\" tab.", "📜 Analiza je izrađena prema terenskom standardu Modern Foresta (NFPA 1140, Firewise USA) – pogledajte karticu «Načela»."),
 ("Modern Forest's founder and owner served as Israel's National Forestry Officer and as Forestry and Water-Infrastructure Officer of the Central District at Israel Fire and Rescue Services. That experience taught us that not every guideline can be carried out as written, in every community: sometimes because of budget, sometimes because of terrain, land ownership or trees worth keeping.", L.T[417]),
 (" when there is no budget for a water network along the whole perimeter road at once, build it in stages, starting with the section most exposed to the forest.", " kad nema proračuna za vodovod duž cijelog obodnog puta odjednom, gradite ga u fazama, počevši od dionice najizloženije šumi."),
 ("Preliminary assessment based on published principles", "Preliminarna procjena prema objavljenim načelima"),
 ("Priorities set by budget", "Prioriteti prema proračunu"),
 ("Talk to us · Modern Forest", "Javite nam se · Modern Forest"),
 ("The founder served as Israel\\'s National Forestry Officer and as Central District Forestry and Water-Infrastructure Officer at Israel Fire and Rescue Services. Where a guideline is hard to carry out, we design alternatives that meet its purpose and support them with the authorities. modernforest.global@gmail.com", L.T[671]),
 ("Preliminary assessment and budget priorities. For a site survey, design and support with the authorities – Modern Forest.", "Preliminarna procjena i prioriteti proračuna. Za obilazak, projektiranje i podršku prema institucijama – Modern Forest."),
 ("Risk score: ${a.risk}/10 · estimated total cost: ", "Ocjena rizika: ${a.risk}/10 · procijenjeni ukupni trošak: "),
 ('<div class="when">When: <b>', '<div class="when">Kada: <b>'),
 ("Raising the canopy up to about 2/3 of tree height", "Podizanje krošnje do oko 2/3 visine stabla"),
 (" · my email: ", " · email: "),
 ("Military / defense", "Vojno zemljište"), ("Utility / infrastructure", "Infrastruktura"),
 ("Pine (Ponderosa / Aleppo / other)", "Bor (alepski / crni / ostalo)"), ("Cypress / juniper", "Čempres / borovica"),
 ("Chaparral / shrubland", "Makija / garig"),
 ("Tap the <b>start</b> of the scale bar in the photo (or one end of something whose length you know).", "Dodirnite <b>početak</b> mjerila na snimci (ili jedan kraj nečega čiju duljinu znate)."),
 ("Fire protection expert for forest-adjacent properties and woodlands", "Stručnjak za zaštitu od požara nekretnina uz šumu i šumskih površina"),
 ("20 years of experience in wildfire protection of forests and open land", "20 godina iskustva u zaštiti šuma i otvorenog prostora od požara"),
 ("Former National Forestry Officer of Israel", "Bivši državni časnik za šume u Izraelu"),
 ("Former Forest & Water Infrastructure Officer, Central District", "Bivši časnik za šume i vodnu infrastrukturu, Središnji okrug"),
 ("Forestry and fire-protection expert, founder of Modern Forest", "Stručnjak za šume i zaštitu od požara, osnivač tvrtke Modern Forest"),
 (f"He built {N} to give every community an organized preliminary assessment – a map, priorities, cost ranges and draft letters – as a basis for a professional site survey.",
  f"Izradio je aplikaciju {N} kako bi svako naselje dobilo sređenu preliminarnu procjenu – kartu, prioritete, raspon troškova i nacrte dopisa – kao temelj za stručni obilazak terena."),
 ("© 2026 Modern Forest – All rights reserved. The software, code, design, texts and content are protected by copyright law and international treaties. Copying, reproducing, decompiling, reverse engineering or any commercial use of the software, in whole or in part, without written permission is strictly prohibited. Any infringement will be pursued by legal action, including claims for damages and injunctive relief.",
  "© 2026 Modern Forest – Sva prava pridržana. Softver, kod, dizajn, tekstovi i sadržaj zaštićeni su autorskim pravom i međunarodnim ugovorima. Strogo je zabranjeno kopiranje, umnožavanje, dekompiliranje, obrnuti inženjering ili bilo kakva komercijalna uporaba softvera, u cijelosti ili djelomično, bez pisanog dopuštenja. Svaka povreda bit će pravno progonjena, uključujući zahtjeve za naknadu štete i privremene mjere."),
 ("Let\\'s start", "Krenimo"),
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
 (f">{N}'s analysis and every plan she produces follow the principles on this page.<", f">Analiza i svaki plan koji izradi {N} slijede načela s ove stranice.<"),
 ("<h2>Basis</h2>", "<h2>Temelj</h2>"),
 (f"There is no single international law for homes at the forest edge. {N} applies the Modern Forest field standard, aligned with international defensible-space practice:", f"Ne postoji jedinstveni međunarodni zakon za kuće na rubu šume. {N} primjenjuje terenski standard Modern Foresta, usklađen s međunarodnom praksom obrambenog prostora:"),
 (f"{T[40]} (NFPA, current edition).", f"{T[40]} (NFPA, važeće izdanje)."),
 (f"{T[42]}: immediate 0–1.5 m (non-combustible), intermediate 1.5–9 m, extended 9–30 m.", f"{T[42]}: neposredna 0–1,5 m (negoriva), srednja 1,5–9 m, proširena 9–30 m."),
 ("Modern Forest planning criteria are independent professional recommendations. Binding local law always prevails; legally applicable local requirements must be identified and verified separately.", "Kriteriji planiranja Modern Foresta neovisne su stručne preporuke. Obvezujući propisi uvijek imaju prednost; primjenjive lokalne zahtjeve treba utvrditi i provjeriti zasebno (u Hrvatskoj: Zakon o zaštiti od požara, Pravilnik o zaštiti šuma od požara, plan zaštite od požara grada ili općine)."),
 (f"{T[62]} from the home line: up to 5 trees per 1,000 m² (about 50 per hectare), 10 m between crowns, raise the canopy up to about 2/3 of tree height, no pines within 10 m of a building face, shrubs on no more than half the area and up to 1.2 m tall with clear 6 m gaps, remove slash.", f"{T[62]} od linije kuća: do 5 stabala na 1.000 m² (oko 50 po hektaru), 10 m između krošanja, podizanje krošnje do oko 2/3 visine, bez borova bliže od 10 m pročelju, grmlje na najviše pola površine i do 1,2 m visine sa slobodnim razmacima od 6 m, uklanjanje granja."),
 (f"{T[64]}: at least 5 m between crowns, canopy raised up to about 2/3 of tree height, stem thinning in woodland, no continuous canopy.", f"{T[64]}: najmanje 5 m između krošanja, podizanje krošnje do oko 2/3 visine, prorjeđivanje stabala u šumi, bez neprekinutih krošanja."),
 ("Access roads: 3 m clear on each side plus another 7 m with 10 m between trees and 6 m between shrubs; thin trees that could fall onto the road.", "Pristupni putovi: 3 m čisto sa svake strane i još 7 m s 10 m između stabala i 6 m između grmlja; prorijediti stabla koja bi mogla pasti na cestu."),
 (f"{FW} is very urgent and most important: without functional continuity of the water supply there is no firefighting capability.", f"{FW} je vrlo hitna i iznimno važna: bez neprekinute opskrbe vodom nema mogućnosti gašenja."),
 (f"Priorities: fuel breaks first, by risk level – phase 1 in the highest-risk area (most biomass, closest to the homes), even on a zero budget: the home line, grass and slash removal; phase 2 – the medium-risk area; phase 3 – the low-risk area. {FW} is very urgent and comes right after the fuel breaks; a water network is expensive, so it is the last milestone.", f"Prioriteti: najprije protupožarni pojasevi, prema razini rizika – faza 1 na području najvećeg rizika (najviše biomase, najbliže kućama), i bez proračuna: linija kuća, uklanjanje trave i granja; faza 2 – područje srednjeg rizika; faza 3 – područje niskog rizika. {FW} je vrlo hitna i dolazi odmah nakon pojaseva; vodovod je skup pa je zadnja prekretnica."),
 ("<span>Principles</span>", "<span>Načela</span>"),
 ("Sada dodirnite <b>end</b> of the scale bar.", "Sada dodirnite <b>kraj</b> mjerila."),
 (f"To get the measurements right, {N} needs to know how many meters the photo covers.", f"Da bi mjerenje bilo točno, {N} mora znati koliko metara obuhvaća snimka."),
 (">Biomass: <b>", ">Biomasa: <b>"),
 ("Flow ${flow} m³/h – firefighting needs at least 60 m³/h", "Protok ${flow} m³/h – za gašenje treba najmanje 60 m³/h"),
]
run(R2)
R3 = [
 ("/Water|hydrant/i.test(t)?'Water lines and fire hydrants designed by Modern Forest':/Thin|Prun|Pine/i.test(t)?", "/Water|hydrant|vod|hidrant|punjen/i.test(t)?'Cjevovodi i hidranti – projekt Modern Forest':/Thin|Prun|Pine|prorj|orez|bor/i.test(t)?"),
 ("/road|buffer/i.test(t)?'", "/road|buffer|put|pojas|cest/i.test(t)?'"),
 ("/Home line|Grass|clear/i.test(t)?", "/Home line|Grass|clear|linija kuća|trav|čišć/i.test(t)?"),
 (f"Hi, I want to buy the full {N} wildfire plan ($", f"Dobar dan, želim kupiti potpuni plan zaštite od požara – {N} ($"),
 (f"Hi, I want to buy the {N} Essentials plan ($", f"Dobar dan, želim kupiti osnovni paket – {N} ($"),
 ("if(!d.town)miss.push('town')", "if(!d.town)miss.push('naselje')"),
 (f"'Hi, I prepared a letter with {N} ('+t.to+') and would like support:'", f"'Dobar dan, pripremio sam dopis uz pomoć aplikacije {N} ('+t.to+') i trebam podršku:'"),
]
run(R3)
m = re.search(r'const PWT=(\{.*?\}),PWA=', s)
o = json.loads(m.group(1)); o.update({k: PW[k] for k in ['intro', 'other', 'empty', 'up', 'lo', 'hi', 'big']})
s = s[:m.start(1)] + json.dumps(o, ensure_ascii=False) + s[m.end(1):]
R4 = [("'About the developer',", "'O autoru',"), ("'The founder',", "'Osnivač',"), ("'Questions, requests, ideas:',", "'Pitanja, zahtjevi, ideje:',"), ('placeholder=\\\\"Your email – your plan goes there\\\\"', 'placeholder=\\\\"Vaš e-mail – tamo stiže plan\\\\"'), ("up.push('Only one road in')", "up.push('Samo jedan pristupni put')"), ("up.push('No alternative escape route')", "up.push('Nema alternativnog puta za evakuaciju')"), ("up.push('No wildfire protection plan')", "up.push('Nema plana zaštite od šumskih požara')"), ("up.push('Evacuation never drilled')", "up.push('Evakuacija nikad nije uvježbana')"), ("up.push('No local fire team')", "up.push('Nema lokalne vatrogasne postrojbe')"), ("down.push('More than one road in')", "down.push('Više od jednog pristupnog puta')"), ("down.push('Force multiplier: '+f)", "down.push('Pojačivač: '+f)"), ("'Point 2: end of the scale bar'", "'Točka 2: kraj mjerila'"), ("'Point 1: start of the scale bar'", "'Točka 1: početak mjerila'"), ("'Enter below how many meters'", "'Upišite dolje koliko metara'"), ("message:'The answer was not in the expected format'", "message:'Odgovor nije bio u očekivanom formatu'"), ("'Do it now',", "'Učinite odmah',"), ("['Check of hydrant layout and water supply for firefighting']", "['Provjera rasporeda hidranata i opskrbe vodom za gašenje']"), ("'2. Letter to: '+t.to", "'2. Dopis za: '+t.to")]
for a,b in R4: s=s.replace(a,b)
open('/home/claude/gh/yaara/tools/out_hr.html', 'w', encoding='utf8').write(s)
print('missing', miss)
