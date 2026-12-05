# Calculette Gaine technique logement

Calculette web autonome, sans serveur ni build : dimensionnement des gaines techniques des logements collectifs à partir d'une grille étages × gaines. Débits VMC par bouche (arrêté du 24 mars 1982 en autoréglable, annexe de l'avis technique choisi en hygroréglable), foisonnement et fuites (NF DTU 68.3, CPT VMC Hygro / habitat collectif), chutes EU et EV, descentes EP, colonnes EF, ECS, bouclage et chauffage (NF DTU 60.11), gaine en compartiments (fluides, gaz, électricité, courants faibles), dimensions intérieures finies, accès et trappes à reporter sur les plans, plan coté de chaque gaine, schéma de colonne, métré, rapport pour l'architecte et note de calcul à la charte B27.

Ouvrir `index.html` (ou `start.bat` pour un serveur local). Tests : `node tests/test_moteur.js` et `node tests/test_ia.js`. Pilotage par une IA : `llms.txt` et `b27-outil.json`. La fiche du projet est `FICHE.md`.
