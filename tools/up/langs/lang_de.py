CC = 'DE'
UNIT = ' m'
WATER = 'wasser|hydrant|entnahme'
S = {
 "src_title": "Laden Sie ein Luftbild des Ortes hoch", "town": "Name des Ortes / der Gemeinde", "src_lbl": "Woher stammt das Foto?",
 "opts": ["Aus der Galerie (ein Foto auf dem Handy)", "Drohnenfoto", "Luftbild der Gemeinde", "Amtliches Orthofoto (Geoportal)", "Google Earth", "Sonstiges"],
 "rights": "Mit dem Hochladen bestätigen Sie, dass Sie das Bild nutzen dürfen. Stammt es aus Google Earth, zeigen Karte und Bericht „⁦Imagery © Google⁩“.",
 "look": "Modern Forest sucht die Maßstabsleiste im Foto…",
 "found": "Modern Forest hat die Maßstabsleiste gefunden: {m} m. Prüfen Sie, dass die gelben Punkte genau auf ihren Enden liegen (zum Korrigieren ziehen), und machen Sie weiter.",
 "none": "Keine Maßstabsleiste gefunden. Tippen Sie auf zwei Punkte, deren Abstand Sie kennen – z. B. die Enden der Maßstabsleiste oder zwei Ecken eines vermessenen Grundstücks.",
 "rings": "Kontrolle: Der rote Kreis liegt 26 m von seiner Mitte, der goldene 76 m. Ein typisches Haus ist etwa 10–15 m breit – passt das? Wenn nicht, korrigieren Sie die Punkte oder die Entfernung.",
 "score": "Vorsorgewert", "snote": "Geschätzt aus der Analyse und der Ortsakte (keine amtliche Bewertung) – 100 = voll vorbereitet.",
 "prev": "Vorher: {s} am {d}", "danger": "Am stärksten gefährdete Seite",
 "dirs": ["Norden", "Nordosten", "Osten", "Südosten", "Süden", "Südwesten", "Westen", "Nordwesten"],
 "pdf": "PDF-Bericht · Teilen", "ics": "Erinnerung vor der Waldbrandsaison", "ititle": "Waldbrandvorsorge prüfen – {town}",
 "idesc": "Prüfen Sie den Schutzplan vor der Waldbrandsaison: Gras, Auflichtung, Umfahrungsweg, Hydranten.",
 "play": "Haben Sie einen Zugangscode von Modern Forest? Geben Sie E-Mail und Code ein.",
 "priv": "Datenschutz", "terms": "Nutzungsbedingungen", "credit": "Bildquelle", "season": "02-01",
 "report": "Falsches oder unangemessenes Ergebnis melden",
 "ailabel": "Erstellt von Modern Forest – eine vorläufige Schätzung, vor Ort zu prüfen.",
 "indep": "Ein unabhängiges Werkzeug von Modern Forest. Nicht verbunden mit, nicht empfohlen von und nicht im Auftrag einer Feuerwehr oder Behörde.",
 "sup_t": "Wir können Sie bis zum Ende begleiten",
 "sup": "Ein Experte von Modern Forest – auf Wunsch auch unser Geschäftsführer – kann das ganze Projekt von Anfang bis Ende begleiten und dafür sorgen, dass jeder Schritt richtig umgesetzt wird. Das ist eine eigene Leistung mit eigenem Preis – schreiben Sie uns, um sie anzufragen.",
 "sup_ab": "Unterstützung aus der Ferne per Video und Besuche vor Ort nach Absprache (Reise und Unterkunft trägt der Auftraggeber).",
 "sup_c": "Kontakt: modernforest.global@gmail.com", "sup_btn": "Sprechen Sie mit uns",
 "req_hd": "Anfrage zur Projektbegleitung – beschreiben Sie bitte, was Sie brauchen:", "req_sum": "Zusammenfassung der Analyse",
 "alt_t": "Alternativlösungen für schwierige Stellen",
 "alt_teaser": "Die Standardregel ist hier wohl schwer einzuhalten – für diesen Fall gibt es eine anerkannte Alternativlösung (vorbehaltlich der Zustimmung der zuständigen Behörde).",
 "alt_lock": "🔒 Im vollständigen Plan freigeschaltet", "alt_keep": "Ich möchte Bäume im Schutzstreifen erhalten",
 "k_narrowRoad": "Ein 6 m breiter Umfahrungsweg ist hier nicht möglich", "k_noWater": "Ein Wassernetz am Rand ist hier wohl nicht möglich",
 "k_highDanger": "Sehr dichter Wald – hohe Gefahr", "k_keepTrees": "Sie möchten die Bäume im Schutzstreifen erhalten",
 "s_narrowRoad": "Schmaler Weg mit Ausweich- und Wendestellen: Wo nur 3–4 m möglich sind, den Weg alle ~300 m um 3 m verbreitern, abwechselnd auf beiden Seiten. Ein Löschfahrzeug kann ausweichen, ein anderes vorbeilassen und wenden.",
 "s_noWater": "Eine Wasserleitung mit Hydranten entlang des Randwegs, Notstrom für die Pumpen sowie Druck- und Mengenprüfungen – damit das Löschwasser während eines Brandes weiterläuft.",
 "s_highDanger": "Wasserwerfer (Monitore) entlang des Wassernetzes am Rand, auf den Wald gerichtet. Bei einem Brand werden sie geöffnet, um den Schutzstreifen zu durchnässen und das Feuer zu bremsen, bevor es die Häuser erreicht.",
 "s_keepTrees": "Eine Sprinkleranlage über dem Haus und den erhaltenen Bäumen: Sie befeuchtet die ganze Fläche, bevor das Feuer kommt, so können die Bäume bleiben. Erfordert eine verlässliche Wasserquelle und eine fachgerechte Planung.",
 "u": "m", "err": "Die automatische Maßstabserkennung ist gerade nicht verfügbar – tippen Sie auf zwei Punkte, deren Abstand Sie kennen.",
 "pick": "Auswählen…", "sim_btn": "🔥 Brandsimulation auf Ihrem Bild", "film_btn": "▶ Film: ein Haus im Feuer",
 "sc_busy": "Sylvia misst den Maßstab des Fotos…", "sc_h": "Schritt 2 · Maßstab",
 "sc_msg": "Ich habe gemessen: Von Punkt A bis Punkt B sind es etwa {m} m.", "sc_est": "(geschätzt anhand der Größe von Häusern und Straßen im Foto)",
 "sc_q": "Stimmt das? Tippen Sie auf „Stimmt, weiter“. Stimmt nicht? Tragen Sie unten die richtige Entfernung ein.",
 "sc_ok": "Stimmt, weiter", "sc_fix": "Richtige Entfernung (m)", "sc_ab": ["A", "B"]}
