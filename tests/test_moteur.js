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
verifier(JSON.stringify(DON.ENCOMBREMENT.defauts) === '{"ecart":20,"jeu":20,"biseau":50,"isolantVmc":25,"isolantChutes":0}', "encombrement : écart, jeu, biseau et isolants par défaut");
verifier(!DON.TRAPPE && !DON.ELEC && !DON.ACCES && Object.keys(G.RESEAUX).join(",") === "vmc,eu,ev,ep,fumees", "version 3 : ni trappes, ni électricité, ni colonnes");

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

/* ---------- réseaux de la gaine de logement, options EP et fumées, dévoiement, gaine trop petite */
{
  const p = G.nouveauProjet();
  p.hypotheses.vmc.systeme = "auto";
  p.hypotheses.ep.dansGaine = true; p.hypotheses.fumees.dansGaine = true;
  p.typologies = {
    T2: { nom: "T2", principales: 2, pieces: ["cuisine", "sdbwc"] },
    T4: { nom: "T4", principales: 4, pieces: ["cuisine", "sdb", "wc", "sde2"] }
  };
  const cage = p.cages[0];
  cage.etages = ["R+0", "R+1", "R+2", "R+3", "R+4", "R+5"];
  const a = G.nouvelleGaine("A"), b = G.nouvelleGaine("B"), c = G.nouvelleGaine("C");
  a.id = "ga"; b.id = "gb"; c.id = "gc";
  a.ep = 120; a.fumees = 130;
  b.devoiement = { vers: "ga", etage: 1 };
  c.dimensions = { l: 100, p: 100 };
  cage.gaines = [a, b, c];
  cage.cellules = { ga: {}, gb: {}, gc: {} };
  for (let e = 1; e < 6; e++) {
    cage.cellules.ga[e] = [{ typo: "T4", pieces: ["cuisine", "sdb", "wc"] }, { typo: "T2", pieces: ["sdbwc"] }];
    cage.cellules.gb[e] = [{ typo: "T2", pieces: ["cuisine"] }];
    cage.cellules.gc[e] = [{ typo: "T4", pieces: ["sde2"] }];
  }
  const r = G.calculer(p);
  const ga = r.cages[0].gaines.find(g => g.id === "ga"), gb = r.cages[0].gaines.find(g => g.id === "gb");
  for (const res of ["vmc", "eu", "ev", "ep", "fumees"]) verifier(ga.reseaux[res], `gaine A : réseau ${res} présent`);
  verifier(Object.keys(ga.reseaux).every(k => ["vmc", "eu", "ev", "ep", "fumees"].includes(k)), `gaine A : rien d'autre que VMC, chutes, EP et fumées (${Object.keys(ga.reseaux)})`);
  verifier(ga.reseaux.ep.dn >= 75, "gaine A : EP DN 75 au moins");
  const po = JSON.parse(JSON.stringify(p)); po.hypotheses.ep.dansGaine = false; po.hypotheses.fumees.dansGaine = false;
  const gao = G.calculer(po).cages[0].gaines.find(g => g.id === "ga");
  verifier(!gao.reseaux.ep && !gao.reseaux.fumees && gao.reseaux.vmc, "descente EP et fumées hors des gaines : non comptées");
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
  p2.cages[0].cellules.gd = { 0: [{ typo: "T2", pieces: ["cuisine", "sdbwc"] }], 1: [{ typo: "T2", pieces: ["cuisine", "sdbwc"] }] };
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
  verifier(m2.some(x => x.reseau === "fumees") && m2.every(x => ["vmc", "eu", "ev", "ep", "fumees"].includes(x.reseau)), "métré : VMC, chutes, EP et fumées seulement");
  // gaine raccordée de part et d'autre de l'étage du dévoiement : refusée
  const p3 = JSON.parse(JSON.stringify(p2));
  p3.cages[0].cellules.gd[3] = [{ typo: "T2", pieces: ["cuisine"] }];
  verifier(G.calculer(p3).alertes.some(x => /gaine D/.test(x.texte) && /de part et d'autre|au-dessus et au-dessous/.test(x.texte)), "gaine D de part et d'autre refusée");
  verifier(r.alertes.some(x => /gaine C/.test(x.texte) && /plus petite/.test(x.texte)), "gaine C trop petite signalée");
  // encombrement en biseau : chaque axe libre de part et d'autre, enveloppes séparées, tout dans la gaine
  const E = ga.encombrement, pos = E.positions, B = E.biseau;
  verifier(B === 50 && E.jeu === 20 && E.ecart === 20, "jeu en biseau 50 mm, jeu et écart 20 mm par défaut");
  const vm = pos.find(x => x.reseau === "vmc");
  verifier(vm.w === vm.d + 2 * 25, "isolant VMC de 25 mm compté dans l'encombrement");
  for (let i = 0; i < pos.length; i++) for (let j = i + 1; j < pos.length; j++) {
    const u = pos[i], v = pos[j], m = Math.max(u.w, v.w) / 2 + B;
    verifier(Math.abs(u.y - v.y) >= m - 0.1, `${u.nom} / ${v.nom} : axes des piquages libres (décalés en profondeur)`);
    verifier(Math.abs(u.x - v.x) >= m - 0.1, `${u.nom} / ${v.nom} : décalés en largeur (biseau)`);
    verifier(Math.hypot(u.x - v.x, u.y - v.y) >= (u.w + v.w) / 2 + E.ecart - 0.1, `pas de chevauchement ${u.nom} / ${v.nom}`);
  }
  for (const x of pos) verifier(x.x - x.w / 2 >= E.jeu - 0.1 && x.x + x.w / 2 <= E.l - E.jeu + 0.1 && x.y - x.h / 2 >= E.jeu - 0.1 && x.y + x.h / 2 <= E.p - E.jeu + 0.1, `${x.nom} dans la gaine, au jeu des parois`);
  // moins de biseau, gaine plus petite ; profondeur imposée trop faible : signalée
  const serre = G.encombrement(ga.conduits, Object.assign({}, p.hypotheses.encombrement, { biseau: 20 }));
  verifier(serre.surface < E.surface, `biseau de 20 mm : gaine plus petite (${serre.l} x ${serre.p} au lieu de ${E.l} x ${E.p})`);
  verifier(G.encombrement(ga.conduits, Object.assign({}, p.hypotheses.encombrement, { profondeurMax: 200 })).horsLimites, "profondeur maximale impossible : signalée");
  // isolants réglables : chutes et EP isolés de 20 mm, VMC sans isolant
  const pi = JSON.parse(JSON.stringify(p)); pi.hypotheses.encombrement.isolantChutes = 20; pi.hypotheses.encombrement.isolantVmc = 0;
  const gai = G.calculer(pi).cages[0].gaines.find(g => g.id === "ga"), Ei = gai.encombrement;
  verifier(["eu", "ev", "ep"].every(k => { const x = Ei.positions.find(q => q.reseau === k); return x.isolant === 20 && x.w === x.d + 40; }) && Ei.positions.find(q => q.reseau === "vmc").w === Ei.positions.find(q => q.reseau === "vmc").d, "isolant des chutes et de l'EP de 20 mm compté, VMC sans isolant");
  verifier(gai.reseaux.vmc && Ei.positions.every(x => x.reseau === "fumees" ? x.isolant === 0 : true), "conduit de fumée sans isolant ajouté");
  // boucle de dévoiements refusée
  const boucle = JSON.parse(JSON.stringify(p));
  boucle.cages[0].gaines[0].devoiement = { vers: "gb", etage: 1 };
  verifier(G.calculer(boucle).alertes.some(x => /boucle/.test(x.texte)), "dévoiements en boucle refusés");
  // fonte : hypothèse de diamètre extérieur
  const fonte = JSON.parse(JSON.stringify(p)); fonte.hypotheses.eu.materiau = "fonte";
  verifier(G.calculer(fonte).hypotheses.some(h => /Fonte/.test(h)), "hypothèse fonte annoncée");
  // famille 3A : coffrage et gaine CF rappelés, chutes en gaine sans accès ; aucune trappe
  verifier(r.controles.includes(DON.REGLES.coffrage) && r.controles.includes(DON.REGLES.chutesGaine), "prescriptions : coffrage, chutes en gaine sans accès");
  verifier(!r.controles.some(x => /trappe/i.test(x)) && !ga.trappes, "aucune trappe dans l'outil");
}

/* ---------- exemple : dimensions en biseau, gaine type du mode réunion */
{
  const p0 = G.exemple(), r0 = G.calculer(p0);
  const g1 = r0.cages[0].gaines.find(g => g.nom === "1"), g2 = r0.cages[0].gaines.find(g => g.nom === "2");
  // VMC Ø 200 isolé (250), EU DN 75, EV DN 100 : 20 + 37,5 + (50 + 50) + (125 + 50) + 125 + 20 = 477,5, soit 480
  verifier(g1.encombrement.l === 480 && g1.encombrement.p === 480, `gaine 1 de l'exemple : 480 x 480 (${g1.encombrement.l} x ${g1.encombrement.p})`);
  // VMC Ø 200 isolé, EU DN 75 : 20 + 37,5 + (125 + 50) + 125 + 20 = 377,5, soit 380
  verifier(g2.encombrement.l === 380 && g2.encombrement.p === 380, `gaine 2 de l'exemple : 380 x 380 (${g2.encombrement.l} x ${g2.encombrement.p})`);
  verifier(r0.cages[0].gaines.every(g => Object.keys(g.reseaux).every(k => ["vmc", "eu", "ev"].includes(k))), "exemple : VMC et chutes seulement");
  // gaine type : T1 cuisine et SdB+WC sur deux étages, comme la gaine 1 de l'exemple
  const t = G.gaineType(p0, { etages: 2, raccordements: [{ typo: "T1", pieces: ["cuisine", "sdbwc"] }] });
  verifier(t.gaine && t.gaine.encombrement.l === g1.encombrement.l && t.gaine.encombrement.p === g1.encombrement.p && proche(t.gaine.reseaux.vmc.qmax, g1.reseaux.vmc.qmax, 0.01) && t.gaine.reseaux.ev.dn === g1.reseaux.ev.dn, "gaine type = gaine 1 de l'exemple");
  const ok = G.gaineType(p0, { etages: 2, raccordements: [{ typo: "T1", pieces: ["cuisine", "sdbwc"] }], proposee: { l: 480, p: 500 } });
  const ko = G.gaineType(p0, { etages: 2, raccordements: [{ typo: "T1", pieces: ["cuisine", "sdbwc"] }], proposee: { l: 400, p: 600 } });
  verifier(ok.gaine.controleDim.ok && !ko.gaine.controleDim.ok, "gaine proposée : 480 x 500 suffit, 400 x 600 trop petite");
  const t5 = G.gaineType(p0, { etages: 5, raccordements: [{ typo: "T1", pieces: ["cuisine", "sdbwc"] }] });
  verifier(t5.gaine.reseaux.vmc.qmax > t.gaine.reseaux.vmc.qmax && t5.etages === 5, "cinq étages : débit VMC plus fort");
  verifier(G.gaineType(p0, { etages: 3, raccordements: [{ typo: "T9", pieces: ["cuisine"] }] }).gaine.encombrement === null, "typologie inconnue : rien raccordé");
}

/* ---------- copies des moteurs communs identiques aux calculettes sœurs, quand elles sont là */
{
  const dev = path.join(racine, "..");
  // calculettes d'origine, retrouvées par la fin de leur nom de dossier (la date peut changer)
  const sources = { "dtu6011p2.js": "_Calculette Eau usée", "dtu6011p3.js": "_Calculette Eaux pluviales" };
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
