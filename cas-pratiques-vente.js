// Cas pratiques de vente : chaque fondement relie règle, application et solution.
const saleRules = {
 "accord": {
  "ref": "Art. 1583 C. civ.",
  "yes": "L’accord définitif sur la chose et le prix suffit en principe à former la vente.",
  "no": "Un paiement différé reporte la formation de la vente au premier versement."
 },
 "prix": {
  "ref": "Art. 1591 C. civ.",
  "yes": "Le prix peut être déterminable dès la conclusion si sa fixation ne requiert aucun nouvel accord.",
  "no": "Une clause renvoyant à une négociation future équivaut à un prix déterminable."
 },
 "echange": {
  "ref": "Art. 1582 et 1702 C. civ.",
  "yes": "La remise d’un bien contre un autre, sans prix en argent, caractérise un échange.",
  "no": "L’attribution d’une valeur comptable à chaque bien suffit à qualifier la convention de vente."
 },
 "preference": {
  "ref": "Art. 1123 C. civ.",
  "yes": "La substitution judiciaire exige que le tiers connaisse le pacte et l’intention du bénéficiaire de s’en prévaloir lors de la conclusion.",
  "no": "La connaissance du pacte au jour de la signature suffit à établir le droit à substitution."
 },
 "option": {
  "ref": "Art. 1124 C. civ.",
  "yes": "La révocation de la promesse pendant le délai laissé pour opter ne fait pas obstacle à la formation du contrat promis.",
  "no": "La révocation reçue avant la levée d’option transforme nécessairement l’action en exécution en action indemnitaire."
 },
 "enreg": {
  "ref": "Art. 1589-2 C. civ.",
  "yes": "La promesse unilatérale immobilière sous signature privée doit être enregistrée dans les dix jours de son acceptation par le bénéficiaire.",
  "no": "Le délai fiscal de dix jours court de la levée d’option et son dépassement laisse la promesse valable entre les signataires."
 },
 "arrhes": {
  "ref": "Art. 1590 C. civ.",
  "yes": "Lorsque le dédit est convenu avec arrhes, celui qui les a reçues les rend au double s’il se dédit.",
  "no": "Le dédit de celui qui a reçu les arrhes ne lui impose que leur restitution simple."
 },
 "pret": {
  "ref": "Art. 1304-3 C. civ.",
  "yes": "La condition suspensive est réputée accomplie si celui qui avait intérêt à sa réalisation l’a empêchée.",
  "no": "L’absence de réalisation matérielle de la condition exclut tout examen du comportement de son bénéficiaire."
 },
 "essai": {
  "ref": "Art. 1588 C. civ.",
  "yes": "La vente à l’essai est présumée conclue sous condition suspensive.",
  "no": "La prise de possession pour les besoins de l’essai rend nécessairement le prix exigible."
 },
 "valeur": {
  "ref": "Art. 1112-1 et 1137 C. civ.",
  "yes": "Une partie peut garder pour elle sa propre estimation de la valeur de la prestation.",
  "no": "Tout écart important entre le prix et l’estimation personnelle de l’acquéreur fait présumer un dol."
 },
 "dol": {
  "ref": "Art. 1130 et 1137 C. civ.",
  "yes": "Un mensonge intentionnel sur un fait déterminant peut vicier le consentement.",
  "no": "Un mensonge oral ne peut fonder un dol lorsque le contrat écrit est silencieux sur le fait litigieux."
 },
 "mandat": {
  "ref": "Art. 1596 C. civ.",
  "yes": "Le mandataire chargé de vendre ne peut acquérir le bien, même par personne interposée.",
  "no": "La signature de l’acte par un tiers exclut l’interdiction d’acquérir frappant le mandataire."
 },
 "perte": {
  "ref": "Art. 1601 C. civ.",
  "yes": "La perte totale antérieure à la vente entraîne sa nullité lorsque la chose vendue était déterminée.",
  "no": "La date à laquelle les parties apprennent le sinistre détermine à elle seule la répartition de la perte."
 },
 "autrui": {
  "ref": "Art. 1599 C. civ.",
  "yes": "La vente du bien d’autrui ouvre une action en nullité à l’acheteur.",
  "no": "Pour invoquer la nullité, l’acheteur doit attendre un jugement d’éviction au profit du propriétaire."
 },
 "lesion": {
  "ref": "Art. 1674 C. civ.",
  "yes": "Dans une vente immobilière relevant de ce régime, la lésion du vendeur doit dépasser sept douzièmes de la valeur.",
  "no": "Une lésion exactement égale à sept douzièmes ouvre l’action en rescision."
 },
 "pesee": {
  "ref": "Art. 1585 C. civ.",
  "yes": "Pour une vente au poids dans un stock, la marchandise reste aux risques du vendeur jusqu’à la pesée.",
  "no": "La fixation du prix au kilo transfère les risques avant toute pesée."
 },
 "reserve": {
  "ref": "Art. 2367 C. civ.",
  "yes": "Une clause de réserve de propriété suspend le transfert jusqu’au complet paiement de l’obligation garantie.",
  "no": "La propriété se transfère par fractions au rythme des acomptes versés."
 },
 "delivrance": {
  "ref": "Art. 1604 C. civ.",
  "yes": "Le vendeur doit mettre à disposition le bien présentant les caractéristiques contractuellement promises.",
  "no": "Un bien fonctionnel satisfait à l’obligation de délivrance même si une spécification expresse manque."
 },
 "accessoire": {
  "ref": "Art. 1615 C. civ.",
  "yes": "La délivrance s’étend aux accessoires destinés à l’usage de la chose vendue.",
  "no": "Un accessoire indispensable qui ne figure pas sur une ligne de facture peut toujours être facturé à part."
 },
 "garde": {
  "ref": "Art. 1197 C. civ.",
  "yes": "Celui qui doit délivrer le bien doit en prendre raisonnablement soin jusqu’à la remise.",
  "no": "Le transfert de propriété libère le vendeur de son obligation de conservation avant la remise."
 },
 "vice": {
  "ref": "Art. 1641 et 1642 C. civ.",
  "yes": "Un défaut caché antérieur à la vente peut être garanti s’il compromet suffisamment l’usage du bien.",
  "no": "L’antériorité d’un défaut suffit à ouvrir la garantie, même s’il était apparent et connu."
 },
 "choix": {
  "ref": "Art. 1644 C. civ.",
  "yes": "En présence d’un vice garanti, l’acheteur choisit de rendre la chose contre restitution du prix ou de la garder contre restitution partielle.",
  "no": "Le vendeur choisit entre la restitution de la chose et la réduction du prix."
 },
 "delai": {
  "ref": "Art. 1648, al. 1 C. civ.",
  "yes": "L’action en garantie doit être intentée dans les deux ans de la découverte du vice.",
  "no": "Le délai de deux ans commence nécessairement le jour de la délivrance."
 },
 "exclusion": {
  "ref": "Art. 1643 et 1645 C. civ.",
  "yes": "Le vendeur qui connaissait le vice ne peut se protéger par une clause de non-garantie.",
  "no": "La clause générale de non-garantie protège le vendeur particulier même si sa connaissance du vice est établie."
 },
 "eviction": {
  "ref": "Art. 1628 C. civ.",
  "yes": "Le vendeur demeure garant de l’éviction qui résulte de son fait personnel malgré toute clause contraire.",
  "no": "Une clause couvrant expressément toutes les évictions autorise le vendeur à contester lui-même le droit transmis."
 },
 "servitude": {
  "ref": "Art. 1638 C. civ.",
  "yes": "Une servitude non apparente non déclarée, suffisamment importante, peut ouvrir à l’acheteur le choix entre résiliation et indemnité.",
  "no": "Une servitude non apparente n’ouvre de recours contractuel que si le tiers prive l’acheteur de toute la propriété."
 },
 "conso": {
  "ref": "Art. L. 217-3 et L. 217-7 C. conso.",
  "yes": "Pour un bien neuf, un défaut apparu dans les vingt-quatre mois est en principe présumé présent à la délivrance, sauf preuve contraire.",
  "no": "Le fonctionnement du bien neuf le jour de sa remise suffit à exclure la présomption d’antériorité."
 },
 "occasion": {
  "ref": "Art. L. 217-3 et L. 217-7 C. conso.",
  "yes": "Pour un bien d’occasion, la présomption d’antériorité dure douze mois, mais le défaut peut apparaître pendant deux ans.",
  "no": "La fin des douze mois de présomption met également fin à la garantie légale de conformité."
 },
 "remede": {
  "ref": "Art. L. 217-8, L. 217-10 et L. 217-14 C. conso.",
  "yes": "Un dépassement de trente jours après la demande de mise en conformité ouvre notamment droit à une réduction du prix.",
  "no": "Le délai de trente jours commence seulement lorsque le vendeur accepte de procéder à la réparation."
 },
 "securite": {
  "ref": "Art. 1245, 1245-3 et 1245-8 C. civ.",
  "yes": "La victime doit établir le dommage, le défaut de sécurité et leur lien causal pour engager la responsabilité du producteur.",
  "no": "L’existence d’un dommage suffit à présumer le défaut de sécurité et le lien causal."
 },
 "paiement": {
  "ref": "Art. 1650 et 1651 C. civ.",
  "yes": "À défaut de clause particulière, l’acheteur paie au lieu et au moment de la délivrance.",
  "no": "À défaut de clause, l’acheteur paie toujours au domicile du vendeur dès la signature."
 },
 "frais": {
  "ref": "Art. 1593 C. civ.",
  "yes": "Les frais d’acte et autres accessoires à la vente pèsent en principe sur l’acheteur, sauf convention contraire.",
  "no": "Les frais d’acte se partagent de droit par moitié dès lors que les deux parties signent."
 },
 "retir": {
  "ref": "Art. 1657 C. civ.",
  "yes": "Pour les denrées et effets mobiliers, l’expiration du terme convenu pour le retirement permet la résolution de plein droit au profit du vendeur, sans sommation.",
  "no": "Même lorsqu’un terme a été convenu, le vendeur de denrées doit toujours obtenir un jugement avant de se prévaloir de la résolution."
 },
 "indiv": {
  "ref": "Art. 815-14 C. civ.",
  "yes": "Le projet de cession onéreuse de droits indivis à un tiers à l’indivision doit être notifié aux autres indivisaires dans les formes légales.",
  "no": "La priorité des coïndivisaires s’applique uniquement à la vente de la totalité du bien indivis."
 },
 "web": {
  "ref": "Art. 1127-2 C. civ.",
  "yes": "Avant sa confirmation définitive, le destinataire de l’offre électronique doit pouvoir vérifier le détail, le prix total et corriger ses erreurs.",
  "no": "Un récapitulatif envoyé après l’engagement définitif satisfait à lui seul à l’exigence de vérification préalable."
 },
 "refus": {
  "ref": "Art. L. 121-11 C. conso.",
  "yes": "Le refus de vente à un consommateur doit être justifié par un motif légitime.",
  "no": "Le professionnel dispose d’un pouvoir discrétionnaire de refuser toute vente au détail tant que le prix ne lui a pas été versé."
 },
 "pro": {
  "ref": "Art. L. 441-10 C. com.",
  "yes": "Hors régime spécial, les 45 jours fin de mois exigent notamment une clause expresse et l’absence d’abus manifeste envers le créancier.",
  "no": "L’usage habituel de l’acheteur suffit à imposer les 45 jours fin de mois au fournisseur silencieux."
 },
 "compromis": {
  "ref": "Art. 1589 C. civ.",
  "yes": "La promesse synallagmatique vaut vente si les parties ont réciproquement consenti à la chose et au prix.",
  "no": "La seule mention d’un acte notarié futur confère aux deux signataires une faculté de dédit."
 },
 "lettre": {
  "ref": "Art. 1103 et 1583 C. civ.",
  "yes": "Une lettre peut créer une obligation précise de négociation ou d’exclusivité sans emporter vente.",
  "no": "Une lettre qui ne vaut pas vente ne peut produire aucune obligation contractuelle."
 },
 "simulation": {
  "ref": "Art. 1202 C. civ.",
  "yes": "La contre-lettre qui dissimule une partie du prix d’une vente immobilière est nulle.",
  "no": "Entre signataires, la contre-lettre dissimulant une fraction du prix immobilier prime toujours le prix apparent."
 },
 "objet": {
  "ref": "Art. 1163 C. civ.",
  "yes": "La prestation doit être déterminée ou déterminable sans nouvel accord des parties.",
  "no": "La quantité doit toujours être chiffrée lors de la signature."
 },
 "bloc": {
  "ref": "Art. 1586 C. civ.",
  "yes": "La vente en bloc est parfaite même si les marchandises n’ont pas encore été comptées, pesées ou mesurées.",
  "no": "Tout comptage ultérieur suspend nécessairement la perfection de la vente."
 },
 "compte": {
  "ref": "Art. 1585 C. civ.",
  "yes": "Pour les marchandises vendues au compte à prélever sur un stock, les risques restent au vendeur jusqu’au comptage qui les individualise.",
  "no": "Le nombre inscrit sur le bon suffit à transférer immédiatement les risques de la fraction vendue."
 },
 "risques": {
  "ref": "Art. 1196 C. civ.",
  "yes": "En principe, le transfert de propriété emporte celui des risques de la chose ; une mise en demeure de délivrer peut remettre les risques à la charge du débiteur.",
  "no": "Avant la remise matérielle, le vendeur supporte toujours la perte fortuite, même après le transfert de propriété."
 },
 "echautrui": {
  "ref": "Art. 1704 C. civ.",
  "yes": "Le copermutant qui a reçu une chose et prouve qu’elle n’appartient pas à l’autre peut refuser de livrer sa propre chose et doit rendre celle qu’il a reçue.",
  "no": "La réception de la chose d’autrui oblige à livrer sa contrepartie avant de contester l’échange."
 },
 "prodef": {
  "ref": "Art. L. 441-10 C. com.",
  "yes": "Hors dispositions contraires ou délai convenu, le paiement interprofessionnel intervient au plus tard trente jours après la réception des marchandises.",
  "no": "En l’absence de clause, le délai supplétif court de la clôture du mois d’émission de la facture."
 },
 "mesure": {
  "ref": "Art. 1585 C. civ.",
  "yes": "Lorsqu’une fraction du stock est vendue à la mesure, la marchandise demeure aux risques du vendeur jusqu’à la mesure qui l’individualise.",
  "no": "Une indication de volume dans le contrat tient toujours lieu de mesure effective de la marchandise."
 }
};
const saleExercises = [
 {
  "title": "Les deux commandes du caviste",
  "pages": "50–52 et 59–62",
  "facts": "Lundi, deux épiciers professionnels traitent avec un caviste. Alma achète pour 900 € « toute la palette A », déjà isolée et étiquetée. Un inventaire est prévu jeudi. Bilal commande 120 bouteilles à 8 € pièce sur les 500 bouteilles identiques du rayon B. Aucun prélèvement n’a lieu. Mardi, un incendie fortuit détruit les deux stocks. Il n’y a ni clause sur les risques, ni retard, ni mise en demeure. Les deux acheteurs soutiennent que le comptage prévu jeudi les protège. Apprécie séparément les deux commandes.",
  "issues": [
   {
    "id": "objet",
    "options": [
     "La palette A est matériellement identifiée et la commande B fixe le nombre et le type de bouteilles.",
     "Le contenu exact de la palette A doit encore être négocié jeudi.",
     "Les prestations sont suffisamment déterminées ou déterminables pour engager les parties.",
     "Aucun des épiciers n’est engagé avant l’inventaire."
    ]
   },
   {
    "id": "bloc",
    "options": [
     "Alma prend toute la palette pour un prix global. L’inventaire n’a aucune fonction de sélection.",
     "L’inventaire prévu transforme le prix global en prix par bouteille.",
     "La vente de la palette était parfaite dès lundi.",
     "Le défaut de comptage laisse la vente de la palette en suspens."
    ]
   },
   {
    "id": "compte",
    "options": [
     "Les 120 bouteilles de Bilal restent indistinctes dans le rayon B au moment du sinistre.",
     "Les 120 premières bouteilles appartenaient déjà à Bilal du seul fait du bon signé.",
     "Le caviste supporte la perte du stock B avant individualisation.",
     "Bilal doit supporter la perte des 120 bouteilles comme si elles lui avaient été remises."
    ]
   },
   {
    "id": "risques",
    "options": [
     "La palette était individualisée, sa propriété transférée et le caviste n’était pas en demeure de la délivrer.",
     "L’absence de remise suffit ici à maintenir tous les risques sur le caviste pour la palette A.",
     "Alma supporte la perte fortuite de la palette A et en doit le prix.",
     "La destruction libère Alma du prix de la palette en raison du seul maintien en entrepôt."
    ]
   }
  ]
 },
 {
  "title": "Le violoncelle du conservatoire",
  "pages": "8–12 et 50–52",
  "facts": "Un restaurateur propose de céder son tour à bois à Camille en contrepartie d’un violoncelle. Les biens sont chacun évalués à 6 000 € pour l’assurance. Aucun paiement n’est prévu. Avant de livrer son tour, il reçoit un courrier du conservatoire et établit que l’instrument déjà remis appartenait à celui-ci. Peut-il refuser de remettre le tour et que doit-il faire du violoncelle ?",
  "issues": [
   {
    "id": "echange",
    "options": [
     "Les valeurs servent à assurer les biens et aucune somme ne doit passer d’un patrimoine à l’autre.",
     "La double estimation matérialise deux prix exigibles de 6 000 €.",
     "La première qualification est celle d’un échange.",
     "Le restaurateur peut réclamer 6 000 € comme prix de vente."
    ]
   },
   {
    "id": "echautrui",
    "options": [
     "Le restaurateur a reçu le violoncelle et prouve que Camille n’en est pas propriétaire.",
     "Le défaut de propriété ne pourra être opposé qu’après la livraison du tour.",
     "Le restaurateur peut retenir le tour et doit rendre le violoncelle reçu.",
     "Il peut conserver les deux biens jusqu’à la vente de l’instrument."
    ]
   }
  ]
 },
 {
  "title": "La dernière console en vitrine",
  "pages": "18–20 et 25–27",
  "facts": "Un détaillant refuse par pure représaille personnelle de vendre à Zoé une console disponible au prix affiché. Le lendemain, il accepte par écrit de lui vendre l’exemplaire numéroté 17 pour 500 €, remise vendredi. Avant vendredi, un habitué offre 650 €. Le commerçant invoque sa liberté de choisir et l’absence de paiement. Apprécie successivement le refus initial et le second accord.",
  "issues": [
   {
    "id": "refus",
    "options": [
     "Le stock était disponible et le commerçant reconnaît agir uniquement par représailles envers une consommatrice.",
     "L’absence d’acompte constituait en elle-même un motif légitime de refuser toute vente.",
     "Zoé peut contester le refus initial au regard du droit de la consommation.",
     "Le refus initial était discrétionnaire tant que la console était en vitrine."
    ]
   },
   {
    "id": "accord",
    "options": [
     "L’accord écrit identifie l’exemplaire, le prix et le jour de remise.",
     "Fixer la remise au vendredi réserve au vendeur la possibilité d’accepter la meilleure offre.",
     "La nouvelle offre à 650 € ne libère pas le détaillant de la vente conclue avec Zoé.",
     "La vente à Zoé attend encore l’encaissement des 500 €."
    ]
   }
  ]
 },
 {
  "title": "La machine du repreneur",
  "pages": "25–27 et 61–63",
  "facts": "Une imprimerie signe pour une presse identifiée à 18 000 €. Un écrit accepté réserve la propriété au vendeur jusqu’au complet paiement. La presse est livrée, puis 12 000 € sont versés. L’acheteur prétend pouvoir renoncer librement pour le solde ou, à défaut, être propriétaire aux deux tiers. Apprécie les deux prétentions.",
  "issues": [
   {
    "id": "accord",
    "options": [
     "L’équipement et les 18 000 € sont définitivement convenus avant la remise.",
     "Le solde restant dû empêche les consentements d’être définitifs.",
     "L’imprimerie est engagée pour le prix convenu.",
     "L’imprimerie peut abandonner la vente en laissant l’acompte au vendeur."
    ]
   },
   {
    "id": "reserve",
    "options": [
     "La clause vise le paiement complet et 6 000 € restent dus.",
     "Les 12 000 € versés ont levé la réserve pour les deux tiers de la presse.",
     "La propriété de la machine reste réservée au vendeur.",
     "L’imprimerie dispose déjà d’une quote-part de propriété égale aux deux tiers."
    ]
   }
  ]
 },
 {
  "title": "Les deux commandes de la costumière",
  "pages": "33–34 et 53–55",
  "facts": "Une costumière signe deux actes indépendants avec un collectionneur. Pour un costume identifié à prix fixé, elle lui verse 450 € d’arrhes avec faculté de dédit réciproque. Il se dédit. Pour un second costume, l’écrit prévoit uniquement « prix à convenir ensemble après expertise ». L’expert décrit l’état du tissu sans fixer de valeur. Quelles sommes peut-on exiger ?",
  "issues": [
   {
    "id": "arrhes",
    "options": [
     "Le collectionneur a reçu 450 € puis a pris l’initiative du dédit prévu.",
     "Le dédit du collectionneur fait perdre les arrhes à la costumière qui les avait versées.",
     "Le collectionneur doit verser 900 € au total pour le premier acte.",
     "La costumière peut seulement obtenir le remboursement des 450 € avancés."
    ]
   },
   {
    "id": "prix",
    "options": [
     "La seconde clause requiert encore un accord des deux parties et le rapport ne fournit aucun chiffre ou barème.",
     "L’expertise descriptive détermine à elle seule le montant à payer.",
     "Le collectionneur ne peut réclamer le prix du second costume sur cet écrit.",
     "Il peut imposer son propre prix à la suite du rapport."
    ]
   }
  ]
 },
 {
  "title": "Les deux lettres de Salomé",
  "pages": "34–35 et 40–41",
  "facts": "Salomé bénéficie d’un pacte sur un atelier. Avant de signer un compromis ferme avec Marc, celui-ci reçoit de Salomé le pacte et son courrier « je veux acheter aux conditions proposées ». Marc accuse réception. Le compromis fixe l’atelier et son prix, et prévoit un acte authentique pour la publicité. Marc soutient qu’il pouvait attendre cet acte pour s’informer. Quels faits et quel recours retenir ?",
  "issues": [
   {
    "id": "compromis",
    "options": [
     "Les parties ont consenti réciproquement au bien et au prix, la réitération servant à la publicité.",
     "La mention du notaire transforme le compromis signé en simple invitation à négocier.",
     "La vente est conclue au stade du compromis.",
     "Il faudra attendre l’acte authentique pour situer la conclusion entre les parties."
    ]
   },
   {
    "id": "preference",
    "options": [
     "Avant le compromis Marc connaît le pacte et l’intention exprimée par Salomé de l’exercer.",
     "L’intention de Salomé serait sans effet faute de signature de sa part sur le compromis.",
     "Salomé peut demander au juge de la substituer à Marc.",
     "Salomé peut seulement réclamer réparation au promettant."
    ]
   }
  ]
 },
 {
  "title": "L’option que l’on croit enregistrée",
  "pages": "35–40",
  "facts": "Une SCI consent sous signature privée une promesse unilatérale sur un local. Le bénéficiaire accepte la promesse le 2 mars et dispose de deux mois pour opter. La SCI révoque son engagement le 20 mars. Le bénéficiaire lève l’option le 24 mars. Aucun enregistrement ni acte authentique n’est intervenu. Distingue l’effet de la révocation et celui du défaut de forme.",
  "issues": [
   {
    "id": "enreg",
    "options": [
     "Le 2 mars correspond à l’acceptation de la promesse et aucun enregistrement n’a suivi dans les dix jours.",
     "Le délai ne commence que le 24 mars lorsque le bénéficiaire décide d’acheter.",
     "La nullité de la promesse empêche d’imposer la vente sur son fondement.",
     "Une levée dans les deux mois couvre l’absence d’enregistrement."
    ]
   },
   {
    "id": "option",
    "options": [
     "La SCI a révoqué pendant le délai d’option, ce qui serait inefficace pour une promesse valable.",
     "La révocation du 20 mars aurait suffi à neutraliser même une promesse authentique valable.",
     "Le moyen décisif est le vice de forme, la révocation seule n’aurait pas empêché une levée régulière.",
     "La révocation a valablement éteint le droit d’option indépendamment du vice de forme."
    ]
   }
  ]
 },
 {
  "title": "Le compromis et la demande de prêt",
  "pages": "40–44",
  "facts": "Pour acquérir un dépôt, une entreprise signe un compromis à prix ferme sous condition d’obtenir un prêt à 4 % maximum. La banque confirme par écrit qu’elle accorderait le financement à 3,8 % sur remise d’un bilan déjà disponible. Pour sortir de l’opération, l’entreprise refuse délibérément de le transmettre. La banque établit que cette omission a seule empêché le prêt. L’acquéreur invoque l’absence de crédit et de signature notariale, prévue seulement pour la publicité.",
  "issues": [
   {
    "id": "compromis",
    "options": [
     "Le compromis constate deux consentements réciproques et l’acte notarié n’a qu’une fonction de publicité.",
     "La référence au futur acte authentique permettait à l’entreprise de reprendre librement son consentement.",
     "L’entreprise ne peut se dégager en invoquant la seule absence de réitération.",
     "L’entreprise reste libre de refuser la signature par simple convenance."
    ]
   },
   {
    "id": "pret",
    "options": [
     "Le taux proposé respectait le plafond et le refus délibéré du bilan a seul empêché l’octroi.",
     "Le refus de la banque suffit à faire défaillir la condition indépendamment de sa cause.",
     "La condition de prêt est réputée accomplie.",
     "La défaillance provoquée libère l’entreprise de l’engagement."
    ]
   }
  ]
 },
 {
  "title": "Le four à l’épreuve",
  "pages": "42–44 et 64–70",
  "facts": "Un traiteur teste un four selon un protocole signé : il doit tenir 250 °C pendant deux heures. Le procès-verbal constate une chute à 190 °C après quarante minutes, sans faute du traiteur. Dans une commande séparée, ferme et sans essai, le même fournisseur livre un second four de 60 litres au lieu des 90 expressément stipulés. Il facture les deux. Comment traiter chaque appareil ?",
  "issues": [
   {
    "id": "essai",
    "options": [
     "Le premier four a échoué au critère mesurable défini avant l’essai.",
     "Avoir utilisé le premier four quarante minutes vaut acceptation définitive de sa performance.",
     "Le fournisseur ne peut exiger le prix du premier four sur le fondement d’un essai réussi.",
     "Le traiteur doit payer le premier four du seul fait qu’il l’a testé."
    ]
   },
   {
    "id": "delivrance",
    "options": [
     "Le second four relève d’une commande ferme mais sa capacité ne correspond pas aux 90 litres convenus.",
     "L’absence de protocole d’essai autorisait le fournisseur à réduire la capacité.",
     "Le traiteur peut réclamer la délivrance d’un second four conforme à la commande.",
     "Le fournisseur s’est libéré en livrant un four de n’importe quelle capacité."
    ]
   }
  ]
 },
 {
  "title": "L’affiche et le faux certificat",
  "pages": "44–46",
  "facts": "Un marchand achète une affiche pour sa collection. Il estime personnellement qu’elle pourrait valoir 9 000 € et garde cette estimation pour lui. Pour convaincre la propriétaire de la céder à 500 €, il lui présente en revanche un faux rapport affirmant que le papier date de 1990. Les messages établissent qu’elle aurait refusé de vendre si elle avait su l’affiche originale. Distingue ce qu’il pouvait taire et ce qui peut vicier la vente.",
  "issues": [
   {
    "id": "valeur",
    "options": [
     "Les 9 000 € représentent l’estimation personnelle de l’acquéreur.",
     "La différence avec 500 € rend nécessairement frauduleux le seul silence sur l’estimation.",
     "La seule estimation gardée secrète ne suffit pas à faire annuler la vente.",
     "La venderesse obtient automatiquement la différence avec 9 000 €."
    ]
   },
   {
    "id": "dol",
    "options": [
     "Le faux rapport porte sur la date du papier et la venderesse en a fait un élément déterminant.",
     "Le rapport ne serait qu’un avis sur le prix puisque la date influe sur la cote.",
     "La venderesse peut demander la nullité pour le mensonge déterminant sur l’ancienneté.",
     "La liberté de taire sa propre estimation couvre aussi la fabrication du rapport."
    ]
   }
  ]
 },
 {
  "title": "L’intermédiaire et le box",
  "pages": "46–47 et 57–59",
  "facts": "Une propriétaire mandate Victor pour vendre son box. Par prête-nom, Victor l’achète pour 48 000 €. Des messages prouvent l’interposition. La valeur du box au jour de la vente ordinaire de gré à gré est établie à 96 000 €. La venderesse invoque à la fois l’interdiction faite au mandataire et la lésion. Les deux moyens aboutissent-ils ?",
  "issues": [
   {
    "id": "mandat",
    "options": [
     "Les messages attribuent le financement et le bénéfice réel de l’acquisition à Victor.",
     "Le nom porté à l’acte suffit à exclure l’interposition malgré les messages.",
     "La venderesse peut demander l’annulation sur le terrain de l’acquisition par personne interposée.",
     "Elle doit établir une lésion de sept douzièmes avant de pouvoir invoquer le mandat."
    ]
   },
   {
    "id": "lesion",
    "options": [
     "La perte vaut 48 000 € pour un seuil de 56 000 € à dépasser.",
     "Une perte de la moitié d’un immeuble franchit nécessairement le seuil de sept douzièmes.",
     "Le moyen pris de la lésion échoue sur ces chiffres.",
     "La venderesse peut obtenir la rescision sur le seul constat du prix divisé par deux."
    ]
   }
  ]
 },
 {
  "title": "Le tirage disparu avant la vente",
  "pages": "48–52",
  "facts": "Un photographe accepte le 15 juin de vendre deux biens par deux contrats à prix séparés. Le tirage original n° 3, précisément désigné, a été intégralement détruit le 14 juin à l’insu des parties. L’autre tirage existe, mais une galerie le lui avait seulement confié pour exposition, sans autorisation de vente. L’acheteur apprend les deux faits avant toute remise. Quels moyens peut-il exercer ?",
  "issues": [
   {
    "id": "perte",
    "options": [
     "Le premier tirage avait cessé d’exister avant le consentement malgré la découverte tardive du sinistre.",
     "La découverte après le 15 juin transforme la disparition en perte postérieure à la vente.",
     "La vente du tirage n° 3 est nulle pour perte totale préalable.",
     "L’acheteur supporte le prix du premier tirage comme risque survenu après la vente."
    ]
   },
   {
    "id": "autrui",
    "options": [
     "Le photographe détenait le second tirage pour exposition sans en être propriétaire.",
     "La possession pour exposition lui conférait le droit de céder le tirage en son nom.",
     "L’acheteur peut demander la nullité de la seconde vente sans attendre l’éviction.",
     "La galerie doit d’abord obtenir la restitution judiciaire avant toute demande de l’acheteur."
    ]
   }
  ]
 },
 {
  "title": "Le café non pesé",
  "pages": "50–54 et 60–62",
  "facts": "Une chaîne de cafés réserve 300 kg d’un cru défini dans un stock de 900 kg à 12 € le kilo. Le vendeur doit peser les sacs lundi. Le dimanche, une crue fortuite détruit le stock, encore indivis. Le vendeur prétend que le prix calculable transférait déjà les risques. Inversement, l’acheteur croit qu’il n’existait aucun engagement avant la pesée.",
  "issues": [
   {
    "id": "objet",
    "options": [
     "Le cru et les 300 kg sont fixés sans qu’il faille négocier à nouveau.",
     "Les grains individuels n’étant pas désignés, la quantité resterait indéterminable.",
     "L’objet de l’engagement était suffisamment précisé.",
     "L’absence de pesée permet de nier tout engagement de fournir les marchandises."
    ]
   },
   {
    "id": "prix",
    "options": [
     "La multiplication de 300 par 12 donne le prix sans décision complémentaire.",
     "Le prix définitif devait encore être librement approuvé après la pesée.",
     "Le prix de 3 600 € était déterminable dès la commande.",
     "L’opération échoue pour défaut de prix."
    ]
   },
   {
    "id": "pesee",
    "options": [
     "Les sacs n’ont été ni séparés ni pesés avant la crue.",
     "Le calcul arithmétique du prix individualise les grains vendus.",
     "Le vendeur supporte la perte du stock malgré la détermination du prix.",
     "La crue met la perte des 300 kg à la charge de l’acheteur."
    ]
   }
  ]
 },
 {
  "title": "La collection en deux actes",
  "pages": "35 et 53–55",
  "facts": "Une galerie obtient par lettre signée dix jours d’exclusivité pour négocier l’achat d’une collection. La lettre précise que le prix reste à convenir ensemble. Au troisième jour, le propriétaire négocie avec un concurrent. Il propose ensuite à la galerie une facture de 42 000 €, dressée sans son accord. La galerie veut faire respecter la lettre mais refuse de payer la facture. Est-ce cohérent ?",
  "issues": [
   {
    "id": "lettre",
    "options": [
     "L’engagement d’exclusivité comporte un objet précis et une durée distincte de la discussion du prix.",
     "L’absence de vente autorisait immédiatement les discussions parallèles malgré la lettre signée.",
     "La galerie peut invoquer la violation de l’exclusivité.",
     "La galerie doit d’abord accepter la facture pour invoquer la lettre."
    ]
   },
   {
    "id": "prix",
    "options": [
     "Le propriétaire a chiffré seul la facture alors que le prix requérait un accord futur.",
     "L’exclusivité accordait au propriétaire le pouvoir de fixer unilatéralement le prix.",
     "La facture ne rend pas les 42 000 € exigibles comme prix de vente.",
     "La galerie doit verser le prix facturé en contrepartie de l’exclusivité."
    ]
   }
  ]
 },
 {
  "title": "Le terrain vendu à la limite du seuil",
  "pages": "56–59",
  "facts": "L’acte de vente d’un terrain porte 100 000 €. Un écrit secret signé le même jour exige 20 000 € supplémentaires pour dissimuler une partie du prix. Le terrain valait 240 000 € lors de la vente ordinaire de gré à gré. Le vendeur réclame la somme cachée et soutient subsidiairement que la différence entre 240 000 € et le prix apparent suffit à la rescision. Examine les deux prétentions.",
  "issues": [
   {
    "id": "simulation",
    "options": [
     "La lettre dissimule 20 000 € de prix immobilier en sus du montant déclaré.",
     "Les signatures rendent exigible la somme cachée malgré l’objet de la lettre.",
     "Le vendeur ne peut exiger le supplément en exécution de la contre-lettre nulle.",
     "L’acheteur doit payer le supplément dès lors qu’il l’a signé."
    ]
   },
   {
    "id": "lesion",
    "options": [
     "Même sur la base de 100 000 €, la perte de 140 000 € vaut exactement sept douzièmes de 240 000 €.",
     "L’égalité entre la perte et sept douzièmes permet de franchir le seuil légal.",
     "La rescision pour lésion ne peut être obtenue sur ces données.",
     "Une action en rescision est ouverte parce que le seuil est atteint à l’euro près."
    ]
   }
  ]
 },
 {
  "title": "Le piano dans l’entrepôt",
  "pages": "59–62 et 70–72",
  "facts": "Vendredi, un piano numéroté est vendu entre particuliers à prix ferme. La remise est fixée au mardi. Aucune clause ne reporte le transfert. Le lundi, le vendeur laisse le piano dehors malgré une alerte de pluie et l’instrument gonfle sous l’eau. Il prétend que l’acquéreur, déjà propriétaire, supporte toute détérioration. Reconstitue les deux temps du raisonnement.",
  "issues": [
   {
    "id": "accord",
    "options": [
     "La signature de vendredi fixe l’exemplaire et le prix et ne réserve aucun nouveau consentement.",
     "Le rendez-vous de mardi conditionne à lui seul la formation de la vente.",
     "L’acquéreur est engagé dès vendredi.",
     "Le vendeur était libre de disposer du piano jusqu’au mardi."
    ]
   },
   {
    "id": "garde",
    "options": [
     "L’exposition volontaire sous une pluie annoncée avant remise révèle un défaut de conservation.",
     "L’alerte météorologique transforme la négligence du vendeur en perte fortuite.",
     "L’acheteur peut invoquer un manquement personnel du vendeur pour la détérioration.",
     "Le vendeur peut écarter toute demande en rappelant la date de la vente."
    ]
   }
  ]
 },
 {
  "title": "Le robot livré sans clé",
  "pages": "61–68 et 122",
  "facts": "Un laboratoire achète un robot identifié à 30 000 € sous réserve de propriété écrite jusqu’au complet paiement. Après versement de 25 000 €, la machine est mise en place. Le vendeur refuse la clé de démarrage indispensable, prévue pour cette seule machine, au motif qu’elle ne figure pas sur une ligne de facture. Aucun droit de suspendre la remise n’est en cause et le solde n’est pas encore échu.",
  "issues": [
   {
    "id": "reserve",
    "options": [
     "Le solde de 5 000 € empêche encore la levée de la réserve malgré l’installation.",
     "L’installation et le paiement de plus de la moitié font perdre au vendeur sa réserve.",
     "La propriété reste au vendeur à ce stade.",
     "Le laboratoire est déjà propriétaire de la totalité dès l’installation."
    ]
   },
   {
    "id": "accessoire",
    "options": [
     "La clé conditionne la mise en route du robot convenu et n’a pas d’usage indépendant dans l’opération.",
     "L’absence de ligne séparée sur la facture permet d’exiger un second prix pour la clé.",
     "Le laboratoire peut réclamer la clé au titre de la délivrance promise.",
     "La réserve dispense de livrer l’accessoire à l’échéance de délivrance convenue."
    ]
   }
  ]
 },
 {
  "title": "Le congélateur du pâtissier",
  "pages": "64–70 et 74–80",
  "facts": "Deux appareils sont livrés à un pâtissier professionnel. Le premier atteint parfaitement –18 °C alors que le bon signé exige –30 °C. Le second correspond exactement au modèle commandé, mais une fissure interne indécelable, antérieure à la vente selon l’expert, le rend inutilisable. Le vendeur traite les deux réclamations comme de simples écarts de catalogue. Sur quels fondements agir ?",
  "issues": [
   {
    "id": "delivrance",
    "options": [
     "Pour le premier appareil, la performance de –30 °C figure au contrat et la machine livrée ne l’atteint pas.",
     "Sa bonne marche à –18 °C établit sa conformité aux spécifications promises.",
     "Le pâtissier peut invoquer la délivrance non conforme pour le premier congélateur.",
     "L’absence de panne exclut tout manquement pour le premier appareil."
    ]
   },
   {
    "id": "vice",
    "options": [
     "Pour le second, le bon modèle a été livré mais une fissure interne grave existait déjà et ne pouvait être décelée.",
     "La correspondance des références exclut juridiquement toute garantie des vices.",
     "Le pâtissier peut agir en garantie des vices cachés pour le second appareil.",
     "Il doit seulement demander une rectification de référence sur la facture."
    ]
   }
  ]
 },
 {
  "title": "La péniche et la date de découverte",
  "pages": "74–87",
  "facts": "Une péniche est achetée en 2022 entre particuliers. En mai 2025, l’acquéreuse découvre pour la première fois une corrosion interne grave et jusque-là indécelable. Une expertise en juin confirme son antériorité. Elle assigne en avril 2026 et souhaite garder la péniche pour la restaurer. Le vendeur compte deux ans depuis la remise et exige la restitution du bateau si elle agit.",
  "issues": [
   {
    "id": "vice",
    "options": [
     "La corrosion cachée compromet la navigation et l’expert la situe avant la vente.",
     "Le temps écoulé depuis la vente suffit à exclure l’antériorité établie par l’expert.",
     "Les faits caractérisent un vice susceptible de garantie.",
     "La vente d’occasion écarte toute garantie légale sur la coque."
    ]
   },
   {
    "id": "delai",
    "options": [
     "Moins d’un an sépare la découverte de mai 2025 de l’assignation d’avril 2026.",
     "La remise en 2022 avait fait expirer le délai biennal en 2024.",
     "L’assignation intervient dans le délai de deux ans de la découverte.",
     "L’acheteuse doit obtenir un nouveau délai du juge pour agir."
    ]
   },
   {
    "id": "choix",
    "options": [
     "L’acheteuse veut conserver le bateau, ce qui correspond à l’action estimatoire.",
     "Le coût des travaux transfère au vendeur le choix entre les actions.",
     "Elle peut garder la péniche et demander une restitution partielle du prix.",
     "Elle doit restituer la péniche pour pouvoir demander une réduction."
    ]
   }
  ]
 },
 {
  "title": "Le tracteur et la fuite maquillée",
  "pages": "80–92",
  "facts": "Un particulier vend un tracteur avec une clause générale d’exclusion des vices cachés. Une fuite interne dangereuse était masquée sous une pièce neuve. Des messages antérieurs montrent que le vendeur connaissait la fuite et l’avait camouflée. L’acquéreur, qui ne pouvait la détecter lors d’un examen normal, veut restituer le tracteur. Le vendeur n’offre qu’une remise.",
  "issues": [
   {
    "id": "exclusion",
    "options": [
     "Les messages et le camouflage établissent la connaissance personnelle du défaut par le vendeur.",
     "Sa qualité de particulier donne à la clause une efficacité absolue malgré ses messages.",
     "Le vendeur ne peut utilement opposer l’exclusion de garantie.",
     "L’acquéreur a définitivement renoncé à invoquer le défaut dissimulé."
    ]
   },
   {
    "id": "choix",
    "options": [
     "Le défaut garanti rend l’utilisation dangereuse et l’acquéreur demande à rendre le tracteur.",
     "Offrir une remise permet au vendeur d’imposer la conservation du tracteur.",
     "L’acquéreur peut demander la restitution du prix contre remise du tracteur.",
     "Il doit accepter la remise proposée dès lors qu’elle est chiffrée."
    ]
   }
  ]
 },
 {
  "title": "Le passage sous la cour",
  "pages": "94–103",
  "facts": "Une société achète une cour pour y construire un atelier. L’acte comporte une exclusion générale d’éviction. Après la vente, le vendeur prétend reprendre personnellement une bande qu’il a expressément cédée. Par ailleurs, le dossier révèle une servitude souterraine de tiers, non apparente et non déclarée, qui interdit la construction. L’acheteur démontre qu’il n’aurait pas acquis à cette condition. Pour cette seconde branche, examine le régime légal avant l’effet éventuel de la clause.",
  "issues": [
   {
    "id": "eviction",
    "options": [
     "La première revendication provient du vendeur sur une bande comprise dans la vente.",
     "Une revendication foncière constitue toujours un fait de tiers, même si elle émane du vendeur.",
     "La clause ne peut couvrir la revendication personnelle du vendeur.",
     "L’exclusion permet au vendeur de reprendre la bande sans garantir l’acheteur."
    ]
   },
   {
    "id": "servitude",
    "options": [
     "La canalisation grevant la cour est invisible, non déclarée et fait obstacle au projet déterminant.",
     "L’absence d’expulsion totale écarte tout recours légal au titre de la servitude.",
     "Dans le régime légal, l’acheteur peut demander la résiliation ou une indemnité pour la servitude.",
     "Le régime légal impose de conserver la cour sans aucune indemnité."
    ]
   }
  ]
 },
 {
  "title": "Le téléphone neuf revenu trois fois",
  "pages": "105–109",
  "facts": "Une consommatrice achète un téléphone neuf à un magasin. Au huitième mois, l’appareil s’éteint en usage normal. Elle demande par écrit une réparation et le remet le même jour. Quarante jours plus tard, il est toujours inutilisable. Le magasin n’apporte aucune cause postérieure, mais réclame une expertise à ses frais et prétend que le délai court de l’arrivée de la pièce. Elle souhaite conserver le téléphone contre réduction.",
  "issues": [
   {
    "id": "conso",
    "options": [
     "La panne apparaît au huitième mois et aucun élément ne renverse la présomption d’antériorité.",
     "La cliente doit financer une expertise d’antériorité avant de pouvoir invoquer sa garantie.",
     "Elle bénéficie de la présomption applicable au bien neuf.",
     "La première mise en service réussie suffit à renverser la présomption."
    ]
   },
   {
    "id": "remede",
    "options": [
     "Quarante jours se sont écoulés depuis la demande et l’appareil a été mis à disposition immédiatement.",
     "Le délai a été suspendu de plein droit jusqu’à l’arrivée de la pièce.",
     "La cliente peut demander une réduction du prix pour dépassement du délai de mise en conformité.",
     "Elle doit laisser un nouveau délai complet après réception de la pièce."
    ]
   }
  ]
 },
 {
  "title": "Le réfrigérateur reconditionné",
  "pages": "105–109",
  "facts": "Un magasin vend à un consommateur un réfrigérateur présenté et vendu comme bien d’occasion. La panne apparaît au quatorzième mois. Une expertise établit une soudure défectueuse dès la délivrance. Le client demande aussitôt la réparation et met l’appareil à disposition. Trente-six jours plus tard, le magasin n’a rien fait. Il oppose un délai prétendument expiré à douze mois.",
  "issues": [
   {
    "id": "occasion",
    "options": [
     "Au quatorzième mois la présomption a pris fin, mais l’expertise apporte précisément la preuve de l’antériorité.",
     "L’expiration des douze mois rend l’expertise juridiquement inutile même avant deux ans.",
     "Le consommateur peut encore invoquer la garantie en établissant l’antériorité.",
     "L’action en conformité était fermée dès la fin du douzième mois."
    ]
   },
   {
    "id": "remede",
    "options": [
     "La demande et la mise à disposition remontent à trente-six jours sans mise en conformité.",
     "La contestation du magasin décale automatiquement le point de départ au futur jugement.",
     "Le consommateur peut demander une réduction du prix compte tenu du dépassement.",
     "Le magasin dispose de trente jours supplémentaires après lecture de l’expertise."
    ]
   }
  ]
 },
 {
  "title": "La brûlure de Nora",
  "pages": "105–115",
  "facts": "Un particulier achète neuf un grille-pain dans un magasin pour l’utiliser chez lui. Trois mois plus tard, Nora, son invitée, se brûle en l’utilisant normalement. L’expert établit un défaut d’isolation, son lien avec la brûlure et la date d’apparition du défaut. Le magasin invoque les trois mois de bon fonctionnement et le fabricant fait valoir que Nora n’a rien acheté. Conseille séparément l’acheteur et Nora.",
  "issues": [
   {
    "id": "conso",
    "options": [
     "Le défaut du bien neuf se manifeste trois mois après la délivrance dans une vente à un consommateur.",
     "L’usage par une invitée suffit à exclure la garantie due à l’acheteur.",
     "L’acheteur peut demander la mise en conformité au magasin.",
     "L’acheteur doit réserver tout recours au seul fabricant."
    ]
   },
   {
    "id": "securite",
    "options": [
     "Pour Nora, le rapport établit défaut de sécurité, dommage corporel et causalité sans qu’un contrat avec le fabricant soit nécessaire.",
     "Le dommage de Nora est étranger au régime du producteur dès lors qu’elle est une invitée.",
     "Nora peut réclamer au producteur réparation de sa brûlure.",
     "Nora doit se faire céder le contrat d’achat avant d’agir."
    ]
   }
  ]
 },
 {
  "title": "La cuve achetée à crédit",
  "pages": "118–123",
  "facts": "Deux artisans signent pour une cuve. Ils fixent expressément le paiement à trente jours et la remise à Toulouse mardi. Le contrat prévoit aussi que le vendeur assumera intégralement les frais d’acte. Mardi, alors que rien ne justifie une suspension de la délivrance, le vendeur réclame le paiement immédiat et la moitié des frais. L’acheteur se demande quelles clauses priment.",
  "issues": [
   {
    "id": "paiement",
    "options": [
     "L’échéance de trente jours règle expressément la date du paiement malgré la remise anticipée.",
     "La délivrance mardi rend nécessairement le prix exigible en dépit de l’échéance écrite.",
     "L’acheteur bénéficie du terme convenu.",
     "Le vendeur peut ignorer le terme et exiger le prix mardi."
    ]
   },
   {
    "id": "frais",
    "options": [
     "Le contrat met expressément les frais d’acte à la charge du vendeur.",
     "L’article sur les frais impose une moitié à l’acheteur malgré la clause.",
     "Le vendeur doit assumer les frais d’acte conformément à son engagement.",
     "L’acheteur doit payer la moitié des frais par principe de réciprocité."
    ]
   }
  ]
 },
 {
  "title": "La facture de la fonderie",
  "pages": "118–121",
  "facts": "Une fonderie livre à un industriel des pièces standards, hors régime sectoriel spécial, sur facture ordinaire. Un contrat signé prévoit 45 jours fin de mois à compter de l’émission de la facture et les faits excluent tout abus manifeste. Une seconde commande indépendante n’a aucune clause sur les délais. L’industriel entend imposer la même échéance pour la seconde au motif qu’elle figure sur son logiciel. Compare les deux factures.",
  "issues": [
   {
    "id": "pro",
    "options": [
     "La première clause est expresse et aucun abus manifeste envers le créancier n’est caractérisé.",
     "La référence à une fin de mois rend le premier délai nécessairement illicite.",
     "La fonderie et l’industriel peuvent appliquer l’échéance prévue pour la première facture.",
     "La première facture doit obligatoirement suivre le délai supplétif."
    ]
   },
   {
    "id": "prodef",
    "options": [
     "Pour la seconde livraison indépendante, aucune convention particulière n’écarte le délai supplétif.",
     "Le paramétrage interne de l’industriel vaut accord exprès de la fonderie pour le second marché.",
     "Le délai supplétif de trente jours après réception des marchandises gouverne la seconde commande.",
     "La seconde facture bénéficie automatiquement de la clause du premier contrat."
    ]
   }
  ]
 },
 {
  "title": "Le marché des abricots",
  "pages": "64–65 et 123–124",
  "facts": "Un grossiste achète un lot identifié d’abricots à retirer vendredi avant 17 h dans le dépôt du vendeur. Ce dernier déplace les caisses à une autre adresse sans accord et garde le dépôt fermé tout le vendredi. Le grossiste s’y présente à 16 h, constat à l’appui. Le vendeur invoque la résolution automatique pour absence de retirement. Qui a manqué à son obligation ?",
  "issues": [
   {
    "id": "delivrance",
    "options": [
     "Les caisses ne sont pas mises à disposition à l’adresse convenue au moment du passage établi.",
     "La simple présence des caisses dans un autre entrepôt satisfait à l’obligation convenue.",
     "Le vendeur a manqué à la délivrance au lieu convenu.",
     "Le déplacement unilatéral des caisses obligeait le grossiste à les rechercher."
    ]
   },
   {
    "id": "retir",
    "options": [
     "Le terme est passé, mais le grossiste s’est présenté à temps et le vendeur a lui-même empêché le retrait.",
     "Tout dépassement du terme suffit même si le vendeur rend le retirement impossible.",
     "Le vendeur ne peut imputer au grossiste un défaut de retirement dans ces circonstances.",
     "Le vendeur peut opposer la résolution pour une abstention de l’acheteur."
    ]
   }
  ]
 },
 {
  "title": "La quote-part du moulin",
  "pages": "20–23 et 40–41",
  "facts": "Deux sœurs détiennent un moulin en indivision. L’une négocie la cession onéreuse de sa quote-part à un investisseur extérieur. Elles n’ont organisé aucune renonciation à la préemption. L’investisseur soutient que la priorité disparaît parce que seule une fraction est cédée. Il ajoute que le document déjà signé intitulé « compromis » est sans portée puisque le passage chez le notaire est prévu plus tard, uniquement pour la publicité. Le prix et la quote-part y sont fixés et les consentements réciproques.",
  "issues": [
   {
    "id": "indiv",
    "options": [
     "L’investisseur n’est pas membre de l’indivision et le projet porte précisément sur des droits indivis cédés à titre onéreux.",
     "La conservation d’une quote-part par l’autre sœur rend l’opération extérieure au droit de préemption.",
     "Il fallait notifier le projet à la sœur dans les formes prévues.",
     "Le vendeur pouvait passer outre toute notification parce qu’il cédait seulement ses droits."
    ]
   },
   {
    "id": "compromis",
    "options": [
     "La fraction et le prix sont fixés et la réitération ne conditionne pas le consentement des signataires.",
     "Le seul intitulé « compromis » maintient un droit de retrait discrétionnaire jusqu’au notaire.",
     "Entre signataires, l’absence de réitération ne suffit pas à nier l’accord, sous réserve des droits de la coïndivisaire.",
     "Les droits de la coïndivisaire n’ont pas à être examinés avant l’acte authentique puisque le compromis serait sans effet."
    ]
   }
  ]
 },
 {
  "title": "Le panier de cartouches",
  "pages": "25–31 et 53–55",
  "facts": "Une consommatrice choisit quatre cartouches à 35 € pièce. Le site l’engage immédiatement en débitant sa carte dès le choix de la quantité, sans écran de vérification ni possibilité de correction avant confirmation. Il envoie le récapitulatif après le débit. Le vendeur affirme que le prix total est parfaitement calculable et que cela valide tout le parcours. Apprécie les deux questions séparément.",
  "issues": [
   {
    "id": "prix",
    "options": [
     "Quatre unités à 35 € permettent de calculer 140 € sans accord futur.",
     "Le prix serait indéterminable du seul fait que le total est transmis par courriel après le débit.",
     "Le grief tiré d’un prix impossible à déterminer n’est pas fondé sur ces faits.",
     "La cliente doit renégocier le montant des quatre unités avec le vendeur."
    ]
   },
   {
    "id": "web",
    "options": [
     "Le parcours supprime la vérification et la correction avant l’engagement définitif.",
     "Le courriel récapitulatif après débit donne à la cliente la vérification préalable requise.",
     "Le calcul possible du prix ne suffit pas à établir une conclusion électronique valable.",
     "Le vendeur peut opposer ce parcours comme régulièrement confirmé au seul motif que 140 € étaient calculables."
    ]
   }
  ]
 },
 {
  "title": "L’entrepôt et le pacte ignoré",
  "pages": "34–35 et 44–46",
  "facts": "Une entreprise a promis une priorité d’achat à un voisin. Elle vend l’entrepôt à un tiers qui connaît le pacte mais ignore, au jour de la vente, que le voisin veut l’exercer. Par ailleurs, pour obtenir le consentement du tiers, elle lui présente un faux diagnostic attestant l’absence de pollution. Il prouve qu’il aurait refusé d’acquérir. Le voisin veut être substitué et le tiers veut faire annuler. Examine leurs situations propres.",
  "issues": [
   {
    "id": "preference",
    "options": [
     "La connaissance du pacte est acquise mais l’intention du voisin était inconnue du tiers au jour de la vente.",
     "La demande judiciaire du voisin prouve rétroactivement que le tiers connaissait son intention.",
     "Le voisin ne peut obtenir sa substitution sur ces faits, même s’il peut agir contre le promettant en réparation.",
     "Le tiers doit céder sa place au voisin du seul fait qu’il connaissait le pacte."
    ]
   },
   {
    "id": "dol",
    "options": [
     "Le diagnostic falsifié concerne l’état du sol et a déterminé l’engagement du tiers.",
     "Le tiers connaissait le pacte, ce qui prive de tout effet le mensonge sur la pollution.",
     "Le tiers peut demander l’annulation pour dol indépendamment de la demande du voisin.",
     "Le tiers doit obtenir la substitution du voisin avant de pouvoir agir pour dol."
    ]
   }
  ]
 },
 {
  "title": "L’engagement du collectionneur",
  "pages": "35–40 et 59–62",
  "facts": "Par une promesse valable, un collectionneur donne jusqu’au 20 mai pour acheter une montre numérotée à 8 000 €. Le 10 mai il tente de retirer sa promesse. Le bénéficiaire exerce régulièrement son option le 12. Les parties n’ont différé ni la propriété ni les risques. Le 13, avant l’échéance de livraison et sans mise en demeure ni faute, la montre est détruite par la foudre. Distingue la date de la vente du moment du sinistre.",
  "issues": [
   {
    "id": "option",
    "options": [
     "La levée du 12 intervient dans le délai d’une promesse valable malgré le courrier du 10.",
     "La notification du 10 transforme l’option du 12 en simple offre d’achat.",
     "La vente se forme le 12 mai.",
     "La vente ne pouvait plus se former après le courrier du 10."
    ]
   },
   {
    "id": "risques",
    "options": [
     "La montre identifiée était vendue avant le sinistre et aucune exception au transfert des risques n’est donnée.",
     "L’absence de remise avant l’orage suffit à laisser la perte fortuite au vendeur.",
     "La perte fortuite du 13 est supportée par l’acquéreur.",
     "La foudre libère l’acheteur du prix au motif que la montre était encore chez le vendeur."
    ]
   }
  ]
 },
 {
  "title": "Le studio grevé de passage",
  "pages": "57–59 et 96–101",
  "facts": "Un studio est cédé de gré à gré pour 72 000 €. Sa valeur réelle, servitude comprise, était de 180 000 € à la vente. Un passage souterrain non apparent et non déclaré empêche l’installation promise au projet de l’acheteuse, qui établit qu’elle n’aurait pas acheté. Aucune garantie n’est exclue. Le vendeur invoque la lésion et l’acheteuse demande une indemnité pour la charge. Examine si chacun dispose d’un fondement, sans cumuler les indemnisations.",
  "issues": [
   {
    "id": "lesion",
    "options": [
     "La perte est de 108 000 €, supérieure à sept douzièmes de 180 000 €, soit 105 000 €.",
     "Il faut comparer 72 000 € à sept douzièmes de 72 000 € pour calculer la perte du vendeur.",
     "Le seuil de lésion est franchi et le vendeur peut demander la rescision.",
     "Le vendeur est exclu de l’action parce qu’il a perçu plus d’un tiers de la valeur."
    ]
   },
   {
    "id": "servitude",
    "options": [
     "La charge non déclarée était non apparente et assez importante pour déterminer le refus d’acquérir.",
     "L’acheteuse doit avoir perdu la totalité de son titre pour invoquer la servitude.",
     "L’acheteuse dispose en principe d’une demande d’indemnité fondée sur la servitude.",
     "La seule existence d’une demande du vendeur fait disparaître tout fondement relatif à la servitude."
    ]
   }
  ]
 },
 {
  "title": "Le local et les frais de notaire",
  "pages": "36–41 et 123",
  "facts": "Deux partenaires signent un compromis de vente immobilière au prix ferme de 210 000 €. Le texte constate leurs consentements réciproques, prévoit le passage chez le notaire pour la publicité et stipule expressément un prix « acte en main », le vendeur assumant tous les frais d’acte. Le vendeur reproche à l’acheteur de ne pas avoir enregistré le compromis comme une promesse unilatérale et réclame les frais.",
  "issues": [
   {
    "id": "compromis",
    "options": [
     "Les deux signatures expriment ici deux engagements réciproques et le prix est définitivement arrêté.",
     "Tout avant-contrat immobilier est unilatéral jusqu’au passage chez le notaire.",
     "La formalité propre à la promesse unilatérale sous signature privée ne frappe pas ce compromis à ce titre.",
     "Le compromis est nul faute d’enregistrement dans le délai propre aux promesses unilatérales."
    ]
   },
   {
    "id": "frais",
    "options": [
     "La clause acte en main attribue contractuellement les frais d’acte au vendeur.",
     "L’identité du payeur est impérativement fixée par le Code et insensible à toute clause.",
     "Le vendeur doit supporter les frais convenus.",
     "Le vendeur peut facturer ces frais en supplément des 210 000 €."
    ]
   }
  ]
 },
 {
  "title": "Le stock d’huile et la jauge",
  "pages": "50–54 et 60–62",
  "facts": "Un restaurateur achète 200 litres à prélever dans une cuve de 1 000 litres au tarif de 16 € le litre. Un second restaurant acquiert en bloc tout le contenu d’une autre cuve identifiée pour 5 000 €, quelle que soit sa contenance. Avant soutirage ou jaugeage, une rupture fortuite endommage les deux cuves. Aucun retard, aucune faute ni convention sur les risques. Compare le rôle de la mesure dans chaque contrat.",
  "issues": [
   {
    "id": "mesure",
    "options": [
     "Le premier restaurateur achète une fraction qui devait être mesurée et prélevée dans un stock plus vaste.",
     "Le prix au litre individualisait dès la commande 200 litres matériellement distincts.",
     "Le vendeur supporte la perte relative au premier stock avant mesure.",
     "Le premier restaurateur supporte déjà les risques de sa fraction non prélevée."
    ]
   },
   {
    "id": "bloc",
    "options": [
     "Le second achat vise toute une cuve identifiée pour un prix global indépendant du volume.",
     "Le jaugeage est indispensable pour savoir quelle fraction de la seconde cuve doit être livrée.",
     "La vente en bloc était parfaite avant le jaugeage.",
     "La vente du second lot attendait encore l’individualisation d’une fraction."
    ]
   },
   {
    "id": "risques",
    "options": [
     "Pour la seconde cuve, l’objet individualisé était transféré avant le sinistre sans exception applicable aux risques.",
     "Pour les deux cuves, la seule conservation chez le vendeur excluait le transfert des risques.",
     "Le second restaurant supporte la perte fortuite du lot acheté en bloc.",
     "La rupture fortuite produit nécessairement le même effet pour les deux restaurants."
    ]
   }
  ]
 },
 {
  "title": "Le vélo-cargo à double défaut",
  "pages": "66–70 et 74–85",
  "facts": "Une coursière professionnelle commande pour 4 200 € un vélo-cargo doté d’une batterie contractuellement spécifiée à 750 Wh. À la livraison elle reçoit une 500 Wh. En démontant ensuite le cadre, un expert découvre une fissure interne antérieure et indécelable lors d’un examen normal, rendant le vélo impropre à la circulation. La coursière aimerait garder le vélo. Identifie les deux griefs et le remède attaché au second.",
  "issues": [
   {
    "id": "delivrance",
    "options": [
     "L’écart de capacité ressort de la comparaison directe de la batterie livrée avec le bon de commande.",
     "La batterie fonctionne, ce qui rend sa capacité sans intérêt pour la délivrance.",
     "La coursière peut invoquer la délivrance non conforme pour obtenir la batterie convenue.",
     "La coursière doit prouver que la batterie est dangereuse pour réclamer la capacité promise."
    ]
   },
   {
    "id": "vice",
    "options": [
     "La fissure du cadre est distincte de la capacité promise. Elle était cachée, antérieure et rend la circulation dangereuse.",
     "Tout défaut affectant le vélo doit être traité comme un simple écart de référence de batterie.",
     "La garantie des vices cachés peut être invoquée pour le cadre.",
     "Les caractéristiques du bon de commande excluent toute action pour la fissure."
    ]
   },
   {
    "id": "choix",
    "options": [
     "Le souhait de garder le vélo correspond à la conservation de la chose avec restitution partielle du prix.",
     "L’utilisation professionnelle impose à l’acheteuse de restituer la chose pour agir en garantie.",
     "Elle peut demander une restitution partielle du prix au titre du vice du cadre.",
     "Elle doit renoncer au recours pour le cadre si elle conserve le vélo."
    ]
   }
  ]
 },
 {
  "title": "Le prototype à deux échéances",
  "pages": "42–44 et 118–121",
  "facts": "Un atelier accepte d’acheter un prototype sous réserve d’un essai de huit heures sans surchauffe. Le contrat fixe le paiement à dix jours après un essai concluant. Le procès-verbal unanime atteste huit heures sans incident le 3 juin. Le vendeur réclame le prix le soir même et l’acheteur soutient qu’en l’absence de nouvelle signature il pourrait encore renoncer. Les deux prétentions sont-elles justifiées ?",
  "issues": [
   {
    "id": "essai",
    "options": [
     "L’essai répond à un critère objectif précis et le procès-verbal du 3 juin en établit le succès.",
     "La réussite du protocole laisse à l’atelier une faculté discrétionnaire de refuser par simple convenance.",
     "La condition d’essai est accomplie sans nouvelle signature prévue.",
     "Le prototype reste à l’essai jusqu’à une acceptation manuscrite supplémentaire."
    ]
   },
   {
    "id": "paiement",
    "options": [
     "Le délai de dix jours suivant l’essai est une échéance expresse distincte de l’accomplissement de la condition.",
     "L’accomplissement de la condition efface le délai de paiement stipulé.",
     "Le vendeur doit respecter l’échéance convenue pour exiger le prix.",
     "Le vendeur peut exiger le prix le 3 juin du seul fait de l’essai concluant."
    ]
   }
  ]
 }
];
const saleStages = ['Majeure', 'Mineure', 'Conclusion'];