H = {"rulerLbl": "Wald → nächstes Haus", "hook": "Wie nah ist der Wald an <span class=\"em\">Ihren</span> Häusern?",
 "hookSub": "{name} macht aus einem Luftbild einen Waldbrandschutzplan für Ihren Ort – in etwa einer Minute.",
 "cta0": "Meinen Ort analysieren", "cta0b": "An einem Beispieldorf ansehen", "cta0c": "▶ Einführungsvideo",
 "trust0": "Auf Grundlage veröffentlichter Waldbrandschutz-Grundsätze · Modern Forest", "anSmall": "ANALYSE", "analysing": "{t} wird gelesen",
 "ticks": [["Häuserlinie erkannt", "1,9 km"], ["Waldrand nah an den Häusern", "1,2 km"], ["Innerer Streifen · 26 m", "eingezeichnet"], ["Äußerer Streifen · 50 m", "eingezeichnet"], ["Hydranten am Rand", "4 von 10"], ["Erste Schritte ohne Budget", "3"]],
 "p1": "Dichte Kiefern 8 m von den Häusern", "p2": "Nur ein Ausweg", "p3": "Hydrantenlücke 240 m",
 "lgIn": "Innen 26 m", "lgOut": "Außen 50 m", "lgHyd": "Hydrant", "cta2": "Sehen, was zuerst zu tun ist →",
 "resSmall": "VORSORGE", "of100": "von 100", "scoreH": "Vorsorge heute: gering", "scoreP": "Kein Urteil – ein Ausgangspunkt. Der größte Teil der Lücke lässt sich schließen.",
 "delta": "61 nach Phase 1", "today": "Heute", "afterLbl": "Nach Phase 1", "demoTag": "Beispieldorf · Beispielzahlen · zum Vergleichen ziehen",
 "firstH": "3 Dinge zuerst – auch ohne Budget",
 "todo": [["Trockenes Gras und Schnittgut am Nordrand räumen", "420 m · Freiwillige · 1 Wochenende", "Kostenlos"], ["Bäume neben der Schule aufasten", "38 Bäume · örtlicher Trupp", "Geringe Kosten"], ["Die 4 vorhandenen Hydranten kennzeichnen und prüfen", "mit dem Wasserversorger", "Schreiben fertig"]],
 "cta3": "Jetzt meinen Ort analysieren", "cta3b": "Vorsorgekarte teilen", "shareTop": "Vorsorgekarte", "cardSub": "Waldbrandvorsorge · {name}",
 "cToday": "HEUTE", "cAfter": "NACH PHASE 1", "arrow": "→", "cardList": ["Gras und Schnittgut räumen – Nordrand", "Aufasten an der Schule", "Die 4 Hydranten prüfen"],
 "cardFt": "Vorläufige Einschätzung · keine amtliche Bewertung",
 "wa": "Waldbrandvorsorge in {t}: heute 38/100 → 61 nach 3 günstigen Schritten (Beispiel). {name} von Modern Forest zeigt, wo der Wald auf die Häuser trifft.",
 "ctaWa": "Per WhatsApp senden", "back": "‹ Zurück", "skip": "Überspringen", "demoTown": "Beispieldorf", "cta0d": "▶ Film: ein Haus im Feuer",
 "replay3d": "▶ 3D-Simulation noch einmal ansehen"}
