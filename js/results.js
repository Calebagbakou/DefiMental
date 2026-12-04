export const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
// Mini-format sûr (le texte est d'abord échappé) : `code`, **gras**, retours à la ligne.
export const fmt = s => esc(s).replace(/`([^`]+)`/g, "<code>$1</code>").replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>").replace(/\n/g, "<br>");
const LABEL = { page_masquee: "page masquée", focus_perdu: "focus perdu", clic_droit: "clic droit", copie: "copie", coupe: "coupe", collage: "collage", glisser: "glisser-déposer", raccourci: "raccourci bloqué", capture_ecran: "touche de capture", pagehide: "page quittée", page_revenue: "retour sur la page" };

export function renderResults(S, sec, el, { onReplay, onMenu }) {
  const A = S.answers, pts = A.reduce((s, a) => s + a.points, 0), ok = A.filter(a => a.ok).length;
  const timed = A.filter(a => a.type !== "flashcard"), avg = timed.length ? (timed.reduce((s, a) => s + a.t, 0) / timed.length).toFixed(1) : "–";
  const bad = A.filter(a => !a.ok), ev = sec.summary(), nev = Object.values(ev).reduce((a, b) => a + b, 0);
  el.innerHTML = `<h1>Résultat · ${esc(S.nom)}</h1><div class="big">${pts}<small> pts</small></div>
  <p class="mut">${ok} / ${A.length} bonnes réponses (${A.length ? Math.round(ok / A.length * 100) : 0} %) · temps moyen ${avg} s · ${A.filter(a => a.timeout).length} sans réponse<br>100 pts par bonne réponse + bonus de rapidité jusqu’à 100 (défis libres : 100 pts sans bonus)</p>
  ${S.opts.concours ? `<div class="err"><b>Mode concours</b> : ${nev ? nev + " événement(s) enregistré(s) à titre informatif (aucune pénalité automatique) : " + Object.entries(ev).map(([k, v]) => `${LABEL[k] || k} × ${v}`).join(", ") : "aucun événement suspect enregistré"}.</div>` : ""}
  <button class="b" id="again">Rejouer</button><button class="b g" id="menu">Menu</button>
  ${bad.length ? `<h3>À revoir (${bad.length})</h3>` + bad.map(a => `<div class="err">${esc(a.enonce)}${a.code ? `<pre class="code">${esc(a.code)}</pre>` : "<br>"}${a.type === "flashcard" ? `<div>${fmt(a.correct)}</div>` : `<b>✓ ${esc(a.correct)}</b>${a.explication ? `<br><span class="mut2">${esc(a.explication)}</span>` : ""}${a.chosen ? `<br><i>✗ ${esc(a.chosen)}</i>` : a.timeout ? "<br><i>⏱ temps écoulé</i>" : ""}`}</div>`).join("") : "<h3>Sans faute</h3>"}`;
  el.querySelector("#again").onclick = onReplay; el.querySelector("#menu").onclick = onMenu;
}
