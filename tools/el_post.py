import json, re, sys
sys.path.insert(0, '/home/claude/gh/yaara/tools')
import tr_el as L
N = L.NAME
s = open('/home/claude/gh/yaara/tools/out_el.html', encoding='utf8').read()
PW = json.load(open('/home/claude/pw/strings.json', encoding='utf8'))['el']
FW = 'Νερό πυρόσβεσης'
R = [
 ("Thank God for all His kindness", "Με ευχαριστίες στον Δημιουργό για όλη την καλοσύνη Του"),
 ("Get ready – before the fire arrives", "Ετοιμαστείτε – πριν έρθει η φωτιά"),
 ("Modern Forest – wildfire protection for communities bordering forests", "Modern Forest – πυροπροστασία οικισμών που συνορεύουν με δάση"),
 ("Modern Forest · for forest-edge communities", "Modern Forest · για οικισμούς στο όριο του δάσους"),
 ("Modern Forest's advisor", "σύμβουλος της Modern Forest"),
 ("Built on years of field experience protecting forest-adjacent communities, we created one tool that covers everything: from an aerial photo to a full wildfire protection plan – based on professional defensible-space principles, with priorities, costs and alternative solutions.",
  "Με βάση χρόνια εμπειρίας πεδίου στην προστασία οικισμών δίπλα σε δάση, φτιάξαμε ένα εργαλείο που καλύπτει τα πάντα: από μια αεροφωτογραφία ως ένα πλήρες σχέδιο πυροπροστασίας – με βάση τις επαγγελματικές αρχές της αμυνόμενης ζώνης, με προτεραιότητες, κόστη και εναλλακτικές λύσεις."),
 ("Additional wildfire protection measures", "Πρόσθετα μέτρα πυροπροστασίας"),
 ("To the water utility: network survey, hydrant testing, higher pressure.", "Προς την υπηρεσία ύδρευσης: έλεγχος δικτύου, δοκιμή κρουνών, αύξηση πίεσης."),
 ("Guiding principles", "Κατευθυντήριες αρχές"),
 ("NFPA · current edition", "NFPA · τρέχουσα έκδοση"),
 ("Protection zones – Modern Forest standard", "Ζώνες προστασίας – πρότυπο Modern Forest"),
 ("A clear 6 m dirt perimeter road inside the inner zone, with access paths from the community to it.", "Καθαρός χωμάτινος περιμετρικός δρόμος 6 m μέσα στην εσωτερική ζώνη, με διόδους πρόσβασης από τον οικισμό."),
 ("A building next to forest: 3 m clear against the house walls plus another 7 m under inner-zone rules.", "Κτίριο δίπλα σε δάσος: 3 m εντελώς καθαρά δίπλα στους τοίχους και άλλα 7 m με τους κανόνες της εσωτερικής ζώνης."),
 ("Firefighting water", FW),
 ("Hydrants no more than 80 m apart along the protection perimeter, 6-inch main.", "Κρουνοί ανά 80 m το πολύ κατά μήκος της περιμέτρου προστασίας, κεντρικός αγωγός 6 ιντσών."),
 ("How the plan is built", "Πώς χτίζεται το σχέδιο"),
 ("The principles apply only to home-line segments with forest, woodland or dense natural vegetation within 70 m.", "Οι αρχές εφαρμόζονται μόνο σε τμήματα της γραμμής σπιτιών με δάσος, δασική έκταση ή πυκνή φυσική βλάστηση σε απόσταση έως 70 m."),
 ("Timing: mow and clear grass only after the last rain, when it is curing – not in the wet season, because it will regrow. Every action is scheduled to finish before the fire season.",
  "Χρόνος: κοπή και καθαρισμός χόρτων μόνο μετά την τελευταία βροχή, όταν ξεραίνονται – όχι στην υγρή περίοδο, γιατί θα ξαναφυτρώσουν. Κάθε ενέργεια προγραμματίζεται να τελειώσει πριν την αντιπυρική περίοδο (1 Μαΐου – 31 Οκτωβρίου)."),
 ("Where a rule is hard to carry out (budget, terrain, ownership, trees to keep), an alternative that meets its purpose is proposed. An alternative is not an exemption: where required, it needs the competent authority’s approval.",
  "Όπου ένας κανόνας είναι δύσκολο να εφαρμοστεί (προϋπολογισμός, έδαφος, ιδιοκτησία, δέντρα που θέλετε να μείνουν), προτείνεται εναλλακτική που εξυπηρετεί τον σκοπό του. Η εναλλακτική δεν είναι εξαίρεση: όπου απαιτείται, χρειάζεται έγκριση της αρμόδιας αρχής."),
 ("Results are a preliminary assessment and do not replace a site visit, the applicable law or the decision of a competent authority.", "Τα αποτελέσματα είναι προκαταρκτική εκτίμηση και δεν αντικαθιστούν αυτοψία, την ισχύουσα νομοθεσία ή απόφαση αρμόδιας αρχής."),
 ("Get the full plan – you decide what it's worth to you.", PW['up']),
 ("I do this work as a service, because every community that gets ready in time is one less home lost to fire. So I leave it to you to decide what the plan is worth to you. Whatever you give helps me reach the next community.", PW['intro']),
 ("Full Readiness Plan", "Πλήρες σχέδιο ετοιμότητας"),
 ("Water supply and hydrant plan", "Σχέδιο νερού και κρουνών"),
 ("A summary report to share with your HOA, insurer or fire department (preliminary – not an approved plan)", "Συνοπτική έκθεση για την κοινότητα, τον ασφαλιστή ή την Πυροσβεστική (προκαταρκτική – όχι εγκεκριμένο σχέδιο)"),
 ("Draft formal letters to the relevant authorities, ready for your review and signature", "Σχέδια επίσημων επιστολών προς τις αρμόδιες αρχές, έτοιμα για έλεγχο και υπογραφή"),
 ("Get my full plan", "Θέλω το πλήρες σχέδιο"),
 ("Not happy? Full refund – no questions asked.", "Δεν σας ικανοποίησε; Πλήρης επιστροφή χρημάτων – χωρίς ερωτήσεις."),
 ("Questions? Email us", "Ερωτήσεις; Στείλτε μας email"),
 ("Enter the community name before the analysis:", "Εισαγάγετε το όνομα του οικισμού πριν την ανάλυση:"),
 ("The analysis took too long and was stopped. Try again – with fewer photos or a better connection.", "Η ανάλυση άργησε πολύ και διακόπηκε. Δοκιμάστε ξανά – με λιγότερες φωτογραφίες ή καλύτερη σύνδεση."),
 ("Access to the analysis was not approved on this page – approve it when asked", "Η πρόσβαση στην ανάλυση δεν εγκρίθηκε σε αυτή τη σελίδα – εγκρίνετέ τη όταν σας ζητηθεί"),
 (" – try again", " – δοκιμάστε ξανά"),
 ("📜 The analysis was carried out according to the Modern Forest field standard (NFPA 1140, Firewise USA) – see the \"Principles\" tab.", "📜 Η ανάλυση έγινε σύμφωνα με το πρότυπο πεδίου της Modern Forest (NFPA 1140, Firewise USA) – δείτε την καρτέλα «Αρχές»."),
 ("Modern Forest's founder and owner served as Israel's National Forestry Officer and as Forestry and Water-Infrastructure Officer of the Central District at Israel Fire and Rescue Services. That experience taught us that not every guideline can be carried out as written, in every community: sometimes because of budget, sometimes because of terrain, land ownership or trees worth keeping.", L.T[417]),
 (" when there is no budget for a water network along the whole perimeter road at once, build it in stages, starting with the section most exposed to the forest.", " όταν δεν υπάρχει προϋπολογισμός για δίκτυο νερού σε όλο τον περιμετρικό δρόμο μονομιάς, κατασκευάστε το σε φάσεις, ξεκινώντας από το τμήμα που είναι πιο εκτεθειμένο στο δάσος."),
 ("Preliminary assessment based on published principles", "Προκαταρκτική εκτίμηση με βάση δημοσιευμένες αρχές"),
 ("Priorities set by budget", "Προτεραιότητες ανάλογα με τον προϋπολογισμό"),
 ("Talk to us · Modern Forest", "Επικοινωνήστε μαζί μας · Modern Forest"),
 ("The founder served as Israel\\'s National Forestry Officer and as Central District Forestry and Water-Infrastructure Officer at Israel Fire and Rescue Services. Where a guideline is hard to carry out, we design alternatives that meet its purpose and support them with the authorities. modernforest.global@gmail.com", L.T[671]),
 ("Preliminary assessment and budget priorities. For a site survey, design and support with the authorities – Modern Forest.", "Προκαταρκτική εκτίμηση και προτεραιότητες προϋπολογισμού. Για αυτοψία, σχεδιασμό και υποστήριξη απέναντι στις αρχές – Modern Forest."),
 ("Risk score: ${a.risk}/10 · estimated total cost: ", "Βαθμολογία κινδύνου: ${a.risk}/10 · εκτιμώμενο συνολικό κόστος: "),
 ('<div class="when">When: <b>', '<div class="when">Πότε: <b>'),
 ("Raising the canopy up to about 2/3 of tree height", "Ανύψωση κόμης έως περίπου τα 2/3 του ύψους του δέντρου"),
 (" · my email: ", " · email: "),
 ("Military / defense", "Στρατιωτική έκταση"), ("Utility / infrastructure", "Δίκτυα / υποδομές"),
 ("Pine (Ponderosa / Aleppo / other)", "Πεύκο (χαλέπιος / τραχεία / άλλο)"), ("Cypress / juniper", "Κυπαρίσσι / άρκευθος"),
 ("Chaparral / shrubland", "Μακί / φρύγανα"),
 ("Tap the <b>start</b> of the scale bar in the photo (or one end of something whose length you know).", "Πατήστε την <b>αρχή</b> της κλίμακας στη φωτογραφία (ή το ένα άκρο από κάτι με γνωστό μήκος)."),
 ("Fire protection expert for forest-adjacent properties and woodlands", "Ειδικός πυροπροστασίας για ακίνητα δίπλα σε δάση και για δασικές εκτάσεις"),
 ("20 years of experience in wildfire protection of forests and open land", "20 χρόνια εμπειρίας στην προστασία δασών και ανοιχτών εκτάσεων από πυρκαγιές"),
 ("Former National Forestry Officer of Israel", "Πρώην Εθνικός Αξιωματικός Δασών του Ισραήλ"),
 ("Former Forest & Water Infrastructure Officer, Central District", "Πρώην Αξιωματικός Δασών και Υποδομών Νερού, Κεντρική Περιφέρεια"),
 ("Forestry and fire-protection expert, founder of Modern Forest", "Ειδικός δασών και πυροπροστασίας, ιδρυτής της Modern Forest"),
 (f"He built {N} to give every community an organized preliminary assessment – a map, priorities, cost ranges and draft letters – as a basis for a professional site survey.",
  f"Δημιούργησε τη {N} ώστε κάθε οικισμός να έχει μια οργανωμένη προκαταρκτική εκτίμηση – χάρτη, προτεραιότητες, εύρος κόστους και σχέδια επιστολών – ως βάση για επαγγελματική αυτοψία."),
 ("© 2026 Modern Forest – All rights reserved. The software, code, design, texts and content are protected by copyright law and international treaties. Copying, reproducing, decompiling, reverse engineering or any commercial use of the software, in whole or in part, without written permission is strictly prohibited. Any infringement will be pursued by legal action, including claims for damages and injunctive relief.",
  "© 2026 Modern Forest – Με την επιφύλαξη παντός δικαιώματος. Το λογισμικό, ο κώδικας, ο σχεδιασμός, τα κείμενα και το περιεχόμενο προστατεύονται από τη νομοθεσία για την πνευματική ιδιοκτησία και διεθνείς συμβάσεις. Απαγορεύεται αυστηρά η αντιγραφή, αναπαραγωγή, αποσυμπίληση, αντίστροφη μηχανική ή κάθε εμπορική χρήση του λογισμικού, εν όλω ή εν μέρει, χωρίς γραπτή άδεια. Κάθε παραβίαση θα διωχθεί νομικά, συμπεριλαμβανομένων αξιώσεων αποζημίωσης και ασφαλιστικών μέτρων."),
 ("Let\\'s start", "Ας ξεκινήσουμε"),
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
 (f">{N}'s analysis and every plan she produces follow the principles on this page.<", f">Η ανάλυση της {N}ς και κάθε σχέδιο που φτιάχνει ακολουθούν τις αρχές αυτής της σελίδας.<"),
 ("<h2>Basis</h2>", "<h2>Βάση</h2>"),
 (f"There is no single international law for homes at the forest edge. {N} applies the Modern Forest field standard, aligned with international defensible-space practice:", f"Δεν υπάρχει ενιαίος διεθνής νόμος για σπίτια στο όριο του δάσους. Η {N} εφαρμόζει το πρότυπο πεδίου της Modern Forest, εναρμονισμένο με τη διεθνή πρακτική της αμυνόμενης ζώνης:"),
 (f"{T[40]} (NFPA, current edition).", f"{T[40]} (NFPA, τρέχουσα έκδοση)."),
 (f"{T[42]}: immediate 0–1.5 m (non-combustible), intermediate 1.5–9 m, extended 9–30 m.", f"{T[42]}: άμεση 0–1,5 m (άκαυστη), ενδιάμεση 1,5–9 m, εκτεταμένη 9–30 m."),
 ("Modern Forest planning criteria are independent professional recommendations. Binding local law always prevails; legally applicable local requirements must be identified and verified separately.", "Τα κριτήρια σχεδιασμού της Modern Forest είναι ανεξάρτητες επαγγελματικές συστάσεις. Η δεσμευτική νομοθεσία υπερισχύει πάντα· οι νόμιμες τοπικές απαιτήσεις πρέπει να εντοπίζονται και να επαληθεύονται χωριστά (στην Ελλάδα: υποχρέωση καθαρισμού οικοπέδων, Κανονισμός Πυροπροστασίας Ακινήτων εντός ή πλησίον δασικών εκτάσεων, δασική νομοθεσία)."),
 (f"{T[62]} from the home line: up to 5 trees per 1,000 m² (about 50 per hectare), 10 m between crowns, raise the canopy up to about 2/3 of tree height, no pines within 10 m of a building face, shrubs on no more than half the area and up to 1.2 m tall with clear 6 m gaps, remove slash.", f"{T[62]} από τη γραμμή σπιτιών: έως 5 δέντρα ανά 1.000 m² (περίπου 50 ανά εκτάριο), 10 m μεταξύ κομών, ανύψωση κόμης έως περίπου τα 2/3 του ύψους, όχι πεύκα σε απόσταση 10 m από όψη κτιρίου, θάμνοι σε όχι περισσότερο από το μισό της έκτασης και ύψους έως 1,2 m με καθαρά κενά 6 m, απομάκρυνση κλαδεμάτων."),
 (f"{T[64]}: at least 5 m between crowns, canopy raised up to about 2/3 of tree height, stem thinning in woodland, no continuous canopy.", f"{T[64]}: τουλάχιστον 5 m μεταξύ κομών, ανύψωση κόμης έως περίπου τα 2/3 του ύψους, αραίωση κορμών στη δασική έκταση, όχι συνεχής κόμη."),
 ("Access roads: 3 m clear on each side plus another 7 m with 10 m between trees and 6 m between shrubs; thin trees that could fall onto the road.", "Δρόμοι πρόσβασης: 3 m καθαρά σε κάθε πλευρά και άλλα 7 m με 10 m μεταξύ δέντρων και 6 m μεταξύ θάμνων· αραίωση δέντρων που μπορεί να πέσουν στον δρόμο."),
 (f"{FW} is very urgent and most important: without functional continuity of the water supply there is no firefighting capability.", f"Το {FW.lower()} είναι πολύ επείγον και εξαιρετικά σημαντικό: χωρίς λειτουργική συνέχεια της παροχής νερού δεν υπάρχει δυνατότητα πυρόσβεσης."),
 (f"Priorities: fuel breaks first, by risk level – phase 1 in the highest-risk area (most biomass, closest to the homes), even on a zero budget: the home line, grass and slash removal; phase 2 – the medium-risk area; phase 3 – the low-risk area. {FW} is very urgent and comes right after the fuel breaks; a water network is expensive, so it is the last milestone.", f"Προτεραιότητες: πρώτα οι αντιπυρικές ζώνες, ανά επίπεδο κινδύνου – φάση 1 στην περιοχή υψηλότερου κινδύνου (η περισσότερη βιομάζα, πιο κοντά στα σπίτια), ακόμα και με μηδενικό προϋπολογισμό: γραμμή σπιτιών, απομάκρυνση χόρτων και κλαδεμάτων· φάση 2 – η περιοχή μέσου κινδύνου· φάση 3 – η περιοχή χαμηλού κινδύνου. Το {FW.lower()} είναι πολύ επείγον και έρχεται αμέσως μετά τις αντιπυρικές ζώνες· το δίκτυο νερού είναι ακριβό, γι’ αυτό είναι το τελευταίο ορόσημο."),
 ("<span>Principles</span>", "<span>Αρχές</span>"),
 ("Τώρα πατήστε το <b>end</b> of the scale bar.", "Τώρα πατήστε το <b>τέλος</b> της κλίμακας."),
 (f"To get the measurements right, {N} needs to know how many meters the photo covers.", f"Για να βγουν σωστές οι μετρήσεις, η {N} πρέπει να ξέρει πόσα μέτρα καλύπτει η φωτογραφία."),
 (">Biomass: <b>", ">Βιομάζα: <b>"),
 ("Flow ${flow} m³/h – firefighting needs at least 60 m³/h", "Παροχή ${flow} m³/h – η πυρόσβεση χρειάζεται τουλάχιστον 60 m³/h"),
]
run(R2)
R3 = [
 ("/Water|hydrant/i.test(t)?'Water lines and fire hydrants designed by Modern Forest':/Thin|Prun|Pine/i.test(t)?", "/Water|hydrant|νερ|κρουν|υδροληψ/i.test(t)?'Αγωγοί και κρουνοί σε σχεδιασμό της Modern Forest':/Thin|Prun|Pine|αραίω|κλάδ|πεύκ/i.test(t)?"),
 ("/road|buffer/i.test(t)?'", "/road|buffer|δρόμ|ζών/i.test(t)?'"),
 ("/Home line|Grass|clear/i.test(t)?", "/Home line|Grass|clear|γραμμή σπιτιών|χόρτ|καθαρ/i.test(t)?"),
 (f"Hi, I want to buy the full {N} wildfire plan ($", f"Γεια σας, θέλω να αγοράσω το πλήρες σχέδιο πυροπροστασίας της {N}ς ($"),
 (f"Hi, I want to buy the {N} Essentials plan ($", f"Γεια σας, θέλω να αγοράσω το Βασικό πακέτο της {N}ς ($"),
 ("if(!d.town)miss.push('town')", "if(!d.town)miss.push('οικισμός')"),
 (f"'Hi, I prepared a letter with {N} ('+t.to+') and would like support:'", f"'Γεια σας, ετοίμασα επιστολή με τη {N} ('+t.to+') και θα ήθελα υποστήριξη:'"),
]
run(R3)
m = re.search(r'const PWT=(\{.*?\}),PWA=', s)
o = json.loads(m.group(1)); o.update({k: PW[k] for k in ['intro', 'other', 'empty', 'up', 'lo', 'hi', 'big']})
s = s[:m.start(1)] + json.dumps(o, ensure_ascii=False) + s[m.end(1):]
open('/home/claude/gh/yaara/tools/out_el.html', 'w', encoding='utf8').write(s)
print('missing', miss)
