---
id: 2026-12-04-calculette-gaine-technique-logement
nom: Calculette Gaine technique logement
type: application
statut: actif
pitch: Gaines techniques de logements collectifs : débits VMC, conduits, chutes, colonnes, encombrement et plan des gaines.
cree: 2026-12-04
maj: 2026-12-05
tags: [vmc, gaines-techniques, logement, colonnes, plomberie, calculette]
stack: HTML + CSS + JS vanilla, une seule page, sans build (trame des autres calculettes B27)
lancer: start.bat (port 8796) ou index.html ouvert dans le navigateur
site: https://mamalric.github.io/calculette-gaine-technique-logement/
depot: https://github.com/mamalric/calculette-gaine-technique-logement
---

# Calculette Gaine technique logement

## Objectif
Pré-dimensionner en quelques secondes, en réunion de travail avec l'architecte, les gaines techniques des logements collectifs, et lui donner des images cotées des gaines (compartiments, trappes et portes) avant d'être sur les plans. L'idée vient d'un collègue, qui se sert pour cela de l'ancienne calculette Excel (`25.10.23 SdC cage A.xlsx`, version 3.06 de 2011). L'outil reste centré sur les gaines : tous les réseaux qui peuvent y passer (VMC, EU, EV, EP, EF, ECS et bouclage, chauffage, gaz et électricité dans leurs gaines réservées, fumées, courants faibles), débits VMC selon l'arrêté de 1982 ou l'avis technique hygro choisi, encombrement et plan de chaque gaine, schéma de colonne, métré, note de calcul et pilotage par une IA.
## État actuel
Version 2 codée et vérifiée dans la page le 2026-12-05 (carte version 2 validée le même jour) : grille étages × gaines avec guide en trois étapes, VMC autoréglable ou hygroréglable selon l'un des 12 avis techniques relevés, chutes, descentes EP, colonnes EF, ECS, bouclage et chauffage portées par la gaine cochée, gaine en compartiments (fluides, gaz, électricité selon la NF C 14-100, courants faibles), dimensions intérieures finies isolants compris, rangement compact (colonnes d'eau et de chauffage côté trappe, derrière une bande libre pour les piquages, VMC et chutes derrière ou à côté), accès et trappes à reporter sur les plans, plans cotés avec face d'accès en magenta et trappe en rectangle barré d'une croix, schéma de colonne unifilaire avec piquages, images PNG, rapport pour l'architecte, métré, note de calcul à la charte B27, pilotage par une IA (window.B27, WebMCP, serveur MCP). Tests : `node tests/test_moteur.js` et `node tests/test_ia.js`. Versions 1 et 2 publiées le 2026-12-05 sur GitHub (branche `main` servie par GitHub Pages, branche `dev` pour le travail) ; carte en bêta sur le Hub B27, rayon Ventilation, depuis le 2026-12-05.

## Prochaine étape
Faire essayer à Marius le téléchargement PNG et l'impression PDF du rapport et de la note. Ensuite : mode réunion (gaine type en quelques clics), variantes de forme pour la profondeur ou la largeur proposée par l'architecte, choix par défaut à confirmer (écarts, jeux, place des piquages de 150 mm, isolants, cloisons, courants faibles), points douteux des avis techniques ; passer la carte du Hub de bêta à en ligne une fois l'outil confronté à une affaire.

## Utilisation
Double-cliquer `start.bat` (serveur local sur le port 8796, ou `index.html` ouvert directement sans Python). Bouton Exemple : la cage A de l'ancien Excel. Pilotage par une IA : `llms.txt`.
