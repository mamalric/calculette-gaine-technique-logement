/* Calculette Gaine technique logement : moteur de calcul des gaines techniques d'une cage de
   logements collectifs. Aucun DOM : sert à la page (global GAINE) et à Node (module.exports).

   Le projet décrit, pour chaque cage, ses étages (du bas vers le haut), ses gaines et, dans une
   grille étages × gaines comme l'ancien Excel, les raccordements de chaque case : un logement
   (typologie) et les pièces humides raccordées à cette gaine.

   Version 3 : la gaine technique de logement porte la VMC et les chutes EU et EV, et en option la
   descente EP et le conduit de fumée (chaudières individuelles). Les colonnes d'eau et de
   chauffage, le gaz et l'électricité vont en gaine palière, hors de l'outil ; les trappes aussi.
   - VMC : arrêté du 24 mars 1982 (autoréglable) ou avis technique choisi (hygroréglable), débits
     de dimensionnement par bouche, foisonnement colonne par colonne et fuites (NF DTU 68.3 P1-1-1
     § 5.1.8, P1-1-2 § 5.1.4 à 5.1.7, CPT VMC Hygro / habitat collectif § 3.3), diamètre par le
     tableau 1 du NF DTU 68.3 P1-1-2 ;
   - chutes EU et EV : NF DTU 60.11 P2 (moteur de la Calculette Eau usée) ;
   - descente EP : NF DTU 60.11 P3 (moteur de la Calculette Eaux pluviales), surface saisie ;
   - conduit de fumée : diamètre saisi.
   Les charges se cumulent vers l'extrémité de chaque réseau : vers le haut pour la VMC (groupe
   d'extraction en toiture), vers le bas pour les chutes et la descente.
   Une gaine dévoyée porte ses réseaux dans une autre gaine à un étage donné, en chaîne.
   Les conduits sont rangés en biseau : chacun décalé de ses voisins en largeur et en profondeur,
   pour que ses piquages partent de part et d'autre sans buter sur la colonne d'un autre réseau. */