P = {"intro": "Ich mache diese Arbeit als Dienst, denn jeder Ort, der sich rechtzeitig vorbereitet, ist ein Haus weniger, das im Feuer verloren geht. Deshalb überlasse ich Ihnen, was der Plan Ihnen wert ist. Was Sie geben, hilft mir, den nächsten Ort zu erreichen.",
 "other": "Was ist es Ihnen wert? ($)", "empty": "Schreiben Sie, was Ihnen der Plan wert ist.",
 "up": "Holen Sie sich den vollständigen Plan – Sie entscheiden, was er Ihnen wert ist.", "btn": "Ich will den vollständigen Plan",
 "lo": ["Danke, dass Sie dabei sein wollen. Damit auch Sie den vollständigen Plan bekommen, haben wir ihn bei $4.99 gelassen – unserem niedrigsten Preis.",
        "Ich schätze jeden Betrag. Damit ich weitere Orte erreichen kann, ist das Minimum, das ich annehmen kann, $4.99 – ich habe es für Sie angepasst.",
        "Jeder Betrag ist willkommen. Damit der vollständige Plan auch Sie erreicht, wurde er auf $4.99 gesetzt, unseren niedrigsten Preis.",
        "Ich möchte, dass jeder Ort seinen Plan bekommt. Damit das klappt, liegt das Minimum bei $4.99 – ich habe es für Sie eingestellt."],
 "hi": ["Wow, danke! Dank Ihnen erreiche ich den nächsten Ort.", "Großartig. Sie helfen mir, noch einem Ort zu helfen.",
        "Sehr gut. Genau das treibt mich an.", "Vielen Dank! Jetzt gehören auch Sie zu denen, die Orte schützen."],
 "big": ["Wie schön! Sie bereiten nicht nur sich selbst vor – Sie helfen auch dem nächsten Ort.",
         "Das berührt mich. Danke im Namen aller, denen dieser Plan helfen wird."]}
FILM_COMMON = {"tag": "Experten für Brandschutz von Grundstücken am Waldrand und von Waldflächen", "again": "▶ Noch einmal ansehen", "load": "Simulation wird geladen…", "nogl": "Dieses Gerät unterstützt keine 3D-Simulation."}
_c = lambda first, w4, w5: [["08:40 · Tag extremer Hitze", first], ["", "Weit weg bricht ein Feuer aus. Kein Grund zur Sorge, scheint es"],
 ["Starker Wind · Hang", "Das Feuer steigt den Hang hinauf. Bergauf ist es schneller"], ["Vor der Feuerfront", "Funkenflug erreicht das Haus lange vor dem Feuer – manchmal aus mehr als 1,5 km Entfernung"],
 ["Schwachstellen", w4], ["", w5]]
V = {"rtl": 0, "c": _c("Ein kleines Dorf im Wald. Ein ganz normaler Morgen.", "Die erste Häuserreihe grenzt direkt an den Wald, ohne Schutzstreifen", "Feuer oder Funkenflug: Die Häuser am Wald fangen zuerst Feuer")
 + [["Schutzstreifen · Zone 1", "Nichts Brennbares an den Häusern"], ["Schutzstreifen · Zone 2", "Bäume aufgelichtet und untere Äste entfernt, rund um das ganze Dorf"],
    ["", "Am Schutzstreifen breitet sich das Feuer langsamer aus und kann unter Kontrolle gebracht werden"], ["", "Funken landen auf sauberem Boden und erlöschen"]],
 "mid": ["Dasselbe Dorf. Dasselbe Feuer.", "Diesmal mit geplantem Schutzstreifen"], "z": ["Zone 1", "Zone 2"],
 "p2": "Abstand zum Feuer schützt kein Dorf. Funkenflug erreicht ein Haus lange vor dem Feuer – manchmal aus mehr als 1,5 km Entfernung. Am Schutzstreifen breitet sich das Feuer langsamer aus und kann unter Kontrolle gebracht werden."}
