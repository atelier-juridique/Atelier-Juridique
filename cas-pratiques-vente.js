// Cas pratiques construits à partir du cours de contrats spéciaux.
const venteCases = [
 [
  "Qualification du contrat",
  "8–12",
  "Art. 1582 C. civ.",
  "Pour obtenir le vélo de Nina, Paul lui remet sa guitare. Aucun des deux ne doit d’argent. Nina peut-elle présenter l’opération comme une vente ?",
  "La vente suppose un prix en argent.",
  "Tout transfert de propriété à titre onéreux est une vente.",
  "Paul fournit un autre bien en contrepartie du vélo.",
  "La valeur marchande de la guitare constitue un prix stipulé en argent.",
  "Les parties ont conclu un échange.",
  "Nina peut réclamer en plus le prix du vélo."
 ],
 [
  "Liberté de vendre",
  "18–20",
  "Art. L. 121-11 C. conso.",
  "Un libraire refuse de vendre un ouvrage disponible à une cliente qui propose le prix affiché. Il reconnaît agir par pure antipathie. Le refus est-il permis ?",
  "Un professionnel doit justifier d’un motif légitime pour refuser une vente à un consommateur.",
  "Le commerçant choisit librement ses acheteurs dans toutes les ventes au détail.",
  "La cliente accepte les conditions et l’antipathie ne fournit ici aucun motif légitime.",
  "L’absence de paiement préalable suffit à justifier le refus.",
  "Le refus contrevient au Code de la consommation.",
  "Le libraire peut opposer sa seule liberté contractuelle."
 ],
 [
  "Accord et délivrance",
  "25–27",
  "Art. 1583 C. civ.",
  "Deux particuliers signent un accord définitif sur un piano identifié et son prix. La remise et le paiement auront lieu samedi. Le vendeur peut-il encore se désengager librement vendredi ?",
  "La vente est parfaite dès l’accord sur la chose et le prix.",
  "La vente se forme au jour de la remise matérielle du bien.",
  "Les signatures constatent un accord définitif et les parties ont seulement différé l’exécution.",
  "Le report du paiement réserve implicitement une option au vendeur.",
  "Le vendeur est déjà engagé.",
  "Le vendeur peut retirer son accord jusqu’à samedi."
 ],
 [
  "Arrhes",
  "33–34",
  "Art. 1590 C. civ.",
  "Deux particuliers signent une promesse de vente avec faculté de dédit et 300 € expressément qualifiés d’arrhes. Le vendeur les reçoit puis exerce son dédit. Combien doit-il verser ?",
  "Celui qui a reçu les arrhes doit en rendre le double s’il se dédit.",
  "Celui qui se dédit restitue toujours la somme reçue à sa valeur nominale.",
  "Le vendeur a reçu 300 € et prend l’initiative du dédit.",
  "L’acheteur supporte la perte des arrhes même si le vendeur se dédit.",
  "Le vendeur doit verser 600 € au total.",
  "Un remboursement de 300 € suffit."
 ],
 [
  "Pacte de préférence",
  "34–35",
  "Art. 1123 C. civ.",
  "Léa promet à Inès de lui proposer son atelier en priorité. Elle vend à Marc, qui connaît le pacte mais ignore qu’Inès entend s’en prévaloir. Inès peut-elle obtenir sa substitution ?",
  "La substitution exige que le tiers connaisse le pacte et l’intention du bénéficiaire de l’invoquer.",
  "La connaissance du seul pacte suffit à imposer la substitution.",
  "Marc connaît la priorité mais ignore l’intention d’Inès.",
  "La décision d’Inès d’agir après la vente prouve que Marc connaissait son intention.",
  "Inès ne peut obtenir la substitution sur ces faits. Elle peut demander réparation à Léa.",
  "Inès devient propriétaire par simple notification à Marc."
 ],
 [
  "Promesse unilatérale",
  "35–40",
  "Art. 1124 C. civ.",
  "En 2026, un collectionneur consent une option de dix jours sur un tableau à prix fixé. Il se rétracte le troisième jour. Le bénéficiaire lève régulièrement l’option le sixième jour. La vente est-elle formée ?",
  "La révocation pendant le délai d’option laisse au bénéficiaire le pouvoir de former le contrat promis.",
  "La révocation empêche la formation du contrat dès qu’elle précède la levée d’option.",
  "L’option a été exercée dans les dix jours aux conditions prévues.",
  "La révocation du troisième jour a raccourci le délai d’option.",
  "La vente est formée par la levée d’option.",
  "Le bénéficiaire peut seulement réclamer des dommages-intérêts."
 ],
 [
  "Compromis de vente",
  "40–41",
  "Art. 1589 C. civ.",
  "Deux personnes signent un compromis sur un terrain à prix fixé. Elles prévoient une réitération chez le notaire pour publier la vente, sans en faire une condition de leur engagement. L’acheteur se prétend libre.",
  "La promesse synallagmatique vaut vente lorsque chose et prix font l’objet d’un consentement réciproque.",
  "Tout compromis réserve une option jusqu’à l’acte authentique.",
  "Les deux consentements sont acquis et la réitération vise la publicité.",
  "La seule mention du notaire reporte nécessairement le consentement de l’acheteur.",
  "Sous les hypothèses données, l’acheteur est engagé.",
  "L’acheteur dispose d’une faculté contractuelle de dédit jusqu’au rendez-vous."
 ],
 [
  "Condition de financement",
  "43–44",
  "Art. 1304-3 C. civ.",
  "Une vente est conclue sous condition d’un prêt. L’acquéreur reconnaît avoir volontairement empêché son obtention en refusant de transmettre à la banque la dernière pièce indispensable. Peut-il invoquer l’échec de la condition ?",
  "Une condition suspensive est réputée accomplie lorsque celui qui y avait intérêt en a empêché l’accomplissement.",
  "L’absence matérielle du prêt suffit toujours à libérer l’acquéreur.",
  "L’omission délibérée de la pièce a empêché le financement.",
  "La seule absence de décision bancaire rend la conduite de l’acquéreur indifférente.",
  "La condition est réputée accomplie.",
  "L’acquéreur est libéré du seul fait qu’aucun prêt n’a été accordé."
 ],
 [
  "Dol et valeur",
  "44–46",
  "Art. 1112-1 et 1137 C. civ.",
  "Un amateur achète une estampe. Il sait qu’elle vaut probablement plus que le prix demandé et garde son estimation pour lui. Il répond sincèrement aux questions sur ses caractéristiques. Le vendeur invoque un dol.",
  "Le silence d’une partie sur sa propre estimation de la valeur ne constitue pas un dol.",
  "L’acquéreur doit communiquer toute estimation susceptible de modifier le prix.",
  "Le silence porte uniquement sur une appréciation économique personnelle.",
  "L’écart entre le prix et l’estimation établit une dissimulation sur l’authenticité.",
  "Ce seul silence ne justifie pas l’annulation pour dol.",
  "La vente doit être annulée pour réticence dolosive."
 ],
 [
  "Interdiction d’acquérir",
  "46–47",
  "Art. 1596 C. civ.",
  "Chargé par mandat de vendre une collection, Hugo la fait acheter à son profit par un ami qui lui prête son nom. Le mandant découvre le montage. Peut-il contester la vente ?",
  "Le mandataire chargé de vendre ne peut acheter le bien, même par personne interposée.",
  "L’interdiction ne vise que le mandataire qui signe en son propre nom.",
  "L’ami sert de prête-nom au mandataire chargé de cette vente.",
  "La signature de l’ami suffit à écarter tout conflit visé par le texte.",
  "Le mandant peut demander la nullité de la vente.",
  "La vente est à l’abri de toute contestation fondée sur le mandat."
 ],
 [
  "Existence de la chose",
  "48–50",
  "Art. 1601 C. civ.",
  "Deux personnes concluent la vente d’une sculpture déterminée. Elles apprennent ensuite qu’elle avait entièrement brûlé la veille. Le prix reste-t-il dû ?",
  "La vente est nulle si la chose avait totalement péri au moment de la vente.",
  "La perte d’un corps certain pèse toujours sur l’acheteur dès qu’il signe.",
  "La destruction totale précède l’accord, même si elle est découverte plus tard.",
  "La date de la découverte situe juridiquement la perte après la vente.",
  "La vente est nulle et le vendeur ne peut exiger le prix.",
  "L’acheteur doit payer puis agir contre son assureur."
 ],
 [
  "Vente de la chose d’autrui",
  "50–52",
  "Art. 1599 C. civ.",
  "Un locataire vend un violoncelle dont son bailleur est propriétaire. Avant toute remise, l’acheteur découvre la situation. Il veut faire annuler la vente.",
  "La vente de la chose d’autrui ouvre à l’acheteur une action en nullité.",
  "Le défaut de propriété du vendeur relève uniquement des règles du prêt.",
  "Le locataire ne détient aucun droit de propriété sur l’instrument vendu.",
  "La remise initiale au locataire l’a autorisé à vendre pour son propre compte.",
  "L’acheteur peut demander l’annulation.",
  "L’acheteur doit attendre d’être évincé pour contester cette vente."
 ],
 [
  "Détermination de la chose",
  "50–52",
  "Art. 1163 C. civ.",
  "Un atelier commande la totalité des bouteilles d’un lot identifié. Le nombre exact sera établi par comptage, sans nouvel accord. L’absence de chiffre rend-elle la prestation indéterminable ?",
  "Une prestation est déterminable lorsqu’on peut la déduire du contrat sans nouvel accord.",
  "La quantité doit toujours être chiffrée au jour de la signature.",
  "Le lot identifié fixe le périmètre et un comptage suffit.",
  "Le comptage donne au vendeur le pouvoir de choisir librement la quantité.",
  "La désignation du lot suffit ici à déterminer la prestation.",
  "Le contrat exige une nouvelle négociation de la quantité."
 ],
 [
  "Fixation du prix",
  "53–55",
  "Art. 1591 C. civ.",
  "Pour une vente isolée de matériel, l’écrit indique seulement « prix à convenir ensemble après livraison ». Aucun tarif ni autre critère n’est prévu. La vente est-elle parfaite ?",
  "Le prix doit être déterminé ou déterminable sans nouvel accord des parties.",
  "Le juge peut toujours fixer le prix manquant d’une vente isolée.",
  "Le prix dépend entièrement d’une négociation future.",
  "La livraison annoncée fournit par elle-même un barème objectif.",
  "La vente n’est pas parfaite faute d’accord suffisant sur le prix.",
  "La vente est parfaite au prix que le vendeur facturera."
 ],
 [
  "Lésion immobilière",
  "57–59",
  "Art. 1674 C. civ.",
  "Un particulier vend de gré à gré un immeuble pour 90 000 €. Sa valeur au jour de la vente, admise pour l’exercice, est de 240 000 €. Le seuil de lésion est-il franchi ?",
  "Le vendeur d’un immeuble peut demander la rescision si sa lésion dépasse sept douzièmes.",
  "Le seuil porte sur le rapport du prix payé à la valeur et impose un prix supérieur à sept douzièmes.",
  "La perte est de 150 000 €, supérieure aux 140 000 € correspondant à sept douzièmes de la valeur.",
  "La perte se calcule en déduisant sept douzièmes du seul prix payé.",
  "Le seuil est atteint et le vendeur peut demander la rescision.",
  "Seul l’acheteur peut engager l’action."
 ],
 [
  "Individualisation et risques",
  "60–62",
  "Art. 1585 C. civ.",
  "Un négociant vend 100 kg de café à prélever dans son stock et à peser. Avant toute pesée ou individualisation, une inondation fortuite détruit le stock. À qui incombe la perte ?",
  "Dans cette vente au poids, les risques restent au vendeur jusqu’à la pesée.",
  "L’accord sur le prix transfère immédiatement les risques de toute marchandise de genre.",
  "Les 100 kg restent confondus dans le stock du négociant.",
  "La seule indication du poids individualise les grains.",
  "Le vendeur supporte la perte de son stock.",
  "L’acheteur supporte la perte des 100 kg."
 ],
 [
  "Réserve de propriété",
  "61–63 et 122",
  "Art. 2367 C. civ.",
  "Un vendeur livre une machine identifiée avec une clause acceptée qui réserve la propriété jusqu’au paiement intégral. L’entreprise n’a payé que 80 %. À qui appartient la machine ?",
  "La clause de réserve de propriété suspend le transfert jusqu’au paiement complet.",
  "Le transfert intervient proportionnellement aux fractions de prix réglées.",
  "Une fraction du prix reste impayée malgré la remise de la machine.",
  "La détention matérielle et le paiement majoritaire suffisent à lever la réserve.",
  "Le vendeur demeure propriétaire.",
  "L’entreprise possède déjà 80 % du droit de propriété."
 ],
 [
  "Délivrance et accessoires",
  "64–70",
  "Art. 1604 et 1615 C. civ.",
  "Un fabricant livre la machine commandée et conserve la clé spécifique indispensable à sa mise en route. La clé n’a pas fait l’objet d’une ligne de facturation. La délivrance est-elle complète ?",
  "La délivrance comprend les accessoires de la chose vendue.",
  "Seuls les éléments facturés séparément doivent être remis.",
  "La clé est indispensable à l’usage de la machine livrée.",
  "La remise du corps principal suffit même si son utilisation est impossible sans la clé.",
  "L’acheteur peut réclamer la clé au titre de la délivrance.",
  "L’acheteur doit conclure une seconde vente pour obtenir la clé."
 ],
 [
  "Conservation avant délivrance",
  "70–72",
  "Art. 1197 C. civ.",
  "Un vendeur promet de conserver une gravure jusqu’à son enlèvement vendredi. Il la laisse volontairement sous la pluie jeudi. Peut-il se retrancher derrière le transfert de propriété ?",
  "La délivrance oblige à conserver la chose avec les soins d’une personne raisonnable jusqu’à sa remise.",
  "Le transfert de propriété éteint immédiatement toute obligation de garde du vendeur.",
  "Exposer la gravure à la pluie avant sa remise constitue un défaut de soins.",
  "Le dommage survenu après la signature est nécessairement fortuit.",
  "Le vendeur répond de son manquement à la conservation.",
  "La détérioration doit rester intégralement à la charge de l’acheteur."
 ],
 [
  "Défaut ou non-conformité ?",
  "66–70 et 74–77",
  "Art. 1604 et 1641 C. civ.",
  "Un restaurant commande un four de 90 litres en le précisant au contrat. Le vendeur livre un four de 60 litres qui fonctionne parfaitement. Quel fondement retenir pour réclamer le modèle promis ?",
  "La délivrance impose de remettre le bien présentant les caractéristiques convenues.",
  "Toute impossibilité d’utiliser un bien comme prévu relève exclusivement du vice caché.",
  "Le four fonctionne mais sa capacité diverge de la spécification contractuelle.",
  "La différence de capacité établit une panne interne antérieure à la vente.",
  "Le restaurant peut invoquer un manquement à la délivrance conforme.",
  "Le restaurant doit exclusivement agir en garantie des vices cachés."
 ],
 [
  "Vice caché et choix du remède",
  "74–86",
  "Art. 1641, 1644 et 1648 C. civ.",
  "Trois mois après l’achat d’occasion entre particuliers, une expertise révèle une fissure interne antérieure et indécelable qui rend un vélo dangereux à utiliser. L’acheteur agit aussitôt et souhaite le garder. Aucune exclusion de garantie n’est prévue.",
  "L’acheteur qui conserve la chose atteinte d’un vice caché peut demander une réduction du prix.",
  "L’action en garantie impose nécessairement de rendre la chose.",
  "La fissure était antérieure, cachée et suffisamment grave pour compromettre l’usage.",
  "L’ancienneté du vélo rend la fissure juridiquement apparente.",
  "L’acheteur peut garder le vélo et demander restitution d’une partie du prix.",
  "L’acheteur doit choisir entre la restitution du vélo et l’abandon de toute demande."
 ],
 [
  "Clause de non-garantie",
  "89–92",
  "Art. 1643 et 1645 C. civ.",
  "Un vendeur particulier connaît une infiltration grave et invisible. Il vend la maison avec une clause d’exclusion des vices cachés. L’acheteur découvre le défaut et prouve que le vendeur le connaissait. La clause protège-t-elle le vendeur ?",
  "Le vendeur qui connaissait le vice ne peut se prévaloir de la clause de non-garantie.",
  "Une clause expresse protège toujours le vendeur particulier.",
  "La preuve de sa connaissance écarte le bénéfice de l’exclusion.",
  "Sa qualité de particulier rend sa connaissance du vice indifférente.",
  "L’acheteur peut invoquer la garantie malgré la clause.",
  "L’acheteur a définitivement renoncé à la garantie."
 ],
 [
  "Éviction par le vendeur",
  "94–103",
  "Art. 1626 et 1628 C. civ.",
  "Après avoir vendu un terrain, le vendeur en revendique une bande en invoquant un droit qu’il prétend avoir conservé malgré l’acte. Celui-ci exclut toute garantie d’éviction. Peut-il opposer cette clause à l’acheteur pour son propre fait ?",
  "Le vendeur reste tenu de garantir l’éviction qui résulte de son fait personnel.",
  "L’exclusion de garantie couvre nécessairement tous les troubles, quelle que soit leur origine.",
  "La revendication émane du vendeur lui-même.",
  "La revendication est un trouble provenant d’un tiers à la vente.",
  "La clause ne couvre pas cette revendication personnelle.",
  "La clause suffit à dispenser le vendeur de toute garantie."
 ],
 [
  "Garantie de conformité",
  "105–109",
  "Art. L. 217-3, L. 217-7 et L. 217-8 C. conso.",
  "Un particulier achète un lave-linge neuf à un magasin. Au huitième mois, le moteur cesse de fonctionner en usage normal. Le magasin exige que le client prouve d’abord l’existence du défaut à la livraison. Est-ce justifié ?",
  "Pour un bien neuf, le défaut apparu dans les 24 mois est présumé exister à la délivrance, sauf preuve contraire ou incompatibilité de la présomption.",
  "Le consommateur doit toujours faire expertiser le produit à ses frais pour prouver l’antériorité du défaut.",
  "La panne apparaît au huitième mois et rien dans les faits n’écarte la présomption.",
  "Le seul fait que le moteur ait démarré à la livraison renverse la présomption.",
  "Le client peut demander la mise en conformité en bénéficiant de la présomption.",
  "Le magasin peut imposer cette preuve préalable au client."
 ],
 [
  "Sécurité du produit",
  "111–115",
  "Art. 1245, 1245-1 et 1245-3 C. civ.",
  "Une bouilloire explose en usage normal et brûle son utilisateur. Une expertise établit le défaut de sécurité et son lien avec les brûlures. La victime n’a pas acheté elle-même l’appareil. Peut-elle agir contre le producteur ?",
  "Le producteur répond du dommage causé par un défaut de sécurité, même envers une victime sans contrat avec lui.",
  "Seul le cocontractant direct du producteur peut obtenir réparation de ses blessures.",
  "L’expertise relie les blessures au défaut de sécurité de la bouilloire.",
  "L’absence d’achat par la victime rompt à elle seule le lien causal.",
  "La victime peut agir contre le producteur pour son dommage corporel.",
  "La victime doit d’abord se faire céder le contrat de vente."
 ],
 [
  "Paiement du prix",
  "118–121",
  "Art. 1650 et 1651 C. civ.",
  "Deux particuliers vendent et achètent une table. Ils conviennent de la délivrance à Lyon samedi et gardent le silence sur le lieu et le jour du paiement. Quand et où l’acheteur doit-il payer ?",
  "À défaut de stipulation, le prix se paie au lieu et au moment de la délivrance.",
  "L’acheteur dispose automatiquement de trente jours après la délivrance.",
  "La délivrance est fixée à Lyon samedi.",
  "Le silence des parties transforme cette vente en vente à crédit.",
  "L’acheteur doit payer à Lyon samedi.",
  "L’acheteur peut payer trente jours plus tard à son domicile."
 ],
 [
  "Frais de la vente",
  "123",
  "Art. 1593 C. civ.",
  "Un acte de vente garde le silence sur les frais d’acte. L’acheteur veut en faire supporter la moitié au vendeur. Peut-il imposer ce partage ?",
  "Les frais d’acte et autres accessoires à la vente sont en principe à la charge de l’acheteur.",
  "Les frais d’acte se répartissent par moitié entre les signataires.",
  "Aucune stipulation ne modifie la répartition légale.",
  "Le silence des parties vaut accord de partage par moitié.",
  "L’acheteur supporte les frais d’acte.",
  "Le vendeur doit en rembourser la moitié."
 ],
 [
  "Retirement des marchandises",
  "123–124",
  "Art. 1657 C. civ.",
  "Un grossiste tient un lot de fruits à disposition au jour convenu. Malgré le délai de retrait expressément fixé au vendredi soir, l’acheteur ne se présente pas. Le vendeur peut-il se prévaloir de la résolution dès l’expiration du terme ?",
  "Pour les denrées et effets mobiliers, la résolution a lieu de plein droit au profit du vendeur, sans sommation, après le terme convenu pour le retirement.",
  "Le vendeur doit toujours obtenir un jugement préalable pour résoudre la vente de denrées.",
  "Le lot était disponible et le délai exprès de retrait est expiré.",
  "La seule absence de mise en demeure prolonge automatiquement le délai convenu.",
  "Le vendeur peut se prévaloir de la résolution sans sommation.",
  "Le vendeur doit conserver indéfiniment les fruits pour cet acheteur."
 ],
 [
  "Préemption dans l’indivision",
  "21–23",
  "Art. 815-14 C. civ.",
  "Mona souhaite céder sa quote-part indivise à un voisin étranger à l’indivision. Son frère, coïndivisaire, entend acheter aux mêmes conditions. A-t-il une priorité légale ?",
  "Le coïndivisaire bénéficie d’un droit de préemption en cas de cession à titre onéreux à une personne étrangère à l’indivision.",
  "Un coïndivisaire peut seulement retirer le bien après toute vente réalisée.",
  "Le voisin est extérieur à l’indivision et la cession projetée est onéreuse.",
  "La vente ne portant que sur une quote-part, toute préemption est exclue.",
  "Le frère peut préempter dans les formes et délais légaux après notification du projet.",
  "Le frère doit attendre que le voisin ait acheté pour faire une offre."
 ],
 [
  "Commande électronique",
  "31",
  "Art. 1127-2 C. civ.",
  "Sur une boutique en ligne, sélectionner un article valide immédiatement la commande payante, sans écran permettant de vérifier le total ou de corriger la quantité. Un consommateur conteste la formation du contrat.",
  "Le client doit pouvoir vérifier sa commande et son prix total, corriger les erreurs puis confirmer son acceptation définitive.",
  "La sélection d’un article suffit dès que le prix unitaire est affiché.",
  "Le parcours supprime la vérification et la confirmation avant engagement.",
  "Un courriel envoyé après la commande donne rétroactivement la possibilité de la vérifier avant acceptation.",
  "Le professionnel ne peut tenir le contrat pour valablement conclu par ce seul clic.",
  "Le consommateur est lié dès la sélection."
 ],
 [
  "Lettre d’intention",
  "35",
  "Art. 1583 C. civ. pour la formation de la vente",
  "Deux entreprises signent une lettre par laquelle elles s’engagent uniquement à négocier en exclusivité pendant un mois. Elles laissent le prix à négocier. Le propriétaire peut-il déjà exiger le paiement du prix de vente ?",
  "La portée de la lettre dépend des engagements souscrits. La vente suppose un accord sur la chose et le prix.",
  "Toute lettre d’intention signée vaut promesse synallagmatique de vente.",
  "Les signatures portent sur l’exclusivité des discussions et laissent le prix ouvert.",
  "La durée des négociations permet de calculer le prix.",
  "L’exclusivité engage les parties, mais le propriétaire ne peut exiger le prix d’une vente.",
  "Le propriétaire peut facturer le bien dès la signature."
 ],
 [
  "Formalisme de la promesse immobilière",
  "36–37",
  "Art. 1589-2 C. civ.",
  "Une promesse unilatérale de vente immobilière entre particuliers est signée sous seing privé et acceptée le même jour. Elle n’est jamais enregistrée. Le bénéficiaire lève l’option un mois plus tard. Peut-il imposer la vente sur cette base ?",
  "La promesse sous signature privée doit être enregistrée dans les dix jours de son acceptation par le bénéficiaire.",
  "Le délai d’enregistrement commence à courir à la levée d’option.",
  "Le délai courait dès l’acceptation de la promesse et a expiré sans enregistrement.",
  "Le délai n’a pu commencer puisque la vente définitive attendait la levée.",
  "La promesse est nulle et ne permet pas d’imposer la vente.",
  "Le bénéficiaire peut faire enregistrer la promesse dans les dix jours suivant la levée."
 ],
 [
  "Vente à l’essai",
  "42–43",
  "Art. 1588 C. civ.",
  "Un artisan conclut une vente à l’essai sous réserve qu’une presse atteigne une cadence convenue. L’essai loyal montre qu’elle n’y parvient pas. Le vendeur exige néanmoins le prix.",
  "La vente à l’essai est présumée conclue sous condition suspensive.",
  "La vente à l’essai est toujours définitive dès la remise pour test.",
  "La presse échoue au critère objectif fixé par les parties.",
  "L’utilisation pour les besoins du test vaut renonciation à la cadence convenue.",
  "La condition a défailli et le vendeur ne peut exiger le prix.",
  "Le test rend le prix exigible quelle qu’en soit l’issue."
 ],
 [
  "Vente entre professionnels",
  "118–119",
  "Art. L. 441-10 C. com.",
  "Deux professionnels, hors régime sectoriel spécial, conviennent expressément d’un paiement à 45 jours fin de mois à compter de l’émission de la facture. Le délai ne constitue pas un abus manifeste envers le créancier. Cette clause est-elle admise ?",
  "Un délai de 45 jours fin de mois peut être expressément stipulé sous réserve de l’absence d’abus manifeste envers le créancier.",
  "Les professionnels doivent toujours payer exactement trente jours après réception.",
  "La clause est expresse et les faits écartent l’abus manifeste.",
  "La seule mention de la fin du mois caractérise un abus.",
  "Les parties peuvent appliquer le délai convenu.",
  "La clause doit être écartée du seul fait qu’elle prévoit une échéance en fin de mois."
 ]
];

