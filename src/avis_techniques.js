/* Avis techniques de VMC simple flux hygroréglable pour l'habitat collectif : débits de
   dimensionnement par bouche (Qmini, Qmf, QMf) relevés dans leur annexe, page par page.
   Fichier généré par tests/assembler_avis.py depuis docs/releves/*.json : ne pas le modifier
   à la main. */
(function (racine) {
  "use strict";
  const A = {
 "liste": [
  {
   "fichier": "ATec-14.5-17-2267-V7-ALDES-AERECO-BAHIA-collective_2026_UKCZ-7",
   "reference": "14.5/17-2267_V7",
   "procede": "BAHIA solution collective",
   "titulaire": "Aldes ; Aereco",
   "validite": {
    "du": "2026-03-09",
    "au": "2032-06-30"
   },
   "domaine": "Logements d'habitation en habitat collectif, cuisine fermée ou ouverte sur le séjour, installations de ventilation neuves (réseau entièrement neuf) ou avec réutilisation de conduits circulaires métalliques ; local poubelle raccordé non visé (§ 1.1.2.1).",
   "collectif": true,
   "methode": "§ 2.3.2.1.1 : débit minimal (Qmin-INST) et débit maximal foisonné (Qmaxfois-INST) de l'installation calculés selon les § 3.3.2 et 3.3.3 du CPT VMC Hygro / habitat collectif, à partir de Qmini-BE, Qmf et QMf par bouche donnés en annexe B (B.1 débits minimaux, B.2 débits maximaux) ; § 2.3.2.1.2 : colonnes qui se réunissent traitées comme des colonnes distinctes ; § 2.3.2.2 : fuites selon le § 3.3.4 du CPT.",
   "systemes": [
    {
     "nom": "Hygro A",
     "type": "hygroA",
     "tableau_min": "Tableau 22, page 48",
     "tableau_max": "Tableau 25, page 51",
     "colonnes": {
      "Cuisine": {
       "piece": "cuisine",
       "bouche": "hygroréglable temporisée type C (C21, C31 à C36, 30 min)",
       "foisonnement": true
      },
      "SdB1": {
       "piece": "sdb",
       "bouche": "hygroréglable type B (B31, B32 ou B33)",
       "foisonnement": true
      },
      "SdB2": {
       "piece": "sdb",
       "bouche": "hygroréglable type B (B31, B32 ou B33)",
       "foisonnement": true
      },
      "SdB/WC1": {
       "piece": "sdb_wc",
       "bouche": "hygroréglable temporisée type BW (BW31, BW32 ou BW33, 20 min)",
       "foisonnement": true
      },
      "SdB/WC2": {
       "piece": "sdb_wc",
       "bouche": "hygroréglable temporisée type BW (BW33, 20 min)",
       "foisonnement": true
      },
      "WC": {
       "piece": "wc",
       "bouche": "fixe temporisée W13 (5 m³/h, 30 m³/h temporisé 20 min)",
       "foisonnement": true
      },
      "Autre SdB": {
       "piece": "salle_eau",
       "bouche": "hygroréglable type B (B31, B32 ou B33)",
       "foisonnement": true
      },
      "Autre SdB/WC": {
       "piece": "sdb_wc",
       "bouche": "hygroréglable temporisée type BW (BW31, BW32 ou BW33, 20 min)",
       "foisonnement": true
      },
      "Autre WC": {
       "piece": "wc",
       "bouche": "fixe temporisée W13 (5 m³/h, 30 m³/h temporisé 20 min)",
       "foisonnement": true
      },
      "Salle d'eau": {
       "piece": "salle_eau",
       "bouche": "hygroréglable B31",
       "foisonnement": true
      }
     },
     "lignes": [
      {
       "logement": "F1",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB, Autre SdB/WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 75
        },
        "SdB/WC1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F1",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB/WC, Autre WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 75
        },
        "SdB/WC1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F1",
       "pieces_humides": "1 SdB 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 75
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F2",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB, Autre SdB/WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 35,
         "qMf": 90
        },
        "SdB/WC1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F2",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB/WC, Autre WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 35,
         "qMf": 90
        },
        "SdB/WC1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F2",
       "pieces_humides": "1 SdB 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 35,
         "qMf": 90
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F3",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB, Autre SdB/WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 27,
         "qmf": 52,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F3",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB/WC, Autre WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 27,
         "qmf": 52,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F3",
       "pieces_humides": "1 SdB 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 27,
         "qmf": 52,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F4",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB, Autre SdB/WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 27,
         "qmf": 52,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 17,
         "qmf": 42,
         "qMf": 42
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 17,
         "qmf": 42,
         "qMf": 42
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F4",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB/WC, Autre WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 27,
         "qmf": 52,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 17,
         "qmf": 42,
         "qMf": 42
        },
        "Autre SdB/WC": {
         "qmin": 17,
         "qmf": 42,
         "qMf": 42
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F4",
       "pieces_humides": "1 SdB 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 27,
         "qmf": 52,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 17,
         "qmf": 42,
         "qMf": 42
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F5",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB, Autre SdB/WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 27,
         "qmf": 52,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 50
        },
        "Autre SdB": {
         "qmin": 15,
         "qmf": 40,
         "qMf": 40
        },
        "Autre SdB/WC": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 50
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F5",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB/WC, Autre WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 27,
         "qmf": 52,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 50
        },
        "Autre SdB/WC": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 50
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F5",
       "pieces_humides": "1 SdB 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 27,
         "qmf": 52,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 15,
         "qmf": 40,
         "qMf": 40
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 15,
         "qmf": 40,
         "qMf": 40
        },
        "Autre SdB/WC": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 50
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "2 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB, Autre SdB/WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 27,
         "qmf": 52,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 50
        },
        "SdB/WC2": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 50
        },
        "Autre SdB": {
         "qmin": 15,
         "qmf": 40,
         "qMf": 40
        },
        "Autre SdB/WC": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 50
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "2 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB/WC, Autre WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 27,
         "qmf": 52,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 50
        },
        "SdB/WC2": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 50
        },
        "Autre SdB/WC": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 50
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "1 SdB/WC 1 SdB + 1WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 27,
         "qmf": 52,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 15,
         "qmf": 40,
         "qMf": 40
        },
        "SdB/WC1": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 50
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 50
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "2 SdB 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 27,
         "qmf": 52,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 15,
         "qmf": 40,
         "qMf": 40
        },
        "SdB2": {
         "qmin": 15,
         "qmf": 40,
         "qMf": 40
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 15,
         "qmf": 40,
         "qMf": 40
        },
        "Autre SdB/WC": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 50
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "2 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB, Autre SdB/WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 27,
         "qmf": 52,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 50
        },
        "SdB/WC2": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 50
        },
        "Autre SdB": {
         "qmin": 15,
         "qmf": 40,
         "qMf": 40
        },
        "Autre SdB/WC": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 50
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "2 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB/WC, Autre WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 27,
         "qmf": 52,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 50
        },
        "SdB/WC2": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 50
        },
        "Autre SdB/WC": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 50
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "1 SdB/WC 1 SdB + 1WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 27,
         "qmf": 52,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 15,
         "qmf": 40,
         "qMf": 40
        },
        "SdB/WC1": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 50
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 50
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "2 SdB 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 27,
         "qmf": 52,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 15,
         "qmf": 40,
         "qMf": 40
        },
        "SdB2": {
         "qmin": 15,
         "qmf": 40,
         "qMf": 40
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 15,
         "qmf": 40,
         "qMf": 40
        },
        "Autre SdB/WC": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 50
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      }
     ]
    },
    {
     "nom": "Hygro B",
     "type": "hygroB",
     "tableau_min": "Tableau 23, page 49",
     "tableau_max": "Tableau 26, page 52",
     "colonnes": {
      "Cuisine": {
       "piece": "cuisine",
       "bouche": "hygroréglable temporisée type C (C21, C31 à C36, 30 min)",
       "foisonnement": true
      },
      "SdB1": {
       "piece": "sdb",
       "bouche": "hygroréglable type B (B31, B32 ou B33)",
       "foisonnement": true
      },
      "SdB2": {
       "piece": "sdb",
       "bouche": "hygroréglable type B (B31, B32 ou B33)",
       "foisonnement": true
      },
      "SdB/WC1": {
       "piece": "sdb_wc",
       "bouche": "hygroréglable temporisée type BW (BW31, BW32 ou BW33, 20 min)",
       "foisonnement": true
      },
      "SdB/WC2": {
       "piece": "sdb_wc",
       "bouche": "hygroréglable temporisée type BW (BW33, 20 min)",
       "foisonnement": true
      },
      "WC": {
       "piece": "wc",
       "bouche": "fixe temporisée W13 (5 m³/h, 30 m³/h temporisé 20 min)",
       "foisonnement": true
      },
      "Autre SdB": {
       "piece": "salle_eau",
       "bouche": "hygroréglable type B (B31, B32 ou B33)",
       "foisonnement": true
      },
      "Autre SdB/WC": {
       "piece": "sdb_wc",
       "bouche": "hygroréglable temporisée type BW (BW31, BW32 ou BW33, 20 min)",
       "foisonnement": true
      },
      "Autre WC": {
       "piece": "wc",
       "bouche": "fixe temporisée W13 (5 m³/h, 30 m³/h temporisé 20 min)",
       "foisonnement": true
      },
      "Salle d'eau": {
       "piece": "salle_eau",
       "bouche": "hygroréglable B31",
       "foisonnement": true
      }
     },
     "lignes": [
      {
       "logement": "F1",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB, Autre SdB/WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 75
        },
        "SdB/WC1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F1",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB/WC, Autre WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 75
        },
        "SdB/WC1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F1",
       "pieces_humides": "1 SdB 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 75
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F2",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB, Autre SdB/WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 90
        },
        "SdB/WC1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F2",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB/WC, Autre WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 90
        },
        "SdB/WC1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F2",
       "pieces_humides": "1 SdB 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 90
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F3",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB, Autre SdB/WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 105
        },
        "SdB/WC1": {
         "qmin": 17,
         "qmf": 42,
         "qMf": 42
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 29,
         "qMf": 29
        },
        "Autre SdB/WC": {
         "qmin": 17,
         "qmf": 42,
         "qMf": 42
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F3",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB/WC, Autre WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 105
        },
        "SdB/WC1": {
         "qmin": 17,
         "qmf": 42,
         "qMf": 42
        },
        "Autre SdB/WC": {
         "qmin": 17,
         "qmf": 42,
         "qMf": 42
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F3",
       "pieces_humides": "1 SdB 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 105
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 29,
         "qMf": 29
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 29,
         "qMf": 29
        },
        "Autre SdB/WC": {
         "qmin": 17,
         "qmf": 42,
         "qMf": 42
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F4",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB, Autre SdB/WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 29,
         "qMf": 120
        },
        "SdB/WC1": {
         "qmin": 17,
         "qmf": 42,
         "qMf": 42
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 29,
         "qMf": 29
        },
        "Autre SdB/WC": {
         "qmin": 17,
         "qmf": 42,
         "qMf": 42
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F4",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB/WC, Autre WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 29,
         "qMf": 120
        },
        "SdB/WC1": {
         "qmin": 17,
         "qmf": 42,
         "qMf": 42
        },
        "Autre SdB/WC": {
         "qmin": 17,
         "qmf": 42,
         "qMf": 42
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F4",
       "pieces_humides": "1 SdB 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 29,
         "qMf": 120
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 29,
         "qMf": 29
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 29,
         "qMf": 29
        },
        "Autre SdB/WC": {
         "qmin": 17,
         "qmf": 42,
         "qMf": 42
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F5",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB, Autre SdB/WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 15,
         "qmf": 30,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 50
        },
        "Autre SdB": {
         "qmin": 15,
         "qmf": 40,
         "qMf": 40
        },
        "Autre SdB/WC": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 50
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F5",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB/WC, Autre WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 15,
         "qmf": 30,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 50
        },
        "Autre SdB/WC": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 50
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F5",
       "pieces_humides": "1 SdB 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 15,
         "qmf": 30,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 15,
         "qmf": 40,
         "qMf": 40
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 15,
         "qmf": 40,
         "qMf": 40
        },
        "Autre SdB/WC": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 50
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "2 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB, Autre SdB/WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 15,
         "qmf": 30,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 50
        },
        "SdB/WC2": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 50
        },
        "Autre SdB": {
         "qmin": 15,
         "qmf": 40,
         "qMf": 40
        },
        "Autre SdB/WC": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 50
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "2 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB/WC, Autre WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 15,
         "qmf": 30,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 50
        },
        "SdB/WC2": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 50
        },
        "Autre SdB/WC": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 50
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "1 SdB/WC 1 SdB + 1WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 15,
         "qmf": 30,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 15,
         "qmf": 40,
         "qMf": 40
        },
        "SdB/WC1": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 50
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 50
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "2 SdB 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 15,
         "qmf": 30,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 15,
         "qmf": 40,
         "qMf": 40
        },
        "SdB2": {
         "qmin": 15,
         "qmf": 40,
         "qMf": 40
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 15,
         "qmf": 40,
         "qMf": 40
        },
        "Autre SdB/WC": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 50
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "2 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB, Autre SdB/WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 15,
         "qmf": 30,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 50
        },
        "SdB/WC2": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 50
        },
        "Autre SdB": {
         "qmin": 15,
         "qmf": 40,
         "qMf": 40
        },
        "Autre SdB/WC": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 50
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "2 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB/WC, Autre WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 15,
         "qmf": 30,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 50
        },
        "SdB/WC2": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 50
        },
        "Autre SdB/WC": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 50
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "1 SdB/WC 1 SdB + 1WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 15,
         "qmf": 30,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 15,
         "qmf": 40,
         "qMf": 40
        },
        "SdB/WC1": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 50
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 50
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "2 SdB 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 15,
         "qmf": 30,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 15,
         "qmf": 40,
         "qMf": 40
        },
        "SdB2": {
         "qmin": 15,
         "qmf": 40,
         "qMf": 40
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 15,
         "qmf": 40,
         "qMf": 40
        },
        "Autre SdB/WC": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 50
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      }
     ]
    },
    {
     "nom": "Hygro-Gaz",
     "type": "hygroGaz",
     "tableau_min": "Tableau 24, page 50",
     "tableau_max": "Tableau 27, page 53",
     "colonnes": {
      "Cuisine": {
       "piece": "cuisine",
       "bouche": "bouche spéciale gaz BAZ (Motus ou Pilot), débit commandé par la chaudière, débit de pointe par commande manuelle",
       "foisonnement": false
      },
      "SdB1": {
       "piece": "sdb",
       "bouche": "hygroréglable type B (B31, B32 ou B33)",
       "foisonnement": true
      },
      "SdB2": {
       "piece": "sdb",
       "bouche": "hygroréglable type B (B31, B32 ou B33)",
       "foisonnement": true
      },
      "SdB/WC1": {
       "piece": "sdb_wc",
       "bouche": "hygroréglable temporisée type BW (BW31, BW32 ou BW33, 20 min)",
       "foisonnement": true
      },
      "SdB/WC2": {
       "piece": "sdb_wc",
       "bouche": "hygroréglable temporisée type BW (BW33, 20 min)",
       "foisonnement": true
      },
      "WC": {
       "piece": "wc",
       "bouche": "fixe temporisée W13 (5 m³/h, 30 m³/h temporisé 20 min)",
       "foisonnement": true
      },
      "Autre SdB": {
       "piece": "salle_eau",
       "bouche": "hygroréglable type B (B31, B32 ou B33)",
       "foisonnement": true
      },
      "Autre SdB/WC": {
       "piece": "sdb_wc",
       "bouche": "hygroréglable temporisée type BW (BW31, BW32 ou BW33, 20 min)",
       "foisonnement": true
      },
      "Autre WC": {
       "piece": "wc",
       "bouche": "fixe temporisée W13 (5 m³/h, 30 m³/h temporisé 20 min)",
       "foisonnement": true
      },
      "Salle d'eau": {
       "piece": "salle_eau",
       "bouche": "hygroréglable B31",
       "foisonnement": true
      }
     },
     "lignes": [
      {
       "logement": "F1",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB, Autre SdB/WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 20,
         "qmf": 20,
         "qMf": 75
        },
        "SdB/WC1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F1",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB/WC, Autre WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 20,
         "qmf": 20,
         "qMf": 75
        },
        "SdB/WC1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F1",
       "pieces_humides": "1 SdB 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 20,
         "qmf": 20,
         "qMf": 75
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F2",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB, Autre SdB/WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 30,
         "qmf": 30,
         "qMf": 90
        },
        "SdB/WC1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F2",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB/WC, Autre WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 30,
         "qmf": 30,
         "qMf": 90
        },
        "SdB/WC1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F2",
       "pieces_humides": "1 SdB 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 30,
         "qmf": 30,
         "qMf": 90
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F3",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB, Autre SdB/WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 45,
         "qMf": 105
        },
        "SdB/WC1": {
         "qmin": 17,
         "qmf": 42,
         "qMf": 42
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 29,
         "qMf": 29
        },
        "Autre SdB/WC": {
         "qmin": 17,
         "qmf": 42,
         "qMf": 42
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F3",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB/WC, Autre WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 45,
         "qMf": 105
        },
        "SdB/WC1": {
         "qmin": 17,
         "qmf": 42,
         "qMf": 42
        },
        "Autre SdB/WC": {
         "qmin": 17,
         "qmf": 42,
         "qMf": 42
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F3",
       "pieces_humides": "1 SdB 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 45,
         "qMf": 105
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 29,
         "qMf": 29
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 29,
         "qMf": 29
        },
        "Autre SdB/WC": {
         "qmin": 17,
         "qmf": 42,
         "qMf": 42
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F4",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB, Autre SdB/WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 45,
         "qMf": 120
        },
        "SdB/WC1": {
         "qmin": 17,
         "qmf": 42,
         "qMf": 42
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 29,
         "qMf": 29
        },
        "Autre SdB/WC": {
         "qmin": 17,
         "qmf": 42,
         "qMf": 42
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F4",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB/WC, Autre WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 45,
         "qMf": 120
        },
        "SdB/WC1": {
         "qmin": 17,
         "qmf": 42,
         "qMf": 42
        },
        "Autre SdB/WC": {
         "qmin": 17,
         "qmf": 42,
         "qMf": 42
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F4",
       "pieces_humides": "1 SdB 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 45,
         "qMf": 120
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 29,
         "qMf": 29
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 29,
         "qMf": 29
        },
        "Autre SdB/WC": {
         "qmin": 17,
         "qmf": 42,
         "qMf": 42
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F5",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB, Autre SdB/WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 50
        },
        "Autre SdB": {
         "qmin": 15,
         "qmf": 40,
         "qMf": 40
        },
        "Autre SdB/WC": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 50
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F5",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB/WC, Autre WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 50
        },
        "Autre SdB/WC": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 50
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F5",
       "pieces_humides": "1 SdB 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 45,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 15,
         "qmf": 40,
         "qMf": 40
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 15,
         "qmf": 40,
         "qMf": 40
        },
        "Autre SdB/WC": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 50
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "2 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB, Autre SdB/WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 50
        },
        "SdB/WC2": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 50
        },
        "Autre SdB": {
         "qmin": 15,
         "qmf": 40,
         "qMf": 40
        },
        "Autre SdB/WC": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 50
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "2 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB/WC, Autre WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 50
        },
        "SdB/WC2": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 50
        },
        "Autre SdB/WC": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 50
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "1 SdB/WC 1 SdB + 1WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 45,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 15,
         "qmf": 40,
         "qMf": 40
        },
        "SdB/WC1": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 50
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 50
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "2 SdB 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 45,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 15,
         "qmf": 40,
         "qMf": 40
        },
        "SdB2": {
         "qmin": 15,
         "qmf": 40,
         "qMf": 40
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 15,
         "qmf": 40,
         "qMf": 40
        },
        "Autre SdB/WC": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 50
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "2 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB, Autre SdB/WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 50
        },
        "SdB/WC2": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 50
        },
        "Autre SdB": {
         "qmin": 15,
         "qmf": 40,
         "qMf": 40
        },
        "Autre SdB/WC": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 50
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "2 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB/WC, Autre WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 50
        },
        "SdB/WC2": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 50
        },
        "Autre SdB/WC": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 50
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "1 SdB/WC 1 SdB + 1WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 45,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 15,
         "qmf": 40,
         "qMf": 40
        },
        "SdB/WC1": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 50
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 50
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "2 SdB 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 45,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 15,
         "qmf": 40,
         "qMf": 40
        },
        "SdB2": {
         "qmin": 15,
         "qmf": 40,
         "qMf": 40
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 15,
         "qmf": 40,
         "qMf": 40
        },
        "Autre SdB/WC": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 50
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      }
     ]
    }
   ],
   "doutes": [
    "Hygro-Gaz, cuisine (bouche BAZ) : foisonnement mis à false d'après le CPT (bouche commandée par la chaudière, débit de pointe par commande manuelle non temporisée : cordelette pour BAZ Motus, contacteur pour BAZ Pilot, § 2.2.2.2.4) ; le tableau 27 donne pourtant des Qmf et QMf distincts (ex. 20 et 75), relevés tels quels. Pour les autres bouches du Hygro-Gaz le champ reste à true (type de bouche) : c'est à la calculette d'appliquer la règle du CPT (pas de foisonnement sur une colonne qui dessert un appareil à gaz).",
    "Les bouches BW (SdB/WC) et W13 (WC) sont temporisées 20 min (tableaux 11 et 13), dans la plage 20 à 30 min retenue par le CPT pour le foisonnement.",
    "Lignes en double (même logement, mêmes pièces humides) : elles ne diffèrent que par les pièces supplémentaires prévues (Autre SdB possible dans l'une, Autre WC dans l'autre), d'où le texte de variante tiré des colonnes renseignées.",
    "Les logements F1 sont notés \"F1 (2)\" dans les tableaux de configurations de l'annexe A (renvoi sur les entrées d'air) et \"F1\" dans les tableaux de l'annexe B.",
    "F6 et F7 \"1 SdB/WC 1 SdB + 1WC\" : intitulé relevé dans le tableau des minimaux, identique dans celui des maximaux.",
    "Colonne \"Autre SdB/WC\" normalisée en sdb_wc (salle de bains avec WC supplémentaire) et \"Autre SdB\" en salle_eau.",
    "Certaines valeurs de l'annexe B ne reprennent pas les débits nominaux des bouches de l'annexe A (ex. Hygro A F5 à F7 : Autre SdB Qmini-BE = 15 et Qmf = QMf = 40 pour une B33) : relevées telles quelles (aménagements du § 3.3 du CPT)."
   ]
  },
  {
   "fichier": "ATec-14.5-25-2319-V3-ALDES-AERECO-BDH-collective_2026_VFGW-3",
   "reference": "14.5/25-2319_V3",
   "procede": "BDH solution collective",
   "titulaire": "Société ALDES ; Société AERECO",
   "validite": {
    "du": "2026-06-30",
    "au": "2032-06-30"
   },
   "domaine": "Logements d'habitation en habitat collectif, cuisine fermée ou ouverte sur le séjour, installations de ventilation neuves (réseau entièrement neuf) ou avec réutilisation de conduits circulaires métalliques ; local poubelle raccordé non visé (§ 1.1.2.1).",
   "collectif": true,
   "methode": "§ 2.3.2.1.1 : débit minimal [Qmin-INST] et débit maximal foisonné [Qmaxfois-INST] de l'installation calculés selon les § 3.3.2 et 3.3.3 du CPT VMC Hygro / habitat collectif, à partir de Qmini-BE, Qmf et QMf par bouche donnés en Annexe B (Tableaux 21 à 28) ; § 2.3.2.1.2 : colonnes qui se réunissent traitées comme des colonnes distinctes, N du tronçon commun = bouches raccordées sur ce seul tronçon ; § 2.3.2.2 : fuites selon le § 3.3.4 du CPT.",
   "systemes": [
    {
     "nom": "Hygro A",
     "type": "hygroA",
     "tableau_min": "Tableau 21, page 50",
     "tableau_max": "Tableau 25, page 54",
     "colonnes": {
      "Cuisine": {
       "piece": "cuisine",
       "bouche": "hygroréglable à débit de pointe temporisé 30 min (BDH type C)",
       "foisonnement": true
      },
      "SdB1": {
       "piece": "sdb",
       "bouche": "hygroréglable sans débit temporisé (BDH type B)",
       "foisonnement": true
      },
      "SdB2": {
       "piece": "sdb",
       "bouche": "hygroréglable sans débit temporisé (BDH type B)",
       "foisonnement": true
      },
      "SdB/WC1": {
       "piece": "sdb_wc",
       "bouche": "hygroréglable à débit complémentaire temporisé 30 min (BDH type BW)",
       "foisonnement": true
      },
      "SdB/WC2": {
       "piece": "sdb_wc",
       "bouche": "hygroréglable à débit complémentaire temporisé 30 min (BDH type BW)",
       "foisonnement": true
      },
      "WC": {
       "piece": "wc",
       "bouche": "fixe temporisée à deux débits 5/30 m³/h, 30 min (W16)",
       "foisonnement": true
      },
      "Autre SdB": {
       "piece": "salle_eau",
       "bouche": "hygroréglable sans débit temporisé (BDH type B)",
       "foisonnement": true
      },
      "Autre SdB/WC": {
       "piece": "sdb_wc",
       "bouche": "hygroréglable à débit complémentaire temporisé 30 min (BDH type BW)",
       "foisonnement": true
      },
      "Autre WC": {
       "piece": "wc",
       "bouche": "fixe temporisée à deux débits 5/30 m³/h, 30 min (W16)",
       "foisonnement": true
      },
      "Salle d'eau": {
       "piece": "salle_eau",
       "bouche": "hygroréglable sans débit temporisé (BDH type B)",
       "foisonnement": true
      }
     },
     "lignes": [
      {
       "logement": "F1",
       "pieces_humides": "1 SdB/WC",
       "variante": "1re ligne du logement : pièces supplémentaires Autre SdB, Autre SdB/WC et Salle d'eau (pas d'Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 75
        },
        "SdB/WC1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F1",
       "pieces_humides": "1 SdB/WC",
       "variante": "2e ligne du logement : pièces supplémentaires Autre SdB/WC, Autre WC et Salle d'eau (pas d'Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 75
        },
        "SdB/WC1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F1",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 75
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F2",
       "pieces_humides": "1 SdB/WC",
       "variante": "1re ligne du logement : pièces supplémentaires Autre SdB, Autre SdB/WC et Salle d'eau (pas d'Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 35,
         "qMf": 90
        },
        "SdB/WC1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F2",
       "pieces_humides": "1 SdB/WC",
       "variante": "2e ligne du logement : pièces supplémentaires Autre SdB/WC, Autre WC et Salle d'eau (pas d'Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 35,
         "qMf": 90
        },
        "SdB/WC1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F2",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 35,
         "qMf": 90
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F3",
       "pieces_humides": "1 SdB/WC",
       "variante": "1re ligne du logement : pièces supplémentaires Autre SdB, Autre SdB/WC et Salle d'eau (pas d'Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 27,
         "qmf": 52,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F3",
       "pieces_humides": "1 SdB/WC",
       "variante": "2e ligne du logement : pièces supplémentaires Autre SdB/WC, Autre WC et Salle d'eau (pas d'Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 27,
         "qmf": 52,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F3",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 27,
         "qmf": 52,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F4",
       "pieces_humides": "1 SdB/WC",
       "variante": "1re ligne du logement : pièces supplémentaires Autre SdB, Autre SdB/WC et Salle d'eau (pas d'Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 27,
         "qmf": 52,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 18,
         "qmf": 40,
         "qMf": 40
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 18,
         "qmf": 40,
         "qMf": 40
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F4",
       "pieces_humides": "1 SdB/WC",
       "variante": "2e ligne du logement : pièces supplémentaires Autre SdB/WC, Autre WC et Salle d'eau (pas d'Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 27,
         "qmf": 52,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 18,
         "qmf": 40,
         "qMf": 40
        },
        "Autre SdB/WC": {
         "qmin": 18,
         "qmf": 40,
         "qMf": 40
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F4",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 27,
         "qmf": 52,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 18,
         "qmf": 40,
         "qMf": 40
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F5",
       "pieces_humides": "1 SdB/WC",
       "variante": "1re ligne du logement : pièces supplémentaires Autre SdB, Autre SdB/WC et Salle d'eau (pas d'Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 27,
         "qmf": 52,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 16,
         "qmf": 40,
         "qMf": 40
        },
        "Autre SdB/WC": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F5",
       "pieces_humides": "1 SdB/WC",
       "variante": "2e ligne du logement : pièces supplémentaires Autre SdB/WC, Autre WC et Salle d'eau (pas d'Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 27,
         "qmf": 52,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F5",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 27,
         "qmf": 52,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 16,
         "qmf": 40,
         "qMf": 40
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 16,
         "qmf": 40,
         "qMf": 40
        },
        "Autre SdB/WC": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "2 SdB/WC",
       "variante": "1re ligne du logement : pièces supplémentaires Autre SdB, Autre SdB/WC et Salle d'eau (pas d'Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 27,
         "qmf": 52,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 16,
         "qmf": 40,
         "qMf": 40
        },
        "Autre SdB/WC": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "2 SdB/WC",
       "variante": "2e ligne du logement : pièces supplémentaires Autre SdB/WC, Autre WC et Salle d'eau (pas d'Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 27,
         "qmf": 52,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "1 SdB/WC, 1 SdB + 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 27,
         "qmf": 52,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 16,
         "qmf": 40,
         "qMf": 40
        },
        "SdB/WC1": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 45
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "2 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 27,
         "qmf": 52,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 16,
         "qmf": 40,
         "qMf": 40
        },
        "SdB2": {
         "qmin": 16,
         "qmf": 40,
         "qMf": 40
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 16,
         "qmf": 40,
         "qMf": 40
        },
        "Autre SdB/WC": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "2 SdB/WC",
       "variante": "1re ligne du logement : pièces supplémentaires Autre SdB, Autre SdB/WC et Salle d'eau (pas d'Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 27,
         "qmf": 52,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 16,
         "qmf": 40,
         "qMf": 40
        },
        "Autre SdB/WC": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "2 SdB/WC",
       "variante": "2e ligne du logement : pièces supplémentaires Autre SdB/WC, Autre WC et Salle d'eau (pas d'Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 27,
         "qmf": 52,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "1 SdB/WC, 1 SdB + 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 27,
         "qmf": 52,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 16,
         "qmf": 40,
         "qMf": 40
        },
        "SdB/WC1": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 45
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "2 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 27,
         "qmf": 52,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 16,
         "qmf": 40,
         "qMf": 40
        },
        "SdB2": {
         "qmin": 16,
         "qmf": 40,
         "qMf": 40
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 16,
         "qmf": 40,
         "qMf": 40
        },
        "Autre SdB/WC": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      }
     ]
    },
    {
     "nom": "Hygro B",
     "type": "hygroB",
     "tableau_min": "Tableau 22, page 51",
     "tableau_max": "Tableau 26, page 55",
     "colonnes": {
      "Cuisine": {
       "piece": "cuisine",
       "bouche": "hygroréglable à débit de pointe temporisé 30 min (BDH type C)",
       "foisonnement": true
      },
      "SdB1": {
       "piece": "sdb",
       "bouche": "hygroréglable sans débit temporisé (BDH type B)",
       "foisonnement": true
      },
      "SdB2": {
       "piece": "sdb",
       "bouche": "hygroréglable sans débit temporisé (BDH type B)",
       "foisonnement": true
      },
      "SdB/WC1": {
       "piece": "sdb_wc",
       "bouche": "hygroréglable à débit complémentaire temporisé 30 min (BDH type BW)",
       "foisonnement": true
      },
      "SdB/WC2": {
       "piece": "sdb_wc",
       "bouche": "hygroréglable à débit complémentaire temporisé 30 min (BDH type BW)",
       "foisonnement": true
      },
      "WC": {
       "piece": "wc",
       "bouche": "fixe temporisée à deux débits 5/30 m³/h, 30 min (W16)",
       "foisonnement": true
      },
      "Autre SdB": {
       "piece": "salle_eau",
       "bouche": "hygroréglable sans débit temporisé (BDH type B)",
       "foisonnement": true
      },
      "Autre SdB/WC": {
       "piece": "sdb_wc",
       "bouche": "hygroréglable à débit complémentaire temporisé 30 min (BDH type BW)",
       "foisonnement": true
      },
      "Autre WC": {
       "piece": "wc",
       "bouche": "fixe temporisée à deux débits 5/30 m³/h, 30 min (W16)",
       "foisonnement": true
      },
      "Salle d'eau": {
       "piece": "salle_eau",
       "bouche": "hygroréglable sans débit temporisé (BDH type B)",
       "foisonnement": true
      }
     },
     "lignes": [
      {
       "logement": "F1",
       "pieces_humides": "1 SdB/WC",
       "variante": "1re ligne du logement : pièces supplémentaires Autre SdB, Autre SdB/WC et Salle d'eau (pas d'Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 75
        },
        "SdB/WC1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F1",
       "pieces_humides": "1 SdB/WC",
       "variante": "2e ligne du logement : pièces supplémentaires Autre SdB/WC, Autre WC et Salle d'eau (pas d'Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 75
        },
        "SdB/WC1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F1",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 75
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F2",
       "pieces_humides": "1 SdB/WC",
       "variante": "1re ligne du logement : pièces supplémentaires Autre SdB, Autre SdB/WC et Salle d'eau (pas d'Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 90
        },
        "SdB/WC1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F2",
       "pieces_humides": "1 SdB/WC",
       "variante": "2e ligne du logement : pièces supplémentaires Autre SdB/WC, Autre WC et Salle d'eau (pas d'Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 90
        },
        "SdB/WC1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F2",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 90
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F3",
       "pieces_humides": "1 SdB/WC",
       "variante": "1re ligne du logement : pièces supplémentaires Autre SdB, Autre SdB/WC et Salle d'eau (pas d'Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 105
        },
        "SdB/WC1": {
         "qmin": 18,
         "qmf": 40,
         "qMf": 40
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 30,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 18,
         "qmf": 40,
         "qMf": 40
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F3",
       "pieces_humides": "1 SdB/WC",
       "variante": "2e ligne du logement : pièces supplémentaires Autre SdB/WC, Autre WC et Salle d'eau (pas d'Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 105
        },
        "SdB/WC1": {
         "qmin": 18,
         "qmf": 40,
         "qMf": 40
        },
        "Autre SdB/WC": {
         "qmin": 18,
         "qmf": 40,
         "qMf": 40
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F3",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 105
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 30,
         "qMf": 30
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 30,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 18,
         "qmf": 40,
         "qMf": 40
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F4",
       "pieces_humides": "1 SdB/WC",
       "variante": "1re ligne du logement : pièces supplémentaires Autre SdB, Autre SdB/WC et Salle d'eau (pas d'Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 29,
         "qMf": 120
        },
        "SdB/WC1": {
         "qmin": 18,
         "qmf": 40,
         "qMf": 40
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 30,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 18,
         "qmf": 40,
         "qMf": 40
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F4",
       "pieces_humides": "1 SdB/WC",
       "variante": "2e ligne du logement : pièces supplémentaires Autre SdB/WC, Autre WC et Salle d'eau (pas d'Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 29,
         "qMf": 120
        },
        "SdB/WC1": {
         "qmin": 18,
         "qmf": 40,
         "qMf": 40
        },
        "Autre SdB/WC": {
         "qmin": 18,
         "qmf": 40,
         "qMf": 40
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F4",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 29,
         "qMf": 120
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 30,
         "qMf": 30
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 30,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 18,
         "qmf": 40,
         "qMf": 40
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F5",
       "pieces_humides": "1 SdB/WC",
       "variante": "1re ligne du logement : pièces supplémentaires Autre SdB, Autre SdB/WC et Salle d'eau (pas d'Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 15,
         "qmf": 30,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 16,
         "qmf": 40,
         "qMf": 40
        },
        "Autre SdB/WC": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F5",
       "pieces_humides": "1 SdB/WC",
       "variante": "2e ligne du logement : pièces supplémentaires Autre SdB/WC, Autre WC et Salle d'eau (pas d'Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 15,
         "qmf": 30,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F5",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 15,
         "qmf": 30,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 16,
         "qmf": 40,
         "qMf": 40
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 16,
         "qmf": 40,
         "qMf": 40
        },
        "Autre SdB/WC": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "2 SdB/WC",
       "variante": "1re ligne du logement : pièces supplémentaires Autre SdB, Autre SdB/WC et Salle d'eau (pas d'Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 15,
         "qmf": 30,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 16,
         "qmf": 40,
         "qMf": 40
        },
        "Autre SdB/WC": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "2 SdB/WC",
       "variante": "2e ligne du logement : pièces supplémentaires Autre SdB/WC, Autre WC et Salle d'eau (pas d'Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 15,
         "qmf": 30,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "1 SdB/WC, 1 SdB + 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 15,
         "qmf": 30,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 16,
         "qmf": 40,
         "qMf": 40
        },
        "SdB/WC1": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 45
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "2 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 15,
         "qmf": 30,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 16,
         "qmf": 40,
         "qMf": 40
        },
        "SdB2": {
         "qmin": 16,
         "qmf": 40,
         "qMf": 40
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 16,
         "qmf": 40,
         "qMf": 40
        },
        "Autre SdB/WC": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "2 SdB/WC",
       "variante": "1re ligne du logement : pièces supplémentaires Autre SdB, Autre SdB/WC et Salle d'eau (pas d'Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 15,
         "qmf": 30,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 16,
         "qmf": 40,
         "qMf": 40
        },
        "Autre SdB/WC": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "2 SdB/WC",
       "variante": "2e ligne du logement : pièces supplémentaires Autre SdB/WC, Autre WC et Salle d'eau (pas d'Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 15,
         "qmf": 30,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "1 SdB/WC, 1 SdB + 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 15,
         "qmf": 30,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 16,
         "qmf": 40,
         "qMf": 40
        },
        "SdB/WC1": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 45
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "2 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 15,
         "qmf": 30,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 16,
         "qmf": 40,
         "qMf": 40
        },
        "SdB2": {
         "qmin": 16,
         "qmf": 40,
         "qMf": 40
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 16,
         "qmf": 40,
         "qMf": 40
        },
        "Autre SdB/WC": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      }
     ]
    },
    {
     "nom": "Hygro Split",
     "type": "hygroSplit",
     "tableau_min": "Tableau 23, page 52",
     "tableau_max": "Tableau 27, page 56",
     "colonnes": {
      "Cuisine": {
       "piece": "cuisine",
       "bouche": "hygroréglable à débit de pointe temporisé 30 min (BDH type C)",
       "foisonnement": true
      },
      "SdB1": {
       "piece": "sdb",
       "bouche": "hygroréglable sans débit temporisé (BDH type B)",
       "foisonnement": true
      },
      "SdB2": {
       "piece": "sdb",
       "bouche": "hygroréglable sans débit temporisé (BDH type B)",
       "foisonnement": true
      },
      "SdB/WC1": {
       "piece": "sdb_wc",
       "bouche": "hygroréglable à débit complémentaire temporisé 30 min (BDH type BW)",
       "foisonnement": true
      },
      "SdB/WC2": {
       "piece": "sdb_wc",
       "bouche": "hygroréglable à débit complémentaire temporisé 30 min (BDH type BW)",
       "foisonnement": true
      },
      "WC": {
       "piece": "wc",
       "bouche": "fixe temporisée à deux débits 5/30 m³/h, 30 min (W16)",
       "foisonnement": true
      },
      "Autre SdB": {
       "piece": "salle_eau",
       "bouche": "hygroréglable sans débit temporisé (BDH type B)",
       "foisonnement": true
      },
      "Autre SdB/WC": {
       "piece": "sdb_wc",
       "bouche": "hygroréglable à débit complémentaire temporisé 30 min (BDH type BW)",
       "foisonnement": true
      },
      "Autre WC": {
       "piece": "wc",
       "bouche": "fixe temporisée à deux débits 5/30 m³/h, 30 min (W16)",
       "foisonnement": true
      },
      "Salle d'eau": {
       "piece": "salle_eau",
       "bouche": "hygroréglable sans débit temporisé (BDH type B)",
       "foisonnement": true
      }
     },
     "lignes": [
      {
       "logement": "F1",
       "pieces_humides": "1 SdB/WC",
       "variante": "1re ligne du logement : pièces supplémentaires Autre SdB, Autre SdB/WC et Salle d'eau (pas d'Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 75
        },
        "SdB/WC1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F1",
       "pieces_humides": "1 SdB/WC",
       "variante": "2e ligne du logement : pièces supplémentaires Autre SdB/WC, Autre WC et Salle d'eau (pas d'Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 75
        },
        "SdB/WC1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F1",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 75
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F2",
       "pieces_humides": "1 SdB/WC",
       "variante": "1re ligne du logement : pièces supplémentaires Autre SdB, Autre SdB/WC et Salle d'eau (pas d'Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 105
        },
        "SdB/WC1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F2",
       "pieces_humides": "1 SdB/WC",
       "variante": "2e ligne du logement : pièces supplémentaires Autre SdB/WC, Autre WC et Salle d'eau (pas d'Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 105
        },
        "SdB/WC1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F2",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 105
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F3",
       "pieces_humides": "1 SdB/WC",
       "variante": "1re ligne du logement : pièces supplémentaires Autre SdB, Autre SdB/WC et Salle d'eau (pas d'Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 105
        },
        "SdB/WC1": {
         "qmin": 18,
         "qmf": 40,
         "qMf": 40
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 30,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 18,
         "qmf": 40,
         "qMf": 40
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F3",
       "pieces_humides": "1 SdB/WC",
       "variante": "2e ligne du logement : pièces supplémentaires Autre SdB/WC, Autre WC et Salle d'eau (pas d'Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 105
        },
        "SdB/WC1": {
         "qmin": 18,
         "qmf": 40,
         "qMf": 40
        },
        "Autre SdB/WC": {
         "qmin": 18,
         "qmf": 40,
         "qMf": 40
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F3",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 105
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 30,
         "qMf": 30
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 30,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 18,
         "qmf": 40,
         "qMf": 40
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F4",
       "pieces_humides": "1 SdB/WC",
       "variante": "1re ligne du logement : pièces supplémentaires Autre SdB, Autre SdB/WC et Salle d'eau (pas d'Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 29,
         "qMf": 120
        },
        "SdB/WC1": {
         "qmin": 18,
         "qmf": 40,
         "qMf": 40
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 30,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 18,
         "qmf": 40,
         "qMf": 40
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F4",
       "pieces_humides": "1 SdB/WC",
       "variante": "2e ligne du logement : pièces supplémentaires Autre SdB/WC, Autre WC et Salle d'eau (pas d'Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 29,
         "qMf": 120
        },
        "SdB/WC1": {
         "qmin": 18,
         "qmf": 40,
         "qMf": 40
        },
        "Autre SdB/WC": {
         "qmin": 18,
         "qmf": 40,
         "qMf": 40
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F4",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 29,
         "qMf": 120
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 30,
         "qMf": 30
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 30,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 18,
         "qmf": 40,
         "qMf": 40
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F5",
       "pieces_humides": "1 SdB/WC",
       "variante": "1re ligne du logement : pièces supplémentaires Autre SdB, Autre SdB/WC et Salle d'eau (pas d'Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 15,
         "qmf": 30,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 16,
         "qmf": 40,
         "qMf": 40
        },
        "Autre SdB/WC": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F5",
       "pieces_humides": "1 SdB/WC",
       "variante": "2e ligne du logement : pièces supplémentaires Autre SdB/WC, Autre WC et Salle d'eau (pas d'Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 15,
         "qmf": 30,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F5",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 15,
         "qmf": 30,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 16,
         "qmf": 40,
         "qMf": 40
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 16,
         "qmf": 40,
         "qMf": 40
        },
        "Autre SdB/WC": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "2 SdB/WC",
       "variante": "1re ligne du logement : pièces supplémentaires Autre SdB, Autre SdB/WC et Salle d'eau (pas d'Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 15,
         "qmf": 30,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 16,
         "qmf": 40,
         "qMf": 40
        },
        "Autre SdB/WC": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "2 SdB/WC",
       "variante": "2e ligne du logement : pièces supplémentaires Autre SdB/WC, Autre WC et Salle d'eau (pas d'Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 15,
         "qmf": 30,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "1 SdB/WC, 1 SdB + 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 15,
         "qmf": 30,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 16,
         "qmf": 40,
         "qMf": 40
        },
        "SdB/WC1": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 45
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "2 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 15,
         "qmf": 30,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 16,
         "qmf": 40,
         "qMf": 40
        },
        "SdB2": {
         "qmin": 16,
         "qmf": 40,
         "qMf": 40
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 16,
         "qmf": 40,
         "qMf": 40
        },
        "Autre SdB/WC": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "2 SdB/WC",
       "variante": "1re ligne du logement : pièces supplémentaires Autre SdB, Autre SdB/WC et Salle d'eau (pas d'Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 15,
         "qmf": 30,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 16,
         "qmf": 40,
         "qMf": 40
        },
        "Autre SdB/WC": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "2 SdB/WC",
       "variante": "2e ligne du logement : pièces supplémentaires Autre SdB/WC, Autre WC et Salle d'eau (pas d'Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 15,
         "qmf": 30,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "1 SdB/WC, 1 SdB + 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 15,
         "qmf": 30,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 16,
         "qmf": 40,
         "qMf": 40
        },
        "SdB/WC1": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 45
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "2 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 15,
         "qmf": 30,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 16,
         "qmf": 40,
         "qMf": 40
        },
        "SdB2": {
         "qmin": 16,
         "qmf": 40,
         "qMf": 40
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 16,
         "qmf": 40,
         "qMf": 40
        },
        "Autre SdB/WC": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      }
     ]
    },
    {
     "nom": "Hygro-Gaz",
     "type": "hygroGaz",
     "tableau_min": "Tableau 24, page 53",
     "tableau_max": "Tableau 28, page 57",
     "colonnes": {
      "Cuisine": {
       "piece": "cuisine",
       "bouche": "thermomodulante gaz BAZ Motus ou BAZ Pilot (débit commandé par la chaudière ; débit de pointe par cordelette ou contacteur manuel, sans temporisation indiquée)",
       "foisonnement": false
      },
      "SdB1": {
       "piece": "sdb",
       "bouche": "hygroréglable sans débit temporisé (BDH type B)",
       "foisonnement": true
      },
      "SdB2": {
       "piece": "sdb",
       "bouche": "hygroréglable sans débit temporisé (BDH type B)",
       "foisonnement": true
      },
      "SdB/WC1": {
       "piece": "sdb_wc",
       "bouche": "hygroréglable à débit complémentaire temporisé 30 min (BDH type BW)",
       "foisonnement": true
      },
      "SdB/WC2": {
       "piece": "sdb_wc",
       "bouche": "hygroréglable à débit complémentaire temporisé 30 min (BDH type BW)",
       "foisonnement": true
      },
      "WC": {
       "piece": "wc",
       "bouche": "fixe temporisée à deux débits 5/30 m³/h, 30 min (W16)",
       "foisonnement": true
      },
      "Autre SdB": {
       "piece": "salle_eau",
       "bouche": "hygroréglable sans débit temporisé (BDH type B)",
       "foisonnement": true
      },
      "Autre SdB/WC": {
       "piece": "sdb_wc",
       "bouche": "hygroréglable à débit complémentaire temporisé 30 min (BDH type BW)",
       "foisonnement": true
      },
      "Autre WC": {
       "piece": "wc",
       "bouche": "fixe temporisée à deux débits 5/30 m³/h, 30 min (W16)",
       "foisonnement": true
      },
      "Salle d'eau": {
       "piece": "salle_eau",
       "bouche": "hygroréglable sans débit temporisé (BDH type B)",
       "foisonnement": true
      }
     },
     "lignes": [
      {
       "logement": "F1",
       "pieces_humides": "1 SdB/WC",
       "variante": "1re ligne du logement : pièces supplémentaires Autre SdB, Autre SdB/WC et Salle d'eau (pas d'Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 20,
         "qmf": 75,
         "qMf": 75
        },
        "SdB/WC1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F1",
       "pieces_humides": "1 SdB/WC",
       "variante": "2e ligne du logement : pièces supplémentaires Autre SdB/WC, Autre WC et Salle d'eau (pas d'Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 20,
         "qmf": 75,
         "qMf": 75
        },
        "SdB/WC1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F1",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 20,
         "qmf": 75,
         "qMf": 75
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F2",
       "pieces_humides": "1 SdB/WC",
       "variante": "1re ligne du logement : pièces supplémentaires Autre SdB, Autre SdB/WC et Salle d'eau (pas d'Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 30,
         "qmf": 90,
         "qMf": 90
        },
        "SdB/WC1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F2",
       "pieces_humides": "1 SdB/WC",
       "variante": "2e ligne du logement : pièces supplémentaires Autre SdB/WC, Autre WC et Salle d'eau (pas d'Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 30,
         "qmf": 90,
         "qMf": 90
        },
        "SdB/WC1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F2",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 30,
         "qmf": 90,
         "qMf": 90
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F3",
       "pieces_humides": "1 SdB/WC",
       "variante": "1re ligne du logement : pièces supplémentaires Autre SdB, Autre SdB/WC et Salle d'eau (pas d'Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 105,
         "qMf": 105
        },
        "SdB/WC1": {
         "qmin": 18,
         "qmf": 40,
         "qMf": 40
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 30,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 18,
         "qmf": 40,
         "qMf": 40
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F3",
       "pieces_humides": "1 SdB/WC",
       "variante": "2e ligne du logement : pièces supplémentaires Autre SdB/WC, Autre WC et Salle d'eau (pas d'Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 105,
         "qMf": 105
        },
        "SdB/WC1": {
         "qmin": 18,
         "qmf": 40,
         "qMf": 40
        },
        "Autre SdB/WC": {
         "qmin": 18,
         "qmf": 40,
         "qMf": 40
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F3",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 105,
         "qMf": 105
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 30,
         "qMf": 30
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 30,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 18,
         "qmf": 40,
         "qMf": 40
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F4",
       "pieces_humides": "1 SdB/WC",
       "variante": "1re ligne du logement : pièces supplémentaires Autre SdB, Autre SdB/WC et Salle d'eau (pas d'Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 120,
         "qMf": 120
        },
        "SdB/WC1": {
         "qmin": 18,
         "qmf": 40,
         "qMf": 40
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 30,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 18,
         "qmf": 40,
         "qMf": 40
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F4",
       "pieces_humides": "1 SdB/WC",
       "variante": "2e ligne du logement : pièces supplémentaires Autre SdB/WC, Autre WC et Salle d'eau (pas d'Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 120,
         "qMf": 120
        },
        "SdB/WC1": {
         "qmin": 18,
         "qmf": 40,
         "qMf": 40
        },
        "Autre SdB/WC": {
         "qmin": 18,
         "qmf": 40,
         "qMf": 40
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F4",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 120,
         "qMf": 120
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 30,
         "qMf": 30
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 30,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 18,
         "qmf": 40,
         "qMf": 40
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F5",
       "pieces_humides": "1 SdB/WC",
       "variante": "1re ligne du logement : pièces supplémentaires Autre SdB, Autre SdB/WC et Salle d'eau (pas d'Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 16,
         "qmf": 40,
         "qMf": 40
        },
        "Autre SdB/WC": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F5",
       "pieces_humides": "1 SdB/WC",
       "variante": "2e ligne du logement : pièces supplémentaires Autre SdB/WC, Autre WC et Salle d'eau (pas d'Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F5",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 16,
         "qmf": 40,
         "qMf": 40
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 16,
         "qmf": 40,
         "qMf": 40
        },
        "Autre SdB/WC": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "2 SdB/WC",
       "variante": "1re ligne du logement : pièces supplémentaires Autre SdB, Autre SdB/WC et Salle d'eau (pas d'Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 16,
         "qmf": 40,
         "qMf": 40
        },
        "Autre SdB/WC": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "2 SdB/WC",
       "variante": "2e ligne du logement : pièces supplémentaires Autre SdB/WC, Autre WC et Salle d'eau (pas d'Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "1 SdB/WC, 1 SdB + 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 16,
         "qmf": 40,
         "qMf": 40
        },
        "SdB/WC1": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 45
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "2 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 16,
         "qmf": 40,
         "qMf": 40
        },
        "SdB2": {
         "qmin": 16,
         "qmf": 40,
         "qMf": 40
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 16,
         "qmf": 40,
         "qMf": 40
        },
        "Autre SdB/WC": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "2 SdB/WC",
       "variante": "1re ligne du logement : pièces supplémentaires Autre SdB, Autre SdB/WC et Salle d'eau (pas d'Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 16,
         "qmf": 40,
         "qMf": 40
        },
        "Autre SdB/WC": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "2 SdB/WC",
       "variante": "2e ligne du logement : pièces supplémentaires Autre SdB/WC, Autre WC et Salle d'eau (pas d'Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "1 SdB/WC, 1 SdB + 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 16,
         "qmf": 40,
         "qMf": 40
        },
        "SdB/WC1": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 45
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "2 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 16,
         "qmf": 40,
         "qMf": 40
        },
        "SdB2": {
         "qmin": 16,
         "qmf": 40,
         "qMf": 40
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 16,
         "qmf": 40,
         "qMf": 40
        },
        "Autre SdB/WC": {
         "qmin": 19,
         "qmf": 44,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      }
     ]
    }
   ],
   "doutes": [
    "Numérotation de l'ATec incohérente : les tableaux de valeurs sont titrés \"ANNEXE B - Valeurs pour dimensionnement des systèmes\" (B.1 débits minimaux, B.2 débits maximaux) mais numérotés 2.10.1.4 dans l'annexe A, et les tableaux de configuration (17 à 20) sont titrés \"ANNEXE B.2 / B.3 / B.4\" ; le § 2.3.2.1.1 renvoie bien à l'Annexe B pour Qmini-BE, Qmf et QMf. Les références de page sont celles imprimées (\"Page 50 sur 97\" = page 50 du PDF, vérifié).",
    "Chaque logement a deux lignes de mêmes pièces humides (1 SdB/WC, ou 2 SdB/WC en F6-F7) qui ne diffèrent que par les pièces supplémentaires possibles (Autre SdB ou Autre WC) ; la variante l'indique, d'après les tableaux 17 à 20.",
    "Les sous-colonnes SdB/WC à \"40 / 40\" (Qmf et QMf distincts mais égaux) sont relevées telles quelles (qmf = qMf = 40).",
    "Types de bouche par colonne tirés des tableaux de configuration 17 à 20 (pages 46 à 49) et des § 2.2.2.2.2 (Tableaux 9 à 12) et 2.2.2.2.3 (Tableaux 13 et 14). Hygro-Gaz : la cuisine reçoit une bouche thermomodulante BAZ Motus ou BAZ Pilot ; selon le CPT elle ne compte pas dans N (foisonnement false) ; l'ATec ne dit rien de plus sur le foisonnement de ces bouches.",
    "Colonne \"Autre SdB\" normalisée en salle_eau (SdB supplémentaire) ; \"SdB1 / SdB2\" en sdb ; les bouches B61 à B63 (SdB, Autre SdB, Salle d'eau) sont hygroréglables sans débit temporisé.",
    "Pièces humides de l'ATec écrites sur deux lignes (\"1 SdB / 1 WC\", \"1 SdB/WC / 1 SdB + 1WC\") : reprises avec une virgule."
   ]
  },
  {
   "fichier": "ATec-14.5-17-2274-V5-CALADAIR-Alize-collectifs_2025_UHJF-5",
   "reference": "14.5/17-2274_V5",
   "procede": "CALADAIR Alizé et Gaz Alizé pour logements collectifs",
   "titulaire": "Société ANJOS",
   "validite": {
    "du": "2025-11-13",
    "au": "2032-06-30"
   },
   "domaine": "Logements d'habitation en habitat collectif, cuisine fermée ou ouverte sur le séjour, installations de ventilation neuves (réseau entièrement neuf) ou avec réutilisation de conduits circulaires métalliques ; local poubelle raccordé non visé (§ 1.1.2.1).",
   "collectif": true,
   "methode": "§ 2.3.2.1.1 : débit minimal [Qmin-INST] et débit maximal foisonné [Qmaxfois-INST] de l'installation calculés selon les § 3.3.2 et 3.3.3 du CPT VMC Hygro / habitat collectif, à partir de Qmini-BE, Qmf et QMf par bouche donnés en Annexe C (Tableaux 19 à 24) ; § 2.3.2.1.2 : colonnes qui se réunissent traitées comme des colonnes distinctes, N du tronçon commun = bouches raccordées sur ce seul tronçon ; § 2.3.2.2 : fuites selon le § 3.3.4 du CPT.",
   "systemes": [
    {
     "nom": "Hygro A",
     "type": "hygroA",
     "tableau_min": "Tableau 19, page 47",
     "tableau_max": "Tableau 22, page 50",
     "colonnes": {
      "Cuisine": {
       "piece": "cuisine",
       "bouche": "hygroréglable à débit complémentaire temporisé 30 min (ALIZÉ HYGRO TEMPO cuisine, type HC)",
       "foisonnement": true
      },
      "SdB1": {
       "piece": "sdb",
       "bouche": "hygroréglable sans débit temporisé (ALIZÉ HYGRO, type HB)",
       "foisonnement": true
      },
      "SdB2": {
       "piece": "sdb",
       "bouche": "hygroréglable sans débit temporisé (ALIZÉ HYGRO, type HB)",
       "foisonnement": true
      },
      "SdB/WC1": {
       "piece": "sdb_wc",
       "bouche": "hygroréglable à débit complémentaire temporisé 30 min (ALIZÉ HYGRO TEMPO ou VISION, type HT ou HV)",
       "foisonnement": true
      },
      "SdB/WC2": {
       "piece": "sdb_wc",
       "bouche": "hygroréglable à débit complémentaire temporisé 30 min (ALIZÉ HYGRO TEMPO ou VISION, type HT ou HV)",
       "foisonnement": true
      },
      "WC": {
       "piece": "wc",
       "bouche": "fixe temporisée 5/30 m³/h, 30 min (ALIZÉ TEMPO ou VISION, type TW ou TWV)",
       "foisonnement": true
      },
      "Autre SdB": {
       "piece": "salle_eau",
       "bouche": "hygroréglable sans débit temporisé (ALIZÉ HYGRO, type HB)",
       "foisonnement": true
      },
      "Autre SdB/WC": {
       "piece": "sdb_wc",
       "bouche": "hygroréglable à débit complémentaire temporisé 30 min (ALIZÉ HYGRO TEMPO ou VISION, type HT ou HV)",
       "foisonnement": true
      },
      "Autre WC": {
       "piece": "wc",
       "bouche": "fixe temporisée 5/30 m³/h, 30 min (ALIZÉ TEMPO ou VISION, type TW ou TWV)",
       "foisonnement": true
      },
      "Salle d'eau": {
       "piece": "salle_eau",
       "bouche": "hygroréglable sans débit temporisé (ALIZÉ HYGRO, type HB)",
       "foisonnement": true
      }
     },
     "lignes": [
      {
       "logement": "F1",
       "pieces_humides": "1 SdB/WC",
       "variante": "1re ligne du logement : pièces supplémentaires Autre SdB, Autre SdB/WC et Salle d'eau (pas d'Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 75
        },
        "SdB/WC1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F1",
       "pieces_humides": "1 SdB/WC",
       "variante": "2e ligne du logement : pièces supplémentaires Autre SdB/WC, Autre WC et Salle d'eau (pas d'Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 75
        },
        "SdB/WC1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F1",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 75
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F2",
       "pieces_humides": "1 SdB/WC",
       "variante": "1re ligne du logement : pièces supplémentaires Autre SdB, Autre SdB/WC et Salle d'eau (pas d'Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 90
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F2",
       "pieces_humides": "1 SdB/WC",
       "variante": "2e ligne du logement : pièces supplémentaires Autre SdB/WC, Autre WC et Salle d'eau (pas d'Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 90
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F2",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 90
        },
        "SdB1": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F3",
       "pieces_humides": "1 SdB/WC",
       "variante": "1re ligne du logement : pièces supplémentaires Autre SdB, Autre SdB/WC et Salle d'eau (pas d'Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 105
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F3",
       "pieces_humides": "1 SdB/WC",
       "variante": "2e ligne du logement : pièces supplémentaires Autre SdB/WC, Autre WC et Salle d'eau (pas d'Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 105
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F3",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 105
        },
        "SdB1": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F4",
       "pieces_humides": "1 SdB/WC",
       "variante": "1re ligne du logement : pièces supplémentaires Autre SdB, Autre SdB/WC et Salle d'eau (pas d'Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 12,
         "qmf": 37,
         "qMf": 120
        },
        "SdB/WC1": {
         "qmin": 30,
         "qmf": 45,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 15,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F4",
       "pieces_humides": "1 SdB/WC",
       "variante": "2e ligne du logement : pièces supplémentaires Autre SdB/WC, Autre WC et Salle d'eau (pas d'Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 12,
         "qmf": 37,
         "qMf": 120
        },
        "SdB/WC1": {
         "qmin": 30,
         "qmf": 45,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 15,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F4",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 12,
         "qmf": 37,
         "qMf": 120
        },
        "SdB1": {
         "qmin": 20,
         "qmf": 45,
         "qMf": 45
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 20,
         "qmf": 45,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F5",
       "pieces_humides": "1 SdB/WC",
       "variante": "1re ligne du logement : pièces supplémentaires Autre SdB, Autre SdB/WC et Salle d'eau (pas d'Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 30,
         "qmf": 45,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 15,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F5",
       "pieces_humides": "1 SdB/WC",
       "variante": "2e ligne du logement : pièces supplémentaires Autre SdB/WC, Autre WC et Salle d'eau (pas d'Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 30,
         "qmf": 45,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 15,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F5",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 20,
         "qmf": 45,
         "qMf": 45
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 20,
         "qmf": 45,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "2 SdB/WC",
       "variante": "1re ligne du logement : pièces supplémentaires Autre SdB, Autre SdB/WC et Salle d'eau (pas d'Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 30,
         "qmf": 45,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 15,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "2 SdB/WC",
       "variante": "2e ligne du logement : pièces supplémentaires Autre SdB/WC, Autre WC et Salle d'eau (pas d'Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 30,
         "qmf": 45,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 15,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "1 SdB/WC, 1 SdB + 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "SdB/WC1": {
         "qmin": 30,
         "qmf": 45,
         "qMf": 45
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 15,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "2 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 20,
         "qmf": 45,
         "qMf": 45
        },
        "SdB2": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "2 SdB/WC",
       "variante": "1re ligne du logement : pièces supplémentaires Autre SdB, Autre SdB/WC et Salle d'eau (pas d'Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 30,
         "qmf": 45,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 15,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "2 SdB/WC",
       "variante": "2e ligne du logement : pièces supplémentaires Autre SdB/WC, Autre WC et Salle d'eau (pas d'Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 30,
         "qmf": 45,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 15,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "1 SdB/WC, 1 SdB + 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "SdB/WC1": {
         "qmin": 30,
         "qmf": 45,
         "qMf": 45
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 15,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "2 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 20,
         "qmf": 45,
         "qMf": 45
        },
        "SdB2": {
         "qmin": 20,
         "qmf": 45,
         "qMf": 45
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 20,
         "qmf": 45,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      }
     ]
    },
    {
     "nom": "Hygro B",
     "type": "hygroB",
     "tableau_min": "Tableau 20, page 48",
     "tableau_max": "Tableau 23, page 51",
     "colonnes": {
      "Cuisine": {
       "piece": "cuisine",
       "bouche": "hygroréglable à débit complémentaire temporisé 30 min (ALIZÉ HYGRO TEMPO cuisine, type HC)",
       "foisonnement": true
      },
      "SdB1": {
       "piece": "sdb",
       "bouche": "hygroréglable sans débit temporisé (ALIZÉ HYGRO, type HB)",
       "foisonnement": true
      },
      "SdB2": {
       "piece": "sdb",
       "bouche": "hygroréglable sans débit temporisé (ALIZÉ HYGRO, type HB)",
       "foisonnement": true
      },
      "SdB/WC1": {
       "piece": "sdb_wc",
       "bouche": "hygroréglable à débit complémentaire temporisé 30 min (ALIZÉ HYGRO TEMPO ou VISION, type HT ou HV)",
       "foisonnement": true
      },
      "SdB/WC2": {
       "piece": "sdb_wc",
       "bouche": "hygroréglable à débit complémentaire temporisé 30 min (ALIZÉ HYGRO TEMPO ou VISION, type HT ou HV)",
       "foisonnement": true
      },
      "WC": {
       "piece": "wc",
       "bouche": "fixe temporisée 5/30 m³/h, 30 min (ALIZÉ TEMPO ou VISION, type TW ou TWV)",
       "foisonnement": true
      },
      "Autre SdB": {
       "piece": "salle_eau",
       "bouche": "hygroréglable sans débit temporisé (ALIZÉ HYGRO, type HB)",
       "foisonnement": true
      },
      "Autre SdB/WC": {
       "piece": "sdb_wc",
       "bouche": "hygroréglable à débit complémentaire temporisé 30 min (ALIZÉ HYGRO TEMPO ou VISION, type HT ou HV)",
       "foisonnement": true
      },
      "Autre WC": {
       "piece": "wc",
       "bouche": "fixe temporisée 5/30 m³/h, 30 min (ALIZÉ TEMPO ou VISION, type TW ou TWV)",
       "foisonnement": true
      },
      "Salle d'eau": {
       "piece": "salle_eau",
       "bouche": "hygroréglable sans débit temporisé (ALIZÉ HYGRO, type HB)",
       "foisonnement": true
      }
     },
     "lignes": [
      {
       "logement": "F1",
       "pieces_humides": "1 SdB/WC",
       "variante": "1re ligne du logement : pièces supplémentaires Autre SdB, Autre SdB/WC et Salle d'eau (pas d'Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 75
        },
        "SdB/WC1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F1",
       "pieces_humides": "1 SdB/WC",
       "variante": "2e ligne du logement : pièces supplémentaires Autre SdB/WC, Autre WC et Salle d'eau (pas d'Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 75
        },
        "SdB/WC1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F1",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 75
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F2",
       "pieces_humides": "1 SdB/WC",
       "variante": "1re ligne du logement : pièces supplémentaires Autre SdB, Autre SdB/WC et Salle d'eau (pas d'Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 90
        },
        "SdB/WC1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F2",
       "pieces_humides": "1 SdB/WC",
       "variante": "2e ligne du logement : pièces supplémentaires Autre SdB/WC, Autre WC et Salle d'eau (pas d'Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 90
        },
        "SdB/WC1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F2",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 90
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F3",
       "pieces_humides": "1 SdB/WC",
       "variante": "1re ligne du logement : pièces supplémentaires Autre SdB, Autre SdB/WC et Salle d'eau (pas d'Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 105
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F3",
       "pieces_humides": "1 SdB/WC",
       "variante": "2e ligne du logement : pièces supplémentaires Autre SdB/WC, Autre WC et Salle d'eau (pas d'Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 105
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F3",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 105
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F4",
       "pieces_humides": "1 SdB/WC",
       "variante": "1re ligne du logement : pièces supplémentaires Autre SdB, Autre SdB/WC et Salle d'eau (pas d'Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 12,
         "qmf": 37,
         "qMf": 120
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F4",
       "pieces_humides": "1 SdB/WC",
       "variante": "2e ligne du logement : pièces supplémentaires Autre SdB/WC, Autre WC et Salle d'eau (pas d'Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 12,
         "qmf": 37,
         "qMf": 120
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F4",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 12,
         "qmf": 37,
         "qMf": 120
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F5",
       "pieces_humides": "1 SdB/WC",
       "variante": "1re ligne du logement : pièces supplémentaires Autre SdB, Autre SdB/WC et Salle d'eau (pas d'Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F5",
       "pieces_humides": "1 SdB/WC",
       "variante": "2e ligne du logement : pièces supplémentaires Autre SdB/WC, Autre WC et Salle d'eau (pas d'Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F5",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "2 SdB/WC",
       "variante": "1re ligne du logement : pièces supplémentaires Autre SdB, Autre SdB/WC et Salle d'eau (pas d'Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 40
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "2 SdB/WC",
       "variante": "2e ligne du logement : pièces supplémentaires Autre SdB/WC, Autre WC et Salle d'eau (pas d'Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 40
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "1 SdB/WC, 1 SdB + 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "SdB/WC1": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 40
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "2 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "SdB2": {
         "qmin": 20,
         "qmf": 45,
         "qMf": 45
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "2 SdB/WC",
       "variante": "1re ligne du logement : pièces supplémentaires Autre SdB, Autre SdB/WC et Salle d'eau (pas d'Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 40
        },
        "SdB/WC2": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 40
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "2 SdB/WC",
       "variante": "2e ligne du logement : pièces supplémentaires Autre SdB/WC, Autre WC et Salle d'eau (pas d'Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 40
        },
        "SdB/WC2": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 40
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "1 SdB/WC, 1 SdB + 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 20,
         "qmf": 45,
         "qMf": 45
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "2 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 20
        },
        "SdB2": {
         "qmin": 20,
         "qmf": 45,
         "qMf": 45
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      }
     ]
    },
    {
     "nom": "Hygro-Gaz",
     "type": "hygroGaz",
     "tableau_min": "Tableau 21, page 49",
     "tableau_max": "Tableau 24, page 52",
     "colonnes": {
      "Cuisine": {
       "piece": "cuisine",
       "bouche": "thermomodulante THERMOGAZ (raccordement de l'appareil à gaz ; commande par cordon)",
       "foisonnement": false
      },
      "SdB1": {
       "piece": "sdb",
       "bouche": "hygroréglable sans débit temporisé (ALIZÉ HYGRO, type HB)",
       "foisonnement": true
      },
      "SdB2": {
       "piece": "sdb",
       "bouche": "hygroréglable sans débit temporisé (ALIZÉ HYGRO, type HB)",
       "foisonnement": true
      },
      "SdB/WC1": {
       "piece": "sdb_wc",
       "bouche": "hygroréglable à débit complémentaire temporisé 30 min (ALIZÉ HYGRO TEMPO ou VISION, type HT ou HV)",
       "foisonnement": true
      },
      "SdB/WC2": {
       "piece": "sdb_wc",
       "bouche": "hygroréglable à débit complémentaire temporisé 30 min (ALIZÉ HYGRO TEMPO ou VISION, type HT ou HV)",
       "foisonnement": true
      },
      "WC": {
       "piece": "wc",
       "bouche": "fixe temporisée 5/30 m³/h, 30 min (ALIZÉ TEMPO ou VISION, type TW ou TWV)",
       "foisonnement": true
      },
      "Autre SdB": {
       "piece": "salle_eau",
       "bouche": "hygroréglable sans débit temporisé (ALIZÉ HYGRO, type HB)",
       "foisonnement": true
      },
      "Autre SdB/WC": {
       "piece": "sdb_wc",
       "bouche": "hygroréglable à débit complémentaire temporisé 30 min (ALIZÉ HYGRO TEMPO ou VISION, type HT ou HV)",
       "foisonnement": true
      },
      "Autre WC": {
       "piece": "wc",
       "bouche": "fixe temporisée 5/30 m³/h, 30 min (ALIZÉ TEMPO ou VISION, type TW ou TWV)",
       "foisonnement": true
      },
      "Salle d'eau": {
       "piece": "salle_eau",
       "bouche": "hygroréglable sans débit temporisé (ALIZÉ HYGRO, type HB)",
       "foisonnement": true
      }
     },
     "lignes": [
      {
       "logement": "F1",
       "pieces_humides": "1 SdB/WC",
       "variante": "1re ligne du logement : pièces supplémentaires Autre SdB, Autre SdB/WC et Salle d'eau (pas d'Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 20,
         "qmf": 100,
         "qMf": 100
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F1",
       "pieces_humides": "1 SdB/WC",
       "variante": "2e ligne du logement : pièces supplémentaires Autre SdB/WC, Autre WC et Salle d'eau (pas d'Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 20,
         "qmf": 100,
         "qMf": 100
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F1",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 20,
         "qmf": 100,
         "qMf": 100
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F2",
       "pieces_humides": "1 SdB/WC",
       "variante": "1re ligne du logement : pièces supplémentaires Autre SdB, Autre SdB/WC et Salle d'eau (pas d'Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 30,
         "qmf": 100,
         "qMf": 100
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F2",
       "pieces_humides": "1 SdB/WC",
       "variante": "2e ligne du logement : pièces supplémentaires Autre SdB/WC, Autre WC et Salle d'eau (pas d'Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 30,
         "qmf": 100,
         "qMf": 100
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F2",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 30,
         "qmf": 100,
         "qMf": 100
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F3",
       "pieces_humides": "1 SdB/WC",
       "variante": "1re ligne du logement : pièces supplémentaires Autre SdB, Autre SdB/WC et Salle d'eau (pas d'Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 105,
         "qMf": 105
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F3",
       "pieces_humides": "1 SdB/WC",
       "variante": "2e ligne du logement : pièces supplémentaires Autre SdB/WC, Autre WC et Salle d'eau (pas d'Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 105,
         "qMf": 105
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F3",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 105,
         "qMf": 105
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F4",
       "pieces_humides": "1 SdB/WC",
       "variante": "1re ligne du logement : pièces supplémentaires Autre SdB, Autre SdB/WC et Salle d'eau (pas d'Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 120,
         "qMf": 120
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F4",
       "pieces_humides": "1 SdB/WC",
       "variante": "2e ligne du logement : pièces supplémentaires Autre SdB/WC, Autre WC et Salle d'eau (pas d'Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 120,
         "qMf": 120
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F4",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 120,
         "qMf": 120
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F5",
       "pieces_humides": "1 SdB/WC",
       "variante": "1re ligne du logement : pièces supplémentaires Autre SdB, Autre SdB/WC et Salle d'eau (pas d'Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F5",
       "pieces_humides": "1 SdB/WC",
       "variante": "2e ligne du logement : pièces supplémentaires Autre SdB/WC, Autre WC et Salle d'eau (pas d'Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F5",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "2 SdB/WC",
       "variante": "1re ligne du logement : pièces supplémentaires Autre SdB, Autre SdB/WC et Salle d'eau (pas d'Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "2 SdB/WC",
       "variante": "2e ligne du logement : pièces supplémentaires Autre SdB/WC, Autre WC et Salle d'eau (pas d'Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "1 SdB/WC, 1 SdB + 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "2 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "SdB2": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "2 SdB/WC",
       "variante": "1re ligne du logement : pièces supplémentaires Autre SdB, Autre SdB/WC et Salle d'eau (pas d'Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "2 SdB/WC",
       "variante": "2e ligne du logement : pièces supplémentaires Autre SdB/WC, Autre WC et Salle d'eau (pas d'Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "1 SdB/WC, 1 SdB + 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "2 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 20
        },
        "SdB2": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      }
     ]
    }
   ],
   "doutes": [
    "Titulaire lu en première page : \"Société ANJOS\" ; le Dossier Technique nomme la société ZEHNDER CALADAIR INTERNATIONAL pour la fourniture (§ 2.2.2.3). Les tableaux de débits de cet ATec sont identiques, valeur pour valeur, à ceux de l'ATec 14.5/17-2275_V8 (FRANCE AIR, même titulaire, mêmes bouches ALIZÉ) : chaque tableau a pourtant été relu sur l'image de cet ATec.",
    "Chaque logement a deux lignes de mêmes pièces humides (1 SdB/WC, ou 2 SdB/WC en F6-F7) qui ne diffèrent que par les pièces supplémentaires possibles (Autre SdB ou Autre WC) ; la variante l'indique, d'après les tableaux de configuration 16 à 18 (pages 44 à 46).",
    "Plusieurs valeurs paraissent irrégulières mais sont relevées telles qu'imprimées (vérifiées sur image agrandie) : débit minimal cuisine F4 = 12 < F3 = 13 (Hygro A et B) et Qmf cuisine F4 = 37 < F3 = 38 ; Hygro A min F6 \"1 SdB/WC, 1 SdB + 1 WC\" SdB1 = 5 alors que F6 \"2 SdB, 1 WC\" SdB1 = 20 / SdB2 = 10 et F7 \"2 SdB, 1 WC\" SdB2 = 20 ; Hygro B min F6 et F7 dissymétriques (F6 2 SdB/WC : 10 et 13 ; F7 2 SdB/WC : 13 et 13 ; F7 \"1 SdB/WC, 1 SdB + 1 WC\" SdB1 = 20 et SdB/WC1 = 10) ; Hygro B max idem (F6 SdB/WC2 = 38/40, F7 SdB/WC1 et 2 = 38/40, F7 ligne mixte SdB1 = 45). Celles des SdB et SdB/WC correspondent aux bouches différentes des tableaux de configuration 16 et 17 (HB01, HB02 ou HB03 ; HT03 ou HT06 selon la ligne) ; celle de la cuisine F4 (HC04) par rapport à F3 (HC03) n'est pas expliquée par le texte.",
    "Tableau 24 (Hygro-Gaz, maxi) : la colonne Cuisine n'a qu'une valeur sous l'en-tête \"Qmf / QMf\" (sans signe =) ; elle est mise en qmf et qMf (100 en F1 et F2, puis 105, 120, 135).",
    "Les sous-colonnes à valeurs égales (ex. SdB/WC1 \"45 45\" en Hygro A F4-F7) sont relevées telles quelles (qmf = qMf).",
    "Types de bouche tirés des tableaux de configuration 16 à 18 et des § 2.2.2.2.2 à 2.2.2.2.4 (Tableaux 6 à 11). Hygro-Gaz : cuisine équipée de la bouche thermomodulante THERMOGAZ ; selon le CPT elle ne compte pas dans N (foisonnement false). Le Tableau 11 la classe parmi les bouches temporisées (commande par cordon) sans en donner la durée.",
    "Colonne \"Autre SdB\" normalisée en salle_eau (SdB supplémentaire) ; \"SdB1 / SdB2\" en sdb ; les bouches HB01 à HB03 (SdB, Autre SdB, Salle d'eau) sont hygroréglables sans débit temporisé.",
    "§ 2.3.2.4.2 : la gamme ECOVOR BLUETECH (courbes montantes préprogrammées) n'est pas soumise aux dispositions complémentaires du § 3.3.5.3 du CPT ; dimensionnement aux points de débit maxi et mini comme un groupe à courbe plate régulé.",
    "Pièces humides de l'ATec écrites sur deux lignes (\"1 SdB / 1 WC\", \"1 SdB/WC / 1 SdB + 1WC\") : reprises avec une virgule. Pages : \"Page 47 sur 64\" = page 47 du PDF (vérifié)."
   ]
  },
  {
   "fichier": "ATec-14.5-18-2291-V5-ANJOS-EOLIANCE-collectifs_2025_UHJW-5",
   "reference": "14.5/18-2291_V5",
   "procede": "EOLIANCE pour logements collectifs",
   "titulaire": "ANJOS VENTILATION",
   "validite": {
    "du": "2025-11-13",
    "au": "2032-06-30"
   },
   "domaine": "Logements d'habitation en habitat collectif, cuisine fermée ou ouverte sur le séjour, en France métropolitaine : installations de ventilation neuves (réseau entièrement neuf) et réutilisation de conduits circulaires métalliques dans les bâtiments d'habitation collective (§ 1.1.2.1).",
   "collectif": true,
   "methode": "§ 2.3.2.1.1 : débit minimal et débit maximal foisonné de l'installation calculés selon le CPT VMC Hygro / habitat collectif § 3.3.2 et 3.3.3, à partir de Qmini-BE, Qmf et QMf par bouche (aménagements du § 3.3.4 du CPT) donnés en annexe C (C.1 débits minimaux, C.2 débits maximaux) ; colonnes réunies traitées comme des colonnes distinctes (§ 2.3.2.1.2).",
   "systemes": [
    {
     "nom": "EOLIANCE pour logements collectifs en Hygro A",
     "type": "hygroA",
     "tableau_min": "Tableau 19, page 45",
     "tableau_max": "Tableau 22, page 48",
     "colonnes": {
      "Cuisine": {
       "piece": "cuisine",
       "bouche": "hygroréglable temporisée (HC ALIZÉ HYGRO TEMPO cuisine, débit nominal temporisé 30 min)",
       "foisonnement": true
      },
      "SdB1": {
       "piece": "sdb",
       "bouche": "hygroréglable (HB)",
       "foisonnement": true
      },
      "SdB2": {
       "piece": "sdb",
       "bouche": "hygroréglable (HB)",
       "foisonnement": true
      },
      "SdB/WC1": {
       "piece": "sdb_wc",
       "bouche": "hygroréglable temporisée (HT, débit complémentaire 30 min)",
       "foisonnement": true
      },
      "SdB/WC2": {
       "piece": "sdb_wc",
       "bouche": "hygroréglable temporisée (HT, débit complémentaire 30 min)",
       "foisonnement": true
      },
      "WC": {
       "piece": "wc",
       "bouche": "fixe temporisée 5/30 (TW ALIZÉ TEMPO ou TWV ALIZÉ VISION, 30 min)",
       "foisonnement": true
      },
      "Autre SdB": {
       "piece": "salle_eau",
       "bouche": "hygroréglable (HB)",
       "foisonnement": true
      },
      "Autre SdB/WC": {
       "piece": "sdb_wc",
       "bouche": "hygroréglable temporisée (HT, débit complémentaire 30 min)",
       "foisonnement": true
      },
      "Autre WC": {
       "piece": "wc",
       "bouche": "fixe temporisée 5/30 (TW ou TWV, 30 min)",
       "foisonnement": true
      },
      "Salle d'eau": {
       "piece": "salle_eau",
       "bouche": "hygroréglable (HB01)",
       "foisonnement": true
      }
     },
     "lignes": [
      {
       "logement": "F1",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre SdB (sans Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 75
        },
        "SdB/WC1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F1",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre WC (sans Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 75
        },
        "SdB/WC1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F1",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 75
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F2",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre SdB (sans Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 90
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F2",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre WC (sans Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 90
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F2",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 90
        },
        "SdB1": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F3",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre SdB (sans Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 105
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F3",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre WC (sans Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 105
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F3",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 105
        },
        "SdB1": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F4",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre SdB (sans Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 12,
         "qmf": 37,
         "qMf": 120
        },
        "SdB/WC1": {
         "qmin": 30,
         "qmf": 45,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 15,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F4",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre WC (sans Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 12,
         "qmf": 37,
         "qMf": 120
        },
        "SdB/WC1": {
         "qmin": 30,
         "qmf": 45,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 15,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F4",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 12,
         "qmf": 37,
         "qMf": 120
        },
        "SdB1": {
         "qmin": 20,
         "qmf": 45,
         "qMf": 45
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 20,
         "qmf": 45,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F5",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre SdB (sans Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 30,
         "qmf": 45,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 15,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F5",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre WC (sans Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 30,
         "qmf": 45,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 15,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F5",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 20,
         "qmf": 45,
         "qMf": 45
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 20,
         "qmf": 45,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "2 SdB/WC",
       "variante": "variante avec Autre SdB (sans Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 30,
         "qmf": 45,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 15,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "2 SdB/WC",
       "variante": "variante avec Autre WC (sans Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 30,
         "qmf": 45,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 15,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "1 SdB/WC, 1 SdB + 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "SdB/WC1": {
         "qmin": 30,
         "qmf": 45,
         "qMf": 45
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 15,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "2 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 20,
         "qmf": 45,
         "qMf": 45
        },
        "SdB2": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "2 SdB/WC",
       "variante": "variante avec Autre SdB (sans Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 30,
         "qmf": 45,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 15,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "2 SdB/WC",
       "variante": "variante avec Autre WC (sans Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 30,
         "qmf": 45,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 15,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "1 SdB/WC, 1 SdB + 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "SdB/WC1": {
         "qmin": 30,
         "qmf": 45,
         "qMf": 45
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 15,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "2 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 20,
         "qmf": 45,
         "qMf": 45
        },
        "SdB2": {
         "qmin": 20,
         "qmf": 45,
         "qMf": 45
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 20,
         "qmf": 45,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      }
     ]
    },
    {
     "nom": "EOLIANCE pour logements collectifs en Hygro B",
     "type": "hygroB",
     "tableau_min": "Tableau 20, page 46",
     "tableau_max": "Tableau 23, page 49",
     "colonnes": {
      "Cuisine": {
       "piece": "cuisine",
       "bouche": "hygroréglable temporisée (HC ALIZÉ HYGRO TEMPO cuisine, débit nominal temporisé 30 min)",
       "foisonnement": true
      },
      "SdB1": {
       "piece": "sdb",
       "bouche": "hygroréglable (HB)",
       "foisonnement": true
      },
      "SdB2": {
       "piece": "sdb",
       "bouche": "hygroréglable (HB)",
       "foisonnement": true
      },
      "SdB/WC1": {
       "piece": "sdb_wc",
       "bouche": "hygroréglable temporisée (HT, débit complémentaire 30 min)",
       "foisonnement": true
      },
      "SdB/WC2": {
       "piece": "sdb_wc",
       "bouche": "hygroréglable temporisée (HT, débit complémentaire 30 min)",
       "foisonnement": true
      },
      "WC": {
       "piece": "wc",
       "bouche": "fixe temporisée 5/30 (TW ALIZÉ TEMPO ou TWV ALIZÉ VISION, 30 min)",
       "foisonnement": true
      },
      "Autre SdB": {
       "piece": "salle_eau",
       "bouche": "hygroréglable (HB)",
       "foisonnement": true
      },
      "Autre SdB/WC": {
       "piece": "sdb_wc",
       "bouche": "hygroréglable temporisée (HT, débit complémentaire 30 min)",
       "foisonnement": true
      },
      "Autre WC": {
       "piece": "wc",
       "bouche": "fixe temporisée 5/30 (TW ou TWV, 30 min)",
       "foisonnement": true
      },
      "Salle d'eau": {
       "piece": "salle_eau",
       "bouche": "hygroréglable (HB01)",
       "foisonnement": true
      }
     },
     "lignes": [
      {
       "logement": "F1",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre SdB (sans Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 75
        },
        "SdB/WC1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F1",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre WC (sans Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 75
        },
        "SdB/WC1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F1",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 75
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F2",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre SdB (sans Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 90
        },
        "SdB/WC1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F2",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre WC (sans Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 90
        },
        "SdB/WC1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F2",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 90
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F3",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre SdB (sans Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 105
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F3",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre WC (sans Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 105
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F3",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 105
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F4",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre SdB (sans Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 12,
         "qmf": 37,
         "qMf": 120
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F4",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre WC (sans Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 12,
         "qmf": 37,
         "qMf": 120
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F4",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 12,
         "qmf": 37,
         "qMf": 120
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F5",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre SdB (sans Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F5",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre WC (sans Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F5",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "2 SdB/WC",
       "variante": "variante avec Autre SdB (sans Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 40
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "2 SdB/WC",
       "variante": "variante avec Autre WC (sans Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 40
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "1 SdB/WC, 1 SdB + 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "SdB/WC1": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 40
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "2 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "SdB2": {
         "qmin": 20,
         "qmf": 45,
         "qMf": 45
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "2 SdB/WC",
       "variante": "variante avec Autre SdB (sans Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 40
        },
        "SdB/WC2": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 40
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "2 SdB/WC",
       "variante": "variante avec Autre WC (sans Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 40
        },
        "SdB/WC2": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 40
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "1 SdB/WC, 1 SdB + 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 20,
         "qmf": 45,
         "qMf": 45
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "2 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 20
        },
        "SdB2": {
         "qmin": 20,
         "qmf": 45,
         "qMf": 45
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      }
     ]
    },
    {
     "nom": "EOLIANCE pour logements collectifs en Hygro-Gaz",
     "type": "hygroGaz",
     "tableau_min": "Tableau 21, page 47",
     "tableau_max": "Tableau 24, page 50",
     "colonnes": {
      "Cuisine": {
       "piece": "cuisine",
       "bouche": "thermomodulante THERMOGAZ (appareil à gaz raccordé)",
       "foisonnement": false
      },
      "SdB1": {
       "piece": "sdb",
       "bouche": "hygroréglable (HB)",
       "foisonnement": true
      },
      "SdB2": {
       "piece": "sdb",
       "bouche": "hygroréglable (HB)",
       "foisonnement": true
      },
      "SdB/WC1": {
       "piece": "sdb_wc",
       "bouche": "hygroréglable temporisée (HT, débit complémentaire 30 min)",
       "foisonnement": true
      },
      "SdB/WC2": {
       "piece": "sdb_wc",
       "bouche": "hygroréglable temporisée (HT, débit complémentaire 30 min)",
       "foisonnement": true
      },
      "WC": {
       "piece": "wc",
       "bouche": "fixe temporisée 5/30 (TW ALIZÉ TEMPO ou TWV ALIZÉ VISION, 30 min)",
       "foisonnement": true
      },
      "Autre SdB": {
       "piece": "salle_eau",
       "bouche": "hygroréglable (HB)",
       "foisonnement": true
      },
      "Autre SdB/WC": {
       "piece": "sdb_wc",
       "bouche": "hygroréglable temporisée (HT, débit complémentaire 30 min)",
       "foisonnement": true
      },
      "Autre WC": {
       "piece": "wc",
       "bouche": "fixe temporisée 5/30 (TW ou TWV, 30 min)",
       "foisonnement": true
      },
      "Salle d'eau": {
       "piece": "salle_eau",
       "bouche": "hygroréglable (HB01)",
       "foisonnement": true
      }
     },
     "lignes": [
      {
       "logement": "F1",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre SdB (sans Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 20,
         "qmf": 100,
         "qMf": 100
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F1",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre WC (sans Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 20,
         "qmf": 100,
         "qMf": 100
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F1",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 20,
         "qmf": 100,
         "qMf": 100
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F2",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre SdB (sans Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 30,
         "qmf": 100,
         "qMf": 100
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F2",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre WC (sans Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 30,
         "qmf": 100,
         "qMf": 100
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F2",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 30,
         "qmf": 100,
         "qMf": 100
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F3",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre SdB (sans Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 105,
         "qMf": 105
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F3",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre WC (sans Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 105,
         "qMf": 105
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F3",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 105,
         "qMf": 105
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F4",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre SdB (sans Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 120,
         "qMf": 120
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F4",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre WC (sans Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 120,
         "qMf": 120
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F4",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 120,
         "qMf": 120
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F5",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre SdB (sans Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F5",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre WC (sans Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F5",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "2 SdB/WC",
       "variante": "variante avec Autre SdB (sans Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "2 SdB/WC",
       "variante": "variante avec Autre WC (sans Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "1 SdB/WC, 1 SdB + 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "2 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "SdB2": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "2 SdB/WC",
       "variante": "variante avec Autre SdB (sans Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "2 SdB/WC",
       "variante": "variante avec Autre WC (sans Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "1 SdB/WC, 1 SdB + 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "2 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 20
        },
        "SdB2": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      }
     ]
    }
   ],
   "doutes": [
    "Pages : la numérotation imprimée (Page N sur 54) correspond à la page N du PDF ; tableaux lus sur les images des pages 45 à 50, types de bouches lus dans l'annexe B (Tableaux 16 à 18, pages 42 à 44) et au § 2.2.2.2 (Tableau 6, page 17).",
    "Chaque typologie à une seule SdB/WC (ou deux SdB/WC) a deux lignes qui ne diffèrent que par les pièces techniques supplémentaires possibles : l'une avec une colonne Autre SdB (sans Autre WC), l'autre avec une colonne Autre WC (sans Autre SdB) ; le champ variante le dit.",
    "Les colonnes Autre SdB, Autre SdB/WC, Autre WC et Salle d'eau sont des pièces techniques supplémentaires possibles (annexe B) ; la Salle d'eau au sens de l'ATec couvre aussi buanderie, cellier et séchoir (annexe B.1). Autre SdB normalisée en salle_eau comme demandé par la consigne.",
    "Hygro-Gaz, Tableau 24 page 50 : la cuisine n'a qu'une colonne \"Qmf QMf\" à une seule valeur (100, 100, 105, 120, 135 selon F1 à F7) ; relevée en qmf = qMf. Elle semble correspondre au plus grand du débit maxi et du débit chaudière de la bouche THERMOGAZ prévue en annexe B.4 (20/75/100 à 45/135/100), lecture à confirmer.",
    "Hygro-Gaz : la bouche THERMOGAZ est thermomodulante, donc foisonnement false ; selon le CPT il n'y a pas de foisonnement sur une colonne qui dessert un appareil à gaz, ce que le champ par bouche ne traduit pas à lui seul.",
    "Cuisine Hygro A et B : bouche HC ALIZÉ HYGRO TEMPO cuisine, hygroréglable avec débit nominal temporisé 30 min (Tableau 7) ; WC : bouche TW (ALIZÉ TEMPO) ou TWV (ALIZÉ VISION, détection de présence) 5/30 m³/h temporisée 30 min, comptée dans N comme fixe temporisée de 20 à 30 min.",
    "Le texte extrait mélange les colonnes de plusieurs lignes (par exemple F6 \"1 SdB/WC, 1 SdB + 1 WC\" des Tableaux 19 à 21 et les en-têtes des Tableaux 22 à 24) : toutes les valeurs viennent des images, recoupées avec le texte là où il est lisible.",
    "La version V5 est une révision d'office pour mise à jour éditoriale des données du Tableau 22 (Hygro A, débits maximaux) : valeurs relevées dans la V5."
   ]
  },
  {
   "fichier": "ATec-14.5-17-2275-V8-FRANCE-AIR-collectifs_2026_UHJG-8",
   "reference": "14.5/17-2275_V8",
   "procede": "FRANCE AIR pour logements collectifs",
   "titulaire": "Société ANJOS",
   "validite": {
    "du": "2026-08-04",
    "au": "2032-06-30"
   },
   "domaine": "Logements d'habitation en habitat collectif, cuisine fermée ou ouverte sur le séjour, installations de ventilation neuves (réseau entièrement neuf) ou avec réutilisation de conduits circulaires métalliques ; local poubelle raccordé non visé (§ 1.1.2.1).",
   "collectif": true,
   "methode": "§ 2.3.2.1.1 : débit minimal [Qmin-INST] et débit maximal foisonné [Qmaxfois-INST] de l'installation calculés selon les § 3.3.2 et 3.3.3 du CPT VMC Hygro / habitat collectif, à partir de Qmini-BE, Qmf et QMf par bouche donnés en Annexe C (Tableaux 19 à 24) ; § 2.3.2.1.2 : colonnes qui se réunissent traitées comme des colonnes distinctes, N du tronçon commun = bouches raccordées sur ce seul tronçon ; § 2.3.2.2 : fuites selon le § 3.3.4 du CPT.",
   "systemes": [
    {
     "nom": "Hygro A",
     "type": "hygroA",
     "tableau_min": "Tableau 19, page 49",
     "tableau_max": "Tableau 22, page 52",
     "colonnes": {
      "Cuisine": {
       "piece": "cuisine",
       "bouche": "hygroréglable à débit complémentaire temporisé 30 min (ALIZÉ HYGRO TEMPO cuisine, type HC)",
       "foisonnement": true
      },
      "SdB1": {
       "piece": "sdb",
       "bouche": "hygroréglable sans débit temporisé (ALIZÉ HYGRO, type HB)",
       "foisonnement": true
      },
      "SdB2": {
       "piece": "sdb",
       "bouche": "hygroréglable sans débit temporisé (ALIZÉ HYGRO, type HB)",
       "foisonnement": true
      },
      "SdB/WC1": {
       "piece": "sdb_wc",
       "bouche": "hygroréglable à débit complémentaire temporisé 30 min (ALIZÉ HYGRO TEMPO ou VISION, type HT ou HV)",
       "foisonnement": true
      },
      "SdB/WC2": {
       "piece": "sdb_wc",
       "bouche": "hygroréglable à débit complémentaire temporisé 30 min (ALIZÉ HYGRO TEMPO ou VISION, type HT ou HV)",
       "foisonnement": true
      },
      "WC": {
       "piece": "wc",
       "bouche": "fixe temporisée 5/30 m³/h, 30 min (ALIZÉ TEMPO ou VISION, type TW ou TWV)",
       "foisonnement": true
      },
      "Autre SdB": {
       "piece": "salle_eau",
       "bouche": "hygroréglable sans débit temporisé (ALIZÉ HYGRO, type HB)",
       "foisonnement": true
      },
      "Autre SdB/WC": {
       "piece": "sdb_wc",
       "bouche": "hygroréglable à débit complémentaire temporisé 30 min (ALIZÉ HYGRO TEMPO ou VISION, type HT ou HV)",
       "foisonnement": true
      },
      "Autre WC": {
       "piece": "wc",
       "bouche": "fixe temporisée 5/30 m³/h, 30 min (ALIZÉ TEMPO ou VISION, type TW ou TWV)",
       "foisonnement": true
      },
      "Salle d'eau": {
       "piece": "salle_eau",
       "bouche": "hygroréglable sans débit temporisé (ALIZÉ HYGRO, type HB)",
       "foisonnement": true
      }
     },
     "lignes": [
      {
       "logement": "F1",
       "pieces_humides": "1 SdB/WC",
       "variante": "1re ligne du logement : pièces supplémentaires Autre SdB, Autre SdB/WC et Salle d'eau (pas d'Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 75
        },
        "SdB/WC1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F1",
       "pieces_humides": "1 SdB/WC",
       "variante": "2e ligne du logement : pièces supplémentaires Autre SdB/WC, Autre WC et Salle d'eau (pas d'Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 75
        },
        "SdB/WC1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F1",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 75
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F2",
       "pieces_humides": "1 SdB/WC",
       "variante": "1re ligne du logement : pièces supplémentaires Autre SdB, Autre SdB/WC et Salle d'eau (pas d'Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 90
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F2",
       "pieces_humides": "1 SdB/WC",
       "variante": "2e ligne du logement : pièces supplémentaires Autre SdB/WC, Autre WC et Salle d'eau (pas d'Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 90
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F2",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 90
        },
        "SdB1": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F3",
       "pieces_humides": "1 SdB/WC",
       "variante": "1re ligne du logement : pièces supplémentaires Autre SdB, Autre SdB/WC et Salle d'eau (pas d'Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 105
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F3",
       "pieces_humides": "1 SdB/WC",
       "variante": "2e ligne du logement : pièces supplémentaires Autre SdB/WC, Autre WC et Salle d'eau (pas d'Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 105
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F3",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 105
        },
        "SdB1": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F4",
       "pieces_humides": "1 SdB/WC",
       "variante": "1re ligne du logement : pièces supplémentaires Autre SdB, Autre SdB/WC et Salle d'eau (pas d'Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 12,
         "qmf": 37,
         "qMf": 120
        },
        "SdB/WC1": {
         "qmin": 30,
         "qmf": 45,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 15,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F4",
       "pieces_humides": "1 SdB/WC",
       "variante": "2e ligne du logement : pièces supplémentaires Autre SdB/WC, Autre WC et Salle d'eau (pas d'Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 12,
         "qmf": 37,
         "qMf": 120
        },
        "SdB/WC1": {
         "qmin": 30,
         "qmf": 45,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 15,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F4",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 12,
         "qmf": 37,
         "qMf": 120
        },
        "SdB1": {
         "qmin": 20,
         "qmf": 45,
         "qMf": 45
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 20,
         "qmf": 45,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F5",
       "pieces_humides": "1 SdB/WC",
       "variante": "1re ligne du logement : pièces supplémentaires Autre SdB, Autre SdB/WC et Salle d'eau (pas d'Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 30,
         "qmf": 45,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 15,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F5",
       "pieces_humides": "1 SdB/WC",
       "variante": "2e ligne du logement : pièces supplémentaires Autre SdB/WC, Autre WC et Salle d'eau (pas d'Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 30,
         "qmf": 45,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 15,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F5",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 20,
         "qmf": 45,
         "qMf": 45
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 20,
         "qmf": 45,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "2 SdB/WC",
       "variante": "1re ligne du logement : pièces supplémentaires Autre SdB, Autre SdB/WC et Salle d'eau (pas d'Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 30,
         "qmf": 45,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 15,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "2 SdB/WC",
       "variante": "2e ligne du logement : pièces supplémentaires Autre SdB/WC, Autre WC et Salle d'eau (pas d'Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 30,
         "qmf": 45,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 15,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "1 SdB/WC, 1 SdB + 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "SdB/WC1": {
         "qmin": 30,
         "qmf": 45,
         "qMf": 45
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 15,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "2 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 20,
         "qmf": 45,
         "qMf": 45
        },
        "SdB2": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "2 SdB/WC",
       "variante": "1re ligne du logement : pièces supplémentaires Autre SdB, Autre SdB/WC et Salle d'eau (pas d'Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 30,
         "qmf": 45,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 15,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "2 SdB/WC",
       "variante": "2e ligne du logement : pièces supplémentaires Autre SdB/WC, Autre WC et Salle d'eau (pas d'Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 30,
         "qmf": 45,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 15,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "1 SdB/WC, 1 SdB + 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "SdB/WC1": {
         "qmin": 30,
         "qmf": 45,
         "qMf": 45
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 15,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "2 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 20,
         "qmf": 45,
         "qMf": 45
        },
        "SdB2": {
         "qmin": 20,
         "qmf": 45,
         "qMf": 45
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 20,
         "qmf": 45,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      }
     ]
    },
    {
     "nom": "Hygro B",
     "type": "hygroB",
     "tableau_min": "Tableau 20, page 50",
     "tableau_max": "Tableau 23, page 53",
     "colonnes": {
      "Cuisine": {
       "piece": "cuisine",
       "bouche": "hygroréglable à débit complémentaire temporisé 30 min (ALIZÉ HYGRO TEMPO cuisine, type HC)",
       "foisonnement": true
      },
      "SdB1": {
       "piece": "sdb",
       "bouche": "hygroréglable sans débit temporisé (ALIZÉ HYGRO, type HB)",
       "foisonnement": true
      },
      "SdB2": {
       "piece": "sdb",
       "bouche": "hygroréglable sans débit temporisé (ALIZÉ HYGRO, type HB)",
       "foisonnement": true
      },
      "SdB/WC1": {
       "piece": "sdb_wc",
       "bouche": "hygroréglable à débit complémentaire temporisé 30 min (ALIZÉ HYGRO TEMPO ou VISION, type HT ou HV)",
       "foisonnement": true
      },
      "SdB/WC2": {
       "piece": "sdb_wc",
       "bouche": "hygroréglable à débit complémentaire temporisé 30 min (ALIZÉ HYGRO TEMPO ou VISION, type HT ou HV)",
       "foisonnement": true
      },
      "WC": {
       "piece": "wc",
       "bouche": "fixe temporisée 5/30 m³/h, 30 min (ALIZÉ TEMPO ou VISION, type TW ou TWV)",
       "foisonnement": true
      },
      "Autre SdB": {
       "piece": "salle_eau",
       "bouche": "hygroréglable sans débit temporisé (ALIZÉ HYGRO, type HB)",
       "foisonnement": true
      },
      "Autre SdB/WC": {
       "piece": "sdb_wc",
       "bouche": "hygroréglable à débit complémentaire temporisé 30 min (ALIZÉ HYGRO TEMPO ou VISION, type HT ou HV)",
       "foisonnement": true
      },
      "Autre WC": {
       "piece": "wc",
       "bouche": "fixe temporisée 5/30 m³/h, 30 min (ALIZÉ TEMPO ou VISION, type TW ou TWV)",
       "foisonnement": true
      },
      "Salle d'eau": {
       "piece": "salle_eau",
       "bouche": "hygroréglable sans débit temporisé (ALIZÉ HYGRO, type HB)",
       "foisonnement": true
      }
     },
     "lignes": [
      {
       "logement": "F1",
       "pieces_humides": "1 SdB/WC",
       "variante": "1re ligne du logement : pièces supplémentaires Autre SdB, Autre SdB/WC et Salle d'eau (pas d'Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 75
        },
        "SdB/WC1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F1",
       "pieces_humides": "1 SdB/WC",
       "variante": "2e ligne du logement : pièces supplémentaires Autre SdB/WC, Autre WC et Salle d'eau (pas d'Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 75
        },
        "SdB/WC1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F1",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 75
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F2",
       "pieces_humides": "1 SdB/WC",
       "variante": "1re ligne du logement : pièces supplémentaires Autre SdB, Autre SdB/WC et Salle d'eau (pas d'Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 90
        },
        "SdB/WC1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F2",
       "pieces_humides": "1 SdB/WC",
       "variante": "2e ligne du logement : pièces supplémentaires Autre SdB/WC, Autre WC et Salle d'eau (pas d'Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 90
        },
        "SdB/WC1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F2",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 90
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F3",
       "pieces_humides": "1 SdB/WC",
       "variante": "1re ligne du logement : pièces supplémentaires Autre SdB, Autre SdB/WC et Salle d'eau (pas d'Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 105
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F3",
       "pieces_humides": "1 SdB/WC",
       "variante": "2e ligne du logement : pièces supplémentaires Autre SdB/WC, Autre WC et Salle d'eau (pas d'Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 105
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F3",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 105
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F4",
       "pieces_humides": "1 SdB/WC",
       "variante": "1re ligne du logement : pièces supplémentaires Autre SdB, Autre SdB/WC et Salle d'eau (pas d'Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 12,
         "qmf": 37,
         "qMf": 120
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F4",
       "pieces_humides": "1 SdB/WC",
       "variante": "2e ligne du logement : pièces supplémentaires Autre SdB/WC, Autre WC et Salle d'eau (pas d'Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 12,
         "qmf": 37,
         "qMf": 120
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F4",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 12,
         "qmf": 37,
         "qMf": 120
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F5",
       "pieces_humides": "1 SdB/WC",
       "variante": "1re ligne du logement : pièces supplémentaires Autre SdB, Autre SdB/WC et Salle d'eau (pas d'Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F5",
       "pieces_humides": "1 SdB/WC",
       "variante": "2e ligne du logement : pièces supplémentaires Autre SdB/WC, Autre WC et Salle d'eau (pas d'Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F5",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "2 SdB/WC",
       "variante": "1re ligne du logement : pièces supplémentaires Autre SdB, Autre SdB/WC et Salle d'eau (pas d'Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 40
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "2 SdB/WC",
       "variante": "2e ligne du logement : pièces supplémentaires Autre SdB/WC, Autre WC et Salle d'eau (pas d'Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 40
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "1 SdB/WC, 1 SdB + 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "SdB/WC1": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 40
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "2 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "SdB2": {
         "qmin": 20,
         "qmf": 45,
         "qMf": 45
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "2 SdB/WC",
       "variante": "1re ligne du logement : pièces supplémentaires Autre SdB, Autre SdB/WC et Salle d'eau (pas d'Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 40
        },
        "SdB/WC2": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 40
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "2 SdB/WC",
       "variante": "2e ligne du logement : pièces supplémentaires Autre SdB/WC, Autre WC et Salle d'eau (pas d'Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 40
        },
        "SdB/WC2": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 40
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "1 SdB/WC, 1 SdB + 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 20,
         "qmf": 45,
         "qMf": 45
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "2 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 20
        },
        "SdB2": {
         "qmin": 20,
         "qmf": 45,
         "qMf": 45
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      }
     ]
    },
    {
     "nom": "Hygro-Gaz",
     "type": "hygroGaz",
     "tableau_min": "Tableau 21, page 51",
     "tableau_max": "Tableau 24, page 54",
     "colonnes": {
      "Cuisine": {
       "piece": "cuisine",
       "bouche": "thermomodulante THERMOGAZ (raccordement de l'appareil à gaz ; commande par cordon)",
       "foisonnement": false
      },
      "SdB1": {
       "piece": "sdb",
       "bouche": "hygroréglable sans débit temporisé (ALIZÉ HYGRO, type HB)",
       "foisonnement": true
      },
      "SdB2": {
       "piece": "sdb",
       "bouche": "hygroréglable sans débit temporisé (ALIZÉ HYGRO, type HB)",
       "foisonnement": true
      },
      "SdB/WC1": {
       "piece": "sdb_wc",
       "bouche": "hygroréglable à débit complémentaire temporisé 30 min (ALIZÉ HYGRO TEMPO ou VISION, type HT ou HV)",
       "foisonnement": true
      },
      "SdB/WC2": {
       "piece": "sdb_wc",
       "bouche": "hygroréglable à débit complémentaire temporisé 30 min (ALIZÉ HYGRO TEMPO ou VISION, type HT ou HV)",
       "foisonnement": true
      },
      "WC": {
       "piece": "wc",
       "bouche": "fixe temporisée 5/30 m³/h, 30 min (ALIZÉ TEMPO ou VISION, type TW ou TWV)",
       "foisonnement": true
      },
      "Autre SdB": {
       "piece": "salle_eau",
       "bouche": "hygroréglable sans débit temporisé (ALIZÉ HYGRO, type HB)",
       "foisonnement": true
      },
      "Autre SdB/WC": {
       "piece": "sdb_wc",
       "bouche": "hygroréglable à débit complémentaire temporisé 30 min (ALIZÉ HYGRO TEMPO ou VISION, type HT ou HV)",
       "foisonnement": true
      },
      "Autre WC": {
       "piece": "wc",
       "bouche": "fixe temporisée 5/30 m³/h, 30 min (ALIZÉ TEMPO ou VISION, type TW ou TWV)",
       "foisonnement": true
      },
      "Salle d'eau": {
       "piece": "salle_eau",
       "bouche": "hygroréglable sans débit temporisé (ALIZÉ HYGRO, type HB)",
       "foisonnement": true
      }
     },
     "lignes": [
      {
       "logement": "F1",
       "pieces_humides": "1 SdB/WC",
       "variante": "1re ligne du logement : pièces supplémentaires Autre SdB, Autre SdB/WC et Salle d'eau (pas d'Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 20,
         "qmf": 100,
         "qMf": 100
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F1",
       "pieces_humides": "1 SdB/WC",
       "variante": "2e ligne du logement : pièces supplémentaires Autre SdB/WC, Autre WC et Salle d'eau (pas d'Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 20,
         "qmf": 100,
         "qMf": 100
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F1",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 20,
         "qmf": 100,
         "qMf": 100
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F2",
       "pieces_humides": "1 SdB/WC",
       "variante": "1re ligne du logement : pièces supplémentaires Autre SdB, Autre SdB/WC et Salle d'eau (pas d'Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 30,
         "qmf": 100,
         "qMf": 100
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F2",
       "pieces_humides": "1 SdB/WC",
       "variante": "2e ligne du logement : pièces supplémentaires Autre SdB/WC, Autre WC et Salle d'eau (pas d'Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 30,
         "qmf": 100,
         "qMf": 100
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F2",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 30,
         "qmf": 100,
         "qMf": 100
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F3",
       "pieces_humides": "1 SdB/WC",
       "variante": "1re ligne du logement : pièces supplémentaires Autre SdB, Autre SdB/WC et Salle d'eau (pas d'Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 105,
         "qMf": 105
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F3",
       "pieces_humides": "1 SdB/WC",
       "variante": "2e ligne du logement : pièces supplémentaires Autre SdB/WC, Autre WC et Salle d'eau (pas d'Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 105,
         "qMf": 105
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F3",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 105,
         "qMf": 105
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F4",
       "pieces_humides": "1 SdB/WC",
       "variante": "1re ligne du logement : pièces supplémentaires Autre SdB, Autre SdB/WC et Salle d'eau (pas d'Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 120,
         "qMf": 120
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F4",
       "pieces_humides": "1 SdB/WC",
       "variante": "2e ligne du logement : pièces supplémentaires Autre SdB/WC, Autre WC et Salle d'eau (pas d'Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 120,
         "qMf": 120
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F4",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 120,
         "qMf": 120
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F5",
       "pieces_humides": "1 SdB/WC",
       "variante": "1re ligne du logement : pièces supplémentaires Autre SdB, Autre SdB/WC et Salle d'eau (pas d'Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F5",
       "pieces_humides": "1 SdB/WC",
       "variante": "2e ligne du logement : pièces supplémentaires Autre SdB/WC, Autre WC et Salle d'eau (pas d'Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F5",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "2 SdB/WC",
       "variante": "1re ligne du logement : pièces supplémentaires Autre SdB, Autre SdB/WC et Salle d'eau (pas d'Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "2 SdB/WC",
       "variante": "2e ligne du logement : pièces supplémentaires Autre SdB/WC, Autre WC et Salle d'eau (pas d'Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "1 SdB/WC, 1 SdB + 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "2 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "SdB2": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "2 SdB/WC",
       "variante": "1re ligne du logement : pièces supplémentaires Autre SdB, Autre SdB/WC et Salle d'eau (pas d'Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "2 SdB/WC",
       "variante": "2e ligne du logement : pièces supplémentaires Autre SdB/WC, Autre WC et Salle d'eau (pas d'Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "1 SdB/WC, 1 SdB + 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "2 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 20
        },
        "SdB2": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      }
     ]
    }
   ],
   "doutes": [
    "Titulaire lu en première page : \"Société ANJOS\" (et non France Air), relevé tel quel.",
    "Chaque logement a deux lignes de mêmes pièces humides (1 SdB/WC, ou 2 SdB/WC en F6-F7) qui ne diffèrent que par les pièces supplémentaires possibles (Autre SdB ou Autre WC) ; la variante l'indique, d'après les tableaux de configuration 16 à 18 (pages 46 à 48).",
    "Plusieurs valeurs paraissent irrégulières mais sont relevées telles qu'imprimées (vérifiées sur image agrandie) : débit minimal cuisine F4 = 12 < F3 = 13 (Hygro A et B) et Qmf cuisine F4 = 37 < F3 = 38 ; Hygro A min F6 \"1 SdB/WC, 1 SdB + 1 WC\" SdB1 = 5 alors que F6 \"2 SdB, 1 WC\" SdB1 = 20 / SdB2 = 10 et F7 \"2 SdB, 1 WC\" SdB2 = 20 ; Hygro B min F6 et F7 dissymétriques (F6 2 SdB/WC : 10 et 13 ; F7 2 SdB/WC : 13 et 13 ; F7 \"1 SdB/WC, 1 SdB + 1 WC\" SdB1 = 20 et SdB/WC1 = 10) ; Hygro B max idem (F6 SdB/WC2 = 38/40, F7 SdB/WC1 et 2 = 38/40, F7 ligne mixte SdB1 = 45). Celles des SdB et SdB/WC correspondent aux bouches différentes des tableaux de configuration 16 et 17 (HB01, HB02 ou HB03 ; HT03 ou HT06 selon la ligne) ; celle de la cuisine F4 (HC04) par rapport à F3 (HC03) n'est pas expliquée par le texte.",
    "Tableau 24 (Hygro-Gaz, maxi) : la colonne Cuisine n'a qu'une valeur sous l'en-tête \"Qmf / QMf\" (sans signe =) ; elle est mise en qmf et qMf (100 en F1 et F2, puis 105, 120, 135).",
    "Les sous-colonnes à valeurs égales (ex. SdB/WC1 \"45 45\" en Hygro A F4-F7) sont relevées telles quelles (qmf = qMf).",
    "Types de bouche tirés des tableaux de configuration 16 à 18 et des § 2.2.2.2.2 à 2.2.2.2.4 (Tableaux 6 à 11). Hygro-Gaz : cuisine équipée de la bouche thermomodulante THERMOGAZ ; selon le CPT elle ne compte pas dans N (foisonnement false). Le Tableau 11 la classe parmi les bouches temporisées (commande par cordon) sans en donner la durée.",
    "Colonne \"Autre SdB\" normalisée en salle_eau (SdB supplémentaire) ; \"SdB1 / SdB2\" en sdb ; les bouches HB01 à HB03 (SdB, Autre SdB, Salle d'eau) sont hygroréglables sans débit temporisé.",
    "§ 2.3.2.4.2 : pour les groupes SIRIUS X ECM POP et SIRIUS FLAT ECM POP, une valeur QminabsINST est imposée pour Qmin-INST par l'algorithme du groupe (Pmin-INST réglée à 95 Pa) : cas particulier non traité par ces tableaux.",
    "Pièces humides de l'ATec écrites sur deux lignes (\"1 SdB / 1 WC\", \"1 SdB/WC / 1 SdB + 1WC\") : reprises avec une virgule. Pages : \"Page 49 sur 85\" = page 49 du PDF (vérifié)."
   ]
  },
  {
   "fichier": "ATec-14.5-23-2315-V3-SUPAIRVENT-Hygro_2026_VFAF-3",
   "reference": "14.5/23-2315_V3",
   "procede": "SUPAIR'VENT HYGRO",
   "titulaire": "ANJOS",
   "validite": {
    "du": "2026-03-16",
    "au": "2032-06-30"
   },
   "domaine": "Logements d'habitation en habitat collectif, cuisine fermée ou ouverte sur le séjour, installations de ventilation neuves (réseau entièrement neuf) ou avec réutilisation de conduits circulaires métalliques ; local poubelle raccordé non visé (§ 1.1.2.1).",
   "collectif": true,
   "methode": "§ 2.3.2.1.1 : débit minimal (Qmin-INST) et débit maximal foisonné (Qmaxfois-INST) de l'installation calculés selon les § 3.3.2 et 3.3.3 du CPT VMC Hygro / habitat collectif, à partir de Qmini-BE, Qmf et QMf par bouche donnés en annexe B (B.1 débits minimaux, B.2 débits maximaux) ; § 2.3.2.1.2 : colonnes qui se réunissent traitées comme des colonnes distinctes ; § 2.3.2.2 : fuites selon le § 3.3 du CPT.",
   "systemes": [
    {
     "nom": "Hygro A",
     "type": "hygroA",
     "tableau_min": "Tableau 17, page 39",
     "tableau_max": "Tableau 20, page 42",
     "colonnes": {
      "Cuisine": {
       "piece": "cuisine",
       "bouche": "hygroréglable temporisée ARCTICA HYGRO TEMPO cuisine (AHC), 30 min",
       "foisonnement": true
      },
      "SdB1": {
       "piece": "sdb",
       "bouche": "hygroréglable ARCTICA HYGRO (AHB)",
       "foisonnement": true
      },
      "SdB2": {
       "piece": "sdb",
       "bouche": "hygroréglable ARCTICA HYGRO (AHB)",
       "foisonnement": true
      },
      "SdB/WC1": {
       "piece": "sdb_wc",
       "bouche": "hygroréglable temporisée ARCTICA HYGRO TEMPO (AHBW) ou VISION à détection de présence (AHBWV), 30 min",
       "foisonnement": true
      },
      "SdB/WC2": {
       "piece": "sdb_wc",
       "bouche": "hygroréglable temporisée ARCTICA HYGRO TEMPO (AHBW) ou VISION à détection de présence (AHBWV), 30 min",
       "foisonnement": true
      },
      "WC": {
       "piece": "wc",
       "bouche": "temporisée ARCTICA TEMPO (AW) ou VISION à détection de présence (AWV) : 5 m³/h, 30 m³/h temporisé 30 min",
       "foisonnement": true
      },
      "Autre SdB": {
       "piece": "salle_eau",
       "bouche": "hygroréglable ARCTICA HYGRO (AHB)",
       "foisonnement": true
      },
      "Autre SdB/WC": {
       "piece": "sdb_wc",
       "bouche": "hygroréglable temporisée ARCTICA HYGRO TEMPO ou VISION (AHBW/AHBWV), 30 min",
       "foisonnement": true
      },
      "Autre WC": {
       "piece": "wc",
       "bouche": "temporisée ARCTICA TEMPO ou VISION (AW/AWV), 30 min",
       "foisonnement": true
      },
      "Salle d'eau": {
       "piece": "salle_eau",
       "bouche": "hygroréglable ARCTICA HYGRO 5-40 (AHB1)",
       "foisonnement": true
      }
     },
     "lignes": [
      {
       "logement": "F1",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB, Autre SdB/WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 75
        },
        "SdB/WC1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F1",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB/WC, Autre WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 75
        },
        "SdB/WC1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F1",
       "pieces_humides": "1 SdB 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 75
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F2",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB, Autre SdB/WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 90
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F2",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB/WC, Autre WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 90
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F2",
       "pieces_humides": "1 SdB 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 90
        },
        "SdB1": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F3",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB, Autre SdB/WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 105
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F3",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB/WC, Autre WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 105
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F3",
       "pieces_humides": "1 SdB 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 105
        },
        "SdB1": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F4",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB, Autre SdB/WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 12,
         "qmf": 37,
         "qMf": 120
        },
        "SdB/WC1": {
         "qmin": 30,
         "qmf": 45,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 15,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F4",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB/WC, Autre WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 12,
         "qmf": 37,
         "qMf": 120
        },
        "SdB/WC1": {
         "qmin": 30,
         "qmf": 45,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 15,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F4",
       "pieces_humides": "1 SdB 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 12,
         "qmf": 37,
         "qMf": 120
        },
        "SdB1": {
         "qmin": 20,
         "qmf": 45,
         "qMf": 45
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 20,
         "qmf": 45,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F5",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB, Autre SdB/WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 30,
         "qmf": 45,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 15,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F5",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB/WC, Autre WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 30,
         "qmf": 45,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 15,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F5",
       "pieces_humides": "1 SdB 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 20,
         "qmf": 45,
         "qMf": 45
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 20,
         "qmf": 45,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "2 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB, Autre SdB/WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 30,
         "qmf": 45,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 15,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "2 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB/WC, Autre WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 30,
         "qmf": 45,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 15,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "1 SdB/WC 1 SdB 1WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "SdB/WC1": {
         "qmin": 30,
         "qmf": 45,
         "qMf": 45
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 15,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "2 SdB 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 20,
         "qmf": 45,
         "qMf": 45
        },
        "SdB2": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "2 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB, Autre SdB/WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 30,
         "qmf": 45,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 15,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "2 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB/WC, Autre WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 30,
         "qmf": 45,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 15,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "1 SdB/WC 1 SdB 1WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "SdB/WC1": {
         "qmin": 30,
         "qmf": 45,
         "qMf": 45
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 15,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "2 SdB 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 20,
         "qmf": 45,
         "qMf": 45
        },
        "SdB2": {
         "qmin": 20,
         "qmf": 45,
         "qMf": 45
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 20,
         "qmf": 45,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      }
     ]
    },
    {
     "nom": "Hygro B",
     "type": "hygroB",
     "tableau_min": "Tableau 18, page 40",
     "tableau_max": "Tableau 21, page 43",
     "colonnes": {
      "Cuisine": {
       "piece": "cuisine",
       "bouche": "hygroréglable temporisée ARCTICA HYGRO TEMPO cuisine (AHC), 30 min",
       "foisonnement": true
      },
      "SdB1": {
       "piece": "sdb",
       "bouche": "hygroréglable ARCTICA HYGRO (AHB)",
       "foisonnement": true
      },
      "SdB2": {
       "piece": "sdb",
       "bouche": "hygroréglable ARCTICA HYGRO (AHB)",
       "foisonnement": true
      },
      "SdB/WC1": {
       "piece": "sdb_wc",
       "bouche": "hygroréglable temporisée ARCTICA HYGRO TEMPO (AHBW) ou VISION à détection de présence (AHBWV), 30 min",
       "foisonnement": true
      },
      "SdB/WC2": {
       "piece": "sdb_wc",
       "bouche": "hygroréglable temporisée ARCTICA HYGRO TEMPO (AHBW) ou VISION à détection de présence (AHBWV), 30 min",
       "foisonnement": true
      },
      "WC": {
       "piece": "wc",
       "bouche": "temporisée ARCTICA TEMPO (AW) ou VISION à détection de présence (AWV) : 5 m³/h, 30 m³/h temporisé 30 min",
       "foisonnement": true
      },
      "Autre SdB": {
       "piece": "salle_eau",
       "bouche": "hygroréglable ARCTICA HYGRO (AHB)",
       "foisonnement": true
      },
      "Autre SdB/WC": {
       "piece": "sdb_wc",
       "bouche": "hygroréglable temporisée ARCTICA HYGRO TEMPO ou VISION (AHBW/AHBWV), 30 min",
       "foisonnement": true
      },
      "Autre WC": {
       "piece": "wc",
       "bouche": "temporisée ARCTICA TEMPO ou VISION (AW/AWV), 30 min",
       "foisonnement": true
      },
      "Salle d'eau": {
       "piece": "salle_eau",
       "bouche": "hygroréglable ARCTICA HYGRO 5-40 (AHB1)",
       "foisonnement": true
      }
     },
     "lignes": [
      {
       "logement": "F1",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB, Autre SdB/WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 75
        },
        "SdB/WC1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F1",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB/WC, Autre WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 75
        },
        "SdB/WC1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F1",
       "pieces_humides": "1 SdB 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 75
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F2",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB, Autre SdB/WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 90
        },
        "SdB/WC1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F2",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB/WC, Autre WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 90
        },
        "SdB/WC1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F2",
       "pieces_humides": "1 SdB 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 90
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F3",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB, Autre SdB/WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 105
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F3",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB/WC, Autre WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 105
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F3",
       "pieces_humides": "1 SdB 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 105
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F4",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB, Autre SdB/WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 12,
         "qmf": 37,
         "qMf": 120
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F4",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB/WC, Autre WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 12,
         "qmf": 37,
         "qMf": 120
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F4",
       "pieces_humides": "1 SdB 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 12,
         "qmf": 37,
         "qMf": 120
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F5",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB, Autre SdB/WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F5",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB/WC, Autre WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F5",
       "pieces_humides": "1 SdB 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "2 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB, Autre SdB/WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 40
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "2 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB/WC, Autre WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 40
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "1 SdB/WC 1 SdB 1WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "SdB/WC1": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 40
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "2 SdB 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "SdB2": {
         "qmin": 20,
         "qmf": 45,
         "qMf": 45
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "2 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB, Autre SdB/WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 40
        },
        "SdB/WC2": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 40
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "2 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB/WC, Autre WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 40
        },
        "SdB/WC2": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 40
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "1 SdB/WC 1 SdB 1WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 20,
         "qmf": 45,
         "qMf": 45
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "2 SdB 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 20
        },
        "SdB2": {
         "qmin": 20,
         "qmf": 45,
         "qMf": 45
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      }
     ]
    },
    {
     "nom": "Hygro-Gaz",
     "type": "hygroGaz",
     "tableau_min": "Tableau 19, page 41",
     "tableau_max": "Tableau 22, page 44",
     "colonnes": {
      "Cuisine": {
       "piece": "cuisine",
       "bouche": "thermomodulante THERMOGAZ (raccordement d'une chaudière gaz)",
       "foisonnement": false
      },
      "SdB1": {
       "piece": "sdb",
       "bouche": "hygroréglable ARCTICA HYGRO (AHB)",
       "foisonnement": true
      },
      "SdB2": {
       "piece": "sdb",
       "bouche": "hygroréglable ARCTICA HYGRO (AHB)",
       "foisonnement": true
      },
      "SdB/WC1": {
       "piece": "sdb_wc",
       "bouche": "hygroréglable temporisée ARCTICA HYGRO TEMPO (AHBW) ou VISION à détection de présence (AHBWV), 30 min",
       "foisonnement": true
      },
      "SdB/WC2": {
       "piece": "sdb_wc",
       "bouche": "hygroréglable temporisée ARCTICA HYGRO TEMPO (AHBW) ou VISION à détection de présence (AHBWV), 30 min",
       "foisonnement": true
      },
      "WC": {
       "piece": "wc",
       "bouche": "temporisée ARCTICA TEMPO (AW) ou VISION à détection de présence (AWV) : 5 m³/h, 30 m³/h temporisé 30 min",
       "foisonnement": true
      },
      "Autre SdB": {
       "piece": "salle_eau",
       "bouche": "hygroréglable ARCTICA HYGRO (AHB)",
       "foisonnement": true
      },
      "Autre SdB/WC": {
       "piece": "sdb_wc",
       "bouche": "hygroréglable temporisée ARCTICA HYGRO TEMPO ou VISION (AHBW/AHBWV), 30 min",
       "foisonnement": true
      },
      "Autre WC": {
       "piece": "wc",
       "bouche": "temporisée ARCTICA TEMPO ou VISION (AW/AWV), 30 min",
       "foisonnement": true
      },
      "Salle d'eau": {
       "piece": "salle_eau",
       "bouche": "hygroréglable ARCTICA HYGRO 5-40 (AHB1)",
       "foisonnement": true
      }
     },
     "lignes": [
      {
       "logement": "F1",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB, Autre SdB/WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 20,
         "qmf": 100,
         "qMf": 100
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F1",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB/WC, Autre WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 20,
         "qmf": 100,
         "qMf": 100
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F1",
       "pieces_humides": "1 SdB 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 20,
         "qmf": 100,
         "qMf": 100
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F2",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB, Autre SdB/WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 30,
         "qmf": 100,
         "qMf": 100
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F2",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB/WC, Autre WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 30,
         "qmf": 100,
         "qMf": 100
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F2",
       "pieces_humides": "1 SdB 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 30,
         "qmf": 100,
         "qMf": 100
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F3",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB, Autre SdB/WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 105,
         "qMf": 105
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F3",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB/WC, Autre WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 105,
         "qMf": 105
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F3",
       "pieces_humides": "1 SdB 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 105,
         "qMf": 105
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F4",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB, Autre SdB/WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 120,
         "qMf": 120
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F4",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB/WC, Autre WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 120,
         "qMf": 120
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F4",
       "pieces_humides": "1 SdB 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 120,
         "qMf": 120
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F5",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB, Autre SdB/WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F5",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB/WC, Autre WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F5",
       "pieces_humides": "1 SdB 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "2 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB, Autre SdB/WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "2 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB/WC, Autre WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "1 SdB/WC 1 SdB 1WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "2 SdB 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "SdB2": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "2 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB, Autre SdB/WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "2 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB/WC, Autre WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "1 SdB/WC 1 SdB 1WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "2 SdB 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 20
        },
        "SdB2": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      }
     ]
    }
   ],
   "doutes": [
    "page 44 (tableau 22, Hygro-Gaz) : la colonne Cuisine n'a qu'une valeur sous l'en-tête \"Qmf QMf\" (sans signe =) ; reportée en qmf = qMf (bouche thermomodulante THERMOGAZ, débit chaudière, non concernée par le foisonnement).",
    "Hygro-Gaz : le CPT exclut le foisonnement sur une colonne qui dessert un appareil à gaz ; le champ foisonnement des bouches autres que la cuisine est laissé à true (type de bouche), c'est à la calculette d'appliquer la règle de colonne.",
    "Lignes en double (même logement, mêmes pièces humides) : elles ne diffèrent que par les pièces supplémentaires prévues (Autre SdB possible dans l'une, Autre WC dans l'autre), d'où le texte de variante tiré des colonnes renseignées.",
    "F6 et F7 \"1 SdB/WC 1 SdB 1WC\" : intitulé du tableau des minimaux (\"1 SdB/WC 1 SdB + 1WC\" dans les tableaux de configurations de l'annexe A).",
    "Les valeurs des six tableaux de l'annexe B sont identiques, ligne à ligne, à celles des systèmes Hygro A, Hygro B et Hygro-Gaz de l'ATec 14.5/17-2273_V9 (même titulaire) ; certaines diffèrent du Qmin nominal de la bouche de l'annexe A (ex. Hygro A F4 à F7 SdB/WC1 : Qmini-BE = 30 pour une AHBW4 15-45/40) : relevées telles quelles.",
    "§ 2.3.2.2 : ce dossier renvoie au § 3.3 du CPT pour les fuites (et non au § 3.3.4 comme d'autres ATec).",
    "§ 2.3.2.4.2 : avec la gamme SPV en régulation \"VAR\", VTI fournit des paramètres complémentaires (PC1 à PC4, Qint1, Qint2) issus d'une procédure interne ; sans effet sur les débits par bouche relevés ici.",
    "Colonne \"Autre SdB/WC\" normalisée en sdb_wc (salle de bains avec WC supplémentaire) et \"Autre SdB\" en salle_eau."
   ]
  },
  {
   "fichier": "ATec-14.5-17-2276-V4-LINDAB-collectifs_2025_UHJH-4",
   "reference": "14.5/17-2276_V4",
   "procede": "Système de ventilation mécanique hygroréglable pour logements collectifs LINDAB",
   "titulaire": "ANJOS",
   "validite": {
    "du": "2025-07-24",
    "au": "2032-06-30"
   },
   "domaine": "Logements d'habitation en habitat collectif, cuisine fermée ou ouverte sur le séjour, en France métropolitaine : installations de ventilation neuves (réseau entièrement neuf) et réutilisation de conduits circulaires métalliques dans les bâtiments d'habitation collective (§ 1.1.2.1).",
   "collectif": true,
   "methode": "§ 2.3.2.1.1 : débit minimal et débit maximal foisonné de l'installation calculés selon le CPT VMC Hygro / habitat collectif § 3.3.2 et 3.3.3, à partir de Qmini-BE, Qmf et QMf par bouche (aménagements du § 3.3 du CPT) donnés au § 2.10.2, annexe B (B.1 débits minimaux, B.2 débits maximaux) ; colonnes réunies traitées comme des colonnes distinctes (§ 2.3.2.1.2).",
   "systemes": [
    {
     "nom": "Système de ventilation mécanique hygroréglable pour logements collectifs LINDAB en Hygro A",
     "type": "hygroA",
     "tableau_min": "Tableau 16, page 43",
     "tableau_max": "Tableau 19, page 46",
     "colonnes": {
      "Cuisine": {
       "piece": "cuisine",
       "bouche": "hygroréglable temporisée (HC ALIZÉ HYGRO TEMPO cuisine, débit nominal temporisé 30 min)",
       "foisonnement": true
      },
      "SdB1": {
       "piece": "sdb",
       "bouche": "hygroréglable (HB)",
       "foisonnement": true
      },
      "SdB2": {
       "piece": "sdb",
       "bouche": "hygroréglable (HB)",
       "foisonnement": true
      },
      "SdB/WC1": {
       "piece": "sdb_wc",
       "bouche": "hygroréglable temporisée (HT, débit complémentaire 30 min)",
       "foisonnement": true
      },
      "SdB/WC2": {
       "piece": "sdb_wc",
       "bouche": "hygroréglable temporisée (HT, débit complémentaire 30 min)",
       "foisonnement": true
      },
      "WC": {
       "piece": "wc",
       "bouche": "fixe temporisée 5/30 (TW ALIZÉ TEMPO ou TWV ALIZÉ VISION, 30 min)",
       "foisonnement": true
      },
      "Autre SdB": {
       "piece": "salle_eau",
       "bouche": "hygroréglable (HB)",
       "foisonnement": true
      },
      "Autre SdB/WC": {
       "piece": "sdb_wc",
       "bouche": "hygroréglable temporisée (HT, débit complémentaire 30 min)",
       "foisonnement": true
      },
      "Autre WC": {
       "piece": "wc",
       "bouche": "fixe temporisée 5/30 (TW ou TWV, 30 min)",
       "foisonnement": true
      },
      "Salle d'eau": {
       "piece": "salle_eau",
       "bouche": "hygroréglable (HB01)",
       "foisonnement": true
      }
     },
     "lignes": [
      {
       "logement": "F1",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre SdB (sans Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 75
        },
        "SdB/WC1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F1",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre WC (sans Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 75
        },
        "SdB/WC1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F1",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 75
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F2",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre SdB (sans Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 90
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F2",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre WC (sans Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 90
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F2",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 90
        },
        "SdB1": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F3",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre SdB (sans Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 105
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F3",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre WC (sans Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 105
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F3",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 105
        },
        "SdB1": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F4",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre SdB (sans Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 12,
         "qmf": 37,
         "qMf": 120
        },
        "SdB/WC1": {
         "qmin": 30,
         "qmf": 45,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 15,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F4",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre WC (sans Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 12,
         "qmf": 37,
         "qMf": 120
        },
        "SdB/WC1": {
         "qmin": 30,
         "qmf": 45,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 15,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F4",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 12,
         "qmf": 37,
         "qMf": 120
        },
        "SdB1": {
         "qmin": 20,
         "qmf": 45,
         "qMf": 45
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 20,
         "qmf": 45,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F5",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre SdB (sans Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 30,
         "qmf": 45,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 15,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F5",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre WC (sans Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 30,
         "qmf": 45,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 15,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F5",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 20,
         "qmf": 45,
         "qMf": 45
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 20,
         "qmf": 45,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "2 SdB/WC",
       "variante": "variante avec Autre SdB (sans Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 30,
         "qmf": 45,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 15,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "2 SdB/WC",
       "variante": "variante avec Autre WC (sans Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 30,
         "qmf": 45,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 15,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "1 SdB/WC, 1 SdB + 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "SdB/WC1": {
         "qmin": 30,
         "qmf": 45,
         "qMf": 45
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 15,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "2 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 20,
         "qmf": 45,
         "qMf": 45
        },
        "SdB2": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "2 SdB/WC",
       "variante": "variante avec Autre SdB (sans Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 30,
         "qmf": 45,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 15,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "2 SdB/WC",
       "variante": "variante avec Autre WC (sans Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 30,
         "qmf": 45,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 15,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "1 SdB/WC, 1 SdB + 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "SdB/WC1": {
         "qmin": 30,
         "qmf": 45,
         "qMf": 45
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 15,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "2 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 20,
         "qmf": 45,
         "qMf": 45
        },
        "SdB2": {
         "qmin": 20,
         "qmf": 45,
         "qMf": 45
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 20,
         "qmf": 45,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      }
     ]
    },
    {
     "nom": "Système de ventilation mécanique hygroréglable pour logements collectifs LINDAB en Hygro B",
     "type": "hygroB",
     "tableau_min": "Tableau 17, page 44",
     "tableau_max": "Tableau 20, page 47",
     "colonnes": {
      "Cuisine": {
       "piece": "cuisine",
       "bouche": "hygroréglable temporisée (HC ALIZÉ HYGRO TEMPO cuisine, débit nominal temporisé 30 min)",
       "foisonnement": true
      },
      "SdB1": {
       "piece": "sdb",
       "bouche": "hygroréglable (HB)",
       "foisonnement": true
      },
      "SdB2": {
       "piece": "sdb",
       "bouche": "hygroréglable (HB)",
       "foisonnement": true
      },
      "SdB/WC1": {
       "piece": "sdb_wc",
       "bouche": "hygroréglable temporisée (HT, débit complémentaire 30 min)",
       "foisonnement": true
      },
      "SdB/WC2": {
       "piece": "sdb_wc",
       "bouche": "hygroréglable temporisée (HT, débit complémentaire 30 min)",
       "foisonnement": true
      },
      "WC": {
       "piece": "wc",
       "bouche": "fixe temporisée 5/30 (TW ALIZÉ TEMPO ou TWV ALIZÉ VISION, 30 min)",
       "foisonnement": true
      },
      "Autre SdB": {
       "piece": "salle_eau",
       "bouche": "hygroréglable (HB)",
       "foisonnement": true
      },
      "Autre SdB/WC": {
       "piece": "sdb_wc",
       "bouche": "hygroréglable temporisée (HT, débit complémentaire 30 min)",
       "foisonnement": true
      },
      "Autre WC": {
       "piece": "wc",
       "bouche": "fixe temporisée 5/30 (TW ou TWV, 30 min)",
       "foisonnement": true
      },
      "Salle d'eau": {
       "piece": "salle_eau",
       "bouche": "hygroréglable (HB01)",
       "foisonnement": true
      }
     },
     "lignes": [
      {
       "logement": "F1",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre SdB (sans Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 75
        },
        "SdB/WC1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F1",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre WC (sans Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 75
        },
        "SdB/WC1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F1",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 75
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F2",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre SdB (sans Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 90
        },
        "SdB/WC1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F2",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre WC (sans Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 90
        },
        "SdB/WC1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F2",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 90
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F3",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre SdB (sans Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 105
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F3",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre WC (sans Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 105
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F3",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 105
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F4",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre SdB (sans Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 12,
         "qmf": 37,
         "qMf": 120
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F4",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre WC (sans Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 12,
         "qmf": 37,
         "qMf": 120
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F4",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 12,
         "qmf": 37,
         "qMf": 120
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F5",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre SdB (sans Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F5",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre WC (sans Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F5",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "2 SdB/WC",
       "variante": "variante avec Autre SdB (sans Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 40
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "2 SdB/WC",
       "variante": "variante avec Autre WC (sans Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 40
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "1 SdB/WC, 1 SdB + 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "SdB/WC1": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 40
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "2 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "SdB2": {
         "qmin": 20,
         "qmf": 45,
         "qMf": 45
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "2 SdB/WC",
       "variante": "variante avec Autre SdB (sans Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 40
        },
        "SdB/WC2": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 40
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "2 SdB/WC",
       "variante": "variante avec Autre WC (sans Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 40
        },
        "SdB/WC2": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 40
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "1 SdB/WC, 1 SdB + 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 20,
         "qmf": 45,
         "qMf": 45
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "2 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 20
        },
        "SdB2": {
         "qmin": 20,
         "qmf": 45,
         "qMf": 45
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      }
     ]
    },
    {
     "nom": "Système de ventilation mécanique hygroréglable pour logements collectifs LINDAB en Hygro-Gaz",
     "type": "hygroGaz",
     "tableau_min": "Tableau 18, page 45",
     "tableau_max": "Tableau 21, page 48",
     "colonnes": {
      "Cuisine": {
       "piece": "cuisine",
       "bouche": "thermomodulante THERMOGAZ (appareil à gaz raccordé)",
       "foisonnement": false
      },
      "SdB1": {
       "piece": "sdb",
       "bouche": "hygroréglable (HB)",
       "foisonnement": true
      },
      "SdB2": {
       "piece": "sdb",
       "bouche": "hygroréglable (HB)",
       "foisonnement": true
      },
      "SdB/WC1": {
       "piece": "sdb_wc",
       "bouche": "hygroréglable temporisée (HT, débit complémentaire 30 min)",
       "foisonnement": true
      },
      "SdB/WC2": {
       "piece": "sdb_wc",
       "bouche": "hygroréglable temporisée (HT, débit complémentaire 30 min)",
       "foisonnement": true
      },
      "WC": {
       "piece": "wc",
       "bouche": "fixe temporisée 5/30 (TW ALIZÉ TEMPO ou TWV ALIZÉ VISION, 30 min)",
       "foisonnement": true
      },
      "Autre SdB": {
       "piece": "salle_eau",
       "bouche": "hygroréglable (HB)",
       "foisonnement": true
      },
      "Autre SdB/WC": {
       "piece": "sdb_wc",
       "bouche": "hygroréglable temporisée (HT, débit complémentaire 30 min)",
       "foisonnement": true
      },
      "Autre WC": {
       "piece": "wc",
       "bouche": "fixe temporisée 5/30 (TW ou TWV, 30 min)",
       "foisonnement": true
      },
      "Salle d'eau": {
       "piece": "salle_eau",
       "bouche": "hygroréglable (HB01)",
       "foisonnement": true
      }
     },
     "lignes": [
      {
       "logement": "F1",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre SdB (sans Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 20,
         "qmf": 100,
         "qMf": 100
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F1",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre WC (sans Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 20,
         "qmf": 100,
         "qMf": 100
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F1",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 20,
         "qmf": 100,
         "qMf": 100
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F2",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre SdB (sans Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 30,
         "qmf": 100,
         "qMf": 100
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F2",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre WC (sans Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 30,
         "qmf": 100,
         "qMf": 100
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F2",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 30,
         "qmf": 100,
         "qMf": 100
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F3",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre SdB (sans Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 105,
         "qMf": 105
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F3",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre WC (sans Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 105,
         "qMf": 105
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F3",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 105,
         "qMf": 105
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F4",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre SdB (sans Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 120,
         "qMf": 120
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F4",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre WC (sans Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 120,
         "qMf": 120
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F4",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 120,
         "qMf": 120
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F5",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre SdB (sans Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F5",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre WC (sans Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F5",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "2 SdB/WC",
       "variante": "variante avec Autre SdB (sans Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "2 SdB/WC",
       "variante": "variante avec Autre WC (sans Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "1 SdB/WC, 1 SdB + 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "2 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "SdB2": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "2 SdB/WC",
       "variante": "variante avec Autre SdB (sans Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "2 SdB/WC",
       "variante": "variante avec Autre WC (sans Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "1 SdB/WC, 1 SdB + 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "2 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 20
        },
        "SdB2": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      }
     ]
    }
   ],
   "doutes": [
    "Pages : la numérotation imprimée (Page N sur 94) correspond à la page N du PDF ; tableaux de débits lus sur les images des pages 43 à 48 (annexe B), types de bouches lus dans l'annexe A (Tableaux 13 à 15, pages 40 à 42) et au § 2.2.2.2 (Tableau 6, page 18 ; § 2.2.1.2 à 2.2.1.4 pour la composition des systèmes).",
    "Dans cet ATec, les valeurs de dimensionnement sont en annexe B et les configurations en annexe A (ordre inverse de certains autres ATec ANJOS).",
    "Les six tableaux de débits sont identiques, valeur par valeur, à ceux de l'ATec EOLIANCE 14.5/18-2291_V5 (mêmes bouches ALIZÉ et mêmes configurations) ; chaque ligne a été lue sur les images de cet ATec.",
    "Chaque typologie à une seule SdB/WC (ou deux SdB/WC) a deux lignes qui ne diffèrent que par les pièces techniques supplémentaires possibles : l'une avec une colonne Autre SdB (sans Autre WC), l'autre avec une colonne Autre WC (sans Autre SdB) ; le champ variante le dit.",
    "Les colonnes Autre SdB, Autre SdB/WC, Autre WC et Salle d'eau sont des pièces techniques supplémentaires possibles (annexe A) ; la salle d'eau au sens de l'ATec couvre aussi buanderie, cellier et séchoir (annexe A.1). Autre SdB normalisée en salle_eau comme demandé par la consigne.",
    "Hygro-Gaz, Tableau 21 page 48 : la cuisine n'a qu'une colonne \"Qmf QMf\" à une seule valeur (100, 100, 105, 120, 135 selon F1 à F7) ; relevée en qmf = qMf. Elle semble correspondre au plus grand du débit maxi et du débit chaudière de la bouche THERMOGAZ prévue en annexe A.4 (20/75/100 à 45/135/100), lecture à confirmer.",
    "Hygro-Gaz : la bouche THERMOGAZ est thermomodulante, donc foisonnement false ; selon le CPT il n'y a pas de foisonnement sur une colonne qui dessert un appareil à gaz, ce que le champ par bouche ne traduit pas à lui seul. L'ATec ne vise pas une installation mélangeant des logements Hygro-Gaz et Hygro A ou B (§ 2.2.1.1).",
    "Cuisine Hygro A et B : bouche HC ALIZÉ HYGRO TEMPO cuisine, hygroréglable avec débit nominal temporisé 30 min (Tableau 7) ; WC : bouche TW (ALIZÉ TEMPO) ou TWV (ALIZÉ VISION) 5/30 m³/h temporisée 30 min (§ 2.2.2.2.3), comptée dans N comme fixe temporisée de 20 à 30 min.",
    "Le texte extrait mélange les colonnes de plusieurs lignes et les en-têtes des tableaux de débits maximaux : toutes les valeurs viennent des images."
   ]
  },
  {
   "fichier": "ATec-14.5-17-2272-V6-ANJOS-CAIROX_2026_UKFR-6",
   "reference": "14.5/17-2272_V6",
   "procede": "Systèmes de ventilation mécanique hygroréglable CAIROX",
   "titulaire": "ANJOS",
   "validite": {
    "du": "2026-08-04",
    "au": "2032-06-30"
   },
   "domaine": "Logements d'habitation en habitat collectif (cuisine fermée ou ouverte), installations de ventilation neuves et réutilisation de conduits circulaires métalliques en habitat collectif ; local poubelle raccordé non visé (§ 1.1.2.1).",
   "collectif": true,
   "methode": "§ 2.3.2.1.1 (page 30) : débits minimal et maximal foisonné de l'installation calculés selon les § 3.3.2 et 3.3.3 du CPT VMC Hygro / habitat collectif (cahier du CSTB 3827_V1), à partir de Qmini-BE, Qmf et QMf par bouche donnés en annexe C ; § 2.3.2.1.2 : colonnes réunies traitées comme colonnes distinctes ; § 2.3.2.2 : fuites selon le § 3.3 du CPT.",
   "systemes": [
    {
     "nom": "CAIROX en Hygro A",
     "type": "hygroA",
     "tableau_min": "Tableau 19, page 47",
     "tableau_max": "Tableau 22, page 50",
     "colonnes": {
      "Cuisine": {
       "piece": "cuisine",
       "bouche": "hygroréglable temporisée 30 min (ALIZÉ HYGRO TEMPO cuisine HC01 à HC06)",
       "foisonnement": true
      },
      "SdB1": {
       "piece": "sdb",
       "bouche": "hygroréglable (ALIZÉ HYGRO HB01, HB02 ou HB03)",
       "foisonnement": true
      },
      "SdB2": {
       "piece": "sdb",
       "bouche": "hygroréglable (ALIZÉ HYGRO HB02 ou HB03)",
       "foisonnement": true
      },
      "SdB/WC1": {
       "piece": "sdb_wc",
       "bouche": "hygroréglable temporisée 30 min (ALIZÉ HYGRO TEMPO HT, ou ALIZÉ HYGRO VISION HV à détection de présence) : HT01, HT03 ou HT04",
       "foisonnement": true
      },
      "SdB/WC2": {
       "piece": "sdb_wc",
       "bouche": "hygroréglable temporisée 30 min (ALIZÉ HYGRO TEMPO HT, ou ALIZÉ HYGRO VISION HV à détection de présence) : HT03",
       "foisonnement": true
      },
      "WC": {
       "piece": "wc",
       "bouche": "fixe double débit 5/30 m³/h temporisée 30 min (ALIZÉ TEMPO TW, ou ALIZÉ VISION TWV à détection de présence)",
       "foisonnement": true
      },
      "Autre SdB": {
       "piece": "salle_eau",
       "bouche": "hygroréglable (ALIZÉ HYGRO HB01, HB02 ou HB03)",
       "foisonnement": true
      },
      "Autre SdB/WC": {
       "piece": "sdb_wc",
       "bouche": "hygroréglable temporisée 30 min (ALIZÉ HYGRO TEMPO HT, ou ALIZÉ HYGRO VISION HV à détection de présence) : HT01, HT03 ou HT05",
       "foisonnement": true
      },
      "Autre WC": {
       "piece": "wc",
       "bouche": "fixe double débit 5/30 m³/h temporisée 30 min (ALIZÉ TEMPO TW, ou ALIZÉ VISION TWV à détection de présence)",
       "foisonnement": true
      },
      "Salle d'eau": {
       "piece": "salle_eau",
       "bouche": "hygroréglable (ALIZÉ HYGRO HB01)",
       "foisonnement": true
      }
     },
     "lignes": [
      {
       "logement": "F1",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires possibles : Autre SdB, Autre SdB/WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 75
        },
        "SdB/WC1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F1",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires possibles : Autre SdB/WC, Autre WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 75
        },
        "SdB/WC1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F1",
       "pieces_humides": "1 SdB + 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 75
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F2",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires possibles : Autre SdB, Autre SdB/WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 90
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F2",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires possibles : Autre SdB/WC, Autre WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 90
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F2",
       "pieces_humides": "1 SdB + 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 90
        },
        "SdB1": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F3",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires possibles : Autre SdB, Autre SdB/WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 105
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F3",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires possibles : Autre SdB/WC, Autre WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 105
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F3",
       "pieces_humides": "1 SdB + 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 105
        },
        "SdB1": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F4",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires possibles : Autre SdB, Autre SdB/WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 12,
         "qmf": 37,
         "qMf": 120
        },
        "SdB/WC1": {
         "qmin": 30,
         "qmf": 45,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 15,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F4",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires possibles : Autre SdB/WC, Autre WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 12,
         "qmf": 37,
         "qMf": 120
        },
        "SdB/WC1": {
         "qmin": 30,
         "qmf": 45,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 15,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F4",
       "pieces_humides": "1 SdB + 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 12,
         "qmf": 37,
         "qMf": 120
        },
        "SdB1": {
         "qmin": 20,
         "qmf": 45,
         "qMf": 45
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 20,
         "qmf": 45,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F5",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires possibles : Autre SdB, Autre SdB/WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 30,
         "qmf": 45,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 15,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F5",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires possibles : Autre SdB/WC, Autre WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 30,
         "qmf": 45,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 15,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F5",
       "pieces_humides": "1 SdB + 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 20,
         "qmf": 45,
         "qMf": 45
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 20,
         "qmf": 45,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "2 SdB/WC",
       "variante": "pièces supplémentaires possibles : Autre SdB, Autre SdB/WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 30,
         "qmf": 45,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 15,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "2 SdB/WC",
       "variante": "pièces supplémentaires possibles : Autre SdB/WC, Autre WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 30,
         "qmf": 45,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 15,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "1 SdB/WC + 1 SdB + 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "SdB/WC1": {
         "qmin": 30,
         "qmf": 45,
         "qMf": 45
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 15,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "2 SdB + 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 20,
         "qmf": 45,
         "qMf": 45
        },
        "SdB2": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "2 SdB/WC",
       "variante": "pièces supplémentaires possibles : Autre SdB, Autre SdB/WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 30,
         "qmf": 45,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 15,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "2 SdB/WC",
       "variante": "pièces supplémentaires possibles : Autre SdB/WC, Autre WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 30,
         "qmf": 45,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 15,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "1 SdB/WC + 1 SdB + 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "SdB/WC1": {
         "qmin": 30,
         "qmf": 45,
         "qMf": 45
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 15,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "2 SdB + 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 20,
         "qmf": 45,
         "qMf": 45
        },
        "SdB2": {
         "qmin": 20,
         "qmf": 45,
         "qMf": 45
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 20,
         "qmf": 45,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      }
     ]
    },
    {
     "nom": "CAIROX en Hygro B",
     "type": "hygroB",
     "tableau_min": "Tableau 20, page 48",
     "tableau_max": "Tableau 23, page 51",
     "colonnes": {
      "Cuisine": {
       "piece": "cuisine",
       "bouche": "hygroréglable temporisée 30 min (ALIZÉ HYGRO TEMPO cuisine HC01 à HC06)",
       "foisonnement": true
      },
      "SdB1": {
       "piece": "sdb",
       "bouche": "hygroréglable (ALIZÉ HYGRO HB01, HB02 ou HB03)",
       "foisonnement": true
      },
      "SdB2": {
       "piece": "sdb",
       "bouche": "hygroréglable (ALIZÉ HYGRO HB03)",
       "foisonnement": true
      },
      "SdB/WC1": {
       "piece": "sdb_wc",
       "bouche": "hygroréglable temporisée 30 min (ALIZÉ HYGRO TEMPO HT, ou ALIZÉ HYGRO VISION HV à détection de présence) : HT01, HT03 ou HT06",
       "foisonnement": true
      },
      "SdB/WC2": {
       "piece": "sdb_wc",
       "bouche": "hygroréglable temporisée 30 min (ALIZÉ HYGRO TEMPO HT, ou ALIZÉ HYGRO VISION HV à détection de présence) : HT06",
       "foisonnement": true
      },
      "WC": {
       "piece": "wc",
       "bouche": "fixe double débit 5/30 m³/h temporisée 30 min (ALIZÉ TEMPO TW, ou ALIZÉ VISION TWV à détection de présence)",
       "foisonnement": true
      },
      "Autre SdB": {
       "piece": "salle_eau",
       "bouche": "hygroréglable (ALIZÉ HYGRO HB01 ou HB02)",
       "foisonnement": true
      },
      "Autre SdB/WC": {
       "piece": "sdb_wc",
       "bouche": "hygroréglable temporisée 30 min (ALIZÉ HYGRO TEMPO HT, ou ALIZÉ HYGRO VISION HV à détection de présence) : HT01 ou HT03",
       "foisonnement": true
      },
      "Autre WC": {
       "piece": "wc",
       "bouche": "fixe double débit 5/30 m³/h temporisée 30 min (ALIZÉ TEMPO TW, ou ALIZÉ VISION TWV à détection de présence)",
       "foisonnement": true
      },
      "Salle d'eau": {
       "piece": "salle_eau",
       "bouche": "hygroréglable (ALIZÉ HYGRO HB01)",
       "foisonnement": true
      }
     },
     "lignes": [
      {
       "logement": "F1",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires possibles : Autre SdB, Autre SdB/WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 75
        },
        "SdB/WC1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F1",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires possibles : Autre SdB/WC, Autre WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 75
        },
        "SdB/WC1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F1",
       "pieces_humides": "1 SdB + 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 75
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F2",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires possibles : Autre SdB, Autre SdB/WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 90
        },
        "SdB/WC1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F2",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires possibles : Autre SdB/WC, Autre WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 90
        },
        "SdB/WC1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F2",
       "pieces_humides": "1 SdB + 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 90
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F3",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires possibles : Autre SdB, Autre SdB/WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 105
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F3",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires possibles : Autre SdB/WC, Autre WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 105
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F3",
       "pieces_humides": "1 SdB + 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 105
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F4",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires possibles : Autre SdB, Autre SdB/WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 12,
         "qmf": 37,
         "qMf": 120
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F4",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires possibles : Autre SdB/WC, Autre WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 12,
         "qmf": 37,
         "qMf": 120
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F4",
       "pieces_humides": "1 SdB + 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 12,
         "qmf": 37,
         "qMf": 120
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F5",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires possibles : Autre SdB, Autre SdB/WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F5",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires possibles : Autre SdB/WC, Autre WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F5",
       "pieces_humides": "1 SdB + 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "2 SdB/WC",
       "variante": "pièces supplémentaires possibles : Autre SdB, Autre SdB/WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 40
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "2 SdB/WC",
       "variante": "pièces supplémentaires possibles : Autre SdB/WC, Autre WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 40
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "1 SdB/WC + 1 SdB + 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "SdB/WC1": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 40
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "2 SdB + 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "SdB2": {
         "qmin": 20,
         "qmf": 45,
         "qMf": 45
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "2 SdB/WC",
       "variante": "pièces supplémentaires possibles : Autre SdB, Autre SdB/WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 40
        },
        "SdB/WC2": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 40
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "2 SdB/WC",
       "variante": "pièces supplémentaires possibles : Autre SdB/WC, Autre WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 40
        },
        "SdB/WC2": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 40
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "1 SdB/WC + 1 SdB + 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 20,
         "qmf": 45,
         "qMf": 45
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "2 SdB + 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 20
        },
        "SdB2": {
         "qmin": 20,
         "qmf": 45,
         "qMf": 45
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      }
     ]
    },
    {
     "nom": "CAIROX en Hygro-Gaz",
     "type": "hygroGaz",
     "tableau_min": "Tableau 21, page 49",
     "tableau_max": "Tableau 24, page 52",
     "colonnes": {
      "Cuisine": {
       "piece": "cuisine",
       "bouche": "thermomodulante THERMOGAZ (20/75/100 à 45/135/100, commande à cordon), raccordement chaudière gaz B11 VMC Gaz",
       "foisonnement": false
      },
      "SdB1": {
       "piece": "sdb",
       "bouche": "hygroréglable (ALIZÉ HYGRO HB01 ou HB02)",
       "foisonnement": true
      },
      "SdB2": {
       "piece": "sdb",
       "bouche": "hygroréglable (ALIZÉ HYGRO HB01 ou HB02)",
       "foisonnement": true
      },
      "SdB/WC1": {
       "piece": "sdb_wc",
       "bouche": "hygroréglable temporisée 30 min (ALIZÉ HYGRO TEMPO HT, ou ALIZÉ HYGRO VISION HV à détection de présence) : HT03",
       "foisonnement": true
      },
      "SdB/WC2": {
       "piece": "sdb_wc",
       "bouche": "hygroréglable temporisée 30 min (ALIZÉ HYGRO TEMPO HT, ou ALIZÉ HYGRO VISION HV à détection de présence) : HT03",
       "foisonnement": true
      },
      "WC": {
       "piece": "wc",
       "bouche": "fixe double débit 5/30 m³/h temporisée 30 min (ALIZÉ TEMPO TW, ou ALIZÉ VISION TWV à détection de présence)",
       "foisonnement": true
      },
      "Autre SdB": {
       "piece": "salle_eau",
       "bouche": "hygroréglable (ALIZÉ HYGRO HB01 ou HB02)",
       "foisonnement": true
      },
      "Autre SdB/WC": {
       "piece": "sdb_wc",
       "bouche": "hygroréglable temporisée 30 min (ALIZÉ HYGRO TEMPO HT, ou ALIZÉ HYGRO VISION HV à détection de présence) : HT01 ou HT03",
       "foisonnement": true
      },
      "Autre WC": {
       "piece": "wc",
       "bouche": "fixe double débit 5/30 m³/h temporisée 30 min (ALIZÉ TEMPO TW, ou ALIZÉ VISION TWV à détection de présence)",
       "foisonnement": true
      },
      "Salle d'eau": {
       "piece": "salle_eau",
       "bouche": "hygroréglable (ALIZÉ HYGRO HB01)",
       "foisonnement": true
      }
     },
     "lignes": [
      {
       "logement": "F1",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires possibles : Autre SdB, Autre SdB/WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 20,
         "qmf": 100,
         "qMf": 100
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F1",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires possibles : Autre SdB/WC, Autre WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 20,
         "qmf": 100,
         "qMf": 100
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F1",
       "pieces_humides": "1 SdB + 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 20,
         "qmf": 100,
         "qMf": 100
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F2",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires possibles : Autre SdB, Autre SdB/WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 30,
         "qmf": 100,
         "qMf": 100
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F2",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires possibles : Autre SdB/WC, Autre WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 30,
         "qmf": 100,
         "qMf": 100
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F2",
       "pieces_humides": "1 SdB + 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 30,
         "qmf": 100,
         "qMf": 100
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F3",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires possibles : Autre SdB, Autre SdB/WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 105,
         "qMf": 105
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F3",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires possibles : Autre SdB/WC, Autre WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 105,
         "qMf": 105
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F3",
       "pieces_humides": "1 SdB + 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 105,
         "qMf": 105
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F4",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires possibles : Autre SdB, Autre SdB/WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 120,
         "qMf": 120
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F4",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires possibles : Autre SdB/WC, Autre WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 120,
         "qMf": 120
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F4",
       "pieces_humides": "1 SdB + 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 120,
         "qMf": 120
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F5",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires possibles : Autre SdB, Autre SdB/WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F5",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires possibles : Autre SdB/WC, Autre WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F5",
       "pieces_humides": "1 SdB + 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "2 SdB/WC",
       "variante": "pièces supplémentaires possibles : Autre SdB, Autre SdB/WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "2 SdB/WC",
       "variante": "pièces supplémentaires possibles : Autre SdB/WC, Autre WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "1 SdB/WC + 1 SdB + 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "2 SdB + 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "SdB2": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "2 SdB/WC",
       "variante": "pièces supplémentaires possibles : Autre SdB, Autre SdB/WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "2 SdB/WC",
       "variante": "pièces supplémentaires possibles : Autre SdB/WC, Autre WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "1 SdB/WC + 1 SdB + 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "2 SdB + 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 20
        },
        "SdB2": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      }
     ]
    }
   ],
   "doutes": [
    "page 52 (Tableau 24, Hygro-Gaz) : la colonne Cuisine n'a qu'une valeur sous l'en-tête \"Qmf QMf\" (100, 105, 120 ou 135) ; relevée comme qmf = qMf.",
    "Hygro-Gaz : la bouche cuisine THERMOGAZ est thermomodulante, elle ne compte pas dans N ; selon le CPT, pas de foisonnement sur la colonne qui dessert l'appareil à gaz (à appliquer par la méthode, pas par ce relevé).",
    "Les lignes d'un même logement à mêmes pièces humides (deux \"1 SdB/WC\", deux \"2 SdB/WC\") ne sont pas nommées par l'ATec : la variante est déduite des colonnes de pièces supplémentaires remplies dans chaque ligne.",
    "Colonnes \"Autre SdB\", \"Autre SdB/WC\", \"Autre WC\", \"Salle d'eau\" : pièces techniques supplémentaires (Annexe B) ; la salle d'eau au sens de l'ATec englobe buanderie, cellier et séchoir (Annexe B.1, page 43).",
    "Plusieurs Qmini-BE diffèrent du débit mini de la bouche posée (ex. Hygro A, F4 et F5, SdB/WC1 = 30 avec HT04 de Qmin 15 ; cuisine F4 = 12 < F3 = 13) : relevés tels qu'imprimés, ils résultent des aménagements du § 3.3 du CPT.",
    "Le type de bouche par colonne est lu dans les tableaux de configurations 16, 17 et 18 (pages 44 à 46) et les durées de temporisation aux § 2.2.2.2.2 et 2.2.2.2.3 (pages 18 à 25) ; HT et HV, TW et TWV sont interchangeables (Annexe B.1)."
   ]
  },
  {
   "fichier": "ATec-14.5-17-2273-V9-ATLANTIC-VMC-Hygro-collective_2026_UHJE-9",
   "reference": "14.5/17-2273_V9",
   "procede": "VMC HYGRO collective ATLANTIC",
   "titulaire": "ANJOS",
   "validite": {
    "du": "2026-10-05",
    "au": "2032-06-30"
   },
   "domaine": "Logements d'habitation en habitat collectif, cuisine fermée ou ouverte sur le séjour, installations de ventilation neuves (réseau entièrement neuf) ou avec réutilisation de conduits circulaires métalliques existants ; local poubelle raccordé non visé (§ 1.1.2.1).",
   "collectif": true,
   "methode": "§ 2.3.2.1.1 : débit minimal (Qmin-INST) et débit maximal foisonné (Qmaxfois-INST) de l'installation calculés selon les § 3.3.2 et 3.3.3 du CPT VMC Hygro / habitat collectif, à partir de Qmini-BE, Qmf et QMf par bouche donnés en annexe C (C.1 débits minimaux, C.2 débits maximaux) ; § 2.3.2.1.2 : colonnes qui se réunissent traitées comme des colonnes distinctes (k du tronçon commun avec N = bouches raccordées sur ce seul tronçon) ; § 2.3.2.2 : fuites selon le § 3.3.4 du CPT.",
   "systemes": [
    {
     "nom": "Hygro A",
     "type": "hygroA",
     "tableau_min": "Tableau 21, page 52",
     "tableau_max": "Tableau 25, page 56",
     "colonnes": {
      "Cuisine": {
       "piece": "cuisine",
       "bouche": "hygroréglable temporisée BHC (30 min)",
       "foisonnement": true
      },
      "SdB1": {
       "piece": "sdb",
       "bouche": "hygroréglable BHB",
       "foisonnement": true
      },
      "SdB2": {
       "piece": "sdb",
       "bouche": "hygroréglable BHB",
       "foisonnement": true
      },
      "SdB/WC1": {
       "piece": "sdb_wc",
       "bouche": "hygroréglable temporisée BHBW (30 min, commande manuelle ou détection de présence)",
       "foisonnement": true
      },
      "SdB/WC2": {
       "piece": "sdb_wc",
       "bouche": "hygroréglable temporisée BHBW (30 min, commande manuelle ou détection de présence)",
       "foisonnement": true
      },
      "WC": {
       "piece": "wc",
       "bouche": "temporisée BAW 5-30 (5 m³/h, 30 m³/h temporisé 30 min, commande manuelle ou détection de présence)",
       "foisonnement": true
      },
      "Autre SdB": {
       "piece": "salle_eau",
       "bouche": "hygroréglable BHB",
       "foisonnement": true
      },
      "Autre SdB/WC": {
       "piece": "sdb_wc",
       "bouche": "hygroréglable temporisée BHBW (30 min)",
       "foisonnement": true
      },
      "Autre WC": {
       "piece": "wc",
       "bouche": "temporisée BAW 5-30 (30 min)",
       "foisonnement": true
      },
      "Salle d'eau": {
       "piece": "salle_eau",
       "bouche": "hygroréglable BHB",
       "foisonnement": true
      }
     },
     "lignes": [
      {
       "logement": "F1",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB, Autre SdB/WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 75
        },
        "SdB/WC1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F1",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB/WC, Autre WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 75
        },
        "SdB/WC1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F1",
       "pieces_humides": "1 SdB 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 75
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F2",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB, Autre SdB/WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 90
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F2",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB/WC, Autre WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 90
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F2",
       "pieces_humides": "1 SdB 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 90
        },
        "SdB1": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F3",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB, Autre SdB/WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 105
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F3",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB/WC, Autre WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 105
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F3",
       "pieces_humides": "1 SdB 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 105
        },
        "SdB1": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F4",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB, Autre SdB/WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 12,
         "qmf": 37,
         "qMf": 120
        },
        "SdB/WC1": {
         "qmin": 30,
         "qmf": 45,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 15,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F4",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB/WC, Autre WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 12,
         "qmf": 37,
         "qMf": 120
        },
        "SdB/WC1": {
         "qmin": 30,
         "qmf": 45,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 15,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F4",
       "pieces_humides": "1 SdB 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 12,
         "qmf": 37,
         "qMf": 120
        },
        "SdB1": {
         "qmin": 20,
         "qmf": 45,
         "qMf": 45
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 20,
         "qmf": 45,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F5",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB, Autre SdB/WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 30,
         "qmf": 45,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 15,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F5",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB/WC, Autre WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 30,
         "qmf": 45,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 15,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F5",
       "pieces_humides": "1 SdB 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 20,
         "qmf": 45,
         "qMf": 45
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 20,
         "qmf": 45,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "2 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB, Autre SdB/WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 30,
         "qmf": 45,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 15,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "2 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB/WC, Autre WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 30,
         "qmf": 45,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 15,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "1 SdB/WC 1 SdB + 1WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "SdB/WC1": {
         "qmin": 30,
         "qmf": 45,
         "qMf": 45
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 15,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "2 SdB 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 20,
         "qmf": 45,
         "qMf": 45
        },
        "SdB2": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "2 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB, Autre SdB/WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 30,
         "qmf": 45,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 15,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "2 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB/WC, Autre WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 30,
         "qmf": 45,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 15,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "1 SdB/WC 1 SdB + 1WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "SdB/WC1": {
         "qmin": 30,
         "qmf": 45,
         "qMf": 45
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 15,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "2 SdB 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 20,
         "qmf": 45,
         "qMf": 45
        },
        "SdB2": {
         "qmin": 20,
         "qmf": 45,
         "qMf": 45
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 20,
         "qmf": 45,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      }
     ]
    },
    {
     "nom": "Hygro Split",
     "type": "hygroSplit",
     "tableau_min": "Tableau 22, page 53",
     "tableau_max": "Tableau 26, page 57",
     "colonnes": {
      "Cuisine": {
       "piece": "cuisine",
       "bouche": "hygroréglable temporisée BHC (30 min)",
       "foisonnement": true
      },
      "SdB1": {
       "piece": "sdb",
       "bouche": "hygroréglable BHB",
       "foisonnement": true
      },
      "SdB2": {
       "piece": "sdb",
       "bouche": "hygroréglable BHB",
       "foisonnement": true
      },
      "SdB/WC1": {
       "piece": "sdb_wc",
       "bouche": "hygroréglable temporisée BHBW ou BHBW2 selon la ligne (30 min)",
       "foisonnement": true
      },
      "SdB/WC2": {
       "piece": "sdb_wc",
       "bouche": "hygroréglable temporisée BHBW ou BHBW2 selon la ligne (30 min)",
       "foisonnement": true
      },
      "WC": {
       "piece": "wc",
       "bouche": "temporisée BAW 5-30 (5 m³/h, 30 m³/h temporisé 30 min, commande manuelle ou détection de présence)",
       "foisonnement": true
      },
      "Autre SdB": {
       "piece": "salle_eau",
       "bouche": "hygroréglable BHB",
       "foisonnement": true
      },
      "Autre SdB/WC": {
       "piece": "sdb_wc",
       "bouche": "hygroréglable temporisée BHBW (30 min)",
       "foisonnement": true
      },
      "Autre WC": {
       "piece": "wc",
       "bouche": "temporisée BAW 5-30 (30 min)",
       "foisonnement": true
      },
      "Salle d'eau": {
       "piece": "salle_eau",
       "bouche": "hygroréglable BHB",
       "foisonnement": true
      }
     },
     "lignes": [
      {
       "logement": "F1",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB, Autre SdB/WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 75
        },
        "SdB/WC1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F1",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB/WC, Autre WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 75
        },
        "SdB/WC1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F1",
       "pieces_humides": "1 SdB 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 75
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F2",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB, Autre SdB/WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 90
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F2",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB/WC, Autre WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 90
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F2",
       "pieces_humides": "1 SdB 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 90
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F3",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB, Autre SdB/WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 105
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F3",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB/WC, Autre WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 105
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F3",
       "pieces_humides": "1 SdB 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 105
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F4",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB, Autre SdB/WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 12,
         "qmf": 37,
         "qMf": 120
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F4",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB/WC, Autre WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 12,
         "qmf": 37,
         "qMf": 120
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F4",
       "pieces_humides": "1 SdB 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 12,
         "qmf": 37,
         "qMf": 120
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F5",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB, Autre SdB/WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F5",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB/WC, Autre WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F5",
       "pieces_humides": "1 SdB 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "2 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB, Autre SdB/WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 40
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "2 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB/WC, Autre WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 40
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "1 SdB/WC 1 SdB 1WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "SdB/WC1": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 40
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "2 SdB 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "SdB2": {
         "qmin": 20,
         "qmf": 45,
         "qMf": 45
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "2 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB, Autre SdB/WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 40
        },
        "SdB/WC2": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 40
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "2 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB/WC, Autre WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 40
        },
        "SdB/WC2": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 40
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "1 SdB/WC 1 SdB 1WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 20,
         "qmf": 45,
         "qMf": 45
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "2 SdB 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 20
        },
        "SdB2": {
         "qmin": 20,
         "qmf": 45,
         "qMf": 45
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      }
     ]
    },
    {
     "nom": "Hygro B",
     "type": "hygroB",
     "tableau_min": "Tableau 23, page 54",
     "tableau_max": "Tableau 27, page 58",
     "colonnes": {
      "Cuisine": {
       "piece": "cuisine",
       "bouche": "hygroréglable temporisée BHC (30 min)",
       "foisonnement": true
      },
      "SdB1": {
       "piece": "sdb",
       "bouche": "hygroréglable BHB",
       "foisonnement": true
      },
      "SdB2": {
       "piece": "sdb",
       "bouche": "hygroréglable BHB",
       "foisonnement": true
      },
      "SdB/WC1": {
       "piece": "sdb_wc",
       "bouche": "hygroréglable temporisée BHBW ou BHBW2 selon la ligne (30 min)",
       "foisonnement": true
      },
      "SdB/WC2": {
       "piece": "sdb_wc",
       "bouche": "hygroréglable temporisée BHBW ou BHBW2 selon la ligne (30 min)",
       "foisonnement": true
      },
      "WC": {
       "piece": "wc",
       "bouche": "temporisée BAW 5-30 (5 m³/h, 30 m³/h temporisé 30 min, commande manuelle ou détection de présence)",
       "foisonnement": true
      },
      "Autre SdB": {
       "piece": "salle_eau",
       "bouche": "hygroréglable BHB",
       "foisonnement": true
      },
      "Autre SdB/WC": {
       "piece": "sdb_wc",
       "bouche": "hygroréglable temporisée BHBW (30 min)",
       "foisonnement": true
      },
      "Autre WC": {
       "piece": "wc",
       "bouche": "temporisée BAW 5-30 (30 min)",
       "foisonnement": true
      },
      "Salle d'eau": {
       "piece": "salle_eau",
       "bouche": "hygroréglable BHB",
       "foisonnement": true
      }
     },
     "lignes": [
      {
       "logement": "F1",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB, Autre SdB/WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 75
        },
        "SdB/WC1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F1",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB/WC, Autre WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 75
        },
        "SdB/WC1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F1",
       "pieces_humides": "1 SdB 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 75
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F2",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB, Autre SdB/WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 90
        },
        "SdB/WC1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F2",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB/WC, Autre WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 90
        },
        "SdB/WC1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F2",
       "pieces_humides": "1 SdB 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 90
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F3",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB, Autre SdB/WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 105
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F3",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB/WC, Autre WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 105
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F3",
       "pieces_humides": "1 SdB 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 105
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F4",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB, Autre SdB/WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 12,
         "qmf": 37,
         "qMf": 120
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F4",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB/WC, Autre WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 12,
         "qmf": 37,
         "qMf": 120
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F4",
       "pieces_humides": "1 SdB 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 12,
         "qmf": 37,
         "qMf": 120
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F5",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB, Autre SdB/WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F5",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB/WC, Autre WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F5",
       "pieces_humides": "1 SdB 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "2 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB, Autre SdB/WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 40
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "2 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB/WC, Autre WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 40
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "1 SdB/WC 1 SdB 1WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "SdB/WC1": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 40
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "2 SdB 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "SdB2": {
         "qmin": 20,
         "qmf": 45,
         "qMf": 45
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "2 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB, Autre SdB/WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 40
        },
        "SdB/WC2": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 40
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "2 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB/WC, Autre WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 40
        },
        "SdB/WC2": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 40
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "1 SdB/WC 1 SdB 1WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 20,
         "qmf": 45,
         "qMf": 45
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "2 SdB 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 20
        },
        "SdB2": {
         "qmin": 20,
         "qmf": 45,
         "qMf": 45
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      }
     ]
    },
    {
     "nom": "Hygro-Gaz",
     "type": "hygroGaz",
     "tableau_min": "Tableau 24, page 55",
     "tableau_max": "Tableau 28, page 59",
     "colonnes": {
      "Cuisine": {
       "piece": "cuisine",
       "bouche": "thermomodulante GBG (raccordement d'une chaudière gaz)",
       "foisonnement": false
      },
      "SdB1": {
       "piece": "sdb",
       "bouche": "hygroréglable BHB",
       "foisonnement": true
      },
      "SdB2": {
       "piece": "sdb",
       "bouche": "hygroréglable BHB",
       "foisonnement": true
      },
      "SdB/WC1": {
       "piece": "sdb_wc",
       "bouche": "hygroréglable temporisée BHBW (30 min)",
       "foisonnement": true
      },
      "SdB/WC2": {
       "piece": "sdb_wc",
       "bouche": "hygroréglable temporisée BHBW (30 min)",
       "foisonnement": true
      },
      "WC": {
       "piece": "wc",
       "bouche": "temporisée BAW 5-30 (5 m³/h, 30 m³/h temporisé 30 min, commande manuelle ou détection de présence)",
       "foisonnement": true
      },
      "Autre SdB": {
       "piece": "salle_eau",
       "bouche": "hygroréglable BHB",
       "foisonnement": true
      },
      "Autre SdB/WC": {
       "piece": "sdb_wc",
       "bouche": "hygroréglable temporisée BHBW (30 min)",
       "foisonnement": true
      },
      "Autre WC": {
       "piece": "wc",
       "bouche": "temporisée BAW 5-30 (30 min)",
       "foisonnement": true
      },
      "Salle d'eau": {
       "piece": "salle_eau",
       "bouche": "hygroréglable BHB",
       "foisonnement": true
      }
     },
     "lignes": [
      {
       "logement": "F1",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB, Autre SdB/WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 20,
         "qmf": 100,
         "qMf": 100
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F1",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB/WC, Autre WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 20,
         "qmf": 100,
         "qMf": 100
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F1",
       "pieces_humides": "1 SdB 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 20,
         "qmf": 100,
         "qMf": 100
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F2",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB, Autre SdB/WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 30,
         "qmf": 100,
         "qMf": 100
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F2",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB/WC, Autre WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 30,
         "qmf": 100,
         "qMf": 100
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F2",
       "pieces_humides": "1 SdB 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 30,
         "qmf": 100,
         "qMf": 100
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F3",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB, Autre SdB/WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 105,
         "qMf": 105
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F3",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB/WC, Autre WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 105,
         "qMf": 105
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F3",
       "pieces_humides": "1 SdB 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 105,
         "qMf": 105
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F4",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB, Autre SdB/WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 120,
         "qMf": 120
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F4",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB/WC, Autre WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 120,
         "qMf": 120
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F4",
       "pieces_humides": "1 SdB 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 120,
         "qMf": 120
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F5",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB, Autre SdB/WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F5",
       "pieces_humides": "1 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB/WC, Autre WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F5",
       "pieces_humides": "1 SdB 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "2 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB, Autre SdB/WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "2 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB/WC, Autre WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "1 SdB/WC 1 SdB 1WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "2 SdB 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "SdB2": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "2 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB, Autre SdB/WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "2 SdB/WC",
       "variante": "pièces supplémentaires prévues : Autre SdB/WC, Autre WC, Salle d'eau",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "1 SdB/WC 1 SdB 1WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "2 SdB 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 20
        },
        "SdB2": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      }
     ]
    }
   ],
   "doutes": [
    "page 59 (tableau 28, Hygro-Gaz) : la colonne Cuisine n'a qu'une valeur sous l'en-tête \"Qmf QMf\" (sans signe =) ; reportée en qmf = qMf (bouche thermomodulante GBG, débit chaudière, non concernée par le foisonnement).",
    "Hygro-Gaz : le CPT exclut le foisonnement sur une colonne qui dessert un appareil à gaz ; le champ foisonnement des bouches autres que la cuisine est laissé à true (type de bouche), c'est à la calculette d'appliquer la règle de colonne.",
    "Lignes en double (même logement, mêmes pièces humides) : elles ne diffèrent que par les pièces supplémentaires prévues (Autre SdB possible dans l'une, Autre WC dans l'autre), d'où le texte de variante tiré des colonnes renseignées.",
    "F6 et F7, pièces humides : le tableau 21 (minimaux Hygro A) écrit \"1 SdB/WC 1 SdB + 1WC\", les autres tableaux de l'annexe C \"1 SdB/WC 1 SdB 1WC\" ; intitulé repris du tableau des minimaux de chaque système.",
    "Certaines valeurs Qmini-BE de l'annexe C diffèrent du Qmin nominal de la bouche donnée en annexe B (ex. Hygro A F4 à F7 SdB/WC1 = 30 m³/h pour une BHBW 15/45-40 ; Hygro Split et Hygro B, SdB avec BHB 10/45 = 20 m³/h) : relevées telles quelles (aménagements du § 3.3 du CPT).",
    "Colonne \"Autre SdB/WC\" normalisée en sdb_wc (salle de bains avec WC supplémentaire) et \"Autre SdB\" en salle_eau.",
    "Hygro Split et Hygro B : selon la ligne, SdB/WC1 et SdB/WC2 sont équipées de BHBW ou de BHBW2 10/40-40 (toutes deux hygroréglables temporisées 30 min, tableau 8)."
   ]
  },
  {
   "fichier": "ATec-14.5-17-2269-V5-ANJOS-ALIZE-collectifs_2026_UKFU-5",
   "reference": "14.5/17-2269_V5",
   "procede": "VMC HYGRORÉGLABLE ALIZÉ pour logements collectifs",
   "titulaire": "ANJOS",
   "validite": {
    "du": "2026-05-28",
    "au": "2032-06-30"
   },
   "domaine": "Logements d'habitation en habitat collectif, cuisine fermée ou ouverte sur le séjour, en France métropolitaine : installations de ventilation neuves (réseau entièrement neuf) et réutilisation de conduits circulaires métalliques dans les bâtiments d'habitation collective (§ 1.1.2.1).",
   "collectif": true,
   "methode": "§ 2.3.2.1.1 : débit minimal et débit maximal foisonné de l'installation calculés selon le CPT VMC Hygro / habitat collectif § 3.3.2 et 3.3.3 (colonne par colonne si chaque conduit collectif a sa tourelle), à partir de Qmini-BE, Qmf et QMf par bouche (aménagements du § 3.3 du CPT) donnés au § 2.10.2, annexe B (B.1 débits minimaux, B.2 débits maximaux) ; colonnes réunies traitées comme des colonnes distinctes (§ 2.3.2.1.2).",
   "systemes": [
    {
     "nom": "VMC HYGRORÉGLABLE ALIZÉ pour logements collectifs en Hygro A",
     "type": "hygroA",
     "tableau_min": "Tableau 17, page 41",
     "tableau_max": "Tableau 21, page 45",
     "colonnes": {
      "Cuisine": {
       "piece": "cuisine",
       "bouche": "hygroréglable temporisée (HC ALIZÉ HYGRO TEMPO cuisine, débit nominal temporisé 30 min)",
       "foisonnement": true
      },
      "SdB1": {
       "piece": "sdb",
       "bouche": "hygroréglable (HB)",
       "foisonnement": true
      },
      "SdB2": {
       "piece": "sdb",
       "bouche": "hygroréglable (HB)",
       "foisonnement": true
      },
      "SdB/WC1": {
       "piece": "sdb_wc",
       "bouche": "hygroréglable temporisée (HT, débit complémentaire 30 min)",
       "foisonnement": true
      },
      "SdB/WC2": {
       "piece": "sdb_wc",
       "bouche": "hygroréglable temporisée (HT, débit complémentaire 30 min)",
       "foisonnement": true
      },
      "WC": {
       "piece": "wc",
       "bouche": "fixe temporisée 5/30 (TW ALIZÉ TEMPO ou TWV ALIZÉ VISION, 30 min)",
       "foisonnement": true
      },
      "Autre SdB": {
       "piece": "salle_eau",
       "bouche": "hygroréglable (HB)",
       "foisonnement": true
      },
      "Autre SdB/WC": {
       "piece": "sdb_wc",
       "bouche": "hygroréglable temporisée (HT, débit complémentaire 30 min)",
       "foisonnement": true
      },
      "Autre WC": {
       "piece": "wc",
       "bouche": "fixe temporisée 5/30 (TW ou TWV, 30 min)",
       "foisonnement": true
      },
      "Salle d'eau": {
       "piece": "salle_eau",
       "bouche": "hygroréglable (HB01)",
       "foisonnement": true
      }
     },
     "lignes": [
      {
       "logement": "F1",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre SdB (sans Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 75
        },
        "SdB/WC1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F1",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre WC (sans Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 75
        },
        "SdB/WC1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F1",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 75
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F2",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre SdB (sans Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 90
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F2",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre WC (sans Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 90
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F2",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 90
        },
        "SdB1": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F3",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre SdB (sans Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 105
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F3",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre WC (sans Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 105
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F3",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 105
        },
        "SdB1": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F4",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre SdB (sans Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 12,
         "qmf": 37,
         "qMf": 120
        },
        "SdB/WC1": {
         "qmin": 30,
         "qmf": 45,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 15,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F4",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre WC (sans Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 12,
         "qmf": 37,
         "qMf": 120
        },
        "SdB/WC1": {
         "qmin": 30,
         "qmf": 45,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 15,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F4",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 12,
         "qmf": 37,
         "qMf": 120
        },
        "SdB1": {
         "qmin": 20,
         "qmf": 45,
         "qMf": 45
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 20,
         "qmf": 45,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F5",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre SdB (sans Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 30,
         "qmf": 45,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 15,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F5",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre WC (sans Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 30,
         "qmf": 45,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 15,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F5",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 20,
         "qmf": 45,
         "qMf": 45
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 20,
         "qmf": 45,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "2 SdB/WC",
       "variante": "variante avec Autre SdB (sans Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 30,
         "qmf": 45,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 15,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "2 SdB/WC",
       "variante": "variante avec Autre WC (sans Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 30,
         "qmf": 45,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 15,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "1 SdB/WC, 1 SdB + 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "SdB/WC1": {
         "qmin": 30,
         "qmf": 45,
         "qMf": 45
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 15,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "2 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 20,
         "qmf": 45,
         "qMf": 45
        },
        "SdB2": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "2 SdB/WC",
       "variante": "variante avec Autre SdB (sans Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 30,
         "qmf": 45,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 15,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "2 SdB/WC",
       "variante": "variante avec Autre WC (sans Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 30,
         "qmf": 45,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 15,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "1 SdB/WC, 1 SdB + 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "SdB/WC1": {
         "qmin": 30,
         "qmf": 45,
         "qMf": 45
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 15,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "2 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 20,
         "qmf": 45,
         "qMf": 45
        },
        "SdB2": {
         "qmin": 20,
         "qmf": 45,
         "qMf": 45
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 20,
         "qmf": 45,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      }
     ]
    },
    {
     "nom": "VMC HYGRORÉGLABLE ALIZÉ pour logements collectifs en Hygro Split",
     "type": "hygroSplit",
     "tableau_min": "Tableau 18, page 42",
     "tableau_max": "Tableau 22, page 46",
     "colonnes": {
      "Cuisine": {
       "piece": "cuisine",
       "bouche": "hygroréglable temporisée (HC ALIZÉ HYGRO TEMPO cuisine, débit nominal temporisé 30 min)",
       "foisonnement": true
      },
      "SdB1": {
       "piece": "sdb",
       "bouche": "hygroréglable (HB)",
       "foisonnement": true
      },
      "SdB2": {
       "piece": "sdb",
       "bouche": "hygroréglable (HB)",
       "foisonnement": true
      },
      "SdB/WC1": {
       "piece": "sdb_wc",
       "bouche": "hygroréglable temporisée (HT, débit complémentaire 30 min)",
       "foisonnement": true
      },
      "SdB/WC2": {
       "piece": "sdb_wc",
       "bouche": "hygroréglable temporisée (HT, débit complémentaire 30 min)",
       "foisonnement": true
      },
      "WC": {
       "piece": "wc",
       "bouche": "fixe temporisée 5/30 (TW ALIZÉ TEMPO ou TWV ALIZÉ VISION, 30 min)",
       "foisonnement": true
      },
      "Autre SdB": {
       "piece": "salle_eau",
       "bouche": "hygroréglable (HB)",
       "foisonnement": true
      },
      "Autre SdB/WC": {
       "piece": "sdb_wc",
       "bouche": "hygroréglable temporisée (HT, débit complémentaire 30 min)",
       "foisonnement": true
      },
      "Autre WC": {
       "piece": "wc",
       "bouche": "fixe temporisée 5/30 (TW ou TWV, 30 min)",
       "foisonnement": true
      },
      "Salle d'eau": {
       "piece": "salle_eau",
       "bouche": "hygroréglable (HB01)",
       "foisonnement": true
      }
     },
     "lignes": [
      {
       "logement": "F1",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre SdB (sans Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 75
        },
        "SdB/WC1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F1",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre WC (sans Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 75
        },
        "SdB/WC1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F1",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 75
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F2",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre SdB (sans Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 90
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F2",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre WC (sans Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 90
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F2",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 90
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F3",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre SdB (sans Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 105
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F3",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre WC (sans Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 105
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F3",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 105
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F4",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre SdB (sans Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 12,
         "qmf": 37,
         "qMf": 120
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F4",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre WC (sans Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 12,
         "qmf": 37,
         "qMf": 120
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F4",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 12,
         "qmf": 37,
         "qMf": 120
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F5",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre SdB (sans Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F5",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre WC (sans Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F5",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "2 SdB/WC",
       "variante": "variante avec Autre SdB (sans Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 40
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "2 SdB/WC",
       "variante": "variante avec Autre WC (sans Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 40
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "1 SdB/WC, 1 SdB + 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "SdB/WC1": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 40
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "2 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "SdB2": {
         "qmin": 20,
         "qmf": 45,
         "qMf": 45
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "2 SdB/WC",
       "variante": "variante avec Autre SdB (sans Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 40
        },
        "SdB/WC2": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 40
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "2 SdB/WC",
       "variante": "variante avec Autre WC (sans Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 40
        },
        "SdB/WC2": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 40
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "1 SdB/WC, 1 SdB + 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 20,
         "qmf": 45,
         "qMf": 45
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "2 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 20
        },
        "SdB2": {
         "qmin": 20,
         "qmf": 45,
         "qMf": 45
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      }
     ]
    },
    {
     "nom": "VMC HYGRORÉGLABLE ALIZÉ pour logements collectifs en Hygro B",
     "type": "hygroB",
     "tableau_min": "Tableau 19, page 43",
     "tableau_max": "Tableau 23, page 47",
     "colonnes": {
      "Cuisine": {
       "piece": "cuisine",
       "bouche": "hygroréglable temporisée (HC ALIZÉ HYGRO TEMPO cuisine, débit nominal temporisé 30 min)",
       "foisonnement": true
      },
      "SdB1": {
       "piece": "sdb",
       "bouche": "hygroréglable (HB)",
       "foisonnement": true
      },
      "SdB2": {
       "piece": "sdb",
       "bouche": "hygroréglable (HB)",
       "foisonnement": true
      },
      "SdB/WC1": {
       "piece": "sdb_wc",
       "bouche": "hygroréglable temporisée (HT, débit complémentaire 30 min)",
       "foisonnement": true
      },
      "SdB/WC2": {
       "piece": "sdb_wc",
       "bouche": "hygroréglable temporisée (HT, débit complémentaire 30 min)",
       "foisonnement": true
      },
      "WC": {
       "piece": "wc",
       "bouche": "fixe temporisée 5/30 (TW ALIZÉ TEMPO ou TWV ALIZÉ VISION, 30 min)",
       "foisonnement": true
      },
      "Autre SdB": {
       "piece": "salle_eau",
       "bouche": "hygroréglable (HB)",
       "foisonnement": true
      },
      "Autre SdB/WC": {
       "piece": "sdb_wc",
       "bouche": "hygroréglable temporisée (HT, débit complémentaire 30 min)",
       "foisonnement": true
      },
      "Autre WC": {
       "piece": "wc",
       "bouche": "fixe temporisée 5/30 (TW ou TWV, 30 min)",
       "foisonnement": true
      },
      "Salle d'eau": {
       "piece": "salle_eau",
       "bouche": "hygroréglable (HB01)",
       "foisonnement": true
      }
     },
     "lignes": [
      {
       "logement": "F1",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre SdB (sans Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 75
        },
        "SdB/WC1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F1",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre WC (sans Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 75
        },
        "SdB/WC1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F1",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 75
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F2",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre SdB (sans Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 90
        },
        "SdB/WC1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F2",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre WC (sans Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 90
        },
        "SdB/WC1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F2",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 90
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F3",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre SdB (sans Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 105
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F3",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre WC (sans Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 105
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F3",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 105
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F4",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre SdB (sans Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 12,
         "qmf": 37,
         "qMf": 120
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F4",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre WC (sans Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 12,
         "qmf": 37,
         "qMf": 120
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F4",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 12,
         "qmf": 37,
         "qMf": 120
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F5",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre SdB (sans Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F5",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre WC (sans Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F5",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "2 SdB/WC",
       "variante": "variante avec Autre SdB (sans Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 40
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "2 SdB/WC",
       "variante": "variante avec Autre WC (sans Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 40
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "1 SdB/WC, 1 SdB + 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "SdB/WC1": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 40
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "2 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "SdB2": {
         "qmin": 20,
         "qmf": 45,
         "qMf": 45
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "2 SdB/WC",
       "variante": "variante avec Autre SdB (sans Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 40
        },
        "SdB/WC2": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 40
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "2 SdB/WC",
       "variante": "variante avec Autre WC (sans Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 40
        },
        "SdB/WC2": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 40
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "1 SdB/WC, 1 SdB + 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 20,
         "qmf": 45,
         "qMf": 45
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "2 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 20
        },
        "SdB2": {
         "qmin": 20,
         "qmf": 45,
         "qMf": 45
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      }
     ]
    },
    {
     "nom": "VMC HYGRORÉGLABLE ALIZÉ pour logements collectifs en Hygro-Gaz",
     "type": "hygroGaz",
     "tableau_min": "Tableau 20, page 44",
     "tableau_max": "Tableau 24, page 48",
     "colonnes": {
      "Cuisine": {
       "piece": "cuisine",
       "bouche": "thermomodulante THERMOGAZ (appareil à gaz raccordé)",
       "foisonnement": false
      },
      "SdB1": {
       "piece": "sdb",
       "bouche": "hygroréglable (HB)",
       "foisonnement": true
      },
      "SdB2": {
       "piece": "sdb",
       "bouche": "hygroréglable (HB)",
       "foisonnement": true
      },
      "SdB/WC1": {
       "piece": "sdb_wc",
       "bouche": "hygroréglable temporisée (HT, débit complémentaire 30 min)",
       "foisonnement": true
      },
      "SdB/WC2": {
       "piece": "sdb_wc",
       "bouche": "hygroréglable temporisée (HT, débit complémentaire 30 min)",
       "foisonnement": true
      },
      "WC": {
       "piece": "wc",
       "bouche": "fixe temporisée 5/30 (TW ALIZÉ TEMPO ou TWV ALIZÉ VISION, 30 min)",
       "foisonnement": true
      },
      "Autre SdB": {
       "piece": "salle_eau",
       "bouche": "hygroréglable (HB)",
       "foisonnement": true
      },
      "Autre SdB/WC": {
       "piece": "sdb_wc",
       "bouche": "hygroréglable temporisée (HT, débit complémentaire 30 min)",
       "foisonnement": true
      },
      "Autre WC": {
       "piece": "wc",
       "bouche": "fixe temporisée 5/30 (TW ou TWV, 30 min)",
       "foisonnement": true
      },
      "Salle d'eau": {
       "piece": "salle_eau",
       "bouche": "hygroréglable (HB01)",
       "foisonnement": true
      }
     },
     "lignes": [
      {
       "logement": "F1",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre SdB (sans Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 20,
         "qmf": 100,
         "qMf": 100
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F1",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre WC (sans Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 20,
         "qmf": 100,
         "qMf": 100
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F1",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 20,
         "qmf": 100,
         "qMf": 100
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F2",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre SdB (sans Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 30,
         "qmf": 100,
         "qMf": 100
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F2",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre WC (sans Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 30,
         "qmf": 100,
         "qMf": 100
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F2",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 30,
         "qmf": 100,
         "qMf": 100
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F3",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre SdB (sans Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 105,
         "qMf": 105
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F3",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre WC (sans Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 105,
         "qMf": 105
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F3",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 105,
         "qMf": 105
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F4",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre SdB (sans Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 120,
         "qMf": 120
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F4",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre WC (sans Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 120,
         "qMf": 120
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F4",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 120,
         "qMf": 120
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F5",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre SdB (sans Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F5",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre WC (sans Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F5",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "2 SdB/WC",
       "variante": "variante avec Autre SdB (sans Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "2 SdB/WC",
       "variante": "variante avec Autre WC (sans Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "1 SdB/WC, 1 SdB + 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "2 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "SdB2": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "2 SdB/WC",
       "variante": "variante avec Autre SdB (sans Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "2 SdB/WC",
       "variante": "variante avec Autre WC (sans Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "1 SdB/WC, 1 SdB + 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "2 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 20
        },
        "SdB2": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      }
     ]
    }
   ],
   "doutes": [
    "Pages : la numérotation imprimée (Page N sur 56) correspond à la page N du PDF ; tableaux de débits lus sur les images des pages 41 à 48 (annexe B), types de bouches lus dans l'annexe A (Tableaux 13 à 16, pages 37 à 40), au Tableau 7 (codification, page 17), au Tableau 8 (bouches cuisine, page 18) et aux § 2.2.1.2 à 2.2.1.5.",
    "La V5 ajoute le système Hygro Split (entrées d'air autoréglables en séjour, hygroréglables en chambres). Ses débits sont ceux de l'Hygro B, sauf pour les deux lignes F2 \"1 SdB/WC\" : SdB/WC1 et Autre SdB/WC à 10 en débit minimal et 28/45 en Qmf/QMf (5 et 20/30 en Hygro B), en cohérence avec la bouche HT03 au lieu de HT01 en annexe A.3.",
    "Les tableaux Hygro A, Hygro B et Hygro-Gaz sont identiques, valeur par valeur, à ceux des ATec EOLIANCE 14.5/18-2291_V5 et LINDAB 14.5/17-2276_V4 (mêmes bouches ALIZÉ) ; chaque ligne a été lue sur les images de cet ATec.",
    "Chaque typologie à une seule SdB/WC (ou deux SdB/WC) a deux lignes qui ne diffèrent que par les pièces techniques supplémentaires possibles : l'une avec une colonne Autre SdB (sans Autre WC), l'autre avec une colonne Autre WC (sans Autre SdB) ; le champ variante le dit.",
    "Les colonnes Autre SdB, Autre SdB/WC, Autre WC et Salle d'eau sont des pièces techniques supplémentaires possibles (annexe A) ; la salle d'eau au sens de l'ATec couvre aussi buanderie, cellier et séchoir (annexe A.1). Autre SdB normalisée en salle_eau comme demandé par la consigne.",
    "Hygro-Gaz, Tableau 24 page 48 : la cuisine n'a qu'une colonne \"Qmf QMf\" à une seule valeur (100, 100, 105, 120, 135 selon F1 à F7) ; relevée en qmf = qMf. Elle semble correspondre au plus grand du débit maxi et du débit chaudière de la bouche THERMOGAZ prévue en annexe A.5 (20/75/100 à 45/135/100), lecture à confirmer.",
    "Hygro-Gaz : la bouche THERMOGAZ est thermomodulante, donc foisonnement false ; selon le CPT il n'y a pas de foisonnement sur une colonne qui dessert un appareil à gaz, ce que le champ par bouche ne traduit pas à lui seul. L'ATec ne vise pas une installation mélangeant des logements Hygro-Gaz et Hygro A, B ou Split (§ 2.2.1.1).",
    "Cuisine Hygro A, Split et B : bouche HC ALIZÉ HYGRO TEMPO cuisine, hygroréglable avec débit nominal temporisé 30 min (Tableau 8, page 18) ; SdB/WC : HT ou HV, débit temporisé 30 min ; WC : TW (ALIZÉ TEMPO) ou TWV (ALIZÉ VISION) 5/30 m³/h temporisée 30 min (§ 2.2.2.2.3), comptée dans N comme fixe temporisée de 20 à 30 min.",
    "Le texte extrait mélange les colonnes de plusieurs lignes et les en-têtes des tableaux de débits maximaux : toutes les valeurs viennent des images."
   ]
  },
  {
   "fichier": "ATec-14.5-17-2278-V4-SP-UNELVENT-collectifs_2025_UHJJ-4",
   "reference": "14.5/17-2278_V4",
   "procede": "VMC hygroréglable S&P UNELVENT pour logements collectifs",
   "titulaire": "Société ANJOS",
   "validite": {
    "du": "2025-12-01",
    "au": "2032-06-30"
   },
   "domaine": "Logements d'habitation en habitat collectif, cuisine fermée ou ouverte sur le séjour, en France métropolitaine : installations de ventilation neuves (réseau entièrement neuf) et réutilisation de conduits circulaires métalliques dans les bâtiments d'habitation collective ; pas d'autre réutilisation de conduits ni de local poubelle raccordé (§ 1.1.2.1).",
   "collectif": true,
   "methode": "§ 2.3.2.1.1 : débit minimal [Qmin-INST] et débit maximal foisonné [Qmaxfois-INST] de l'installation calculés selon le CPT VMC Hygro / habitat collectif (cahier du CSTB 3827_V1) § 3.3.2 et 3.3.3, à partir de Qmini-BE, Qmf et QMf par bouche donnés en annexe C (C.1 débits minimaux, C.2 débits maximaux) ; § 2.3.2.1.2 : colonnes réunies traitées comme des colonnes distinctes ; § 2.3.2.2 : fuites du réseau selon le § 3.3.4 du CPT.",
   "systemes": [
    {
     "nom": "VMC hygroréglable S&P France pour logements collectifs en Hygro A",
     "type": "hygroA",
     "tableau_min": "Tableau 19, page 46",
     "tableau_max": "Tableau 22, page 49",
     "colonnes": {
      "Cuisine": {
       "piece": "cuisine",
       "bouche": "hygroréglable temporisée (HC, BEHC 10-40/75 à 15-45/135, débit nominal temporisé 30 min)",
       "foisonnement": true
      },
      "SdB1": {
       "piece": "sdb",
       "bouche": "hygroréglable (HB, BEHS)",
       "foisonnement": true
      },
      "SdB2": {
       "piece": "sdb",
       "bouche": "hygroréglable (HB, BEHS)",
       "foisonnement": true
      },
      "SdB/WC1": {
       "piece": "sdb_wc",
       "bouche": "hygroréglable temporisée (HT ou HV, BEHS/W ou BEHS/W DP, débit complémentaire 30 min)",
       "foisonnement": true
      },
      "SdB/WC2": {
       "piece": "sdb_wc",
       "bouche": "hygroréglable temporisée (HT ou HV, BEHS/W ou BEHS/W DP, débit complémentaire 30 min)",
       "foisonnement": true
      },
      "WC": {
       "piece": "wc",
       "bouche": "fixe temporisée 5/30 m³/h, 30 min (TW BEHW ou TWV BEHW DP à détection de présence)",
       "foisonnement": true
      },
      "Autre SdB": {
       "piece": "salle_eau",
       "bouche": "hygroréglable (HB, BEHS)",
       "foisonnement": true
      },
      "Autre SdB/WC": {
       "piece": "sdb_wc",
       "bouche": "hygroréglable temporisée (HT ou HV, BEHS/W ou BEHS/W DP, débit complémentaire 30 min)",
       "foisonnement": true
      },
      "Autre WC": {
       "piece": "wc",
       "bouche": "fixe temporisée 5/30 m³/h, 30 min (TW BEHW ou TWV BEHW DP à détection de présence)",
       "foisonnement": true
      },
      "Salle d'eau": {
       "piece": "salle_eau",
       "bouche": "hygroréglable (HB01)",
       "foisonnement": true
      }
     },
     "lignes": [
      {
       "logement": "F1",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre SdB (sans Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 75
        },
        "SdB/WC1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F1",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre WC (sans Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 75
        },
        "SdB/WC1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F1",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 75
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F2",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre SdB (sans Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 90
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F2",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre WC (sans Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 90
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F2",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 90
        },
        "SdB1": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F3",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre SdB (sans Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 105
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F3",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre WC (sans Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 105
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F3",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 105
        },
        "SdB1": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F4",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre SdB (sans Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 12,
         "qmf": 37,
         "qMf": 120
        },
        "SdB/WC1": {
         "qmin": 30,
         "qmf": 45,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 15,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F4",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre WC (sans Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 12,
         "qmf": 37,
         "qMf": 120
        },
        "SdB/WC1": {
         "qmin": 30,
         "qmf": 45,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 15,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F4",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 12,
         "qmf": 37,
         "qMf": 120
        },
        "SdB1": {
         "qmin": 20,
         "qmf": 45,
         "qMf": 45
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 20,
         "qmf": 45,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F5",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre SdB (sans Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 30,
         "qmf": 45,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 15,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F5",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre WC (sans Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 30,
         "qmf": 45,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 15,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F5",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 20,
         "qmf": 45,
         "qMf": 45
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 20,
         "qmf": 45,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "2 SdB/WC",
       "variante": "variante avec Autre SdB (sans Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 30,
         "qmf": 45,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 15,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "2 SdB/WC",
       "variante": "variante avec Autre WC (sans Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 30,
         "qmf": 45,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 15,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "1 SdB/WC, 1 SdB + 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "SdB/WC1": {
         "qmin": 30,
         "qmf": 45,
         "qMf": 45
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 15,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "2 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 20,
         "qmf": 45,
         "qMf": 45
        },
        "SdB2": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "2 SdB/WC",
       "variante": "variante avec Autre SdB (sans Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 30,
         "qmf": 45,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 15,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "2 SdB/WC",
       "variante": "variante avec Autre WC (sans Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 30,
         "qmf": 45,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 15,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "1 SdB/WC, 1 SdB + 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "SdB/WC1": {
         "qmin": 30,
         "qmf": 45,
         "qMf": 45
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 15,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "2 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 20,
         "qmf": 45,
         "qMf": 45
        },
        "SdB2": {
         "qmin": 20,
         "qmf": 45,
         "qMf": 45
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 20,
         "qmf": 45,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      }
     ]
    },
    {
     "nom": "VMC hygroréglable S&P France pour logements collectifs en Hygro B",
     "type": "hygroB",
     "tableau_min": "Tableau 20, page 47",
     "tableau_max": "Tableau 23, page 50",
     "colonnes": {
      "Cuisine": {
       "piece": "cuisine",
       "bouche": "hygroréglable temporisée (HC, BEHC 10-40/75 à 15-45/135, débit nominal temporisé 30 min)",
       "foisonnement": true
      },
      "SdB1": {
       "piece": "sdb",
       "bouche": "hygroréglable (HB, BEHS)",
       "foisonnement": true
      },
      "SdB2": {
       "piece": "sdb",
       "bouche": "hygroréglable (HB, BEHS)",
       "foisonnement": true
      },
      "SdB/WC1": {
       "piece": "sdb_wc",
       "bouche": "hygroréglable temporisée (HT ou HV, BEHS/W ou BEHS/W DP, débit complémentaire 30 min)",
       "foisonnement": true
      },
      "SdB/WC2": {
       "piece": "sdb_wc",
       "bouche": "hygroréglable temporisée (HT ou HV, BEHS/W ou BEHS/W DP, débit complémentaire 30 min)",
       "foisonnement": true
      },
      "WC": {
       "piece": "wc",
       "bouche": "fixe temporisée 5/30 m³/h, 30 min (TW BEHW ou TWV BEHW DP à détection de présence)",
       "foisonnement": true
      },
      "Autre SdB": {
       "piece": "salle_eau",
       "bouche": "hygroréglable (HB, BEHS)",
       "foisonnement": true
      },
      "Autre SdB/WC": {
       "piece": "sdb_wc",
       "bouche": "hygroréglable temporisée (HT ou HV, BEHS/W ou BEHS/W DP, débit complémentaire 30 min)",
       "foisonnement": true
      },
      "Autre WC": {
       "piece": "wc",
       "bouche": "fixe temporisée 5/30 m³/h, 30 min (TW BEHW ou TWV BEHW DP à détection de présence)",
       "foisonnement": true
      },
      "Salle d'eau": {
       "piece": "salle_eau",
       "bouche": "hygroréglable (HB01)",
       "foisonnement": true
      }
     },
     "lignes": [
      {
       "logement": "F1",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre SdB (sans Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 75
        },
        "SdB/WC1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F1",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre WC (sans Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 75
        },
        "SdB/WC1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F1",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 75
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F2",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre SdB (sans Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 90
        },
        "SdB/WC1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F2",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre WC (sans Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 90
        },
        "SdB/WC1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F2",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 90
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F3",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre SdB (sans Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 105
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F3",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre WC (sans Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 105
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F3",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 105
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F4",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre SdB (sans Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 12,
         "qmf": 37,
         "qMf": 120
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F4",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre WC (sans Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 12,
         "qmf": 37,
         "qMf": 120
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F4",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 12,
         "qmf": 37,
         "qMf": 120
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F5",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre SdB (sans Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F5",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre WC (sans Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F5",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "2 SdB/WC",
       "variante": "variante avec Autre SdB (sans Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 13,
         "qmf": 28,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 10,
         "qmf": 38,
         "qMf": 40
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "2 SdB/WC",
       "variante": "variante avec Autre WC (sans Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 13,
         "qmf": 28,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 10,
         "qmf": 38,
         "qMf": 40
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "1 SdB/WC, 1 SdB + 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "SdB/WC1": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 40
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "2 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "SdB2": {
         "qmin": 20,
         "qmf": 45,
         "qMf": 45
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "2 SdB/WC",
       "variante": "variante avec Autre SdB (sans Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 40
        },
        "SdB/WC2": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 40
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "2 SdB/WC",
       "variante": "variante avec Autre WC (sans Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 40
        },
        "SdB/WC2": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 40
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "1 SdB/WC, 1 SdB + 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 20,
         "qmf": 45,
         "qMf": 45
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "2 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 20
        },
        "SdB2": {
         "qmin": 20,
         "qmf": 45,
         "qMf": 45
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      }
     ]
    },
    {
     "nom": "VMC hygroréglable S&P France pour logements collectifs en Hygro-Gaz",
     "type": "hygroGaz",
     "tableau_min": "Tableau 21, page 48",
     "tableau_max": "Tableau 24, page 51",
     "colonnes": {
      "Cuisine": {
       "piece": "cuisine",
       "bouche": "thermomodulante BOAG Qmin/Qmax/Qchaudière (20/75/100 à 45/135/100), appareil à gaz raccordé",
       "foisonnement": false
      },
      "SdB1": {
       "piece": "sdb",
       "bouche": "hygroréglable (HB, BEHS)",
       "foisonnement": true
      },
      "SdB2": {
       "piece": "sdb",
       "bouche": "hygroréglable (HB, BEHS)",
       "foisonnement": true
      },
      "SdB/WC1": {
       "piece": "sdb_wc",
       "bouche": "hygroréglable temporisée (HT ou HV, BEHS/W ou BEHS/W DP, débit complémentaire 30 min)",
       "foisonnement": true
      },
      "SdB/WC2": {
       "piece": "sdb_wc",
       "bouche": "hygroréglable temporisée (HT ou HV, BEHS/W ou BEHS/W DP, débit complémentaire 30 min)",
       "foisonnement": true
      },
      "WC": {
       "piece": "wc",
       "bouche": "fixe temporisée 5/30 m³/h, 30 min (TW BEHW ou TWV BEHW DP à détection de présence)",
       "foisonnement": true
      },
      "Autre SdB": {
       "piece": "salle_eau",
       "bouche": "hygroréglable (HB, BEHS)",
       "foisonnement": true
      },
      "Autre SdB/WC": {
       "piece": "sdb_wc",
       "bouche": "hygroréglable temporisée (HT ou HV, BEHS/W ou BEHS/W DP, débit complémentaire 30 min)",
       "foisonnement": true
      },
      "Autre WC": {
       "piece": "wc",
       "bouche": "fixe temporisée 5/30 m³/h, 30 min (TW BEHW ou TWV BEHW DP à détection de présence)",
       "foisonnement": true
      },
      "Salle d'eau": {
       "piece": "salle_eau",
       "bouche": "hygroréglable (HB01)",
       "foisonnement": true
      }
     },
     "lignes": [
      {
       "logement": "F1",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre SdB (sans Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 20,
         "qmf": 100,
         "qMf": 100
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F1",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre WC (sans Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 20,
         "qmf": 100,
         "qMf": 100
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F1",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 20,
         "qmf": 100,
         "qMf": 100
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F2",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre SdB (sans Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 30,
         "qmf": 100,
         "qMf": 100
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F2",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre WC (sans Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 30,
         "qmf": 100,
         "qMf": 100
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F2",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 30,
         "qmf": 100,
         "qMf": 100
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F3",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre SdB (sans Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 105,
         "qMf": 105
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F3",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre WC (sans Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 105,
         "qMf": 105
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F3",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 105,
         "qMf": 105
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F4",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre SdB (sans Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 120,
         "qMf": 120
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F4",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre WC (sans Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 120,
         "qMf": 120
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F4",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 120,
         "qMf": 120
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F5",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre SdB (sans Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F5",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre WC (sans Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F5",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "2 SdB/WC",
       "variante": "variante avec Autre SdB (sans Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "2 SdB/WC",
       "variante": "variante avec Autre WC (sans Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "1 SdB/WC, 1 SdB + 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "2 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "SdB2": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "2 SdB/WC",
       "variante": "variante avec Autre SdB (sans Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "2 SdB/WC",
       "variante": "variante avec Autre WC (sans Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "1 SdB/WC, 1 SdB + 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "2 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 20
        },
        "SdB2": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      }
     ]
    }
   ],
   "doutes": [
    "Pages : la numérotation imprimée (Page N sur 71) correspond à la page N du PDF ; tableaux lus sur les images des pages 46 à 51 (en zoom pour les pages 49 à 51), types de bouches lus dans l'annexe B (Tableaux 16 à 18, pages 43 à 45, image de la page 44 vérifiée) et au § 2.2.2.2 (Tableaux 6 à 10, pages 15 à 23).",
    "Nom : la couverture porte \"VMC hygroréglable S&P UNELVENT pour logements collectifs\", le Dossier Technique V4 nomme le système \"VMC hygroréglable S&P France pour logements collectifs\" (changement de dénomination listé dans l'historique des versions) ; les noms des systèmes reprennent la dénomination du Dossier Technique.",
    "Page 47, Tableau 20 (Hygro B), deux lignes F6 \"2 SdB/WC\" : Qmini lus SdB/WC1 = 13 et SdB/WC2 = 10, relevés tels qu'imprimés. Or l'annexe B (Tableau 17, page 44) met HT03 en SdB/WC1 et HT06 en SdB/WC2, le Tableau 23 donne 28/45 en SdB/WC1 et 38/40 en SdB/WC2, et ailleurs dans le Tableau 20 HT03 a Qmini 10 et HT06 Qmini 13 : les deux valeurs paraissent inversées (l'ATec VIM 14.5/17-2277_V6, même titulaire, donne 10 puis 13 pour cette ligne). À faire confirmer.",
    "Tableaux 22 à 24 : les colonnes SdB1, SdB2, Autre SdB et Salle d'eau sont titrées \"Qmf = QMf\" (une seule valeur), relevée en qmf et qMf. Hygro-Gaz, Tableau 24 page 51 : la cuisine n'a qu'une colonne \"Qmf QMf\" à une seule valeur (100, 100, 105, 120, 135 de F1 à F7), relevée en qmf = qMf ; elle semble correspondre au plus grand du débit maxi et du débit chaudière de la bouche BOAG prévue en annexe B.4, lecture à confirmer.",
    "Hygro-Gaz : la bouche BOAG est thermomodulante, donc foisonnement false ; selon le CPT il n'y a pas de foisonnement sur une colonne qui dessert un appareil à gaz, ce que le champ par bouche ne traduit pas à lui seul.",
    "WC et Autre WC : bouche TW (BEHW) ou TWV (BEHW DP, détection de présence) 5/30 m³/h temporisée 30 min (tolérance 20 %, Tableau 9), comptée dans N comme fixe temporisée de 20 à 30 min. Cuisine Hygro A et B : bouche HC hygroréglable avec débit nominal temporisé 30 min (Tableau 7).",
    "Chaque typologie à une seule SdB/WC ou à deux SdB/WC a deux lignes qui ne diffèrent que par les pièces techniques supplémentaires possibles : l'une avec Autre SdB (sans Autre WC), l'autre avec Autre WC (sans Autre SdB) ; le champ variante le dit. Les colonnes Autre SdB, Autre SdB/WC, Autre WC et Salle d'eau sont des pièces techniques supplémentaires possibles (annexe B) ; la Salle d'eau au sens de l'ATec couvre aussi buanderie, cellier et séchoir (annexe B.1). Autre SdB normalisée en salle_eau comme demandé par la consigne.",
    "Cellules grises et cellules blanches vides des tableaux de l'annexe C traitées de même : pas de bouche. Le texte extrait mélange les colonnes de plusieurs lignes (par exemple F6 \"1 SdB/WC, 1 SdB + 1 WC\" du Tableau 21 et les en-têtes des Tableaux 22 à 24) : toutes les valeurs viennent des images, recoupées avec le texte là où il est lisible."
   ]
  },
  {
   "fichier": "ATec-14.5-17-2277-V6-VIM-collectifs_2025_UHJI-6",
   "reference": "14.5/17-2277_V6",
   "procede": "VMC hygroréglable VIM pour logements collectifs",
   "titulaire": "Société ANJOS",
   "validite": {
    "du": "2025-11-12",
    "au": "2032-06-30"
   },
   "domaine": "Logements d'habitation en habitat collectif, cuisine fermée ou ouverte sur le séjour, en France métropolitaine : installations de ventilation neuves (réseau entièrement neuf) et réutilisation de conduits circulaires métalliques dans les bâtiments d'habitation collective ; pas d'autre réutilisation de conduits ni de local poubelle raccordé (§ 1.1.2.1).",
   "collectif": true,
   "methode": "§ 2.3.2.1.1 : débit minimal [Qmin-INST] et débit maximal foisonné [Qmaxfois-INST] de l'installation calculés selon le CPT VMC Hygro / habitat collectif (cahier du CSTB 3827_V1) § 3.3.2 et 3.3.3, à partir de Qmini-BE, Qmf et QMf par bouche donnés en annexe C (C.1 débits minimaux, C.2 débits maximaux) ; si chaque conduit collectif a sa tourelle d'extraction (§ 7.422 du Dossier Technique), ces débits se calculent colonne par colonne ; § 2.3.2.1.2 : colonnes réunies traitées comme des colonnes distinctes ; § 2.3.2.2 : fuites du réseau selon le § 3.3.4 du CPT.",
   "systemes": [
    {
     "nom": "VMC hygroréglable VIM pour logements collectifs en Hygro A",
     "type": "hygroA",
     "tableau_min": "Tableau 20, page 51",
     "tableau_max": "Tableau 23, page 54",
     "colonnes": {
      "Cuisine": {
       "piece": "cuisine",
       "bouche": "hygroréglable temporisée (HC ALIZÉ HYGRO TEMPO cuisine 10-40/75 à 15-45/135, débit nominal temporisé 30 min)",
       "foisonnement": true
      },
      "SdB1": {
       "piece": "sdb",
       "bouche": "hygroréglable (HB ALIZÉ HYGRO)",
       "foisonnement": true
      },
      "SdB2": {
       "piece": "sdb",
       "bouche": "hygroréglable (HB ALIZÉ HYGRO)",
       "foisonnement": true
      },
      "SdB/WC1": {
       "piece": "sdb_wc",
       "bouche": "hygroréglable temporisée (HT ALIZÉ HYGRO TEMPO ou HV ALIZÉ HYGRO VISION, débit complémentaire 30 min)",
       "foisonnement": true
      },
      "SdB/WC2": {
       "piece": "sdb_wc",
       "bouche": "hygroréglable temporisée (HT ALIZÉ HYGRO TEMPO ou HV ALIZÉ HYGRO VISION, débit complémentaire 30 min)",
       "foisonnement": true
      },
      "WC": {
       "piece": "wc",
       "bouche": "fixe temporisée 5/30 m³/h, 30 min (TW ALIZÉ TEMPO ou TWV ALIZÉ VISION à détection de présence)",
       "foisonnement": true
      },
      "Autre SdB": {
       "piece": "salle_eau",
       "bouche": "hygroréglable (HB ALIZÉ HYGRO)",
       "foisonnement": true
      },
      "Autre SdB/WC": {
       "piece": "sdb_wc",
       "bouche": "hygroréglable temporisée (HT ALIZÉ HYGRO TEMPO ou HV ALIZÉ HYGRO VISION, débit complémentaire 30 min)",
       "foisonnement": true
      },
      "Autre WC": {
       "piece": "wc",
       "bouche": "fixe temporisée 5/30 m³/h, 30 min (TW ALIZÉ TEMPO ou TWV ALIZÉ VISION à détection de présence)",
       "foisonnement": true
      },
      "Salle d'eau": {
       "piece": "salle_eau",
       "bouche": "hygroréglable (HB01)",
       "foisonnement": true
      }
     },
     "lignes": [
      {
       "logement": "F1",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre SdB (sans Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 75
        },
        "SdB/WC1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F1",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre WC (sans Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 75
        },
        "SdB/WC1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F1",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 75
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F2",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre SdB (sans Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 90
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F2",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre WC (sans Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 90
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F2",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 90
        },
        "SdB1": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F3",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre SdB (sans Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 105
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F3",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre WC (sans Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 105
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F3",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 105
        },
        "SdB1": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F4",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre SdB (sans Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 12,
         "qmf": 37,
         "qMf": 120
        },
        "SdB/WC1": {
         "qmin": 30,
         "qmf": 45,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 15,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F4",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre WC (sans Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 12,
         "qmf": 37,
         "qMf": 120
        },
        "SdB/WC1": {
         "qmin": 30,
         "qmf": 45,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 15,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F4",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 12,
         "qmf": 37,
         "qMf": 120
        },
        "SdB1": {
         "qmin": 20,
         "qmf": 45,
         "qMf": 45
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 20,
         "qmf": 45,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F5",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre SdB (sans Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 30,
         "qmf": 45,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 15,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F5",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre WC (sans Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 30,
         "qmf": 45,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 15,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F5",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 20,
         "qmf": 45,
         "qMf": 45
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 20,
         "qmf": 45,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "2 SdB/WC",
       "variante": "variante avec Autre SdB (sans Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 30,
         "qmf": 45,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 15,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "2 SdB/WC",
       "variante": "variante avec Autre WC (sans Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 30,
         "qmf": 45,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 15,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "1 SdB/WC, 1 SdB + 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "SdB/WC1": {
         "qmin": 30,
         "qmf": 45,
         "qMf": 45
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 15,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "2 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 20,
         "qmf": 45,
         "qMf": 45
        },
        "SdB2": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "2 SdB/WC",
       "variante": "variante avec Autre SdB (sans Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 30,
         "qmf": 45,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 15,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "2 SdB/WC",
       "variante": "variante avec Autre WC (sans Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 30,
         "qmf": 45,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 15,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "1 SdB/WC, 1 SdB + 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "SdB/WC1": {
         "qmin": 30,
         "qmf": 45,
         "qMf": 45
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 15,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "2 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 20,
         "qmf": 45,
         "qMf": 45
        },
        "SdB2": {
         "qmin": 20,
         "qmf": 45,
         "qMf": 45
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 20,
         "qmf": 45,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      }
     ]
    },
    {
     "nom": "VMC hygroréglable VIM pour logements collectifs en Hygro B",
     "type": "hygroB",
     "tableau_min": "Tableau 21, page 52",
     "tableau_max": "Tableau 24, page 55",
     "colonnes": {
      "Cuisine": {
       "piece": "cuisine",
       "bouche": "hygroréglable temporisée (HC ALIZÉ HYGRO TEMPO cuisine 10-40/75 à 15-45/135, débit nominal temporisé 30 min)",
       "foisonnement": true
      },
      "SdB1": {
       "piece": "sdb",
       "bouche": "hygroréglable (HB ALIZÉ HYGRO)",
       "foisonnement": true
      },
      "SdB2": {
       "piece": "sdb",
       "bouche": "hygroréglable (HB ALIZÉ HYGRO)",
       "foisonnement": true
      },
      "SdB/WC1": {
       "piece": "sdb_wc",
       "bouche": "hygroréglable temporisée (HT ALIZÉ HYGRO TEMPO ou HV ALIZÉ HYGRO VISION, débit complémentaire 30 min)",
       "foisonnement": true
      },
      "SdB/WC2": {
       "piece": "sdb_wc",
       "bouche": "hygroréglable temporisée (HT ALIZÉ HYGRO TEMPO ou HV ALIZÉ HYGRO VISION, débit complémentaire 30 min)",
       "foisonnement": true
      },
      "WC": {
       "piece": "wc",
       "bouche": "fixe temporisée 5/30 m³/h, 30 min (TW ALIZÉ TEMPO ou TWV ALIZÉ VISION à détection de présence)",
       "foisonnement": true
      },
      "Autre SdB": {
       "piece": "salle_eau",
       "bouche": "hygroréglable (HB ALIZÉ HYGRO)",
       "foisonnement": true
      },
      "Autre SdB/WC": {
       "piece": "sdb_wc",
       "bouche": "hygroréglable temporisée (HT ALIZÉ HYGRO TEMPO ou HV ALIZÉ HYGRO VISION, débit complémentaire 30 min)",
       "foisonnement": true
      },
      "Autre WC": {
       "piece": "wc",
       "bouche": "fixe temporisée 5/30 m³/h, 30 min (TW ALIZÉ TEMPO ou TWV ALIZÉ VISION à détection de présence)",
       "foisonnement": true
      },
      "Salle d'eau": {
       "piece": "salle_eau",
       "bouche": "hygroréglable (HB01)",
       "foisonnement": true
      }
     },
     "lignes": [
      {
       "logement": "F1",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre SdB (sans Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 75
        },
        "SdB/WC1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F1",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre WC (sans Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 75
        },
        "SdB/WC1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F1",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 75
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F2",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre SdB (sans Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 90
        },
        "SdB/WC1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F2",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre WC (sans Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 90
        },
        "SdB/WC1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F2",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 90
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F3",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre SdB (sans Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 105
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F3",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre WC (sans Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 105
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F3",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 105
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F4",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre SdB (sans Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 12,
         "qmf": 37,
         "qMf": 120
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F4",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre WC (sans Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 12,
         "qmf": 37,
         "qMf": 120
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F4",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 12,
         "qmf": 37,
         "qMf": 120
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F5",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre SdB (sans Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F5",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre WC (sans Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F5",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "2 SdB/WC",
       "variante": "variante avec Autre SdB (sans Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 40
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "2 SdB/WC",
       "variante": "variante avec Autre WC (sans Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 40
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "1 SdB/WC, 1 SdB + 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "SdB/WC1": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 40
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "2 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "SdB2": {
         "qmin": 20,
         "qmf": 45,
         "qMf": 45
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "2 SdB/WC",
       "variante": "variante avec Autre SdB (sans Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 40
        },
        "SdB/WC2": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 40
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "2 SdB/WC",
       "variante": "variante avec Autre WC (sans Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 40
        },
        "SdB/WC2": {
         "qmin": 13,
         "qmf": 38,
         "qMf": 40
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "1 SdB/WC, 1 SdB + 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 20,
         "qmf": 45,
         "qMf": 45
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "2 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 21,
         "qmf": 45,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 20
        },
        "SdB2": {
         "qmin": 20,
         "qmf": 45,
         "qMf": 45
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      }
     ]
    },
    {
     "nom": "VMC hygroréglable VIM pour logements collectifs en Hygro-Gaz",
     "type": "hygroGaz",
     "tableau_min": "Tableau 22, page 53",
     "tableau_max": "Tableau 25, page 56",
     "colonnes": {
      "Cuisine": {
       "piece": "cuisine",
       "bouche": "thermomodulante THERMOGAZ Qmin/Qmax/Qchaudière (20/75/100 à 45/135/100), appareil à gaz raccordé",
       "foisonnement": false
      },
      "SdB1": {
       "piece": "sdb",
       "bouche": "hygroréglable (HB ALIZÉ HYGRO)",
       "foisonnement": true
      },
      "SdB2": {
       "piece": "sdb",
       "bouche": "hygroréglable (HB ALIZÉ HYGRO)",
       "foisonnement": true
      },
      "SdB/WC1": {
       "piece": "sdb_wc",
       "bouche": "hygroréglable temporisée (HT ALIZÉ HYGRO TEMPO ou HV ALIZÉ HYGRO VISION, débit complémentaire 30 min)",
       "foisonnement": true
      },
      "SdB/WC2": {
       "piece": "sdb_wc",
       "bouche": "hygroréglable temporisée (HT ALIZÉ HYGRO TEMPO ou HV ALIZÉ HYGRO VISION, débit complémentaire 30 min)",
       "foisonnement": true
      },
      "WC": {
       "piece": "wc",
       "bouche": "fixe temporisée 5/30 m³/h, 30 min (TW ALIZÉ TEMPO ou TWV ALIZÉ VISION à détection de présence)",
       "foisonnement": true
      },
      "Autre SdB": {
       "piece": "salle_eau",
       "bouche": "hygroréglable (HB ALIZÉ HYGRO)",
       "foisonnement": true
      },
      "Autre SdB/WC": {
       "piece": "sdb_wc",
       "bouche": "hygroréglable temporisée (HT ALIZÉ HYGRO TEMPO ou HV ALIZÉ HYGRO VISION, débit complémentaire 30 min)",
       "foisonnement": true
      },
      "Autre WC": {
       "piece": "wc",
       "bouche": "fixe temporisée 5/30 m³/h, 30 min (TW ALIZÉ TEMPO ou TWV ALIZÉ VISION à détection de présence)",
       "foisonnement": true
      },
      "Salle d'eau": {
       "piece": "salle_eau",
       "bouche": "hygroréglable (HB01)",
       "foisonnement": true
      }
     },
     "lignes": [
      {
       "logement": "F1",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre SdB (sans Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 20,
         "qmf": 100,
         "qMf": 100
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F1",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre WC (sans Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 20,
         "qmf": 100,
         "qMf": 100
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F1",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 20,
         "qmf": 100,
         "qMf": 100
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F2",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre SdB (sans Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 30,
         "qmf": 100,
         "qMf": 100
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F2",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre WC (sans Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 30,
         "qmf": 100,
         "qMf": 100
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F2",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 30,
         "qmf": 100,
         "qMf": 100
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F3",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre SdB (sans Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 105,
         "qMf": 105
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F3",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre WC (sans Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 105,
         "qMf": 105
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F3",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 105,
         "qMf": 105
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F4",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre SdB (sans Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 120,
         "qMf": 120
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F4",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre WC (sans Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 120,
         "qMf": 120
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F4",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 120,
         "qMf": 120
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F5",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre SdB (sans Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F5",
       "pieces_humides": "1 SdB/WC",
       "variante": "variante avec Autre WC (sans Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F5",
       "pieces_humides": "1 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "2 SdB/WC",
       "variante": "variante avec Autre SdB (sans Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "2 SdB/WC",
       "variante": "variante avec Autre WC (sans Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "1 SdB/WC, 1 SdB + 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F6",
       "pieces_humides": "2 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "SdB2": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "2 SdB/WC",
       "variante": "variante avec Autre SdB (sans Autre WC)",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "2 SdB/WC",
       "variante": "variante avec Autre WC (sans Autre SdB)",
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "SdB/WC2": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "1 SdB/WC, 1 SdB + 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        },
        "SdB/WC1": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB/WC": {
         "qmin": 10,
         "qmf": 28,
         "qMf": 45
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      },
      {
       "logement": "F7",
       "pieces_humides": "2 SdB, 1 WC",
       "variante": null,
       "bouches": {
        "Cuisine": {
         "qmin": 45,
         "qmf": 135,
         "qMf": 135
        },
        "SdB1": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 20
        },
        "SdB2": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 20
        },
        "WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Autre SdB": {
         "qmin": 10,
         "qmf": 20,
         "qMf": 20
        },
        "Autre SdB/WC": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 30
        },
        "Autre WC": {
         "qmin": 5,
         "qmf": 5,
         "qMf": 30
        },
        "Salle d'eau": {
         "qmin": 5,
         "qmf": 20,
         "qMf": 20
        }
       }
      }
     ]
    }
   ],
   "doutes": [
    "Pages : la numérotation imprimée (Page N sur 88) correspond à la page N du PDF ; tableaux lus sur les images des pages 51 à 56 (en zoom pour les pages 52 et 54 à 56), types de bouches lus dans l'annexe B (Tableaux 17 à 19, pages 48 à 50, image de la page 48 vérifiée) et au § 2.2.2.2 (Tableaux 6 à 10, pages 17 à 25).",
    "Page 54, Tableau 23 (Hygro A, débits maximaux) : la colonne Autre WC porte 28/45 (et non 5/30) sur six lignes, la seconde ligne \"1 SdB/WC\" de F4 et de F5, la seconde ligne \"2 SdB/WC\" et la ligne \"1 SdB/WC, 1 SdB + 1 WC\" de F6 et de F7. Relevé tel qu'imprimé (le texte extrait dit la même chose). Incohérent avec la bouche prévue (TW 5/30 en Autre WC, annexe B Tableau 17), avec le Qmini 5 du Tableau 20 et avec les autres lignes et tableaux (5/30) ; l'ATec S&P 14.5/17-2278_V4 donne 5/30 sur ces lignes. La V6 est une révision d'office \"données des tableaux 12 et 23 actualisées\" : erreur probable de l'ATec, à faire confirmer avant d'utiliser ces six valeurs.",
    "Tableau 21 (Hygro B), F6 \"2 SdB/WC\" : Qmini SdB/WC1 = 10, SdB/WC2 = 13, cohérents avec l'annexe B (HT03 puis HT06) et le Tableau 24 ; l'ATec S&P 14.5/17-2278_V4 imprime ces deux valeurs dans l'ordre inverse.",
    "Tableaux 23 à 25 : les colonnes SdB1, SdB2, Autre SdB et Salle d'eau sont titrées \"Qmf = QMf\" (une seule valeur), relevée en qmf et qMf. Hygro-Gaz, Tableau 25 page 56 : la cuisine n'a qu'une colonne \"Qmf QMf\" à une seule valeur (100, 100, 105, 120, 135 de F1 à F7), relevée en qmf = qMf ; elle semble correspondre au plus grand du débit maxi et du débit chaudière de la bouche THERMOGAZ prévue en annexe B.4, lecture à confirmer.",
    "Hygro-Gaz : la bouche THERMOGAZ est thermomodulante, donc foisonnement false ; selon le CPT il n'y a pas de foisonnement sur une colonne qui dessert un appareil à gaz, ce que le champ par bouche ne traduit pas à lui seul.",
    "WC et Autre WC : bouche TW (ALIZÉ TEMPO) ou TWV (ALIZÉ VISION, détection de présence) 5/30 m³/h temporisée 30 min (tolérance 20 %, Tableau 9), comptée dans N comme fixe temporisée de 20 à 30 min. Cuisine Hygro A et B : bouche HC ALIZÉ HYGRO TEMPO hygroréglable avec débit nominal temporisé 30 min (Tableau 7).",
    "Chaque typologie à une seule SdB/WC ou à deux SdB/WC a deux lignes qui ne diffèrent que par les pièces techniques supplémentaires possibles : l'une avec Autre SdB (sans Autre WC), l'autre avec Autre WC (sans Autre SdB) ; le champ variante le dit. Les colonnes Autre SdB, Autre SdB/WC, Autre WC et Salle d'eau sont des pièces techniques supplémentaires possibles (annexe B) ; la Salle d'eau au sens de l'ATec couvre aussi buanderie, cellier et séchoir (annexe B.1). Autre SdB normalisée en salle_eau comme demandé par la consigne.",
    "Le procédé comprend aussi une variante à tourelles d'extraction (une par conduit collectif) : dans ce cas le foisonnement et les débits de l'installation se calculent colonne par colonne (§ 2.3.2.1.1). Le texte extrait mélange les colonnes de plusieurs lignes : toutes les valeurs viennent des images, recoupées avec le texte là où il est lisible."
   ]
  }
 ]
};
  if (typeof module !== "undefined" && module.exports) module.exports = A;
  else racine.AVIS_TECHNIQUES = A;
})(typeof window !== "undefined" ? window : this);
