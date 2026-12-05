/* Calculette Gaine technique logement : tests du moteur (node tests/test_moteur.js).
   Contrôle les valeurs réglementaires reprises dans les données, puis calcule des projets qui
   passent par tous les réseaux, les dévoiements, l'encombrement et chaque avis technique relevé. */
"use strict";
const path = require("path");
const fs = require("fs");
const racine = path.join(__dirname, "..");
const DON = require(path.join(racine, "src/donnees.js"));
const G = require(path.join(racine, "src/gaine.js"));
const AT = require(path.join(racine, "src/avis_techniques.js"));

let ok = 0, ko = 0;
function verifier(cond, texte) { if (cond) ok++; else { ko++; console.log("ÉCHEC : " + texte); } }
const proche = (a, b, tol = 0.051) => Math.abs(a - b) <= tol;

/* ---------- données réglementaires */
verifier(JSON.stringify(DON.ARRETE_1982.art3.cuisine) === "[75,90,105,120,135]", "arrêté 1982 art. 3, cuisine");
verifier(JSON.stringify(DON.ARRETE_1982.art4.cuisineMin) === "[20,30,45,45,45,45,45]", "arrêté 1982 art. 4");
verifier(DON.VMC.fuites.neuf === 0.12 && DON.VMC.fuites.joints === 0.05, "taux de fuite 12 % et 5 %");
verifier(G.kFoisonnement(3) === 1 && G.kFoisonnement(4) === 0.8 && G.kFoisonnement(5) === 0.6 && G.kFoisonnement(6) === 0.5 && G.kFoisonnement(40) === 0.5, "coefficient k du P1-1-1 § 5.1.8");
verifier(G.diametreVmc(450).d === 200 && G.diametreVmc(451).d === 250 && G.diametreVmc(45).d === 80 && G.diametreVmc(46).d === 125, "tableau 1 du P1-1-2, partie verticale");
verifier(DON.TRAPPE.l === 400 && DON.TRAPPE.h === 600, "trappe d'eau de 0,40 m x 0,60 m (NF DTU 60.1 P1-1-1 § 5.6)");
verifier(DON.ELEC.profondeur === 300 && DON.ELEC.capacites["200"].l === 600 && DON.ELEC.capacites["200"].porte === 630 && DON.ELEC.capacites["400ps"].l === 1430, "gaine électrique du NF C 14-100, tableau 18");
verifier(DON.ENCOMBREMENT.cloisonGazMin === 50, "parois de la gaine gaz de 5 cm (NF DTU 61.1 P5 § 7.1.3)");

/* ---------- avis techniques : chaque système de chaque avis donne une ligne et des bouches */
verifier(AT.liste.length >= 12, `au moins 12 avis techniques assemblés (${AT.liste.length})`);
for (const at of AT.liste) {
  verifier(at.reference && at.systemes && at.systemes.length, `${at.fichier} : référence et systèmes`);
  at.systemes.forEach((s, iS) => {
    const p = G.exemple();
    p.hypotheses.vmc.systeme = "avis"; p.hypotheses.vmc.avis = at.fichier; p.hypotheses.vmc.systemeAvis = iS;
    const r = G.calculer(p);
    const erreurs = r.alertes.filter(a => a.niveau === "erreur");
    // une erreur de ligne absente est acceptable si l'avis ne couvre pas la typologie : on le signale seulement
    if (erreurs.length) console.log(`  note : ${at.procede}, ${s.nom} : ${erreurs.length} erreur(s), ex. ${erreurs[0].texte}`);
    const q = r.cages[0].vmc.qmax;
    verifier(q > 0 && isFinite(q), `${at.procede}, ${s.nom} : débit de la cage calculé (${q})`);
  });
}

/* ---------- autoréglable, exemple : valeurs de contrôle */
{
  const p = G.exemple();
  p.hypotheses.vmc.systeme = "auto";
  const r = G.calculer(p);
  verifier(r.conforme, "exemple autoréglable conforme");
  const g1 = r.cages[0].gaines.find(g => g.nom === "1");
  verifier(g1.reseaux.vmc && g1.reseaux.vmc.d > 0, "gaine 1 : diamètre VMC");
  verifier(g1.reseaux.ev && g1.reseaux.ev.dn >= 100, "gaine 1 : EV DN 100 au moins");
}

