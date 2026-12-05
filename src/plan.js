/* Calculette Gaine technique logement : dessins en SVG, pour la page, la note et le rapport.
   - planGaine : la gaine vue en plan, cotes intérieures finies, conduits rangés en biseau par le
     calcul d'encombrement, isolant hachuré, axes des piquages en tirets (libres de part et
     d'autre), face d'accès en magenta ;
   - schemaColonne : la cage en élévation, étages en lignes et gaines en colonnes ; chaque gaine
     a une largeur représentative de son encombrement (pas à l'échelle), ses réseaux en unifilaire
     de couleur, les piquages à chaque niveau, débits et diamètres en tête et en pied.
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

  /* Plan d'une gaine. opts : { largeur (px, 320 par défaut), titre (bool), encre (couleur du
     texte), echelle (px par mm, commune à plusieurs plans) }. Avec une échelle imposée, une gaine
     trop large pour cette largeur élargit son dessin (voir largeurPlan) au lieu de rapetisser. */
  function planGaine(g, opts) {
    opts = opts || {};
    const E = g && g.encombrement;
    if (!E) return "";
    const encre = opts.encre || "currentColor";
    const mx = 40, paroi = 9;
    const s = opts.echelle || Math.min(((opts.largeur || 320) - 2 * mx) / E.l, 240 / E.p);
    const W = opts.echelle ? largeurPlan(g, s, opts.largeur) : (opts.largeur || 320);
    const lw = E.l * s, ph = E.p * s;
    const ht = opts.titre ? 20 : 0, hautCote = 30, bas = 36;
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
    // parois hachurées sur trois côtés, intérieur de la gaine
    p.push(`<path d="M${x0 - paroi / 2},${y0 + ph} V${y0 - paroi / 2} H${x0 + lw + paroi / 2} V${y0 + ph}" fill="none" stroke="url(#hach-${id})" stroke-width="${paroi}"/>`);
    p.push(`<rect x="${x0}" y="${y0}" width="${lw}" height="${ph}" fill="none" stroke="${encre}" stroke-width="1.1"/>`);
    // axes des piquages : de paroi à paroi, dans la couleur du réseau ; le biseau les laisse libres
    for (const c of E.positions) p.push(`<line x1="${x0 + 1}" y1="${Y(c.y)}" x2="${x0 + lw - 1}" y2="${Y(c.y)}" stroke="${couleur(c.reseau)}" stroke-width=".9" stroke-dasharray="5 3" stroke-opacity=".7"/>`);
    // conduits : isolant hachuré, tube plein
    for (const c of E.positions) {
      const cx = X(c.x), cy = Y(c.y), col = couleur(c.reseau);
      const r = c.d * s / 2, ri = (c.d / 2 + (c.isolant || 0)) * s;
      if (c.isolant > 0) {
        p.push(`<circle cx="${cx}" cy="${cy}" r="${ri}" fill="var(--papier, #fff)"/>`);
        p.push(`<circle cx="${cx}" cy="${cy}" r="${ri}" fill="url(#iso-${id})" stroke="#8a6a1e" stroke-width="1"/>`);
        p.push(`<circle cx="${cx}" cy="${cy}" r="${ri}" fill="#f3dfa6" fill-opacity=".35"/>`);
      }
      // tube en pastille pleine : un fond opaque arrête la hachure de l'isolant et l'axe au bord du tube
      p.push(`<circle cx="${cx}" cy="${cy}" r="${Math.max(r, 1.5)}" fill="var(--papier, #fff)"/>`);
      p.push(`<circle cx="${cx}" cy="${cy}" r="${Math.max(r, 1.5)}" fill="${col}" fill-opacity=".30" stroke="${col}" stroke-width="1.6"/>`);
      const taille = Math.max(6.5, Math.min(11, c.d * s / 3));
      p.push(`<text x="${cx}" y="${cy + taille / 3}" text-anchor="middle" font-size="${taille.toFixed(1)}" font-weight="700" fill="${encre}" stroke="var(--papier, #fff)" stroke-width="2" stroke-opacity=".85" paint-order="stroke">${esc(court(c.reseau))}</text>`);
    }
    // face d'accès en magenta
    const yf = y0 + ph;
    p.push(`<line x1="${x0}" y1="${yf}" x2="${x0 + lw}" y2="${yf}" stroke="${MAGENTA}" stroke-width="2"/>`);
    p.push(`<text x="${x0 + lw / 2}" y="${yf + 13}" text-anchor="middle" font-size="9" font-weight="600" fill="${MAGENTA_TXT}">face d'accès</text>`);
    // cotes : largeur, profondeur
    const cy = y0 - paroi - 14, cx = x0 - paroi - 14;
    p.push(`<line x1="${x0}" y1="${cy}" x2="${x0 + lw}" y2="${cy}" stroke="${encre}" stroke-width=".8"/><line x1="${x0}" y1="${cy - 4}" x2="${x0}" y2="${cy + 4}" stroke="${encre}"/><line x1="${x0 + lw}" y1="${cy - 4}" x2="${x0 + lw}" y2="${cy + 4}" stroke="${encre}"/><text x="${x0 + lw / 2}" y="${cy - 4}" text-anchor="middle" font-size="11" font-weight="600" fill="${encre}">${fmt(E.l)}</text>`);
    p.push(`<line x1="${cx}" y1="${y0}" x2="${cx}" y2="${y0 + ph}" stroke="${encre}" stroke-width=".8"/><line x1="${cx - 4}" y1="${y0}" x2="${cx + 4}" y2="${y0}" stroke="${encre}"/><line x1="${cx - 4}" y1="${y0 + ph}" x2="${cx + 4}" y2="${y0 + ph}" stroke="${encre}"/>`);
    p.push(`<text x="${cx - 4}" y="${y0 + ph / 2}" text-anchor="middle" font-size="11" font-weight="600" fill="${encre}" transform="rotate(-90 ${cx - 4} ${y0 + ph / 2})">${fmt(E.p)}</text>`);
    // légende courte
    const iso = E.positions.filter(c => c.isolant > 0).length;
    p.push(`<text x="${W / 2}" y="${H - 5}" text-anchor="middle" font-size="8.5" fill="${encre}" opacity=".75">mm intérieurs finis${iso > 1 ? ", isolants compris" : iso ? ", isolant compris" : ""} ; tirets : axes des piquages</text>`);
    p.push("</svg>");
    return p.join("");
  }

  /* Échelle commune à une liste de plans, pour qu'ils se comparent à l'oeil : celle qui fait tenir
     chacun dans la largeur donnée, en ne comptant que LREF mm de largeur. Une gaine plus large ne
     rapetisse donc pas les autres : son dessin s'élargit (largeurPlan) et prend une ligne entière. */
  const LREF = 500;
  function echelleCommune(gaines, largeur) {
    const L = gaines.filter(g => g && g.encombrement);
    if (!L.length) return null;
    return Math.min(...L.map(g => Math.min(((largeur || 320) - 80) / Math.min(g.encombrement.l, LREF), 240 / Math.min(g.encombrement.p, LREF))));
  }
  /* Largeur en px du dessin d'une gaine à l'échelle s, au moins la largeur donnée. */
  function largeurPlan(g, s, largeur) {
    const l = g && g.encombrement ? g.encombrement.l : 0;
    return Math.max(largeur || 320, Math.ceil(l * s + 80));
  }

  /* Schéma de colonne d'une cage, unifilaire. cage : la cage du projet ; resCage : son résultat ;
     projet : pour les noms courts des pièces. opts : { encre, largeurMax (px d'une gaine) } */
  const ORDRE_SCHEMA = ["vmc", "fumees", "eu", "ev", "ep"];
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
      const charge = (k, s) => !s ? 0 : k === "vmc" ? s.qmax : (k === "eu" || k === "ev") ? s.appareils : 1;
      nets.forEach((k, j) => {
        const xl = xr(j), col = couleur(k);
        const sens = (G.RESEAUX[k] || {}).sens || "bas";
        const sec = R[k] && R[k].sections;
        let actifs = [];
        if (sec) actifs = sec.map((s, e) => s && garde(e, sens) ? e : -1).filter(e => e >= 0);
        else actifs = Array.from({ length: n }, (_, e) => e).filter(e => garde(e, sens));
        if (!actifs.length) return;
        const eMin = Math.min(...actifs), eMax = Math.max(...actifs);
        const yHaut = ye(eMax), yPied = ye(eMin) + rh;
        const ep = k === "vmc" ? 3.2 : (k === "eu" || k === "ev" || k === "ep" || k === "fumees") ? 2.4 : 1.6;
        // VMC et fumées montent en toiture, les autres partent du pied
        const y1 = sens === "haut" ? (eMax === n - 1 ? haut - 16 : yHaut) : yHaut + 6;
        const y2 = sens === "haut" ? yPied - 6 : (eMin === 0 ? yBas + 12 : yPied);
        p.push(`<line x1="${xl}" y1="${y2}" x2="${xl}" y2="${y1}" stroke="${col}" stroke-width="${ep}"/>`);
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
        const t = L.map(rc => `${rc.typo} ${(rc.pieces || []).map(pid => (P[pid] || {}).court || pid).join("+")}`).join(" / ");
        p.push(`<text x="${x0 + w / 2}" y="${ye(e) + 11}" text-anchor="middle" font-size="8" fill="${encre}" stroke="var(--papier, #fff)" stroke-width="3" paint-order="stroke">${esc(t.length > 22 ? t.slice(0, 21) + "…" : t)}</text>`);
      }
      // dévoiement
      if (d && g.devoiement && idx[g.devoiement.vers] != null) {
        const j = idx[g.devoiement.vers], xv = xs[j] + largeurs[j] / 2, yv = ye(d.indice) + rh - 8;
        const xd = x0 + w / 2;
        p.push(`<path d="M${xd},${yv} L${xv + (xv > xd ? -largeurs[j] / 2 : largeurs[j] / 2)},${yv}" stroke="#c0392b" stroke-width="1.8" fill="none" marker-end="url(#fleche-gt)"/>`);
      }
      // pied : diamètres de chaque réseau, encombrement
      nets.forEach((k, j) => {
        const v = R[k];
        const txt = k === "vmc" ? `VMC Ø ${fmt(v.d)}` : k === "fumees" ? `${court(k)} Ø ${fmt(v.de)}` : `${court(k)} ${v.dn}`;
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
    p.push(`<text x="${lx}" y="${ly}" font-size="9" fill="${encre}" opacity=".75">flèche rouge : dévoiement ; largeurs de gaine représentatives, pas à l'échelle</text>`);
    p.push("</svg>");
    return p.join("");
  }

  const API = { planGaine, schemaColonne, echelleCommune, largeurPlan, MAGENTA };
  if (typeof module !== "undefined" && module.exports) module.exports = API;
  else racine.PLAN_GT = API;
})(typeof window !== "undefined" ? window : this);
