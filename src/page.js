/* Calculette Gaine technique logement : la page. Mode réunion (une gaine type en quelques clics),
   saisie du projet et des hypothèses, grille étages × gaines dans l'esprit de l'ancien Excel,
   résultats, plans des gaines, note de calcul et rapport à la charte B27, synthèse, et pilotage par
   une IA (window.B27, WebMCP) par src/api_ia.js. */
(function () {
  "use strict";
  const $ = id => document.getElementById(id);
  const G = window.GAINE, PL = window.PLAN_GT, NB = window.NOTE_B27, DON = window.DONNEES_GT, IA = window.B27_IA;
  const P2 = window.DTU6011P2;
  const esc = CHARTE.esc, fmt = G.fmt, message = CHARTE.message;
  const CLE = "calculette_gt_projet";
  const APP_COLS = ["evier", "lavevaisselle", "lavabo", "lavemain", "douche", "baignoire", "bidet", "wc", "lavelinge"];
  const NOM_APP = Object.fromEntries(P2.APPAREILS.map(a => [a.id, a.court || a.nom]));
  const BOUCHES = { cuisine: "Cuisine", sdb: "Salle de bains ou d'eau", sdb_wc: "Salle de bains avec WC", wc: "WC", salle_eau: "Salle d'eau supplémentaire", cellier: "Cellier" };

  function charger() { try { const s = localStorage.getItem(CLE); return s ? JSON.parse(s) : null; } catch (e) { return null; } }
  function memoriser() { try { localStorage.setItem(CLE, JSON.stringify(projet)); } catch (e) { /* stockage indisponible */ } }

  let projet = G.completer(charger() || G.exemple());
  let cageIdx = 0, sel = null, res = null;
  const cage = () => projet.cages[Math.min(cageIdx, projet.cages.length - 1)];
  const resCage = () => res && res.cages.find(c => c.id === cage().id);
  const resGaine = gid => { const c = resCage(); return c ? c.gaines.find(g => g.id === gid) : null; };

  /* ------------------------------------------------------------------ hypothèses */
  const opt = (v, t, s) => `<option value="${esc(v)}"${s ? " selected" : ""}>${esc(t)}</option>`;
  const lire = (chemin) => chemin.split(".").reduce((o, k) => o == null ? o : o[k], projet.hypotheses);
  function ecrire(chemin, v) {
    const k = chemin.split("."), dernier = k.pop();
    const o = k.reduce((o, x) => (o[x] = o[x] || {}), projet.hypotheses);
    o[dernier] = v;
  }
  function champ(chemin, lib, type, extra) {
    const id = "h_" + chemin.replace(/\./g, "_"), v = lire(chemin);
    const aide = extra && extra.aide ? ` data-aide="${extra.aide}"` : "";
    if (type === "select") return `<div class="fld${extra.pleine ? " pleine" : ""}"><label for="${id}"${aide}>${lib}</label><select id="${id}" data-h="${chemin}">${extra.options.map(([val, t]) => opt(val, t, String(val) === String(v))).join("")}</select></div>`;
    if (type === "case") return `<div class="fld${extra && extra.pleine ? " pleine" : ""}"><label class="case"><input type="checkbox" id="${id}" data-h="${chemin}"${v ? " checked" : ""}> ${lib}</label></div>`;
    return `<div class="fld"><label for="${id}"${aide}>${lib}</label><div class="ligne"><input id="${id}" type="number" step="${(extra && extra.pas) || 1}" min="0" data-h="${chemin}" value="${esc(v)}">${extra && extra.unite ? `<span class="unite">${extra.unite}</span>` : ""}</div></div>`;
  }
  function rendreHypotheses() {
    const H = projet.hypotheses, A = G.avisTechniques().liste || [];
    const at = A.find(x => x.fichier === H.vmc.avis);
    const avis = H.vmc.systeme === "avis";
    $("hypVmc").innerHTML = `<div class="grid2">
      ${champ("vmc.systeme", "Système de VMC", "select", { pleine: true, aide: "systeme", options: [["autoreglable", "Autoréglable (débits de l'arrêté du 24 mars 1982)"], ["avis", "Hygroréglable (avis technique au choix)"]] })}
      ${avis ? champ("vmc.avis", "Avis technique", "select", { pleine: true, options: [["", "Choisir un avis technique"], ...A.map(x => [x.fichier, `${x.procede} (ATec ${x.reference})`])] }) : ""}
      ${avis && at ? champ("vmc.systemeAvis", "Système de l'avis", "select", { pleine: true, options: at.systemes.map((s, i) => { const m = s.nom.match(/\ben\s+(Hygro.*)$/i); return [i, m ? m[1] : s.nom]; }) }) : ""}
      ${champ("vmc.fuites", "Fuites du réseau", "select", { aide: "fuites", options: [["neuf", "12 % du débit foisonné"], ["joints", "5 % (accessoires à joints, classe C)"]] })}
      ${!avis ? champ("vmc.cellier", "Débit d'un cellier", "nombre", { unite: "m³/h", aide: "cellier" }) : ""}
      ${!avis ? champ("vmc.cuisineBiDebit", "Bouches de cuisine bi-débit temporisées", "case", { pleine: true }) : ""}
      ${!avis && H.vmc.cuisineBiDebit ? champ("vmc.temporisation2030", "Temporisation comprise entre 20 et 30 min (foisonnement)", "case", { pleine: true }) : ""}
    </div>
    ${avis && at ? `<p class="hint">ATec ${esc(at.reference)}, ${esc(at.titulaire)}, valide du ${esc(at.validite && at.validite.du || "?")} au ${esc(at.validite && at.validite.au || "?")}. ${esc(at.domaine || "")} Méthode : ${esc(at.methode || "")}.${(at.doutes || []).length ? ` Points douteux du relevé : ${at.doutes.length} (À propos).` : ""}</p>` : ""}
    ${avis && !at ? `<p class="hint">Choisissez l'avis technique de la gamme de bouches retenue : ses débits de dimensionnement par bouche (débit minimal, Qmf, QMf) ont été relevés dans son annexe.</p>` : ""}`;
    const utilisations = Object.entries(P2.UTILISATIONS || {}).map(([k, u]) => [k, `${u.nom} (K = ${String(u.k).replace(".", ",")})`]);
    $("hypEvac").innerHTML = `<div class="grid2">
      ${champ("eu.utilisation", "Type d'utilisation (K)", "select", { pleine: true, options: utilisations.length ? utilisations : [["collectif", "Immeuble collectif d'habitation"]] })}
      ${champ("eu.materiau", "Matériau des chutes", "select", { options: [["pvc", "PVC"], ["fonte", "Fonte"]] })}
      ${champ("eu.embranchement", "Embranchements sur les chutes", "select", { options: [["sup45", "À plus de 45°"], ["inf45", "À 45° au plus"]] })}
      ${champ("ep.dansGaine", "Descentes EP dans les gaines de logement", "case", { pleine: true })}
      ${H.ep.dansGaine ? champ("ep.zone", "Pluie (descentes EP)", "select", { pleine: true, options: [["metropole", "France métropolitaine, 0,05 l/(s.m²)"], ["dom", "Départements d'outre-mer, 0,075 l/(s.m²)"]] }) : ""}
      ${champ("fumees.dansGaine", "Conduits de fumée dans les gaines (chaudières individuelles)", "case", { pleine: true })}
    </div><p class="hint">Descente EP et conduit de fumée : seulement s'ils passent dans les gaines de logement ; surface de toiture ou diamètre du conduit se saisissent alors par gaine (en-tête de la gaine dans la grille) ou dans le mode réunion.</p>`;
    $("hypBat").innerHTML = `<div class="grid2">
      ${champ("batiment.famille", "Famille (arrêté du 31 janvier 1986)", "select", { pleine: true, options: ["1", "2", "3A", "3B", "4"].filter(k => DON.FAMILLES[k]).map(k => [k, DON.FAMILLES[k].nom]) })}
      ${champ("batiment.hauteurEtage", "Hauteur d'étage", "nombre", { unite: "m", pas: 0.05 })}
      ${champ("encombrement.ecart", "Écart entre conduits", "nombre", { unite: "mm", aide: "ecart" })}
      ${champ("encombrement.jeu", "Jeu aux parois", "nombre", { unite: "mm", aide: "ecart" })}
      ${champ("encombrement.biseau", "Jeu en biseau (piquages)", "nombre", { unite: "mm", aide: "biseau" })}
      ${champ("encombrement.isolantVmc", "Isolant VMC", "nombre", { unite: "mm", aide: "isolantVmc" })}
      ${champ("encombrement.isolantChutes", "Isolant des chutes et de l'EP", "nombre", { unite: "mm", aide: "isolantChutes" })}
      ${champ("encombrement.profondeurMax", "Profondeur maximale", "nombre", { unite: "mm" })}
      ${champ("encombrement.largeurMax", "Largeur maximale", "nombre", { unite: "mm" })}
    </div><p class="hint">Les dimensions données sont intérieures et finies, isolant compris. Écart, jeux, jeu en biseau et isolants sont des valeurs de l'outil sans texte trouvé, à confirmer par l'équipe ; ils se règlent aussi dans l'onglet Réunion. Profondeur et largeur maximales : 0 pour ne rien imposer.</p>`;
    for (const id of ["hypVmc", "hypEvac", "hypBat"]) { CHARTE.poserAides($(id)); }
  }
  document.addEventListener("change", ev => {
    const el = ev.target.closest("[data-h]");
    if (!el) return;
    const chemin = el.dataset.h;
    let v = el.type === "checkbox" ? el.checked : el.type === "number" ? (el.value === "" ? "" : Number(el.value)) : el.value;
    if (chemin === "vmc.systemeAvis") v = Number(v);
    ecrire(chemin, v);
    if (chemin === "vmc.avis") { ecrire("vmc.systemeAvis", Math.max(0, (((G.avisTechniques().liste || []).find(x => x.fichier === v) || {}).systemes || []).findIndex(s => s.type === "hygroB"))); projet.hypotheses.vmc.lignes = {}; }
    if (chemin === "vmc.systemeAvis") projet.hypotheses.vmc.lignes = {};
    if (/^(vmc\.|ep\.dansGaine|fumees\.dansGaine|encombrement\.)/.test(chemin)) { rendreHypotheses(); rendreTypologies(); }
    recalculer();
  });

  /* ------------------------------------------------------------------ typologies et pièces */
  function rendreTypologies() {
    const T = projet.typologies, P = projet.pieces, H = projet.hypotheses;
    const { sys } = H.vmc.systeme === "avis" ? G.systemeAvis(H) : { sys: null };
    const lignesAvis = typo => sys ? sys.lignes.map((l, i) => ({ l, i })).filter(x => String(x.l.logement).toUpperCase().replace(/^T/, "F") === "F" + Math.min(typo.principales, 7)) : [];
    $("tabTypologies").innerHTML = `<thead><tr><th>Code</th><th>Nom</th><th>Pièces principales</th><th>Pièces humides du logement</th>${sys ? "<th>Ligne de l'avis technique</th>" : ""}<th></th></tr></thead><tbody>${Object.entries(T).map(([id, t]) => {
      const choix = H.vmc.lignes[id];
      const auto = sys ? G.choisirLigne(sys, t, id, P, Object.assign({}, H, { vmc: Object.assign({}, H.vmc, { lignes: {} }) })) : null;
      return `<tr data-typo="${esc(id)}">
      <td class="g">${esc(id)}</td>
      <td><input type="text" data-t="nom" value="${esc(t.nom)}" aria-label="Nom de la typologie ${esc(id)}"></td>
      <td><input type="number" min="1" max="7" step="1" data-t="principales" value="${t.principales}" style="max-width:70px" aria-label="Pièces principales"></td>
      <td><div class="puces-gt">${Object.entries(P).map(([pid, p]) => `<button type="button" class="puce-choix" data-tp="${esc(pid)}" aria-pressed="${t.pieces.includes(pid)}">${esc(p.court)}</button>`).join("")}</div></td>
      ${sys ? `<td><select data-ligne="${esc(id)}" aria-label="Ligne de l'avis technique">${opt("", "Automatique" + (auto ? ` : ${sys.lignes[auto.i].pieces_humides}${auto.approche ? " (approchée)" : ""}` : " : aucune"), choix == null)}${lignesAvis(t).map(x => opt(x.i, `${x.l.logement} ${x.l.pieces_humides}${x.l.variante ? " (" + x.l.variante + ")" : ""}`, Number(choix) === x.i)).join("")}</select></td>` : ""}
      <td><button type="button" class="bouton-icone petit" data-suppr-typo="${esc(id)}" aria-label="Supprimer la typologie ${esc(id)}" title="Supprimer">${CHARTE.ico("corbeille", 14)}</button></td></tr>`;
    }).join("")}</tbody>`;
    $("tabPieces").innerHTML = `<thead><tr><th>Pièce</th><th>Bouche</th>${APP_COLS.map(a => `<th class="c" title="${esc((P2.APPAREILS.find(x => x.id === a) || {}).nom || a)}">${esc(NOM_APP[a] || a)}</th>`).join("")}</tr></thead><tbody>${Object.entries(P).map(([pid, p]) => `<tr data-piece="${esc(pid)}">
      <td><input type="text" data-p="nom" value="${esc(p.nom)}" aria-label="Nom de la pièce"></td>
      <td><select data-p="vmc" aria-label="Bouche de ${esc(p.nom)}">${Object.entries(BOUCHES).map(([k, t]) => opt(k, t, p.vmc === k)).join("")}</select></td>
      ${APP_COLS.map(a => `<td class="c"><input type="number" min="0" step="1" data-app="${a}" value="${(p.appareils || {})[a] || 0}" style="width:52px" aria-label="${esc(a)} dans ${esc(p.nom)}"></td>`).join("")}</tr>`).join("")}</tbody>`;
  }
  $("tabTypologies").addEventListener("input", ev => {
    const tr = ev.target.closest("tr[data-typo]"); if (!tr) return;
    const t = projet.typologies[tr.dataset.typo], k = ev.target.dataset.t;
    if (!k) return;
    t[k] = ev.target.type === "number" ? Number(ev.target.value) : ev.target.value;
    recalculer();
  });
  $("tabTypologies").addEventListener("change", ev => {
    const s = ev.target.closest("[data-ligne]");
    if (s) { if (s.value === "") delete projet.hypotheses.vmc.lignes[s.dataset.ligne]; else projet.hypotheses.vmc.lignes[s.dataset.ligne] = Number(s.value); recalculer(); }
    if (ev.target.dataset.t === "principales") rendreTypologies();
  });
  $("tabTypologies").addEventListener("click", ev => {
    const b = ev.target.closest("[data-tp]"), tr = ev.target.closest("tr[data-typo]");
    if (b && tr) {
      const t = projet.typologies[tr.dataset.typo], pid = b.dataset.tp;
      t.pieces = t.pieces.includes(pid) ? t.pieces.filter(x => x !== pid) : [...t.pieces, pid];
      b.setAttribute("aria-pressed", t.pieces.includes(pid));
      recalculer(); rendreTypologies(); return;
    }
    const d = ev.target.closest("[data-suppr-typo]");
    if (d) {
      const id = d.dataset.supprTypo;
      const servie = projet.cages.some(c => Object.values(c.cellules).some(col => Object.values(col).some(L => L.some(r => r.typo === id))));
      if (servie) { message(`La typologie ${id} est employée dans la grille : retirez-la d'abord des cases.`); return; }
      delete projet.typologies[id]; rendreTypologies(); recalculer();
    }
  });
  $("bAjoutTypo").addEventListener("click", () => {
    let i = 1; while (projet.typologies["L" + i]) i++;
    projet.typologies["L" + i] = { nom: "Logement " + i, principales: 3, pieces: ["cuisine", "sdb", "wc"] };
    rendreTypologies(); recalculer();
  });
  $("tabPieces").addEventListener("change", ev => {
    const tr = ev.target.closest("tr[data-piece]"); if (!tr) return;
    const p = projet.pieces[tr.dataset.piece];
    if (ev.target.dataset.p) p[ev.target.dataset.p] = ev.target.value;
    if (ev.target.dataset.app) { p.appareils = p.appareils || {}; const v = Math.max(0, Math.round(Number(ev.target.value) || 0)); if (v) p.appareils[ev.target.dataset.app] = v; else delete p.appareils[ev.target.dataset.app]; }
    recalculer();
  });

  /* ------------------------------------------------------------------ grille étages × gaines */
  function rendreCages() {
    $("choixCage").innerHTML = projet.cages.map((c, i) => opt(i, c.nom, i === cageIdx)).join("");
    $("nomCage").value = cage().nom;
  }
  function resumeCase(L) {
    const P = projet.pieces;
    return L.map(r => `<span class="puce-case"><b>${esc(r.typo)}</b> ${esc((r.pieces || []).map(pid => (P[pid] || {}).court || pid).join("+") || "aucune pièce")}</span>`).join("");
  }
  function rendreGrille() {
    rendreCages();
    const c = cage(), n = c.etages.length;
    const rc = resCage();
    const tete = c.gaines.map(g => {
      const r = rc && rc.gaines.find(x => x.id === g.id);
      const v = r && r.reseaux.vmc;
      const choisi = sel && sel.type === "gaine" && sel.g === g.id;
      return `<th class="tete-gaine${choisi ? " choisi" : ""}" data-gaine="${esc(g.id)}" tabindex="0" title="Propriétés de la gaine ${esc(g.nom)}">Gaine ${esc(g.nom)}${g.devoiement && g.devoiement.vers ? ` <span class="badge ambre" title="Dévoyée">dév.</span>` : ""}<small>${v ? `${fmt(v.qmax)} m³/h · Ø ${fmt(v.d)}` : "&nbsp;"}</small></th>`;
    }).join("");
    const lignes = [];
    for (let e = n - 1; e >= 0; e--) {
      lignes.push(`<tr><th class="etage"><input type="text" value="${esc(c.etages[e])}" data-etage="${e}" aria-label="Nom de l'étage"><button type="button" class="bouton-icone petit" data-copier-etage="${e}" title="Recopier cet étage sur l'étage du dessus" aria-label="Recopier l'étage ${esc(c.etages[e])} sur l'étage du dessus"${e === n - 1 ? " disabled" : ""}>${CHARTE.ico("copier", 13)}</button></th>${c.gaines.map(g => {
        const L = ((c.cellules[g.id] || {})[e]) || [];
        const choisi = sel && sel.type === "case" && sel.g === g.id && sel.e === e;
        return `<td class="case-gt${choisi ? " choisi" : ""}${L.length ? "" : " vide-gt"}" data-g="${esc(g.id)}" data-e="${e}" tabindex="0">${resumeCase(L)}</td>`;
      }).join("")}</tr>`);
    }
    const pied = c.gaines.map(g => {
      const r = rc && rc.gaines.find(x => x.id === g.id);
      if (!r) return "<td></td>";
      const t = [];
      for (const k of ["eu", "ev", "ep"]) if (r.reseaux[k]) t.push(`${G.RESEAUX[k].court} ${r.reseaux[k].dn}`);
      if (r.reseaux.fumees) t.push(`FUM Ø ${fmt(r.reseaux.fumees.de)}`);
      if (r.encombrement) t.push(`<b>${fmt(r.encombrement.l)} × ${fmt(r.encombrement.p)}</b>`);
      return `<td class="pied-gt">${t.join("<br>")}</td>`;
    }).join("");
    $("grilleGT").innerHTML = `<thead><tr><th>Étage</th>${tete}</tr></thead><tbody>${lignes.join("")}</tbody><tfoot><tr><th>Pied</th>${pied}</tr></tfoot>`;
    rendrePanneau();
  }
  $("grilleGT").addEventListener("click", ev => {
    const cp = ev.target.closest("[data-copier-etage]");
    if (cp) {
      const c = cage(), e = Number(cp.dataset.copierEtage);
      if (e >= c.etages.length - 1) return;
      for (const g of c.gaines) { const col = c.cellules[g.id] = c.cellules[g.id] || {}; const L = col[e] || []; if (L.length) col[e + 1] = JSON.parse(JSON.stringify(L)); else delete col[e + 1]; }
      message(`${c.etages[e]} recopié sur ${c.etages[e + 1]}.`); recalculer(); return;
    }
    const th = ev.target.closest("[data-gaine]");
    if (th) { sel = { type: "gaine", g: th.dataset.gaine }; rendreGrille(); return; }
    const td = ev.target.closest("td[data-g]");
    if (td) { sel = { type: "case", g: td.dataset.g, e: Number(td.dataset.e) }; rendreGrille(); }
  });
  $("grilleGT").addEventListener("keydown", ev => { if ((ev.key === "Enter" || ev.key === " ") && ev.target.matches("td[data-g], th[data-gaine]")) { ev.preventDefault(); ev.target.click(); } });
  $("grilleGT").addEventListener("change", ev => {
    const i = ev.target.closest("[data-etage]");
    if (i) { cage().etages[Number(i.dataset.etage)] = i.value.trim() || ("Niveau " + i.dataset.etage); recalculer(); }
  });

  /* Étages : décaler les cases quand on en ajoute ou retire en bas. */
  function decaler(c, de) {
    for (const g of c.gaines) {
      const col = c.cellules[g.id] || {}, nouv = {};
      for (const [e, L] of Object.entries(col)) { const k = Number(e) + de; if (k >= 0) nouv[k] = L; }
      c.cellules[g.id] = nouv;
      if (g.devoiement && g.devoiement.vers) g.devoiement.etage = Math.max(0, Number(g.devoiement.etage || 0) + de);
    }
  }
  function nomEtageSuivant(nom, dessus) {
    const m = String(nom).match(/^R([+-])(\d+)$/i);
    if (!m) return dessus ? nom + " +1" : nom + " -1";
    const v = (m[1] === "-" ? -1 : 1) * Number(m[2]) + (dessus ? 1 : -1);
    return v < 0 ? "R-" + (-v) : "R+" + v;
  }
  $("bEtageHaut").addEventListener("click", () => { const c = cage(); c.etages.push(nomEtageSuivant(c.etages[c.etages.length - 1], true)); recalculer(); });
  $("bEtageBas").addEventListener("click", () => { const c = cage(); c.etages.unshift(nomEtageSuivant(c.etages[0], false)); decaler(c, 1); recalculer(); });
  $("bEtageMoins").addEventListener("click", () => {
    const c = cage();
    if (c.etages.length <= 1) return;
    const e = c.etages.length - 1;
    if (c.gaines.some(g => ((c.cellules[g.id] || {})[e] || []).length)) { message(`L'étage ${c.etages[e]} a des raccordements : videz ses cases d'abord.`); return; }
    c.etages.pop(); recalculer();
  });
  $("bGaine").addEventListener("click", () => {
    const c = cage();
    let i = c.gaines.length + 1; while (c.gaines.some(g => g.nom === String(i))) i++;
    const g = G.nouvelleGaine(String(i)); c.gaines.push(g); sel = { type: "gaine", g: g.id }; recalculer();
  });
  $("choixCage").addEventListener("change", ev => { cageIdx = Number(ev.target.value); sel = null; rendreGrille(); rendreResultats(); });
  $("nomCage").addEventListener("change", ev => { cage().nom = ev.target.value.trim() || cage().nom; recalculer(); });
  $("bCage").addEventListener("click", () => {
    const c = G.nouvelleCage(String.fromCharCode(65 + projet.cages.length));
    c.etages = cage().etages.slice();
    projet.cages.push(c); cageIdx = projet.cages.length - 1; sel = null; recalculer();
  });
  $("bSupprCage").addEventListener("click", () => {
    if (projet.cages.length <= 1) { message("Une cage au moins."); return; }
    if (!confirm(`Supprimer ${cage().nom} et toutes ses cases ?`)) return;
    projet.cages.splice(cageIdx, 1); cageIdx = 0; sel = null; recalculer();
  });

  /* ------------------------------------------------------------------ panneau de sélection */
  function optionsTypo(v) { return Object.entries(projet.typologies).map(([id, t]) => opt(id, `${id} : ${t.nom}`, id === v)).join(""); }
  function rendrePanneau() {
    const el = $("panneauGT"), c = cage();
    if (!sel) { el.innerHTML = `<div class="sel-bloc"><p class="vide">Cliquez une case de la grille pour y raccorder des logements, ou l'en-tête d'une gaine pour ses propriétés (dévoiement, dimensions prévues, descente EP et conduit de fumée s'ils passent dans les gaines).</p></div>`; return; }
    const g = c.gaines.find(x => x.id === sel.g);
    if (!g) { sel = null; return rendrePanneau(); }
    const r = resGaine(g.id);
    if (sel.type === "case") {
      const col = c.cellules[g.id] = c.cellules[g.id] || {};
      const L = col[sel.e] || [];
      const P = projet.pieces;
      const bouches = r && r.reseaux.vmc ? r.reseaux.vmc.bouches.filter(b => b.etage === sel.e) : [];
      el.innerHTML = `<div class="sel-bloc"><h3>Gaine ${esc(g.nom)} <span class="sel-de">${esc(c.etages[sel.e])}</span></h3>
        ${L.map((rc, i) => {
          const typo = projet.typologies[rc.typo] || { pieces: [] };
          const candidates = [...new Set([...typo.pieces, ...(rc.pieces || [])])];
          return `<div class="rc-bloc" data-rc="${i}">
            <div class="grid2"><div class="fld pleine"><label for="rcT${i}">Logement (typologie)</label><select id="rcT${i}" data-rc-typo="${i}">${optionsTypo(rc.typo)}</select></div></div>
            <span class="intitule">Pièces humides raccordées à cette gaine</span>
            <div class="puces-gt">${candidates.map(pid => `<button type="button" class="puce-choix" data-rc-piece="${esc(pid)}" aria-pressed="${(rc.pieces || []).includes(pid)}">${esc((P[pid] || {}).nom || pid)}</button>`).join("")}</div>
            <button type="button" class="btn sec petit" data-rc-suppr="${i}" data-ico="corbeille" style="margin-top:8px">Retirer ce logement</button>
          </div>`;
        }).join("")}
        <div class="actions-case">
          <button type="button" class="btn sec petit" id="bRcAjout" data-ico="plus">Logement</button>
          <button type="button" class="btn sec petit" id="bRcCopier" data-ico="copier" title="Même contenu sur tous les étages de cette gaine">Sur tous les étages</button>
          <button type="button" class="btn sec petit" id="bRcVider" data-ico="corbeille">Vider</button>
        </div></div>
        ${bouches.length ? `<div class="sel-bloc"><h3>Bouches de cet étage</h3><div class="tableau"><table class="res"><thead><tr><th>Bouche</th><th class="n">Qmin</th><th class="n">Qmf</th><th class="n">QMf</th><th class="n">Qdf</th></tr></thead><tbody>${bouches.map(b => `<tr><td title="${esc((b.colonne ? b.colonne + ", " : "") + (b.source || ""))}">${esc(b.typo)} ${esc((P[b.piece] || {}).court || b.nom)}</td><td class="n">${fmt(b.qmin)}</td><td class="n">${fmt(b.qmf)}</td><td class="n">${fmt(b.qMf)}</td><td class="n">${fmt(b.qdf, 1)}</td></tr>`).join("")}</tbody></table></div><p class="hint">m³/h ; Qdf = k QMf + (1 - k) Qmf avec k = ${fmt(r.reseaux.vmc.k, 1)} pour cette colonne (N = ${r.reseaux.vmc.N}).</p></div>` : ""}`;
      CHARTE.poserIcones(el);
      return;
    }
    // propriétés de la gaine
    const autres = c.gaines.filter(x => x.id !== g.id);
    const d = g.devoiement || {};
    const v = (o, k) => o && o[k] != null ? o[k] : "";
    const H = projet.hypotheses;
    el.innerHTML = `<div class="sel-bloc"><h3>Gaine ${esc(g.nom)} <span class="sel-de">propriétés</span></h3>
      <div class="grid2">
        <div class="fld"><label for="gNom">Nom</label><input type="text" id="gNom" data-gp="nom" value="${esc(g.nom)}"></div>
        <div class="fld"><label for="gDevV" data-aide="devoiement">Dévoyée vers</label><select id="gDevV" data-dev="vers">${opt("", "Pas de dévoiement", !d.vers)}${autres.map(x => opt(x.id, "Gaine " + x.nom, d.vers === x.id)).join("")}</select></div>
        <div class="fld"><label for="gDevE">À l'étage</label><select id="gDevE" data-dev="etage"${d.vers ? "" : " disabled"}>${c.etages.map((n, i) => opt(i, n, Number(d.etage || 0) === i)).join("")}</select></div>
        ${H.ep.dansGaine ? `<div class="fld"><label for="gEp" data-aide="ep">Toiture raccordée (EP)</label><div class="ligne"><input type="number" id="gEp" min="0" step="1" data-gp="ep" value="${esc(g.ep || "")}"><span class="unite">m²</span></div></div>` : ""}
        ${H.fumees.dansGaine ? `<div class="fld"><label for="gFum" data-aide="fumees">Fumées, Ø extérieur</label><div class="ligne"><input type="number" id="gFum" min="0" step="1" data-gp="fumees" value="${esc(g.fumees || "")}"><span class="unite">mm</span></div></div>` : ""}
        <div class="fld pleine"><label for="gDimL">Gaine prévue au plan, largeur × profondeur intérieures</label><div class="ligne"><input type="number" id="gDimL" min="0" step="10" data-gr="dimensions.l" value="${esc(v(g.dimensions, "l"))}"><span class="unite">×</span><input type="number" min="0" step="10" data-gr="dimensions.p" value="${esc(v(g.dimensions, "p"))}" aria-label="Profondeur prévue"><span class="unite">mm</span></div></div>
      </div>
      <button type="button" class="btn sec danger petit" id="bSupprGaine" style="margin-top:10px" data-ico="corbeille">Supprimer la gaine</button></div>
      ${r && r.presents.length ? `<div class="sel-bloc">${blocResultatGaine(r)}</div>` : ""}`;
    CHARTE.poserIcones(el); CHARTE.poserAides(el);
  }
  function blocResultatGaine(r) {
    const L = [];
    const R = r.reseaux;
    if (R.vmc) L.push(["VMC", `${fmt(R.vmc.qmax)} m³/h maxi, ${fmt(R.vmc.qmin)} mini, Ø ${fmt(R.vmc.d)} (N = ${R.vmc.N}, k = ${fmt(R.vmc.k, 1)})`]);
    for (const k of ["eu", "ev"]) if (R[k]) L.push([G.RESEAUX[k].nom, `DN ${R[k].dn}, ${R[k].n} appareils, Qww ${fmt(R[k].qww, 2)} l/s`]);
    if (R.ep) L.push(["Descente EP", `DN ${R.ep.dn || "-"}, ${fmt(R.ep.q, 2)} l/s`]);
    if (R.fumees) L.push(["Fumées", `Ø ${fmt(R.fumees.de)} (saisi)`]);
    if (r.devoyee) L.push(["Dévoiement", `vers la gaine ${r.devoyee.vers} à ${r.devoyee.etage} (${r.devoyee.position}) : y passe ${r.devoyee.transmet}`]);
    if (r.recoit) L.push(["Reçoit", r.recoit.replace(/^ ; reçoit /, "")]);
    const E = r.encombrement;
    return `<h3>Résultat</h3><dl class="det">${L.map(([a, b]) => `<dt>${esc(a)}</dt><dd>${esc(b)}</dd>`).join("")}${E ? `<dt>Encombrement</dt><dd><b>${fmt(E.l)} × ${fmt(E.p)} mm</b> intérieurs finis, conduits en biseau</dd>` : ""}${r.controleDim ? `<dt>Gaine prévue</dt><dd>${r.controleDim.ok ? "suffisante" : "<b>trop petite</b>"}</dd>` : ""}</dl>${E ? `<div class="plan-gt">${PL.planGaine(r, { largeur: 300 })}</div>` : ""}`;
  }
  $("panneauGT").addEventListener("click", ev => {
    const c = cage(); if (!sel) return;
    const col = c.cellules[sel.g] = c.cellules[sel.g] || {};
    if (sel.type === "case") {
      const L = col[sel.e] = col[sel.e] || [];
      const bp = ev.target.closest("[data-rc-piece]");
      if (bp) {
        const i = Number(bp.closest("[data-rc]").dataset.rc), rc = L[i], pid = bp.dataset.rcPiece;
        rc.pieces = (rc.pieces || []).includes(pid) ? rc.pieces.filter(x => x !== pid) : [...(rc.pieces || []), pid];
        recalculer(); return;
      }
      const bs = ev.target.closest("[data-rc-suppr]");
      if (bs) { L.splice(Number(bs.dataset.rcSuppr), 1); if (!L.length) delete col[sel.e]; recalculer(); return; }
      if (ev.target.closest("#bRcAjout")) {
        const t = Object.keys(projet.typologies)[0];
        L.push({ typo: t, pieces: (projet.typologies[t].pieces || []).slice(0, 1) }); recalculer(); return;
      }
      if (ev.target.closest("#bRcCopier")) {
        for (let e = 0; e < c.etages.length; e++) if (e !== sel.e) { if (L.length) col[e] = JSON.parse(JSON.stringify(L)); else delete col[e]; }
        message(`Case recopiée sur les ${c.etages.length - 1} autres étages de la gaine.`); recalculer(); return;
      }
      if (ev.target.closest("#bRcVider")) { delete col[sel.e]; recalculer(); return; }
    } else if (ev.target.closest("#bSupprGaine")) {
      const g = c.gaines.find(x => x.id === sel.g);
      if (!confirm(`Supprimer la gaine ${g.nom} et ses cases ?`)) return;
      c.gaines = c.gaines.filter(x => x.id !== sel.g); delete c.cellules[sel.g];
      for (const x of c.gaines) if (x.devoiement && x.devoiement.vers === sel.g) x.devoiement = null;
      sel = null; recalculer();
    }
  });
  $("panneauGT").addEventListener("change", ev => {
    const c = cage(); if (!sel) return;
    if (sel.type === "case") {
      const L = (c.cellules[sel.g] || {})[sel.e] || [];
      const t = ev.target.closest("[data-rc-typo]");
      if (t) { const rc = L[Number(t.dataset.rcTypo)]; rc.typo = t.value; const tp = projet.typologies[t.value]; rc.pieces = (rc.pieces || []).filter(pid => tp.pieces.includes(pid)); recalculer(); }
      return;
    }
    const g = c.gaines.find(x => x.id === sel.g);
    const gp = ev.target.dataset.gp, gr = ev.target.dataset.gr, dv = ev.target.dataset.dev;
    if (gp) g[gp] = gp === "nom" ? (ev.target.value.trim() || g.nom) : Number(ev.target.value) || 0;
    if (gr) { const [o, k] = gr.split("."); g[o] = g[o] || {}; g[o][k] = Number(ev.target.value) || 0; if (!g[o].l && !g[o].p) g[o] = null; }
    if (dv) { g.devoiement = g.devoiement || { vers: "", etage: 0 }; g.devoiement[dv] = dv === "etage" ? Number(ev.target.value) : ev.target.value; if (!g.devoiement.vers) g.devoiement = null; }
    recalculer();
  });

  /* ------------------------------------------------------------------ résultats */
  function cellule(r, k) {
    const x = r.reseaux[k];
    if (!x) return "";
    if (k === "vmc") return `${fmt(x.qmax)} / ${fmt(x.qmin)} m³/h<br>Ø ${fmt(x.d)}`;
    if (k === "eu" || k === "ev" || k === "ep") return `DN ${x.dn || "-"}`;
    if (k === "fumees") return `Ø ${fmt(x.de)}`;
    return "";
  }
  function rendreResultats() {
    if (!res) return;
    const c = cage(), rc = resCage();
    const toutes = res.cages.flatMap(x => x.gaines);
    const maxi = toutes.filter(g => g.encombrement).sort((a, b) => b.encombrement.surface - a.encombrement.surface)[0];
    $("chiffres").innerHTML = res.cages.map(x => `<div class="chiffre"><div class="val">${fmt(x.vmc.qmax)} <small>m³/h</small></div><div class="lib">${esc(x.nom)} : débit maximal VMC de l'installation (mini ${fmt(x.vmc.qmin)})</div></div>`).join("")
      + `<div class="chiffre"><div class="val">${toutes.length}</div><div class="lib">gaines calculées</div></div>`
      + (maxi ? `<div class="chiffre"><div class="val">${fmt(maxi.encombrement.l)} × ${fmt(maxi.encombrement.p)}</div><div class="lib">plus grande gaine (mm), gaine ${esc(maxi.nom)}</div></div>` : "");
    $("alertes").innerHTML = res.alertes.length ? res.alertes.map(a => `<li class="${a.niveau === "erreur" ? "haute" : "moyenne"}">${CHARTE.ico(a.niveau === "erreur" ? "echec" : "attention", 14)} ${esc(a.texte)}</li>`).join("")
      : `<li class="ok">${CHARTE.ico("succes", 14)} Aucune alerte : chaque réseau a trouvé son diamètre et chaque gaine prévue est assez grande.</li>`;
    const cols = G.ORDRE.filter(k => toutes.some(g => g.reseaux[k]));
    $("tabGaines").innerHTML = `<thead><tr><th>Cage</th><th class="g">Gaine</th>${cols.map(k => `<th>${esc(G.RESEAUX[k].court)}</th>`).join("")}<th class="g">Encombrement (mm)</th><th>Prévue</th></tr></thead><tbody>${res.cages.map(x => x.gaines.map(g => `<tr class="clic" data-voir="${esc(g.id)}" data-cage="${esc(x.id)}"><td>${esc(x.nom)}</td><td class="g">${esc(g.nom)}${g.devoyee ? `<br><small>dévoyée vers ${esc(g.devoyee.vers)} à ${esc(g.devoyee.etage)} (${esc(g.devoyee.transmet)})</small>` : ""}</td>${cols.map(k => `<td>${cellule(g, k)}</td>`).join("")}<td class="g">${g.encombrement ? `${fmt(g.encombrement.l)} × ${fmt(g.encombrement.p)}` : "-"}</td><td>${g.controleDim ? (g.controleDim.ok ? "suffisante" : `<span class="badge ko">trop petite</span>`) : ""}</td></tr>`).join("")).join("")}</tbody>`;
    $("schemaColonne").innerHTML = rc ? PL.schemaColonne(c, rc, projet) : "";
    $("titreSchema").textContent = c.nom;
    $("titrePlans").textContent = c.nom;
    const echPlans = rc ? PL.echelleCommune(rc.gaines, 300) : null;
    $("plansGT").innerHTML = rc ? rc.gaines.filter(g => g.encombrement).map(g => `<figure class="carte-plan${PL.largeurPlan(g, echPlans, 300) > 300 ? " large" : ""}">${PL.planGaine(g, { largeur: 300, titre: true, echelle: echPlans })}<figcaption><span>${g.conduits.map(x => esc(x.nom)).join(", ")}</span><button type="button" class="btn sec petit" data-png="${esc(g.id)}" title="Enregistrer ce plan en image PNG">PNG</button></figcaption></figure>`).join("") : "";
    $("titreMetre").textContent = c.nom;
    $("tabMetre").innerHTML = rc && rc.metre.length ? `<thead><tr><th>Réseau</th><th class="g">Diamètre ou tube</th><th class="n">Étages</th><th class="n">Longueur (m)</th></tr></thead><tbody>${rc.metre.map(m => `<tr><td>${esc(G.RESEAUX[m.reseau].nom)}</td><td class="g">${esc(m.nom)}</td><td class="n">${m.etages}</td><td class="n">${fmt(m.longueur, 1)}</td></tr>`).join("")}</tbody>` : "";
    $("detailVmc").innerHTML = rc ? rc.gaines.filter(g => g.reseaux.vmc).map(g => {
      const v = g.reseaux.vmc;
      return `<details><summary>Gaine ${esc(g.nom)} : ${fmt(v.qmax)} m³/h, Ø ${fmt(v.d)}, N = ${v.N}, k = ${fmt(v.k, 1)}</summary><div class="tableau"><table class="res"><thead><tr><th>Étage</th><th>Bouche</th><th class="n">Qmin</th><th class="n">Qmf</th><th class="n">QMf</th><th class="n">Qdf</th><th class="n">Fuite</th><th>Source</th></tr></thead><tbody>${v.bouches.map(b => `<tr><td>${esc(c.etages[b.etage])}</td><td>${esc(b.typo)} ${esc(b.nom)}${b.colonne ? ` (${esc(b.colonne)})` : ""}</td><td class="n">${fmt(b.qmin)}</td><td class="n">${fmt(b.qmf)}</td><td class="n">${fmt(b.qMf)}</td><td class="n">${fmt(b.qdf, 1)}</td><td class="n">${fmt(b.fuite, 1)}</td><td><small>${esc(b.source || "")}</small></td></tr>`).join("")}</tbody></table></div>
        <div class="tableau"><table class="res"><thead><tr><th>Section au niveau de</th><th class="n">Débit maxi (m³/h)</th><th class="n">Débit mini (m³/h)</th><th class="n">Ø (mm)</th></tr></thead><tbody>${v.sections.map(s => s ? `<tr><td>${esc(c.etages[s.etage])}</td><td class="n">${fmt(s.qmax, 1)}</td><td class="n">${fmt(s.qmin, 1)}</td><td class="n">${fmt(s.d)}</td></tr>` : "").reverse().join("")}</tbody></table></div></details>`;
    }).join("") : "";
    $("hypotheses").innerHTML = res.hypotheses.map(h => `<li>${esc(h)}</li>`).join("");
    $("controles").innerHTML = res.controles.map(h => `<li>${esc(h)}</li>`).join("");
  }
  /* Image PNG d'un dessin SVG : couleurs du thème remplacées par l'encre noire sur fond blanc,
     rendu trois fois plus fin que l'écran. */
  function enregistrerPng(svg, nom) {
    const s = svg.replace(/currentColor/g, "#222").replace(/var\(--papier,\s*#fff\)/g, "#fff");
    const m = s.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
    if (!m) return;
    const w = Number(m[1]), h = Number(m[2]), k = 3;
    const img = new Image();
    img.onload = () => {
      const cv = document.createElement("canvas"); cv.width = Math.round(w * k); cv.height = Math.round(h * k);
      const ctx = cv.getContext("2d");
      ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, cv.width, cv.height);
      ctx.drawImage(img, 0, 0, cv.width, cv.height);
      cv.toBlob(b => {
        const a = document.createElement("a");
        a.href = URL.createObjectURL(b); a.download = nom.replace(/[\\/:*?"<>|]+/g, "_") + ".png";
        a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
      }, "image/png");
    };
    img.onerror = () => message("Image impossible à produire dans ce navigateur.");
    img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(s);
  }
  const nomFichier = suite => [projet.affaire.projet, suite].filter(Boolean).join(" - ");
  $("plansGT").addEventListener("click", ev => {
    const b = ev.target.closest("[data-png]"); if (!b) return;
    const g = resGaine(b.dataset.png); if (!g) return;
    enregistrerPng(PL.planGaine(g, { largeur: 420, titre: true, encre: "#222" }), nomFichier(`${cage().nom} - gaine ${g.nom}`));
  });
  $("bPngSchema").addEventListener("click", () => {
    const rc = resCage(); if (!rc) return;
    enregistrerPng(PL.schemaColonne(cage(), rc, projet, { encre: "#222" }), nomFichier(`${cage().nom} - schéma de colonne`));
  });
  $("tabGaines").addEventListener("click", ev => {
    const tr = ev.target.closest("[data-voir]"); if (!tr) return;
    cageIdx = projet.cages.findIndex(x => x.id === tr.dataset.cage); sel = { type: "gaine", g: tr.dataset.voir };
    rendreGrille(); CHARTE.montrerOnglet("grille");
  });

  /* ------------------------------------------------------------------ calcul */
  function recalculer(garder = true) {
    try { res = G.calculer(projet); }
    catch (e) { res = null; console.error(e); message("Calcul impossible : " + e.message); }
    if (garder) memoriser();
    rendreGrille();
    rendreResultats();
    rendreReunion();
    if (res) {
      const nErr = res.alertes.filter(a => a.niveau === "erreur").length, nAtt = res.alertes.length - nErr;
      const tot = res.cages.reduce((s, c) => s + c.vmc.qmax, 0);
      CHARTE.resume([
        { etat: nErr ? "ko" : "ok", texte: nErr ? `${nErr} erreur${nErr > 1 ? "s" : ""}` : "Calcul complet", ico: nErr ? "echec" : "succes" },
        ...(nAtt ? [{ etat: "ambre", texte: `${nAtt} alerte${nAtt > 1 ? "s" : ""}`, ico: "attention" }] : []),
        { etat: "attente", texte: `VMC ${fmt(tot)} m³/h`, ico: "jauge", titre: "Débit maximal foisonné de l'installation, fuites comprises" }
      ]);
    }
  }

  /* ------------------------------------------------------------------ projet, fichiers */
  function installer(p) {
    projet = G.completer(JSON.parse(JSON.stringify(p)));
    cageIdx = 0; sel = null;
    initAffaire(); rendreHypotheses(); rendreTypologies(); recalculer();
  }
  $("bExemple").addEventListener("click", () => { installer(G.exemple()); message("Exemple chargé : cage A de l'affaire de contrôle de l'ancien Excel."); });
  $("bNouveau").addEventListener("click", () => { if (confirm("Repartir d'un projet vide ?")) installer(G.nouveauProjet()); });
  $("bEnregistrer").addEventListener("click", () => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([JSON.stringify(projet, null, 1)], { type: "application/json" }));
    a.download = ((projet.affaire.projet || "gaines techniques") + ".json").replace(/[\\/:*?"<>|]+/g, "_");
    a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  });
  $("bOuvrir").addEventListener("click", () => $("fichier").click());
  $("fichier").addEventListener("change", async ev => {
    const f = ev.target.files[0]; if (!f) return;
    try { const p = JSON.parse(await f.text()); if (!p || !Array.isArray(p.cages)) throw new Error("ce fichier n'est pas un projet de la calculette"); installer(p); message("Projet ouvert."); }
    catch (e) { message("Ouverture impossible : " + e.message); }
    ev.target.value = "";
  });
  function initAffaire() {
    NB.affaireParDefaut(projet.affaire);
    NB.formulaireAffaire($("formAffaire"), projet.affaire, () => memoriser());
  }

  /* ------------------------------------------------------------------ note de calcul */
  /* Plans d'une cage dans la note ou le rapport, tous à la même échelle : trois par figure ; une
     gaine plus large que sa case a sa figure, à la même échelle. */
  function figuresPlans(n, plans) {
    const B = 260, tot = 3 * B + 20, ech = PL.echelleCommune(plans, B);
    const lots = []; let lot = [];
    for (const g of plans) {
      if (PL.largeurPlan(g, ech, B) > B) { if (lot.length) lots.push(lot); lots.push([g]); lot = []; }
      else { lot.push(g); if (lot.length === 3) { lots.push(lot); lot = []; } }
    }
    if (lot.length) lots.push(lot);
    for (const L of lots) {
      const W = PL.largeurPlan(L[0], ech, B);
      const dessin = g => PL.planGaine(g, { largeur: B, titre: true, encre: "#333", echelle: ech });
      n.figureSvg(L.length === 1 && W > B
        ? `<div style="width:${Math.min(100, W / tot * 100).toFixed(1)}%">${dessin(L[0])}</div>`
        : `<div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;align-items:start">${L.map(g => `<div>${dessin(g)}</div>`).join("")}</div>`,
        `${L.length > 1 ? `Gaines ${L.map(g => g.nom).join(", ")}` : `Gaine ${L[0].nom}`} : vues en plan à la même échelle, cotes intérieures finies en mm, face d'accès en magenta, isolant hachuré, conduits en biseau, axes des piquages en tirets`);
    }
  }
  function construireNote() {
    const a = NB.affaireParDefaut(projet.affaire);
    const n = new NoteB27(a, "Dimensionnement des gaines techniques des logements", "gaines techniques");
    const H = projet.hypotheses, r = res;
    const remis = NB.remis;
    n.titre1("Objet");
    n.para(`La présente note dimensionne les gaines techniques des logements de l'opération : débits et diamètres de chaque réseau qui y passe (VMC, chutes d'eaux usées et d'eaux vannes${H.ep.dansGaine ? ", descentes d'eaux pluviales" : ""}${H.fumees.dansGaine ? ", conduits de fumée" : ""}) et encombrement intérieur minimal de chaque gaine, avec son plan. Les colonnes d'eau et de chauffage, le gaz et l'électricité, en gaine palière, n'en font pas partie.`);
    n.chiffresCles([...r.cages.map(c => [fmt(c.vmc.qmax), "m³/h", `${c.nom} : débit maximal VMC de l'installation`]), [String(r.cages.reduce((s, c) => s + c.gaines.length, 0)), "gaines", "calculées"]].slice(0, 4));
    n.titre1("Hypothèses");
    n.puces(r.hypotheses.map(remis));
    n.titre2("Typologies de logement");
    n.tableau(["Code", "Typologie", "Pièces principales", "Pièces humides"], Object.entries(projet.typologies).map(([id, t]) => [id, t.nom, String(t.principales), t.pieces.map(pid => (projet.pieces[pid] || {}).nom || pid).join(", ")]), { droite: [2] });
    n.titre2("Équipement des pièces humides");
    n.tableau(["Pièce", "Bouche", "Appareils"], Object.values(projet.pieces).map(p => [p.nom, BOUCHES[p.vmc] || p.vmc, Object.entries(p.appareils || {}).map(([k, v]) => `${v} ${((P2.APPAREILS.find(x => x.id === k)) || {}).nom || k}`).join(", ")]));
    for (const c of projet.cages) {
      const rc = r.cages.find(x => x.id === c.id);
      if (!rc) continue;
      n.titre1(c.nom, true);
      n.titre2("Schéma de colonne");
      n.figureSvg(PL.schemaColonne(c, rc, projet, { encre: "#333", largeurMax: Math.max(56, Math.min(96, Math.floor(560 / Math.max(1, c.gaines.length)))) }), `${c.nom} : étages en lignes, gaines en colonnes de largeur représentative (pas à l'échelle) ; réseaux en unifilaire, piquages à chaque niveau ; en tête, débit maximal VMC et diamètre ; en pied, diamètres et encombrement`);
      n.titre2("Résultats par gaine");
      const cols = G.ORDRE.filter(k => rc.gaines.some(g => g.reseaux[k]));
      n.tableau(["Gaine", ...cols.map(k => G.RESEAUX[k].court), "Encombrement (mm)"], rc.gaines.map(g => [g.nom, ...cols.map(k => cellule(g, k).replace(/<br>/g, " ").replace(/<[^>]+>/g, "").replace(/(DN|Ø) /g, "$1 ")), g.encombrement ? `${fmt(g.encombrement.l)} × ${fmt(g.encombrement.p)}` : "-"]));
      if (rc.gaines.some(g => g.reseaux.vmc)) {
        n.titre2("VMC : débits par colonne");
        n.tableau(["Gaine", "Bouches", "N", "k", "Débit maxi (m³/h)", "Débit mini (m³/h)", "Ø (mm)"], rc.gaines.filter(g => g.reseaux.vmc).map(g => { const v = g.reseaux.vmc; return [g.nom, String(v.bouches.length), String(v.N), fmt(v.k, 1), fmt(v.qmax, 1), fmt(v.qmin, 1), fmt(v.d)]; }), { droite: [1, 2, 3, 4, 5, 6] });
        n.note(remis("Débit maximal : somme des débits foisonnés Qdf = k QMf + (1 - k) Qmf des bouches de la colonne et de leurs fuites ; débit minimal : somme des débits minimaux et des fuites. Diamètre de la partie verticale par le tableau 1 du NF DTU 68.3 P1-1-2."));
      }
      const plans = rc.gaines.filter(g => g.encombrement);
      if (plans.length) {
        n.titre2("Encombrement et plans des gaines");
        n.tableau(["Gaine", "Conduits", "Encombrement (mm)", "Gaine prévue"], plans.map(g => [g.nom, g.conduits.map(x => x.nom).join(", "), `${fmt(g.encombrement.l)} × ${fmt(g.encombrement.p)}`, g.controleDim ? `${fmt(g.controleDim.l)} × ${fmt(g.controleDim.p)} : ${g.controleDim.ok ? "suffisante" : "trop petite"}` : "-"]));
        // trois plans par figure, à la même échelle d'affichage que dans la page
        figuresPlans(n, plans);
      }
      if (rc.metre.length) {
        n.titre2("Métré");
        n.tableau(["Réseau", "Diamètre ou tube", "Étages", "Longueur (m)"], rc.metre.map(m => [G.RESEAUX[m.reseau].nom, m.nom, String(m.etages), fmt(m.longueur, 1)]), { droite: [2, 3] });
        n.note(`Longueurs verticales dans les gaines : étages traversés multipliés par la hauteur d'étage de ${fmt(Number(projet.hypotheses.batiment.hauteurEtage) || 2.8, 2)} m. Hors parcours horizontaux (dévoiements, collecteurs, raccordements aux logements) et hors traversée de toiture.`);
      }
    }
    n.titre1("Contrôles et prescriptions", true);
    if (r.alertes.length) n.puces(r.alertes.map(x => (x.niveau === "erreur" ? "**À corriger** : " : "**À vérifier** : ") + x.texte));
    else n.encadre("Chaque réseau a trouvé son diamètre et chaque gaine prévue au plan est assez grande pour ce qu'elle contient.", "Conclusion", "ok");
    n.puces(r.controles);
    n.titre1("Sources");
    n.puces(SOURCES.map(s => `${s[0]} : ${s[1]}`));
    return n;
  }
  $("bNote").addEventListener("click", () => { if (!res) { message("Rien à mettre dans la note."); return; } construireNote().ouvrir(); });

  /* ------------------------------------------------------------------ rapport pour l'architecte
     Ce que l'architecte reporte sur ses plans : dimensions intérieures finies de chaque gaine, face
     d'accès, plans cotés et schéma de colonne. Les débits et les diamètres restent dans la note de
     calcul ; les trappes ne sont pas traitées par l'outil. */
  function construireRapport() {
    const a = NB.affaireParDefaut(projet.affaire);
    const n = new NoteB27(a, "Gaines techniques des logements : réservations à reporter sur les plans", "réservations des gaines techniques");
    n.numero = ""; n.doctype = "NOTE TECHNIQUE";
    const H = projet.hypotheses, E = H.encombrement, r = res;
    const toutes = r.cages.flatMap(c => c.gaines).filter(g => g.encombrement);
    const maxi = toutes.slice().sort((x, y) => y.encombrement.surface - x.encombrement.surface)[0];
    n.titre1("Objet");
    n.para(`Cette note donne les gaines techniques des logements à réserver sur les plans${a.phase ? `, au stade ${a.phase}` : ""} : dimensions intérieures de chaque gaine et face d'accès, avec le plan coté de chaque gaine et le schéma de colonne de chaque cage.`);
    n.para("Les dimensions sont intérieures et finies : isolant et jeux de pose compris, parois de la gaine en plus. Ce sont des minimums : une gaine plus petite ne reçoit pas ses réseaux avec la place de leurs piquages.");
    n.chiffresCles([
      [String(toutes.length), toutes.length > 1 ? "gaines" : "gaine", "à réserver sur les plans"],
      ...(maxi ? [[`${fmt(maxi.encombrement.l)} × ${fmt(maxi.encombrement.p)}`, "mm", `plus grande gaine : gaine ${maxi.nom}`]] : [])
    ]);
    n.encadre("Pour chaque gaine : ses dimensions intérieures (largeur le long de la face d'accès × profondeur) et sa face d'accès, en magenta sur les plans. Les conduits y sont rangés en biseau, chacun décalé de ses voisins, pour que leurs piquages partent de part et d'autre. Colonnes d'eau et de chauffage, gaz et électricité passent en gaine palière ; les trappes ne sont pas traitées ici.", "À reporter sur les plans", "info");
    const erreurs = r.alertes.filter(x => x.niveau === "erreur");
    if (erreurs.length) n.encadre(erreurs.map(x => x.texte).join(" "), "À régler avant de reporter", "info");
    for (const c of projet.cages) {
      const rc = r.cages.find(x => x.id === c.id);
      if (!rc) continue;
      const plans = rc.gaines.filter(g => g.encombrement);
      if (!plans.length) continue;
      n.titre1(c.nom, true);
      n.titre2("Dimensions des gaines");
      // la colonne de la gaine dessinée n'apparaît que si l'architecte en a donné au moins une
      const dessinees = plans.some(g => g.controleDim);
      n.tableau(["Gaine", "Dimensions intérieures (mm)", "Réseaux", ...(dessinees ? ["Gaine dessinée"] : [])], plans.map(g => [
        g.nom, `${fmt(g.encombrement.l)} × ${fmt(g.encombrement.p)}`,
        G.ORDRE.filter(k => g.reseaux[k]).map(k => G.RESEAUX[k].court).join(", "),
        ...(dessinees ? [g.controleDim ? `${fmt(g.controleDim.l)} × ${fmt(g.controleDim.p)} : ${g.controleDim.ok ? "suffisante" : "**trop petite**"}` : "-"] : [])
      ]));
      n.titre2("Plans des gaines");
      figuresPlans(n, plans);
      n.titre2("Schéma de colonne");
      n.figureSvg(PL.schemaColonne(c, rc, projet, { encre: "#333", largeurMax: Math.max(56, Math.min(96, Math.floor(560 / Math.max(1, c.gaines.length)))) }), `${c.nom} : une colonne par gaine, largeur représentative de son encombrement (pas à l'échelle), réseaux en unifilaire, piquages à chaque niveau`);
    }
    n.titre1("Prescriptions", true);
    n.puces(r.controles);
    n.titre1("Hypothèses");
    const fam = (DON.FAMILLES[H.batiment.famille] || {}).nom;
    n.puces([
      `Conduits rangés en biseau : chacun décalé de ses voisins en largeur et en profondeur, son axe à ${fmt(E.biseau)} mm au moins du bord de chaque voisin, pour que ses piquages partent de part et d'autre ; ${fmt(E.ecart)} mm entre conduits, ${fmt(E.jeu)} mm aux parois. Valeurs de l'outil, aucun texte ne les fixe.`,
      `Isolants comptés dans les dimensions : conduit VMC ${fmt(E.isolantVmc)} mm, chutes et descente EP ${fmt(Number(E.isolantChutes) || 0)} mm.`,
      H.ep.dansGaine ? "Descentes EP dans les gaines de logement." : "Descentes EP hors des gaines de logement.",
      H.fumees.dansGaine ? "Conduits de fumée des chaudières individuelles dans les gaines de logement." : "Pas de conduit de fumée dans les gaines de logement.",
      "Colonnes d'eau froide, d'eau chaude et de chauffage, gaz et électricité : en gaine palière, hors de cette note.",
      ...(fam ? [`Bâtiment d'habitation de la ${fam} (arrêté du 31 janvier 1986 modifié).`] : []),
      "Débits, diamètres et métrés : voir la note de calcul des gaines techniques."
    ]);
    n.titre1("Sources");
    n.puces([
      "NF DTU 68.3 P1-1-2 (juin 2013) : tableau 1, diamètre du conduit vertical ; § 7.4.5.3 fixation à chaque étage",
      "NF DTU 60.11 P2 (août 2013) : § 6.2, chute à diamètre constant",
      "NF DTU 60.33 P1-1 (octobre 2007) : § 4.3.2.2, chutes en PVC dans une gaine sans accès ; NF DTU 60.2 P1-1 (octobre 2007) : § 5.3.2.2, chutes en fonte",
      "Arrêté du 31 janvier 1986 modifié : art. 47 et 48, coffrages et gaines"
    ]);
    return n;
  }
  for (const id of ["bRapport", "bRapport2"]) $(id).addEventListener("click", () => {
    if (!res || !res.cages.some(c => c.gaines.some(g => g.encombrement))) { message("Aucune gaine calculée : rien à mettre dans le rapport."); return; }
    construireRapport().ouvrir();
  });

  function synthese() {
    if (!res) return "";
    const L = [`Gaines techniques des logements : ${projet.affaire.projet || "projet"}`];
    for (const c of res.cages) {
      L.push("", `${c.nom} : VMC ${fmt(c.vmc.qmax)} m³/h au débit maximal, ${fmt(c.vmc.qmin)} m³/h au débit minimal`);
      for (const g of c.gaines) {
        const t = G.ORDRE.filter(k => g.reseaux[k]).map(k => `${G.RESEAUX[k].court} ${cellule(g, k).replace(/<br>/g, " ").replace(/<[^>]+>/g, "")}`);
        L.push(`- Gaine ${g.nom} : ${t.join(" ; ") || "vide"}${g.encombrement ? ` ; encombrement ${fmt(g.encombrement.l)} × ${fmt(g.encombrement.p)} mm` : ""}${g.devoyee ? ` ; dévoyée vers la gaine ${g.devoyee.vers} à ${g.devoyee.etage} (${g.devoyee.transmet})` : ""}${g.controleDim && !g.controleDim.ok ? ` ; gaine prévue ${fmt(g.controleDim.l)} × ${fmt(g.controleDim.p)} mm trop petite` : ""}`);
      }
    }
    if (res.alertes.length) L.push("", "Alertes :", ...res.alertes.map(a => "- " + a.texte));
    return L.join("\n");
  }

  /* ------------------------------------------------------------------ à propos, aides */
  const SOURCES = [
    ["Arrêté du 24 mars 1982 modifié", "aération des logements, art. 3 et 4 (débits par pièce de service)"],
    ["NF DTU 68.3 P1-1-1 (juin 2013)", "§ 5.1.8 foisonnement, § 5.1.9 fuites"],
    ["NF DTU 68.3 P1-1-2 (juin 2013)", "VMC autoréglable : § 5.1.4 à 5.1.7, tableau 1 des conduits circulaires, § 7.4.5 conduit collecteur vertical"],
    ["CPT VMC Hygro / habitat collectif (cahier du CSTB 3827_V1, juillet 2024)", "§ 3.3.2 à 3.3.4 : débits minimal et maximal de l'installation, foisonnement, fuites"],
    ["Avis techniques de VMC hygroréglable collective", "débits de dimensionnement par bouche relevés dans leur annexe (liste dans le choix de l'avis)"],
    ["NF DTU 60.11 P2 (août 2013)", "chutes d'eaux usées et d'eaux vannes (moteur de la Calculette Eau usée)"],
    ["NF DTU 60.11 P3 (août 2013)", "descentes d'eaux pluviales, quand elles passent dans les gaines (moteur de la Calculette Eaux pluviales)"],
    ["NF DTU 60.33 P1-1 et NF DTU 60.2 P1-1 (octobre 2007)", "chutes dans une gaine sans accès : PVC collé et manchons de dilatation (§ 4.3.2.2), fonte (§ 5.3.2.2)"],
    ["Arrêté du 31 janvier 1986 modifié", "protection contre l'incendie des bâtiments d'habitation, art. 47 et 48 (coffrages et gaines)"]
  ];
  const APROPOS = {
    versions: [{ v: "5", date: "2026-12-14", titre: "Passage jour / nuit animé",
        texte: "Le passage du thème clair au thème sombre s'ouvre en cercle depuis le bouton et le soleil et la lune se remplacent, comme dans la Bible technique. Le choix est désormais commun à tous les outils." },
      { v: "4", date: "2026-12-14", titre: "Boutons en icônes",
        texte: "En haut de la page, Ouvrir, Enregistrer, Synthèse et Note de calcul ne montrent plus que leur icône (le nom s'affiche au survol), le pilotage par une IA a sa propre icône, dont la couleur et la pastille disent l'état, et les boutons ne tournent plus au survol." },
      { v: "3", date: "2026-12-05", titre: "Recentrée sur la gaine de logement", texte: "La gaine de logement ne porte plus que la VMC et les chutes EU et EV, et en option la descente EP et le conduit de fumée ; colonnes d'eau et de chauffage, gaz et électricité restent en gaine palière, hors de l'outil ; les trappes sortent de l'outil. Conduits rangés en biseau pour que les piquages partent de part et d'autre. Mode réunion : une gaine type en quelques clics, dimensions et plan tout de suite, contrôle de la gaine proposée par l'architecte." },
      { v: "2", date: "2026-12-05", titre: "Pour l'architecte", texte: "Gaines en compartiments (fluides, gaz, électricité, courants faibles), dimensions intérieures finies isolants compris, face d'accès en magenta avec trappes et portes cotées, tableau des accès, colonnes d'eau et de chauffage portées par la gaine choisie, schéma de colonne en unifilaire avec piquages, images PNG et rapport pour l'architecte." },
      { v: "1", date: "2026-12-04", titre: "Première version", texte: "Remplace la calculette Excel de schéma de colonne (version 3.06 de 2011) : grille étages × gaines, tous les réseaux d'une gaine de logement, VMC autoréglable ou hygroréglable selon l'avis technique choisi, encombrement et plan de chaque gaine, note de calcul et pilotage par une IA." }],
    outil: [["Calcul", "dans le navigateur, rien n'est envoyé"], ["Avis techniques relevés", String((G.avisTechniques().liste || []).length)]],
    methode: `<p>Mode réunion : une gaine type, mêmes logements et pièces humides raccordés à chacun de ses étages, calculée avec les hypothèses du projet ; la gaine proposée par l'architecte est contrôlée dans un sens ou dans l'autre.</p><p>Projet : chaque case de la grille raccorde à la gaine les pièces humides d'un logement. Les charges se cumulent étage par étage vers l'extrémité de chaque réseau : vers le haut pour la VMC, vers le bas pour les chutes et la descente EP. Une gaine dévoyée rejoint une autre gaine à l'étage choisi, chaque réseau dans son sens d'écoulement : chutes et descente EP si elle est au-dessus de cet étage, VMC si elle est au-dessous ; les dévoiements peuvent s'enchaîner.</p><p>VMC : débit de dimensionnement de chaque bouche (arrêté de 1982 en autoréglable, annexe de l'avis technique en hygroréglable), foisonnement colonne par colonne (k selon le nombre de bouches concernées, 1 sur une colonne qui dessert un appareil à gaz), fuites de 12 % ou 5 %, diamètre de la partie verticale par le tableau 1 du NF DTU 68.3 P1-1-2. Chutes EU et EV : NF DTU 60.11 P2, diamètre constant calculé au pied. Descente EP (en option) : NF DTU 60.11 P3. Conduit de fumée (en option) : diamètre saisi.</p><p>Encombrement : conduits rangés en biseau, chacun décalé de ses voisins en largeur et en profondeur ; l'axe de chaque conduit passe au jeu en biseau du bord de ses voisins, pour que ses piquages partent de part et d'autre sans buter sur la colonne d'un autre réseau. Tous les ordres sont essayés, la plus petite surface est retenue dans les limites saisies. Dimensions intérieures finies, isolant VMC compris. Colonnes d'eau et de chauffage, gaz, électricité et trappes : hors de l'outil.</p><p>Points douteux relevés dans les avis techniques : ${esc((G.avisTechniques().liste || []).map(a => `${a.reference} : ${(a.doutes || []).length}`).join(" ; "))}. Le détail est dans les relevés du projet (docs/releves).</p>`,
    sources: SOURCES
  };
  const AIDES_PAGE = {
    systeme: ["Système de VMC", "<p>Autoréglable : débits de l'arrêté du 24 mars 1982, art. 3 ; bouche de cuisine bi-débit temporisée au débit minimal de l'art. 4.</p><p>Hygroréglable : débits de dimensionnement par bouche donnés en annexe de l'avis technique de la gamme, selon le logement et ses pièces humides, calculés selon le CPT VMC Hygro / habitat collectif (cahier du CSTB 3827_V1).</p>"],
    fuites: ["Fuites du réseau", "<p>12 % du débit foisonné de chaque bouche ; 5 % avec des accessoires à joints de classe C au moins sur tout le réseau (NF DTU 68.3 P1-1-2 § 5.1.5.1 ; CPT 3827_V1 § 3.3.4.1).</p>"],
    cellier: ["Cellier", "<p>L'arrêté de 1982 ne fixe pas de débit pour un cellier : débit à saisir.</p>"],
    ecart: ["Écart et jeu", "<p>Aucun texte trouvé ne fixe l'écart entre les conduits d'une gaine ni le jeu aux parois : valeurs par défaut de l'outil, à confirmer par l'équipe. Les conduits de VMC ne doivent pas toucher les autres conduits (NF DTU 68.3 P1-1-2 § 7.4.5.1).</p>"],
    biseau: ["Jeu en biseau", "<p>Les conduits sont rangés en biseau : chacun décalé de ses voisins en largeur et en profondeur, pour que ses piquages partent à droite et à gauche sans buter sur la colonne d'un autre réseau. Le jeu en biseau est la place laissée entre l'axe d'un conduit, là où partent ses piquages, et le bord de chacun de ses voisins.</p><p>50 mm par défaut : un piquage DN 50 passe avec 25 mm de jeu ; il faut 75 mm pour qu'un piquage DN 100 garde le même jeu. Aucun texte lu ne chiffre cette place : valeur de l'outil, à confirmer. Plus ce jeu est grand, plus la gaine grandit, dans les deux sens.</p>"],
    isolantChutes: ["Isolant des chutes et de l'EP", "<p>Épaisseur d'isolant (phonique ou anti-condensation) ajoutée de chaque côté des chutes EU et EV et de la descente EP, comptée dans les dimensions et hachurée sur les plans. 0 par défaut : à saisir selon l'isolant prescrit au projet.</p>"],
    isolantVmc: ["Isolant VMC", "<p>Aucun texte n'impose d'isoler le collecteur VMC dans une gaine en volume chauffé : le NF DTU 68.3 P1-1-2 (§ 7.6.2.1) ne l'impose que hors volume chauffé, en maison individuelle. L'outil le compte par défaut (25 mm) pour que la place donnée à l'architecte soit définitive ; 0 si le projet ne l'isole pas.</p>"],
    ep: ["Eaux pluviales", "<p>Surface de toiture raccordée à la descente qui passe dans cette gaine : débit = intensité × surface, diamètre par le tableau 3 du NF DTU 60.11 P3. Seulement si les descentes EP passent dans les gaines de logement (hypothèses du projet).</p>"],
    fumees: ["Conduit de fumée", "<p>Diamètre extérieur du conduit d'évacuation des produits de combustion des chaudières individuelles, donné par le fabricant ou le lot chauffage. Seulement si les conduits de fumée passent dans les gaines de logement (hypothèses du projet).</p>"],
    devoiement: ["Dévoiement", "<p>La gaine rejoint la gaine choisie à cet étage, chaque réseau dans son sens d'écoulement. Gaine dévoyée au-dessus de cet étage (ses logements sont plus haut) : ses chutes et sa descente EP passent dans la gaine d'arrivée et descendent avec elle ; sa VMC continue seule jusqu'en toiture. Gaine dévoyée au-dessous (ses logements sont plus bas, par exemple pour rejoindre un caisson) : sa VMC passe dans la gaine d'arrivée et monte avec elle ; ses chutes restent dans la gaine. Une gaine raccordée de part et d'autre de l'étage du dévoiement est refusée. Chaque colonne VMC garde son propre coefficient de foisonnement (CPT 3827_V1 § 3.3.3.1.3).</p>"],
    etagesReunion: ["Étages desservis", "<p>Nombre d'étages où la gaine reçoit les mêmes raccordements. La VMC se cumule vers le haut, les chutes vers le bas : la gaine est dimensionnée pour l'ensemble.</p>"],
    proposee: ["Gaine proposée par l'architecte", "<p>Dimensions intérieures que propose l'architecte : l'outil dit si elle reçoit les conduits avec leur jeu en biseau, dans un sens ou dans l'autre. Laisser vide pour ne rien contrôler.</p>"]
  };

  /* ------------------------------------------------------------------ mode réunion
     Une gaine type en quelques clics : étages desservis, logements et pièces humides raccordés à
     chaque étage, avec les hypothèses du projet ; dimensions, plan et contrôle de la gaine que
     propose l'architecte tout de suite. Saisie gardée dans le projet (projet.reunion). */
  let resReunion = null;
  function reunion() {
    const R = projet.reunion, ids = Object.keys(projet.typologies);
    if (!Array.isArray(R.raccordements) || !R.raccordements.length) R.raccordements = [{ typo: ids[0], pieces: (projet.typologies[ids[0]] || { pieces: [] }).pieces.slice() }];
    for (const rc of R.raccordements) if (!projet.typologies[rc.typo]) { rc.typo = ids[0]; rc.pieces = (projet.typologies[ids[0]] || { pieces: [] }).pieces.slice(); }
    return R;
  }
  function phraseReunion(g) {
    const E = g.encombrement;
    return `Gaine de ${fmt(E.l)} × ${fmt(E.p)} mm intérieurs finis (${g.conduits.map(c => c.nom).join(", ")}), conduits en biseau avec la place de leurs piquages, isolants compris.`;
  }
  function rendreReunion() {
    if (!$("reunionSaisie")) return;
    const R = reunion(), H = projet.hypotheses, P = projet.pieces, A = G.avisTechniques().liste || [];
    try { resReunion = G.gaineType(projet, R); } catch (e) { resReunion = null; console.error(e); }
    const prop = R.proposee || {};
    $("reunionSaisie").innerHTML = `<div class="grid2">
        <div class="fld"><label for="rEtages" data-aide="etagesReunion">Étages desservis</label><input type="number" id="rEtages" min="1" max="60" step="1" data-r="etages" value="${esc(R.etages)}"></div>
        <div class="fld"><label for="rVmc" data-aide="systeme">VMC</label><select id="rVmc" data-h="vmc.systeme">${opt("autoreglable", "Autoréglable", H.vmc.systeme !== "avis")}${opt("avis", "Hygroréglable", H.vmc.systeme === "avis")}</select></div>
        ${H.vmc.systeme === "avis" ? `<div class="fld pleine"><label for="rAvis">Avis technique</label><select id="rAvis" data-h="vmc.avis">${opt("", "Choisir un avis technique", !H.vmc.avis)}${A.map(x => opt(x.fichier, `${x.procede} (ATec ${x.reference})`, x.fichier === H.vmc.avis)).join("")}</select></div>` : ""}
      </div>
      <span class="intitule-gt">Raccordés à chaque étage</span>
      ${R.raccordements.map((rc, i) => {
        const typo = projet.typologies[rc.typo] || { pieces: [] };
        return `<div class="rc-bloc" data-rr="${i}">
          <div class="grid2"><div class="fld pleine"><label for="rrT${i}">Logement</label><select id="rrT${i}" data-rr-typo="${i}">${optionsTypo(rc.typo)}</select></div></div>
          <span class="intitule">Pièces humides raccordées à la gaine</span>
          <div class="puces-gt">${typo.pieces.map(pid => `<button type="button" class="puce-choix" data-rr-piece="${esc(pid)}" aria-pressed="${(rc.pieces || []).includes(pid)}">${esc((P[pid] || {}).nom || pid)}</button>`).join("")}</div>
          ${R.raccordements.length > 1 ? `<button type="button" class="btn sec petit" data-rr-suppr="${i}" data-ico="corbeille" style="margin-top:6px">Retirer ce logement</button>` : ""}
        </div>`;
      }).join("")}
      <div class="actions-case"><button type="button" class="btn sec petit" id="bRrAjout" data-ico="plus">Logement</button></div>
      <div class="grid2">
        ${H.ep.dansGaine ? `<div class="fld"><label for="rEp" data-aide="ep">Toiture raccordée (EP)</label><div class="ligne"><input type="number" id="rEp" min="0" step="1" data-r="ep" value="${esc(R.ep || "")}"><span class="unite">m²</span></div></div>` : ""}
        ${H.fumees.dansGaine ? `<div class="fld"><label for="rFum" data-aide="fumees">Fumées, Ø extérieur</label><div class="ligne"><input type="number" id="rFum" min="0" step="1" data-r="fumees" value="${esc(R.fumees || "")}"><span class="unite">mm</span></div></div>` : ""}
        <div class="fld pleine"><label for="rPropL" data-aide="proposee">Gaine proposée par l'architecte (largeur × profondeur)</label><div class="ligne"><input type="number" id="rPropL" min="0" step="10" data-rp="l" value="${esc(prop.l || "")}"><span class="unite">×</span><input type="number" min="0" step="10" data-rp="p" value="${esc(prop.p || "")}" aria-label="Profondeur proposée"><span class="unite">mm</span></div></div>
      </div>
      <span class="intitule-gt">Réglages de la gaine</span>
      <div class="grid3-gt">
        <div class="fld"><label for="rBiseau" data-aide="biseau">Jeu en biseau</label><div class="ligne"><input type="number" id="rBiseau" min="0" step="5" data-h="encombrement.biseau" value="${esc(H.encombrement.biseau)}"><span class="unite">mm</span></div></div>
        <div class="fld"><label for="rIsoVmc" data-aide="isolantVmc">Isolant VMC</label><div class="ligne"><input type="number" id="rIsoVmc" min="0" step="5" data-h="encombrement.isolantVmc" value="${esc(H.encombrement.isolantVmc)}"><span class="unite">mm</span></div></div>
        <div class="fld"><label for="rIsoCh" data-aide="isolantChutes">Isolant des chutes</label><div class="ligne"><input type="number" id="rIsoCh" min="0" step="5" data-h="encombrement.isolantChutes" value="${esc(H.encombrement.isolantChutes)}"><span class="unite">mm</span></div></div>
      </div>
      <p class="hint">Mêmes logements et pièces à chaque étage. Réglages et hypothèses communs au projet (onglet Projet) : VMC ${H.vmc.systeme === "avis" ? "hygroréglable" : "autoréglable"}, chutes en ${H.eu.materiau === "fonte" ? "fonte" : "PVC"}${H.ep.dansGaine ? ", descente EP dans la gaine" : ""}${H.fumees.dansGaine ? ", conduit de fumée dans la gaine" : ""}.</p>`;
    CHARTE.poserIcones($("reunionSaisie")); CHARTE.poserAides($("reunionSaisie"));
    const g = resReunion && resReunion.gaine;
    if (!g || !g.encombrement) { $("reunionResultat").innerHTML = `<p class="vide">Choisissez au moins une pièce humide raccordée à la gaine.</p>`; return; }
    const E = g.encombrement, Rs = g.reseaux, cd = g.controleDim;
    const L = [];
    if (Rs.vmc) L.push(`VMC Ø ${fmt(Rs.vmc.d)} : ${fmt(Rs.vmc.qmax)} m³/h au débit maximal, ${fmt(Rs.vmc.qmin)} au minimal (${Rs.vmc.bouches.length} bouches, k = ${fmt(Rs.vmc.k, 1)})`);
    for (const k of ["eu", "ev"]) if (Rs[k]) L.push(`${G.RESEAUX[k].nom} DN ${Rs[k].dn} : ${Rs[k].n} appareils, ${fmt(Rs[k].qww, 2)} l/s`);
    if (Rs.ep) L.push(`Descente EP DN ${Rs.ep.dn || "-"} : ${fmt(Rs.ep.q, 2)} l/s`);
    if (Rs.fumees) L.push(`Conduit de fumée Ø ${fmt(Rs.fumees.de)} (saisi)`);
    const alertes = resReunion.alertes.map(a => `<li class="${a.niveau === "erreur" ? "haute" : "moyenne"}">${CHARTE.ico(a.niveau === "erreur" ? "echec" : "attention", 14)} ${esc(a.texte.replace(/^Gaine type, gaine type, /, ""))}</li>`).join("");
    $("reunionResultat").innerHTML = `<div class="chiffres">
        <div class="chiffre"><div class="val">${fmt(E.l)} × ${fmt(E.p)}</div><div class="lib">mm intérieurs finis à réserver (${resReunion.etages} étage${resReunion.etages > 1 ? "s" : ""})</div></div>
        ${cd ? `<div class="chiffre"><div class="val">${cd.ok ? "Elle suffit" : "Trop petite"}</div><div class="lib">gaine proposée de ${fmt(cd.l)} × ${fmt(cd.p)} mm</div></div>` : ""}
      </div>
      ${alertes ? `<ul class="alertes">${alertes}</ul>` : ""}
      <figure class="carte-plan">${PL.planGaine(g, { largeur: 420 })}<figcaption><span id="phraseReunion">${esc(phraseReunion(g))}</span><span class="actions-gt"><button type="button" class="btn sec petit" id="bCopieReunion" data-ico="copier" title="Copier la phrase pour l'architecte">Copier</button><button type="button" class="btn sec petit" id="bPngReunion" title="Enregistrer ce plan en image PNG">PNG</button></span></figcaption></figure>
      <ul class="hyp">${L.map(x => `<li>${esc(x)}</li>`).join("")}</ul>`;
    CHARTE.poserIcones($("reunionResultat"));
  }
  $("reunionSaisie").addEventListener("change", ev => {
    if (ev.target.closest("[data-h]")) return;   // hypothèses du projet : traitées par l'écouteur commun
    const R = reunion();
    const k = ev.target.dataset.r, kp = ev.target.dataset.rp, t = ev.target.closest("[data-rr-typo]");
    if (k) R[k] = k === "etages" ? Math.max(1, Math.min(60, Math.round(Number(ev.target.value) || 1))) : Math.max(0, Number(ev.target.value) || 0);
    if (kp) { R.proposee = Object.assign({ l: 0, p: 0 }, R.proposee || {}, { [kp]: Math.max(0, Number(ev.target.value) || 0) }); if (!R.proposee.l && !R.proposee.p) R.proposee = null; }
    if (t) { const rc = R.raccordements[Number(t.dataset.rrTypo)], tp = projet.typologies[t.value]; rc.typo = t.value; rc.pieces = (rc.pieces || []).filter(pid => tp.pieces.includes(pid)); if (!rc.pieces.length) rc.pieces = tp.pieces.slice(); }
    memoriser(); rendreReunion();
  });
  $("reunionSaisie").addEventListener("click", ev => {
    const R = reunion();
    const b = ev.target.closest("[data-rr-piece]");
    if (b) { const rc = R.raccordements[Number(b.closest("[data-rr]").dataset.rr)], pid = b.dataset.rrPiece; rc.pieces = (rc.pieces || []).includes(pid) ? rc.pieces.filter(x => x !== pid) : [...(rc.pieces || []), pid]; memoriser(); rendreReunion(); return; }
    const d = ev.target.closest("[data-rr-suppr]");
    if (d) { R.raccordements.splice(Number(d.dataset.rrSuppr), 1); memoriser(); rendreReunion(); return; }
    if (ev.target.closest("#bRrAjout")) { const id = Object.keys(projet.typologies)[0]; R.raccordements.push({ typo: id, pieces: projet.typologies[id].pieces.slice() }); memoriser(); rendreReunion(); }
  });
  $("reunionResultat").addEventListener("click", ev => {
    const g = resReunion && resReunion.gaine; if (!g) return;
    if (ev.target.closest("#bPngReunion")) enregistrerPng(PL.planGaine(g, { largeur: 420, titre: true, encre: "#222" }), nomFichier("gaine type"));
    if (ev.target.closest("#bCopieReunion")) {
      const t = phraseReunion(g);
      (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(() => message("Phrase copiée.")).catch(() => message(t));
    }
  });

  /* ------------------------------------------------------------------ démarrage */
  CHARTE.poserIcones();
  CHARTE.initTheme();
  // la charte attend { titre, texte } : les aides sont écrites ici en [titre, texte] pour rester courtes
  CHARTE.initAide(Object.fromEntries(Object.entries(AIDES_PAGE).map(([k, [titre, texte]]) => [k, { titre: esc(titre), texte }])));
  CHARTE.initModales({ apropos: APROPOS, synthese });
  initAffaire();
  rendreHypotheses();
  rendreTypologies();
  recalculer(false);
  // guide en trois étapes : chaque étape ouvre son onglet, l'étape de l'onglet ouvert est marquée
  $("guide").addEventListener("click", ev => { const b = ev.target.closest("[data-aller]"); if (b) CHARTE.montrerOnglet(b.dataset.aller); });
  CHARTE.initOnglets("calculette_gt_onglet", id => document.querySelectorAll("#guide [data-aller]").forEach(b => b.classList.toggle("actif", b.dataset.aller === id)));

  /* ------------------------------------------------------------------ pilotage par une IA */
  if (IA) IA.brancherPage({
    cle: CLE,
    projet: () => projet,
    donnees: () => projet,
    resultat: () => res,
    pret: () => !!(res && res.cages.some(c => c.gaines.some(g => g.presents.length))),
    installer: p => { installer(p); return 0; },
    affaire: champs => { Object.assign(projet.affaire, champs); initAffaire(); memoriser(); },
    note: () => construireNote(),
    rapport: () => construireRapport()
  });
})();
