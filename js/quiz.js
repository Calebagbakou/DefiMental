// Moteur de sessions (logique pure, sans DOM).
import { isQcm, LEVELS } from "./questions.js";
import { GENERATORS } from "./generators.js";
export const COUNTS = [20, 50, 100, 200, 500, 1000, "all"];
const LEVEL_SECONDS = { facile: 3, moyen: 5, intermediaire: 7, difficile: 10 };
export const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const code = q => Array.isArray(q.code) ? q.code.join("\n") : q.code || "";
const base = q => ({ id: q.id, niveau: q.niveau, sous_theme: q.sous_theme, type: q.type, chrono: q.chrono });
export const points = (ok, left, limit, free) => ok ? 100 + (free ? 0 : Math.round(left / limit * 100)) : 0;
export const timeLimitSeconds = (opts, question) => Number.isFinite(question.chrono)
  ? question.chrono + (Number.isInteger(opts.extraSeconds) && opts.extraSeconds >= 1 && opts.extraSeconds <= 10 ? opts.extraSeconds : 0)
  : opts.timeMode === "difficulty" ? LEVEL_SECONDS[question.niveau] : opts.limit;

function qcm(q, rnd) {
  let o = q.options.map((t, i) => ({ t, ok: i === q.bonne_reponse }));
  if (rnd) o = shuffle(o);
  return { ...base(q), vid: q.id, enonce: q.enonce, code: code(q), options: o.map(x => x.t), answer: o.findIndex(x => x.ok), explication: q.explication };
}
// Une paire terme/définition donne deux questions (sens 0 : terme → définition, sens 1 : définition → terme).
function def(p, pool, dir) {
  const oth = shuffle(pool.filter(x => x.type === "definition" && x.id !== p.id)).slice(0, 4);
  const f = dir ? "terme" : "definition";
  const o = shuffle([p[f], ...oth.map(x => x[f])]);
  if (new Set(o).size < 5) return null;
  return { ...base(p), vid: p.id + "#" + dir, enonce: dir ? `Quelle notion correspond à : « ${p.definition} » ?` : `Que désigne « ${p.terme} » ?`, code: "", options: o, answer: o.indexOf(p[f]), explication: `${p.terme} : ${p.definition}` };
}
const flash = q => ({ ...base(q), vid: q.id, enonce: q.enonce, code: code(q), reponse: q.reponse, explication: q.reponse });

// opts : { count: nombre | "all", levels, groups:{qcm,def,flash}, random }
export function buildSession(pool, opts = {}) {
  const { count = 50, levels = LEVELS, groups = { qcm: true, def: true, flash: false }, random = true } = opts;
  const P = pool.filter(q => levels.includes(q.niveau)), ord = a => random ? shuffle(a) : a;
  const target = count === "all" ? Infinity : count, warnings = [];
  const G = {
    qcm: groups.qcm ? P.filter(isQcm) : [],
    gen: groups.qcm ? P.filter(q => q.type === "generateur") : [],
    def: groups.def ? P.filter(q => q.type === "definition") : [],
    fl: groups.flash ? P.filter(q => q.type === "flashcard") : []
  };
  const allDefs = pool.filter(q => q.type === "definition");
  const seen = new Set(), out = [];
  const push = it => { if (!it) return false; const k = (it.enonce + "|" + it.code).toLowerCase(); if (seen.has(k)) return false; seen.add(k); out.push(it); return true; };
  // Priorité : QCM rédigés, puis questions générées, puis définitions, puis défis libres.
  ord(G.qcm).forEach(q => { if (out.length < target) push(qcm(q, random)); });
  let generated = 0;
  G.gen.forEach(g => {
    const room = target === Infinity ? 100 : target - out.length;   // « Toutes » plafonne les questions générées à 100
    for (let n = 0, tries = 0; n < room && tries < room * 25; tries++) {
      const r = GENERATORS[g.generateur]();
      if (push({ ...base(g), vid: g.id + "#" + tries, enonce: r.enonce, code: "", options: r.options, answer: r.answer, explication: r.explication })) { n++; generated++; }
    }
  });
  if (out.length < target) ord(G.def.flatMap(p => [0, 1].map(d => [p, d]))).forEach(([p, d]) => { if (out.length < target) push(def(p, allDefs, d)); });
  if (out.length < target) ord(G.fl).forEach(q => { if (out.length < target) push(flash(q)); });
  const available = G.qcm.length + G.def.length * 2 + G.fl.length + generated;
  if (target !== Infinity && out.length < target) warnings.push(`La banque ne contient que ${out.length} question(s) pour ces filtres (${target} demandées) : la session est raccourcie.`);
  return { items: random ? shuffle(out) : out, available, warnings };
}
