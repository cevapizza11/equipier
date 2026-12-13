// =====================================================================
// LIVRET D'ACCUEIL — contenu par défaut (Moule & Smile)
// Utilisé tant que le gérant n'a pas enregistré sa propre version
// (Recrutement › Réglages › Livret d'accueil). Version enregistrée = Firestore livret/contenu.
// Format du texte : paragraphes séparés par une ligne vide, « - » pour une puce, **gras**.
// =====================================================================
window.LIVRET_DEFAUT = {
  version: 1,
  sections: [
    { id: 'bienvenue', groupe: 'livret', icone: '👋', titre: 'Bienvenue dans l\'équipe',
      texte: `Merci de nous rejoindre pour la saison ! Ce livret t'explique comment on travaille chez Moule & Smile. Pose toutes tes questions : il n'y a pas de question bête.

**Le concept** : moules-frites à volonté à 19,90 €, face à la mer. Les clients commandent sur l'appli avec le QR code de leur table, récupèrent moules et frites aux comptoirs, et on leur apporte boissons et desserts à table. Frites fraîches, jamais surgelées ; moules cuites à la minute.

**Notre état d'esprit** : le sourire (c'est dans le nom), la rapidité et la propreté. Un client qui attend devant un comptoir vide, c'est un client perdu.

**La saison** : de mars à octobre, 11h30 – 23h en service continu, avec deux gros rushs (12h – 14h30 et 19h – 23h).` },

    { id: 'contacts', groupe: 'livret', icone: '📞', titre: 'Le restaurant et les contacts',
      texte: `- **Restaurant** : Moule & Smile, 1 boulevard de la Douane, 11560 Saint-Pierre-la-Mer
- **Employeur** : SAS La Marmite Bleue, 83 avenue Jean Camp, 11100 Narbonne
- **Gérant** : Thomas MARTIN — 06 63 09 74 82
- **Ouverture** : mars du vendredi au dimanche ; avril et octobre du mercredi au dimanche ; mai à septembre tous les jours
- **Urgences** : 15 SAMU · 18 pompiers · 17 police · 112

En cas d'absence ou de retard, tu préviens **Thomas par appel** (pas seulement par message).` },

    { id: 'poste', groupe: 'livret', icone: '🦪', titre: 'Ton poste et le service',
      texte: `Chaque service compte 2 personnes aux moules, 2 aux frites, 2 au bar et 3 en salle. Le planning te dit où tu es ; tout le monde est polyvalent.

- **Moules** : cuisson vapeur des cocottes, sauces, service au comptoir. Pas de cocotte sans recharge commandée dans l'appli.
- **Frites** : friteuses, cuisson, service au comptoir, contrôle de l'huile.
- **Bar** : bières, cocktails, boissons apportées à table.
- **Salle** : accueil, desserts et glaces apportés à table, débarrassage, propreté des tables et des toilettes.
- **Plonge** : à tour de rôle dans la journée ; une personne fixe à la fermeture.

- **Talkies** : messages courts et calmes, jamais devant un client.
- **Comptoirs** : jamais vides pendant le service ; tu préviens ton collègue si tu t'absentes une minute.
- **Clients** : bonjour, sourire, aide sur l'appli. Un problème → tu appelles Thomas, tu ne t'énerves jamais.` },

    { id: 'horaires', groupe: 'livret', icone: '⏱️', titre: 'Horaires, pointage, pauses et repas',
      texte: `- **Planning** : dans cette appli (Mes horaires), au moins 7 jours à l'avance. Un échange se fait avec la tuile « Échange de créneau », jamais entre vous seuls.
- **Pointeuse** : sur la tablette du restaurant, avec ton code à 4 chiffres. Tu pointes ton arrivée en tenue, tes pauses, ta reprise et ta sortie. Ton code est personnel : on ne pointe jamais pour un collègue.
- **Oubli de pointage** : tu le signales le jour même à Thomas.
- **Pauses** : au moins 20 minutes dès 6 h de travail (30 minutes dès 4 h 30 pour les moins de 18 ans), hors rush, quand Thomas te le dit.
- **Repas** : sur place pendant ton service, au moment prévu, hors de la vue des clients. Il apparaît sur ta fiche de paie (avantage en nature).
- **Repos** : au moins 11 h entre deux journées (12 h pour les moins de 18 ans) et 2 jours de repos par semaine.` },

    { id: 'tenue', groupe: 'livret', icone: '👕', titre: 'Tenue et présentation',
      texte: `Ta tenue Moule & Smile (t-shirts, casquette, tablier) t'est remise le premier jour contre un bon signé. Elle est gratuite, reste au restaurant et se rend propre en fin de contrat.

- T-shirt propre à chaque service, casquette en cuisine et aux comptoirs.
- Pantalon ou short noir propre, chaussures fermées antidérapantes (pas de tongs).
- Cheveux attachés, ongles courts sans vernis.
- Pas de bijoux aux mains et aux poignets en cuisine et aux comptoirs.
- Tu te changes au vestiaire avant de pointer.` },

    { id: 'regles', groupe: 'livret', icone: '📏', titre: 'Les règles de la maison',
      texte: `- **Téléphone** : au vestiaire ou en silencieux dans ta poche. Jamais aux comptoirs ni devant les clients ; tu le consultes en pause.
- **Cigarette / vape** : seulement en pause, à l'endroit prévu, hors de la vue des clients. Lavage des mains au retour.
- **Retard** : tu préviens Thomas par appel avant ton heure de prise de poste.
- **Absence** : tu préviens Thomas le plus tôt possible, avant ta prise de poste ; ton arrêt maladie se dépose sous 48 h (tuile Administratif). Une absence sans prévenir est une faute.
- **Alcool** : interdit pendant le service, y compris en pause. Moins de 18 ans : jamais de service d'alcool.
- **Nourriture et boissons** : repas du personnel aux moments prévus ; le reste se demande à Thomas.
- **Caisse** : seules les personnes désignées encaissent ; tout écart se signale tout de suite.
- **Réseaux sociaux** : pas de photo des clients ni des coulisses publiée sans l'accord de Thomas.
- **Respect** : aucune insulte, moquerie ou geste déplacé envers un collègue ou un client.` },

    { id: 'securite', groupe: 'livret', icone: '🧯', titre: 'Sécurité',
      texte: `Le responsable sécurité est Thomas MARTIN. Les plans d'évacuation sont affichés (salle, entrée, cuisine, vestiaires) : repère les sorties et les extincteurs dès ton premier jour.

- **Friteuses** : huile à environ 175 °C. Jamais d'eau dans l'huile. Feu d'huile : couper le courant, couvrir avec la couverture anti-feu, jamais d'eau.
- **Vapeur** : ouvre les cuiseurs sur le côté, gants pour sortir les bacs.
- **Sol** : tout liquide renversé s'essuie tout de suite.
- **Coquilles et verre cassés** : dans un bac à part, jamais à la main dans un sac.
- **Produits d'entretien** : jamais mélangés, dans leur flacon d'origine, loin des aliments.
- **Accident** : préviens Thomas, appelle le 15 si besoin ; trousse de secours en cuisine ; tout accident se déclare le jour même.
- **Incendie** : alerte, fais sortir les clients, appelle le 18, rassemblement devant le restaurant.
- **Moins de 18 ans** : 8 h par jour et 35 h par semaine maximum, pas d'alcool, pas de nettoyage des friteuses chaudes.` },

    { id: 'paie', groupe: 'livret', icone: '💶', titre: 'Paie, congés, médecine du travail',
      texte: `- **Paie** : virement chaque mois. Les heures viennent de la pointeuse : vérifie tes pointages.
- **Heures supplémentaires** : seulement à la demande de Thomas, payées avec leur majoration.
- **Congés payés** : 2,5 jours par mois travaillé ; en CDD, ils sont payés en fin de contrat (10 % du brut).
- **1er mai** travaillé : payé double.
- **Mutuelle** : obligatoire, sauf dispense justifiée.
- **Médecine du travail** : tu seras convoqué à une visite (avant de commencer si tu as moins de 18 ans) ; elle compte comme du temps de travail.` },

    { id: 'hyg-mains', groupe: 'hygiene', icone: '🧼', titre: 'Hygiène : mains, tenue, santé',
      texte: `**Lave-toi les mains** (30 secondes, savon, essuie-mains jetable) :
- à la prise de poste et au retour de pause ;
- après les toilettes, une cigarette, le téléphone ;
- après des déchets, des coquilles, de la vaisselle sale ou de l'argent ;
- en passant d'un produit cru à un produit cuit.

Les gants ne remplacent pas le lavage. **Malade** (diarrhée, vomissements, fièvre, plaie infectée aux mains) → tu préviens Thomas **avant** de venir. Une coupure se couvre d'un pansement bleu et d'un gant.` },

    { id: 'hyg-temp', groupe: 'hygiene', icone: '🌡️', titre: 'Hygiène : les températures',
      texte: `- **Produits frais** (frites fraîches, sauces, crème) : 0 à +4 °C
- **Moules vivantes** : au frais, jamais dans l'eau ni sous film
- **Surgelés** : –18 °C ou moins ; un produit décongelé ne se recongèle jamais
- **Maintien au chaud** : +63 °C ou plus
- **Refroidissement** d'un plat cuit : de +63 °C à moins de +10 °C en moins de 2 h
- **Huile de friture** : environ 175 °C, jamais plus de 180 °C

Une alerte ou une température anormale → tu préviens Thomas tout de suite. Les portes de chambre froide restent fermées.` },

    { id: 'hyg-moules', groupe: 'hygiene', icone: '🦪', titre: 'Hygiène : les moules',
      texte: `Une moule doit être **vivante jusqu'à la cuisson**.

- Au frais, dans leur sac ou un bac percé, sous un linge humide ; jamais dans l'eau douce, jamais sous film.
- On garde l'étiquette sanitaire 60 jours (photo dans l'appli HACCP).
- Avant cuisson : on jette les moules cassées et celles qui restent ouvertes quand on tape dessus.
- Après cuisson : une moule restée fermée se jette.
- Jamais de moules cuites resservies d'un service à l'autre.` },

    { id: 'hyg-frites', groupe: 'hygiene', icone: '🍟', titre: 'Hygiène : friture et allergènes',
      texte: `- Huile contrôlée chaque jour au testeur, notée dans l'appli HACCP ; changée dès que la limite est dépassée ou si elle est foncée, mousseuse ou sent mauvais.
- Filtration toutes les 10 cuissons environ et après chaque rush.
- **Le poisson a sa propre friteuse** (fish & chips, nuggets, calamars) : c'est un allergène.

**Allergènes** : 14 allergènes majeurs, dont chez nous mollusques (moules), poisson, gluten, lait, œufs, moutarde, céleri, sulfites (vin), arachides et fruits à coque (toppings). Un client allergique → tu ne réponds jamais « je pense que ça va » : tableau des allergènes ou Thomas.` },

    { id: 'hyg-dlc', groupe: 'hygiene', icone: '🏷️', titre: 'Hygiène : DLC, nettoyage, HACCP',
      texte: `- Tout produit ouvert ou préparé porte une **étiquette imprimée** (appli Étiquettes). Pas d'étiquette ou DLC dépassée = produit jeté.
- Livraisons : températures, emballages, DLC contrôlés et notés dans l'appli HACCP (Réception).
- Rangement : le plus ancien devant, cru en bas, rien au sol.
- Nettoyage : nettoyer, rincer, désinfecter, laisser sécher ; validé dans l'appli HACCP (Nettoyage).
- Trace de nuisibles → tu préviens Thomas.

**Dans le doute, on jette et on prévient Thomas.**` }
  ]
};
