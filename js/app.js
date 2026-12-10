import { loadIndex, loadCategory, isQcm, LEVELS } from "./questions.js";
import { loadAmaQuestions } from "./ama.js";
import { clearMath, formatMathText, typesetMath } from "./math.js";
import { buildSession, COUNTS, points, timeLimitSeconds } from "./quiz.js";
import { GENERATORS } from "./generators.js";
import { Timer } from "./timer.js";
import { Security } from "./security.js";
import { renderResults, esc } from "./results.js";
import { saveSession, loadSession, clearSession, recordResult, history } from "./storage.js";

const $ = s => document.querySelector(s), LV = { facile: "Facile", moyen: "Moyen", intermediaire: "Intermédiaire", difficile: "Difficile" }, AMA_ID = "ama-revision";
let INDEX, CAT, DATA, S, lock = false, wt, currentLimit = 10000, AMA_THEME = "global";
const sec = new Security(msg => { const w = $("#warn"); w.textContent = msg; w.classList.remove("hide"); clearTimeout(wt); wt = setTimeout(() => w.classList.add("hide"), 5000); });
const timer = new Timer(l => { $("#bar").style.width = l / (currentLimit / 100) + "%"; $("#t").textContent = Math.ceil(l / 1000); $("#t").style.color = l < 3000 ? "var(--ko)" : "var(--ac)"; }, () => answer(-1));
const show = id => ["m", "s", "g", "e"].forEach(k => $("#" + k).classList.toggle("hide", k !== id));
$("#shield button").onclick = () => sec.shield(false);

