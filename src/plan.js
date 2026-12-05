/* Calculette Gaine technique logement : dessins en SVG, pour la page et la note de calcul.
   - planGaine : la gaine vue en plan, cotes intérieures, conduits placés par le calcul
     d'encombrement (diamètre extérieur, isolant en pointillé), face d'accès en bas ;
   - schemaColonne : la cage en élévation, comme la feuille "Schéma de colonne" de l'ancien Excel,
     étages en lignes et gaines en colonnes, débits et diamètres en tête et en pied.
   Global PLAN_GT ; Node : module.exports. Les couleurs des réseaux viennent de GAINE.RESEAUX. */
(function (racine) {
  "use strict";
  const G = (racine && racine.GAINE) || (typeof require === "function" ? require("./gaine.js") : null);
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const fmt = (x, n) => x == null || !isFinite(x) ? "-" : Number(x).toLocaleString("fr-FR", { minimumFractionDigits: n || 0, maximumFractionDigits: n || 0 });
  const couleur = r => (G.RESEAUX[r] || {}).couleur || "#888";
  const court = r => (G.RESEAUX[r] || {}).court || r;

  /* Plan d'une gaine. opts : { largeur (px, 320 par défaut), titre (bool), encre (couleur du texte) } */
  function planGaine(g, opts) {
    opts = opts || {};
    const E = g && g.encombrement;
    if (!E) return "";
    const encre = opts.encre || "currentColor";
    const W = opts.largeur || 320, marge = 46, paroi = 10;
    const s = opts.echelle || Math.min((W - 2 * marge) / E.l, 220 / E.p);   // échelle commune possible entre plusieurs plans
    const lw = E.l * s, ph = E.p * s;
    const H = ph + 2 * marge + (opts.titre ? 18 : 0);
    const x0 = marge, y0 = marge + (opts.titre ? 18 : 0);
    const X = x => x0 + x * s, Y = y => y0 + ph - y * s;   // y du calcul vers le haut, accès en bas
    const p = [];
    p.push(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${Math.round(H)}" width="${W}" height="${Math.round(H)}" role="img" aria-label="Plan de la gaine ${esc(g.nom)} : ${fmt(E.l)} × ${fmt(E.p)} mm" font-family="Inter, Segoe UI, Arial, sans-serif">`);
    p.push(`<defs><pattern id="hach-${esc(g.id)}" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="6" stroke="#9a9a9a" stroke-width="1.4"/></pattern></defs>`);
    if (opts.titre) p.push(`<text x="${W / 2}" y="16" text-anchor="middle" font-size="13" font-weight="700" fill="${encre}">Gaine ${esc(g.nom)}</text>`);
    // parois hachurées sur trois côtés, face d'accès en trait mixte
    p.push(`<path d="M${x0 - paroi},${y0 + ph} V${y0 - paroi} H${x0 + lw + paroi} V${y0 + ph}" fill="none" stroke="url(#hach-${esc(g.id)})" stroke-width="${2 * paroi}"/>`);
    p.push(`<rect x="${x0}" y="${y0}" width="${lw}" height="${ph}" fill="none" stroke="${encre}" stroke-width="1.2"/>`);
    p.push(`<line x1="${x0}" y1="${y0 + ph}" x2="${x0 + lw}" y2="${y0 + ph}" stroke="${encre}" stroke-width="2.2" stroke-dasharray="10 3 2 3"/>`);
    p.push(`<text x="${x0 + lw / 2}" y="${y0 + ph + 14}" text-anchor="middle" font-size="10" fill="${encre}" opacity=".75">face d'accès (trappe)</text>`);
    // conduits
    for (const c of E.positions) {
      const cx = X(c.x), cy = Y(c.y), col = couleur(c.reseau);
      if (c.rect) {
        p.push(`<rect x="${cx - c.w * s / 2}" y="${cy - c.h * s / 2}" width="${c.w * s}" height="${c.h * s}" fill="${col}" fill-opacity=".18" stroke="${col}" stroke-width="1.4" stroke-dasharray="4 2"/>`);
      } else {
        const r = c.d * s / 2, ri = (c.d / 2 + (c.isolant || 0)) * s;
        if (c.isolant > 0) p.push(`<circle cx="${cx}" cy="${cy}" r="${ri}" fill="${col}" fill-opacity=".08" stroke="${col}" stroke-width="1" stroke-dasharray="3 2"/>`);
        p.push(`<circle cx="${cx}" cy="${cy}" r="${Math.max(r, 1.5)}" fill="${col}" fill-opacity=".28" stroke="${col}" stroke-width="1.6"/>`);
      }
      const taille = Math.max(7, Math.min(11, (c.rect ? Math.min(c.w, c.h) : c.d) * s / 3));
      p.push(`<text x="${cx}" y="${cy + taille / 3}" text-anchor="middle" font-size="${taille.toFixed(1)}" font-weight="700" fill="${encre}">${esc(court(c.reseau))}</text>`);
    }
    // cotes
    const cy = y0 - paroi - 14, cx = x0 - paroi - 14;
    p.push(`<line x1="${x0}" y1="${cy}" x2="${x0 + lw}" y2="${cy}" stroke="${encre}" stroke-width=".8"/><line x1="${x0}" y1="${cy - 4}" x2="${x0}" y2="${cy + 4}" stroke="${encre}"/><line x1="${x0 + lw}" y1="${cy - 4}" x2="${x0 + lw}" y2="${cy + 4}" stroke="${encre}"/>`);
    p.push(`<text x="${x0 + lw / 2}" y="${cy - 4}" text-anchor="middle" font-size="11" font-weight="600" fill="${encre}">${fmt(E.l)}</text>`);
    p.push(`<line x1="${cx}" y1="${y0}" x2="${cx}" y2="${y0 + ph}" stroke="${encre}" stroke-width=".8"/><line x1="${cx - 4}" y1="${y0}" x2="${cx + 4}" y2="${y0}" stroke="${encre}"/><line x1="${cx - 4}" y1="${y0 + ph}" x2="${cx + 4}" y2="${y0 + ph}" stroke="${encre}"/>`);
    p.push(`<text x="${cx - 4}" y="${y0 + ph / 2}" text-anchor="middle" font-size="11" font-weight="600" fill="${encre}" transform="rotate(-90 ${cx - 4} ${y0 + ph / 2})">${fmt(E.p)}</text>`);
    p.push("</svg>");
    return p.join("");
  }

  /* Schéma de colonne d'une cage. cage : la cage du projet (étages, gaines, cellules) ; resCage : son
     résultat ; projet : pour les noms courts des pièces et des typologies. */
  function schemaColonne(cage, resCage, projet, opts) {
    opts = opts || {};
    const encre = opts.encre || "currentColor";
    const n = cage.etages.length, ng = cage.gaines.length;
    if (!ng) return "";
    const cw = opts.colonne || 92, rh = 46, gauche = 64, haut = 64, bas = 74;
    const W = gauche + ng * cw + 10, H = haut + n * rh + bas;
    const P = projet.pieces || {}, T = projet.typologies || {};
    const res = Object.fromEntries((resCage ? resCage.gaines : []).map(g => [g.id, g]));
    const xg = i => gauche + i * cw + cw / 2;
    const ye = e => haut + (n - 1 - e) * rh;   // étage 0 en bas
    const idx = Object.fromEntries(cage.gaines.map((g, i) => [g.id, i]));
    const p = [];
    p.push(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="Schéma de colonne, ${esc(cage.nom)}" font-family="Inter, Segoe UI, Arial, sans-serif">`);
    // étages
    for (let e = 0; e < n; e++) {
      const y = ye(e);
      p.push(`<line x1="${gauche - 6}" y1="${y + rh}" x2="${W - 6}" y2="${y + rh}" stroke="${encre}" stroke-opacity=".25"/>`);
      p.push(`<text x="${gauche - 10}" y="${y + rh / 2 + 4}" text-anchor="end" font-size="11" font-weight="700" fill="${encre}">${esc(cage.etages[e])}</text>`);
    }
    cage.gaines.forEach((g, i) => {
      const x = xg(i), r = res[g.id] || { reseaux: {} };
      const v = r.reseaux.vmc;
      // gaine : trait vertical sur les étages où elle reçoit quelque chose, ou sur toute la hauteur
      p.push(`<rect x="${x - 7}" y="${haut}" width="14" height="${n * rh}" fill="${encre}" fill-opacity=".05" stroke="${encre}" stroke-opacity=".35"/>`);
      p.push(`<text x="${x}" y="${haut - 34}" text-anchor="middle" font-size="12" font-weight="800" fill="${encre}">${esc(g.nom)}</text>`);
      if (v) {
        p.push(`<text x="${x}" y="${haut - 20}" text-anchor="middle" font-size="10" fill="${couleur("vmc")}" font-weight="700">${fmt(v.qmax)} m³/h</text>`);
        p.push(`<text x="${x}" y="${haut - 8}" text-anchor="middle" font-size="10" fill="${couleur("vmc")}">Ø ${fmt(v.d)}</text>`);
      }
      for (let e = 0; e < n; e++) {
        const L = ((cage.cellules[g.id] || {})[e]) || [];
        if (!L.length) continue;
        const y = ye(e);
        const lignes = L.map(rc => `${(T[rc.typo] || {}).nom ? rc.typo : rc.typo}${rc.alim ? "*" : ""} ${(rc.pieces || []).map(pid => (P[pid] || {}).court || pid).join("+")}`);
        lignes.slice(0, 3).forEach((t, k) => p.push(`<text x="${x}" y="${y + 14 + k * 11}" text-anchor="middle" font-size="9" fill="${encre}" stroke="var(--papier, #fff)" stroke-width="3" paint-order="stroke">${esc(t.length > 18 ? t.slice(0, 17) + "…" : t)}</text>`));
      }
      // pied : chutes et autres réseaux
      const pied = [];
      if (r.reseaux.eu) pied.push(`EU ${r.reseaux.eu.dn}`);
      if (r.reseaux.ev) pied.push(`EV ${r.reseaux.ev.dn}`);
      if (r.reseaux.ep) pied.push(`EP ${r.reseaux.ep.dn}`);
      pied.slice(0, 3).forEach((t, k) => p.push(`<text x="${x}" y="${haut + n * rh + 14 + k * 11}" text-anchor="middle" font-size="9.5" fill="${encre}">${esc(t)}</text>`));
      if (r.encombrement) p.push(`<text x="${x}" y="${haut + n * rh + 50}" text-anchor="middle" font-size="9" font-weight="700" fill="${encre}">${fmt(r.encombrement.l)}×${fmt(r.encombrement.p)}</text>`);
      // dévoiement
      const d = g.devoiement;
      if (d && d.vers && idx[d.vers] != null) {
        const xv = xg(idx[d.vers]), y = ye(Math.max(0, Math.min(n - 1, Number(d.etage) || 0))) + rh - 6;
        p.push(`<path d="M${x},${y} L${xv},${y}" stroke="#c0392b" stroke-width="1.6" fill="none" marker-end="url(#fleche-gt)"/>`);
      }
    });
    p.splice(1, 0, `<defs><marker id="fleche-gt" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#c0392b"/></marker></defs>`);
    p.push(`<text x="${gauche}" y="${H - 4}" font-size="9" fill="${encre}" opacity=".7">* logement alimenté par les colonnes de la gaine ; flèche rouge : dévoiement ; en pied : chutes et encombrement (mm)</text>`);
    p.push("</svg>");
    return p.join("");
  }

  /* Échelle qui fait tenir tous ces plans dans la largeur donnée : les plans d'une même liste se comparent à l'oeil. */
  function echelleCommune(gaines, largeur) {
    const L = gaines.filter(g => g && g.encombrement);
    if (!L.length) return null;
    return Math.min(...L.map(g => Math.min(((largeur || 320) - 92) / g.encombrement.l, 220 / g.encombrement.p)));
  }

  const API = { planGaine, schemaColonne, echelleCommune };
  if (typeof module !== "undefined" && module.exports) module.exports = API;
  else racine.PLAN_GT = API;
})(typeof window !== "undefined" ? window : this);
