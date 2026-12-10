export const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const MENTIONS = [
  { minimum: 80, label: "Très bien", tone: "very-good" },
  { minimum: 70, label: "Bien", tone: "good" },
  { minimum: 60, label: "Assez bien", tone: "fairly-good" },
  { minimum: 50, label: "Passable", tone: "passable" },
  { minimum: 0, label: "Insuffisant", tone: "insufficient" }
];
export const mentionFor = percent => MENTIONS.find(m => percent >= m.minimum);
// Mini-format sûr (le texte est d'abord échappé) : `code`, **gras**, retours à la ligne.
export const fmt = s => esc(s).replace(/`([^`]+)`/g, "<code>$1</code>").replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>").replace(/\n/g, "<br>");
const LABEL = { page_masquee: "page masquée", focus_perdu: "focus perdu", clic_droit: "clic droit", copie: "copie", coupe: "coupe", collage: "collage", glisser: "glisser-déposer", raccourci: "raccourci bloqué", capture_ecran: "touche de capture", pagehide: "page quittée", page_revenue: "retour sur la page" };

export function renderResults(S, sec, el, { onReplay, onMenu, clearMath = () => {}, formatMath = esc, typeset = () => {} }) {
  const A = S.answers, ok = A.filter(a => a.ok).length;
  const timed = A.filter(a => a.type !== "flashcard"), avg = timed.length ? (timed.reduce((s, a) => s + a.t, 0) / timed.length).toFixed(1) : "–";
  const bad = A.filter(a => !a.ok), ev = sec.summary(), nev = Object.values(ev).reduce((a, b) => a + b, 0);
  const percent = A.length ? Math.round(ok / A.length * 100) : 0, mention = mentionFor(percent);
  clearMath(el);
  el.innerHTML = `<h1>Résultat · ${esc(S.nom)}</h1><div class="result-badge ${mention.tone}" style="--ring-offset:${100 - percent}" role="img" aria-label="${ok} bonne(s) réponse(s) sur ${A.length} : ${mention.label}">
  <svg class="result-ring" viewBox="0 0 100 100" aria-hidden="true"><circle class="result-track" cx="50" cy="50" r="45" pathLength="100"></circle><circle class="result-progress" cx="50" cy="50" r="45" pathLength="100"></circle></svg>
  <div class="result-count">${ok}<span> / ${A.length}</span></div><div class="result-grade">${mention.label}</div></div>
  <p class="mut">${percent} % de bonnes réponses · temps moyen ${avg} s · ${A.filter(a => a.timeout).length} sans réponse</p>
  ${S.opts.concours ? `<div class="err"><b>Mode concours</b> : ${nev ? nev + " événement(s) enregistré(s) à titre informatif (aucune pénalité automatique) : " + Object.entries(ev).map(([k, v]) => `${LABEL[k] || k} × ${v}`).join(", ") : "aucun événement suspect enregistré"}.</div>` : ""}
  <button class="b" id="again">Rejouer</button><button class="b g" id="menu">Menu</button>
  ${bad.length ? `<h3>À revoir (${bad.length})</h3>` + bad.map(a => `<div class="err">${formatMath(a.enonce)}${a.code ? `<pre class="code">${esc(a.code)}</pre>` : "<br>"}${a.type === "flashcard" ? `<div>${formatMath(a.correct)}</div>` : `<b>✓ ${formatMath(a.correct)}</b>${a.explication ? `<br><span class="mut2">${formatMath(a.explication)}</span>` : ""}${a.chosen ? `<br><i>✗ ${formatMath(a.chosen)}</i>` : a.timeout ? "<br><i>⏱ temps écoulé</i>" : ""}`}</div>`).join("") : "<h3>Sans faute</h3>"}`;
  typeset(el);
  el.querySelector("#again").onclick = onReplay; el.querySelector("#menu").onclick = onMenu;
}
