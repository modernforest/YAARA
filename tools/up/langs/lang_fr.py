CC = 'FR'
UNIT = ' m'
WATER = 'eau|poteau|remplissage'
S = {
 "src_title": "Chargez une photo aérienne de la commune", "town": "Nom de la commune / du lieu-dit", "src_lbl": "D’où vient la photo ?",
 "opts": ["De la galerie (une photo sur le téléphone)", "Photo de drone", "Photo aérienne de la mairie", "Orthophoto officielle (Géoportail)", "Google Earth", "Autre"],
 "rights": "En chargeant l’image, vous confirmez avoir le droit de l’utiliser. Si elle vient de Google Earth, la carte et le rapport afficheront « ⁦Imagery © Google⁩ ».",
 "look": "Modern Forest cherche l’échelle sur la photo…",
 "found": "Modern Forest a trouvé l’échelle : {m} m. Vérifiez que les points jaunes sont exactement sur ses extrémités (faites-les glisser pour corriger), puis continuez.",
 "none": "Aucune échelle trouvée. Touchez deux points dont vous connaissez la distance – par exemple les extrémités de l’échelle ou deux coins d’une parcelle mesurée.",
 "rings": "Contrôle : le cercle rouge est à 26 m de son centre, le doré à 76 m. Une maison fait en général 10 à 15 m de large – cela vous paraît juste ? Sinon, corrigez les points ou la distance.",
 "score": "Indice de préparation", "snote": "Estimé d’après l’analyse et le dossier du site (pas un classement officiel) – 100 = entièrement préparé.",
 "prev": "Précédent : {s} le {d}", "danger": "Le côté le plus exposé",
 "dirs": ["nord", "nord-est", "est", "sud-est", "sud", "sud-ouest", "ouest", "nord-ouest"],
 "pdf": "Rapport PDF · Partager", "ics": "Me le rappeler avant la saison des feux", "ititle": "Vérification de la préparation aux feux – {town}",
 "idesc": "Vérifiez le plan de protection avant la saison des feux : herbe, éclaircie, piste périmétrale, poteaux incendie.",
 "play": "Vous avez un code d’accès Modern Forest ? Saisissez votre e-mail et le code.",
 "priv": "Confidentialité", "terms": "Conditions d’utilisation", "credit": "Source de l’image", "season": "05-01",
 "report": "Signaler un résultat erroné ou inapproprié",
 "ailabel": "Généré par Modern Forest – une estimation préliminaire, à vérifier sur le terrain.",
 "indep": "Un outil indépendant de Modern Forest. Il n’est ni affilié à un service d’incendie ou à une administration, ni approuvé par eux, et n’agit pas en leur nom.",
 "sup_t": "Nous pouvons vous accompagner jusqu’au bout",
 "sup": "Un expert de Modern Forest – et, sur demande, notre directeur général – peut accompagner tout le projet du début à la fin et veiller à ce que chaque étape soit bien réalisée. C’est un service distinct, facturé à part – pour le demander, écrivez-nous.",
 "sup_ab": "Accompagnement à distance par vidéo et visites sur place sur rendez-vous (déplacement et hébergement à la charge du client).",
 "sup_c": "Contact : modernforest.global@gmail.com", "sup_btn": "Parlez-nous",
 "req_hd": "Demande d’accompagnement de projet – décrivez ce dont vous avez besoin :", "req_sum": "Résumé de l’analyse",
 "alt_t": "Solutions alternatives pour les points difficiles",
 "alt_teaser": "Ici, la règle standard sera sans doute difficile à respecter – nous avons une solution alternative reconnue pour ce cas (sous réserve de l’accord de l’autorité compétente).",
 "alt_lock": "🔒 Débloqué dans le plan complet", "alt_keep": "Je veux garder des arbres dans la bande de protection",
 "k_narrowRoad": "Une piste périmétrale de 6 m n’est pas possible ici", "k_noWater": "Un réseau d’eau en périphérie n’est sans doute pas possible ici",
 "k_highDanger": "Forêt très dense – danger élevé", "k_keepTrees": "Vous voulez garder les arbres dans la bande de protection",
 "s_narrowRoad": "Piste étroite avec aires de croisement et de retournement : là où seuls 3–4 m sont possibles, élargir la piste de 3 m tous les ~300 m, en alternant les côtés. Un engin peut s’écarter pour en laisser passer un autre et faire demi-tour.",
 "s_noWater": "Une conduite d’eau en périphérie avec poteaux le long de la piste, une alimentation de secours pour les pompes et des essais de pression et de débit – pour que l’eau ne manque pas pendant un feu.",
 "s_highDanger": "Des lances-canons le long du réseau d’eau en périphérie, orientées vers la forêt. Lors d’un feu, on les ouvre pour mouiller la bande de protection et ralentir le feu avant qu’il n’atteigne les maisons.",
 "s_keepTrees": "Un système d’arrosage au-dessus de la maison et des arbres conservés : il mouille toute la zone avant l’arrivée du feu, ce qui permet de garder les arbres. Nécessite une ressource en eau fiable et une conception adaptée.",
 "u": "m", "err": "La lecture automatique de l’échelle n’est pas disponible pour le moment – touchez deux points dont vous connaissez la distance.",
 "pick": "Choisir…", "sim_btn": "🔥 Simulation du feu sur votre image", "film_btn": "▶ Film : une maison face au feu",
 "sc_busy": "Sylvia mesure l’échelle de la photo…", "sc_h": "Étape 2 · Échelle",
 "sc_msg": "J’ai mesuré : du point A au point B, il y a environ {m} m.", "sc_est": "(estimé d’après la taille des maisons et des routes sur la photo)",
 "sc_q": "C’est juste ? Touchez « Juste, continuer ». Pas juste ? Saisissez la bonne distance ci-dessous.",
 "sc_ok": "Juste, continuer", "sc_fix": "Bonne distance (m)", "sc_ab": ["A", "B"]}