function openVenteCases() {
 const panel = document.getElementById('chapters');
 const labels = ['Majeure', 'Mineure', 'Conclusion'];
 const prompts = ['Quelle règle gouverne la situation ?', 'Quels faits remplissent les conditions de cette règle ?', 'Quelle réponse donner à la question posée ?'];
 const attempts = new Map();
 let index = 0;
 function draw() {
  const [title, pages, article, facts, ...options] = venteCases[index];
  if (!attempts.has(index)) {
   attempts.set(index, { order: labels.map(() => Math.random() < 0.5 ? [0,1] : [1,0]), picks: [], graded: false });
  }
  const attempt = attempts.get(index);
  panel.innerHTML = '<button class="btn" id="case-back">Tous les chapitres</button><h2 tabindex="-1">Cas pratiques de vente</h2><label for="case-menu">Choisir un cas</label> <select id="case-menu" style="max-width:100%;font:inherit;padding:.4em"></select><article class="revision-item"><h3></h3><p></p></article><form></form><div id="case-result" tabindex="-1"></div><div class="actions" id="case-controls"></div>';
  panel.querySelector('#case-back').onclick = () => showSubject('Contrats spéciaux');
  const menu = panel.querySelector('select');
  venteCases.forEach(([name], i) => menu.add(new Option((i+1)+'. '+name, String(i))));
  menu.value = String(index);
  menu.onchange = () => { index = Number(menu.value); draw(); panel.querySelector('select').focus(); };
  panel.querySelector('article h3').textContent = title;
  panel.querySelector('article p').textContent = facts;
  const form = panel.querySelector('form');
  labels.forEach((label, step) => {
   const group = document.createElement('fieldset');
   group.className = 'revision-item';
   group.style.minWidth = '0';
   const legend = document.createElement('legend');
   legend.textContent = label;
   group.append(legend);
   const prompt = document.createElement('p');
   prompt.textContent = prompts[step];
   group.append(prompt);
   for (const option of attempt.order[step]) {
    const choice = document.createElement('label');
    choice.style.cssText = 'display:flex;align-items:baseline;gap:.6em;padding:.5em;cursor:pointer';
    const input = document.createElement('input');
    input.type = 'radio';
    input.required = true;
    input.name = 'vente-step-'+step;
    input.checked = attempt.picks[step] === option;
    input.disabled = attempt.graded;
    input.onchange = () => { attempt.picks[step] = option; };
    choice.append(input, document.createTextNode(options[step*2+option]));
    group.append(choice);
   }
   form.append(group);
  });
  function button(parent, label, action) {
   const b = document.createElement('button');
   b.className = 'btn primary';
   b.type = action ? 'button' : 'submit';
   b.textContent = label;
   if (action) b.onclick = action;
   parent.append(b);
  }
  const result = panel.querySelector('#case-result');
  if (!attempt.graded) {
   button(form, 'Corriger mon raisonnement');
   form.onsubmit = e => { e.preventDefault(); attempt.graded = true; draw(); panel.querySelector('#case-result').focus(); };
   return;
  }
  const score = attempt.picks.filter(x => x === 0).length;
  result.className = 'feedback';
  const heading = document.createElement('h3');
  heading.textContent = 'Corrigé · '+score+' / 3';
  result.append(heading);
  labels.forEach((label, step) => {
   const p = document.createElement('p');
   const strong = document.createElement('strong');
   strong.textContent = label+' · '+(attempt.picks[step] === 0 ? 'Correct' : 'À revoir')+' — ';
   p.append(strong, document.createTextNode(options[step*2]));
   result.append(p);
  });
  const refs = document.createElement('p');
  const cite = document.createElement('i');
  cite.textContent = article;
  refs.append(cite, document.createTextNode(' · Cours, p. '+pages));
  result.append(refs);
  const controls = panel.querySelector('#case-controls');
  button(controls, 'Recommencer ce cas', () => { attempts.delete(index); draw(); panel.querySelector('input').focus(); });
  if (index+1 < venteCases.length) button(controls, 'Cas suivant', () => { index++; draw(); panel.querySelector('h2').focus(); });
 }
 draw();
 panel.querySelector('h2').focus();
}
