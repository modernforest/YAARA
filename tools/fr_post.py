import json, re, sys
sys.path.insert(0, '/home/claude/gh/yaara/tools')
import tr_fr as L
N = L.NAME
s = open('/home/claude/gh/yaara/tools/out_fr.html', encoding='utf8').read()
PW = json.load(open('/home/claude/pw/strings.json', encoding='utf8'))['fr']
FW = 'Eau de défense incendie'
R = [
 ("Thank God for all His kindness", "Avec gratitude envers le Créateur pour toute Sa bonté"),
 ("Get ready – before the fire arrives", "Préparez-vous – avant que le feu n’arrive"),
 ("Modern Forest – wildfire protection for communities bordering forests", "Modern Forest – protection contre les feux de forêt pour les communes en lisière"),
 ("Modern Forest · for forest-edge communities", "Modern Forest · pour les communes en lisière de forêt"),
 ("Modern Forest's advisor", "la conseillère de Modern Forest"),
 ("Built on years of field experience protecting forest-adjacent communities, we created one tool that covers everything: from an aerial photo to a full wildfire protection plan – based on professional defensible-space principles, with priorities, costs and alternative solutions.",
  "Forts d’années d’expérience de terrain dans la protection des communes en lisière, nous avons conçu un outil qui couvre tout : d’une photo aérienne à un plan complet de protection contre les feux de forêt – fondé sur les principes professionnels de l’espace défendable, avec priorités, coûts et solutions alternatives."),
 ("Additional wildfire protection measures", "Mesures complémentaires de protection incendie"),
 ("To the water utility: network survey, hydrant testing, higher pressure.", "Au service des eaux : contrôle du réseau, essais des poteaux, hausse de pression."),
 ("Guiding principles", "Principes directeurs"),
 ("NFPA · current edition", "NFPA · édition en vigueur"),
 ("Protection zones – Modern Forest standard", "Bandes de protection – standard Modern Forest"),
 ("A clear 6 m dirt perimeter road inside the inner zone, with access paths from the community to it.", "Une piste périmétrale dégagée de 6 m, en terre, dans la bande intérieure, avec des accès depuis la commune."),
 ("A building next to forest: 3 m clear against the house walls plus another 7 m under inner-zone rules.", "Bâtiment en lisière : 3 m entièrement dégagés le long des murs, puis 7 m de plus selon les règles de la bande intérieure."),
 ("Firefighting water", FW),
 ("Hydrants no more than 80 m apart along the protection perimeter, 6-inch main.", "Poteaux incendie tous les 80 m au plus le long du périmètre de protection, conduite principale de 6 pouces."),
 ("How the plan is built", "Comment le plan est construit"),
 ("The principles apply only to home-line segments with forest, woodland or dense natural vegetation within 70 m.", "Les principes ne s’appliquent qu’aux tronçons de la ligne des maisons avec forêt, bois ou végétation naturelle dense à moins de 70 m."),
 ("Timing: mow and clear grass only after the last rain, when it is curing – not in the wet season, because it will regrow. Every action is scheduled to finish before the fire season.",
  "Calendrier : faucher et débroussailler seulement après la dernière pluie, quand l’herbe sèche – pas en saison humide, car elle repousse. Chaque action est prévue pour être terminée avant la saison des feux (en France, avant l’été et selon l’arrêté préfectoral)."),
 ("Where a rule is hard to carry out (budget, terrain, ownership, trees to keep), an alternative that meets its purpose is proposed. An alternative is not an exemption: where required, it needs the competent authority’s approval.",
  "Quand une règle est difficile à appliquer (budget, terrain, propriété, arbres à conserver), une alternative qui en respecte l’objectif est proposée. Une alternative n’est pas une dérogation : si nécessaire, elle requiert l’accord de l’autorité compétente."),
 ("Results are a preliminary assessment and do not replace a site visit, the applicable law or the decision of a competent authority.", "Les résultats sont une évaluation préliminaire et ne remplacent ni une visite de terrain, ni la réglementation en vigueur, ni la décision d’une autorité compétente."),
 ("Get the full plan – you decide what it's worth to you.", PW['up']),
 ("I do this work as a service, because every community that gets ready in time is one less home lost to fire. So I leave it to you to decide what the plan is worth to you. Whatever you give helps me reach the next community.", PW['intro']),
 ("Full Readiness Plan", "Plan de préparation complet"),
 ("Water supply and hydrant plan", "Plan d’eau et poteaux incendie"),
 ("A summary report to share with your HOA, insurer or fire department (preliminary – not an approved plan)", "Un rapport de synthèse pour l’ASL, l’assureur ou les pompiers (préliminaire – pas un plan approuvé)"),
 ("Draft formal letters to the relevant authorities, ready for your review and signature", "Des projets de courriers officiels aux autorités compétentes, prêts à relire et à signer"),
 ("Get my full plan", "Je veux le plan complet"),
 ("Not happy? Full refund – no questions asked.", "Pas satisfait ? Remboursement intégral – sans question."),
 ("Questions? Email us", "Des questions ? Écrivez-nous"),
 ("Enter the community name before the analysis:", "Saisissez le nom de la commune avant l’analyse :"),
 ("The analysis took too long and was stopped. Try again – with fewer photos or a better connection.", "L’analyse a pris trop de temps et a été interrompue. Réessayez – avec moins de photos ou une meilleure connexion."),
 ("Access to the analysis was not approved on this page – approve it when asked", "L’accès à l’analyse n’a pas été autorisé sur cette page – autorisez-le quand on vous le demande"),
 (" – try again", " – réessayez"),
 ("📜 The analysis was carried out according to the Modern Forest field standard (NFPA 1140, Firewise USA) – see the \"Principles\" tab.", "📜 L’analyse a été réalisée selon le standard de terrain de Modern Forest (NFPA 1140, Firewise USA) – voir l’onglet « Principes »."),
 ("Modern Forest's founder and owner served as Israel's National Forestry Officer and as Forestry and Water-Infrastructure Officer of the Central District at Israel Fire and Rescue Services. That experience taught us that not every guideline can be carried out as written, in every community: sometimes because of budget, sometimes because of terrain, land ownership or trees worth keeping.", L.T[417]),
 (" when there is no budget for a water network along the whole perimeter road at once, build it in stages, starting with the section most exposed to the forest.", " quand il n’y a pas de budget pour un réseau d’eau sur toute la piste périmétrale d’un coup, réalisez-le par étapes, en commençant par le tronçon le plus exposé à la forêt."),
 ("Preliminary assessment based on published principles", "Évaluation préliminaire fondée sur des principes publiés"),
 ("Priorities set by budget", "Priorités selon le budget"),
 ("Talk to us · Modern Forest", "Parlez-nous · Modern Forest"),
 ("The founder served as Israel\\'s National Forestry Officer and as Central District Forestry and Water-Infrastructure Officer at Israel Fire and Rescue Services. Where a guideline is hard to carry out, we design alternatives that meet its purpose and support them with the authorities. modernforest.global@gmail.com", L.T[671]),
 ("Preliminary assessment and budget priorities. For a site survey, design and support with the authorities – Modern Forest.", "Évaluation préliminaire et priorités budgétaires. Pour une visite, une conception et un accompagnement auprès des autorités – Modern Forest."),
 ("Risk score: ${a.risk}/10 · estimated total cost: ", "Score de risque : ${a.risk}/10 · coût total estimé : "),
 ('<div class="when">When: <b>', '<div class="when">Quand : <b>'),
 ("Raising the canopy up to about 2/3 of tree height", "Élagage jusqu’à environ 2/3 de la hauteur de l’arbre"),
 (" · my email: ", " · email: "),
 ("Military / defense", "Terrain militaire"), ("Utility / infrastructure", "Réseaux / infrastructures"),
 ("Pine (Ponderosa / Aleppo / other)", "Pin (d’Alep / maritime / autre)"), ("Cypress / juniper", "Cyprès / genévrier"),
 ("Chaparral / shrubland", "Garrigue / maquis"),
 ("Tap the <b>start</b> of the scale bar in the photo (or one end of something whose length you know).", "Touchez le <b>début</b> de l’échelle sur la photo (ou une extrémité d’un objet dont vous connaissez la longueur)."),
 ("Fire protection expert for forest-adjacent properties and woodlands", "Expert en protection incendie des propriétés en lisière et des espaces boisés"),
 ("20 years of experience in wildfire protection of forests and open land", "20 ans d’expérience dans la protection des forêts et des espaces naturels contre les feux"),
 ("Former National Forestry Officer of Israel", "Ancien officier national des forêts d’Israël"),
 ("Former Forest & Water Infrastructure Officer, Central District", "Ancien officier des forêts et des infrastructures d’eau, district Centre"),
 ("Forestry and fire-protection expert, founder of Modern Forest", "Expert forêt et protection incendie, fondateur de Modern Forest"),
 (f"He built {N} to give every community an organized preliminary assessment – a map, priorities, cost ranges and draft letters – as a basis for a professional site survey.",
  f"Il a créé {N} pour que chaque commune dispose d’une évaluation préliminaire structurée – carte, priorités, fourchettes de coûts et projets de courriers – comme base d’une visite de terrain professionnelle."),
 ("© 2026 Modern Forest – All rights reserved. The software, code, design, texts and content are protected by copyright law and international treaties. Copying, reproducing, decompiling, reverse engineering or any commercial use of the software, in whole or in part, without written permission is strictly prohibited. Any infringement will be pursued by legal action, including claims for damages and injunctive relief.",
  "© 2026 Modern Forest – Tous droits réservés. Le logiciel, le code, le design, les textes et les contenus sont protégés par le droit d’auteur et les traités internationaux. Toute copie, reproduction, décompilation, rétro-ingénierie ou utilisation commerciale du logiciel, en tout ou en partie, sans autorisation écrite est strictement interdite. Toute infraction fera l’objet de poursuites, y compris des demandes de dommages-intérêts et des mesures d’interdiction."),
 ("Let\\'s start", "Commençons"),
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
 (f">{N}'s analysis and every plan she produces follow the principles on this page.<", f">L’analyse de {N} et chaque plan qu’elle établit suivent les principes de cette page.<"),
 ("<h2>Basis</h2>", "<h2>Fondements</h2>"),
 (f"There is no single international law for homes at the forest edge. {N} applies the Modern Forest field standard, aligned with international defensible-space practice:", f"Il n’existe pas de loi internationale unique pour les maisons en lisière de forêt. {N} applique le standard de terrain de Modern Forest, aligné sur la pratique internationale de l’espace défendable :"),
 (f"{T[40]} (NFPA, current edition).", f"{T[40]} (NFPA, édition en vigueur)."),
 (f"{T[42]}: immediate 0–1.5 m (non-combustible), intermediate 1.5–9 m, extended 9–30 m.", f"{T[42]} : immédiate 0–1,5 m (incombustible), intermédiaire 1,5–9 m, étendue 9–30 m."),
 ("Modern Forest planning criteria are independent professional recommendations. Binding local law always prevails; legally applicable local requirements must be identified and verified separately.", "Les critères de planification de Modern Forest sont des recommandations professionnelles indépendantes. La réglementation contraignante prévaut toujours ; les exigences locales applicables doivent être identifiées et vérifiées à part (en France : obligations légales de débroussaillement du Code forestier, arrêté préfectoral, PPRIF le cas échéant)."),
 (f"{T[62]} from the home line: up to 5 trees per 1,000 m² (about 50 per hectare), 10 m between crowns, raise the canopy up to about 2/3 of tree height, no pines within 10 m of a building face, shrubs on no more than half the area and up to 1.2 m tall with clear 6 m gaps, remove slash.", f"{T[62]} depuis la ligne des maisons : jusqu’à 5 arbres pour 1 000 m² (environ 50 par hectare), 10 m entre les houppiers, élagage jusqu’à environ 2/3 de la hauteur, pas de pin à moins de 10 m d’une façade, arbustes sur la moitié de la surface au plus et jusqu’à 1,2 m de haut avec des trouées de 6 m, évacuation des rémanents."),
 (f"{T[64]}: at least 5 m between crowns, canopy raised up to about 2/3 of tree height, stem thinning in woodland, no continuous canopy.", f"{T[64]} : au moins 5 m entre les houppiers, élagage jusqu’à environ 2/3 de la hauteur, éclaircie des tiges en forêt, pas de couvert continu."),
 ("Access roads: 3 m clear on each side plus another 7 m with 10 m between trees and 6 m between shrubs; thin trees that could fall onto the road.", "Voies d’accès : 3 m dégagés de chaque côté, puis 7 m avec 10 m entre les arbres et 6 m entre les arbustes ; éclaircir les arbres qui pourraient tomber sur la route."),
 (f"{FW} is very urgent and most important: without functional continuity of the water supply there is no firefighting capability.", f"L’{FW.lower()} est très urgente et essentielle : sans continuité de l’alimentation en eau, il n’y a pas de capacité de lutte."),
 (f"Priorities: fuel breaks first, by risk level – phase 1 in the highest-risk area (most biomass, closest to the homes), even on a zero budget: the home line, grass and slash removal; phase 2 – the medium-risk area; phase 3 – the low-risk area. {FW} is very urgent and comes right after the fuel breaks; a water network is expensive, so it is the last milestone.", f"Priorités : d’abord les coupures de combustible, par niveau de risque – phase 1 dans la zone la plus à risque (le plus de biomasse, le plus près des maisons), même avec un budget nul : ligne des maisons, évacuation de l’herbe et des rémanents ; phase 2 – la zone à risque moyen ; phase 3 – la zone à faible risque. L’{FW.lower()} est très urgente et vient juste après les coupures de combustible ; un réseau d’eau coûte cher, c’est donc le dernier jalon."),
 ("<span>Principles</span>", "<span>Principes</span>"),
 ("Touchez maintenant la <b>end</b> of the scale bar.", "Touchez maintenant la <b>fin</b> de l’échelle."),
 (f"To get the measurements right, {N} needs to know how many meters the photo covers.", f"Pour bien mesurer, {N} doit savoir combien de mètres couvre la photo."),
 (">Biomass: <b>", ">Biomasse : <b>"),
 ("Flow ${flow} m³/h – firefighting needs at least 60 m³/h", "Débit ${flow} m³/h – la lutte nécessite au moins 60 m³/h"),
]
run(R2)
R3 = [
 ("/Water|hydrant/i.test(t)?'Water lines and fire hydrants designed by Modern Forest':/Thin|Prun|Pine/i.test(t)?", "/Water|hydrant|eau|poteau|remplissage/i.test(t)?'Conduites et poteaux conçus par Modern Forest':/Thin|Prun|Pine|éclairc|élag|pin/i.test(t)?"),
 ("/road|buffer/i.test(t)?'", "/road|buffer|piste|bande|route/i.test(t)?'"),
 ("/Home line|Grass|clear/i.test(t)?", "/Home line|Grass|clear|ligne des maisons|herbe|débrouss/i.test(t)?"),
 (f"Hi, I want to buy the full {N} wildfire plan ($", f"Bonjour, je souhaite acheter le plan de protection incendie complet de {N} ($"),
 (f"Hi, I want to buy the {N} Essentials plan ($", f"Bonjour, je souhaite acheter l’offre Essentiel de {N} ($"),
 ("if(!d.town)miss.push('town')", "if(!d.town)miss.push('commune')"),
 (f"'Hi, I prepared a letter with {N} ('+t.to+') and would like support:'", f"'Bonjour, j’ai préparé un courrier avec {N} ('+t.to+') et je souhaiterais un accompagnement :'"),
]
run(R3)
m = re.search(r'const PWT=(\{.*?\}),PWA=', s)
o = json.loads(m.group(1)); o.update({k: PW[k] for k in ['intro', 'other', 'empty', 'up', 'lo', 'hi', 'big']})
s = s[:m.start(1)] + json.dumps(o, ensure_ascii=False) + s[m.end(1):]
open('/home/claude/gh/yaara/tools/out_fr.html', 'w', encoding='utf8').write(s)
print('missing', miss)
