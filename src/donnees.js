/* Calculette Gaine technique logement : valeurs relevées dans les textes de la bibliothèque, avec
   leur source, et hypothèses par défaut de l'outil (signalées comme telles, modifiables).
   Aucune dépendance, aucun DOM : sert à la page (global DONNEES_GT) et à Node (module.exports).
   Textes lus le 2026-12-04 :
   - arrêté du 24 mars 1982 modifié, aération des logements (Arrete-aeration-logements_1982_ADM-1),
     art. 3 et art. 4, tableaux lus sur les pages 3 et 4 du PDF ;
   - NF DTU 68.3 P1-1-1 (juin 2013), § 5.1.8 foisonnement ; NF DTU 68.3 P1-1-2 (juin 2013),
     § 5.1.4, § 5.1.5.1, § 5.1.6.1, § 5.1.7.1, tableau 1 (lu sur la page 9 du texte) ;
   - CPT VMC Hygro / habitat collectif, cahier du CSTB 3827_V1 (juillet 2024), § 3.3.2 à 3.3.4,
     tableaux 3, 4 et 5 ;
   - NF DTU 60.11 P2 (août 2013), tableau 2 (lu sur la page 6 du texte), § 6.2 ;
   - NF DTU 61.1 P2 (juin 2010), § 5.3.3.2.1 ;
   - NF DTU 68.3 P1-1-2, § 7.4.5.1 et § 7.4.5.3 ; arrêté du 31 janvier 1986 modifié, art. 47 et 48. */
