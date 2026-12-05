/* Calculette Gaine technique logement : pilotage par une IA, convention commune des calculettes
   B27 "b27-outil 1" (partie commune : src/pilotage_ia.js). Ce fichier décrit les outils (nom,
   rôle, schéma JSON de l'entrée), complète un projet saisi par un agent, lance le moteur
   (src/gaine.js) et rend un résumé fait pour être lu par un agent : conformité, valeurs clés en
   unités explicites, alertes, hypothèses, prescriptions à reporter.
   Sans DOM : sert à la page (window.B27_IA, exposé en window.B27 et en outils WebMCP par la page),
   au serveur MCP (src/mcp_serveur.js), à la description publiée (b27-outil.json) et aux tests. */
(function (racine) {
  "use strict";
  const enNode = typeof module !== "undefined" && module.exports;
  const G = (racine && racine.GAINE) || (enNode ? require("./gaine.js") : null);
  const C = (racine && racine.PILOTAGE_IA) || (enNode ? require("./pilotage_ia.js") : null);
  const P2 = (racine && racine.DTU6011P2) || (enNode ? require("./moteurs/dtu6011p2.js") : null);

  const CONVENTION = C.CONVENTION;
  const OUTIL = {
    id: "calculette-gaine-technique-logement",
    nom: "Calculette Gaine technique logement",
    version: "3",
    url: "https://mamalric.github.io/calculette-gaine-technique-logement/",
    description: "Dimensionnement des gaines techniques des logements collectifs, pour une gaine type en réunion ou pour tout un projet à partir d'une grille étages × gaines : débits VMC par bouche (arrêté du 24 mars 1982 en autoréglable, annexe de l'avis technique choisi en hygroréglable), foisonnement colonne par colonne et fuites (NF DTU 68.3 P1-1-1 § 5.1.8, P1-1-2, CPT VMC Hygro / habitat collectif, cahier du CSTB 3827_V1), diamètre du conduit vertical (NF DTU 68.3 P1-1-2, tableau 1) ; chutes EU et EV (NF DTU 60.11 P2) ; en option descente EP (NF DTU 60.11 P3) et conduit de fumée saisi ; conduits rangés en biseau pour les piquages de part et d'autre, dimensions intérieures finies de chaque gaine (isolant VMC compris), plan coté, contrôle de la gaine proposée, dévoiements en chaîne, note de calcul et rapport pour l'architecte. Colonnes d'eau et de chauffage, gaz, électricité et trappes : hors de l'outil (gaine palière).",
    avertissement: "Outil d'aide au dimensionnement à usage professionnel : il ne remplace pas le jugement de l'ingénieur, qui vérifie les hypothèses et signe la note. Un avis technique ne vaut que dans son domaine d'emploi et sa période de validité."
  };
  const P = "gaine_technique";
  const arr = (x, d = 1) => x == null || !isFinite(x) ? null : Math.round(x * Math.pow(10, d)) / Math.pow(10, d);
  const copie = x => JSON.parse(JSON.stringify(x == null ? {} : x));
  const sansEntree = { type: "object", properties: {}, additionalProperties: false };

  /* ------------------------------------------------------------------ schéma de l'entrée */
  function schema() {
    const pieces = Object.keys(G.nouveauProjet().pieces);
    return {
      type: "object",
      description: "Projet de gaines techniques : hypothèses, typologies de logement, pièces humides, et cages. Une cage a ses étages du bas vers le haut, ses gaines, et une grille de cellules : cellules[idGaine][indiceEtage] = liste de raccordements. Un raccordement = un logement (typologie) dont les pièces humides listées se raccordent à cette gaine (VMC, chutes EU et EV). Tout champ absent prend la valeur par défaut de gaine_technique_catalogue.",
      required: ["cages"],
      properties: {
        affaire: { type: "object", additionalProperties: { type: "string" }, description: "Champs de la page de garde de la note (projet, lieu, phase, numero, reference, date, indice, moa, archi, etabli, verifie)." },
        hypotheses: { type: "object", description: "Hypothèses par réseau ; voir gaine_technique_catalogue.hypotheses pour la forme et les valeurs par défaut.",
          properties: {
            vmc: { type: "object", properties: {
              systeme: { type: "string", enum: ["autoreglable", "avis"], description: "autoreglable : arrêté de 1982 ; avis : hygroréglable, débits de l'avis technique choisi." },
              avis: { type: "string", description: "Identifiant (fichier) de l'avis technique, voir gaine_technique_catalogue.avis." },
              systemeAvis: { type: "integer", description: "Indice du système dans l'avis (Hygro A, Hygro B, Hygro-Gaz...)." },
              fuites: { type: "string", enum: ["neuf", "joints"], description: "12 % ou 5 % du débit foisonné." },
              cuisineBiDebit: { type: "boolean" }, temporisation2030: { type: "boolean" }, cellier: { type: "number", description: "m³/h, autoréglable" },
              lignes: { type: "object", additionalProperties: { type: "integer" }, description: "Typologie -> indice de ligne imposé dans le système de l'avis (sinon trouvée d'après les pièces humides)." } } },
            eu: { type: "object", properties: { materiau: { type: "string", enum: ["pvc", "fonte"] }, embranchement: { type: "string", enum: ["sup45", "inf45"] }, utilisation: { type: "string" } } },
            ep: { type: "object", properties: { dansGaine: { type: "boolean", description: "Les descentes EP passent dans les gaines de logement (sinon elles ne sont pas comptées)." }, zone: { type: "string", enum: ["metropole", "dom"] } } },
            fumees: { type: "object", properties: { dansGaine: { type: "boolean", description: "Conduits de fumée des chaudières individuelles dans les gaines de logement." } } },
            batiment: { type: "object", properties: { famille: { type: "string", enum: ["1", "2", "3A", "3B", "4"] }, hauteurEtage: { type: "number" } } },
            encombrement: { type: "object", properties: { ecart: { type: "number", description: "mm entre enveloppes de conduits" }, jeu: { type: "number", description: "mm aux parois" }, biseau: { type: "number", description: "mm entre l'axe d'un conduit et le bord de chacun de ses voisins, dans les deux sens : rangement en biseau pour les piquages de part et d'autre (50 par défaut, valeur de l'outil, aucun texte ne la chiffre)" }, isolantVmc: { type: "number", description: "mm, compté dans les dimensions (25 par défaut, aucun texte ne l'impose en volume chauffé)" }, isolantChutes: { type: "number", description: "mm d'isolant phonique ou anti-condensation autour des chutes et de la descente EP, compté dans les dimensions (0 par défaut)" }, profondeurMax: { type: "number" }, largeurMax: { type: "number" } } }
          } },
        typologies: { type: "object", description: "Code -> { nom, principales (nombre de pièces principales), pieces (pièces humides du logement entier) }.",
          additionalProperties: { type: "object", properties: { nom: { type: "string" }, principales: { type: "integer", minimum: 1, maximum: 7 }, pieces: { type: "array", items: { type: "string", enum: pieces } } } } },
        pieces: { type: "object", description: "Identifiant -> { nom, court, vmc (cuisine, sdb, sdb_wc, wc, salle_eau, cellier), appareils: { evier: 1, ... } }. Par défaut : " + pieces.join(", ") + "." },
        cages: { type: "array", items: { type: "object", required: ["etages", "gaines"], properties: {
          id: { type: "string" }, nom: { type: "string" },
          etages: { type: "array", items: { type: "string" }, description: "Du bas vers le haut, ex. [\"R+0\", \"R+1\"]." },
          gaines: { type: "array", items: { type: "object", required: ["id"], properties: {
            id: { type: "string" }, nom: { type: "string" },
            ep: { type: "number", description: "Surface de toiture raccordée à la descente EP de la gaine, m² (si hypotheses.ep.dansGaine)." },
            fumees: { type: "number", description: "Diamètre extérieur du conduit de fumée, mm (si hypotheses.fumees.dansGaine)." },
            devoiement: { type: "object", properties: { vers: { type: "string", description: "id de la gaine d'arrivée" }, etage: { type: "integer", description: "indice de l'étage du dévoiement" } }, description: "La gaine rejoint la gaine vers à cet étage, chaque réseau dans son sens d'écoulement : chutes et descente EP si ses raccordements sont tous à cet étage ou au-dessus, VMC s'ils sont tous à cet étage ou au-dessous." },
            dimensions: { type: "object", properties: { l: { type: "number" }, p: { type: "number" } }, description: "Gaine prévue au plan, intérieur, mm : contrôlée contre l'encombrement." } } } },
          cellules: { type: "object", additionalProperties: { type: "object", additionalProperties: { type: "array", items: { type: "object", required: ["typo"], properties: {
            typo: { type: "string" }, pieces: { type: "array", items: { type: "string" } } } } } },
            description: "cellules[idGaine][indiceEtage] = [{ typo, pieces }]." } } } }
      }
    };
  }

  function schemaType() {
    const pieces = Object.keys(G.nouveauProjet().pieces);
    return { type: "object", description: "Gaine type du mode réunion : mêmes raccordements à chacun de ses étages. Hypothèses, typologies et pièces : celles de gaine_technique_catalogue si absentes.",
      required: ["etages", "raccordements"],
      properties: {
        etages: { type: "integer", minimum: 1, maximum: 60, description: "Nombre d'étages desservis." },
        raccordements: { type: "array", minItems: 1, items: { type: "object", required: ["typo", "pieces"], properties: { typo: { type: "string", description: "Typologie (T1 à T6 par défaut)." }, pieces: { type: "array", items: { type: "string", enum: pieces }, description: "Pièces humides raccordées à la gaine." } } }, description: "Logements raccordés à chaque étage." },
        ep: { type: "number", description: "m² de toiture raccordée, si hypotheses.ep.dansGaine." },
        fumees: { type: "number", description: "Ø extérieur du conduit de fumée en mm, si hypotheses.fumees.dansGaine." },
        proposee: { type: "object", properties: { l: { type: "number" }, p: { type: "number" } }, description: "Gaine proposée par l'architecte, mm intérieurs : contrôlée dans un sens ou dans l'autre." },
        hypotheses: { type: "object", description: "Comme dans le projet (gaine_technique_calculer)." },
        typologies: { type: "object" }, pieces: { type: "object" } } };
  }

  /* ------------------------------------------------------------------ complétion et contrôle */
  function completer(d) {
    const erreurs = [], ajouts = [];
    if (!d || typeof d !== "object" || !Array.isArray(d.cages)) return { projet: null, erreurs: ["projet.cages manquant (liste de cages)."], ajouts };
    const avant = copie(d);
    const p = G.completer(copie(d));
    if (!avant.hypotheses) ajouts.push("hypothèses par défaut");
    if (!avant.typologies) ajouts.push("typologies par défaut (" + Object.keys(p.typologies).join(", ") + ")");
    if (!avant.pieces) ajouts.push("pièces humides et équipement par défaut");
    for (const c of p.cages) {
      const ids = new Set();
      for (const g of c.gaines) { if (ids.has(g.id)) erreurs.push(`${c.nom || c.id} : gaine ${g.id} en double.`); ids.add(g.id); }
      for (const [gid, col] of Object.entries(c.cellules || {})) {
        if (!ids.has(gid)) { erreurs.push(`${c.nom || c.id} : cellules d'une gaine inconnue (${gid}).`); continue; }
        for (const [e, L] of Object.entries(col)) {
          if (!(Number(e) >= 0 && Number(e) < c.etages.length)) erreurs.push(`${c.nom || c.id}, gaine ${gid} : étage ${e} hors de la liste des étages.`);
          for (const r of L || []) {
            if (!p.typologies[r.typo]) erreurs.push(`${c.nom || c.id}, gaine ${gid}, étage ${e} : typologie ${r.typo} inconnue.`);
            for (const pid of r.pieces || []) if (!p.pieces[pid]) erreurs.push(`${c.nom || c.id}, gaine ${gid}, étage ${e} : pièce ${pid} inconnue.`);
          }
        }
      }
      for (const g of c.gaines) if (g.devoiement && g.devoiement.vers && !ids.has(g.devoiement.vers)) erreurs.push(`${c.nom || c.id}, gaine ${g.id} : dévoiement vers une gaine inconnue (${g.devoiement.vers}).`);
    }
    if (p.hypotheses.vmc.systeme === "avis" && !(G.avisTechniques().liste || []).some(a => a.fichier === p.hypotheses.vmc.avis)) erreurs.push("hypotheses.vmc.avis : avis technique inconnu, voir gaine_technique_catalogue.avis.");
    return { projet: p, erreurs, ajouts };
  }

  /* ------------------------------------------------------------------ résumé pour un agent */
  function resumeGaine(g) {
    const R = g.reseaux, o = {};
    if (R.vmc) o.vmc = { qmax_m3h: arr(R.vmc.qmax), qmin_m3h: arr(R.vmc.qmin), diametre_mm: R.vmc.d, bouches: R.vmc.bouches.length, N: R.vmc.N, k: R.vmc.k, regle: R.vmc.regle };
    for (const k of ["eu", "ev"]) if (R[k]) o[k] = { dn: R[k].dn, di_mm: R[k].di, appareils: R[k].n, qww_ls: arr(R[k].qww, 2), qmax_ls: arr(R[k].qmax, 2), regle: R[k].regle };
    if (R.ep) o.ep = { dn: R.ep.dn, surface_m2: R.ep.surface, q_ls: arr(R.ep.q, 2), regle: R.ep.regle };
    if (R.fumees) o.fumees = { de_mm: R.fumees.de, regle: R.fumees.regle };
    return {
      id: g.id, nom: g.nom, reseaux: o,
      encombrement_mm: g.encombrement ? { largeur: g.encombrement.l, profondeur: g.encombrement.p, interieur_fini: true, rangement: "biseau", jeu_biseau: g.encombrement.biseau, conduits: g.conduits.map(c => c.nom),
        positions: g.encombrement.positions.map(c => ({ conduit: c.nom, x: arr(c.x, 0), y: arr(c.y, 0), diametre_enveloppe: arr(c.w, 0) })) } : null,
      gaine_prevue: g.controleDim ? { largeur_mm: g.controleDim.l, profondeur_mm: g.controleDim.p, suffisante: g.controleDim.ok } : null,
      ...(g.devoyee ? { devoyee: g.devoyee } : {})
    };
  }
  function resume(projet, res, c) {
    c = c || { erreurs: [], ajouts: [] };
    const erreurs = res.alertes.filter(a => a.niveau === "erreur").map(a => a.texte);
    return {
      conforme: res.conforme,
      verdict: !res.cages.some(c => c.gaines.some(g => g.presents.length)) ? "Rien à calculer : aucune pièce ni réservation n'est raccordée aux gaines." : res.conforme ? "Chaque réseau a trouvé son diamètre et chaque gaine prévue est assez grande." : `${erreurs.length} point(s) à corriger : ${erreurs.slice(0, 3).join(" ; ")}${erreurs.length > 3 ? "..." : ""}`,
      cages: res.cages.map(x => ({ id: x.id, nom: x.nom, etages: x.etages, vmc_installation: { qmax_m3h: arr(x.vmc.qmax), qmin_m3h: arr(x.vmc.qmin) }, gaines: x.gaines.map(resumeGaine),
        metre: x.metre.map(m => ({ reseau: m.reseau, diametre: m.nom, etages: m.etages, longueur_m: m.longueur })) })),
      alertes: res.alertes,
      hypotheses: res.hypotheses,
      prescriptions: res.controles,
      completions: c.ajouts || [],
      erreurs: c.erreurs || []
    };
  }
  function calculer(projet) {
    const c = completer(projet);
    if (!c.projet || c.erreurs.length) return { projet: c.projet, resultat: null, resume: { conforme: false, verdict: `Projet invalide, ${c.erreurs.length} point(s) à corriger avant le calcul : ${c.erreurs.slice(0, 3).join(" ; ")}${c.erreurs.length > 3 ? "..." : ""}`, erreurs: c.erreurs, completions: c.ajouts } };
    const res = G.calculer(c.projet);
    return { projet: c.projet, resultat: res, resume: resume(c.projet, res, c) };
  }
  function exemple() { return G.exemple(); }
  function gaineType(e) {
    e = e || {};
    if (!(Number(e.etages) >= 1) || !Array.isArray(e.raccordements) || !e.raccordements.length) return { conforme: false, verdict: "Entrée incomplète : etages (au moins 1) et raccordements (au moins un logement et ses pièces) sont demandés.", erreurs: ["etages et raccordements demandés."] };
    const base = G.completer({ hypotheses: e.hypotheses, typologies: e.typologies, pieces: e.pieces, cages: [] });
    const erreurs = [];
    for (const r of e.raccordements) {
      if (!base.typologies[r.typo]) erreurs.push(`typologie ${r.typo} inconnue`);
      for (const pid of r.pieces || []) if (!base.pieces[pid]) erreurs.push(`pièce ${pid} inconnue`);
    }
    if (erreurs.length) return { conforme: false, verdict: `Entrée invalide : ${erreurs.join(" ; ")}.`, erreurs };
    const t = G.gaineType(base, { etages: e.etages, raccordements: e.raccordements, ep: e.ep, fumees: e.fumees, proposee: e.proposee });
    const g = t.gaine;
    const out = g ? resumeGaine(g) : null;
    return {
      conforme: t.conforme && !!(g && g.encombrement),
      verdict: !g || !g.encombrement ? "Rien à calculer : aucune pièce raccordée." : `Gaine de ${g.encombrement.l} × ${g.encombrement.p} mm intérieurs finis${g.controleDim ? ` ; gaine proposée de ${g.controleDim.l} × ${g.controleDim.p} mm ${g.controleDim.ok ? "suffisante" : "trop petite"}` : ""}.`,
      etages: t.etages, gaine: out, alertes: t.alertes, hypotheses: t.hypotheses, prescriptions: t.controles
    };
  }
  function catalogue() {
    const p = G.nouveauProjet();
    return {
      reseaux: G.RESEAUX,
      hypotheses: p.hypotheses,
      typologies: p.typologies,
      pieces: p.pieces,
      appareils_evacuation: P2.APPAREILS.map(a => ({ id: a.id, nom: a.nom, reseau: a.reseau, du_ls: a.du })),
      avis: (G.avisTechniques().liste || []).map(a => ({ fichier: a.fichier, reference: a.reference, procede: a.procede, titulaire: a.titulaire, validite: a.validite, domaine: a.domaine,
        systemes: a.systemes.map((s, i) => ({ indice: i, nom: s.nom, type: s.type, lignes: s.lignes.length })), doutes: (a.doutes || []).length })),
      remarques: ["Les étages sont donnés du bas vers le haut ; l'indice d'étage des cellules et des dévoiements commence à 0 en bas.",
        "Une gaine est une colonne VMC : son coefficient de foisonnement se calcule sur ses propres bouches.",
        "Gaine de logement : VMC et chutes EU et EV ; descente EP et conduit de fumée seulement si hypotheses.ep.dansGaine ou hypotheses.fumees.dansGaine. Colonnes d'eau et de chauffage, gaz, électricité et trappes : hors de l'outil.",
        "Conduits rangés en biseau : chacun décalé de ses voisins en largeur et en profondeur, son axe à encombrement.biseau mm du bord de chaque voisin, pour les piquages de part et d'autre. Positions en mm, origine en bas à gauche, face d'accès en bas.",
        "Dimensions rendues : intérieures et finies, isolants compris (VMC, chutes et EP), parois en plus."]
    };
  }

  /* ------------------------------------------------------------------ outils */
  function outils() {
    return [
      { name: `${P}_catalogue`, title: "Catalogue : réseaux, hypothèses, typologies, pièces, avis techniques", lieu: "partout", lecture: true,
        description: "Rend les réseaux d'une gaine, les hypothèses par défaut, les typologies et pièces humides par défaut, les appareils évacués (NF DTU 60.11 P2) et la liste des avis techniques de VMC hygroréglable collective relevés (identifiant, référence, validité, systèmes). À lire avant de saisir un projet.",
        inputSchema: sansEntree, executer: () => catalogue() },
      { name: `${P}_exemple`, title: "Exemple de projet", lieu: "partout", lecture: true,
        description: "Rend un projet complet au format attendu par gaine_technique_calculer : une cage de trois niveaux et onze gaines en VMC hygroréglable B (avis BAHIA solution collective), modèle à recopier.",
        inputSchema: sansEntree, executer: () => exemple() },
      { name: `${P}_type`, title: "Gaine type en réunion", lieu: "partout", lecture: true,
        description: "Dimensionne une gaine type, mêmes logements et pièces humides raccordés à chacun de ses étages : débits VMC et diamètre, chutes EU et EV, descente EP et conduit de fumée en option, dimensions intérieures finies en biseau, contrôle de la gaine proposée par l'architecte. Pour répondre en réunion sans saisir tout le projet. Ne modifie rien.",
        inputSchema: schemaType(), executer: a => gaineType(a) },
      { name: `${P}_calculer`, title: "Dimensionner les gaines techniques", lieu: "partout", lecture: true,
        description: "Calcule chaque gaine de chaque cage : débits VMC maximal et minimal de la colonne et diamètre (NF DTU 68.3, CPT 3827_V1 ou arrêté de 1982), chutes EU et EV, descente EP et conduit de fumée en option, puis les dimensions intérieures finies de chaque gaine (conduits en biseau pour les piquages de part et d'autre), le contrôle de la gaine prévue et le métré vertical par réseau et par diamètre. Rend conforme, verdict, valeurs en unités explicites, alertes, hypothèses, prescriptions à reporter et valeurs prises par défaut. Ne modifie rien.",
        inputSchema: { type: "object", required: ["projet"], properties: { projet: schema() } }, executer: a => calculer(a && a.projet).resume }
    ];
  }
  function outilsPage() {
    return [
      { name: `${P}_lire`, title: "Lire le projet de la page", lieu: "page", lecture: true,
        description: "Rend le projet affiché dans la page et le résumé de son calcul.", inputSchema: sansEntree },
      { name: `${P}_charger`, title: "Charger un projet dans la page", lieu: "page", lecture: false,
        description: "Remplace le projet de la page par celui donné, recalcule et rend le résumé. Le projet remplacé reste récupérable par gaine_technique_restaurer.",
        inputSchema: { type: "object", required: ["projet"], properties: { projet: schema() } } },
      { name: `${P}_restaurer`, title: "Restaurer le projet d'avant", lieu: "page", lecture: false,
        description: "Remet dans la page le projet qu'avait remplacé le dernier gaine_technique_charger.", inputSchema: sansEntree },
      { name: `${P}_note`, title: "Note de calcul ou rapport pour l'architecte", lieu: "page", lecture: true,
        description: "Produit, à la charte B27, la note de calcul (document note : hypothèses, typologies, schéma de colonne, résultats par gaine, VMC par colonne, encombrement, plans, métré, contrôles, sources) ou le rapport pour l'architecte (document rapport : dimensions intérieures des gaines, plans cotés, schéma de colonne, prescriptions) pour le projet de la page. Option affaire : champs de la page de garde. L'indice ne change qu'à une nouvelle diffusion.",
        inputSchema: { type: "object", properties: {
          document: { type: "string", enum: ["note", "rapport"], default: "note", description: "note : note de calcul ; rapport : rapport pour l'architecte." },
          affaire: { type: "object", additionalProperties: { type: "string" }, description: "Champs de la page de garde à reprendre." },
          sortie: { type: "string", enum: ["ouvrir", "telecharger", "html", "resume"], default: "ouvrir" } } } }
    ];
  }
  const publie = C.publie;
  function description() {
    return {
      convention: CONVENTION, ...OUTIL,
      pages: [{ url: OUTIL.url, titre: "Dimensionnement des gaines techniques de logement", api: "window.B27", webmcp: true }],
      moteurs: [
        { fichier: "src/api_ia.js", global: "B27_IA", node: "require('./src/api_ia.js')", role: "outils, schémas, calcul et résumé" },
        { fichier: "src/pilotage_ia.js", global: "PILOTAGE_IA", node: "require('./src/pilotage_ia.js')", role: "partie commune du pilotage par une IA des outils B27" },
        { fichier: "src/gaine.js", global: "GAINE", node: "require('./src/gaine.js')", role: "moteur des gaines (charges par étage, dévoiements, réseaux, encombrement)" },
        { fichier: "src/donnees.js", global: "DONNEES_GT", node: "require('./src/donnees.js')", role: "valeurs relevées dans les textes, avec leurs sources" },
        { fichier: "src/avis_techniques.js", global: "AVIS_TECHNIQUES", node: "require('./src/avis_techniques.js')", role: "débits de dimensionnement par bouche des avis techniques relevés" }
      ],
      mcp: { transport: "stdio", commande: "node src/mcp_serveur.js", versions: ["2026-07-28", "2025-11-25"] },
      outils: [...outils().map(publie), ...outilsPage().map(publie)]
    };
  }
  /* La partie commune ne connaît qu'un document (page.note) : le choix note ou rapport passe par
     une variable lue au moment où elle le demande. */
  function actionsPage(page) {
    let doc = "note";
    const vue = Object.assign({}, page, { note: () => doc === "rapport" && page.rapport ? page.rapport() : page.note() });
    const A = C.actionsPage({ page: vue, cle: "projet", disposer: false, completer, resumer: resume, valide: d => !!d && Array.isArray(d.cages),
      messages: { noteVide: () => ["Rien à mettre dans le document : chargez d'abord un projet dont une gaine reçoit un raccordement."], aucun: "Aucun projet à restaurer." } });
    const noteCommune = A.note;
    A.note = (opt = {}) => { doc = opt && opt.document === "rapport" ? "rapport" : "note"; try { return noteCommune(opt); } finally { doc = "note"; } };
    return A;
  }
  function brancherPage(page) {
    return C.brancherPage({
      outil: OUTIL, prefixe: P + "_", cle: "projet", decrire: description,
      outils: outils(), outilsPage: outilsPage(), actions: actionsPage(page),
      aide: `Calculette pilotable : B27.outils() liste les outils, B27.appeler(nom, entree) en lance un ; raccourcis B27.catalogue(), B27.exemple(), B27.type(gaine), B27.calculer(projet), B27.charger(projet), B27.lire(), B27.restaurer(), B27.note(). Description complète : B27.decrire() ou ${OUTIL.url}b27-outil.json.`,
      raccourcis: { catalogue, exemple, calculer: projet => calculer(projet).resume, type: e => gaineType(e) }
    });
  }

  const API = { CONVENTION, OUTIL, schema, schemaType, completer, resume, calculer, gaineType, exemple, catalogue, outils, outilsPage, publie, description, actionsPage, brancherPage };
  if (enNode) module.exports = API;
  else racine.B27_IA = API;
})(typeof window !== "undefined" ? window : this);