H = {"rulerLbl": "forêt → maison la plus proche", "hook": "À quelle distance la forêt est-elle de <span class=\"em\">vos</span> maisons ?",
 "hookSub": "{name} transforme une photo aérienne en plan de protection contre les feux pour votre commune – en une minute environ.",
 "cta0": "Analyser ma commune", "cta0b": "Voir sur un village de démonstration", "cta0c": "▶ Vidéo de présentation",
 "trust0": "Fondé sur des principes publiés de protection contre les feux · Modern Forest", "anSmall": "ANALYSE", "analysing": "Lecture de {t}",
 "ticks": [["Ligne des maisons détectée", "1,9 km"], ["Lisière proche des maisons", "1,2 km"], ["Bande intérieure · 26 m", "tracée"], ["Bande extérieure · 50 m", "tracée"], ["Poteaux en périphérie", "4 sur 10"], ["Premières actions, budget nul", "3"]],
 "p1": "Pins denses à 8 m des maisons", "p2": "Une seule sortie", "p3": "Trou de 240 m sans poteau",
 "lgIn": "Intérieure 26 m", "lgOut": "Extérieure 50 m", "lgHyd": "Poteau", "cta2": "Voir par quoi commencer →",
 "resSmall": "PRÉPARATION", "of100": "sur 100", "scoreH": "Préparation aujourd’hui : faible", "scoreP": "Ce n’est pas un verdict – c’est un point de départ. L’essentiel de l’écart peut être comblé.",
 "delta": "61 après la phase 1", "today": "Aujourd’hui", "afterLbl": "Après la phase 1", "demoTag": "Village de démonstration · chiffres indicatifs · faites glisser pour comparer",
 "firstH": "3 choses à faire d’abord – même avec un budget nul",
 "todo": [["Enlever l’herbe sèche et les rémanents en lisière nord", "420 m · bénévoles · 1 week-end", "Sans frais"], ["Élaguer les arbres près de l’école", "38 arbres · équipe locale", "Faible coût"], ["Signaler et tester les 4 poteaux existants", "avec le service des eaux", "Courrier prêt"]],
 "cta3": "Maintenant, analyser ma commune", "cta3b": "Partager la fiche de préparation", "shareTop": "Fiche de préparation", "cardSub": "Préparation aux feux de forêt · {name}",
 "cToday": "AUJOURD’HUI", "cAfter": "APRÈS LA PHASE 1", "arrow": "→", "cardList": ["Herbe et rémanents – lisière nord", "Élagage près de l’école", "Tester les 4 poteaux"],
 "cardFt": "Évaluation préliminaire · pas un classement officiel",
 "wa": "Préparation aux feux de forêt de {t} : 38/100 aujourd’hui → 61 après 3 actions peu coûteuses (démo). {name} de Modern Forest montre où la forêt rencontre les maisons.",
 "ctaWa": "Envoyer sur WhatsApp", "back": "‹ Retour", "skip": "Passer", "demoTown": "Village de démonstration", "cta0d": "▶ Film : une maison face au feu",
 "replay3d": "▶ Revoir la simulation 3D"}
