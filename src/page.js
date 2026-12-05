/* Calculette Gaine technique logement : la page. Saisie du projet et des hypothèses, grille étages
   × gaines dans l'esprit de l'ancien Excel, résultats, plans des gaines, note de calcul à la charte
   B27, synthèse, et pilotage par une IA (window.B27, WebMCP) par src/api_ia.js. */
(function () {
  "use strict";
  const $ = id => document.getElementById(id);
  const G = window.GAINE, PL = window.PLAN_GT, NB = window.NOTE_B27, DON = window.DONNEES_GT, IA = window.B27_IA;
  const P2 = window.DTU6011P2, P11 = window.DTU6011, HY = window.HYDRAULIQUE;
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
      ${champ("ep.zone", "Pluie (descentes EP)", "select", { pleine: true, options: [["metropole", "France métropolitaine, 0,05 l/(s.m²)"], ["dom", "Départements d'outre-mer, 0,075 l/(s.m²)"]] })}
    </div>`;
    const matsEau = Object.entries(P11.MATERIAUX).map(([k, m]) => [k, m.nom]);
    const matsCh = Object.entries(HY.MATERIAUX).map(([k, m]) => [k, m.nom]);
    $("hypEau").innerHTML = `<div class="grid2">
      ${champ("ef.materiau", "Colonnes EF", "select", { options: matsEau })}
      ${champ("ecs.materiau", "Colonnes ECS", "select", { options: matsEau })}
      ${champ("ecs.bouclage", "ECS bouclée (retour dans la gaine)", "case", { pleine: true })}
      ${H.ecs.bouclage ? champ("ecs.classe", "Classe d'isolation du bouclage", "select", { aide: "classe", options: [1, 2, 3, 4, 5, 6].map(c => [c, "Classe " + c])}) : ""}
      ${H.ecs.bouclage ? champ("ecs.tDepart", "Température de départ", "nombre", { unite: "°C" }) : ""}
      ${H.ecs.bouclage ? champ("ecs.chute", "Chute de température de la boucle", "nombre", { unite: "K" }) : ""}
      ${H.ecs.bouclage ? champ("ecs.tAmbiance", "Température dans la gaine", "nombre", { unite: "°C" }) : ""}
      ${champ("chauffage.materiau", "Colonnes de chauffage", "select", { pleine: true, options: matsCh })}
      ${champ("chauffage.depart", "Départ chauffage", "nombre", { unite: "°C" })}
      ${champ("chauffage.retour", "Retour chauffage", "nombre", { unite: "°C" })}
    </div><p class="hint">Ces colonnes ne passent que dans les gaines où la case "Colonnes EF, ECS et chauffage" est cochée (cliquez l'en-tête de la gaine dans la grille) : elles alimentent alors les logements raccordés à cette gaine.</p>`;
    $("hypBat").innerHTML = `<div class="grid2">
      ${champ("batiment.famille", "Famille (arrêté du 31 janvier 1986)", "select", { pleine: true, options: ["1", "2", "3A", "3B", "4"].filter(k => DON.FAMILLES[k]).map(k => [k, DON.FAMILLES[k].nom]) })}
      ${champ("batiment.hauteurEtage", "Hauteur d'étage", "nombre", { unite: "m", pas: 0.05 })}
      ${champ("encombrement.ecart", "Écart entre conduits", "nombre", { unite: "mm", aide: "ecart" })}
      ${champ("encombrement.jeu", "Jeu aux parois", "nombre", { unite: "mm", aide: "ecart" })}
      ${champ("encombrement.piquage", "Place des piquages devant les colonnes", "nombre", { unite: "mm", aide: "piquage" })}
      ${champ("encombrement.isolantVmc", "Isolant VMC", "nombre", { unite: "mm", aide: "isolantVmc" })}
      ${champ("encombrement.isolantEcs", "Isolant ECS", "nombre", { unite: "mm", aide: "isolant" })}
      ${champ("encombrement.isolantBouclage", "Isolant bouclage", "nombre", { unite: "mm", aide: "isolant" })}
      ${champ("encombrement.isolantChauffage", "Isolant chauffage", "nombre", { unite: "mm", aide: "isolant" })}
      ${champ("encombrement.isolantEf", "Isolant EF", "nombre", { unite: "mm", aide: "isolant" })}
      ${champ("encombrement.cloison", "Cloison entre compartiments", "nombre", { unite: "mm", aide: "cloison" })}
      ${champ("encombrement.rangees", "Rangées de conduits", "select", { options: [[0, "Au plus petit (1 à 3)"], [1, "Une rangée"], [2, "Deux rangées"], [3, "Trois rangées"]] })}
      ${champ("encombrement.profondeurMax", "Profondeur maximale", "nombre", { unite: "mm" })}
      ${champ("encombrement.largeurMax", "Largeur maximale", "nombre", { unite: "mm" })}
    </div><p class="hint">Les dimensions données sont intérieures et finies, isolants compris. Écarts, jeux, place des piquages, isolants et cloisons sont des valeurs de l'outil sans texte trouvé, à confirmer par l'équipe ; la gaine du gaz a des parois de 5 cm au moins (NF DTU 61.1 P5 § 7.1.3). Profondeur et largeur maximales : 0 pour ne rien imposer.</p>`;
    for (const id of ["hypVmc", "hypEvac", "hypEau", "hypBat"]) { CHARTE.poserAides($(id)); }
  }
  document.addEventListener("change", ev => {
    const el = ev.target.closest("[data-h]");
    if (!el) return;
    const chemin = el.dataset.h;
    let v = el.type === "checkbox" ? el.checked : el.type === "number" ? (el.value === "" ? "" : Number(el.value)) : el.value;
    if (chemin === "vmc.systemeAvis" || chemin === "ecs.classe" || chemin === "encombrement.rangees") v = Number(v);
    ecrire(chemin, v);
    if (chemin === "vmc.avis") { ecrire("vmc.systemeAvis", Math.max(0, (((G.avisTechniques().liste || []).find(x => x.fichier === v) || {}).systemes || []).findIndex(s => s.type === "hygroB"))); projet.hypotheses.vmc.lignes = {}; }
    if (chemin === "vmc.systemeAvis") projet.hypotheses.vmc.lignes = {};
    if (/^(vmc\.|ecs\.bouclage)/.test(chemin)) { rendreHypotheses(); rendreTypologies(); }
    recalculer();
  });

  /* ------------------------------------------------------------------ typologies et pièces */
  function rendreTypologies() {
    const T = projet.typologies, P = projet.pieces, H = projet.hypotheses;
    const { sys } = H.vmc.systeme === "avis" ? G.systemeAvis(H) : { sys: null };
    const lignesAvis = typo => sys ? sys.lignes.map((l, i) => ({ l, i })).filter(x => String(x.l.logement).toUpperCase().replace(/^T/, "F") === "F" + Math.min(typo.principales, 7)) : [];
    $("tabTypologies").innerHTML = `<thead><tr><th>Code</th><th>Nom</th><th>Pièces principales</th><th>Pièces humides du logement</th><th>Chauffage (W)</th>${sys ? "<th>Ligne de l'avis technique</th>" : ""}<th></th></tr></thead><tbody>${Object.entries(T).map(([id, t]) => {
      const choix = H.vmc.lignes[id];
      const auto = sys ? G.choisirLigne(sys, t, id, P, Object.assign({}, H, { vmc: Object.assign({}, H.vmc, { lignes: {} }) })) : null;
      return `<tr data-typo="${esc(id)}">
      <td class="g">${esc(id)}</td>
      <td><input type="text" data-t="nom" value="${esc(t.nom)}" aria-label="Nom de la typologie ${esc(id)}"></td>
      <td><input type="number" min="1" max="7" step="1" data-t="principales" value="${t.principales}" style="max-width:70px" aria-label="Pièces principales"></td>
      <td><div class="puces-gt">${Object.entries(P).map(([pid, p]) => `<button type="button" class="puce-choix" data-tp="${esc(pid)}" aria-pressed="${t.pieces.includes(pid)}">${esc(p.court)}</button>`).join("")}</div></td>
      <td><input type="number" min="0" step="100" data-t="chauffage" value="${t.chauffage}" style="max-width:90px" aria-label="Puissance de chauffage"></td>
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
    projet.typologies["L" + i] = { nom: "Logement " + i, principales: 3, pieces: ["cuisine", "sdb", "wc"], chauffage: 4000, gazCuisson: false, gazChaudiere: 0 };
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
  function resumeCase(L, g) {
    const P = projet.pieces;
    return L.map(r => { const a = r.alim || (g && g.colonnes); return `<span class="puce-case${a ? " alim" : ""}" title="${a ? "Logement alimenté en eau et en chauffage par les colonnes de cette gaine" : ""}"><b>${esc(r.typo)}</b> ${esc((r.pieces || []).map(pid => (P[pid] || {}).court || pid).join("+") || "aucune pièce")}${a ? ` ${CHARTE.ico("goutte", 11)}` : ""}</span>`; }).join("");
  }
  function rendreGrille() {
    rendreCages();
    const c = cage(), n = c.etages.length;
    const rc = resCage();
    const tete = c.gaines.map(g => {
      const r = rc && rc.gaines.find(x => x.id === g.id);
      const v = r && r.reseaux.vmc;
      const choisi = sel && sel.type === "gaine" && sel.g === g.id;
      return `<th class="tete-gaine${choisi ? " choisi" : ""}" data-gaine="${esc(g.id)}" tabindex="0" title="Propriétés de la gaine ${esc(g.nom)}">Gaine ${esc(g.nom)}${g.colonnes ? ` <span title="Colonnes EF, ECS et chauffage">${CHARTE.ico("goutte", 11)}</span>` : ""}${g.devoiement && g.devoiement.vers ? ` <span class="badge ambre" title="Dévoyée">dév.</span>` : ""}<small>${v ? `${fmt(v.qmax)} m³/h · Ø ${fmt(v.d)}` : "&nbsp;"}</small></th>`;
    }).join("");
    const lignes = [];
    for (let e = n - 1; e >= 0; e--) {
      lignes.push(`<tr><th class="etage"><input type="text" value="${esc(c.etages[e])}" data-etage="${e}" aria-label="Nom de l'étage"><button type="button" class="bouton-icone petit" data-copier-etage="${e}" title="Recopier cet étage sur l'étage du dessus" aria-label="Recopier l'étage ${esc(c.etages[e])} sur l'étage du dessus"${e === n - 1 ? " disabled" : ""}>${CHARTE.ico("copier", 13)}</button></th>${c.gaines.map(g => {
        const L = ((c.cellules[g.id] || {})[e]) || [];
        const choisi = sel && sel.type === "case" && sel.g === g.id && sel.e === e;
        return `<td class="case-gt${choisi ? " choisi" : ""}${L.length ? "" : " vide-gt"}" data-g="${esc(g.id)}" data-e="${e}" tabindex="0">${resumeCase(L, g)}</td>`;
      }).join("")}</tr>`);
    }
    const pied = c.gaines.map(g => {
      const r = rc && rc.gaines.find(x => x.id === g.id);
      if (!r) return "<td></td>";
      const t = [];
      for (const k of ["eu", "ev", "ep"]) if (r.reseaux[k]) t.push(`${G.RESEAUX[k].court} ${r.reseaux[k].dn}`);
      for (const k of ["ef", "ecs", "bouclage", "chauffage"]) if (r.reseaux[k]) t.push(`${G.RESEAUX[k].court} ${esc(r.reseaux[k].tube || "")}`);
      for (const k of ["gaz", "elec", "cf"]) if (r.reseaux[k]) t.push(`+ ${G.RESEAUX[k].court}`);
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
    if (!sel) { el.innerHTML = `<div class="sel-bloc"><p class="vide">Cliquez une case de la grille pour y raccorder des logements, ou l'en-tête d'une gaine pour ses propriétés (dévoiement, eaux pluviales, gaz, réservations, dimensions prévues).</p></div>`; return; }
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
            ${g.colonnes ? `<p class="hint" style="margin:6px 0 0">Alimenté en eau et en chauffage par les colonnes de cette gaine.</p>` : rc.alim ? `<label class="case" style="margin-top:8px"><input type="checkbox" data-rc-alim="${i}" checked> Alimenté par les colonnes de cette gaine</label>` : ""}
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
    el.innerHTML = `<div class="sel-bloc"><h3>Gaine ${esc(g.nom)} <span class="sel-de">propriétés</span></h3>
      <div class="grid2">
        <div class="fld"><label for="gNom">Nom</label><input type="text" id="gNom" data-gp="nom" value="${esc(g.nom)}"></div>
        <div class="fld pleine"><label class="case"><input type="checkbox" id="gCol" data-gc="colonnes"${g.colonnes ? " checked" : ""}> <span data-aide="colonnes">Colonnes EF, ECS et chauffage : alimentent les logements raccordés</span></label></div>
        <div class="fld"><label for="gEp" data-aide="ep">Toiture raccordée (EP)</label><div class="ligne"><input type="number" id="gEp" min="0" step="1" data-gp="ep" value="${esc(g.ep || "")}"><span class="unite">m²</span></div></div>
        <div class="fld"><label for="gDevV" data-aide="devoiement">Dévoyée vers</label><select id="gDevV" data-dev="vers">${opt("", "Pas de dévoiement", !d.vers)}${autres.map(x => opt(x.id, "Gaine " + x.nom, d.vers === x.id)).join("")}</select></div>
        <div class="fld"><label for="gDevE">À l'étage</label><select id="gDevE" data-dev="etage"${d.vers ? "" : " disabled"}>${c.etages.map((n, i) => opt(i, n, Number(d.etage || 0) === i)).join("")}</select></div>
        <div class="fld"><label for="gGaz" data-aide="gaz">Gaz, Ø extérieur</label><div class="ligne"><input type="number" id="gGaz" min="0" step="1" data-gp="gaz" value="${esc(g.gaz || "")}"><span class="unite">mm</span></div></div>
        <div class="fld"><label for="gFum">Fumées, Ø extérieur</label><div class="ligne"><input type="number" id="gFum" min="0" step="1" data-gp="fumees" value="${esc(g.fumees || "")}"><span class="unite">mm</span></div></div>
        <div class="fld pleine"><label for="gElC" data-aide="elec">Gaine électrique (colonne)</label><select id="gElC" data-ge="capacite">${opt("", "Aucune", !g.elec)}${Object.entries(DON.ELEC.capacites).map(([k, x]) => opt(k, x.nom, g.elec && (g.elec.capacite || "200") === k)).join("")}</select></div>
        ${g.elec ? `<div class="fld pleine"><label for="gElL">Électricité, agrandir à (largeur × profondeur)</label><div class="ligne"><input type="number" id="gElL" min="0" step="10" data-gr="elec.l" value="${esc(v(g.elec, "l"))}"><span class="unite">×</span><input type="number" min="0" step="10" data-gr="elec.p" value="${esc(v(g.elec, "p"))}" aria-label="Profondeur électricité"><span class="unite">mm</span></div></div>` : ""}
        <div class="fld pleine"><label for="gCfL">Courants faibles, largeur × profondeur</label><div class="ligne"><input type="number" id="gCfL" min="0" step="10" data-gr="cf.l" value="${esc(v(g.cf, "l"))}"><span class="unite">×</span><input type="number" min="0" step="10" data-gr="cf.p" value="${esc(v(g.cf, "p"))}" aria-label="Profondeur courants faibles"><span class="unite">mm</span></div></div>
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
    for (const k of ["ef", "ecs"]) if (R[k]) L.push([G.RESEAUX[k].nom, `${R[k].tube || "-"} au pied, ${fmt(R[k].q, 2)} l/s`]);
    if (R.bouclage) L.push(["Retour de bouclage", `${R.bouclage.tube}, ${fmt(R.bouclage.q)} L/h`]);
    if (R.chauffage) L.push(["Chauffage", `${R.chauffage.tube || "-"} aller et retour, ${fmt(R.chauffage.P / 1000, 1)} kW`]);
    if (R.gaz) L.push(["Gaz", `Ø ${fmt(R.gaz.de)} (saisi)`]);
    if (R.fumees) L.push(["Fumées", `Ø ${fmt(R.fumees.de)} (saisi)`]);
    if (r.devoyee) L.push(["Dévoiement", `vers la gaine ${r.devoyee.vers} à ${r.devoyee.etage} (${r.devoyee.position}) : y passe ${r.devoyee.transmet}`]);
    if (r.recoit) L.push(["Reçoit", r.recoit.replace(/^ ; reçoit /, "")]);
    if (R.elec) L.push(["Électricité", `gaine de colonne ${fmt(R.elec.l)} × ${fmt(R.elec.p)} mm, porte de ${fmt(R.elec.porte)} mm`]);
    if (R.cf) L.push(["Courants faibles", `${fmt(R.cf.l)} × ${fmt(R.cf.p)} mm (saisi)`]);
    const E = r.encombrement;
    return `<h3>Résultat</h3><dl class="det">${L.map(([a, b]) => `<dt>${esc(a)}</dt><dd>${esc(b)}</dd>`).join("")}${E ? `<dt>Encombrement</dt><dd><b>${fmt(E.l)} × ${fmt(E.p)} mm</b> intérieurs finis${E.compartiments.length > 1 ? `, ${E.compartiments.length} compartiments` : ""}</dd>` : ""}${(r.trappes || []).length ? `<dt>Accès</dt><dd>${r.trappes.map(x => esc(`${x.l && x.h ? `trappe ${fmt(x.l)} × ${fmt(x.h)}` : x.l ? `porte de ${fmt(x.l)}` : "accès"} ${x.ou}`)).join("<br>")}</dd>` : ""}${r.controleDim ? `<dt>Gaine prévue</dt><dd>${r.controleDim.ok ? "suffisante" : "<b>trop petite</b>"}</dd>` : ""}</dl>${E ? `<div class="plan-gt">${PL.planGaine(r, { largeur: 300 })}</div>` : ""}`;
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
        L.push({ typo: t, pieces: (projet.typologies[t].pieces || []).slice(0, 1), alim: false }); recalculer(); return;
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
      if (t) { const rc = L[Number(t.dataset.rcTypo)]; rc.typo = t.value; const tp = projet.typologies[t.value]; rc.pieces = (rc.pieces || []).filter(pid => tp.pieces.includes(pid)); recalculer(); return; }
      const a = ev.target.closest("[data-rc-alim]");
      if (a) { L[Number(a.dataset.rcAlim)].alim = a.checked; recalculer(); }
      return;
    }
    const g = c.gaines.find(x => x.id === sel.g);
    if (ev.target.dataset.gc) { g.colonnes = ev.target.checked; recalculer(); return; }
    if (ev.target.dataset.ge) { g.elec = ev.target.value ? Object.assign({}, g.elec || {}, { capacite: ev.target.value }) : null; recalculer(); return; }
    const gp = ev.target.dataset.gp, gr = ev.target.dataset.gr, dv = ev.target.dataset.dev;
    if (gp) g[gp] = gp === "nom" ? (ev.target.value.trim() || g.nom) : Number(ev.target.value) || 0;
    if (gr) { const [o, k] = gr.split("."); g[o] = g[o] || {}; g[o][k] = Number(ev.target.value) || 0; if (!g[o].l && !g[o].p && !g[o].capacite) g[o] = null; }
    if (dv) { g.devoiement = g.devoiement || { vers: "", etage: 0 }; g.devoiement[dv] = dv === "etage" ? Number(ev.target.value) : ev.target.value; if (!g.devoiement.vers) g.devoiement = null; }
    recalculer();
  });

  /* ------------------------------------------------------------------ résultats */
  function cellule(r, k) {
    const x = r.reseaux[k];
    if (!x) return "";
    if (k === "vmc") return `${fmt(x.qmax)} / ${fmt(x.qmin)} m³/h<br>Ø ${fmt(x.d)}`;
    if (k === "eu" || k === "ev" || k === "ep") return `DN ${x.dn || "-"}`;
    if (k === "ef" || k === "ecs" || k === "bouclage" || k === "chauffage") return esc(x.tube || "-");
    if (k === "gaz" || k === "fumees") return `Ø ${fmt(x.de)}`;
    if (k === "elec" || k === "cf") return `${fmt(x.l)}×${fmt(x.p)}`;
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
    $("titreTrappes").textContent = c.nom;
    const echPlans = rc ? PL.echelleCommune(rc.gaines, 300) : null;
    $("plansGT").innerHTML = rc ? rc.gaines.filter(g => g.encombrement).map(g => `<figure class="carte-plan${PL.largeurPlan(g, echPlans, 300) > 300 ? " large" : ""}">${PL.planGaine(g, { largeur: 300, titre: true, echelle: echPlans })}<figcaption><span>${g.conduits.map(x => esc(x.nom)).join(", ")}</span><button type="button" class="btn sec petit" data-png="${esc(g.id)}" title="Enregistrer ce plan en image PNG">PNG</button></figcaption></figure>`).join("") : "";
    const LT = rc ? lignesTrappes(rc.gaines) : [];
    $("tabTrappes").innerHTML = LT.length ? `<thead><tr><th class="g">Gaines</th><th>Compartiment</th><th>Où</th><th>Dimensions (mm)</th><th>Pour</th><th>Coupe-feu</th><th>Source</th></tr></thead><tbody>${LT.map(l => `<tr><td class="g">${esc(l[0])}</td><td>${esc(l[1])}</td><td>${esc(l[2])}</td><td class="acces-gt">${esc(l[3])}</td><td>${esc(l[4])}</td><td><small>${esc(l[5])}</small></td><td><small>${esc(l[6])}</small></td></tr>`).join("")}</tbody>` : `<tbody><tr><td>Aucune gaine calculée dans cette cage.</td></tr></tbody>`;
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
  /* Accès et trappes d'une liste de gaines, les accès identiques regroupés :
     [gaines, compartiment, où, dimensions, pour, coupe-feu, source] */
  const NOM_COMP = { fluides: "Fluides", gaz: "Gaz", elec: "Électricité", cf: "Courants faibles" };
  function dimAcces(t) {
    if (t.l && t.h) return `${fmt(t.l)} × ${fmt(t.h)}${t.propose ? " (proposée)" : ""}`;
    if (t.l) return `porte de ${fmt(t.l)}`;
    return "sans dimension fixée";
  }
  function lignesTrappes(gaines) {
    const groupes = new Map();
    for (const g of gaines) for (const t of g.trappes || []) {
      const l = [NOM_COMP[t.comp] || t.comp, t.ou, dimAcces(t), t.objet, t.cf || "", t.source || ""];
      const k = l.join("|");
      if (!groupes.has(k)) groupes.set(k, { gaines: [], l });
      groupes.get(k).gaines.push(g.nom);
    }
    return [...groupes.values()].map(x => [x.gaines.join(", "), ...x.l]);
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
     gaine plus large que sa case (compartiments gaz, électricité) a sa figure, à la même échelle. */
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
        `${L.length > 1 ? `Gaines ${L.map(g => g.nom).join(", ")}` : `Gaine ${L[0].nom}`} : vues en plan à la même échelle, cotes intérieures finies en mm, face d'accès en magenta, isolants hachurés`);
    }
  }
  function construireNote() {
    const a = NB.affaireParDefaut(projet.affaire);
    const n = new NoteB27(a, "Dimensionnement des gaines techniques des logements", "gaines techniques");
    const H = projet.hypotheses, r = res;
    const remis = NB.remis;
    n.titre1("Objet");
    n.para(`La présente note dimensionne les gaines techniques des logements de l'opération : débits et diamètres de chaque réseau qui y passe (VMC, chutes d'eaux usées et d'eaux vannes, descentes d'eaux pluviales, colonnes d'eau froide, d'eau chaude et de bouclage, chauffage, gaz) et encombrement intérieur minimal de chaque gaine, avec son plan.`);
    n.chiffresCles([...r.cages.map(c => [fmt(c.vmc.qmax), "m³/h", `${c.nom} : débit maximal VMC de l'installation`]), [String(r.cages.reduce((s, c) => s + c.gaines.length, 0)), "gaines", "calculées"]].slice(0, 4));
    n.titre1("Hypothèses");
    n.puces(r.hypotheses.map(remis));
    n.titre2("Typologies de logement");
    n.tableau(["Code", "Typologie", "Pièces principales", "Pièces humides", "Chauffage (W)"], Object.entries(projet.typologies).map(([id, t]) => [id, t.nom, String(t.principales), t.pieces.map(pid => (projet.pieces[pid] || {}).nom || pid).join(", "), fmt(t.chauffage)]), { droite: [2, 4] });
    n.titre2("Équipement des pièces humides");
    n.tableau(["Pièce", "Bouche", "Appareils"], Object.values(projet.pieces).map(p => [p.nom, BOUCHES[p.vmc] || p.vmc, Object.entries(p.appareils || {}).map(([k, v]) => `${v} ${((P2.APPAREILS.find(x => x.id === k)) || {}).nom || k}`).join(", ")]));
    for (const c of projet.cages) {
      const rc = r.cages.find(x => x.id === c.id);
      if (!rc) continue;
      n.titre1(c.nom, true);
      n.titre2("Schéma de colonne");
      n.figureSvg(PL.schemaColonne(c, rc, projet, { encre: "#333", largeurMax: Math.max(56, Math.min(96, Math.floor(560 / Math.max(1, c.gaines.length)))) }), `${c.nom} : étages en lignes, gaines en colonnes de largeur représentative (pas à l'échelle) ; réseaux en unifilaire, piquages à chaque niveau, trappes en magenta ; en tête, débit maximal VMC et diamètre ; en pied, diamètres et encombrement`);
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
        n.tableau(["Gaine", "Conduits", "Encombrement (mm)", "Rangées", "Gaine prévue"], plans.map(g => [g.nom, g.conduits.map(x => x.nom).join(", "), `${fmt(g.encombrement.l)} × ${fmt(g.encombrement.p)}`, String(g.encombrement.rangees), g.controleDim ? `${fmt(g.controleDim.l)} × ${fmt(g.controleDim.p)} : ${g.controleDim.ok ? "suffisante" : "trop petite"}` : "-"]));
        // trois plans par figure, à la même échelle d'affichage que dans la page
        figuresPlans(n, plans);
        const LT = lignesTrappes(plans);
        if (LT.length) {
          n.titre2("Accès et trappes");
          n.tableau(["Gaines", "Compartiment", "Où", "Dimensions (mm)", "Pour", "Source"], LT.map(l => [l[0], l[1], l[2], l[3], l[4], l[6]]));
        }
      }
      if (rc.metre.length) {
        n.titre2("Métré");
        n.tableau(["Réseau", "Diamètre ou tube", "Étages", "Longueur (m)"], rc.metre.map(m => [G.RESEAUX[m.reseau].nom, m.nom, String(m.etages), fmt(m.longueur, 1)]), { droite: [2, 3] });
        n.note(`Longueurs verticales dans les gaines : étages traversés multipliés par la hauteur d'étage de ${fmt(Number(projet.hypotheses.batiment.hauteurEtage) || 2.8, 2)} m, chauffage aller et retour. Hors parcours horizontaux (dévoiements, collecteurs, raccordements aux logements) et hors traversée de toiture.`);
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
     Ce que l'architecte reporte sur ses plans : dimensions intérieures finies de chaque gaine,
     compartiments, faces d'accès, trappes et portes, plans cotés et schéma de colonne. Les débits et
     les diamètres restent dans la note de calcul. */
  function texteCompartiments(E) {
    if (!E || !E.compartiments || E.compartiments.length < 2) return "un seul (fluides)";
    return E.compartiments.map(c => `${(NOM_COMP[c.type] || c.type).toLowerCase()} ${fmt(c.l)} × ${fmt(c.p)}`).join(" ; ");
  }
  function construireRapport() {
    const a = NB.affaireParDefaut(projet.affaire);
    const n = new NoteB27(a, "Gaines techniques des logements : réservations à reporter sur les plans", "réservations des gaines techniques");
    n.numero = ""; n.doctype = "NOTE TECHNIQUE";
    const H = projet.hypotheses, E = H.encombrement, r = res;
    const toutes = r.cages.flatMap(c => c.gaines).filter(g => g.encombrement);
    const maxi = toutes.slice().sort((x, y) => y.encombrement.surface - x.encombrement.surface)[0];
    const eau = toutes.some(g => g.reseaux.ef || g.reseaux.ecs);
    n.titre1("Objet");
    n.para(`Cette note donne les gaines techniques des logements à réserver sur les plans${a.phase ? `, au stade ${a.phase}` : ""} : dimensions intérieures de chaque gaine, compartiments, face d'accès, trappes et portes, avec le plan coté de chaque gaine et le schéma de colonne de chaque cage.`);
    n.para("Les dimensions sont intérieures et finies : isolants des conduits et jeux de pose compris, cloisons entre compartiments comprises, parois extérieures de la gaine en plus. Ce sont des minimums : une gaine plus petite ne reçoit pas ses réseaux.");
    n.chiffresCles([
      [String(toutes.length), toutes.length > 1 ? "gaines" : "gaine", "à réserver sur les plans"],
      ...(maxi ? [[`${fmt(maxi.encombrement.l)} × ${fmt(maxi.encombrement.p)}`, "mm", `plus grande gaine : gaine ${maxi.nom}`]] : []),
      ...(eau ? [[`${fmt(DON.TRAPPE.l)} × ${fmt(DON.TRAPPE.h)}`, "mm", "trappe minimale à chaque étage où passent des colonnes d'eau"]] : [])
    ]);
    n.encadre("Pour chaque gaine : ses dimensions intérieures (largeur le long de la face d'accès × profondeur), sa face d'accès, dessinée en magenta sur les plans, et les trappes ou portes du tableau des accès. Les colonnes d'eau et de chauffage sont au premier rang, côté trappe, avec une bande libre devant elles pour leurs piquages et vannes à chaque niveau ; les conduits VMC et de fumées ont leurs accès aux niveaux du tableau ; les chutes et la descente EP sont admises en gaine sans accès.", "À reporter sur les plans", "info");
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
      n.tableau(["Gaine", "Dimensions intérieures (mm)", "Compartiments (mm)", "Réseaux", ...(dessinees ? ["Gaine dessinée"] : [])], plans.map(g => [
        g.nom, `${fmt(g.encombrement.l)} × ${fmt(g.encombrement.p)}`, texteCompartiments(g.encombrement),
        G.ORDRE.filter(k => g.reseaux[k]).map(k => G.RESEAUX[k].court).join(", "),
        ...(dessinees ? [g.controleDim ? `${fmt(g.controleDim.l)} × ${fmt(g.controleDim.p)} : ${g.controleDim.ok ? "suffisante" : "**trop petite**"}` : "-"] : [])
      ]));
      n.titre2("Plans des gaines");
      figuresPlans(n, plans);
      const LT = lignesTrappes(plans);
      if (LT.length) {
        n.titre2("Accès, trappes et portes");
        n.tableau(["Gaines", "Compartiment", "Où", "Dimensions (mm)", "Pour", "Coupe-feu"], LT.map(l => l.slice(0, 6)));
        n.note("Dimensions minimales, largeur × hauteur. \"Proposée\" : taille choisie par l'outil, aucun texte ne la fixe. Trappes des colonnes d'eau : NF DTU 60.1 P1-1-1 (décembre 2012), § 5.6. Le degré coupe-feu ne vaut que si la gaine est elle-même coupe-feu (arrêté du 31 janvier 1986, art. 48).");
      }
      n.titre2("Schéma de colonne");
      n.figureSvg(PL.schemaColonne(c, rc, projet, { encre: "#333", largeurMax: Math.max(56, Math.min(96, Math.floor(560 / Math.max(1, c.gaines.length)))) }), `${c.nom} : une colonne par gaine, largeur représentative de son encombrement (pas à l'échelle), réseaux en unifilaire, piquages à chaque niveau, trappes en magenta`);
    }
    n.titre1("Prescriptions", true);
    n.puces(r.controles);
    n.titre1("Hypothèses");
    const fam = (DON.FAMILLES[H.batiment.famille] || {}).nom;
    n.puces([
      `Conduits rangés parallèlement à la face d'accès : ${fmt(E.ecart)} mm entre conduits, ${fmt(E.jeu)} mm aux parois, valeurs de l'outil sans texte qui les fixe.`,
      ...(eau ? [`Bande de ${fmt(E.piquage)} mm laissée libre entre la face d'accès et les colonnes d'eau et de chauffage, pour leurs piquages, vannes et raccords démontables à chaque niveau : les textes demandent de pouvoir manoeuvrer et remplacer ces organes sans déposer les canalisations (NF DTU 60.1 P1-1-1, décembre 2012, § 4.1 et 6.4.1), sans chiffrer cette place ; valeur de l'outil.`] : []),
      `Isolants comptés dans les dimensions : VMC ${fmt(E.isolantVmc)} mm, ECS ${fmt(E.isolantEcs)} mm, bouclage ${fmt(E.isolantBouclage)} mm, chauffage ${fmt(E.isolantChauffage)} mm, eau froide ${fmt(E.isolantEf)} mm.`,
      `Cloison de ${fmt(E.cloison)} mm entre compartiments ; la gaine du gaz a des parois de 5 cm au moins (NF DTU 61.1 P5, juin 2010, § 7.1.3), la gaine électrique est séparée des fluides par une paroi EI 60 (NF C 14-100, juillet 2021, § 7.2.1).`,
      ...(fam ? [`Bâtiment d'habitation de la ${fam} (arrêté du 31 janvier 1986 modifié).`] : []),
      "Débits, diamètres et métrés : voir la note de calcul des gaines techniques."
    ]);
    n.titre1("Sources");
    n.puces([
      "NF DTU 60.1 P1-1-1 (décembre 2012) : § 5.6 trappes d'accès aux raccords, § 6.4.1 vannes d'arrêt, § 6.4.3 purgeurs",
      "NF DTU 60.1 P1-1-2 (décembre 2012) : § 5.3 accès aux raccords démontables des évacuations",
      "NF DTU 60.33 P1-1 (octobre 2007) : § 4.3.2.2 chutes en PVC dans une gaine sans trappe",
      "NF DTU 68.3 P1-1-2 (juin 2013) : § 7.4.5.1 trappe au pied du collecteur VMC",
      "NF DTU 61.1 P3 et P5 (juin 2010) : gaine réservée au gaz, parois, accès et ventilation",
      "NF C 14-100 (juillet 2021) : § 7.2.1 et 7.3.2, tableau 18, gaine de colonne électrique",
      "Arrêté du 31 janvier 1986 modifié : art. 47 et 48, gaines et trappes"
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
    ["NF DTU 60.11 P3 (août 2013)", "descentes d'eaux pluviales (moteur de la Calculette Eaux pluviales)"],
    ["NF DTU 60.11 P1-1 (août 2013)", "colonnes d'eau froide et d'eau chaude (moteur de la Calculette Eau froide)"],
    ["Guide COSTIC 2021", "bouclage : méthode des pertes et tubes de retour (repris de la Calculette ECS et Bouclage)"],
    ["Guide RAGE Circuits hydrauliques (2015) et NF DTU 65.16 P1-1", "colonnes de chauffage (moteur de la Calculette Chauffage et eau glacée)"],
    ["NF DTU 61.1 P3 et P5 (juin 2010)", "gaz : gaine réservée (P3 § 4.3.1.2.1 ; P5 § 7.2.1), parois de 5 cm au moins (P5 § 7.1.3), accès (§ 7.1.4), ventilation (§ 7.2.3.1)"],
    ["NF C 14-100 (juillet 2021)", "gaine de colonne électrique : § 7.2.1 paroi EI 60, § 7.3.2 dimensions et porte, tableau 18"],
    ["NF DTU 60.1 P1-1-1 (décembre 2012)", "§ 5.6 raccords démontables accessibles par trappe ou panneau de 0,40 × 0,60 m au moins, § 6.4.1 vannes, § 6.4.3 purgeurs"],
    ["NF DTU 60.1 P1-1-2 (décembre 2012) et NF DTU 60.33 P1-1 (octobre 2007)", "accès aux raccords démontables des chutes (§ 5.3) ; chutes en PVC collé sans trappe (§ 4.3.2.2)"],
    ["Arrêté du 31 janvier 1986 modifié", "protection contre l'incendie des bâtiments d'habitation, art. 47 et 48 (coffrages, gaines et trappes)"]
  ];
  const APROPOS = {
    versions: [{ v: "2", date: "2026-12-05", titre: "Pour l'architecte", texte: "Gaines en compartiments (fluides, gaz, électricité, courants faibles), dimensions intérieures finies isolants compris, face d'accès en magenta avec trappes et portes cotées, tableau des accès, colonnes d'eau et de chauffage portées par la gaine choisie, schéma de colonne en unifilaire avec piquages, images PNG et rapport pour l'architecte." },
      { v: "1", date: "2026-12-04", titre: "Première version", texte: "Remplace la calculette Excel de schéma de colonne (version 3.06 de 2011) : grille étages × gaines, tous les réseaux d'une gaine de logement, VMC autoréglable ou hygroréglable selon l'avis technique choisi, encombrement et plan de chaque gaine, note de calcul et pilotage par une IA." }],
    outil: [["Calcul", "dans le navigateur, rien n'est envoyé"], ["Avis techniques relevés", String((G.avisTechniques().liste || []).length)]],
    methode: `<p>Chaque case de la grille raccorde à la gaine les pièces humides d'un logement et, si ses colonnes l'alimentent, le logement entier. Les charges se cumulent étage par étage vers l'extrémité de chaque réseau : vers le haut pour la VMC, vers le bas pour les chutes, les descentes et les colonnes. Une gaine dévoyée rejoint une autre gaine à l'étage choisi, chaque réseau dans son sens d'écoulement : chutes, descente EP et colonnes si elle est au-dessus de cet étage, VMC si elle est au-dessous ; les dévoiements peuvent s'enchaîner.</p><p>VMC : débit de dimensionnement de chaque bouche (arrêté de 1982 en autoréglable, annexe de l'avis technique en hygroréglable), foisonnement colonne par colonne (k selon le nombre de bouches concernées, 1 sur une colonne qui dessert un appareil à gaz), fuites de 12 % ou 5 %, diamètre de la partie verticale par le tableau 1 du NF DTU 68.3 P1-1-2. Chutes EU et EV : NF DTU 60.11 P2, diamètre constant calculé au pied. Colonnes EF et ECS : NF DTU 60.11 P1-1, méthode générale, 1,5 m/s en colonne montante. Bouclage : méthode des pertes du guide COSTIC. Chauffage : perte linéique proche de 10 mmCE/m, 15 au plus.</p><p>Encombrement : conduits des fluides rangés en une à trois rangées parallèles à la face d'accès, écarts, jeux et isolants saisis. Aucun texte ne définit une gaine accessible : ils demandent de pouvoir manoeuvrer et remplacer les organes sans déposer les canalisations (NF DTU 60.1 P1-1-1 § 4.1). Les colonnes qui en portent à leurs piquages (eau froide, ECS, bouclage, chauffage) sont donc au premier rang, côté trappe, avec devant elles une bande libre de profondeur saisie pour leurs piquages, vannes et raccords démontables à chaque niveau. VMC, fumées, chutes et descente EP se rangent derrière ou à côté : la VMC et les fumées ont leurs accès à des niveaux donnés, les chutes et la descente EP sont admises en gaine sans accès. On retient la plus petite surface dans les limites saisies, largeur de la trappe comprise. Le gaz (gaine réservée, NF DTU 61.1 P5), l'électricité (gaine de colonne de la NF C 14-100, tableau 18) et les courants faibles ont chacun leur compartiment, séparé par une cloison. Les dimensions données sont intérieures et finies, isolants compris. Accès : trappe de 400 × 600 mm au moins à chaque étage desservi par les colonnes d'eau et de chauffage, trappe au pied et panneaux d'accès du conduit VMC, porte de la gaine électrique selon sa capacité.</p><p>Points douteux relevés dans les avis techniques : ${esc((G.avisTechniques().liste || []).map(a => `${a.reference} : ${(a.doutes || []).length}`).join(" ; "))}. Le détail est dans les relevés du projet (docs/releves).</p>`,
    sources: SOURCES
  };
  const AIDES_PAGE = {
    systeme: ["Système de VMC", "<p>Autoréglable : débits de l'arrêté du 24 mars 1982, art. 3 ; bouche de cuisine bi-débit temporisée au débit minimal de l'art. 4.</p><p>Hygroréglable : débits de dimensionnement par bouche donnés en annexe de l'avis technique de la gamme, selon le logement et ses pièces humides, calculés selon le CPT VMC Hygro / habitat collectif (cahier du CSTB 3827_V1).</p>"],
    fuites: ["Fuites du réseau", "<p>12 % du débit foisonné de chaque bouche ; 5 % avec des accessoires à joints de classe C au moins sur tout le réseau (NF DTU 68.3 P1-1-2 § 5.1.5.1 ; CPT 3827_V1 § 3.3.4.1).</p>"],
    cellier: ["Cellier", "<p>L'arrêté de 1982 ne fixe pas de débit pour un cellier : débit à saisir.</p>"],
    classe: ["Classe d'isolation", "<p>Coefficient de perte maximal k = a × d + b des classes de la NF EN 12828, repris du guide COSTIC 2021 par la Calculette ECS et Bouclage.</p>"],
    ecart: ["Écarts et jeux", "<p>Aucun texte trouvé ne fixe l'écart entre les conduits d'une gaine ni le jeu aux parois : valeurs par défaut de l'outil, à confirmer par l'équipe. Les conduits de VMC ne doivent pas toucher les autres conduits (NF DTU 68.3 P1-1-2 § 7.4.5.1). Aucun texte lu ne fixe non plus de distance d'intervention : voir la place des piquages.</p>"],
    piquage: ["Place des piquages", "<p>Profondeur laissée libre entre la face d'accès et les colonnes d'eau et de chauffage, pour leurs piquages, vannes d'arrêt et raccords démontables à chaque niveau. Les textes demandent de pouvoir manoeuvrer et remplacer ces organes sans déposer les canalisations, y compris après calorifugeage (NF DTU 60.1 P1-1-1 § 4.1 et 6.4.1), par une trappe ou un panneau de 0,40 m x 0,60 m au moins (§ 5.6), mais aucun ne chiffre cette place. 150 mm par défaut, valeur de l'outil à confirmer ; 0 pour ne garder que le jeu aux parois.</p>"],
    isolant: ["Isolant", "<p>Épaisseur ajoutée de chaque côté du tube pour l'encombrement, dessinée en hachures sur les plans. Valeur par défaut sans texte, à ajuster au calorifuge prescrit.</p>"],
    isolantVmc: ["Isolant VMC", "<p>Aucun texte n'impose d'isoler le collecteur VMC dans une gaine en volume chauffé : le NF DTU 68.3 P1-1-2 (§ 7.6.2.1) ne l'impose que hors volume chauffé, en maison individuelle. L'outil le compte par défaut (25 mm) pour que la place donnée à l'architecte soit définitive ; 0 si le projet ne l'isole pas.</p>"],
    cloison: ["Cloisons entre compartiments", "<p>Le gaz a sa gaine réservée, aux parois de 5 cm au moins en matériau plein (NF DTU 61.1 P5 § 7.1.3). L'électricité a sa gaine séparée des fluides par une cloison EI60 (NF C 14-100 § 7.2.1), d'épaisseur selon le produit. Valeur par défaut de l'outil : 50 mm.</p>"],
    colonnes: ["Colonnes EF, ECS et chauffage", "<p>Cochez la gaine qui porte les colonnes d'alimentation : chaque logement raccordé à cette gaine est alors alimenté par elle (eau froide, eau chaude et son bouclage, chauffage aller et retour). Un logement ne doit être alimenté que par une gaine : en général celle de sa salle de bains.</p>"],
    elec: ["Gaine électrique", "<p>Gaine de colonne réservée à l'électricité, séparée des fluides par une cloison EI60, avec sa propre porte, accessible depuis les parties communes (NF C 14-100, juillet 2021, § 7.2.1 et 7.3.2). Largeur utile et porte selon la capacité de la colonne (tableau 18), profondeur utile de 300 mm au moins, 70 cm libres devant la porte. Largeur et profondeur saisies : seulement pour agrandir.</p>"],
    ep: ["Eaux pluviales", "<p>Surface de toiture raccordée à la descente qui passe dans cette gaine : débit = intensité × surface, diamètre par le tableau 3 du NF DTU 60.11 P3.</p>"],
    devoiement: ["Dévoiement", "<p>La gaine rejoint la gaine choisie à cet étage, chaque réseau dans son sens d'écoulement. Gaine dévoyée au-dessus de cet étage (ses logements sont plus haut) : ses chutes, sa descente EP et ses colonnes EF, ECS et chauffage passent dans la gaine d'arrivée et descendent avec elle ; sa VMC continue seule jusqu'en toiture. Gaine dévoyée au-dessous (ses logements sont plus bas, par exemple pour rejoindre un caisson) : sa VMC passe dans la gaine d'arrivée et monte avec elle ; ses chutes et colonnes restent dans la gaine. Une gaine raccordée de part et d'autre de l'étage du dévoiement est refusée. Chaque colonne VMC garde son propre coefficient de foisonnement (CPT 3827_V1 § 3.3.3.1.3).</p>"],
    gaz: ["Gaz", "<p>Conduite montante saisie par son diamètre extérieur (fixée par le distributeur ou le lot gaz). Elle est placée dans une gaine réservée au gaz (NF DTU 61.1 P3 § 4.3.1.2.1 ; P5 § 7.2.1), ventilée en partie basse, à chaque plancher et en toiture (P5 § 7.2.3.1), visitable depuis les parties communes là où elle contient des accessoires (§ 7.1.4). L'outil donne le minimum géométrique (tube et jeux) : les dimensions se fixent avec le distributeur selon les branchements, détendeurs et compteurs (§ 7.1.1).</p>"]
  };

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