(function (racine) {
  "use strict";
  const charger = (g, f) => (racine && racine[g]) || (typeof require === "function" ? require(f) : null);
  const DON = charger("DONNEES_GT", "./donnees.js");
  const P2 = charger("DTU6011P2", "./moteurs/dtu6011p2.js");
  const P3 = charger("DTU6011P3", "./moteurs/dtu6011p3.js");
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
    vmc:    { nom: "VMC",              court: "VMC", couleur: "#2f7fb8", sens: "haut" },
    eu:     { nom: "Chute EU",         court: "EU",  couleur: "#8a6d3b", sens: "bas" },
    ev:     { nom: "Chute EV",         court: "EV",  couleur: "#5b4a2e", sens: "bas" },
    ep:     { nom: "Descente EP",      court: "EP",  couleur: "#3a9fb0", sens: "bas" },
    fumees: { nom: "Conduit de fumée", court: "FUM", couleur: "#666666", sens: "haut" }
  };
  const ORDRE = Object.keys(RESEAUX);

  /* ------------------------------------------------------------------ projet par défaut */
  function hypothesesParDefaut() {
    const E = DON.ENCOMBREMENT.defauts;
    return {
      vmc: { systeme: "autoreglable", avis: "", systemeAvis: 0, fuites: "neuf", cuisineBiDebit: true, temporisation2030: true, cellier: 15, lignes: {} },
      eu: { materiau: "pvc", embranchement: "sup45", utilisation: "collectif" },
      ep: { dansGaine: false, zone: "metropole" },
      fumees: { dansGaine: false },
      batiment: { famille: "3A", hauteurEtage: 2.8 },
      encombrement: { ecart: E.ecart, jeu: E.jeu, biseau: E.biseau, isolantVmc: E.isolantVmc, isolantChutes: E.isolantChutes, profondeurMax: 0, largeurMax: 0 }
    };
  }
  function typologiesParDefaut() {
    const T = {};
    for (const [id, t] of Object.entries(DON.TYPES)) T[id] = { nom: t.nom, principales: t.principales, pieces: t.pieces.slice() };
    return T;
  }
  /* Gaine type du mode réunion : mêmes raccordements à chacun de ses étages. */
  function reunionParDefaut() {
    return { etages: 5, raccordements: [{ typo: "T3", pieces: ["cuisine", "sdb", "wc"] }], ep: 0, fumees: 0, proposee: null };
  }
  function nouveauProjet() {
    return {
      format: "gaine-technique 1",
      affaire: {},
      hypotheses: hypothesesParDefaut(),
      typologies: typologiesParDefaut(),
      pieces: clone(DON.PIECES),
      cages: [nouvelleCage("A")],
      reunion: reunionParDefaut()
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
    return { id: "g" + Math.random().toString(36).slice(2, 7), nom, ep: 0, fumees: 0, devoiement: null, dimensions: null };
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
    p.reunion = Object.assign(reunionParDefaut(), p.reunion || {});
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
      const c = { bouches: [], eu: {}, ev: {} };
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
       Gaine dévoyée au-dessus de l'étage du dévoiement : ses chutes et sa descente EP rejoignent
       la gaine d'arrivée, sa VMC continue seule jusqu'en toiture. Gaine dévoyée au-dessous : sa
       VMC rejoint la gaine d'arrivée vers le haut, ses chutes restent dans la gaine. Raccordements de part et d'autre :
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
    const vide = r => r === "vmc" ? { qmax: 0, qmin: 0, nb: 0 } : {};
    const ajouter = (r, a, b) => {
      if (r === "vmc") return { qmax: a.qmax + b.qmax, qmin: a.qmin + b.qmin, nb: a.nb + b.nb };
      const o = Object.assign({}, a);
      for (const [k, v] of Object.entries(b)) o[k] = (o[k] || 0) + v;
      return o;
    };
    const proprePour = (gid, r, e) => {
      const c = propres[gid][e];
      if (r === "vmc") { const x = colonnes[gid].parEtage[e]; return { qmax: x.qmax, qmin: x.qmin, nb: c.bouches.length }; }
      if (r === "eu" || r === "ev") return c[r];
      return null;
    };
    const RES_CUMUL = ["vmc", "eu", "ev"];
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
      if (R.vmc && R.vmc.d) ajouter("vmc", `Ø ${R.vmc.d}`, compter(R.vmc.sections, "haut"), R.vmc.d);
      for (const r of ["eu", "ev"]) if (R[r] && R[r].dn) ajouter(r, `DN ${R[r].dn}`, compter(R[r].sections, "bas"), R[r].dn);
      if (R.ep && R.ep.dn) ajouter("ep", `DN ${R.ep.dn}`, Array.from({ length: n }, (_, e) => e).filter(e => garde(e, "bas")).length, R.ep.dn);
      if (R.fumees) ajouter("fumees", `Ø ${fmt(R.fumees.de)}`, Array.from({ length: n }, (_, e) => e).filter(e => garde(e, "haut")).length, R.fumees.de);
    }
    const rang = r => ORDRE.indexOf(r);
    return [...L.values()].sort((a, b) => (rang(a.reseau) - rang(b.reseau)) || (a.ordre - b.ordre) || String(a.nom).localeCompare(String(b.nom), "fr", { numeric: true }))
      .map(x => ({ reseau: x.reseau, nom: x.nom, etages: x.etages, longueur: x.longueur }));
  }

  const videCompte = o => !o || !Object.values(o).some(v => v > 0);
  function sommeCompte(o) { return Object.values(o || {}).reduce((s, v) => s + v, 0); }

  function calculerGaine(cage, g, p, S, T, col, inj, sortie, parId, alertes, hypotheses) {
    const H = p.hypotheses, n = cage.etages.length, et = cage.etages;
    const R = {}, conduits = [], loc = `${cage.nom}, gaine ${g.nom}`;
    const devoyee = sortie ? parId[g.devoiement.vers] : null;
    const transmis = x => x.bas && x.haut ? "tous ses réseaux" : x.bas ? "ses chutes et sa descente EP" : "sa VMC";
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
      conduits.push({ reseau: r, nom: `${RESEAUX[r].court} DN ${tube.dn}`, d: de, isolant: num(H.encombrement.isolantChutes, 0) });
    }

    // ---- EP : descente (NF DTU 60.11 P3, tableau 3), surface raccordée saisie
    const sEp = H.ep.dansGaine ? num(T.ep, 0) : 0;
    if (sEp > 0) {
      const i = P3.INTENSITE[H.ep.zone] || P3.INTENSITE.metropole;
      const q = i * sEp;
      const di = P3.DI_TABLEAU3.find(d => P3.qDescente(d) + 1e-9 >= q);
      const tube = di ? P2.MATERIAUX.pvc.tubes.find(t => t.di + 1e-9 >= di && t.dn >= 75) : null;
      R.ep = { surface: sEp, intensite: i, q, di, dn: tube ? tube.dn : null, regle: di ? `NF DTU 60.11 P3, tableau 3 : diamètre intérieur ${di} mm pour ${fmt(P3.qDescente(di), 1)} l/s ; PVC DN ${tube ? tube.dn : "-"} (NF DTU 60.11 P2, tableau 2), DN 75 au moins (NF EN 12056-3 § 6.1.3, repris par la Calculette Eaux pluviales)` : "débit au-delà du tableau 3" };
      if (!di) alertes.push({ niveau: "erreur", texte: `${loc} : descente EP au-delà du tableau 3 du NF DTU 60.11 P3` });
      if (tube) conduits.push({ reseau: "ep", nom: `EP DN ${tube.dn}`, d: tube.dn, isolant: num(H.encombrement.isolantChutes, 0) });
    }

    // ---- conduit de fumée (chaudières individuelles) : diamètre extérieur saisi
    if (H.fumees.dansGaine && num(g.fumees, 0) > 0) {
      R.fumees = { de: num(g.fumees, 0), regle: "diamètre extérieur saisi (conduit d'évacuation des produits de combustion)" };
      conduits.push({ reseau: "fumees", nom: `Fumées Ø ${fmt(num(g.fumees, 0))}`, d: num(g.fumees, 0), isolant: 0 });
    }

    const enc = encombrement(conduits, H.encombrement);
    // dimensions imposées de la gaine
    let controleDim = null;
    if (g.dimensions && num(g.dimensions.l, 0) > 0 && num(g.dimensions.p, 0) > 0 && enc) {
      const l = num(g.dimensions.l, 0), pr = num(g.dimensions.p, 0);
      const ok = (enc.l <= l + 1e-9 && enc.p <= pr + 1e-9) || (enc.l <= pr + 1e-9 && enc.p <= l + 1e-9);
      controleDim = { l, p: pr, ok };
      if (!ok) alertes.push({ niveau: "erreur", texte: `${loc} : la gaine prévue de ${fmt(l)} × ${fmt(pr)} mm est plus petite que l'encombrement calculé de ${fmt(enc.l)} × ${fmt(enc.p)} mm` });
    }
    const presents = ORDRE.filter(r => R[r]);
    return { id: g.id, nom: g.nom, reseaux: R, presents, conduits, encombrement: enc, controleDim,
      devoyee: devoyee ? { vers: devoyee.nom, etage: et[sortie.etage], indice: sortie.etage, bas: sortie.bas, haut: sortie.haut, position: sortie.bas && sortie.haut ? "à l'étage du dévoiement" : sortie.bas ? "au-dessus" : "au-dessous", transmet: transmis(sortie) } : null, recoit: injTxt };
  }

  /* ------------------------------------------------------------------ encombrement en biseau
     Conduits ronds (diamètre extérieur + 2 épaisseurs d'isolant). Rangement en biseau : chaque
     conduit a sa place en largeur et sa place en profondeur, l'axe de chacun passant à
     max(rayons) + biseau du centre de chacun des autres dans les deux sens. Ainsi ses piquages
     partent à droite et à gauche (et devant) sans buter sur la colonne d'un autre réseau, à
     "biseau" mm au moins du bord du voisin. Les enveloppes restent à "ecart" l'une de l'autre et
     à "jeu" des parois. On essaie tous les ordres en largeur et en profondeur (jusqu'à cinq
     conduits) et l'on retient la plus petite surface dans les limites saisies ; à surface égale,
     la gaine la moins allongée. Dimensions intérieures finies, arrondies aux 10 mm. */
  function permutations(n) {
    if (n <= 1) return [[0].slice(0, n)];
    const out = [];
    for (const q of permutations(n - 1)) for (let k = 0; k <= q.length; k++) out.push([...q.slice(0, k), n - 1, ...q.slice(k)]);
    return out;
  }
  function encombrement(conduits, E) {
    if (!conduits.length) return null;
    const ecart = num(E.ecart, 20), jeu = num(E.jeu, 20), biseau = Math.max(0, num(E.biseau, 50));
    // du plus gros au plus petit : à surface égale, le premier essai met le plus gros devant à gauche
    const items = conduits.map((c, i) => { const w = c.d + 2 * num(c.isolant, 0); return Object.assign({ i, w, h: w, R: w / 2 }, c); }).sort((a, b) => b.w - a.w);
    const n = items.length;
    const axe = ordre => {
      const v = new Array(n);
      ordre.forEach((k, j) => {
        let x = jeu + items[k].R;
        for (let m = 0; m < j; m++) { const q = ordre[m]; x = Math.max(x, v[q] + Math.max(items[q].R, items[k].R) + biseau); }
        v[k] = x;
      });
      return v;
    };
    const placer = (px, py) => {
      const x = axe(px), y = axe(py);
      // écart entre enveloppes, rarement limitant : on décale en largeur ceux qui suivent
      for (let it = 0; it < n * n; it++) {
        let bouge = false;
        for (let a = 0; a < n; a++) for (let c = a + 1; c < n; c++) {
          const i = px[a], k = px[c], dmin = items[i].R + items[k].R + ecart, dy = y[k] - y[i], dx = x[k] - x[i];
          if (Math.hypot(dx, dy) < dmin - 1e-6) { const pas = Math.sqrt(dmin * dmin - dy * dy) - dx; for (let z = c; z < n; z++) x[px[z]] += pas; bouge = true; }
        }
        if (!bouge) break;
      }
      const L = Math.max(...items.map((it, k) => x[k] + it.R)) + jeu, P = Math.max(...items.map((it, k) => y[k] + it.R)) + jeu;
      const l = Math.ceil(L / 10 - 1e-9) * 10, p = Math.ceil(P / 10 - 1e-9) * 10;
      const ox = (l - L) / 2, oy = (p - P) / 2;   // composition centrée dans la gaine arrondie
      const positions = items.map((it, k) => ({ i: it.i, x: x[k] + ox, y: y[k] + oy, w: it.w, h: it.h, d: it.d, isolant: it.isolant || 0, reseau: it.reseau, nom: it.nom })).sort((a, b) => a.i - b.i);
      return { l, p, surface: l * p, positions };
    };
    const ordres = n <= 5 ? permutations(n) : [items.map((_, k) => k)];
    const sol = [];
    for (const px of ordres) for (const py of ordres) sol.push(placer(px, py));
    const pMax = num(E.profondeurMax, 0), lMax = num(E.largeurMax, 0);
    const dansLimites = sol.filter(s => (!pMax || s.p <= pMax) && (!lMax || s.l <= lMax));
    const retenues = dansLimites.length ? dansLimites : sol;
    let r = retenues[0];
    for (const s of retenues) if (s.surface < r.surface - 1e-6 || (Math.abs(s.surface - r.surface) <= 1e-6 && Math.abs(s.l - s.p) < Math.abs(r.l - r.p))) r = s;
    return Object.assign(r, { horsLimites: !dansLimites.length && (pMax > 0 || lMax > 0), ecart, jeu, biseau });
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
    const E = H.encombrement;
    hyp.add(`Encombrement : dimensions intérieures finies, isolants compris : VMC ${fmt(num(E.isolantVmc, 0))} mm (aucun texte ne l'impose dans une gaine en volume chauffé, le NF DTU 68.3 P1-1-2 § 7.6.2.1 ne l'impose que hors volume chauffé, en maison individuelle), chutes et descente EP ${fmt(num(E.isolantChutes, 0))} mm (selon l'isolant prescrit). Écart de ${fmt(num(E.ecart, 20))} mm entre conduits et jeu de ${fmt(num(E.jeu, 20))} mm aux parois : valeurs de l'outil sans texte, à confirmer.`);
    hyp.add(`Rangement en biseau : chaque conduit est décalé de ses voisins en largeur et en profondeur, son axe passant à ${fmt(num(E.biseau, 50))} mm au moins du bord de chaque voisin, pour que ses piquages partent de part et d'autre (et devant) sans buter sur la colonne d'un autre réseau. Aucun texte lu ne chiffre cette place : valeur de l'outil, à confirmer.`);
    hyp.add(H.ep.dansGaine ? "Descentes EP dans les gaines : surface de toiture saisie par gaine, NF DTU 60.11 P3." : "Descentes EP hors des gaines de logement (façade ou autre gaine) : non comptées.");
    hyp.add(H.fumees.dansGaine ? "Conduits de fumée des chaudières individuelles dans les gaines : diamètre extérieur saisi par gaine." : "Pas de conduit de fumée dans les gaines (production collective ou sans combustion).");
    hyp.add("Colonnes d'eau froide, d'eau chaude et de chauffage, gaz et électricité : en gaine palière, hors de cet outil. Trappes et accès : hors de cet outil.");
    hyp.add("Équipement des pièces humides et typologies : hypothèses du projet, modifiables.");
    const contr = [];
    const toutes = cages.flatMap(c => c.gaines);
    if (toutes.some(g => g.reseaux.vmc)) contr.push(DON.REGLES.fixationEtage);
    if (toutes.some(g => g.reseaux.eu || g.reseaux.ev)) contr.push(DON.REGLES.chuteConstante, DON.REGLES.chutesGaine);
    if (["2", "3A", "3B", "4"].includes(String(H.batiment.famille))) contr.push(DON.REGLES.coffrage, DON.REGLES.gaineCF);
    return { projet: p, cages, alertes, hypotheses: [...hyp], controles: contr, conforme: !alertes.some(a => a.niveau === "erreur") };
  }

  /* ------------------------------------------------------------------ exemple
     L'affaire de contrôle de l'ancien Excel (cage A, deux étages de logements, 11 gaines), en
     hygroréglable B si l'avis BAHIA solution collective est relevé, sinon en autoréglable. */
  function exemple() {
    const p = nouveauProjet();
    p.affaire = { projet: "Exemple : cage A de l'affaire de contrôle", lieu: "", phase: "PRO" };
    p.typologies = {
      T1: { nom: "T1 (studio)", principales: 1, pieces: ["cuisine", "sdbwc"] },
      T2: { nom: "T2", principales: 2, pieces: ["cuisine", "sdbwc"] },
      T3: { nom: "T3", principales: 3, pieces: ["cuisine", "sdb", "wc"] },
      T3b: { nom: "T3 SdB/WC", principales: 3, pieces: ["cuisine", "sdbwc"] },
      T4: { nom: "T4", principales: 4, pieces: ["cuisine", "sdb", "sde2", "wc"] }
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
    L.forEach(([t, pcs], i) => { cage.cellules["g" + (i + 1)] = { 1: [{ typo: t, pieces: pcs.slice() }], 2: [{ typo: t, pieces: pcs.slice() }] }; });
    return p;
  }

  /* ------------------------------------------------------------------ mode réunion : gaine type
     Une gaine qui reçoit les mêmes raccordements à chacun de ses étages, avec les hypothèses du
     projet : ses réseaux, ses dimensions et, si l'architecte en propose une, le contrôle de la gaine
     proposée (dans un sens ou dans l'autre). reunion : { etages, raccordements: [{ typo, pieces }],
     ep (m², si les descentes EP passent dans les gaines), fumees (Ø mm, si conduits de fumée),
     proposee: { l, p } }. */
  function gaineType(projet, reunion) {
    const p = completer(clone(projet || {}));
    const R = Object.assign(reunionParDefaut(), reunion || p.reunion || {});
    const n = Math.max(1, Math.min(60, Math.round(num(R.etages, 1))));
    const L = (R.raccordements || []).filter(r => r && p.typologies[r.typo]).map(r => ({ typo: r.typo, pieces: (r.pieces || []).filter(pid => p.pieces[pid]) }));
    const g = Object.assign(nouvelleGaine("type"), { id: "type", ep: num(R.ep, 0), fumees: num(R.fumees, 0) });
    if (R.proposee && num(R.proposee.l, 0) > 0 && num(R.proposee.p, 0) > 0) g.dimensions = { l: num(R.proposee.l, 0), p: num(R.proposee.p, 0) };
    p.cages = [{ id: "reunion", nom: "Gaine type", etages: Array.from({ length: n }, (_, e) => "R+" + e), gaines: [g],
      cellules: { type: Object.fromEntries(Array.from({ length: n }, (_, e) => [e, clone(L)])) } }];
    const r = calculer(p);
    const gr = r.cages[0] ? r.cages[0].gaines[0] : null;
    return { etages: n, raccordements: L, gaine: gr, cage: r.cages[0] || null, alertes: r.alertes, hypotheses: r.hypotheses, controles: r.controles, conforme: r.conforme };
  }

  const API = { RESEAUX, ORDRE, nouveauProjet, nouvelleCage, nouvelleGaine, completer, calculer, encombrement, kFoisonnement, diametreVmc,
    boucheVmc, choisirLigne, systemeAvis, avisTechniques, exemple, gaineType, reunionParDefaut, fmt };
  if (typeof module !== "undefined" && module.exports) module.exports = API;
  else racine.GAINE = API;
})(typeof window !== "undefined" ? window : this);