P = {"intro": "Je fais ce travail comme un service, car chaque commune qui se prépare à temps, c’est une maison de moins perdue dans le feu. Je vous laisse donc décider de ce que vaut ce plan pour vous. Ce que vous donnez m’aide à atteindre la commune suivante.",
 "other": "Combien cela vaut-il pour vous ? ($)", "empty": "Indiquez ce que vaut le plan pour vous.",
 "up": "Obtenez le plan complet – c’est vous qui décidez de sa valeur.", "btn": "Je veux le plan complet",
 "lo": ["Merci de vouloir participer. Pour que vous receviez aussi le plan complet, nous l’avons maintenu à 19 $ – notre prix le plus bas.",
        "Chaque montant compte. Pour continuer à atteindre d’autres communes, le minimum que je peux accepter est de 19 $ – je l’ai mis à jour pour vous.",
        "Tout montant est le bienvenu. Pour que le plan complet vous parvienne aussi, il a été ajusté à 19 $, notre prix le plus bas.",
        "Je veux que chaque commune ait son plan. Pour que ce soit possible, le minimum est de 19 $ – je l’ai réglé pour vous."],
 "hi": ["Merci beaucoup ! Grâce à vous, j’atteindrai la commune suivante.", "Bravo. Vous m’aidez à aider une commune de plus.",
        "Très bien. C’est exactement ce qui me fait avancer.", "Merci infiniment ! Vous faites désormais partie de ceux qui protègent les communes."],
 "big": ["Formidable ! Vous ne vous préparez pas seulement vous-même – vous aidez aussi la commune suivante à se préparer.",
         "C’est touchant. Merci au nom de tous ceux que ce plan aidera."]}
FILM_COMMON = {"tag": "Experts en protection incendie des propriétés en lisière et des espaces boisés", "again": "▶ Revoir", "load": "Chargement de la simulation…", "nogl": "Cet appareil ne prend pas en charge la simulation 3D."}
_c = lambda first, w4, w5: [["08:40 · Journée de canicule", first], ["", "Un feu éclate au loin. Rien d’inquiétant, semble-t-il"],
 ["Vent fort · Pente", "Le feu remonte la pente. En montée, il va plus vite"], ["En avant du front", "Les braises atteignent la maison bien avant le feu – parfois à plus de 1,5 km"],
 ["Points faibles", w4], ["", w5]]
V = {"rtl": 0, "c": _c("Un petit village dans la forêt. Un matin ordinaire.", "La première rangée de maisons est adossée à la forêt, sans coupure de combustible", "Le feu ou les braises : les maisons les plus proches de la forêt s’embrasent en premier")
 + [["Coupure de combustible · Zone 1", "Rien d’inflammable près des maisons"], ["Coupure de combustible · Zone 2", "Arbres éclaircis et branches basses élaguées autour de tout le village"],
    ["", "Au niveau de la coupure, le feu se propage plus lentement et peut être maîtrisé"], ["", "Les braises tombent sur un sol propre et s’éteignent"]],
 "mid": ["Même village. Même feu.", "Cette fois avec une coupure de combustible planifiée"], "z": ["Zone 1", "Zone 2"],
 "p2": "La distance au feu ne protège pas un village. Les braises atteignent une maison bien avant le feu – parfois à plus de 1,5 km. Au niveau de la coupure de combustible, le feu se propage plus lentement et peut être maîtrisé."}