HF = {"rtl": 0, "c": _c("Ein Haus am Wald. Ein ganz normaler Morgen.", "Laub in der Dachrinne, Nadelbäume an der Wand, eine Holzterrasse, ein Holzstapel", "Feuer oder Funkenflug: Eines von beiden setzt das Haus in Brand")
 + [["Verteidigungsraum · Zone 1", "Nichts Brennbares an den Wänden"], ["Verteidigungsraum · Zone 2", "Bäume aufgelichtet, untere Äste entfernt"],
    ["", "Am Schutzstreifen breitet sich das Feuer langsamer aus und kann unter Kontrolle gebracht werden"], ["", "Funken landen auf sauberem Boden und erlöschen"]],
 "mid": ["Dasselbe Haus. Dasselbe Feuer.", "Diesmal mit geplantem Verteidigungsraum"], "z": ["Zone 1", "Zone 2"],
 "p2": "Abstand zum Feuer schützt Sie nicht. Funkenflug erreicht das Haus lange vor dem Feuer – manchmal aus mehr als 1,5 km Entfernung. Ein Verteidigungsraum ist keine Garantie – aber er verändert die Lage."}
CARD = {"btn": "Karte teilen", "sub": "Waldbrandschutzplan · Entwurf", "of": "Vorsorge von 100", "by": "Erstellt mit", "date": "Datum", "ft": "ERHEBUNGSBOGEN"}
VALUE_MO = 2
VALUE = ("k:'Was Sie jetzt in der Hand haben',h:n=>n+' Lücken gegenüber den amtlichen Leitgrundsätzen. Jede Lücke hat einen Adressaten.',"
 "lead:'Gemessen an den amtlichen Regeln, mit der Stelle, die für die Behebung jeder Lücke zuständig ist.',g:'Lücken gegenüber den Grundsätzen',b:'zuständige Stellen',"
 "d:'Tage bis zum 1. März',s:'Die Lücken nach Dringlichkeit',u:'Sehr dringend',r:'Zuständig:',tbd:'noch zu klären',a:'Forderung:',"
 "aw:'eine schriftliche Druck- und Mengenprüfung und ein Zeitplan bis vor dem 1. März',ag:'eine schriftliche Zusage zu einem Arbeitszeitplan, vor dem 1. März',"
 "w:'Empfohlener Zeitpunkt:',m:n=>n+' weitere Lücken im vollständigen Plan',btn:'Schreiben an die Behörden vorbereiten'")
VISIT = ("{k:'Sollen wir zu Ihnen kommen?',h:'Ortstermin, Begleitung und Umsetzung – weltweit',"
 "sc:'Beratung auf jeder Ebene – Länder, Kontinente und Regionen, Behörden, Wälder und Schutzgebiete, bis hin zu einer Gemeinde, einem Dorf oder einem einzelnen Haus.',"
 "p:'Dieser Plan beruht auf einem Luftbild. Beim Ortstermin geht unser Gründer – ein ehemaliger Forstoffizier – mit Ihnen durch den Ort, markiert im Gelände, was wo zu tun ist, und leitet direkt vor Ort an. Wir bieten auch enge Begleitung, vor Ort oder online, und die vollständige Ausführung durch unser Team. Wir arbeiten weltweit. Der Preis wird direkt mit uns vereinbart, je nach Umfang.',"
 "li:['Ortstermin entlang der ganzen Häuserlinie, mit Markierung im Gelände','Anleitung Ihres Trupps – vor Ort oder online','Umsetzung: Schutzstreifen, Aufastung, Auflichtung und Mähen'],"
 "b:'Ortstermin, Begleitung oder Umsetzung anfragen',s:'Anfrage: Ortstermin, Begleitung oder Umsetzung',m:'Vor- und Nachname:\\nTelefon:\\nOrt / Adresse:\\nWas Sie brauchen (Ortstermin / Begleitung / Umsetzung):\\n'}")
