---
id: 2026-12-04-calculette-gaine-technique-logement
nom: Calculette Gaine technique logement
type: application
statut: actif
pitch: Gaines techniques de logements collectifs : débits VMC, conduits, chutes, colonnes, encombrement et plan des gaines.
cree: 2026-12-04
maj: 2026-12-05
tags: [vmc, gaines-techniques, logement, chutes, plomberie, calculette]
stack: HTML + CSS + JS vanilla, une seule page, sans build (trame des autres calculettes B27)
lancer: start.bat (port 8796) ou index.html ouvert dans le navigateur
site: https://mamalric.github.io/calculette-gaine-technique-logement/
depot: https://github.com/mamalric/calculette-gaine-technique-logement
---

# Calculette Gaine technique logement

## Objectif
Pré-dimensionner en quelques secondes, en réunion de travail avec l'architecte, les gaines techniques des logements collectifs, et lui donner des images cotées des gaines avant d'être sur les plans, sans gaine plus grande que le besoin. L'idée vient d'un collègue, qui se sert pour cela de l'ancienne calculette Excel (`25.10.23 SdC cage A.xlsx`, version 3.06 de 2011). L'outil reste centré sur la gaine technique de logement (version 3) : VMC et chutes EU et EV, descente EP et conduit de fumée en option, conduits rangés en biseau pour les piquages ; colonnes d'eau et de chauffage, gaz, électricité et trappes relèvent de la gaine palière, hors de l'outil ; débits VMC selon l'arrêté de 1982 ou l'avis technique hygro choisi, encombrement et plan de chaque gaine, schéma de colonne, métré, note de calcul et pilotage par une IA.
## État actuel
Version 3 codée et vérifiée dans la page le 2026-12-05 (carte version 3 validée le même jour) : mode réunion (une gaine type en quelques clics : étages, pièces raccordées par étage, VMC ; dimensions, plan et contrôle de la gaine proposée par l'architecte), grille étages × gaines avec guide, VMC autoréglable ou hygroréglable selon l'un des 12 avis techniques relevés, chutes EU et EV, descente EP et conduit de fumée en option, conduits rangés en biseau (axes libres pour les piquages de part et d'autre), dimensions intérieures finies isolant VMC compris, plans cotés avec face d'accès en magenta, schéma de colonne unifilaire avec piquages, images PNG, rapport pour l'architecte, métré, note de calcul à la charte B27, pilotage par une IA (window.B27, WebMCP, serveur MCP, outil gaine type). Colonnes d'eau et de chauffage, gaz, électricité et trappes : hors de l'outil (gaine palière). Tests : `node tests/test_moteur.js` et `node tests/test_ia.js`. Versions 1 et 2 publiées le 2026-12-05 sur GitHub (branche `main` servie par GitHub Pages, branche `dev` pour le travail), version 3 non publiée ; carte en bêta sur le Hub B27, rayon Ventilation, depuis le 2026-12-05.

## Prochaine étape
Publier la version 3 sur l'accord de Marius. Faire confirmer le jeu en biseau de 50 mm, l'écart, les jeux et l'isolant VMC. Faire essayer à Marius le téléchargement PNG et l'impression PDF du rapport et de la note. Ensuite, si Marius le souhaite : calculette de trappes à part, outil de gaine palière (colonnes, gaz, électricité), points douteux des avis techniques ; passer la carte du Hub de bêta à en ligne.

## Utilisation
Double-cliquer `start.bat` (serveur local sur le port 8796, ou `index.html` ouvert directement sans Python). Bouton Exemple : la cage A de l'ancien Excel. Pilotage par une IA : `llms.txt`.