/* ---------- tous les réseaux, dévoiement, gaine trop petite */
{
  const p = G.nouveauProjet();
  p.hypotheses.vmc.systeme = "auto";
  p.typologies = {
    T2: { nom: "T2", principales: 2, pieces: ["cuisine", "sdbwc"], chauffage: 3000, gazCuisson: false, gazChaudiere: 0 },
    T4: { nom: "T4", principales: 4, pieces: ["cuisine", "sdb", "wc", "sde2"], chauffage: 6000, gazCuisson: false, gazChaudiere: 0 }
  };
  const cage = p.cages[0];
  cage.etages = ["R+0", "R+1", "R+2", "R+3", "R+4", "R+5"];
  const a = G.nouvelleGaine("A"), b = G.nouvelleGaine("B"), c = G.nouvelleGaine("C");
  a.id = "ga"; b.id = "gb"; c.id = "gc";
  a.ep = 120; a.gaz = 42; a.fumees = 0; a.elec = { l: 200, p: 80 }; a.cf = { l: 150, p: 60 };
  b.devoiement = { vers: "ga", etage: 1 };
  c.dimensions = { l: 100, p: 100 };
  cage.gaines = [a, b, c];
  cage.cellules = { ga: {}, gb: {}, gc: {} };
  for (let e = 1; e < 6; e++) {
    cage.cellules.ga[e] = [{ typo: "T4", pieces: ["cuisine", "sdb", "wc"], alim: true }, { typo: "T2", pieces: ["sdbwc"], alim: true }];
    cage.cellules.gb[e] = [{ typo: "T2", pieces: ["cuisine"], alim: false }];
    cage.cellules.gc[e] = [{ typo: "T4", pieces: ["sde2"], alim: false }];
  }
  const r = G.calculer(p);
  const ga = r.cages[0].gaines.find(g => g.id === "ga"), gb = r.cages[0].gaines.find(g => g.id === "gb"), gc = r.cages[0].gaines.find(g => g.id === "gc");
  for (const res of ["vmc", "eu", "ev", "ep", "ef", "ecs", "bouclage", "chauffage", "gaz", "elec", "cf"]) verifier(ga.reseaux[res], `gaine A : réseau ${res} présent`);
  verifier(ga.reseaux.ef.tube && ga.reseaux.ecs.tube, "gaine A : tubes EF et ECS");
  verifier(ga.reseaux.chauffage.tube && ga.reseaux.chauffage.R <= 15 * 9.81 + 1e-6, "gaine A : chauffage à 15 mmCE/m au plus (R en Pa/m)");
  verifier(ga.reseaux.ep.dn >= 75, "gaine A : EP DN 75 au moins");
  verifier(gb.devoyee && gb.devoyee.vers === "A", "gaine B dévoyée dans A");
  // B, au-dessus de R+1, envoie ses chutes à A ; sa VMC continue seule
  const sansB = G.calculer(Object.assign({}, p, { cages: [Object.assign({}, cage, { gaines: [a, Object.assign({}, b, { devoiement: null }), c] })] }));
  const gaSeule = sansB.cages[0].gaines.find(g => g.id === "ga");
  const somme = o => Object.values(o || {}).reduce((s, v) => s + v, 0);
  verifier(somme(ga.reseaux.eu.compte) === somme(gaSeule.reseaux.eu.compte) + somme(gb.reseaux.eu.compte), "chute EU de A : appareils de A et de B");
  verifier(proche(ga.reseaux.vmc.sections[5].qmax, gaSeule.reseaux.vmc.sections[5].qmax, 0.01), "VMC de A sans la VMC de B (B au-dessus)");
  verifier(proche(r.cages[0].vmc.qmax, sansB.cages[0].vmc.qmax, 0.5), "débit de la cage inchangé par le dévoiement");
  verifier(gb.devoyee.position === "au-dessus" && /chutes/.test(gb.devoyee.transmet), "B dévoyée au-dessus, transmet ses chutes");
  // D, au-dessous de R+1, envoie sa VMC à A ; ses chutes restent
  const p2 = JSON.parse(JSON.stringify(p));
  const D = G.nouvelleGaine("D"); D.id = "gd"; D.devoiement = { vers: "ga", etage: 1 }; D.ep = 50;
  p2.cages[0].gaines.push(D);
  p2.cages[0].cellules.gd = { 0: [{ typo: "T2", pieces: ["cuisine", "sdbwc"], alim: false }], 1: [{ typo: "T2", pieces: ["cuisine", "sdbwc"], alim: false }] };
  p2.cages[0].gaines[1].ep = 30;   // B, au-dessus : sa toiture passe dans A
  const r2 = G.calculer(p2);
  const ga2 = r2.cages[0].gaines.find(g => g.id === "ga"), gd2 = r2.cages[0].gaines.find(g => g.id === "gd");
  verifier(proche(ga2.reseaux.vmc.sections[5].qmax, gaSeule.reseaux.vmc.sections[5].qmax + gd2.reseaux.vmc.qmax, 0.5), `VMC de A : ${ga2.reseaux.vmc.sections[5].qmax} = A + D`);
  verifier(proche(r2.cages[0].vmc.qmax, sansB.cages[0].vmc.qmax + gd2.reseaux.vmc.qmax, 0.5), "D comptée une seule fois dans le débit de la cage");
  verifier(somme(ga2.reseaux.eu.compte) === somme(ga.reseaux.eu.compte), "chutes de D restées dans D");
  verifier(ga2.reseaux.ep.surface === 150, `EP de A : 120 + 30 de B, pas les 50 de D (${ga2.reseaux.ep.surface})`);
  verifier(gd2.devoyee.position === "au-dessous" && gd2.devoyee.transmet === "sa VMC", "D dévoyée au-dessous, transmet sa VMC");
  // métré : D (au-dessous) s'arrête à R+1 pour la VMC, B (au-dessus) à R+1 pour ses chutes
  const m2 = r2.cages[0].metre, h = p2.hypotheses.batiment.hauteurEtage || 2.8;
  const etagesVmc = m2.filter(x => x.reseau === "vmc").reduce((s, x) => s + x.etages, 0);
  const attendu = r2.cages[0].gaines.filter(g => g.reseaux.vmc).reduce((s, g) => s + g.reseaux.vmc.sections.filter((x, e) => x && !(g.devoyee && g.devoyee.haut && e > g.devoyee.indice)).length, 0);
  verifier(etagesVmc === attendu, `métré VMC : ${etagesVmc} étages = ${attendu}`);
  verifier(m2.every(x => proche(x.longueur, x.etages * h, 0.051)), "métré : longueur = étages × hauteur d'étage");
  verifier(m2.some(x => x.reseau === "chauffage") && m2.filter(x => x.reseau === "chauffage").every(x => x.etages % 2 === 0), "métré chauffage aller et retour");
  // gaine raccordée de part et d'autre de l'étage du dévoiement : refusée
  const p3 = JSON.parse(JSON.stringify(p2));
  p3.cages[0].cellules.gd[3] = [{ typo: "T2", pieces: ["cuisine"], alim: false }];
  verifier(G.calculer(p3).alertes.some(x => /gaine D/.test(x.texte) && /de part et d'autre|au-dessus et au-dessous/.test(x.texte)), "gaine D de part et d'autre refusée");
  verifier(r.alertes.some(x => /gaine C/.test(x.texte) && /plus petite/.test(x.texte)), "gaine C trop petite signalée");
  // compartiments : fluides, gaz réservé, électricité (minimum du tableau 18), courants faibles
  const E = ga.encombrement, C = E.compartiments;
  verifier(C.map(c => c.type).join(",") === "fluides,gaz,elec,cf", `compartiments de A : ${C.map(c => c.type)}`);
  const el = C.find(c => c.type === "elec");
  verifier(el.l === 600 && el.p === 300, `gaine électrique portée au minimum 600 x 300 (${el.l} x ${el.p})`);
  verifier(r.alertes.some(x => /gaine A/.test(x.texte) && /électrique/.test(x.texte)), "gaine électrique saisie trop petite signalée");
  verifier(C.find(c => c.type === "gaz").cloisonAvant >= 50, "cloison de 50 mm au moins devant la gaine gaz");
  verifier(E.l === C.reduce((s, c) => s + c.l + (c.cloisonAvant || 0), 0) && E.p === Math.max(...C.map(c => c.p)), "largeur = compartiments + cloisons, profondeur = la plus grande");
  verifier(C[0].l >= 400, "face d'accès des fluides de 400 mm au moins avec des colonnes d'eau");
  const vm = E.positions.find(x => x.reseau === "vmc");
  verifier(vm.w === vm.d + 2 * 25, "isolant VMC de 25 mm compté dans l'encombrement");
  for (const c of C) for (const x of E.positions.filter(q => q.comp === c.type)) verifier(x.x - x.w / 2 >= c.x0 - 0.1 && x.x + x.w / 2 <= c.x0 + c.l + 0.1 && x.y + x.h / 2 <= c.p + 0.1, `${x.nom} dans le compartiment ${c.type}`);
  // trappes et portes
  const tr = ga.trappes;
  verifier(tr.some(x => /pied/.test(x.ou) && x.l >= 400 && x.h === 600 && x.propose), "trappe au pied VMC, taille proposée");
  const trEau = tr.find(x => /colonnes d'eau/.test(x.ou));
  verifier(trEau && trEau.l >= 400 && trEau.h === 600 && /60\.1 P1-1-1/.test(trEau.source), "trappe de 0,40 x 0,60 au moins à chaque étage pour l'eau");
  verifier(tr.some(x => x.comp === "gaz" && /parties communes/.test(x.objet)) && tr.some(x => x.comp === "elec" && x.l === 630), "accès gaz et porte électrique de 630 mm");
  verifier(tr.filter(x => x.l && x.h).every(x => x.l * x.h < 250000 ? /1\/4 h/.test(x.cf) : /1\/2 h/.test(x.cf)), "trappes coupe-feu 1/4 h sous 0,25 m², 1/2 h au-delà, en 3e famille");
  // colonnes à organes (eau, bouclage, chauffage) au premier rang, couvertes par la trappe, derrière
  // la bande libre des piquages ; VMC, chutes et EP libres de se ranger derrière ou à côté
  const flA = C.find(c => c.type === "fluides");
  const ORGANES = ["ef", "ecs", "bouclage", "chauffage"];
  verifier(flA.bande === 150, `bande des piquages de 150 mm par défaut (${flA.bande})`);
  for (const x of E.positions.filter(q => q.comp === "fluides")) {
    verifier(x.face === ORGANES.includes(x.reseau), `${x.nom} : face à la trappe si et seulement si colonne à organes`);
    if (x.face) verifier(x.rang === 0 && x.x - x.w / 2 >= flA.x0 + trEau.x - trEau.l / 2 - 0.1 && x.x + x.w / 2 <= flA.x0 + trEau.x + trEau.l / 2 + 0.1, `${x.nom} au premier rang, couvert par la trappe`);
    verifier(x.y - x.h / 2 >= flA.bande - 0.1, `${x.nom} derrière la bande des piquages`);
  }
  const sansBande = G.encombrementGaine(ga.conduits, ga.reseaux, Object.assign({}, p.hypotheses.encombrement, { piquage: 0 }));
  verifier(sansBande.compartiments[0].bande === 0 && sansBande.compartiments[0].p < flA.p, "piquage à 0 : plus de bande, gaine moins profonde");
  // sur l'exemple : colonnes à organes au premier rang, largeur de la trappe comptée dans le choix
  const p0 = G.exemple(), r0 = G.calculer(p0);
  for (const g of r0.cages[0].gaines) {
    const fl = g.encombrement.compartiments.find(c => c.type === "fluides");
    verifier(fl.positions.filter(x => x.face).every(x => x.rang === 0), `gaine ${g.nom} : colonnes à organes au premier rang`);
    verifier(fl.positions.every(x => x.y - x.h / 2 >= (fl.bande || 0) - 0.1), `gaine ${g.nom} : bande des piquages libre`);
    if (g.reseaux.ef || g.reseaux.ecs) {
      const alt = [1, 2, 3].map(n => G.encombrementGaine(g.conduits, g.reseaux, Object.assign({}, p0.hypotheses.encombrement, { rangees: n })));
      verifier(alt.every(a => g.encombrement.surface <= a.surface + 1e-6) && g.encombrement.l >= 400, `gaine ${g.nom} : plus petite surface, trappe de 400 mm comprise`);
    }
  }
  const g7 = r0.cages[0].gaines.find(g => g.nom === "7");
  verifier(g7.encombrement.l === 430 && g7.encombrement.p === 430 && g7.encombrement.rangees === 2, `gaine 7 de l'exemple : 430 x 430 en deux rangées, compacte (${g7.encombrement.l} x ${g7.encombrement.p})`);
  // panneaux d'accès du conduit VMC : 15 m au plus entre deux panneaux, un en tête (NF EN 12097 § 4.4)
  const ph = G.exemple(), ch = ph.cages[0];
  ch.etages = Array.from({ length: 12 }, (_, e) => "R+" + e); ch.gaines = [ch.gaines[1]]; const gid = ch.gaines[0].id;
  ch.cellules = { [gid]: Object.fromEntries(Array.from({ length: 12 }, (_, e) => [e, [{ typo: "T2", pieces: ["cuisine"], alim: false }]])) };
  const pan = G.calculer(ph).cages[0].gaines[0].trappes.find(x => /panneaux d'accès du conduit VMC/.test(x.ou));
  verifier(pan && pan.niveaux.join(",") === "5,10,11" && /200 × 100|180 × 80/.test(pan.objet), `panneaux VMC à R+5, R+10 et en tête (${pan && pan.niveaux})`);
  // colonnes posées sur la gaine : les logements raccordés sont alimentés sans case cochée
  const pc = JSON.parse(JSON.stringify(p));
  for (const e of Object.keys(pc.cages[0].cellules.gc)) pc.cages[0].cellules.gc[e].forEach(x => { x.alim = false; });
  pc.cages[0].gaines[2].colonnes = true;
  verifier(G.calculer(pc).cages[0].gaines[2].reseaux.ef, "gaine C avec colonnes : colonne EF présente");
  const pos = E.positions;
  // aucune paire de conduits ne se chevauche
  for (let i = 0; i < pos.length; i++) for (let j = i + 1; j < pos.length; j++) {
    const u = pos[i], v = pos[j];
    const sep = Math.abs(u.x - v.x) >= (u.w + v.w) / 2 - 0.1 || Math.abs(u.y - v.y) >= (u.h + v.h) / 2 - 0.1;
    verifier(sep, `pas de chevauchement ${u.nom} / ${v.nom}`);
  }
  // tout tient dans l'encombrement
  for (const x of pos) verifier(x.x - x.w / 2 >= 0 && x.x + x.w / 2 <= ga.encombrement.l && x.y - x.h / 2 >= 0 && x.y + x.h / 2 <= ga.encombrement.p, `${x.nom} dans l'encombrement`);
  // boucle de dévoiements refusée
  const boucle = JSON.parse(JSON.stringify(p));
  boucle.cages[0].gaines[0].devoiement = { vers: "gb", etage: 1 };
  const rb = G.calculer(boucle);
  verifier(rb.alertes.some(x => /boucle/.test(x.texte)), "dévoiements en boucle refusés");
  // fonte : hypothèse de diamètre extérieur
  const fonte = JSON.parse(JSON.stringify(p)); fonte.hypotheses.eu.materiau = "fonte";
  const rf = G.calculer(fonte);
  verifier(rf.hypotheses.some(h => /Fonte/.test(h)), "hypothèse fonte annoncée");
  // famille 3A : coffrage et gaine CF rappelés
  verifier(r.controles.includes(DON.REGLES.coffrage), "contrôle coffrage rappelé");
}

/* ---------- copies des moteurs communs identiques aux calculettes sœurs, quand elles sont là */
{
  const dev = path.join(racine, "..");
  // calculettes d'origine, retrouvées par la fin de leur nom de dossier (la date peut changer)
  const sources = { "dtu6011p2.js": "_Calculette Eau usée", "dtu6011p3.js": "_Calculette Eaux pluviales", "dtu6011.js": "_Calculette Eau froide", "hydraulique.js": "_Calculette Chauffage et eau glacée" };
  for (const [f, d] of Object.entries(sources)) {
    const cands = fs.existsSync(dev) ? fs.readdirSync(dev).filter(x => x.endsWith(d)) : [];
    let trouve = null;
    for (const c of cands) { const q = path.join(dev, c, "src", f); if (fs.existsSync(q)) trouve = q; }
    if (!trouve) { console.log(`  note : ${f}, calculette d'origine absente, copie non comparée`); continue; }
    verifier(fs.readFileSync(trouve, "utf8") === fs.readFileSync(path.join(racine, "src/moteurs", f), "utf8"), `src/moteurs/${f} identique à ${path.relative(dev, trouve)}`);
  }
}

console.log(`${ok} contrôles réussis, ${ko} en échec`);
process.exit(ko ? 1 : 0);
