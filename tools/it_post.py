import json, re, sys
sys.path.insert(0, '/home/claude/gh/yaara/tools')
import tr_it as L
N = L.NAME
s = open('/home/claude/gh/yaara/tools/out_it.html', encoding='utf8').read()
PW = json.load(open('/home/claude/pw/strings.json', encoding='utf8'))['it']
FW = 'Acqua antincendio'
R = [
 ("Thank God for all His kindness", "Con gratitudine al Creatore per tutta la Sua bontà"),
 ("Get ready – before the fire arrives", "Preparatevi – prima che arrivi il fuoco"),
 ("Modern Forest – wildfire protection for communities bordering forests", "Modern Forest – protezione dagli incendi per i centri abitati a ridosso dei boschi"),
 ("Modern Forest · for forest-edge communities", "Modern Forest · per i centri abitati al margine del bosco"),
 ("Modern Forest's advisor", "la consulente di Modern Forest"),
 ("Built on years of field experience protecting forest-adjacent communities, we created one tool that covers everything: from an aerial photo to a full wildfire protection plan – based on professional defensible-space principles, with priorities, costs and alternative solutions.",
  "Forti di anni di esperienza sul campo nella protezione dei centri abitati vicino ai boschi, abbiamo creato un unico strumento che copre tutto: da una foto aerea a un piano antincendio completo – basato sui principi professionali dello spazio difensivo, con priorità, costi e soluzioni alternative."),
 ("Additional wildfire protection measures", "Misure antincendio aggiuntive"),
 ("To the water utility: network survey, hydrant testing, higher pressure.", "Al gestore idrico: verifica della rete, prova degli idranti, aumento di pressione."),
 ("Guiding principles", "Principi guida"),
 ("NFPA · current edition", "NFPA · edizione vigente"),
 ("Protection zones – Modern Forest standard", "Fasce di protezione – standard Modern Forest"),
 ("A clear 6 m dirt perimeter road inside the inner zone, with access paths from the community to it.", "Una strada perimetrale sterrata e sgombra di 6 m dentro la fascia interna, con accessi dal centro abitato."),
 ("A building next to forest: 3 m clear against the house walls plus another 7 m under inner-zone rules.", "Edificio vicino al bosco: 3 m completamente sgombri lungo i muri e altri 7 m con le regole della fascia interna."),
 ("Firefighting water", FW),
 ("Hydrants no more than 80 m apart along the protection perimeter, 6-inch main.", "Idranti al massimo ogni 80 m lungo il perimetro di protezione, condotta principale da 6 pollici."),
 ("How the plan is built", "Come si costruisce il piano"),
 ("The principles apply only to home-line segments with forest, woodland or dense natural vegetation within 70 m.", "I principi si applicano solo ai tratti della linea delle case con bosco, area boscata o vegetazione naturale fitta entro 70 m."),
 ("Timing: mow and clear grass only after the last rain, when it is curing – not in the wet season, because it will regrow. Every action is scheduled to finish before the fire season.",
  "Tempi: sfalcio e pulizia dell’erba solo dopo l’ultima pioggia, quando secca – non nella stagione umida, perché ricresce. Ogni intervento è programmato per finire prima del periodo di grave pericolosità dichiarato dalla Regione (di solito da giugno/luglio a metà settembre)."),
 ("Where a rule is hard to carry out (budget, terrain, ownership, trees to keep), an alternative that meets its purpose is proposed. An alternative is not an exemption: where required, it needs the competent authority’s approval.",
  "Dove una regola è difficile da applicare (budget, terreno, proprietà, alberi da conservare), si propone un’alternativa che ne rispetti lo scopo. Un’alternativa non è una deroga: dove richiesto, serve l’approvazione dell’autorità competente."),
 ("Results are a preliminary assessment and do not replace a site visit, the applicable law or the decision of a competent authority.", "I risultati sono una valutazione preliminare e non sostituiscono un sopralluogo, le norme vigenti o la decisione di un’autorità competente."),
 ("Get the full plan – you decide what it's worth to you.", PW['up']),
 ("I do this work as a service, because every community that gets ready in time is one less home lost to fire. So I leave it to you to decide what the plan is worth to you. Whatever you give helps me reach the next community.", PW['intro']),
 ("Full Readiness Plan", "Piano di preparazione completo"),
 ("Water supply and hydrant plan", "Piano acqua e idranti"),
 ("A summary report to share with your HOA, insurer or fire department (preliminary – not an approved plan)", "Una relazione di sintesi per il consorzio, l’assicurazione o i Vigili del Fuoco (preliminare – non un piano approvato)"),
 ("Draft formal letters to the relevant authorities, ready for your review and signature", "Bozze di lettere ufficiali agli enti competenti, pronte da rivedere e firmare"),
 ("Get my full plan", "Voglio il piano completo"),
 ("Not happy? Full refund – no questions asked.", "Non siete soddisfatti? Rimborso completo – senza domande."),
 ("Questions? Email us", "Domande? Scriveteci"),
 ("Enter the community name before the analysis:", "Inserite il nome del centro abitato prima dell’analisi:"),
 ("The analysis took too long and was stopped. Try again – with fewer photos or a better connection.", "L’analisi ha impiegato troppo ed è stata interrotta. Riprovate – con meno foto o una connessione migliore."),
 ("Access to the analysis was not approved on this page – approve it when asked", "L’accesso all’analisi non è stato autorizzato in questa pagina – autorizzatelo quando richiesto"),
 (" – try again", " – riprovate"),
 ("📜 The analysis was carried out according to the Modern Forest field standard (NFPA 1140, Firewise USA) – see the \"Principles\" tab.", "📜 L’analisi è stata svolta secondo lo standard di campo di Modern Forest (NFPA 1140, Firewise USA) – vedete la scheda «Principi»."),
 ("Modern Forest's founder and owner served as Israel's National Forestry Officer and as Forestry and Water-Infrastructure Officer of the Central District at Israel Fire and Rescue Services. That experience taught us that not every guideline can be carried out as written, in every community: sometimes because of budget, sometimes because of terrain, land ownership or trees worth keeping.", L.T[417]),
 (" when there is no budget for a water network along the whole perimeter road at once, build it in stages, starting with the section most exposed to the forest.", " quando non c’è budget per una rete idrica lungo tutta la strada perimetrale in una volta, realizzatela per fasi, partendo dal tratto più esposto al bosco."),
 ("Preliminary assessment based on published principles", "Valutazione preliminare basata su principi pubblicati"),
 ("Priorities set by budget", "Priorità in base al budget"),
 ("Talk to us · Modern Forest", "Parlate con noi · Modern Forest"),
 ("The founder served as Israel\\'s National Forestry Officer and as Central District Forestry and Water-Infrastructure Officer at Israel Fire and Rescue Services. Where a guideline is hard to carry out, we design alternatives that meet its purpose and support them with the authorities. modernforest.global@gmail.com", L.T[671]),
 ("Preliminary assessment and budget priorities. For a site survey, design and support with the authorities – Modern Forest.", "Valutazione preliminare e priorità di budget. Per sopralluogo, progettazione e supporto con gli enti – Modern Forest."),
 ("Risk score: ${a.risk}/10 · estimated total cost: ", "Punteggio di rischio: ${a.risk}/10 · costo totale stimato: "),
 ('<div class="when">When: <b>', '<div class="when">Quando: <b>'),
 ("Raising the canopy up to about 2/3 of tree height", "Spalcatura fino a circa 2/3 dell’altezza dell’albero"),
 (" · my email: ", " · email: "),
 ("Military / defense", "Area militare"), ("Utility / infrastructure", "Reti / infrastrutture"),
 ("Pine (Ponderosa / Aleppo / other)", "Pino (d’Aleppo / marittimo / altro)"), ("Cypress / juniper", "Cipresso / ginepro"),
 ("Chaparral / shrubland", "Macchia mediterranea / arbusteto"),
 ("Tap the <b>start</b> of the scale bar in the photo (or one end of something whose length you know).", "Toccate l’<b>inizio</b> della barra di scala nella foto (o un’estremità di qualcosa di cui conoscete la lunghezza)."),
 ("Fire protection expert for forest-adjacent properties and woodlands", "Esperto di protezione antincendio per immobili a ridosso dei boschi e per aree boscate"),
 ("20 years of experience in wildfire protection of forests and open land", "20 anni di esperienza nella protezione di boschi e aree aperte dagli incendi"),
 ("Former National Forestry Officer of Israel", "Ex Ufficiale forestale nazionale di Israele"),
 ("Former Forest & Water Infrastructure Officer, Central District", "Ex Ufficiale per foreste e infrastrutture idriche, Distretto Centrale"),
 ("Forestry and fire-protection expert, founder of Modern Forest", "Esperto di foreste e antincendio, fondatore di Modern Forest"),
 (f"He built {N} to give every community an organized preliminary assessment – a map, priorities, cost ranges and draft letters – as a basis for a professional site survey.",
  f"Ha creato {N} perché ogni centro abitato abbia una valutazione preliminare ordinata – mappa, priorità, fasce di costo e bozze di lettere – come base per un sopralluogo professionale."),
 ("© 2026 Modern Forest – All rights reserved. The software, code, design, texts and content are protected by copyright law and international treaties. Copying, reproducing, decompiling, reverse engineering or any commercial use of the software, in whole or in part, without written permission is strictly prohibited. Any infringement will be pursued by legal action, including claims for damages and injunctive relief.",
  "© 2026 Modern Forest – Tutti i diritti riservati. Il software, il codice, il design, i testi e i contenuti sono protetti dalla legge sul diritto d’autore e dai trattati internazionali. È severamente vietata la copia, la riproduzione, la decompilazione, il reverse engineering o qualsiasi uso commerciale del software, in tutto o in parte, senza autorizzazione scritta. Ogni violazione sarà perseguita legalmente, incluse richieste di risarcimento danni e provvedimenti inibitori."),
 ("Let\\'s start", "Iniziamo"),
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
 (f">{N}'s analysis and every plan she produces follow the principles on this page.<", f">L’analisi di {N} e ogni piano che prepara seguono i principi di questa pagina.<"),
 ("<h2>Basis</h2>", "<h2>Fondamento</h2>"),
 (f"There is no single international law for homes at the forest edge. {N} applies the Modern Forest field standard, aligned with international defensible-space practice:", f"Non esiste un’unica legge internazionale per le case al margine del bosco. {N} applica lo standard di campo di Modern Forest, allineato alla prassi internazionale dello spazio difensivo:"),
 (f"{T[40]} (NFPA, current edition).", f"{T[40]} (NFPA, edizione vigente)."),
 (f"{T[42]}: immediate 0–1.5 m (non-combustible), intermediate 1.5–9 m, extended 9–30 m.", f"{T[42]}: immediata 0–1,5 m (non combustibile), intermedia 1,5–9 m, estesa 9–30 m."),
 ("Modern Forest planning criteria are independent professional recommendations. Binding local law always prevails; legally applicable local requirements must be identified and verified separately.", "I criteri di pianificazione di Modern Forest sono raccomandazioni professionali indipendenti. La legge vincolante prevale sempre; i requisiti locali applicabili vanno individuati e verificati a parte (in Italia: Legge 353/2000, Piano regionale AIB, ordinanze comunali di pulizia dei terreni)."),
 (f"{T[62]} from the home line: up to 5 trees per 1,000 m² (about 50 per hectare), 10 m between crowns, raise the canopy up to about 2/3 of tree height, no pines within 10 m of a building face, shrubs on no more than half the area and up to 1.2 m tall with clear 6 m gaps, remove slash.", f"{T[62]} dalla linea delle case: fino a 5 alberi ogni 1.000 m² (circa 50 per ettaro), 10 m tra le chiome, spalcatura fino a circa 2/3 dell’altezza, niente pini entro 10 m dalla facciata di un edificio, arbusti su non più di metà della superficie e alti fino a 1,2 m con spazi liberi di 6 m, rimozione delle ramaglie."),
 (f"{T[64]}: at least 5 m between crowns, canopy raised up to about 2/3 of tree height, stem thinning in woodland, no continuous canopy.", f"{T[64]}: almeno 5 m tra le chiome, spalcatura fino a circa 2/3 dell’altezza, diradamento dei fusti nel bosco, niente chiome continue."),
 ("Access roads: 3 m clear on each side plus another 7 m with 10 m between trees and 6 m between shrubs; thin trees that could fall onto the road.", "Strade di accesso: 3 m sgombri su ogni lato più altri 7 m con 10 m tra gli alberi e 6 m tra gli arbusti; diradare gli alberi che potrebbero cadere sulla strada."),
 (f"{FW} is very urgent and most important: without functional continuity of the water supply there is no firefighting capability.", f"L’{FW.lower()} è molto urgente e importantissima: senza continuità di funzionamento dell’approvvigionamento idrico non c’è capacità di spegnimento."),
 (f"Priorities: fuel breaks first, by risk level – phase 1 in the highest-risk area (most biomass, closest to the homes), even on a zero budget: the home line, grass and slash removal; phase 2 – the medium-risk area; phase 3 – the low-risk area. {FW} is very urgent and comes right after the fuel breaks; a water network is expensive, so it is the last milestone.", f"Priorità: prima le fasce tagliafuoco, per livello di rischio – fase 1 nell’area a rischio più alto (più biomassa, più vicina alle case), anche a budget zero: linea delle case, rimozione di erba e ramaglie; fase 2 – l’area a rischio medio; fase 3 – l’area a rischio basso. L’{FW.lower()} è molto urgente e viene subito dopo le fasce tagliafuoco; una rete idrica è costosa, quindi è l’ultima tappa."),
 ("<span>Principles</span>", "<span>Principi</span>"),
 ("Ora toccate la <b>end</b> of the scale bar.", "Ora toccate la <b>fine</b> della barra di scala."),
 (f"To get the measurements right, {N} needs to know how many meters the photo covers.", f"Per misurare bene, {N} deve sapere quanti metri copre la foto."),
 (">Biomass: <b>", ">Biomassa: <b>"),
 ("Flow ${flow} m³/h – firefighting needs at least 60 m³/h", "Portata ${flow} m³/h – lo spegnimento richiede almeno 60 m³/h"),
]
run(R2)
R3 = [
 ("/Water|hydrant/i.test(t)?'Water lines and fire hydrants designed by Modern Forest':/Thin|Prun|Pine/i.test(t)?", "/Water|hydrant|acqua|idrant|rifornim/i.test(t)?'Condotte e idranti progettati da Modern Forest':/Thin|Prun|Pine|dirad|potat|pin/i.test(t)?"),
 ("/road|buffer/i.test(t)?'", "/road|buffer|strad|fascia/i.test(t)?'"),
 ("/Home line|Grass|clear/i.test(t)?", "/Home line|Grass|clear|linea delle case|erba|pulizia/i.test(t)?"),
 (f"Hi, I want to buy the full {N} wildfire plan ($", f"Buongiorno, vorrei acquistare il piano antincendio completo di {N} ($"),
 (f"Hi, I want to buy the {N} Essentials plan ($", f"Buongiorno, vorrei acquistare il pacchetto Base di {N} ($"),
 ("if(!d.town)miss.push('town')", "if(!d.town)miss.push('centro abitato')"),
 (f"'Hi, I prepared a letter with {N} ('+t.to+') and would like support:'", f"'Buongiorno, ho preparato una lettera con {N} ('+t.to+') e vorrei supporto:'"),
]
run(R3)
m = re.search(r'const PWT=(\{.*?\}),PWA=', s)
o = json.loads(m.group(1)); o.update({k: PW[k] for k in ['intro', 'other', 'empty', 'up', 'lo', 'hi', 'big']})
s = s[:m.start(1)] + json.dumps(o, ensure_ascii=False) + s[m.end(1):]
open('/home/claude/gh/yaara/tools/out_it.html', 'w', encoding='utf8').write(s)
print('missing', miss)