VIDEO_BTN = '▶ Einführungsvideo ansehen'
FILM_BTN = '▶ Film: ein Haus im Feuer'
TIP = 'Tipp: Ein scharfes Feldfoto der Bäume, die den Häusern am nächsten stehen, reicht aus – so bleibt die Analyse schnell.'
MAIL = {"n": "Bitte geben Sie in Ihrer E-Mail an: wo Sie wohnen, eine Telefonnummer für den Rückruf und worum es geht.", "b": "Vor- und Nachname:\nWohnort (Ort / Gemeinde):\nTelefon für Rückruf:\nWorum geht es / was brauchen Sie:\n"}
UI = {"sum": "Planübersicht", "rd": "Vorsorge", "of100": "von 100", "kick": "Waldbrandvorsorge", "v0": "Waldbrandschutzplan", "v1": "Jetzt handeln", "v2": "Vorbereitung nötig", "v3": "Gute Vorsorge – erhalten", "cost": "Geschätzte Gesamtkosten", "a3": "Die ersten drei Maßnahmen", "a": "Erste Maßnahmen", "ord": "nach Priorität", "urg": "Sehr dringend", "sim": "Brandsimulation", "ft": "Vorläufige Einschätzung anhand eines Luftbilds. Vor der Einreichung bei Behörden vor Ort prüfen."}
SIM = {"rtl": 0, "title": "Brandsimulation auf Ihrem Bild", "a": "Heute", "b": "Mit Verteidigungsraum",
 "ca": "Das Feuer breitet sich über die Vegetation Ihres Bildes aus, von der gefährdeten Seite aus der Analyse", "ca2": "Ohne Verteidigungsraum erreichen Flammen und Funken die Häuser",
 "cb": "Dasselbe Feuer, mit geräumtem und aufgelichtetem Streifen ringsum", "cb2": "Das Feuer wird schwächer, wenn es den Streifen erreicht",
 "never": "Nach der Vegetation im Bild erreicht das Feuer die Häuser in dieser Simulation nicht",
 "disc": "Nur zur Veranschaulichung, auf Grundlage der Vegetationsfarben im Bild. Keine Vorhersage eines echten Brandes.", "home": "Häuser", "again": "▶ Noch einmal", "close": "Schließen",
 "nogl": "Dieses Gerät unterstützt keine 3D-Simulation."}
TODAY = {"h": "Ihr Haus heute", "sub": "Wie hoch ist heute die Brandgefahr bei Ihnen – und woher käme der Funkenflug",
 "go": "Jetzt prüfen", "loc": "📍 Meinen Standort verwenden", "town": "oder Ortsname", "townGo": "Prüfen", "load": "Sylvia prüft die heutige Vorhersage…",
 "err": "Die Vorhersage konnte gerade nicht abgerufen werden. Versuchen Sie es gleich noch einmal.", "nf": "Diesen Ort habe ich nicht gefunden. Versuchen Sie einen anderen Namen.",
 "lv": ["Gering", "Mäßig", "Hoch", "Extrem"], "lvT": "Brandgefahr heute", "w": "Wind", "g": "Böen", "rh": "Luftfeuchte", "t": "Hitze", "kmh": "km/h",
 "from": "Heute käme der Funkenflug vor allem aus Richtung {dir}.", "side": "Diese Seite des Hauses muss am saubersten sein: kein trockenes Gras, keine Holzstapel, kein Laub in den Dachrinnen.",
 "ext": "Tag extremer Hitze – sehr hohe Gefahr durch Funkenflug",
 "tips": ["Ein normaler Tag. Gute Gelegenheit, den Garten zu räumen und Bäume aufzuasten.", "Aufmerksam bleiben: trockenes Laub entfernen und keinen Gartenabfall liegen lassen.",
          "Heute kein Feuer im Freien. Die gefährdete Seite räumen und einen Gartenschlauch bereithalten.", "Extreme Gefahr. Kein Feuer im Freien, Schlauch bereit, und bei einem Brand den Anweisungen der Feuerwehr folgen (112)."],
 "note": "Schätzung nach der Wettervorhersage für die Gegend, keine Sicherheitsgarantie. Norden ist im Bild oben. Beachten Sie auch die amtliche Waldbrandgefahrenstufe Ihres Landkreises.",
 "share": "Teilen", "close": "Schließen", "photo": "Auf Ihrem Foto", "ph": "Laden Sie ein Luftbild hoch, um das auf Ihrem eigenen Haus zu sehen",
 "shareTxt": "Mein Haus heute: Brandgefahr {lv}. Funkenflug käme aus Richtung {dir}. Prüfen Sie Ihres:"}
