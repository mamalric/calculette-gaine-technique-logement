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
   - NF DTU 68.3 P1-1-2, § 7.4.5.1 et § 7.4.5.3 ; arrêté du 31 janvier 1986 modifié, art. 47 et 48 ;
   - NF DTU 60.33 P1-1 (octobre 2007), § 4.3.2.2 ; NF DTU 60.2 P1-1 (octobre 2007), § 5.3.2.2.
   Version 3 (2026-12-05) : la gaine technique de logement ne porte que la VMC, les chutes EU et EV,
   et en option la descente EP et le conduit de fumée ; colonnes d'eau et de chauffage, gaz et
   électricité vont en gaine palière, hors de l'outil ; les trappes sortent de l'outil. */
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
     vmc : nature de la bouche ; appareils : appareils évacués (identifiants du moteur NF DTU 60.11 P2). */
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

  /* Types de logement : nombre de pièces principales (arrêté de 1982) et pièces humides du
     logement entier (débit des WC, ligne de l'avis technique). Valeurs par défaut de l'outil. */
  D.TYPES = {
    T1: { nom: "T1 (studio)", principales: 1, pieces: ["cuisine", "sdbwc"] },
    T2: { nom: "T2",          principales: 2, pieces: ["cuisine", "sdb", "wc"] },
    T3: { nom: "T3",          principales: 3, pieces: ["cuisine", "sdb", "wc"] },
    T4: { nom: "T4",          principales: 4, pieces: ["cuisine", "sdb", "wc", "sde2", "wc2"] },
    T5: { nom: "T5",          principales: 5, pieces: ["cuisine", "sdb", "wc", "sde2", "wc2"] },
    T6: { nom: "T6 et plus",  principales: 6, pieces: ["cuisine", "sdb", "wc", "sde2", "wc2"] }
  };

  /* Encombrement dans la gaine. Écart entre conduits, jeu aux parois, jeu en biseau et isolant VMC
     sont des hypothèses de l'outil, sans texte trouvé (recherches du 2026-12-04 et du 2026-12-05), à
     confirmer par l'équipe et modifiables dans le projet. Rangement en biseau, retenu le
     2026-12-05 : chaque conduit est décalé de ses voisins en largeur et en profondeur, pour que ses
     piquages partent de part et d'autre sans buter sur la colonne d'un autre réseau ; l'axe de
     chaque conduit passe à "biseau" mm au moins du bord de ses voisins. Isolant VMC : aucun texte ne
     l'impose sur un collecteur vertical en volume chauffé (le NF DTU 68.3 P1-1-2 § 7.6.2.1 ne
     l'impose que hors volume chauffé, en maison individuelle) ; il est pris par défaut pour que la
     place donnée à l'architecte soit définitive. Isolant des chutes et de la descente EP (phonique
     ou anti-condensation) : 0 par défaut, à saisir selon l'isolant prescrit. */
  D.ENCOMBREMENT = {
    defauts: { ecart: 20, jeu: 20, biseau: 50, isolantVmc: 25, isolantChutes: 0 },
    source: "valeur par défaut de l'outil, aucun texte trouvé : à confirmer par l'équipe"
  };

  /* Familles d'habitation de l'arrêté du 31 janvier 1986 : la gaine coupe-feu de l'art. 48 vise
     les habitations collectives de la 2e famille et les 3e et 4e familles. */
  D.FAMILLES = {
    "1": { nom: "1re famille" }, "2": { nom: "2e famille" }, "3A": { nom: "3e famille A" },
    "3B": { nom: "3e famille B" }, "4": { nom: "4e famille" }
  };

  /* Textes cités par les prescriptions de la gaine. */
  D.REGLES = {
    fixationEtage: "NF DTU 68.3 P1-1-2 (juin 2013), § 7.4.5.3 : la traversée de dalle n'est pas une fixation, une ou plusieurs fixations par hauteur d'étage",
    coffrage: "arrêté du 31 janvier 1986 modifié, art. 47 : conduits M1, canalisations constamment en charge d'eau M4 et canalisations à passage d'eau intermittent M1, d'au plus 125 mm, admis en coffrage, recoupé à tous les niveaux en matériaux incombustibles",
    gaineCF: "arrêté du 31 janvier 1986 modifié, art. 48 : conduits M2 à M4 en gaine coupe-feu 1/2 h (habitations collectives de 2e famille, 3e et 4e familles), recoupement au plancher haut du sous-sol et des locaux techniques, tous les deux niveaux au moins en 4e famille",
    chuteConstante: "NF DTU 60.11 P2 (août 2013), § 6.2 : diamètre intérieur des colonnes de chute constant sur toute la hauteur",
    chutesGaine: "NF DTU 60.33 P1-1 (octobre 2007), § 4.3.2.2 : chutes en PVC dans une gaine sans accès, assemblées par collage avec manchons de dilatation ; en fonte, NF DTU 60.2 P1-1 (octobre 2007), § 5.3.2.2"
  };

  if (typeof module !== "undefined" && module.exports) module.exports = D;
  else racine.DONNEES_GT = D;
})(typeof window !== "undefined" ? window : this);
