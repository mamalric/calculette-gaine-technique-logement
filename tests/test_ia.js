// Tests du pilotage par une IA : node tests/test_ia.js
// Module des outils (src/api_ia.js), description publiée (b27-outil.json), partie commune à jour
// (src/pilotage_ia.js) et serveur MCP (src/mcp_serveur.js) piloté comme le ferait un client :
// ancienne poignée de main initialize, puis MCP 2026-07-28 sans état. Repris des tests de la
// Calculette Gaz.
const assert = require("assert");
const fs = require("fs");
const path = require("path");
const { spawn } = require("child_process");
const IA = require("../src/api_ia.js");
const G = require("../src/gaine.js");
const C = require("../src/pilotage_ia.js");
let n = 0;
async function test(nom, f) { await f(); n++; console.log("ok -", nom); }

function client() {
  const p = spawn(process.execPath, [path.join(__dirname, "..", "src", "mcp_serveur.js")], { stdio: ["pipe", "pipe", "pipe"] });
  let tampon = "", id = 0;
  const attente = {}, recus = [];
  p.stdout.setEncoding("utf8");
  p.stdout.on("data", d => {
    tampon += d; let i;
    while ((i = tampon.indexOf("\n")) >= 0) {
      const m = JSON.parse(tampon.slice(0, i)); tampon = tampon.slice(i + 1); recus.push(m);
      if (attente[m.id]) { attente[m.id](m); delete attente[m.id]; }
    }
  });
  return {
    demander: (method, params) => new Promise(ok => { const k = ++id; attente[k] = ok; p.stdin.write(JSON.stringify({ jsonrpc: "2.0", id: k, method, ...(params ? { params } : {}) }) + "\n"); }),
    notifier: method => p.stdin.write(JSON.stringify({ jsonrpc: "2.0", method }) + "\n"),
    fermer: () => new Promise(ok => { p.on("exit", code => ok({ code, recus })); p.stdin.end(); })
  };
}
const META = { "io.modelcontextprotocol/protocolVersion": "2026-07-28", "io.modelcontextprotocol/clientCapabilities": {}, "io.modelcontextprotocol/clientInfo": { name: "test", version: "1" } };
const NOMS = ["gaine_technique_catalogue", "gaine_technique_exemple", "gaine_technique_type", "gaine_technique_calculer"];

