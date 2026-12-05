/* Calculette Gaine technique logement : dessins en SVG, pour la page, la note et le rapport.
   - planGaine : la gaine vue en plan, en compartiments (fluides, gaz, électricité, courants
     faibles), cotes intérieures finies, conduits placés par le calcul d'encombrement, isolant
     hachuré, face d'accès en magenta avec la trappe ou la porte cotée ;
   - schemaColonne : la cage en élévation, étages en lignes et gaines en colonnes ; chaque gaine
     a une largeur représentative de son encombrement (pas à l'échelle), ses réseaux en unifilaire
     de couleur, les piquages à chaque niveau, les trappes en magenta, débits et diamètres en tête
     et en pied.
   Global PLAN_GT ; Node : module.exports. Les couleurs des réseaux viennent de GAINE.RESEAUX. */
(function (racine) {
  "use strict";
  const G = (racine && racine.GAINE) || (typeof require === "function" ? require("./gaine.js") : null);
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const fmt = (x, n) => x == null || !isFinite(x) ? "-" : Number(x).toLocaleString("fr-FR", { minimumFractionDigits: n || 0, maximumFractionDigits: n || 0 });
  const couleur = r => (G.RESEAUX[r] || {}).couleur || "#888";
  const court = r => (G.RESEAUX[r] || {}).court || r;
  const MAGENTA = "#ff00ff", MAGENTA_TXT = "#c400c4";
  const idSvg = s => String(s).replace(/[^A-Za-z0-9_-]/g, "_");

  /* Symbole de la trappe de visite : rectangle barré d'une croix, diagonales d'un coin à l'autre,
     en magenta et en trait fin ; pointillé pour un accès sans dimension fixée. Le fond reprend celui
     de la page pour masquer ce qui passe dessous. */
  function symboleTrappe(x, y, l, h, pointille) {
    const tir = pointille ? ` stroke-dasharray="3 2"` : "";
    return `<g fill="none" stroke="${MAGENTA}" stroke-width="1"${tir}><rect x="${x}" y="${y}" width="${l}" height="${h}" fill="var(--papier, #fff)"/><path d="M${x},${y} L${x + l},${y + h} M${x},${y + h} L${x + l},${y}"/></g>`;
  }

  /* Libellé d'un accès : trappe l x h, porte de l, ou accès. */
  function libAcces(t) {
    if (!t) return "accès";
    if (t.l && t.h) return `trappe ${fmt(t.l)} × ${fmt(t.h)}`;
    if (t.l) return `porte de ${fmt(t.l)}`;
    return "accès";
  }

  /* Plan d'une gaine. opts : { largeur (px, 320 par défaut), titre (bool), encre (couleur du
     texte), echelle (px par mm, commune à plusieurs plans) }. Avec une échelle imposée, une gaine
     trop large pour cette largeur élargit son dessin (voir largeurPlan) au lieu de rapetisser. */
  function planGaine(g, opts) {
    opts = opts || {};
    const E = g && g.encombrement;
    if (!E) return "";
    const encre = opts.encre || "currentColor";
    const mx = 40, paroi = 9;
    const comps = E.compartiments || [{ type: "fluides", nom: "Fluides", l: E.l, p: E.p, x0: 0 }];
    const s = opts.echelle || Math.min(((opts.largeur || 320) - 2 * mx) / E.l, 220 / E.p);
    const W = opts.echelle ? largeurPlan(g, s, opts.largeur) : (opts.largeur || 320);
    const lw = E.l * s, ph = E.p * s;
    const ht = opts.titre ? 20 : 0, hautCote = 30, bas = 52, hTrappe = 16;
    const H = ht + hautCote + paroi + ph + bas;
    const x0 = (W - lw) / 2, y0 = ht + hautCote + paroi;
    const X = x => x0 + x * s, Y = y => y0 + ph - y * s;   // y du calcul vers le haut, accès en bas
    const id = idSvg(g.id);
    const p = [];
    p.push(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${Math.round(H)}" width="${W}" height="${Math.round(H)}" role="img" aria-label="Plan de la gaine ${esc(g.nom)} : ${fmt(E.l)} × ${fmt(E.p)} mm intérieurs" font-family="Inter, Segoe UI, Arial, sans-serif">`);
    p.push(`<defs>
      <pattern id="hach-${id}" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="6" stroke="#9a9a9a" stroke-width="1.4"/></pattern>
      <pattern id="iso-${id}" width="3.5" height="3.5" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)"><line x1="0" y1="0" x2="0" y2="3.5" stroke="#b08a2e" stroke-width="1.1"/></pattern>
    </defs>`);
    if (opts.titre) p.push(`<text x="${W / 2}" y="15" text-anchor="middle" font-size="13" font-weight="700" fill="${encre}">Gaine ${esc(g.nom)}</text>`);
    // parois extérieures hachurées sur trois côtés ; cloisons entre compartiments hachurées
    p.push(`<path d="M${x0 - paroi / 2},${y0 + ph} V${y0 - paroi / 2} H${x0 + lw + paroi / 2} V${y0 + ph}" fill="none" stroke="url(#hach-${id})" stroke-width="${paroi}"/>`);
    for (const c of comps) {
      if (c.cloisonAvant) p.push(`<rect x="${X(c.x0 - c.cloisonAvant)}" y="${y0}" width="${Math.max(2, c.cloisonAvant * s)}" height="${ph}" fill="#c9c9c9" stroke="#8a8a8a" stroke-width=".8"/>`);
      p.push(`<rect x="${X(c.x0)}" y="${y0 + ph - c.p * s}" width="${c.l * s}" height="${c.p * s}" fill="none" stroke="${encre}" stroke-width="1.1"/>`);
      if (c.p < E.p) p.push(`<rect x="${X(c.x0)}" y="${y0}" width="${c.l * s}" height="${(E.p - c.p) * s}" fill="url(#hach-${id})" opacity=".55"/>`);
      // nom du compartiment entre la paroi du haut et la cote, pour ne pas couvrir les conduits
      if (comps.length > 1) p.push(`<text x="${X(c.x0)}" y="${y0 - paroi - 2.5}" font-size="8" font-weight="700" fill="${encre}" opacity=".85">${esc(c.type === "gaz" ? "GAZ" : c.type === "elec" ? "ÉLEC" : c.type === "cf" ? "CF" : "FLUIDES")}</text>`);
      if (c.type === "elec" || c.type === "cf") {
        const col = couleur(c.type);
        p.push(`<rect x="${X(c.x0) + 3}" y="${y0 + ph - c.p * s + 3}" width="${Math.max(4, c.l * s - 6)}" height="${Math.max(4, c.p * s - 6)}" fill="${col}" fill-opacity=".10" stroke="${col}" stroke-dasharray="4 2"/>`);
        p.push(`<text x="${X(c.x0 + c.l / 2)}" y="${y0 + ph - c.p * s / 2 + 6}" text-anchor="middle" font-size="9" fill="${encre}">${fmt(c.l)} × ${fmt(c.p)}</text>`);
      }
    }
    // bande libre devant les colonnes d'eau et de chauffage, pour leurs piquages et vannes à chaque
    // niveau : voile magenta léger, limite en tiretés
    for (const c of comps) {
      if (!(c.bande > 0)) continue;
      const xa = X(c.x0), lb = c.l * s, hb = c.bande * s, yb = y0 + ph - hb;
      p.push(`<rect x="${xa}" y="${yb}" width="${lb}" height="${hb}" fill="${MAGENTA}" fill-opacity=".06"/>`);
      p.push(`<line x1="${xa}" y1="${yb}" x2="${xa + lb}" y2="${yb}" stroke="${MAGENTA}" stroke-width=".8" stroke-dasharray="4 2.5"/>`);
      if (hb >= 10 && lb >= 70) p.push(`<text x="${xa + lb / 2}" y="${yb + Math.min(hb / 2 + 3, 12)}" text-anchor="middle" font-size="7.5" fill="${MAGENTA_TXT}">piquages et vannes ${fmt(c.bande)}</text>`);
    }
    // conduits : isolant hachuré, tube plein
    for (const c of E.positions) {
      const cx = X(c.x), cy = Y(c.y), col = couleur(c.reseau);
      const r = c.d * s / 2, ri = (c.d / 2 + (c.isolant || 0)) * s;
      if (c.isolant > 0) {
        p.push(`<circle cx="${cx}" cy="${cy}" r="${ri}" fill="url(#iso-${id})" stroke="#8a6a1e" stroke-width="1"/>`);
        p.push(`<circle cx="${cx}" cy="${cy}" r="${ri}" fill="#f3dfa6" fill-opacity=".35"/>`);
      }
      // tube en pastille pleine : un fond opaque arrête la hachure de l'isolant au bord du tube
      p.push(`<circle cx="${cx}" cy="${cy}" r="${Math.max(r, 1.5)}" fill="var(--papier, #fff)"/>`);
      p.push(`<circle cx="${cx}" cy="${cy}" r="${Math.max(r, 1.5)}" fill="${col}" fill-opacity=".30" stroke="${col}" stroke-width="1.6"/>`);
      const taille = Math.max(6.5, Math.min(11, c.d * s / 3));
      p.push(`<text x="${cx}" y="${cy + taille / 3}" text-anchor="middle" font-size="${taille.toFixed(1)}" font-weight="700" fill="${encre}" stroke="var(--papier, #fff)" stroke-width="2" stroke-opacity=".85" paint-order="stroke">${esc(court(c.reseau))}</text>`);
    }
    // faces d'accès en magenta ; trappe ou porte dans l'épaisseur de la façade de gaine : rectangle
    // barré d'une croix (diagonales d'un coin à l'autre), trait fin, cotée dessous. Un accès sans
    // dimension fixée (gaz, chutes) est en pointillé, sur toute la largeur du compartiment.
    const trappes = g.trappes || [];
    for (const c of comps) {
      const xa = X(c.x0), xb = X(c.x0 + c.l), yf = y0 + ph, xm = (xa + xb) / 2;
      // la plus large trappe du compartiment, centrée sur les colonnes d'eau et de chauffage (x, en mm)
      const t = trappes.filter(x => x.comp === c.type && x.l).sort((a, b) => b.l - a.l)[0] || trappes.find(x => x.comp === c.type);
      p.push(`<line x1="${xa}" y1="${yf}" x2="${xb}" y2="${yf}" stroke="${MAGENTA}" stroke-width="1.5"/>`);
      if (t && t.l) {
        const lt = Math.min(t.l, c.l), cx = t.x == null ? c.l / 2 : Math.min(c.l - lt / 2, Math.max(lt / 2, t.x));
        p.push(symboleTrappe(X(c.x0 + cx - lt / 2), yf, lt * s, hTrappe, false));
      } else if (t) p.push(symboleTrappe(xa + 1, yf, xb - xa - 2, hTrappe, true));
      p.push(`<text x="${xm}" y="${yf + hTrappe + 13}" text-anchor="middle" font-size="9" font-weight="600" fill="${MAGENTA_TXT}">${esc(libAcces(t))}</text>`);
    }
    // cotes : largeur totale, largeur de chaque compartiment s'il y en a plusieurs, profondeur
    const cy = y0 - paroi - 14, cx = x0 - paroi - 14;
    const cote = (a, b, y, txt, taille) => `<line x1="${a}" y1="${y}" x2="${b}" y2="${y}" stroke="${encre}" stroke-width=".8"/><line x1="${a}" y1="${y - 4}" x2="${a}" y2="${y + 4}" stroke="${encre}"/><line x1="${b}" y1="${y - 4}" x2="${b}" y2="${y + 4}" stroke="${encre}"/><text x="${(a + b) / 2}" y="${y - 4}" text-anchor="middle" font-size="${taille}" font-weight="600" fill="${encre}">${txt}</text>`;
    p.push(cote(x0, x0 + lw, cy, fmt(E.l), 11));
    p.push(`<line x1="${cx}" y1="${y0}" x2="${cx}" y2="${y0 + ph}" stroke="${encre}" stroke-width=".8"/><line x1="${cx - 4}" y1="${y0}" x2="${cx + 4}" y2="${y0}" stroke="${encre}"/><line x1="${cx - 4}" y1="${y0 + ph}" x2="${cx + 4}" y2="${y0 + ph}" stroke="${encre}"/>`);
    p.push(`<text x="${cx - 4}" y="${y0 + ph / 2}" text-anchor="middle" font-size="11" font-weight="600" fill="${encre}" transform="rotate(-90 ${cx - 4} ${y0 + ph / 2})">${fmt(E.p)}</text>`);
    // légende courte
    const iso = E.positions.some(c => c.isolant > 0);
    p.push(`<text x="${W / 2}" y="${H - 6}" text-anchor="middle" font-size="8.5" fill="${encre}" opacity=".75">mm intérieurs finis${iso ? ", isolants compris (hachures)" : ""}</text>`);
    p.push("</svg>");
    return p.join("");
  }

  /* Échelle commune à une liste de plans, pour qu'ils se comparent à l'oeil : celle qui fait tenir
     chacun dans la largeur donnée, en ne comptant que LREF mm de largeur. Une gaine plus large
     (compartiments gaz, électricité) ne rapetisse donc pas les autres : son dessin s'élargit
     (largeurPlan) et prend une ligne entière. */
  const LREF = 500;
  function echelleCommune(gaines, largeur) {
    const L = gaines.filter(g => g && g.encombrement);
    if (!L.length) return null;
    return Math.min(...L.map(g => Math.min(((largeur || 320) - 80) / Math.min(g.encombrement.l, LREF), 220 / g.encombrement.p)));
  }
  /* Largeur en px du dessin d'une gaine à l'échelle s, au moins la largeur donnée. */
  function largeurPlan(g, s, largeur) {
    const l = g && g.encombrement ? g.encombrement.l : 0;
    return Math.max(largeur || 320, Math.ceil(l * s + 80));
  }

  /* Schéma de colonne d'une cage, unifilaire. cage : la cage du projet ; resCage : son résultat ;
     projet : pour les noms courts des pièces. opts : { encre, largeurMax (px d'une gaine) } */
  const ORDRE_SCHEMA = ["vmc", "fumees", "eu", "ev", "ep", "ef", "ecs", "bouclage", "chauffage", "gaz", "elec", "cf"];
  function schemaColonne(cage, resCage, projet, opts) {
    opts = opts || {};
    const encre = opts.encre || "currentColor";
    const n = cage.etages.length, ng = cage.gaines.length;
    if (!ng) return "";
    const P = projet.pieces || {};
    const res = Object.fromEntries((resCage ? resCage.gaines : []).map(g => [g.id, g]));
    const maxL = Math.max(1, ...Object.values(res).map(g => g.encombrement ? g.encombrement.l : 0));
    const wMax = opts.largeurMax || 96, wMin = 44, gap = 34;
    const largeurs = cage.gaines.map(g => { const r = res[g.id]; return r && r.encombrement ? Math.max(wMin, Math.round(wMax * r.encombrement.l / maxL)) : wMin; });
    const reseauxDe = r => ORDRE_SCHEMA.filter(k => r && r.reseaux[k]);
    const nPied = Math.max(1, ...cage.gaines.map(g => reseauxDe(res[g.id]).length));
    const rh = 58, gauche = 62, haut = 70, bas = 34 + nPied * 11 + 46;
    const xs = []; let x = gauche;
    largeurs.forEach(w => { xs.push(x); x += w + gap; });
    const W = x - gap + 16, H = haut + n * rh + bas;
    const ye = e => haut + (n - 1 - e) * rh;   // haut de la rangée de l'étage e (étage 0 en bas)
    const yBas = haut + n * rh;
    const idx = Object.fromEntries(cage.gaines.map((g, i) => [g.id, i]));
    const p = [];
    p.push(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="Schéma de colonne, ${esc(cage.nom)}" font-family="Inter, Segoe UI, Arial, sans-serif">`);
    p.push(`<defs><marker id="fleche-gt" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#c0392b"/></marker></defs>`);
    // planchers et noms d'étage
    for (let e = 0; e <= n; e++) {
      const y = e === n ? haut : ye(e) + rh;
      p.push(`<line x1="${gauche - 8}" y1="${y}" x2="${W - 8}" y2="${y}" stroke="${encre}" stroke-opacity="${e === 0 ? ".55" : ".22"}" stroke-width="${e === 0 ? 1.4 : 1}"/>`);
    }
    for (let e = 0; e < n; e++) p.push(`<text x="${gauche - 12}" y="${ye(e) + rh / 2 + 4}" text-anchor="end" font-size="11" font-weight="700" fill="${encre}">${esc(cage.etages[e])}</text>`);
    cage.gaines.forEach((g, i) => {
      const r = res[g.id] || { reseaux: {} }, R = r.reseaux, w = largeurs[i], x0 = xs[i];
      const nets = reseauxDe(r);
      const xr = j => x0 + (j + 1) * w / (nets.length + 1);
      // gaine : parois
      p.push(`<rect x="${x0}" y="${haut - 10}" width="${w}" height="${n * rh + 10}" fill="${encre}" fill-opacity=".035" stroke="${encre}" stroke-opacity=".55" stroke-width="1.2"/>`);
      // tête : nom, VMC
      p.push(`<text x="${x0 + w / 2}" y="${haut - 46}" text-anchor="middle" font-size="12" font-weight="800" fill="${encre}">${esc(g.nom)}</text>`);
      if (R.vmc) {
        p.push(`<text x="${x0 + w / 2}" y="${haut - 33}" text-anchor="middle" font-size="9.5" font-weight="700" fill="${couleur("vmc")}">${fmt(R.vmc.qmax)} m³/h</text>`);
        p.push(`<text x="${x0 + w / 2}" y="${haut - 22}" text-anchor="middle" font-size="9.5" fill="${couleur("vmc")}">Ø ${fmt(R.vmc.d)}</text>`);
      }
      // étendue de chaque réseau et piquages, d'après les sections du calcul
      const d = r.devoyee;
      const garde = (e, sens) => !d || (sens === "haut" ? !d.haut || e <= d.indice : !d.bas || e >= d.indice);
      const charge = (k, s) => !s ? 0 : k === "vmc" ? s.qmax : (k === "eu" || k === "ev") ? s.appareils : (k === "ef" || k === "ecs") ? s.x : k === "chauffage" ? s.P : 1;
      nets.forEach((k, j) => {
        const xl = xr(j), col = couleur(k);
        const sens = (G.RESEAUX[k] || {}).sens || "bas";
        const sec = R[k] && R[k].sections;
        let actifs = [];
        if (sec) actifs = sec.map((s, e) => s && garde(e, sens) ? e : -1).filter(e => e >= 0);
        else actifs = Array.from({ length: n }, (_, e) => e).filter(e => garde(e, sens));
        if (k === "bouclage" && R.ecs && R.ecs.sections) actifs = R.ecs.sections.map((s, e) => s && garde(e, "bas") ? e : -1).filter(e => e >= 0);
        if (!actifs.length) return;
        const eMin = Math.min(...actifs), eMax = Math.max(...actifs);
        const yHaut = ye(eMax), yPied = ye(eMin) + rh;
        const ep = k === "vmc" ? 3.2 : (k === "eu" || k === "ev" || k === "ep" || k === "fumees") ? 2.4 : 1.6;
        const tiret = (k === "bouclage" || k === "elec" || k === "cf") ? ` stroke-dasharray="4 2.5"` : k === "gaz" ? ` stroke-dasharray="7 2 1.5 2"` : "";
        // VMC et fumées montent en toiture, les autres partent du pied
        const y1 = sens === "haut" ? (eMax === n - 1 ? haut - 16 : yHaut) : yHaut + 6;
        const y2 = sens === "haut" ? yPied - 6 : (eMin === 0 ? yBas + 12 : yPied);
        p.push(`<line x1="${xl}" y1="${y2}" x2="${xl}" y2="${y1}" stroke="${col}" stroke-width="${ep}"${tiret}/>`);
        if (sens === "haut" && eMax === n - 1) p.push(`<path d="M${xl - 4},${y1 + 6} L${xl},${y1} L${xl + 4},${y1 + 6}" fill="none" stroke="${col}" stroke-width="1.8"/>`);
        if (sens === "bas" && eMin === 0 && (k === "eu" || k === "ev" || k === "ep")) p.push(`<path d="M${xl - 3.5},${yBas + 8} L${xl},${yBas + 14} L${xl + 3.5},${yBas + 8}" fill="none" stroke="${col}" stroke-width="1.6"/>`);
        // piquages : là où la charge change d'un étage à l'autre
        if (sec) for (const e of actifs) {
          const ici = charge(k, sec[e]);
          const voisin = sens === "haut" ? charge(k, e > 0 ? sec[e - 1] : null) : charge(k, e < n - 1 ? sec[e + 1] : null);
          if (ici > voisin + 1e-9) {
            const yp = ye(e) + rh * 0.6 + (j - (nets.length - 1) / 2) * 3.4;
            const versDroite = j >= nets.length / 2;
            const xb = versDroite ? x0 + w + 7 : x0 - 7;
            p.push(`<line x1="${xl}" y1="${yp}" x2="${xb}" y2="${yp}" stroke="${col}" stroke-width="1.3"/><circle cx="${xl}" cy="${yp}" r="2.3" fill="${col}"/>`);
          }
        }
      });
      // logements raccordés, en petit en haut de chaque case
      for (let e = 0; e < n; e++) {
        const L = ((cage.cellules[g.id] || {})[e]) || [];
        if (!L.length) continue;
        const t = L.map(rc => `${rc.typo}${rc.alim || g.colonnes ? "*" : ""} ${(rc.pieces || []).map(pid => (P[pid] || {}).court || pid).join("+")}`).join(" / ");
        p.push(`<text x="${x0 + w / 2}" y="${ye(e) + 11}" text-anchor="middle" font-size="8" fill="${encre}" stroke="var(--papier, #fff)" stroke-width="3" paint-order="stroke">${esc(t.length > 22 ? t.slice(0, 21) + "…" : t)}</text>`);
      }
      // trappes en magenta : au pied pour la VMC, à chaque étage desservi pour l'eau
      const tr = r.trappes || [];
      // à cheval sur la paroi gauche, sous les piquages qui partent à gauche
      const trappe = (e, lib) => p.push(`<g><title>${esc(lib)}</title>${symboleTrappe(x0 - 6, ye(e) + rh - 14, 12, 11)}</g>`);
      // un symbole par niveau où un accès est à prévoir (pied VMC, panneaux VMC, colonnes d'eau, purgeur)
      const niv = new Map();
      for (const t of tr) for (const e of t.niveaux || []) if (!niv.has(e)) niv.set(e, t.objet.split(" ; ")[0]);
      for (const [e, lib] of niv) trappe(e, lib);
      // dévoiement
      if (d && g.devoiement && idx[g.devoiement.vers] != null) {
        const j = idx[g.devoiement.vers], xv = xs[j] + largeurs[j] / 2, yv = ye(d.indice) + rh - 8;
        const xd = x0 + w / 2;
        p.push(`<path d="M${xd},${yv} L${xv + (xv > xd ? -largeurs[j] / 2 : largeurs[j] / 2)},${yv}" stroke="#c0392b" stroke-width="1.8" fill="none" marker-end="url(#fleche-gt)"/>`);
      }
      // pied : diamètres de chaque réseau, encombrement
      nets.forEach((k, j) => {
        const v = R[k];
        const txt = k === "vmc" ? `VMC Ø ${fmt(v.d)}` : (k === "eu" || k === "ev" || k === "ep") ? `${court(k)} ${v.dn}` : (k === "ef" || k === "ecs" || k === "bouclage" || k === "chauffage") ? `${court(k)} ${String(v.tube || "").replace(/\s*\(.*\)/, "")}` : (k === "gaz" || k === "fumees") ? `${court(k)} Ø ${fmt(v.de)}` : `${court(k)} ${fmt(v.l)}×${fmt(v.p)}`;
        p.push(`<text x="${x0 + w / 2}" y="${yBas + 28 + j * 11}" text-anchor="middle" font-size="8.6" fill="${couleur(k)}" font-weight="600">${esc(txt)}</text>`);
      });
      if (r.encombrement) p.push(`<text x="${x0 + w / 2}" y="${yBas + 30 + nPied * 11 + 4}" text-anchor="middle" font-size="9.5" font-weight="800" fill="${encre}">${fmt(r.encombrement.l)} × ${fmt(r.encombrement.p)}</text>`);
    });
    // légende
    const presents = ORDRE_SCHEMA.filter(k => Object.values(res).some(r => r.reseaux[k]));
    let lx = gauche; const ly = H - 12;
    for (const k of presents) {
      p.push(`<line x1="${lx}" y1="${ly - 3}" x2="${lx + 16}" y2="${ly - 3}" stroke="${couleur(k)}" stroke-width="2.4"/><text x="${lx + 20}" y="${ly}" font-size="9" fill="${encre}">${esc(court(k))}</text>`);
      lx += 30 + court(k).length * 6;
    }
    p.push(`<circle cx="${lx + 4}" cy="${ly - 3}" r="2.3" fill="${encre}"/><text x="${lx + 10}" y="${ly}" font-size="9" fill="${encre}">piquage</text>`);
    lx += 62;
    p.push(`${symboleTrappe(lx, ly - 9, 12, 10)}<text x="${lx + 16}" y="${ly}" font-size="9" fill="${encre}">trappe</text>`);
    lx += 56;
    p.push(`<text x="${lx}" y="${ly}" font-size="9" fill="${encre}" opacity=".75">* logement alimenté par la gaine ; flèche rouge : dévoiement ; largeurs de gaine représentatives, pas à l'échelle</text>`);
    p.push("</svg>");
    return p.join("");
  }

  const API = { planGaine, schemaColonne, echelleCommune, largeurPlan, libAcces, MAGENTA };
  if (typeof module !== "undefined" && module.exports) module.exports = API;
  else racine.PLAN_GT = API;
})(typeof window !== "undefined" ? window : this);