function saleChoices(exercise, stage) {
 return exercise.issues.flatMap(({ id, options }) => {
  const rule = saleRules[id];
  const pair = stage === 0 ? [rule.yes, rule.no] : options.slice((stage - 1) * 2, stage * 2);
  return pair.map((text, i) => ({ key: id + '-' + i, text, ref: rule.ref, correct: i === 0 }));
 });
}

function saleShuffle(items) {
 const order = [...items];
 for (let i = order.length - 1; i > 0; i--) {
  const j = Math.floor(Math.random() * (i + 1));
  [order[i], order[j]] = [order[j], order[i]];
 }
 return order;
}

function saleExact(choices, picked) {
 return choices.every(choice => picked.has(choice.key) === choice.correct);
}

function openVenteCases() {
 const panel = document.getElementById('chapters');
 const sessions = new Map();
 let index = 0;
 function element(parent, tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  parent.append(node);
  return node;
 }
 function button(parent, label, action) {
  const b = element(parent, 'button', label, 'btn');
  b.type = 'button';
  b.onclick = action;
  return b;
 }
 function proposition(parent, text, ref) {
  element(parent, 'span', text+' ');
  element(parent, 'i', '('+ref+')');
 }
 function draw(focus) {
  const exercise = saleExercises[index];
  if (!sessions.has(index)) {
   sessions.set(index, {step:0, choices:saleStages.map((_, s)=>saleShuffle(saleChoices(exercise,s))), picks:saleStages.map(()=>new Set()), errors:[0,0,0]});
  }
  const session = sessions.get(index);
  const step = session.step;
  panel.replaceChildren();
  button(panel,'Tous les chapitres',()=>showSubject('Contrats spéciaux'));
  element(panel,'h2','Cas pratiques de vente');
  const menuLabel = element(panel,'label','Choisir un dossier ');
  const menu = element(menuLabel,'select');
  menu.style.cssText = 'max-width:100%;font:inherit;padding:.4em';
  for (const [i, item] of saleExercises.entries()) menu.add(new Option((i+1)+'. '+item.title,String(i)));
  menu.value = String(index);
  menu.onchange = () => { index = Number(menu.value); draw(true); };
  const narrative = element(panel,'article','','revision-item');
  element(narrative,'h3',exercise.title);
  element(narrative,'p',exercise.facts);
  if (step === saleStages.length) {
   const correction = element(panel,'section','','feedback');
   const heading = element(correction,'h3','Cas résolu · Corrigé du raisonnement');
   heading.tabIndex = -1;
   element(correction,'p',session.errors.filter(n=>n===0).length+' / 3 étapes exactes au premier essai · Cours, p. '+exercise.pages);
   for (const {id,options} of exercise.issues) {
    const rule = saleRules[id];
    const group = element(correction,'article','','revision-item');
    element(group,'h4',rule.ref);
    [rule.yes,options[0],options[2]].forEach((line,i)=>{
     const p = element(group,'p');
     element(p,'strong',saleStages[i]+' — ');
     element(p,'span',line);
    });
    const detail = element(group,'details');
    element(detail,'summary','Pourquoi écarter les autres propositions ?');
    [rule.no,options[1],options[3]].forEach((line,i)=>{
     element(detail,'p',line+' → '+[rule.yes,options[0],options[2]][i]);
    });
   }
   const controls = element(panel,'div','','actions');
   button(controls,'Recommencer ce cas',()=>{ sessions.delete(index); draw(true); });
   if (index+1 < saleExercises.length) button(controls,'Cas suivant',()=>{ index++; draw(true); });
   if(focus) heading.focus();
   return;
  }
  if (step > 0) {
   const reminder = element(panel,'section','','feedback');
   element(reminder,'h3',step === 1 ? 'Ta majeure validée' : 'Ta majeure et ta mineure validées');
   const list = element(reminder,'ol');
   for (const {id,options} of exercise.issues) {
    const item = element(list,'li');
    proposition(item,saleRules[id].yes,saleRules[id].ref);
    if(step === 2) element(item,'p','En l’espèce, '+options[0].charAt(0).toLowerCase()+options[0].slice(1));
   }
  }
  const group = element(panel,'fieldset','','revision-item');
  group.style.minWidth = '0';
  const heading = element(group,'legend',(step+1)+' / 3 · '+saleStages[step]);
  heading.tabIndex = -1;
  element(group,'p',['Coche toutes les règles nécessaires pour résoudre ce dossier.','Pour chaque règle retenue, coche son application exacte aux faits.','Coche toutes les conséquences qui découlent de ta mineure.'][step]);
  const status = document.createElement('p');
  status.setAttribute('role','status');
  status.setAttribute('aria-live','polite');
  for (const choice of session.choices[step]) {
   const label = element(group,'label');
   label.style.cssText = 'display:flex;align-items:baseline;gap:.75em;padding:.65em .35em;cursor:pointer';
   const box = element(label,'input');
   box.type = 'checkbox';
   box.checked = session.picks[step].has(choice.key);
   const body = element(label,'span');
   proposition(body,choice.text,choice.ref);
   box.onchange = () => {
    if (box.checked) session.picks[step].add(choice.key);
    else session.picks[step].delete(choice.key);
    status.textContent = '';
   };
  }
  const validate = button(panel,'Valider '+['ma majeure','ma mineure','ma conclusion'][step],()=>{
   const picked = session.picks[step];
   if(!picked.size) { status.textContent='Sélectionne les propositions que tu retiens.'; return; }
   if(saleExact(session.choices[step],picked)) { session.step++; draw(true); return; }
   session.errors[step]++;
   const extra = session.choices[step].filter(c=>picked.has(c.key)&&!c.correct).length;
   const missing = session.choices[step].filter(c=>!picked.has(c.key)&&c.correct).length;
   status.textContent = 'Étape à reprendre. '+[missing ? 'Réponses exactes oubliées : '+missing : '',extra ? 'Cases à retirer : '+extra : ''].filter(Boolean).join(' · ');
  });
  validate.classList.add('primary');
  panel.append(status);
  if (focus) heading.focus();
 }
 draw(true);
}