(async () => {
  await test("exemple : conforme, mêmes valeurs que le moteur", () => {
    const r = IA.calculer(IA.exemple()).resume;
    assert.strictEqual(r.conforme, true, r.verdict);
    const brut = G.calculer(IA.exemple());
    assert.strictEqual(r.cages[0].gaines.length, brut.cages[0].gaines.length);
    for (const g of r.cages[0].gaines) {
      const b = brut.cages[0].gaines.find(x => x.id === g.id);
      if (b.reseaux.vmc) assert.strictEqual(g.reseaux.vmc.diametre_mm, b.reseaux.vmc.d, g.nom);
      if (b.encombrement) assert.strictEqual(g.encombrement_mm.largeur, b.encombrement.l, g.nom);
    }
    assert.ok(r.hypotheses.some(h => /CPT VMC Hygro/.test(h)), "méthode du CPT annoncée");
  });
  await test("gaine type en réunion : mêmes valeurs que le moteur, gaine proposée contrôlée", () => {
    const e = { etages: 2, raccordements: [{ typo: "T1", pieces: ["cuisine", "sdbwc"] }], proposee: { l: 400, p: 600 }, typologies: IA.exemple().typologies };
    const t = IA.gaineType(e);
    const brut = G.gaineType(G.completer({ typologies: e.typologies, cages: [] }), e).gaine;
    assert.strictEqual(t.gaine.encombrement_mm.largeur, brut.encombrement.l);
    assert.strictEqual(t.gaine.reseaux.vmc.diametre_mm, brut.reseaux.vmc.d);
    assert.strictEqual(t.gaine.gaine_prevue.suffisante, false);
    assert.ok(/trop petite/.test(t.verdict), t.verdict);
    assert.strictEqual(IA.gaineType({ etages: 2, raccordements: [{ typo: "T9", pieces: ["cuisine"] }] }).conforme, false);
    assert.strictEqual(IA.gaineType({}).conforme, false);
  });
  await test("projet incomplet : erreurs lisibles, rien n'est inventé", () => {
    const e = IA.exemple();
    e.cages[0].cellules.g1[1].push({ typo: "T9", pieces: ["sauna"] });
    e.cages[0].gaines[1].devoiement = { vers: "gX", etage: 1 };
    e.hypotheses.vmc.avis = "inconnu";
    const r = IA.calculer(e).resume;
    assert.strictEqual(r.conforme, false);
    assert.ok(r.erreurs.some(x => /typologie T9/.test(x)));
    assert.ok(r.erreurs.some(x => /pièce sauna/.test(x)));
    assert.ok(r.erreurs.some(x => /gX/.test(x)));
    assert.ok(r.erreurs.some(x => /avis technique inconnu/.test(x)));
    assert.strictEqual(IA.calculer({}).resume.erreurs[0], "projet.cages manquant (liste de cages).");
  });
  await test("valeurs par défaut signalées", () => {
    const e = IA.exemple(); delete e.hypotheses; delete e.pieces;
    const r = IA.calculer(e).resume;
    assert.ok(r.completions.includes("hypothèses par défaut"));
    assert.ok(r.completions.includes("pièces humides et équipement par défaut"));
  });
  await test("catalogue : avis techniques relevés et pièces de l'exemple connues", () => {
    const c = IA.catalogue();
    assert.ok(c.avis.length >= 12);
    assert.ok(c.avis.every(a => a.reference && a.systemes.length));
    const ex = IA.exemple();
    for (const t of Object.values(ex.typologies)) for (const pid of t.pieces) assert.ok(c.pieces[pid], pid);
    for (const o of IA.description().outils) assert.ok(/^gaine_technique_[a-z_]+$/.test(o.name) && o.description && o.inputSchema.type === "object", o.name);
  });
  await test("b27-outil.json à jour (node src/mcp_serveur.js --description > b27-outil.json)", () => {
    const publie = JSON.parse(fs.readFileSync(path.join(__dirname, "..", "b27-outil.json"), "utf8"));
    assert.deepStrictEqual(publie, JSON.parse(JSON.stringify(IA.description())));
  });
  await test("partie commune src/pilotage_ia.js identique à la copie maîtresse, quand elle est là", () => {
    const maitre = C.copieMaitresse ? C.copieMaitresse() : null;
    if (!maitre || !fs.existsSync(maitre)) { console.log("  note : copie maîtresse absente, non comparée"); return; }
    assert.strictEqual(fs.readFileSync(path.join(__dirname, "..", "src", "pilotage_ia.js"), "utf8"), fs.readFileSync(maitre, "utf8"));
  });
  await test("serveur MCP, ancienne poignée de main (clients 2025-11-25)", async () => {
    const c = client();
    const ini = await c.demander("initialize", { protocolVersion: "2025-11-25", capabilities: {}, clientInfo: { name: "test", version: "1" } });
    assert.strictEqual(ini.result.protocolVersion, "2025-11-25");
    assert.ok(ini.result.capabilities.tools && ini.result.serverInfo.name === IA.OUTIL.id && ini.result.instructions);
    c.notifier("notifications/initialized");
    const l = await c.demander("tools/list");
    assert.deepStrictEqual(l.result.tools.map(t => t.name), NOMS);
    assert.ok(l.result.tools.every(t => t.annotations.readOnlyHint === true && !("lieu" in t)));
    const ex = await c.demander("tools/call", { name: "gaine_technique_exemple", arguments: {} });
    const r = await c.demander("tools/call", { name: "gaine_technique_calculer", arguments: { projet: ex.result.structuredContent } });
    assert.strictEqual(r.result.isError, false);
    assert.deepStrictEqual(JSON.parse(r.result.content[0].text), r.result.structuredContent, "texte = JSON du contenu structuré");
    assert.strictEqual(r.result.structuredContent.conforme, true);
    const mauvais = await c.demander("tools/call", { name: "gaine_technique_calculer", arguments: { projet: { cages: [{ id: "c", nom: "C", etages: ["R"], gaines: [{ id: "a" }, { id: "a" }] }] } } });
    assert.strictEqual(mauvais.result.isError, true, "projet invalide signalé à l'agent");
    const inconnu = await c.demander("tools/call", { name: "gaine_technique_note", arguments: {} });
    assert.strictEqual(inconnu.error.code, -32602, "la note ne se produit que dans la page");
    const fin = await c.fermer();
    assert.strictEqual(fin.code, 0, "fin propre à la fermeture de stdin");
    assert.ok(!fin.recus.some(m => m.id === undefined), "aucune réponse à une notification");
  });
  await test("serveur MCP 2026-07-28 : server/discover, _meta à chaque requête", async () => {
    const c = client();
    const d = await c.demander("server/discover", {});
    assert.deepStrictEqual(d.result.supportedVersions, ["2026-07-28"]);
    assert.ok(d.result._meta["io.modelcontextprotocol/serverInfo"].name === IA.OUTIL.id);
    const l = await c.demander("tools/list", { _meta: META });
    assert.strictEqual(l.result.tools.length, NOMS.length);
    const r = await c.demander("tools/call", { name: "gaine_technique_calculer", arguments: { projet: IA.exemple() }, _meta: META });
    assert.strictEqual(r.result.resultType, "complete");
    assert.strictEqual(r.result.structuredContent.conforme, true);
    await c.fermer();
  });
  await test("WebMCP : outils déclarés par registerTool, charger puis restaurer", async () => {
    const declares = [];
    global.document = { modelContext: { registerTool: o => { declares.push(o); } } };
    const stock = {};
    global.localStorage = { getItem: k => (k in stock ? stock[k] : null), setItem: (k, v) => { stock[k] = String(v); } };
    let projet = G.nouveauProjet(), resultat = G.calculer(projet);
    const page = { cle: "essai", projet: () => projet, resultat: () => resultat, pret: () => !!resultat && resultat.cages.some(c => c.gaines.some(g => g.presents.length)),
      installer: p => { projet = p; resultat = G.calculer(p); return 0; }, affaire: () => {}, note: () => { throw new Error("pas de note hors navigateur"); } };
    const B27 = IA.brancherPage(page);
    try {
      assert.deepStrictEqual(declares.map(o => o.name), [...NOMS, "gaine_technique_lire", "gaine_technique_charger", "gaine_technique_restaurer", "gaine_technique_note"]);
      assert.strictEqual(declares.find(o => o.name === "gaine_technique_charger").annotations.readOnlyHint, false);
      const note0 = await B27.appeler("gaine_technique_note", {});
      assert.strictEqual(note0.ok, false, "pas de note sans raccordement");
      const ch = await declares.find(o => o.name === "gaine_technique_charger").execute({ projet: IA.exemple() });
      assert.strictEqual(ch.ok, true); assert.strictEqual(ch.resume.conforme, true);
      assert.strictEqual(projet.cages[0].gaines.length, 11);
      const refus = await B27.appeler("gaine_technique_charger", { projet: { cages: [{ id: "c", nom: "C", etages: ["R"], gaines: [{ id: "a" }, { id: "a" }] }] } });
      assert.strictEqual(refus.ok, false);
      assert.strictEqual(projet.cages[0].gaines.length, 11, "un projet refusé ne remplace rien");
      const re = await B27.appeler("gaine_technique_restaurer", {});
      assert.strictEqual(re.ok, true); assert.strictEqual(projet.cages[0].gaines.length, 3, "projet d'avant remis");
      assert.strictEqual(B27.lire().projet.cages[0].gaines.length, 3);
    } finally { delete global.document; delete global.localStorage; }
  });
  await test("note ou rapport pour l'architecte : le choix passe à la page, puis revient à la note", async () => {
    const faux = titre => ({ titre, numero: "", a: { indice: "0" }, toc: [[1, "s1", "1. Objet"]], html: () => `<html>${titre}</html>`, ouvrir: () => {} });
    let projet = IA.exemple(), resultat = G.calculer(projet);
    const page = { cle: "essai2", projet: () => projet, resultat: () => resultat, pret: () => true, installer: () => 0, affaire: () => {},
      note: () => faux("Note de calcul"), rapport: () => faux("Rapport architecte") };
    const A = IA.actionsPage(page);
    assert.strictEqual(A.note({ document: "rapport", sortie: "resume" }).titre, "Rapport architecte");
    assert.strictEqual(A.note({ sortie: "resume" }).titre, "Note de calcul", "sans choix, la note de calcul");
    const desc = IA.outilsPage().find(o => o.name === "gaine_technique_note");
    assert.deepStrictEqual(desc.inputSchema.properties.document.enum, ["note", "rapport"]);
    const r = IA.calculer(IA.exemple()).resume;
    const g1 = r.cages[0].gaines.find(g => g.id === "g1");
    assert.ok(g1.encombrement_mm.interieur_fini && g1.encombrement_mm.rangement === "biseau" && g1.encombrement_mm.jeu_biseau === 50, "dimensions finies, rangement en biseau dans le résumé");
    assert.ok(!("acces" in g1) && !("colonnes" in g1) && Object.keys(g1.reseaux).every(k => ["vmc", "eu", "ev", "ep", "fumees"].includes(k)), "ni trappes ni colonnes dans le résumé");
    assert.strictEqual(g1.encombrement_mm.positions.length, g1.encombrement_mm.conduits.length);
  });
  console.log(`${n} tests passés`);
})().catch(e => { console.error(e); process.exit(1); });