HF = {"rtl": 0, "c": _c("Une maison près de la forêt. Un matin ordinaire.", "Des feuilles dans les gouttières, des résineux contre le mur, une terrasse en bois, un tas de bois", "Le feu ou les braises : l’un des deux brûle la maison")
 + [["Espace défendable · Zone 1", "Rien d’inflammable près des murs"], ["Espace défendable · Zone 2", "Arbres éclaircis, branches basses élaguées"],
    ["", "Au niveau de la coupure, le feu se propage plus lentement et peut être maîtrisé"], ["", "Les braises tombent sur un sol propre et s’éteignent"]],
 "mid": ["Même maison. Même feu.", "Cette fois avec un espace défendable planifié"], "z": ["Zone 1", "Zone 2"],
 "p2": "La distance au feu ne vous protège pas. Les braises atteignent la maison bien avant le feu – parfois à plus de 1,5 km. L’espace défendable n’est pas une garantie – mais il change la donne."}
CARD = {"btn": "Partager la fiche", "sub": "Plan de protection incendie · projet", "of": "préparation sur 100", "by": "Établi avec", "date": "Date", "ft": "FICHE DE VISITE"}
VALUE_MO = 5
VALUE = ("k:'Ce que vous avez maintenant entre les mains',h:n=>n+' écarts par rapport aux principes officiels. Chaque écart a un destinataire.',"
 "lead:'Mesuré par rapport aux règles officielles, avec l’organisme chargé de corriger chaque écart.',g:'écarts par rapport aux principes',b:'organismes responsables',"
 "d:'jours avant le 1er juin',s:'Les écarts, par urgence',u:'Très urgent',r:'Responsable :',tbd:'à confirmer',a:'Demande :',"
 "aw:'un essai écrit de pression et de débit, et un calendrier pour terminer avant le 1er juin',ag:'un engagement écrit sur un calendrier de travaux, avant le 1er juin',"
 "w:'Période conseillée :',m:n=>n+' écarts de plus dans le plan complet',btn:'Préparer les courriers aux autorités'")
VISIT = ("{k:'Voulez-vous que nous venions ?',h:'Visite, accompagnement et réalisation – partout dans le monde',"
 "sc:'Un conseil à tous les niveaux – pays, continents et régions, administrations, forêts et réserves naturelles, jusqu’à une commune, un village ou une seule maison.',"
 "p:'Ce plan repose sur une photo aérienne. Lors de la visite, notre fondateur – ancien officier forestier – parcourt la commune avec vous, marque sur le terrain ce qu’il faut faire et où, et vous guide sur place. Nous proposons aussi un accompagnement rapproché, sur place ou en ligne, et la réalisation complète des travaux par notre équipe. Nous intervenons partout dans le monde. Le prix se fixe directement avec nous, selon l’ampleur des travaux.',"
 "li:['Une visite le long de toute la ligne des maisons, avec marquage sur le terrain','L’encadrement de votre équipe – sur place ou en ligne','Réalisation : coupures de combustible, élagage, éclaircie et fauchage'],"
 "b:'Demander une visite, un accompagnement ou des travaux',s:'Demande : visite, accompagnement ou travaux',m:'Nom et prénom :\\nTéléphone :\\nCommune / adresse :\\nVotre besoin (visite / accompagnement / travaux) :\\n'}")