async function main() {
  try { INDEX = await loadIndex(); } catch (e) {
    $("#cats").innerHTML = `<div class="err">Impossible de charger questions/index.json (${esc(e.message)}). Ouvrez le site via un serveur web (GitHub Pages, Netlify, <code>python3 -m http.server</code>…) : le double-clic sur index.html est bloqué par le navigateur.</div>`; return;
  }
  menu();
}
function menu() {
  const h = history(), sv = loadSession();
  $("#cats").innerHTML = (sv ? `<button class="cat" id="resume">Reprendre la session en cours<small>${esc(sv.nom)} · question ${sv.i + 1} / ${sv.items.length}</small></button>` : "") +
    `<button class="cat" data-id="${AMA_ID}">AMA - Révision<small>Mathématiques, algèbre, probabilités, statistiques et autres thèmes AMA</small></button>` +
    INDEX.categories.map(c => `<button class="cat" data-id="${esc(c.id)}">${esc(c.nom)}<small>${esc(c.description)}${h[c.id] ? " · record " + h[c.id].best + " pts" : ""}</small></button>`).join("");
  $("#cats").onclick = e => { const b = e.target.closest("button"); if (!b) return; b.id === "resume" ? resume() : openCat(b.dataset.id); };
  show("m");
}
async function openCat(id) {
  $("#s").innerHTML = '<p class="mut">Chargement…</p>'; show("s");
  if (id === AMA_ID) {
    CAT = { id: AMA_ID, nom: "AMA - Révision" };
    DATA = await loadAmaQuestions();
  } else {
    CAT = INDEX.categories.find(c => c.id === id);
    DATA = await loadCategory(CAT, { gens: Object.keys(GENERATORS) });
  }
  setup();
}
function setup() {
  const q = DATA.questions, n = f => q.filter(f).length, nq = n(isQcm), nd = n(x => x.type === "definition") * 2, nf = n(x => x.type === "flashcard"), ng = n(x => x.type === "generateur");
  $("#s").innerHTML = `<button class="b g" id="back">← Thèmes</button><h1>${esc(CAT.nom)}</h1>
  <p class="s">${nq} QCM rédigés${nd ? ` · ${nd} questions de définitions` : ""}${nf ? ` · ${nf} défis à réponse libre` : ""}${ng ? " · questions générées sans limite" : ""}</p>
  ${DATA.errors.length ? `<div class="err">${DATA.errors.length} élément(s) invalide(s) ignoré(s) (détails dans la console).</div>` : ""}
  <div class="form">${CAT.id === AMA_ID ? `<label>Thème<select id="amaTheme"><option value="global">Révision globale</option>${[...new Set(q.map(x => x.categorie))].map(topic => `<option value="${esc(topic)}">${esc(topic)}</option>`).join("")}</select></label><label>Secondes à ajouter au chrono de base<select id="amaExtra">${Array.from({ length: 10 }, (_, i) => i + 1).map(s => `<option value="${s}"${s === 3 ? " selected" : ""}>+${s} s</option>`).join("")}</select></label><p class="mut">Le temps de chaque question est son chrono de base, augmenté de cette durée.</p>` : ""}
  <label>Nombre de questions<select id="cnt">${COUNTS.map(c => `<option value="${c}"${c === 50 ? " selected" : ""}>${c === "all" ? "Toutes les questions disponibles" : c}</option>`).join("")}</select></label>
  ${CAT.id === AMA_ID ? "" : `<label>Temps par question<select id="lim"><option value="5">5 s</option>${[10, 15, 20, 30].map(s => `<option value="${s}"${s === 10 ? " selected" : ""}>${s} s</option>`).join("")}<option value="difficulty">Selon le niveau (3 / 5 / 7 / 10 s)</option></select></label>`}
  <fieldset><legend>Niveaux</legend>${LEVELS.map(l => `<label class="chk"><input type="checkbox" name="lv" value="${l}" checked> ${LV[l]}</label>`).join("")}</fieldset>
  <fieldset><legend>Types de questions</legend><label class="chk"><input type="checkbox" id="gq" checked${nq + ng ? "" : " disabled"}> QCM</label>${nd ? '<label class="chk"><input type="checkbox" id="gd" checked> Définitions</label>' : ""}${nf ? '<label class="chk"><input type="checkbox" id="gf"> Défis à réponse libre (réponse à révéler)</label>' : ""}</fieldset>
  <label class="chk"><input type="checkbox" id="rnd" checked> Ordre aléatoire</label><label class="chk"><input type="checkbox" id="cc"> Mode concours (protections renforcées)</label>
  <button class="b" id="go">Lancer</button></div>`;
  $("#back").onclick = menu;
  if (CAT.id === AMA_ID) $("#amaTheme").value = AMA_THEME;
  $("#go").onclick = () => {
    const levels = [...document.querySelectorAll("[name=lv]:checked")].map(x => x.value), c = $("#cnt").value;
    const amaTheme = CAT.id === AMA_ID ? $("#amaTheme").value : null;
    if (amaTheme) AMA_THEME = amaTheme;
    const timeMode = CAT.id === AMA_ID ? "question" : $("#lim").value === "difficulty" ? "difficulty" : "fixed";
    const opts = { count: c === "all" ? "all" : +c, levels, groups: { qcm: $("#gq").checked, def: !!($("#gd") && $("#gd").checked), flash: !!($("#gf") && $("#gf").checked) }, random: $("#rnd").checked, timeMode, limit: timeMode === "fixed" ? +$("#lim").value : 10, concours: $("#cc").checked };
    if (amaTheme) { opts.amaTheme = amaTheme; opts.extraSeconds = +$("#amaExtra").value; }
    const pool = amaTheme && amaTheme !== "global" ? DATA.questions.filter(x => x.categorie === amaTheme) : DATA.questions;
    const r = buildSession(pool, opts);
    if (!r.items.length) return alert("Aucune question ne correspond à ces filtres.");
    const nom = amaTheme ? `${CAT.nom} · ${amaTheme === "global" ? "Révision globale" : amaTheme}` : CAT.nom;
    S = { cat: CAT.id, nom, opts, items: r.items, i: 0, answers: [], warnings: r.warnings }; run();
  };
}
function resume() { S = loadSession(); CAT = INDEX.categories.find(c => c.id === S.cat) || { id: S.cat, nom: S.nom }; run(); }
function run() {
  if (S.opts.concours) sec.start();
  const nt = $("#note"); nt.textContent = (S.warnings || []).join(" "); nt.classList.toggle("hide", !(S.warnings || []).length);
  show("g"); next();
}
function next() {
  if (S.i >= S.items.length) return finish();
  const it = S.items[S.i], o = $("#o"), fl = it.type === "flashcard"; lock = false;
  clearMath($("#q")); clearMath(o);
  $("#n").textContent = `${S.i + 1} / ${S.items.length}`; $("#c").textContent = S.nom + " · " + LV[it.niveau];
  $("#q").innerHTML = formatMathText(it.enonce); $("#code").textContent = it.code || ""; $("#code").classList.toggle("hide", !it.code);
  $(".tb").classList.toggle("hide", fl); $("#t").classList.toggle("hide", fl); o.innerHTML = "";
  if (fl) {
    o.innerHTML = '<button class="b" id="rv">Voir la réponse</button>';
    $("#rv").onclick = () => { o.innerHTML = `<div class="rep">${formatMathText(it.reponse)}</div><button class="b" id="yes">Je savais</button><button class="b g" id="no">À revoir</button>`; typesetMath(o); $("#yes").onclick = () => answer(1); $("#no").onclick = () => answer(0); };
    return;
  }
  it.options.forEach((t, k) => { const b = document.createElement("button"); b.innerHTML = formatMathText(t); b.onclick = () => answer(k); o.append(b); });
  typesetMath($("#q")); typesetMath(o);
  currentLimit = timeLimitSeconds(S.opts, it) * 1000;
  timer.start(currentLimit);
}
function answer(k) {
  if (lock) return; lock = true; timer.stop();
  const it = S.items[S.i], fl = it.type === "flashcard", lim = currentLimit, left = fl ? 0 : timer.left(), ok = fl ? k === 1 : k === it.answer;
  S.answers.push({ id: it.id, type: it.type, niveau: it.niveau, sous_theme: it.sous_theme, enonce: it.enonce, code: it.code, ok, timeout: !fl && k < 0, chosen: fl || k < 0 ? null : it.options[k], correct: fl ? it.reponse : it.options[it.answer], explication: it.explication, points: points(ok, left, lim, fl), t: fl ? 0 : (lim - left) / 1000 });
  if (!fl) [...$("#o").children].forEach((e, j) => { e.disabled = true; if (j === k) e.classList.add("sel"); });
  S.i++; saveSession(S); setTimeout(next, fl ? 0 : k < 0 ? 900 : 450);   // la bonne réponse n'est jamais révélée pendant le quiz
}
function finish() {
  timer.stop(); const total = S.answers.reduce((s, a) => s + a.points, 0);
  recordResult(S.cat, { points: total, ok: S.answers.filter(a => a.ok).length, n: S.answers.length, date: new Date().toISOString() });
  clearSession(); show("e");
  renderResults(S, sec, $("#e"), { clearMath, formatMath: formatMathText, typeset: typesetMath, onReplay: () => { sec.stop(); if (S.cat === AMA_ID) AMA_THEME = S.opts.amaTheme || "global"; openCat(S.cat); }, onMenu: () => { sec.stop(); menu(); } });
  scrollTo(0, 0);
}
main();