(function (racine) {
  "use strict";
  const D = {};

  /* Arrêté du 24 mars 1982 modifié. Index 0 = 1 pièce principale, 4 = 5 et plus (art. 3) ;
     art. 4 : index 0 = 1 pièce principale, 6 = 7 pièces principales. */
  D.ARRETE_1982 = {
    source: "arrêté du 24 mars 1982 modifié relatif à l'aération des logements",
    art3: {
      cuisine:       [75, 90, 105, 120, 135],
      sdb:           [15, 15, 30, 30, 30],   // salle de bains ou de douches commune ou non avec un cabinet d'aisances
      autreSalleEau: [15, 15, 15, 15, 15],
      wcUnique:      [15, 15, 15, 30, 30],
      wcMultiple:    [15, 15, 15, 15, 15]
    },
    // art. 3 : une seule pièce principale, SdB et WC contigus, sortie commune dans le WC
    sortieCommuneT1: 15,
    art4: {
      totalMin:   [35, 60, 75, 90, 105, 120, 135],
      cuisineMin: [20, 30, 45, 45, 45, 45, 45],
      totalModule: [10, 10, 15, 20, 25, 30, 35]   // dispositif qui module automatiquement (autorisation)
    }
  };

  /* VMC collective. Foisonnement : NF DTU 68.3 P1-1-1 § 5.1.8 et CPT 3827_V1 § 3.3.3.1.1,
     tableau 5 (mêmes valeurs) ; k = 1 si la temporisation n'est pas comprise entre 20 et 30 min ;
     pas de foisonnement sur une colonne dont une bouche dessert un appareil à gaz.
     Fuites au droit de chaque bouche : 12 % du débit foisonné Qdf, 5 % avec des accessoires à
     joints de classe C au moins sur tout le réseau (P1-1-2 § 5.1.5.1, CPT § 3.3.4.1).
     Tableau 1 du P1-1-2 : diamètre (mm), débit (m3/h) sous 1 Pa/m, par partie du réseau. */
  D.VMC = {
    foisonnement: [{ nMax: 3, k: 1 }, { nMax: 4, k: 0.8 }, { nMax: 5, k: 0.6 }, { nMax: null, k: 0.5 }],
    fuites: { neuf: 0.12, joints: 0.05 },
    tableau1: {
      terminal:  [[80, 45], [125, 135], [160, 200]],
      colonne:   [[80, 45], [125, 135], [160, 200], [200, 450], [250, 800], [315, 1400], [355, 1800], [400, 2300]],
      principal: [[200, 450], [250, 800], [315, 1400], [355, 1950], [400, 2300], [450, 3080], [500, 4100], [560, 5300], [630, 6750]]
    },
    vitesseMax: { terminal: 4, colonne: 5, principal: 6 },
    // Au-delà de 400 mm, le tableau 1 ne donne plus la partie verticale : diamètres de la série
    // NF EN 1506 (reprise de la Calculette Gaines de ventilation) contrôlés à 5 m/s, avec une alerte.
    serieAuDela: [450, 500, 560, 630, 710, 800]
  };

  /* Matériaux d'évacuation : NF DTU 60.11 P2, tableau 2, diamètre intérieur minimal par DN.
     Pour le cuivre le DN du tableau est le diamètre extérieur (note a : épaisseur de 1 mm) ; pour le
     PVC l'outil retient aussi le DN comme diamètre extérieur (lecture retenue). La fonte a un
     diamètre intérieur égal au DN : son diamètre extérieur n'est pas donné par le texte. */
  D.EVACUATION = {
    exterieurFonteMajoration: 12   // mm ajoutés au DN de la fonte pour l'encombrement : hypothèse, à remplacer par la donnée du fabricant
  };

  /* Pièces humides, équipement et bouche par défaut (hypothèses de l'outil, modifiables).
     vmc : nature de la bouche ; eu/ef : appareils (identifiants des moteurs NF DTU 60.11 P2 et P1-1). */
  D.PIECES = {
    cuisine:  { nom: "Cuisine",               court: "Cuis",   vmc: "cuisine",  appareils: { evier: 1, lavevaisselle: 1 } },
    sdb:      { nom: "Salle de bains",        court: "SdB",    vmc: "sdb",      appareils: { baignoire: 1, lavabo: 1, lavelinge: 1 } },
    sde:      { nom: "Salle d'eau (douche)",  court: "SdE",    vmc: "sdb",      appareils: { douche: 1, lavabo: 1 } },
    sdbwc:    { nom: "Salle de bains + WC",   court: "SdB+WC", vmc: "sdb_wc",   appareils: { douche: 1, lavabo: 1, wc: 1, lavelinge: 1 } },
    wc:       { nom: "WC",                    court: "WC",     vmc: "wc",       appareils: { wc: 1 } },
    wclm:     { nom: "WC + lave-mains",       court: "WC+LM",  vmc: "wc",       appareils: { wc: 1, lavemain: 1 } },
    wc2:      { nom: "Second WC",             court: "WC2",    vmc: "wc",       second: true, appareils: { wc: 1 } },
    sde2:     { nom: "Seconde salle d'eau",   court: "SdE2",   vmc: "salle_eau", second: true, appareils: { douche: 1, lavabo: 1 } },
    cellier:  { nom: "Cellier",               court: "Cel",    vmc: "cellier",  appareils: { lavelinge: 1 } }
  };

  /* Types de logement : nombre de pièces principales (arrêté de 1982), pièces humides du
     logement entier (sert au choix de la ligne de l'avis technique), puissance de chauffage et
     appareils à gaz. Valeurs par défaut de l'outil, à adapter au projet. */
  D.TYPES = {
    T1: { nom: "T1 (studio)", principales: 1, pieces: ["cuisine", "sdbwc"], chauffage: 2000 },
    T2: { nom: "T2",          principales: 2, pieces: ["cuisine", "sdb", "wc"], chauffage: 3000 },
    T3: { nom: "T3",          principales: 3, pieces: ["cuisine", "sdb", "wc"], chauffage: 4000 },
    T4: { nom: "T4",          principales: 4, pieces: ["cuisine", "sdb", "wc", "sde2", "wc2"], chauffage: 5000 },
    T5: { nom: "T5",          principales: 5, pieces: ["cuisine", "sdb", "wc", "sde2", "wc2"], chauffage: 6000 },
    T6: { nom: "T6 et plus",  principales: 6, pieces: ["cuisine", "sdb", "wc", "sde2", "wc2"], chauffage: 7000 }
  };

  /* Encombrement dans la gaine. Écarts, jeux, isolants et épaisseur des cloisons sont des
     hypothèses de l'outil, sans texte trouvé (recherches du 2026-12-04 et du 2026-12-05), à
     confirmer par l'équipe et modifiables dans le projet. Isolant VMC : aucun texte ne l'impose sur
     un collecteur vertical en volume chauffé (le NF DTU 68.3 P1-1-2 § 7.6.2.1 ne l'impose que hors
     volume chauffé, en maison individuelle) ; il est pris par défaut pour que la place donnée à
     l'architecte soit définitive. Cloisons : 5 cm au moins en matériau plein autour du gaz
     (NF DTU 61.1 P5 § 7.1.3) ; EI60 autour de l'électricité (NF C 14-100 § 7.2.1), épaisseur selon
     le produit, 50 mm par défaut. */
  D.ENCOMBREMENT = {
    defauts: { ecart: 20, jeu: 20, piquage: 150, isolantVmc: 25, isolantEcs: 20, isolantBouclage: 20, isolantChauffage: 20, isolantEf: 0, cloison: 50 },
    cloisonGazMin: 50,
    sources: {
      hypothese: "valeur par défaut de l'outil, aucun texte trouvé : à confirmer par l'équipe",
      cloisonGaz: "NF DTU 61.1 P5 (juin 2010), § 7.1.3 : parois de la gaine gaz de 5 cm au moins en matériau plein, 11 cm en matériau creux"
    }
  };

  /* Trappes et portes d'accès. La seule dimension minimale lue est celle des trappes ou panneaux
     d'accès aux raccords démontables des canalisations d'eau : 0,40 m x 0,60 m (NF DTU 60.1 P1-1-1
     § 5.6). Aucun texte lu ne fixe la taille de la trappe au pied d'une gaine VMC (NF DTU 68.3
     P1-1-2 § 7.4.5.1 : elle doit donner accès au bouchon de pied) : l'outil propose la même. */
  D.TRAPPE = { l: 400, h: 600, surface: 0.24,
    source: "NF DTU 60.1 P1-1-1 (décembre 2012), § 5.6 : trappes ou panneaux démontables d'ouverture minimale 0,40 m x 0,60 m" };

  /* Accès. Aucun texte lu ne définit "accessible" pour une gaine : le NF DTU 60.1 P1-1-1 demande
     des organes de manoeuvre facilement accessibles pour leur manipulation et leur remplacement,
     démontables sans dépose des canalisations (§ 4.1), atteints par une trappe ou un panneau d'au
     moins 0,40 m x 0,60 m (§ 5.6) ; il ne chiffre l'accessibilité que pour un vide sanitaire
     (§ 5.5). L'outil la traduit ainsi : les colonnes qui portent des organes à leurs piquages (eau,
     bouclage, chauffage) sont au premier rang, côté trappe, et leurs piquages, vannes et raccords
     tiennent dans une bande réservée entre elles et la façade, face à la trappe (profondeur saisie,
     sans texte). VMC et fumées ne s'entretiennent qu'à des niveaux donnés (pied, panneaux,
     ramonage) ; chutes et EP sont admises en gaine sans accès. */
  D.ACCES = {
    reseaux: {
      ef: { face: true, source: "NF DTU 60.1 P1-1-1 (décembre 2012), § 5.6 et 6.4.1 ; NF EN 806-2 (novembre 2005), § 7.1 et 7.2 : raccords démontables accessibles, vannes d'arrêt facilement accessibles, chaque étage et chaque logement isolable" },
      ecs: { face: true, source: "NF DTU 60.1 P1-1-1, § 5.6 et 6.4.1 ; NF EN 806-2, § 7.1 et 7.2" },
      bouclage: { face: true, source: "NF DTU 60.1 P1-1-1, § 5.6 et 6.4.3 : raccords démontables et purgeurs facilement accessibles" },
      chauffage: { face: true, source: "NF EN 14336 (juin 2025), § 4.5.3 : un composant inaccessible ne doit demander aucune maintenance ; § 4.5.5 : organes de régulation et instruments de mesure accessibles" },
      vmc: { face: false, source: "NF DTU 68.3 P1-1-1 (juin 2013), § 6.4.2, et NF EN 12097 (2006), § 4.2.2 et 4.4 : panneaux d'accès sur le conduit, à libre accès, aux niveaux voulus ; NF DTU 68.3 P1-1-2, § 7.4.5.1 : trappe au pied" },
      fumees: { face: false, source: "NF DTU 24.1 P1-1-1 (septembre 2020), § 5.4.4.1.2 : trappe ou tampon de ramonage au pied du conduit" },
      eu: { face: false, source: "NF DTU 60.33 P1-1 (octobre 2007), § 4.3.2.2 : PVC en gaine sans accès, assemblé par collage avec manchons de dilatation ; NF DTU 60.2 P1-1 (octobre 2007), § 5.3.2.2 : fonte en gaine inaccessible" },
      ev: { face: false, source: "NF DTU 60.33 P1-1, § 4.3.2.2 ; NF DTU 60.2 P1-1, § 5.3.2.2" },
      ep: { face: false, source: "NF DTU 60.33 P1-1, § 4.3.2.2 ; NF DTU 60.2 P1-1, § 5.3.2.2" }
    },
    // panneaux d'accès du conduit VMC : aucun point à plus de 7,5 m de conduit d'un panneau
    // (donc 15 m au plus entre deux panneaux), un en tête de colonne montante (note) ; ouverture
    // ovale ou rectangulaire minimale selon le diamètre (tableau 1)
    panneauxVmc: { distance: 7.5, ouvertures: [{ dMax: 199, a: 180, b: 80 }, { dMax: 315, a: 200, b: 100 }, { dMax: 500, a: 300, b: 200 }, { dMax: 1e9, a: 400, b: 300 }],
      source: "NF EN 12097 (2006), § 4.4 et tableau 1, rendue obligatoire en habitat collectif par le NF DTU 68.3 P1-1-1 (juin 2013), § 6.4.2" }
  };

  /* Gaine de colonne électrique : NF C 14-100 (juillet 2021), § 7.3.2.3 et tableau 18. l = largeur
     utile minimale L1 (mm), porte = largeur minimale de la porte (mm) ; profondeur utile 300 mm au
     moins derrière le contre-parement de la porte. */
  D.ELEC = {
    profondeur: 300,
    capacites: {
      "200": { nom: "Colonne 200 A sans branchement à puissance surveillée", l: 600, porte: 630 },
      "200ps": { nom: "Colonne 200 A avec branchement à puissance surveillée non raccordé à la colonne", l: 1130, porte: 1160 },
      "400": { nom: "Colonne 400 A sans branchement à puissance surveillée", l: 1030, porte: 1060 },
      "400ps": { nom: "Colonne 400 A avec branchement à puissance surveillée", l: 1430, porte: 1460 }
    },
    source: "NF C 14-100 (juillet 2021), § 7.3.2.3, tableau 18"
  };

  /* Familles d'habitation de l'arrêté du 31 janvier 1986 : la gaine coupe-feu de l'art. 48 vise
     les habitations collectives de la 2e famille et les 3e et 4e familles. */
  D.FAMILLES = {
    "1": { nom: "1re famille" }, "2": { nom: "2e famille" }, "3A": { nom: "3e famille A" },
    "3B": { nom: "3e famille B" }, "4": { nom: "4e famille" }
  };

  /* Bouclage ECS : classes d'isolation (k maxi en W/(m.K) = a x d + b, d diamètre extérieur du
     tube nu en m) et tubes de retour cuivre (di, de, débit à 0,2 m/s, débit à la vitesse
     maximale de 0,3 m/s, L/h), repris de la Calculette ECS et Bouclage : guide COSTIC 2021 [B1],
     annexe 1 et figure 45 p. 55 ; méthode des pertes p. 57 à 60. */
  D.BOUCLAGE = {
    source: "guide COSTIC 2021, repris de la Calculette ECS et Bouclage",
    classes: { 1: { a: 3.3, b: 0.22 }, 2: { a: 2.6, b: 0.20 }, 3: { a: 2.0, b: 0.18 }, 4: { a: 1.5, b: 0.16 }, 5: { a: 1.1, b: 0.14 }, 6: { a: 0.8, b: 0.12 } },
    retourCuivre: [
      { di: 12, de: 14, q02: 85, qmax: 120 }, { di: 13, de: 15, q02: 100, qmax: 140 }, { di: 14, de: 16, q02: 115, qmax: 165 },
      { di: 16, de: 18, q02: 145, qmax: 215 }, { di: 20, de: 22, q02: 230, qmax: 335 }, { di: 26, de: 28, q02: 385, qmax: 570 },
      { di: 33, de: 35, q02: 620, qmax: 920 }, { di: 38, de: 40, q02: 820, qmax: 1220 }, { di: 40, de: 42, q02: 905, qmax: 1355 },
      { di: 51, de: 54, q02: 1475, qmax: 2205 }, { di: 60, de: 64, q02: 2040, qmax: 3050 }]
  };

  /* Textes cités par les contrôles de la gaine. */
  D.REGLES = {
    trappePied: "NF DTU 68.3 P1-1-2 (juin 2013), § 7.4.5.1 : trappe de visite accessible au pied de chaque gaine contenant un conduit collecteur vertical, munie de joints et conforme à la réglementation incendie, accessible depuis les parties communes ou à défaut les parties privatives",
    fixationEtage: "NF DTU 68.3 P1-1-2, § 7.4.5.3 : la traversée de dalle n'est pas une fixation, une ou plusieurs fixations par hauteur d'étage",
    coffrage: "arrêté du 31 janvier 1986 modifié, art. 47 : conduits M1, canalisations constamment en charge d'eau M4 et canalisations à passage d'eau intermittent M1, d'au plus 125 mm, admis en coffrage, recoupé à tous les niveaux en matériaux incombustibles",
    gaineCF: "arrêté du 31 janvier 1986 modifié, art. 48 : conduits M2 à M4 en gaine coupe-feu 1/2 h (habitations collectives de 2e famille, 3e et 4e familles), trappes CF 1/4 h sous 0,25 m², 1/2 h au-delà (1/4 h si recoupement A1 à tous les niveaux), recoupement au plancher haut du sous-sol et des locaux techniques, tous les deux niveaux au moins en 4e famille",
    chuteConstante: "NF DTU 60.11 P2 (août 2013), § 6.2 : diamètre intérieur des colonnes de chute constant sur toute la hauteur",
    gaz: "NF DTU 61.1 P3 (juin 2010), § 4.3.1.2.1, et P5, § 7.2.1 : conduite montante de gaz dans une gaine réservée aux installations de gaz ; parois de 5 cm au moins en matériau plein (P5 § 7.1.3) ; visitable depuis les parties communes là où elle contient des accessoires, portes et trappes à verrouillage automatique par clé amovible (§ 7.1.4) ; ventilée : 100 cm² en partie basse, 100 cm² à chaque traversée de plancher, 150 cm² en toiture (§ 7.2.3.1)",
    elec: "NF C 14-100 (juillet 2021), § 7.1, 7.2.1 et 7.3.2 : colonne électrique dans une gaine réservée, séparée des gaines de fluides par une cloison EI60 (ou carreaux de plâtre, briques enduites, béton) avec sa propre porte, accessible depuis les parties communes intérieures ; profondeur utile de 30 cm au moins, largeur selon le tableau 18 ; 70 cm libres devant la porte, seuil de 5 à 10 cm ; gaines de chauffage isolées pour que la gaine électrique reste à 30 °C au plus",
    trappeEau: "NF DTU 60.1 P1-1-1 (décembre 2012), § 5.6 : canalisations d'eau en gaine verticale accessible pour la maintenance, raccords démontables accessibles par trappe ou panneau démontable de 0,40 m x 0,60 m au moins ; § 6.4.1 : vannes et robinets d'arrêt facilement accessibles ; § 6.4.3 : purgeurs accessibles aux points hauts des colonnes",
    trappeChute: "NF DTU 60.1 P1-1-2 (décembre 2012), § 5.3 : raccords démontables des évacuations accessibles (trappe ou panneau démontable) ; en gaine sans accès, PVC assemblé par collage et manchons de dilatation seulement (NF DTU 60.33 P1-1, octobre 2007, § 4.3.2.2)",
    trappeCF: "arrêté du 31 janvier 1986 modifié, art. 48 : dans une gaine coupe-feu, une trappe de 0,40 m x 0,60 m (0,24 m², sous 0,25 m²) est coupe-feu 1/4 h"
  };

  if (typeof module !== "undefined" && module.exports) module.exports = D;
  else racine.DONNEES_GT = D;
})(typeof window !== "undefined" ? window : this);