VIDEO_BTN = '▶ Voir la vidéo de présentation'
FILM_BTN = '▶ Film : une maison face au feu'
TIP = 'Astuce : une photo de terrain nette des arbres les plus proches des maisons suffit – l’analyse reste ainsi rapide.'
MAIL = {"n": "Dans votre e-mail, indiquez : où vous habitez, un numéro de téléphone pour vous rappeler et quel est le problème.", "b": "Nom et prénom :\nLieu de résidence (commune) :\nTéléphone pour vous rappeler :\nQuel est le problème / votre besoin :\n"}
UI = {"sum": "Résumé du plan", "rd": "Préparation", "of100": "sur 100", "kick": "Préparation aux feux de forêt", "v0": "Plan de protection incendie", "v1": "Agir maintenant", "v2": "Préparation nécessaire", "v3": "Bonne préparation – à maintenir", "cost": "Coût total estimé", "a3": "Les trois premières actions", "a": "Premières actions", "ord": "par priorité", "urg": "Très urgent", "sim": "Simulation du feu", "ft": "Évaluation préliminaire d’après une photo aérienne. À vérifier sur le terrain avant de la soumettre aux autorités."}
SIM = {"rtl": 0, "title": "Simulation du feu sur votre image", "a": "Aujourd’hui", "b": "Avec espace défendable",
 "ca": "Le feu se propage sur la végétation de votre image, depuis le côté à risque trouvé par l’analyse", "ca2": "Sans espace défendable, les flammes et les braises atteignent les maisons",
 "cb": "Même feu, avec une bande débroussaillée et éclaircie autour", "cb2": "Le feu faiblit en entrant dans la bande",
 "never": "D’après la végétation de l’image, le feu n’atteint pas les maisons dans cette simulation",
 "disc": "Illustration seulement, d’après les couleurs de la végétation de l’image. Ce n’est pas une prévision d’un feu réel.", "home": "Maisons", "again": "▶ Encore", "close": "Fermer",
 "nogl": "Cet appareil ne prend pas en charge la simulation 3D."}
TODAY = {"h": "Votre maison aujourd’hui", "sub": "Quel est le danger d’incendie chez vous aujourd’hui – et d’où viendraient les braises",
 "go": "Vérifier maintenant", "loc": "📍 Utiliser ma position", "town": "ou nom de la commune", "townGo": "Vérifier", "load": "Sylvia consulte la prévision du jour…",
 "err": "Impossible d’obtenir la prévision pour le moment. Réessayez dans un instant.", "nf": "Je n’ai pas trouvé ce lieu. Essayez un autre nom.",
 "lv": ["Faible", "Modéré", "Élevé", "Extrême"], "lvT": "Danger d’incendie aujourd’hui", "w": "Vent", "g": "Rafales", "rh": "Humidité", "t": "Chaleur", "kmh": "km/h",
 "from": "Aujourd’hui, les braises viendraient surtout de la direction : {dir}.", "side": "Ce côté de la maison doit être le plus propre : pas d’herbe sèche, de tas de bois ni de feuilles dans les gouttières.",
 "ext": "Journée de chaleur extrême – exposition très forte aux braises",
 "tips": ["Une journée normale. Bon moment pour nettoyer le jardin et élaguer.", "Restez vigilant : ramassez les feuilles sèches et ne laissez pas traîner les déchets verts.",
          "Pas de feu en plein air aujourd’hui. Nettoyez le côté exposé et gardez un tuyau d’arrosage prêt.", "Danger extrême. Aucun feu en plein air, tuyau prêt, et en cas d’incendie suivez les consignes des pompiers (18 ou 112)."],
 "note": "Estimation d’après la prévision météo du secteur, pas une garantie de sécurité. Le nord est en haut de l’image. Consultez aussi la carte officielle du risque feux de forêt.",
 "share": "Partager", "close": "Fermer", "photo": "Sur votre photo", "ph": "Chargez une photo aérienne pour le voir sur votre propre maison",
 "shareTxt": "Ma maison aujourd’hui : danger d’incendie {lv}. Les braises viendraient de la direction : {dir}. Vérifiez la vôtre :"}
