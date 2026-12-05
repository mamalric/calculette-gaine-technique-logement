/* Calculette Gaine technique logement : moteur de calcul des gaines techniques d'une cage de
   logements collectifs. Aucun DOM : sert à la page (global GAINE) et à Node (module.exports).

   Le projet décrit, pour chaque cage, ses étages (du bas vers le haut), ses gaines et, dans une
   grille étages × gaines comme l'ancien Excel, les raccordements de chaque case : un logement
   (typologie), les pièces humides raccordées à cette gaine et, si ses colonnes l'alimentent, le
   logement entier (eau froide, eau chaude, chauffage, gaz).

   Chaque réseau est calculé par le moteur repris de la calculette B27 correspondante (copies à
   l'identique dans src/moteurs/) :
   - VMC : arrêté du 24 mars 1982 (autoréglable) ou avis technique choisi (hygroréglable), débits
     de dimensionnement par bouche, foisonnement colonne par colonne et fuites (NF DTU 68.3 P1-1-1
     § 5.1.8, P1-1-2 § 5.1.4 à 5.1.7, CPT VMC Hygro / habitat collectif § 3.3), diamètre par le
     tableau 1 du NF DTU 68.3 P1-1-2 ;
   - chutes EU et EV : NF DTU 60.11 P2 (moteur de la Calculette Eau usée) ;
   - descente EP : NF DTU 60.11 P3 (moteur de la Calculette Eaux pluviales) ;
   - colonnes EF et ECS : NF DTU 60.11 P1-1 (moteur de la Calculette Eau froide) ; retour de
     bouclage : méthode des pertes de la Calculette ECS et Bouclage (guide COSTIC 2021) ;
   - chauffage : moteur hydraulique de la Calculette Chauffage et eau glacée ;
   - gaz, conduit de fumée, électricité, courants faibles : encombrement saisi.
   Les charges se cumulent vers l'extrémité de chaque réseau : vers le haut pour la VMC (groupe
   d'extraction en toiture), vers le bas pour les autres (collecteur, production, comptage).
   Une gaine dévoyée porte ses réseaux dans une autre gaine à un étage donné, en chaîne. */
