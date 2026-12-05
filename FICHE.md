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
Remplacer la calculette Excel utilisée aujourd'hui pour dimensionner les gaines techniques des logements collectifs (`25.10.23 SdC cage A.xlsx`, version 3.06 de 2011, jugée obsolète par Marius) par une calculette web sur la trame des autres calculettes B27, qui va plus loin : saisie dans l'esprit de la grille Excel en mieux, tous les réseaux qui peuvent passer dans une gaine de logement (VMC, EU, EV, EP, EF, ECS et bouclage, chauffage, gaz, et en encombrement fumées, électricité, courants faibles), débits VMC pour tous les types de bouches avec les avis techniques hygro de toutes les marques au choix, puis encombrement et plan de chaque gaine dès la version 1, tableau, schéma de colonne, métré, note de calcul et pilotage par une IA.

## État actuel
Version 1 codée et vérifiée dans la page le 2026-12-04 : grille étages × gaines, VMC autoréglable ou hygroréglable selon l'un des 12 avis techniques relevés, chutes, descentes EP, colonnes EF, ECS, bouclage et chauffage, gaz et réservations saisis, dévoiements en chaîne, encombrement et plan de chaque gaine, schéma de colonne, métré, note de calcul à la charte B27, pilotage par une IA (window.B27, WebMCP, serveur MCP). Tests : `node tests/test_moteur.js` et `node tests/test_ia.js`. Carte du parcours à jour : tout est vert sauf la note de calcul (ouverture et PDF à vérifier). Publiée le 2026-12-05 sur GitHub (branche `main` servie par GitHub Pages, branche `dev` pour le travail) ; pas encore de tuile sur le Hub B27.

## Prochaine étape
Marius ouvre la calculette (`start.bat`), imprime une note en PDF, fait confirmer les écarts et isolants par défaut, regarde les points douteux des avis techniques (journal), puis décide de la tuile du Hub B27. La règle des dévoiements est validée (2026-12-05).

## Utilisation
Double-cliquer `start.bat` (serveur local sur le port 8796, ou `index.html` ouvert directement sans Python). Bouton Exemple : la cage A de l'ancien Excel. Pilotage par une IA : `llms.txt`.
