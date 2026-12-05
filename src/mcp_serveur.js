#!/usr/bin/env node
/* Calculette Gaine technique logement : serveur MCP local (transport stdio), sans dépendance.
   Il expose les outils de src/api_ia.js qui tournent partout (catalogue, exemple, calcul) ; la
   note de calcul se produit dans la page (outil gaine_technique_note en WebMCP ou
   window.B27.note()). La boucle du serveur (MCP 2026-07-28 et 2025-11-25) est la partie commune
   des outils B27 (src/pilotage_ia.js).
   Usage :
     node src/mcp_serveur.js                 serveur MCP
     node src/mcp_serveur.js --description   écrit la description publiée (b27-outil.json) */
"use strict";
const IA = require("./api_ia.js");
const INSTRUCTIONS = `${IA.OUTIL.description} Commencer par gaine_technique_catalogue (hypothèses, typologies, pièces, avis techniques) et gaine_technique_exemple pour le format ; gaine_technique_calculer rend, gaine par gaine, les débits et diamètres de chaque réseau et l'encombrement. Chaque résumé dit s'il est conforme, cite le texte dans ses règles et alertes, liste les prescriptions à reporter et les valeurs prises par défaut (completions) : les rapporter à l'utilisateur. La note de calcul se produit dans la page ${IA.OUTIL.url} (outils WebMCP ou window.B27.note()). ${IA.OUTIL.avertissement}`;
require("./pilotage_ia.js").serveurMCP({ outil: IA.OUTIL, outils: IA.outils(), description: IA.description, etiquette: "gaine-technique", instructions: INSTRUCTIONS });