(function (racine) {
  "use strict";
  const charger = (g, f) => (racine && racine[g]) || (typeof require === "function" ? require(f) : null);
  const DON = charger("DONNEES_GT", "./donnees.js");
  const P2 = charger("DTU6011P2", "./moteurs/dtu6011p2.js");
  const P3 = charger("DTU6011P3", "./moteurs/dtu6011p3.js");
  const P11 = charger("DTU6011", "./moteurs/dtu6011.js");
  const HY = charger("HYDRAULIQUE", "./moteurs/hydraulique.js");
  let AVIS = null;
  function avisTechniques() {
    if (!AVIS) AVIS = charger("AVIS_TECHNIQUES", "./avis_techniques.js") || { liste: [] };
    return AVIS;
  }

  const num = (x, d) => { const v = Number(x); return isFinite(v) && x !== "" && x != null ? v : d; };
  const fmt = (x, n) => x == null || !isFinite(x) ? "-" : Number(x).toLocaleString("fr-FR", { minimumFractionDigits: n || 0, maximumFractionDigits: n || 0 });
  const clone = o => JSON.parse(JSON.stringify(o));

  /* ------------------------------------------------------------------ réseaux */
  const RESEAUX = {
    vmc:       { nom: "VMC",            court: "VMC", couleur: "#2f7fb8", sens: "haut", auto: true },
    eu:        { nom: "Chute EU",       court: "EU",  couleur: "#8a6d3b", sens: "bas",  auto: true },
    ev:        { nom: "Chute EV",       court: "EV",  couleur: "#5b4a2e", sens: "bas",  auto: true },
    ep:        { nom: "Descente EP",    court: "EP",  couleur: "#3a9fb0", sens: "bas" },
    ef:        { nom: "Colonne EF",     court: "EF",  couleur: "#2e6fd1", sens: "bas",  alim: true },
    ecs:       { nom: "Colonne ECS",    court: "ECS", couleur: "#d1452e", sens: "bas",  alim: true },
    bouclage:  { nom: "Retour bouclage ECS", court: "BCL", couleur: "#e08a6e", sens: "bas", alim: true },
    chauffage: { nom: "Chauffage aller et retour", court: "CH", couleur: "#c0392b", sens: "bas", alim: true },
    gaz:       { nom: "Conduite de gaz", court: "GAZ", couleur: "#d4a017", sens: "bas" },
    fumees:    { nom: "Conduit de fumée", court: "FUM", couleur: "#666666", sens: "haut" },
    elec:      { nom: "Électricité",     court: "ÉLEC", couleur: "#7b52ab" },
    cf:        { nom: "Courants faibles", court: "CF", couleur: "#9b7fc9" }
  };
  const ORDRE = Object.keys(RESEAUX);

  /* ------------------------------------------------------------------ projet par défaut */
  function hypothesesParDefaut() {
    const E = DON.ENCOMBREMENT.defauts;
    return {
      vmc: { systeme: "autoreglable", avis: "", systemeAvis: 0, fuites: "neuf", cuisineBiDebit: true, temporisation2030: true, cellier: 15, lignes: {} },
      eu: { materiau: "pvc", embranchement: "sup45", utilisation: "collectif" },
      ep: { zone: "metropole" },
      ef: { materiau: "cuivre", sansEcs: ["wc", "lavelinge", "lavevaisselle"] },
      ecs: { materiau: "cuivre", bouclage: true, classe: 4, tDepart: 60, chute: 5, tAmbiance: 20 },
      chauffage: { materiau: "acier", depart: 70, retour: 50 },
      batiment: { famille: "3A", hauteurEtage: 2.8 },
      encombrement: { ecart: E.ecart, jeu: E.jeu, piquage: E.piquage, isolantVmc: E.isolantVmc, isolantEcs: E.isolantEcs, isolantBouclage: E.isolantBouclage, isolantChauffage: E.isolantChauffage, isolantEf: E.isolantEf, cloison: E.cloison, rangees: 0, profondeurMax: 0, largeurMax: 0 }
    };
  }
  function typologiesParDefaut() {
    const T = {};
    for (const [id, t] of Object.entries(DON.TYPES)) T[id] = { nom: t.nom, principales: t.principales, pieces: t.pieces.slice(), chauffage: t.chauffage, gazCuisson: false, gazChaudiere: 0 };
    return T;
  }
  function nouveauProjet() {
    return {
      format: "gaine-technique 1",
      affaire: {},
      hypotheses: hypothesesParDefaut(),
      typologies: typologiesParDefaut(),
      pieces: clone(DON.PIECES),
      cages: [nouvelleCage("A")]
    };
  }
  function nouvelleCage(nom) {
    return {
      id: "c" + Math.random().toString(36).slice(2, 7), nom: "Cage " + nom,
      etages: ["R+0", "R+1", "R+2", "R+3"],
      gaines: [1, 2, 3].map(i => nouvelleGaine(String(i))),
      cellules: {}
    };
  }
  function nouvelleGaine(nom) {
    return { id: "g" + Math.random().toString(36).slice(2, 7), nom, colonnes: false, ep: 0, gaz: 0, fumees: 0, elec: null, cf: null, devoiement: null, dimensions: null };
  }

  /* Complète un projet lu (fichier, agent) avec les valeurs par défaut, sans écraser la saisie. */
  function completer(p) {
    p = p || {};
    const H = hypothesesParDefaut();
    p.format = p.format || "gaine-technique 1";
    p.affaire = p.affaire || {};
    p.hypotheses = p.hypotheses || {};
    for (const k of Object.keys(H)) p.hypotheses[k] = Object.assign({}, H[k], p.hypotheses[k] || {});
    p.hypotheses.vmc.lignes = p.hypotheses.vmc.lignes || {};
    p.typologies = p.typologies && Object.keys(p.typologies).length ? p.typologies : typologiesParDefaut();
    for (const t of Object.values(p.typologies)) {
      t.principales = Math.max(1, Math.round(num(t.principales, 1)));
      t.pieces = Array.isArray(t.pieces) ? t.pieces : [];
      t.chauffage = num(t.chauffage, 0);
      t.gazChaudiere = num(t.gazChaudiere, 0);
    }
    p.pieces = Object.assign(clone(DON.PIECES), p.pieces || {});
    p.cages = Array.isArray(p.cages) && p.cages.length ? p.cages : [nouvelleCage("A")];
    for (const c of p.cages) {
      c.id = c.id || "c" + Math.random().toString(36).slice(2, 7);
      c.etages = Array.isArray(c.etages) && c.etages.length ? c.etages : ["R+0"];
      c.gaines = Array.isArray(c.gaines) ? c.gaines : [];
      c.gaines.forEach((g, i) => { g.id = g.id || "g" + (i + 1); g.nom = g.nom != null ? String(g.nom) : String(i + 1); });
      c.cellules = c.cellules || {};
    }
    return p;
  }

  /* ------------------------------------------------------------------ VMC : débits par bouche */
  const PIECE_VMC = { cuisine: "cuisine", sdb: "sdb", sdb_wc: "sdb_wc", wc: "wc", salle_eau: "salle_eau", cellier: "cellier" };
  function nbWc(typo, pieces) { return typo.pieces.filter(id => pieces[id] && pieces[id].appareils && pieces[id].appareils.wc).length; }

  /* Autoréglable : arrêté du 24 mars 1982 art. 3 (débit maximal de chaque bouche) ; cuisine
     bi-débit temporisée : débit minimal de l'art. 4 (NF DTU 68.3 P1-1-2 § 5.1.4 : QMf et Qmf sont
     les débits maximal et minimal de la bouche). Bouche à un seul débit : Qdf = débit nominal
     (P1-1-1 § 5.1.8, note 4), elle ne compte pas dans N. */
  function boucheAutoreglable(pieceId, typo, P, H) {
    const piece = P[pieceId], A = DON.ARRETE_1982;
    const i = Math.min(typo.principales, 5) - 1, i7 = Math.min(typo.principales, 7) - 1;
    const hyp = [];
    let q = 0, qm = null, tempo = false;
    switch (piece.vmc) {
      case "cuisine":
        q = A.art3.cuisine[i];
        if (H.vmc.cuisineBiDebit) { qm = A.art4.cuisineMin[i7]; tempo = true; }
        break;
      case "sdb": case "sdb_wc": q = A.art3.sdb[i]; break;
      case "salle_eau": q = A.art3.autreSalleEau[i]; break;
      case "wc": q = nbWc(typo, P) >= 2 ? A.art3.wcMultiple[i] : A.art3.wcUnique[i]; break;
      case "cellier": q = num(H.vmc.cellier, 0); hyp.push("cellier : l'arrêté de 1982 ne fixe pas de débit, débit saisi"); break;
      default: q = 0;
    }
    const foison = tempo && H.vmc.temporisation2030;
    return { piece: pieceId, nom: piece.nom, qmin: qm != null ? qm : q, qmf: qm != null ? qm : q, qMf: q, foisonnement: foison, source: piece.vmc === "cellier" ? "saisi" : "arrêté du 24 mars 1982, art. 3" + (qm != null ? " et art. 4" : ""), hyp };
  }

  /* Hygroréglable : ligne de l'annexe de l'avis technique pour la typologie (choisie, ou trouvée
     d'après les pièces humides du logement), colonne de la pièce. */
  function systemeAvis(H) {
    const A = avisTechniques();
    const at = (A.liste || []).find(x => x.fichier === H.vmc.avis);
    if (!at) return { at: null, sys: null };
    const sys = at.systemes[num(H.vmc.systemeAvis, 0)] || at.systemes[0] || null;
    return { at, sys };
  }
  const NATURES_LIGNE = l => Object.keys(l.bouches);
  function genrePiece(colonnes, nomCol) { const c = colonnes[nomCol]; return c ? c.piece : null; }
  function lettreLogement(typo) { return "F" + Math.min(typo.principales, 7); }
  /* Pièces humides de la typologie traduites en genres de bouche, dans l'ordre (SdB1 puis SdB2...). */
  function genresTypologie(typo, P) { return typo.pieces.map(id => P[id] ? P[id].vmc : null).filter(Boolean); }
  function choisirLigne(sys, typo, typoId, P, H) {
    const choix = H.vmc.lignes[typoId];
    const lettre = lettreLogement(typo);
    const cand = sys.lignes.map((l, i) => ({ l, i })).filter(x => String(x.l.logement).toUpperCase().replace(/^T/, "F") === lettre);
    if (choix != null && sys.lignes[choix]) return { i: Number(choix), auto: false };
    if (!cand.length) return null;
    const voulu = genresTypologie(typo, P).map(g => g === "salle_eau" ? "sdb" : g).sort().join(",");
    // ligne dont les colonnes principales (hors "Autre ...") ont exactement les genres voulus
    const principales = x => NATURES_LIGNE(x.l).filter(c => !/^autre/i.test(c) && !/salle d.eau/i.test(c)).map(c => genrePiece(sys.colonnes, c)).map(g => g === "salle_eau" ? "sdb" : g).filter(Boolean).sort().join(",");
    const exacte = cand.find(x => principales(x) === voulu);
    if (exacte) return { i: exacte.i, auto: true };
    // sinon la première qui contient toutes les pièces voulues
    const couvre = cand.find(x => { const g = NATURES_LIGNE(x.l).map(c => genrePiece(sys.colonnes, c)); return genresTypologie(typo, P).every(v => g.includes(v) || (v === "salle_eau" && g.includes("sdb"))); });
    return couvre ? { i: couvre.i, auto: true, approche: true } : { i: cand[0].i, auto: true, approche: true };
  }
  function boucheAvis(pieceId, typo, typoId, P, H, ctx) {
    const piece = P[pieceId];
    const { at, sys } = systemeAvis(H);
    if (!sys) return { piece: pieceId, nom: piece.nom, qmin: 0, qmf: 0, qMf: 0, foisonnement: false, erreur: "avis technique non choisi ou sans système relevé" };
    const ch = choisirLigne(sys, typo, typoId, P, H);
    if (!ch) return { piece: pieceId, nom: piece.nom, qmin: 0, qmf: 0, qMf: 0, foisonnement: false, erreur: `${lettreLogement(typo)} absent des tableaux de l'avis` };
    const ligne = sys.lignes[ch.i];
    // rang de cette pièce parmi les pièces du même genre dans la typologie
    const genres = genresTypologie(typo, P);
    const g = piece.vmc;
    const rang = typo.pieces.filter(id => P[id] && P[id].vmc === g).indexOf(pieceId);
    const cols = Object.keys(ligne.bouches).filter(c => genrePiece(sys.colonnes, c) === g);
    let col = cols[Math.max(0, rang)];
    if (!col && g === "salle_eau") { const s = Object.keys(ligne.bouches).filter(c => genrePiece(sys.colonnes, c) === "sdb"); col = s[1] || s[0]; }
    if (!col && g === "sdb") { const s = Object.keys(ligne.bouches).filter(c => genrePiece(sys.colonnes, c) === "salle_eau"); col = s[0]; }
    if (!col) return { piece: pieceId, nom: piece.nom, qmin: 0, qmf: 0, qMf: 0, foisonnement: false, erreur: `pas de bouche "${piece.nom}" dans la ligne ${ligne.logement} ${ligne.pieces_humides} de l'avis` };
    const b = ligne.bouches[col], c = sys.colonnes[col] || {};
    const val = x => x == null ? null : Number(x);
    const r = { piece: pieceId, nom: piece.nom, colonne: col, ligne: ch.i, ligneAuto: ch.auto, approche: !!ch.approche,
      qmin: val(b.qmin), qmf: val(b.qmf), qMf: val(b.qMf), foisonnement: c.foisonnement !== false, bouche: c.bouche || "",
      source: `ATec ${at.reference}, ${sys.nom}, ${sys.tableau_min || "tableau des débits minimaux"} et ${sys.tableau_max || "tableau des débits maximaux"}` };
    if ([r.qmin, r.qmf, r.qMf].some(v => v == null)) r.erreur = `valeur absente ou illisible dans le relevé de l'avis (${col}, ligne ${ligne.logement} ${ligne.pieces_humides})`;
    void genres; void ctx;
    return r;
  }
  function boucheVmc(pieceId, typo, typoId, P, H) {
    return H.vmc.systeme === "avis" ? boucheAvis(pieceId, typo, typoId, P, H) : boucheAutoreglable(pieceId, typo, P, H);
  }
  function kFoisonnement(N) {
    for (const x of DON.VMC.foisonnement) if (x.nMax == null || N <= x.nMax) return x.k;
    return 1;
  }
  /* Diamètre du conduit vertical par le tableau 1 du NF DTU 68.3 P1-1-2 (partie verticale du
     conduit collectif) ; au-delà de 400 mm, série NF EN 1506 contrôlée à 5 m/s, avec une alerte. */
  function diametreVmc(q) {
    const L = DON.VMC.tableau1.colonne;
    const l = L.find(x => q <= x[1] + 1e-9);
    if (l) return { d: l[0], qAdmis: l[1], regle: `NF DTU 68.3 P1-1-2, tableau 1, partie verticale : ${fmt(l[1])} m³/h au plus en Ø ${l[0]}` };
    for (const d of DON.VMC.serieAuDela) {
      const v = q / 3600 / (Math.PI * Math.pow(d / 1000, 2) / 4);
      if (v <= DON.VMC.vitesseMax.colonne + 1e-9) return { d, hors: true, regle: `au-delà du tableau 1 (2 300 m³/h en Ø 400) : Ø ${d} à ${fmt(v, 1)} m/s, 5 m/s au plus (tableau 1), perte linéique de 1 Pa/m à vérifier` };
    }
    return { d: null, hors: true, regle: "débit hors des diamètres proposés" };
  }

  /* ------------------------------------------------------------------ grille : charges par étage */
  function raccordements(cage, gid, e) { return ((cage.cellules[gid] || {})[e]) || []; }

  /* Charges propres d'une gaine, étage par étage. */
  function chargesPropres(cage, g, p, alertes) {
    const H = p.hypotheses, P = p.pieces, T = p.typologies;
    const n = cage.etages.length;
    const ch = [];
    for (let e = 0; e < n; e++) {
      const c = { bouches: [], eu: {}, ev: {}, ef: {}, ecs: {}, chauffage: 0, logementsAlim: 0, gazLogements: [] };
      for (const r of raccordements(cage, g.id, e)) {
        const typo = T[r.typo];
        if (!typo) { alertes.push({ niveau: "erreur", texte: `${cage.nom}, gaine ${g.nom}, ${cage.etages[e]} : typologie "${r.typo}" inconnue` }); continue; }
        for (const pid of r.pieces || []) {
          const piece = P[pid];
          if (!piece) continue;
          const b = boucheVmc(pid, typo, r.typo, P, H);
          b.etage = e; b.typo = r.typo;
          c.bouches.push(b);
          for (const [a, nb] of Object.entries(piece.appareils || {})) {
            const app = P2.APPAREILS.find(x => x.id === a);
            if (!app) continue;
            const cible = app.reseau === "ev" ? c.ev : c.eu;
            cible[a] = (cible[a] || 0) + nb;
          }
        }
        if (r.alim || g.colonnes) {
          c.logementsAlim++;
          for (const pid of typo.pieces) for (const [a, nb] of Object.entries((P[pid] || {}).appareils || {})) {
            if (!P11.APPAREILS.find(x => x.id === a)) continue;
            c.ef[a] = (c.ef[a] || 0) + nb;
            if (!H.ef.sansEcs.includes(a)) c.ecs[a] = (c.ecs[a] || 0) + nb;
          }
          c.chauffage += num(typo.chauffage, 0);
          c.gazLogements.push(r.typo);
        }
      }
      ch.push(c);
    }
    return ch;
  }

  /* ------------------------------------------------------------------ calcul d'une cage */
  function calculerCage(cage, p, alertes, hypotheses) {
    const H = p.hypotheses;
    const parId = Object.fromEntries(cage.gaines.map(g => [g.id, g]));
    const n = cage.etages.length;
    const propres = {};
    for (const g of cage.gaines) propres[g.id] = chargesPropres(cage, g, p, alertes);

    /* VMC d'une gaine prise seule (colonne) : N, k, débits par bouche (CPT § 3.3, P1-1-2 § 5.1.4 à 5.1.7). */
    const taux = DON.VMC.fuites[H.vmc.fuites] != null ? DON.VMC.fuites[H.vmc.fuites] : DON.VMC.fuites.neuf;
    const { sys } = H.vmc.systeme === "avis" ? systemeAvis(H) : { sys: null };
    const gazSys = sys && sys.type === "hygroGaz";
    const colonnes = {};
    for (const g of cage.gaines) {
      const B = propres[g.id].flatMap(c => c.bouches);
      const N = B.filter(b => b.foisonnement).length;
      const k = gazSys ? 1 : kFoisonnement(N);
      const parEtage = Array.from({ length: n }, () => ({ qmax: 0, qmin: 0 }));
      for (const b of B) {
        b.qdf = b.foisonnement ? k * b.qMf + (1 - k) * b.qmf : b.qMf;
        b.fuite = taux * b.qdf;
        b.qmaxCalc = b.qdf + b.fuite;
        b.qminCalc = b.qmin + b.fuite;
        parEtage[b.etage].qmax += b.qmaxCalc; parEtage[b.etage].qmin += b.qminCalc;
        if (b.erreur) alertes.push({ niveau: "erreur", texte: `${cage.nom}, gaine ${g.nom}, ${cage.etages[b.etage]}, ${b.nom} : ${b.erreur}` });
      }
      colonnes[g.id] = { N, k, bouches: B, parEtage, gaz: gazSys };
    }

    /* Dévoiements : chaque réseau passe dans la gaine d'arrivée dans son sens d'écoulement.
       Gaine dévoyée au-dessus de l'étage du dévoiement : ses chutes, sa descente EP et ses
       colonnes (alimentées par le bas) rejoignent la gaine d'arrivée, sa VMC continue seule
       jusqu'en toiture. Gaine dévoyée au-dessous : sa VMC rejoint la gaine d'arrivée vers le
       haut, ses chutes et colonnes restent dans la gaine. Raccordements de part et d'autre :
       refusé. Ordre de calcul : sources avant cibles, cycles refusés. */
    const injections = {};   // cible -> [{ de, etage, bas, haut }]
    const sorties = {};      // source -> la même injection
    for (const g of cage.gaines) {
      const d = g.devoiement;
      if (!d || !d.vers) continue;
      if (!parId[d.vers] || d.vers === g.id) { alertes.push({ niveau: "erreur", texte: `${cage.nom}, gaine ${g.nom} : dévoiement vers une gaine inconnue` }); continue; }
      const e = Math.max(0, Math.min(n - 1, Math.round(num(d.etage, 0))));
      const occupes = Object.entries(cage.cellules[g.id] || {}).filter(([, L]) => (L || []).length).map(([k]) => Number(k));
      const bas = occupes.every(x => x >= e), haut = occupes.every(x => x <= e);
      if (!bas && !haut) { alertes.push({ niveau: "erreur", texte: `${cage.nom}, gaine ${g.nom} : raccordements au-dessus et au-dessous de l'étage du dévoiement (${cage.etages[e]}) ; une gaine dévoyée rejoint la gaine d'arrivée par son pied (gaine au-dessus) ou par sa tête (gaine au-dessous)` }); continue; }
      const inj = { de: g.id, etage: e, bas, haut };
      (injections[d.vers] = injections[d.vers] || []).push(inj);
      sorties[g.id] = inj;
    }
    const ordre = [], etat = {};
    const visiter = id => {
      if (etat[id] === 2) return true;
      if (etat[id] === 1) return false;
      etat[id] = 1;
      for (const inj of injections[id] || []) if (!visiter(inj.de)) return false;
      etat[id] = 2; ordre.push(id); return true;
    };
    for (const g of cage.gaines) if (!visiter(g.id)) { alertes.push({ niveau: "erreur", texte: `${cage.nom} : dévoiements en boucle, la gaine ${g.nom} se renvoie à elle-même` }); return null; }

    /* Charges cumulées par réseau et par section (section e = conduit au niveau de l'étage e). */
    const total = {};   // id -> réseau -> charge totale envoyée à l'extrémité (pour l'injection)
    const res = {};
    const vide = r => r === "vmc" ? { qmax: 0, qmin: 0, nb: 0 } : r === "chauffage" ? 0 : {};
    const ajouter = (r, a, b) => {
      if (r === "vmc") return { qmax: a.qmax + b.qmax, qmin: a.qmin + b.qmin, nb: a.nb + b.nb };
      if (r === "chauffage") return a + b;
      const o = Object.assign({}, a);
      for (const [k, v] of Object.entries(b)) o[k] = (o[k] || 0) + v;
      return o;
    };
    const proprePour = (gid, r, e) => {
      const c = propres[gid][e];
      if (r === "vmc") { const x = colonnes[gid].parEtage[e]; return { qmax: x.qmax, qmin: x.qmin, nb: c.bouches.length }; }
      if (r === "eu" || r === "ev" || r === "ef" || r === "ecs") return c[r];
      if (r === "chauffage") return c.chauffage;
      return null;
    };
    const RES_CUMUL = ["vmc", "eu", "ev", "ef", "ecs", "chauffage"];
    for (const gid of ordre) {
      res[gid] = {}; total[gid] = {};
      for (const r of RES_CUMUL) {
        const sens = RESEAUX[r].sens;
        const sec = Array.from({ length: n }, () => vide(r));
        // charges propres puis injections, cumulées vers l'extrémité
        const apport = Array.from({ length: n }, (_, e) => proprePour(gid, r, e));
        for (const inj of injections[gid] || []) { if (sens === "haut" ? !inj.haut : !inj.bas) continue; const t = total[inj.de][r]; if (t) apport[inj.etage] = ajouter(r, apport[inj.etage], t); }
        if (sens === "haut") { let acc = vide(r); for (let e = 0; e < n; e++) { acc = ajouter(r, acc, apport[e]); sec[e] = acc; } total[gid][r] = acc; }
        else { let acc = vide(r); for (let e = n - 1; e >= 0; e--) { acc = ajouter(r, acc, apport[e]); sec[e] = acc; } total[gid][r] = acc; }
        res[gid][r] = sec;
      }
      // descente EP : surface propre et surfaces des gaines dévoyées au-dessus
      total[gid].ep = num(parId[gid].ep, 0) + (injections[gid] || []).filter(x => x.bas).reduce((s, x) => s + (total[x.de].ep || 0), 0);
    }

    /* Réseaux de chaque gaine. */
    const gaines = cage.gaines.map(g => calculerGaine(cage, g, p, res[g.id], total[g.id], colonnes[g.id], injections[g.id] || [], sorties[g.id] || null, parId, alertes, hypotheses));
    const vmcTotal = { qmax: 0, qmin: 0 };
    for (const g of gaines) if (g.reseaux.vmc && !(sorties[g.id] && sorties[g.id].haut)) { vmcTotal.qmax += g.reseaux.vmc.qmax; vmcTotal.qmin += g.reseaux.vmc.qmin; }
    return { id: cage.id, nom: cage.nom, etages: cage.etages.slice(), gaines, vmc: vmcTotal, metre: metre(gaines, n, num(H.batiment.hauteurEtage, 2.8)) };
  }

  /* ------------------------------------------------------------------ métré
     Longueurs verticales par réseau et par diamètre : nombre d'étages traversés par chaque
     réseau dans chaque gaine multiplié par la hauteur d'étage. Une gaine dévoyée s'arrête à
     l'étage du dévoiement pour les réseaux qu'elle transmet. Hors parcours horizontaux
     (dévoiements, collecteurs, raccordements) et hors traversée de toiture. */
  function metre(gaines, n, h) {
    const L = new Map();
    const ajouter = (reseau, nom, nb, ordre) => {
      if (!(nb > 0)) return;
      const k = reseau + "|" + nom;
      const x = L.get(k) || { reseau, nom, etages: 0, longueur: 0, ordre };
      x.etages += nb; x.longueur = Math.round(x.etages * h * 10) / 10;
      L.set(k, x);
    };
    for (const g of gaines) {
      const d = g.devoyee, R = g.reseaux;
      const garde = (e, sens) => !d || (sens === "haut" ? !d.haut || e <= d.indice : !d.bas || e >= d.indice);
      const compter = (sections, sens) => (sections || []).filter((s, e) => s && garde(e, sens)).length;
      const parTube = (reseau, sections, sens, cle, fois) => {
        (sections || []).forEach((s, e) => { if (s && s[cle] && garde(e, sens)) ajouter(reseau, s[cle], fois || 1, 0); });
      };
      if (R.vmc && R.vmc.d) ajouter("vmc", `Ø ${R.vmc.d}`, compter(R.vmc.sections, "haut"), R.vmc.d);
      for (const r of ["eu", "ev"]) if (R[r] && R[r].dn) ajouter(r, `DN ${R[r].dn}`, compter(R[r].sections, "bas"), R[r].dn);
      if (R.ep && R.ep.dn) ajouter("ep", `DN ${R.ep.dn}`, Array.from({ length: n }, (_, e) => e).filter(e => garde(e, "bas")).length, R.ep.dn);
      for (const r of ["ef", "ecs"]) if (R[r]) parTube(r, R[r].sections, "bas", "tube");
      if (R.bouclage) ajouter("bouclage", R.bouclage.tube, Math.round(R.bouclage.La / h), R.bouclage.de);
      if (R.chauffage) parTube("chauffage", R.chauffage.sections, "bas", "tube", 2);
      for (const r of ["gaz", "fumees"]) if (R[r]) ajouter(r, `Ø ${fmt(R[r].de)}`, n, R[r].de);
    }
    const rang = r => ORDRE.indexOf(r);
    return [...L.values()].sort((a, b) => (rang(a.reseau) - rang(b.reseau)) || (a.ordre - b.ordre) || String(a.nom).localeCompare(String(b.nom), "fr", { numeric: true }))
      .map(x => ({ reseau: x.reseau, nom: x.nom, etages: x.etages, longueur: x.longueur }));
  }

  const videCompte = o => !o || !Object.values(o).some(v => v > 0);
  function sommeCompte(o) { return Object.values(o || {}).reduce((s, v) => s + v, 0); }
  function exterieurTube(lib, de) {
    if (de) return de;
    const m = String(lib || "").match(/^(\d+(?:[.,]\d+)?)\s*[x×]/);
    return m ? Number(m[1].replace(",", ".")) : null;
  }

  function calculerGaine(cage, g, p, S, T, col, inj, sortie, parId, alertes, hypotheses) {
    const H = p.hypotheses, n = cage.etages.length, et = cage.etages;
    const R = {}, conduits = [], loc = `${cage.nom}, gaine ${g.nom}`;
    const devoyee = sortie ? parId[g.devoiement.vers] : null;
    const transmis = x => x.bas && x.haut ? "tous ses réseaux" : x.bas ? "ses chutes, sa descente EP et ses colonnes" : "sa VMC";
    const injTxt = inj.length ? " ; reçoit " + inj.map(x => `${transmis(x)} de la gaine ${parId[x.de].nom} à ${et[x.etage]}`).join(", ") : "";

    // ---- VMC
    if (T.vmc && T.vmc.nb > 0) {
      const sections = S.vmc.map((q, e) => q.nb > 0 ? Object.assign({ etage: e }, q, diametreVmc(q.qmax)) : null);
      const pleines = sections.filter(Boolean);
      const dMax = Math.max(...pleines.map(s => s.d || 0));
      const s0 = pleines[pleines.length - 1];
      R.vmc = { qmax: T.vmc.qmax, qmin: T.vmc.qmin, N: col.N, k: col.k, gaz: col.gaz, bouches: col.bouches, sections, d: dMax || null,
        regle: s0 ? s0.regle : "", systeme: H.vmc.systeme };
      if (pleines.some(s => s.hors)) alertes.push({ niveau: "attention", texte: `${loc} : VMC au-delà du tableau 1 du NF DTU 68.3 P1-1-2, perte linéique de 1 Pa/m à vérifier` });
      if (dMax) conduits.push({ reseau: "vmc", nom: `VMC Ø ${dMax}`, d: dMax, isolant: num(H.encombrement.isolantVmc, 0) });
    }

    // ---- EU et EV : chute à diamètre constant, calculée sur la charge du pied (NF DTU 60.11 P2 § 6.2)
    const K = P2.coefficient({ utilisation: H.eu.utilisation });
    for (const r of ["eu", "ev"]) {
      const pied = S[r][0];
      if (videCompte(pied)) continue;
      const parts = P2.bilanGroupes([{ appareils: pied, nombre: 1 }]);
      const P = P2.debits(parts[r], K);
      const ch = P2.diametreChute(P, { mat: H.eu.materiau, embranchement: H.eu.embranchement, ev: r === "ev" });
      const tube = ch.tube || {};
      const de = H.eu.materiau === "fonte" ? tube.dn + DON.EVACUATION.exterieurFonteMajoration : tube.dn;
      R[r] = { compte: pied, n: P.n, sdu: P.sdu, qww: P.qww, qmax: P.qmax, K, dn: tube.dn, di: tube.di, de, regle: `NF DTU 60.11 P2, ${ch.regle}`, hors: ch.hors,
        sections: S[r].map((c, e) => videCompte(c) ? null : { etage: e, appareils: sommeCompte(c) }) };
      if (ch.hors) alertes.push({ niveau: "erreur", texte: `${loc} : chute ${RESEAUX[r].court} au-delà du tableau 7 du NF DTU 60.11 P2` });
      if (H.eu.materiau === "fonte") hypotheses.add(`Fonte : diamètre extérieur pris égal au DN + ${DON.EVACUATION.exterieurFonteMajoration} mm pour l'encombrement (le NF DTU 60.11 P2 ne le donne pas) : à remplacer par la donnée du fabricant.`);
      conduits.push({ reseau: r, nom: `${RESEAUX[r].court} DN ${tube.dn}`, d: de, isolant: 0 });
    }

    // ---- EP : descente (NF DTU 60.11 P3, tableau 3), surface raccordée saisie
    const sEp = num(T.ep, 0);
    if (sEp > 0) {
      const i = P3.INTENSITE[H.ep.zone] || P3.INTENSITE.metropole;
      const q = i * sEp;
      const di = P3.DI_TABLEAU3.find(d => P3.qDescente(d) + 1e-9 >= q);
      const tube = di ? P2.MATERIAUX.pvc.tubes.find(t => t.di + 1e-9 >= di && t.dn >= 75) : null;
      R.ep = { surface: sEp, intensite: i, q, di, dn: tube ? tube.dn : null, regle: di ? `NF DTU 60.11 P3, tableau 3 : diamètre intérieur ${di} mm pour ${fmt(P3.qDescente(di), 1)} l/s ; PVC DN ${tube ? tube.dn : "-"} (NF DTU 60.11 P2, tableau 2), DN 75 au moins (NF EN 12056-3 § 6.1.3, repris par la Calculette Eaux pluviales)` : "débit au-delà du tableau 3" };
      if (!di) alertes.push({ niveau: "erreur", texte: `${loc} : descente EP au-delà du tableau 3 du NF DTU 60.11 P3` });
      if (tube) conduits.push({ reseau: "ep", nom: `EP DN ${tube.dn}`, d: tube.dn, isolant: 0 });
    }

    // ---- EF et ECS : colonnes (NF DTU 60.11 P1-1, méthode générale, 1,5 m/s en colonne montante)
    const E = H.encombrement;
    for (const r of ["ef", "ecs"]) {
      const pied = S[r][0];
      if (videCompte(pied)) continue;
      const mat = H[r].materiau, cat = P11.catalogue(mat);
      const sections = S[r].map((c, e) => {
        if (videCompte(c)) return null;
        const d = P11.debitGeneral(c);
        const t = cat.find(x => P11.vitesse(d.q, x.di) <= P11.V_CALCUL.colonne + 1e-9);
        return { etage: e, q: d.q, x: d.x, y: d.y, tube: t ? t.tube : null, di: t ? t.di : null, v: t ? P11.vitesse(d.q, t.di) : null };
      });
      const s0 = sections[0] || sections.find(Boolean);
      const de = exterieurTube(s0 && s0.tube);
      R[r] = { q: s0.q, x: s0.x, y: s0.y, tube: s0.tube, di: s0.di, de, sections, materiau: (P11.MATERIAUX[mat] || {}).nom || mat,
        regle: `NF DTU 60.11 P1-1, méthode générale (§ 3.2.2), y = 0,8/√(x-1), 1,5 m/s en colonne montante (§ 3.1)` };
      if (!s0.tube) alertes.push({ niveau: "erreur", texte: `${loc} : colonne ${RESEAUX[r].court} au-delà de la gamme ${mat}` });
      const iso = r === "ecs" ? num(E.isolantEcs, 0) : num(E.isolantEf, 0);
      if (de) conduits.push({ reseau: r, nom: `${RESEAUX[r].court} ${s0.tube}`, d: de, isolant: iso });
    }

    // ---- retour de bouclage ECS (méthode des pertes, guide COSTIC 2021)
    if (R.ecs && H.ecs.bouclage) {
      const etagesServis = S.ecs.filter(c => !videCompte(c)).length;
      const La = Math.max(1, etagesServis) * num(H.batiment.hauteurEtage, 2.8);
      const B = DON.BOUCLAGE, cl = B.classes[num(H.ecs.classe, 4)] || B.classes[4];
      const kA = cl.a * (R.ecs.de / 1000) + cl.b;
      const dT = (num(H.ecs.tDepart, 60) - num(H.ecs.chute, 5) / 2) - num(H.ecs.tAmbiance, 20);
      let iR = 0, q = 0, pertes = 0;
      for (let it = 0; it < 6; it++) {
        const kR = cl.a * (B.retourCuivre[iR].de / 1000) + cl.b;
        pertes = (kA * La + kR * La) * dT;
        q = pertes / (1.16 * num(H.ecs.chute, 5));
        const j = B.retourCuivre.findIndex(t => q <= t.qmax);
        const nj = j < 0 ? B.retourCuivre.length - 1 : j;
        if (nj === iR) break;
        iR = nj;
      }
      const t = B.retourCuivre[iR];
      R.bouclage = { La, pertes, q, tube: `${t.de} × ${(t.de - t.di) / 2}`.replace(".", ","), de: t.de, di: t.di,
        regle: `pertes de la colonne aller et retour (k de la classe ${num(H.ecs.classe, 4)}, ${fmt(La, 1)} m chacune), débit = pertes / (1,16 × ${fmt(num(H.ecs.chute, 5), 0)} K), retour cuivre à 0,3 m/s au plus (guide COSTIC 2021, repris de la Calculette ECS et Bouclage)` };
      if (dT <= 0) alertes.push({ niveau: "erreur", texte: `${loc} : température de boucle inférieure à l'ambiance de la gaine` });
      conduits.push({ reseau: "bouclage", nom: `BCL ${R.bouclage.tube}`, d: t.de, isolant: num(E.isolantBouclage, 0) });
    }

    // ---- chauffage : aller et retour, perte linéique au plus près de 10 mmCE/m sans dépasser 15
    if (S.chauffage[0] > 0) {
      const mat = H.chauffage.materiau, cat = HY.catalogue(mat);
      const prop = HY.proprietes(null, (num(H.chauffage.depart, 70) + num(H.chauffage.retour, 50)) / 2);
      const dT = num(H.chauffage.depart, 70) - num(H.chauffage.retour, 50);
      const k = (HY.MATERIAUX[mat] || {}).k || 0.05;
      const choisir = P => {
        const q = HY.debitPuissance(P, dT, prop);
        const ok = cat.map(t => Object.assign({}, t, HY.lineique(q, t.di, prop, k))).filter(t => t.R <= HY.DEFAUTS.jMax + 1e-9);
        ok.sort((a, b) => Math.abs(a.R - HY.DEFAUTS.jCible) - Math.abs(b.R - HY.DEFAUTS.jCible));
        return { q, t: ok[0] || null };
      };
      const sections = S.chauffage.map((P, e) => { if (!(P > 0)) return null; const c = choisir(P); return { etage: e, P, q: c.q, tube: c.t ? c.t.tube : null, di: c.t ? c.t.di : null, v: c.t ? c.t.v : null, R: c.t ? c.t.R : null, de: c.t ? exterieurTube(c.t.tube, c.t.de) : null }; });
      const s0 = sections[0];
      R.chauffage = { P: S.chauffage[0], q: s0.q, tube: s0.tube, di: s0.di, de: s0.de, R: s0.R, v: s0.v, sections, materiau: (HY.MATERIAUX[mat] || {}).nom || mat, dT,
        regle: `régime ${fmt(num(H.chauffage.depart, 70))}/${fmt(num(H.chauffage.retour, 50))} °C, débit P/(ρ cp ΔT), tube à la perte linéique la plus proche de 10 mmCE/m sans dépasser 15 mmCE/m (guide RAGE Circuits hydrauliques 2015, § 4.2, repris de la Calculette Chauffage et eau glacée)` };
      if (!s0.tube) alertes.push({ niveau: "erreur", texte: `${loc} : colonne de chauffage au-delà de la gamme ${mat}` });
      if (s0.de) { conduits.push({ reseau: "chauffage", nom: `CH aller ${s0.tube}`, d: s0.de, isolant: num(E.isolantChauffage, 0) }); conduits.push({ reseau: "chauffage", nom: `CH retour ${s0.tube}`, d: s0.de, isolant: num(E.isolantChauffage, 0) }); }
    }

    // ---- saisis : gaz, fumées (avec les fluides) ; électricité et courants faibles (compartiments)
    if (num(g.gaz, 0) > 0) R.gaz = { de: num(g.gaz, 0), regle: "diamètre extérieur saisi (conduite fixée par le distributeur ou le lot gaz) ; conduite montante dans une gaine réservée au gaz (NF DTU 61.1 P3 § 4.3.1.2.1, P5 § 7.2.1)" };
    if (num(g.fumees, 0) > 0) { R.fumees = { de: num(g.fumees, 0), regle: "diamètre extérieur saisi (conduit d'évacuation des produits de combustion)" }; conduits.push({ reseau: "fumees", nom: `Fumées Ø ${fmt(num(g.fumees, 0))}`, d: num(g.fumees, 0), isolant: 0 }); }
    const el = lireElec(g.elec);
    if (el) {
      R.elec = el;
      if (el.court) alertes.push({ niveau: "attention", texte: `${loc} : gaine électrique saisie plus petite que le minimum du NF C 14-100 (tableau 18 : ${fmt(el.lMin)} mm de largeur utile, 300 mm de profondeur utile) ; minimum retenu` });
    }
    if (g.cf && num(g.cf.l, 0) > 0 && num(g.cf.p, 0) > 0) R.cf = { l: num(g.cf.l, 0), p: num(g.cf.p, 0), regle: "réservation saisie (aucun texte lu sur les dimensions)" };

    const enc = encombrementGaine(conduits, R, H.encombrement);
    const trappes = trappesGaine(R, enc, H, et);
    // dimensions imposées de la gaine
    let controleDim = null;
    if (g.dimensions && num(g.dimensions.l, 0) > 0 && num(g.dimensions.p, 0) > 0 && enc) {
      const l = num(g.dimensions.l, 0), pr = num(g.dimensions.p, 0);
      const ok = (enc.l <= l + 1e-9 && enc.p <= pr + 1e-9) || (enc.l <= pr + 1e-9 && enc.p <= l + 1e-9);
      controleDim = { l, p: pr, ok };
      if (!ok) alertes.push({ niveau: "erreur", texte: `${loc} : la gaine prévue de ${fmt(l)} × ${fmt(pr)} mm est plus petite que l'encombrement calculé de ${fmt(enc.l)} × ${fmt(enc.p)} mm` });
    }
    const presents = ORDRE.filter(r => R[r]);
    return { id: g.id, nom: g.nom, colonnes: !!g.colonnes, reseaux: R, presents, conduits, encombrement: enc, trappes, controleDim,
      devoyee: devoyee ? { vers: devoyee.nom, etage: et[sortie.etage], indice: sortie.etage, bas: sortie.bas, haut: sortie.haut, position: sortie.bas && sortie.haut ? "à l'étage du dévoiement" : sortie.bas ? "au-dessus" : "au-dessous", transmet: transmis(sortie) } : null, recoit: injTxt };
  }

  /* ------------------------------------------------------------------ électricité
     Gaine de colonne : NF C 14-100 (juillet 2021), § 7.3.2.3 et tableau 18. La saisie peut
     agrandir la gaine, jamais la réduire sous le minimum. Ancien format { l, p } : colonne 200 A. */
  function lireElec(x) {
    if (!x || x === true) return x === true ? lireElec({ capacite: "200" }) : null;
    if (!x.capacite && !(num(x.l, 0) > 0)) return null;
    const cap = DON.ELEC.capacites[x.capacite] ? x.capacite : "200";
    const c = DON.ELEC.capacites[cap];
    const lS = num(x.l, 0), pS = num(x.p, 0);
    return { capacite: cap, nom: c.nom, l: Math.max(c.l, lS), p: Math.max(DON.ELEC.profondeur, pS), porte: c.porte, lMin: c.l,
      court: (lS > 0 && lS < c.l) || (pS > 0 && pS < DON.ELEC.profondeur),
      regle: `${DON.ELEC.source} : ${c.nom}, largeur utile ${fmt(c.l)} mm, profondeur utile ${fmt(DON.ELEC.profondeur)} mm, porte de ${fmt(c.porte)} mm au moins` };
  }

  /* ------------------------------------------------------------------ compartiments
     Une gaine se compose de compartiments côte à côte le long de la face d'accès, chacun avec son
     accès : les fluides (VMC, chutes, EP, colonnes d'eau, chauffage, fumées), la gaine réservée au
     gaz (NF DTU 61.1 P3 § 4.3.1.2.1 et P5 § 7.2.1), la gaine de colonne électrique séparée par une
     cloison EI60 (NF C 14-100 § 7.2.1), les courants faibles. Avec des colonnes d'eau, la face
     d'accès des fluides mesure au moins 400 mm pour la trappe de 0,40 m x 0,60 m (NF DTU 60.1
     P1-1-1 § 5.6) ; cette largeur entre dans la comparaison des rangements. Dimensions intérieures
     finies, isolants compris, hors épaisseur des parois extérieures ; les cloisons entre
     compartiments sont comptées. */
  function encombrementGaine(conduits, R, E) {
    const cloison = Math.max(0, num(E.cloison, 50)), jeu = num(E.jeu, 20);
    const comps = [];
    const eau = !!(R.ef || R.ecs);
    const fl = encombrement(conduits, E, { lMin: eau ? DON.TRAPPE.l : 0 });
    if (fl) {
      // trappe des fluides : 400 mm au moins avec de l'eau, et assez large pour découvrir tous
      // les colonnes à organes (eau, chauffage), centrée sur elles
      const besoin = fl.acces ? Math.ceil((fl.acces.l + 2 * jeu) / 10) * 10 : 0;
      const tl = Math.min(fl.l, Math.max(DON.TRAPPE.l, besoin));
      const tx = fl.acces ? Math.min(fl.l - tl / 2, Math.max(tl / 2, fl.acces.x)) : fl.l / 2;
      comps.push({ type: "fluides", nom: "Fluides", l: fl.l, p: fl.p, rangees: fl.rangees, horsLimites: fl.horsLimites, bande: fl.bande,
        trappe: { l: tl, x: tx, elargie: tl > DON.TRAPPE.l }, positions: fl.positions });
    }
    if (R.gaz) {
      const d = R.gaz.de, c = Math.ceil((d + 2 * jeu) / 10) * 10;
      comps.push({ type: "gaz", nom: "Gaz (gaine réservée)", l: c, p: c, cloison: Math.max(cloison, DON.ENCOMBREMENT.cloisonGazMin), minimum: true,
        positions: [{ x: c / 2, y: c / 2, w: d, h: d, d, isolant: 0, reseau: "gaz", nom: `Gaz Ø ${fmt(d)}`, face: true }] });
    }
    if (R.elec) comps.push({ type: "elec", nom: "Électricité", l: R.elec.l, p: R.elec.p, positions: [] });
    if (R.cf) comps.push({ type: "cf", nom: "Courants faibles", l: R.cf.l, p: R.cf.p, positions: [] });
    if (!comps.length) return null;
    let x = 0;
    comps.forEach((c, i) => {
      if (i) { c.cloisonAvant = Math.max(c.cloison || cloison, comps[i - 1].cloison || cloison); x += c.cloisonAvant; }
      c.x0 = x; x += c.l;
    });
    const p = Math.max(...comps.map(c => c.p));
    return { l: x, p, surface: x * p, rangees: fl ? fl.rangees : 0, compartiments: comps,
      positions: comps.flatMap(c => c.positions.map(q => Object.assign({}, q, { x: q.x + c.x0, comp: c.type }))),
      ecart: num(E.ecart, 20), jeu, cloison, horsLimites: !!(fl && fl.horsLimites) };
  }

  /* ------------------------------------------------------------------ accès et trappes
     Ce que l'architecte doit dessiner : où, quelle taille, pour quoi, et le texte. Dimensions en mm
     (largeur x hauteur). niveaux : indices des étages où l'accès est à prévoir (schéma). */
  function trappesGaine(R, enc, H, et) {
    if (!enc) return [];
    const T = DON.TRAPPE, A = DON.ACCES, L = [];
    const nomE = e => (et && et[e]) || `niveau ${e}`;
    const cfReq = ["2", "3A", "3B", "4"].includes(String(H.batiment.famille));
    const cfTxt = (l, h) => cfReq && l && h ? (l * h < 250000 ? "coupe-feu 1/4 h si la gaine est coupe-feu (arrêté du 31 janvier 1986, art. 48 : moins de 0,25 m²)" : "coupe-feu 1/2 h si la gaine est coupe-feu (arrêté du 31 janvier 1986, art. 48 : 0,25 m² ou plus)") : "";
    const etendue = sec => { const i = (sec || []).map((s, e) => s ? e : -1).filter(e => e >= 0); return i.length ? i : null; };
    const fl = enc.compartiments.find(c => c.type === "fluides");
    if (fl) {
      const tl = fl.trappe.l, tx = fl.trappe.x;
      const face = [...new Set(fl.positions.filter(c => c.face).map(c => RESEAUX[c.reseau] ? RESEAUX[c.reseau].court : c.reseau))].join(", ");
      const fond = [...new Set(fl.positions.filter(c => !c.face && ["eu", "ev", "ep"].includes(c.reseau)).map(c => RESEAUX[c.reseau].court))].join(", ");
      const vmcDerriere = fl.positions.some(c => c.reseau === "vmc" && c.rang > 0);
      const largeur = fl.trappe.elargie ? `, élargie par l'outil à ${fmt(tl)} mm pour couvrir toutes les colonnes d'eau et de chauffage` : "";
      // étages desservis : là où une colonne d'eau ou de chauffage a un piquage (sa charge y
      // augmente en descendant), donc des vannes et des raccords
      const piq = new Set();
      for (const [k, cle] of [["ef", "x"], ["ecs", "x"], ["chauffage", "P"]]) {
        const sec = (R[k] && R[k].sections) || [];
        sec.forEach((s, e) => { if (s && (s[cle] || 0) > ((sec[e + 1] && sec[e + 1][cle]) || 0) + 1e-9) piq.add(e); });
      }
      const eauNiv = [...piq].sort((a, b) => a - b);
      if (R.ef || R.ecs) L.push({ comp: "fluides", ou: `à chaque étage desservi par les colonnes d'eau et de chauffage${eauNiv.length ? ` (${eauNiv.map(nomE).join(", ")})` : ""}`, l: tl, h: T.h, x: tx, niveaux: eauNiv,
        objet: `piquages, vannes d'arrêt et raccords démontables des colonnes (trappe ou panneau démontable), dans la bande de ${fmt(fl.bande || 0)} mm réservée devant ${face}${largeur} ; démontables sans dépose des canalisations`,
        source: "NF DTU 60.1 P1-1-1 § 4.1, 5.6 et 6.4.1 ; NF EN 806-2 § 7.1 et 7.2 ; NF EN 14336 § 4.5.5 ; profondeur de la bande : valeur de l'outil", propose: fl.trappe.elargie, cf: cfTxt(tl, T.h) });
      if (R.vmc) {
        const niv = etendue(R.vmc.sections);
        if (niv) {
          const bas = niv[0], haut = niv[niv.length - 1], h = num(H.batiment.hauteurEtage, 2.8);
          const pas = Math.max(1, Math.floor(2 * A.panneauxVmc.distance / h));
          // obligatoires : aucun point à plus de 7,5 m d'un panneau ; en tête : recommandé par la
          // note du § 4.4, obligatoire si le dernier panneau en est à plus de 7,5 m
          const panneaux = [];
          for (let e = bas; e <= haut; e += pas) panneaux.push(e);
          const dernier = panneaux[panneaux.length - 1];
          const teteExigee = (haut - dernier) * h > A.panneauxVmc.distance;
          if (dernier !== haut) panneaux.push(haut);
          const ouv = A.panneauxVmc.ouvertures.find(o => (R.vmc.d || 0) <= o.dMax) || A.panneauxVmc.ouvertures[0];
          const lv = tl;
          L.push({ comp: "fluides", ou: `au pied du collecteur VMC (${nomE(bas)})`, l: lv, h: T.h, x: tx, niveaux: [bas], objet: "accès au bouchon de pied du collecteur VMC, trappe munie de joints, depuis les parties communes ou à défaut privatives", source: "NF DTU 68.3 P1-1-2 § 7.4.5.1 ; taille proposée par l'outil, aucun texte ne la fixe", propose: true, cf: cfTxt(lv, T.h) });
          const autres = [...new Set(panneaux)].filter(e => e !== bas);
          const libNiv = e => e === haut && dernier !== haut && !teteExigee ? `${nomE(e)} en tête (recommandé)` : e === haut ? `${nomE(e)} en tête` : nomE(e);
          if (autres.length) L.push({ comp: "fluides", ou: `au droit des panneaux d'accès du conduit VMC : ${autres.map(libNiv).join(", ")} (${fmt(2 * A.panneauxVmc.distance, 0)} m au plus entre deux panneaux)`, l: lv, h: T.h, x: tx, niveaux: autres,
            objet: `panneau d'accès du conduit VMC Ø ${fmt(R.vmc.d)}, ouverture de ${fmt(ouv.a)} × ${fmt(ouv.b)} mm au moins dans sa paroi, à libre accès${vmcDerriere ? " : conduit derrière les colonnes, garder le panneau dégagé à ces niveaux" : ""}`, source: `${A.panneauxVmc.source} ; taille de trappe proposée par l'outil`, propose: true, cf: cfTxt(lv, T.h) });
        }
      }
      if (R.bouclage) { const n = etendue((R.ecs || {}).sections); L.push({ comp: "fluides", ou: "au point haut de la colonne ECS", l: tl, h: T.h, x: tx, niveaux: n ? [n[n.length - 1]] : [], objet: "purgeur d'air du bouclage", source: "NF DTU 60.1 P1-1-1 § 6.4.3 ; taille proposée par l'outil", propose: true, cf: cfTxt(tl, T.h) }); }
      if (R.fumees) L.push({ comp: "fluides", ou: "au pied du conduit de fumée", l: tl, h: T.h, x: tx, niveaux: [0], objet: "trappe ou tampon de ramonage du conduit de fumée", source: "NF DTU 24.1 P1-1-1 § 5.4.4.1.2 ; taille proposée par l'outil", propose: true, cf: cfTxt(tl, T.h) });
      if (fond) L.push({ comp: "fluides", ou: "chutes et descentes, sans accès", l: null, h: null, niveaux: [], objet: `${fond} : en PVC, assemblages collés et manchons de dilatation seulement (en fonte, comme en apparent) ; tout raccord démontable ou té de visite doit rester accessible`, source: "NF DTU 60.33 P1-1 § 4.3.2.2 ; NF DTU 60.2 P1-1 § 5.3.2.2 ; NF DTU 60.1 P1-1-2 § 5.3" });
    }
    if (R.gaz) L.push({ comp: "gaz", ou: "à chaque niveau où la gaine contient des accessoires", l: null, h: null, niveaux: [], objet: "porte ou trappe depuis les parties communes, verrouillage automatique à clé amovible ; ventilation de 100 cm² en bas et à chaque plancher, 150 cm² en toiture", source: "NF DTU 61.1 P5 § 7.1.4 et 7.2.3.1" });
    if (R.elec) L.push({ comp: "elec", ou: "à chaque niveau, depuis les parties communes", l: R.elec.porte, h: null, niveaux: [], objet: "porte dédiée (passage libre), 70 cm libres devant, seuil de 5 à 10 cm", source: "NF C 14-100 § 7.3.2.2 et tableau 18" });
    if (R.cf) L.push({ comp: "cf", ou: "selon les équipements", l: null, h: null, niveaux: [], objet: "accès à définir avec le lot courants faibles", source: "aucun texte lu" });
    return L;
  }

  /* ------------------------------------------------------------------ encombrement des fluides
     Conduits ronds (diamètre extérieur + 2 épaisseurs d'isolant), rangés en rangées parallèles à la
     face d'accès : écart entre conduits, jeu aux parois. Les colonnes qui portent des organes à leurs
     piquages (DON.ACCES : eau, bouclage, chauffage) sont au premier rang, côté trappe, groupées et
     centrées ; devant elles, une bande de profondeur E.piquage reste libre pour leurs piquages,
     vannes et raccords, face à la trappe. VMC, fumées, chutes et EP vont derrière ou à côté. On
     essaie 1 à 3 rangées (ou le nombre imposé), avec la largeur minimale lMin de la trappe, et on
     retient la plus petite surface qui respecte les limites saisies ; à surface égale, le moins de
     rangées. */
  function encombrement(conduits, E, opts) {
    if (!conduits.length) return null;
    const ecart = num(E.ecart, 20), jeu = num(E.jeu, 20), lMin = num(opts && opts.lMin, 0);
    const avecOrganes = conduits.some(c => DON.ACCES.reseaux[c.reseau] && DON.ACCES.reseaux[c.reseau].face);
    const bande = avecOrganes ? Math.max(jeu, num(E.piquage, 0)) : jeu;   // devant le premier rang
    const faceDe = r => !!(DON.ACCES.reseaux[r] && DON.ACCES.reseaux[r].face);
    const items = conduits.map((c, i) => {
      const w = c.rect ? c.l : c.d + 2 * num(c.isolant, 0);
      const h = c.rect ? c.p : w;
      return Object.assign({ i, w, h, face: faceDe(c.reseau) }, c);
    });
    const larg = r => r.reduce((s, x, j) => s + x.w + (j ? ecart : 0), 0);
    const parTaille = (a, b) => b.w - a.w;
    const disposer = nR => {
      const devant = items.filter(x => x.face).sort(parTaille);
      const fond = items.filter(x => !x.face).sort(parTaille);
      const rangs = Array.from({ length: nR }, () => []);
      const cotes = [[], []];                 // réseaux sans accès posés au premier rang, à gauche et à droite
      const largeur0 = () => larg([...cotes[0], ...devant, ...cotes[1]]);
      for (const it of fond) {
        let best = -1, w0 = devant.length || cotes[0].length || cotes[1].length ? largeur0() : 0;
        let bw = nR === 1 ? -1 : Infinity;
        if (nR === 1) best = 0;
        else {
          best = 0; bw = w0;
          for (let r = 1; r < nR; r++) if (larg(rangs[r]) < bw) { best = r; bw = larg(rangs[r]); }
        }
        if (best === 0) (cotes[0].length <= cotes[1].length ? cotes[0] : cotes[1]).push(it);
        else rangs[best].push(it);
      }
      rangs[0] = [...cotes[0].reverse(), ...devant, ...cotes[1]];
      const pleins = rangs.filter(r => r.length);
      const L = Math.max(...pleins.map(larg));
      const prof = pleins.map(r => Math.max(...r.map(x => x.h)));
      const P = prof.reduce((s, x) => s + x, 0) + ecart * (pleins.length - 1);
      const l = Math.max(Math.ceil((L + 2 * jeu) / 10) * 10, lMin), p = Math.ceil((P + bande + jeu) / 10) * 10;
      const Li = l - 2 * jeu;                 // largeur intérieure utile : les rangées y sont centrées
      // positions (mm), origine en bas à gauche du plan, rangée 0 côté accès (en bas)
      const pos = [];
      let y = bande, acces = null;
      pleins.forEach((r, j) => {
        let x = jeu + (Li - larg(r)) / 2;
        r.forEach((it, k) => {
          if (k) x += ecart;
          pos.push({ i: it.i, x: x + it.w / 2, y: y + prof[j] / 2, w: it.w, h: it.h, rect: !!it.rect, d: it.d, isolant: it.isolant || 0, reseau: it.reseau, nom: it.nom, face: it.face, rang: j });
          if (it.face) acces = acces ? { g: Math.min(acces.g, x), d: Math.max(acces.d, x + it.w) } : { g: x, d: x + it.w };
          x += it.w;
        });
        y += prof[j] + ecart;
      });
      return { rangees: pleins.length, l, p, surface: l * p, positions: pos, bande: bande > jeu ? bande : 0, acces: acces ? { l: acces.d - acces.g, x: (acces.g + acces.d) / 2 } : null };
    };
    const imposees = Math.round(num(E.rangees, 0));
    const essais = imposees > 0 ? [Math.min(imposees, items.length)] : [1, 2, 3].filter(x => x <= items.length);
    const sol = essais.map(disposer);
    const pMax = num(E.profondeurMax, 0), lMax = num(E.largeurMax, 0);
    const dansLimites = sol.filter(s => (!pMax || s.p <= pMax) && (!lMax || s.l <= lMax));
    const retenues = dansLimites.length ? dansLimites : sol;
    retenues.sort((a, b) => (a.surface - b.surface) || (a.rangees - b.rangees));
    const r = retenues[0];
    r.horsLimites = !dansLimites.length && (pMax > 0 || lMax > 0);
    r.ecart = ecart; r.jeu = jeu;
    return r;
  }

  /* ------------------------------------------------------------------ calcul du projet */
  function calculer(projet) {
    const p = completer(clone(projet));
    const alertes = [], hyp = new Set();
    const cages = p.cages.map(c => calculerCage(c, p, alertes, hyp)).filter(Boolean);
    const H = p.hypotheses;
    // hypothèses et contrôles généraux
    if (H.vmc.systeme === "avis") {
      const { at, sys } = systemeAvis(H);
      if (at) hyp.add(`VMC hygroréglable : ATec ${at.reference} (${at.procede}, ${at.titulaire}, valide du ${at.validite && at.validite.du || "?"} au ${at.validite && at.validite.au || "?"}), système ${sys ? sys.nom : "?"} ; débits de dimensionnement par bouche de son annexe, méthode du CPT VMC Hygro / habitat collectif (cahier du CSTB 3827_V1), § 3.3.2 à 3.3.4.`);
      if (sys && sys.type === "hygroGaz") hyp.add("Système Hygro Gaz : pas de foisonnement sur les colonnes qui desservent un appareil à gaz (CPT 3827_V1, § 3.3.3.1.1).");
    } else {
      hyp.add("VMC autoréglable : débits de l'arrêté du 24 mars 1982 (art. 3) ; " + (H.vmc.cuisineBiDebit ? "bouches de cuisine bi-débit temporisées, débit minimal de l'art. 4 (NF DTU 68.3 P1-1-2 § 5.1.4)" : "bouches à un seul débit") + ".");
      if (H.vmc.cuisineBiDebit && !H.vmc.temporisation2030) hyp.add("Temporisation hors de 20 à 30 min : k = 1, pas de foisonnement (NF DTU 68.3 P1-1-1 § 5.1.8).");
    }
    hyp.add(`Fuites du réseau VMC : ${fmt((DON.VMC.fuites[H.vmc.fuites] || 0.12) * 100)} % du débit foisonné de chaque bouche (NF DTU 68.3 P1-1-2 § 5.1.5.1 ; CPT 3827_V1 § 3.3.4.1).`);
    hyp.add("Colonnes VMC : foisonnement colonne par colonne, une gaine étant une colonne ; une gaine dévoyée garde son propre coefficient k (CPT 3827_V1 § 3.3.3.1.3).");
    hyp.add(`Encombrement : dimensions intérieures finies, isolants compris. Écart de ${fmt(num(H.encombrement.ecart, 20))} mm entre conduits, jeu de ${fmt(num(H.encombrement.jeu, 20))} mm aux parois, isolant VMC ${fmt(num(H.encombrement.isolantVmc, 0))} mm, ECS ${fmt(num(H.encombrement.isolantEcs, 0))} mm, bouclage ${fmt(num(H.encombrement.isolantBouclage, 0))} mm, chauffage ${fmt(num(H.encombrement.isolantChauffage, 0))} mm, EF ${fmt(num(H.encombrement.isolantEf, 0))} mm, cloisons entre compartiments ${fmt(num(H.encombrement.cloison, 50))} mm : valeurs de l'outil sans texte, à confirmer. Aucun texte n'impose d'isoler le collecteur VMC dans une gaine en volume chauffé (NF DTU 68.3 P1-1-2 § 7.6.2.1 : obligatoire hors volume chauffé, en maison individuelle). Cloison de 5 cm au moins autour du gaz (NF DTU 61.1 P5 § 7.1.3). Face d'accès des fluides de 400 mm au moins quand la gaine porte des colonnes d'eau (trappe de 0,40 m x 0,60 m, NF DTU 60.1 P1-1-1 § 5.6), comptée dans le choix du rangement.`);
    hyp.add(`Accès : aucun texte lu ne définit une gaine accessible ni de distance d'intervention ; le critère retenu est celui des textes, fonctionnel : pouvoir manoeuvrer et remplacer les organes sans déposer les canalisations, y compris après calorifugeage. Les colonnes qui portent des organes à leurs piquages (eau froide, ECS, bouclage, chauffage) sont au premier rang, côté trappe, et une bande de ${fmt(num(H.encombrement.piquage, 150))} mm reste libre devant elles pour les piquages, vannes et raccords démontables de chaque niveau (NF DTU 60.1 P1-1-1 § 4.1, 5.6, 6.4.1 et 6.4.3 ; NF EN 806-2 § 7.1 et 7.2 ; NF EN 14336 § 4.5.3 et 4.5.5) ; la trappe, de 0,40 m x 0,60 m au moins, est élargie s'il le faut pour couvrir ces colonnes. Profondeur de la bande : valeur de l'outil, à confirmer. Les conduits VMC et de fumées peuvent être derrière ou à côté : leurs accès se font à des niveaux donnés, à garder dégagés (pied du collecteur ; panneaux d'accès à libre accès, 7,5 m au plus d'un panneau, NF EN 12097 § 4.2.2 et 4.4 par le NF DTU 68.3 P1-1-1 § 6.4.2 ; ramonage, NF DTU 24.1 P1-1-1 § 5.4.4.1.2). Les chutes et la descente EP sont admises en gaine sans accès (NF DTU 60.33 P1-1 § 4.3.2.2 en PVC collé ; NF DTU 60.2 P1-1 § 5.3.2.2 en fonte).`);
    hyp.add("Équipement des pièces humides et des typologies, puissance de chauffage des logements : hypothèses du projet, modifiables.");
    const contr = [];
    const toutes = cages.flatMap(c => c.gaines);
    if (toutes.some(g => g.reseaux.vmc)) contr.push(DON.REGLES.trappePied, DON.REGLES.fixationEtage);
    if (toutes.some(g => g.reseaux.eu || g.reseaux.ev)) contr.push(DON.REGLES.chuteConstante);
    if (toutes.some(g => g.reseaux.ef || g.reseaux.ecs)) contr.push(DON.REGLES.trappeEau);
    if (toutes.some(g => g.reseaux.eu || g.reseaux.ev)) contr.push(DON.REGLES.trappeChute);
    if (toutes.some(g => g.reseaux.gaz)) contr.push(DON.REGLES.gaz);
    if (toutes.some(g => g.reseaux.elec)) contr.push(DON.REGLES.elec);
    if (["2", "3A", "3B", "4"].includes(String(H.batiment.famille))) contr.push(DON.REGLES.coffrage, DON.REGLES.gaineCF, DON.REGLES.trappeCF);
    return { projet: p, cages, alertes, hypotheses: [...hyp], controles: contr, conforme: !alertes.some(a => a.niveau === "erreur") };
  }

  /* ------------------------------------------------------------------ exemple
     L'affaire de contrôle de l'ancien Excel (cage A, deux étages de logements, 11 gaines), en
     hygroréglable B si l'avis BAHIA solution collective est relevé, sinon en autoréglable. */
  function exemple() {
    const p = nouveauProjet();
    p.affaire = { projet: "Exemple : cage A de l'affaire de contrôle", lieu: "", phase: "PRO" };
    p.typologies = {
      T1: { nom: "T1 (studio)", principales: 1, pieces: ["cuisine", "sdbwc"], chauffage: 2000, gazCuisson: false, gazChaudiere: 0 },
      T2: { nom: "T2", principales: 2, pieces: ["cuisine", "sdbwc"], chauffage: 3000, gazCuisson: false, gazChaudiere: 0 },
      T3: { nom: "T3", principales: 3, pieces: ["cuisine", "sdb", "wc"], chauffage: 4000, gazCuisson: false, gazChaudiere: 0 },
      T3b: { nom: "T3 SdB/WC", principales: 3, pieces: ["cuisine", "sdbwc"], chauffage: 4000, gazCuisson: false, gazChaudiere: 0 },
      T4: { nom: "T4", principales: 4, pieces: ["cuisine", "sdb", "sde2", "wc"], chauffage: 5000, gazCuisson: false, gazChaudiere: 0 }
    };
    const A = avisTechniques();
    const bahia = (A.liste || []).find(x => /BAHIA-collective/.test(x.fichier));
    if (bahia) {
      const iB = bahia.systemes.findIndex(s => s.type === "hygroB");
      if (iB >= 0) { p.hypotheses.vmc.systeme = "avis"; p.hypotheses.vmc.avis = bahia.fichier; p.hypotheses.vmc.systemeAvis = iB; }
    }
    const cage = p.cages[0];
    cage.nom = "Cage A";
    cage.etages = ["R+0", "R+1", "R+2"];
    cage.gaines = Array.from({ length: 11 }, (_, i) => Object.assign(nouvelleGaine(String(i + 1)), { id: "g" + (i + 1) }));
    const L = [["T1", ["cuisine", "sdbwc"]], ["T2", ["cuisine"]], ["T2", ["sdbwc"]], ["T3", ["wc"]], ["T3", ["cuisine"]], ["T3", ["sdb"]],
      ["T2", ["sdbwc"]], ["T2", ["cuisine"]], ["T4", ["sdb", "wc"]], ["T4", ["cuisine", "sde2"]], ["T3b", ["cuisine", "sdbwc"]]];
    cage.cellules = {};
    L.forEach(([t, pcs], i) => { cage.cellules["g" + (i + 1)] = { 1: [{ typo: t, pieces: pcs.slice(), alim: false }], 2: [{ typo: t, pieces: pcs.slice(), alim: false }] }; });
    // colonnes EF, ECS et chauffage : une gaine par logement, celle de sa salle de bains
    for (const id of ["g1", "g3", "g6", "g7", "g9", "g11"]) cage.gaines.find(g => g.id === id).colonnes = true;
    return p;
  }

  const API = { RESEAUX, ORDRE, nouveauProjet, nouvelleCage, nouvelleGaine, completer, calculer, encombrement, encombrementGaine, trappesGaine, lireElec, kFoisonnement, diametreVmc,
    boucheVmc, choisirLigne, systemeAvis, avisTechniques, exemple, fmt };
  if (typeof module !== "undefined" && module.exports) module.exports = API;
  else racine.GAINE = API;
})(typeof window !== "undefined" ? window : this);
