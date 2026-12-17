import json, re, sys
sys.path.insert(0, '/home/claude/gh/yaara/tools')
import tr_de as L
N = L.NAME
s = open('/home/claude/gh/yaara/tools/out_de.html', encoding='utf8').read()
PW = json.load(open('/home/claude/pw/strings.json', encoding='utf8'))['de']
FW = 'Löschwasser'
R = [
 ("Thank God for all His kindness", "In Dankbarkeit gegenüber dem Schöpfer für all Seine Güte"),
 ("Get ready – before the fire arrives", "Seien Sie vorbereitet – bevor das Feuer kommt"),
 ("Modern Forest – wildfire protection for communities bordering forests", "Modern Forest – Waldbrandschutz für Orte am Waldrand"),
 ("Modern Forest · for forest-edge communities", "Modern Forest · für Orte am Waldrand"),
 ("Modern Forest's advisor", "die Beraterin von Modern Forest"),
 ("Built on years of field experience protecting forest-adjacent communities, we created one tool that covers everything: from an aerial photo to a full wildfire protection plan – based on professional defensible-space principles, with priorities, costs and alternative solutions.",
  "Aus jahrelanger Praxis beim Schutz von Orten am Wald haben wir ein Werkzeug gebaut, das alles abdeckt: vom Luftbild bis zum vollständigen Waldbrandschutzplan – nach den fachlichen Grundsätzen des Verteidigungsraums, mit Prioritäten, Kosten und Alternativlösungen."),
 ("Additional wildfire protection measures", "Zusätzliche Waldbrandschutzmaßnahmen"),
 ("To the water utility: network survey, hydrant testing, higher pressure.", "An den Wasserversorger: Netzprüfung, Hydrantenprüfung, mehr Druck."),
 ("Guiding principles", "Leitgrundsätze"),
 ("NFPA · current edition", "NFPA · aktuelle Ausgabe"),
 ("Protection zones – Modern Forest standard", "Schutzstreifen – Modern-Forest-Standard"),
 ("A clear 6 m dirt perimeter road inside the inner zone, with access paths from the community to it.", "Ein freier, unbefestigter Umfahrungsweg von 6 m Breite im inneren Streifen, mit Zugängen aus dem Ort."),
 ("A building next to forest: 3 m clear against the house walls plus another 7 m under inner-zone rules.", "Gebäude am Wald: 3 m völlig frei an den Wänden und weitere 7 m nach den Regeln des inneren Streifens."),
 ("Firefighting water", FW),
 ("Hydrants no more than 80 m apart along the protection perimeter, 6-inch main.", "Hydranten höchstens alle 80 m entlang des Schutzrands, Hauptleitung 6 Zoll."),
 ("How the plan is built", "Wie der Plan entsteht"),
 ("The principles apply only to home-line segments with forest, woodland or dense natural vegetation within 70 m.", "Die Grundsätze gelten nur für Abschnitte der Häuserlinie mit Wald, Gehölz oder dichter natürlicher Vegetation innerhalb von 70 m."),
 ("Timing: mow and clear grass only after the last rain, when it is curing – not in the wet season, because it will regrow. Every action is scheduled to finish before the fire season.",
  "Zeitpunkt: Gras erst mähen und räumen, wenn es abtrocknet – nicht in der nassen Zeit, weil es nachwächst. Jede Maßnahme wird so geplant, dass sie vor der Waldbrandsaison (etwa März bis September) abgeschlossen ist."),
 ("Where a rule is hard to carry out (budget, terrain, ownership, trees to keep), an alternative that meets its purpose is proposed. An alternative is not an exemption: where required, it needs the competent authority’s approval.",
  "Wo eine Regel schwer umzusetzen ist (Budget, Gelände, Eigentum, zu erhaltende Bäume), wird eine Alternative vorgeschlagen, die ihren Zweck erfüllt. Eine Alternative ist keine Befreiung: Wo nötig, braucht sie die Zustimmung der zuständigen Behörde."),
 ("Results are a preliminary assessment and do not replace a site visit, the applicable law or the decision of a competent authority.", "Die Ergebnisse sind eine vorläufige Einschätzung und ersetzen keinen Ortstermin, kein geltendes Recht und keine Entscheidung einer zuständigen Behörde."),
 ("Get the full plan – you decide what it's worth to you.", PW['up']),
 ("I do this work as a service, because every community that gets ready in time is one less home lost to fire. So I leave it to you to decide what the plan is worth to you. Whatever you give helps me reach the next community.", PW['intro']),
 ("Full Readiness Plan", "Vollständiger Vorsorgeplan"),
 ("Water supply and hydrant plan", "Löschwasser- und Hydrantenplan"),
 ("A summary report to share with your HOA, insurer or fire department (preliminary – not an approved plan)", "Ein Kurzbericht für Ortsrat, Versicherung oder Feuerwehr (vorläufig – kein genehmigter Plan)"),
 ("Draft formal letters to the relevant authorities, ready for your review and signature", "Entwürfe offizieller Schreiben an die zuständigen Stellen, fertig zum Prüfen und Unterschreiben"),
 ("Get my full plan", "Ich will den vollständigen Plan"),
 ("Not happy? Full refund – no questions asked.", "Nicht zufrieden? Volle Erstattung – ohne Fragen."),
 ("Questions? Email us", "Fragen? Schreiben Sie uns"),
 ("Enter the community name before the analysis:", "Geben Sie vor der Analyse den Namen des Ortes ein:"),
 ("The analysis took too long and was stopped. Try again – with fewer photos or a better connection.", "Die Analyse hat zu lange gedauert und wurde abgebrochen. Versuchen Sie es erneut – mit weniger Fotos oder besserer Verbindung."),
 ("Access to the analysis was not approved on this page – approve it when asked", "Der Zugriff auf die Analyse wurde auf dieser Seite nicht erlaubt – erlauben Sie ihn, wenn Sie gefragt werden"),
 (" – try again", " – bitte erneut versuchen"),
 ("📜 The analysis was carried out according to the Modern Forest field standard (NFPA 1140, Firewise USA) – see the \"Principles\" tab.", "📜 Die Analyse erfolgte nach dem Feldstandard von Modern Forest (NFPA 1140, Firewise USA) – siehe Reiter „Grundsätze“."),
 ("Modern Forest's founder and owner served as Israel's National Forestry Officer and as Forestry and Water-Infrastructure Officer of the Central District at Israel Fire and Rescue Services. That experience taught us that not every guideline can be carried out as written, in every community: sometimes because of budget, sometimes because of terrain, land ownership or trees worth keeping.", L.T[417]),
 (" when there is no budget for a water network along the whole perimeter road at once, build it in stages, starting with the section most exposed to the forest.", " wenn kein Budget für ein Wassernetz entlang des ganzen Umfahrungswegs auf einmal da ist, bauen Sie es in Abschnitten, beginnend mit dem Teil, der dem Wald am stärksten ausgesetzt ist."),
 ("Preliminary assessment based on published principles", "Vorläufige Einschätzung auf Grundlage veröffentlichter Grundsätze"),
 ("Priorities set by budget", "Prioritäten nach Budget"),
 ("Talk to us · Modern Forest", "Sprechen Sie mit uns · Modern Forest"),
 ("The founder served as Israel\\'s National Forestry Officer and as Central District Forestry and Water-Infrastructure Officer at Israel Fire and Rescue Services. Where a guideline is hard to carry out, we design alternatives that meet its purpose and support them with the authorities. modernforest.global@gmail.com", L.T[671]),
 ("Preliminary assessment and budget priorities. For a site survey, design and support with the authorities – Modern Forest.", "Vorläufige Einschätzung und Budgetprioritäten. Für Ortstermin, Planung und Unterstützung gegenüber Behörden – Modern Forest."),
 ("Risk score: ${a.risk}/10 · estimated total cost: ", "Risikobewertung: ${a.risk}/10 · geschätzte Gesamtkosten: "),
 ('<div class="when">When: <b>', '<div class="when">Wann: <b>'),
 ("Raising the canopy up to about 2/3 of tree height", "Aufastung bis etwa 2/3 der Baumhöhe"),
 (" · my email: ", " · email: "),
 ("Military / defense", "Militärgelände"), ("Utility / infrastructure", "Leitungen / Infrastruktur"),
 ("Pine (Ponderosa / Aleppo / other)", "Kiefer (Waldkiefer / andere)"), ("Cypress / juniper", "Wacholder / Lärche"),
 ("Chaparral / shrubland", "Heide / Gebüsch"),
 ("Tap the <b>start</b> of the scale bar in the photo (or one end of something whose length you know).", "Tippen Sie auf den <b>Anfang</b> der Maßstabsleiste im Foto (oder ein Ende von etwas, dessen Länge Sie kennen)."),
 ("Fire protection expert for forest-adjacent properties and woodlands", "Experte für Brandschutz von Grundstücken am Waldrand und von Waldflächen"),
 ("20 years of experience in wildfire protection of forests and open land", "20 Jahre Erfahrung im Schutz von Wald und Offenland vor Bränden"),
 ("Former National Forestry Officer of Israel", "Ehemaliger Landesforstoffizier Israels"),
 ("Former Forest & Water Infrastructure Officer, Central District", "Ehemaliger Offizier für Wald- und Wasserinfrastruktur, Zentralbezirk"),
 ("Forestry and fire-protection expert, founder of Modern Forest", "Experte für Wald und Brandschutz, Gründer von Modern Forest"),
 (f"He built {N} to give every community an organized preliminary assessment – a map, priorities, cost ranges and draft letters – as a basis for a professional site survey.",
  f"Er hat {N} entwickelt, damit jeder Ort eine geordnete vorläufige Einschätzung erhält – Karte, Prioritäten, Kostenspannen und Briefentwürfe – als Grundlage für einen fachlichen Ortstermin."),
 ("© 2026 Modern Forest – All rights reserved. The software, code, design, texts and content are protected by copyright law and international treaties. Copying, reproducing, decompiling, reverse engineering or any commercial use of the software, in whole or in part, without written permission is strictly prohibited. Any infringement will be pursued by legal action, including claims for damages and injunctive relief.",
  "© 2026 Modern Forest – Alle Rechte vorbehalten. Software, Code, Gestaltung, Texte und Inhalte sind durch das Urheberrecht und internationale Abkommen geschützt. Kopieren, Vervielfältigen, Dekompilieren, Reverse Engineering oder jede gewerbliche Nutzung der Software, ganz oder teilweise, ohne schriftliche Genehmigung ist streng untersagt. Jede Verletzung wird rechtlich verfolgt, einschließlich Schadensersatz- und Unterlassungsansprüchen."),
 ("Let\\'s start", "Los geht’s"),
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
 (f">{N}'s analysis and every plan she produces follow the principles on this page.<", f">Die Analyse von {N} und jeder Plan, den sie erstellt, folgen den Grundsätzen auf dieser Seite.<"),
 ("<h2>Basis</h2>", "<h2>Grundlage</h2>"),
 (f"There is no single international law for homes at the forest edge. {N} applies the Modern Forest field standard, aligned with international defensible-space practice:", f"Es gibt kein einheitliches internationales Gesetz für Häuser am Waldrand. {N} wendet den Feldstandard von Modern Forest an, abgestimmt auf die internationale Praxis des Verteidigungsraums:"),
 (f"{T[40]} (NFPA, current edition).", f"{T[40]} (NFPA, aktuelle Ausgabe)."),
 (f"{T[42]}: immediate 0–1.5 m (non-combustible), intermediate 1.5–9 m, extended 9–30 m.", f"{T[42]}: unmittelbar 0–1,5 m (nicht brennbar), mittel 1,5–9 m, erweitert 9–30 m."),
 ("Modern Forest planning criteria are independent professional recommendations. Binding local law always prevails; legally applicable local requirements must be identified and verified separately.", "Die Planungskriterien von Modern Forest sind unabhängige fachliche Empfehlungen. Verbindliches Recht hat immer Vorrang; die geltenden örtlichen Anforderungen sind gesondert zu ermitteln und zu prüfen (in Brandenburg: Landeswaldgesetz LWaldG; in Sachsen: Sächsisches Waldgesetz; dazu Satzungen der Gemeinde)."),
 (f"{T[62]} from the home line: up to 5 trees per 1,000 m² (about 50 per hectare), 10 m between crowns, raise the canopy up to about 2/3 of tree height, no pines within 10 m of a building face, shrubs on no more than half the area and up to 1.2 m tall with clear 6 m gaps, remove slash.", f"{T[62]} ab der Häuserlinie: bis zu 5 Bäume je 1.000 m² (etwa 50 je Hektar), 10 m zwischen den Kronen, Aufastung bis etwa 2/3 der Höhe, keine Kiefern näher als 10 m an einer Hauswand, Sträucher auf höchstens der Hälfte der Fläche und bis 1,2 m hoch mit 6 m freien Lücken, Schnittgut entfernen."),
 (f"{T[64]}: at least 5 m between crowns, canopy raised up to about 2/3 of tree height, stem thinning in woodland, no continuous canopy.", f"{T[64]}: mindestens 5 m zwischen den Kronen, Aufastung bis etwa 2/3 der Höhe, Stammzahlreduktion im Wald, kein geschlossenes Kronendach."),
 ("Access roads: 3 m clear on each side plus another 7 m with 10 m between trees and 6 m between shrubs; thin trees that could fall onto the road.", "Zufahrten: 3 m frei auf jeder Seite und weitere 7 m mit 10 m zwischen Bäumen und 6 m zwischen Sträuchern; Bäume entnehmen, die auf die Straße stürzen könnten."),
 (f"{FW} is very urgent and most important: without functional continuity of the water supply there is no firefighting capability.", f"{FW} ist sehr dringend und äußerst wichtig: Ohne funktionierende, durchgehende Wasserversorgung gibt es keine Löschfähigkeit."),
 (f"Priorities: fuel breaks first, by risk level – phase 1 in the highest-risk area (most biomass, closest to the homes), even on a zero budget: the home line, grass and slash removal; phase 2 – the medium-risk area; phase 3 – the low-risk area. {FW} is very urgent and comes right after the fuel breaks; a water network is expensive, so it is the last milestone.", f"Prioritäten: zuerst die Schutzstreifen, nach Risikostufe – Phase 1 im Bereich mit dem höchsten Risiko (meiste Biomasse, am nächsten an den Häusern), auch mit null Budget: Häuserlinie, Gras und Schnittgut entfernen; Phase 2 – der Bereich mit mittlerem Risiko; Phase 3 – der Bereich mit geringem Risiko. {FW} ist sehr dringend und kommt direkt nach den Schutzstreifen; ein Wassernetz ist teuer, daher ist es der letzte Meilenstein."),
 ("<span>Principles</span>", "<span>Grundsätze</span>"),
 ("Tippen Sie jetzt auf das <b>end</b> of the scale bar.", "Tippen Sie jetzt auf das <b>Ende</b> der Maßstabsleiste."),
 (f"To get the measurements right, {N} needs to know how many meters the photo covers.", f"Damit die Messung stimmt, muss {N} wissen, wie viele Meter das Foto abdeckt."),
 (">Biomass: <b>", ">Biomasse: <b>"),
 ("Flow ${flow} m³/h – firefighting needs at least 60 m³/h", "Menge ${flow} m³/h – zum Löschen sind mindestens 60 m³/h nötig"),
]
run(R2)
R3 = [
 ("/Water|hydrant/i.test(t)?'Water lines and fire hydrants designed by Modern Forest':/Thin|Prun|Pine/i.test(t)?", "/Water|hydrant|wasser|hydrant|entnahme/i.test(t)?'Leitungen und Hydranten geplant von Modern Forest':/Thin|Prun|Pine|aufl|ast|kiefer/i.test(t)?"),
 ("/road|buffer/i.test(t)?'", "/road|buffer|weg|streifen|straße/i.test(t)?'"),
 ("/Home line|Grass|clear/i.test(t)?", "/Home line|Grass|clear|häuserlinie|gras|räum/i.test(t)?"),
 (f"Hi, I want to buy the full {N} wildfire plan ($", f"Guten Tag, ich möchte den vollständigen Waldbrandschutzplan von {N} kaufen ($"),
 (f"Hi, I want to buy the {N} Essentials plan ($", f"Guten Tag, ich möchte das Basispaket von {N} kaufen ($"),
 ("if(!d.town)miss.push('town')", "if(!d.town)miss.push('Ort')"),
 (f"'Hi, I prepared a letter with {N} ('+t.to+') and would like support:'", f"'Guten Tag, ich habe mit {N} ein Schreiben erstellt ('+t.to+') und hätte gern Unterstützung:'"),
]
run(R3)
m = re.search(r'const PWT=(\{.*?\}),PWA=', s)
o = json.loads(m.group(1)); o.update({k: PW[k] for k in ['intro', 'other', 'empty', 'up', 'lo', 'hi', 'big']})
s = s[:m.start(1)] + json.dumps(o, ensure_ascii=False) + s[m.end(1):]
open('/home/claude/gh/yaara/tools/out_de.html', 'w', encoding='utf8').write(s)
print('missing', miss)
