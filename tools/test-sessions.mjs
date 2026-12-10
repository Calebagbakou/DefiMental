// Usage : node tools/test-sessions.mjs — teste des sessions de 20/50/100/500/1000/toutes questions sur chaque catégorie.
import { readFileSync } from "fs";
import { loadCategory, loadIndex, validateQuestion } from "../js/questions.js";
import { loadAmaQuestions } from "../js/ama.js";
import { buildSession, COUNTS, timeLimitSeconds } from "../js/quiz.js";
import { formatMathText } from "../js/math.js";
import { mentionFor } from "../js/results.js";
import { GENERATORS } from "../js/generators.js";
const fetcher = async u => ({ ok: true, json: async () => JSON.parse(readFileSync(new URL("../" + u, import.meta.url))) });
const idx = await loadIndex("questions/", fetcher); let fails = 0;
const check = (c, ok, msg) => { if (!ok) { fails++; console.log("✗", c, msg); } };
for (const [niveau, secondes] of [["facile", 3], ["moyen", 5], ["intermediaire", 7], ["difficile", 10]]) {
  check("chronomètre", timeLimitSeconds({ timeMode: "difficulty" }, { niveau }) === secondes, `${niveau} doit durer ${secondes} s`);
}
check("chronomètre", timeLimitSeconds({ timeMode: "fixed", limit: 5 }, { niveau: "difficile" }) === 5, "la durée fixe de 5 s doit être respectée");
check("chronomètre", timeLimitSeconds({ limit: 15 }, { niveau: "moyen" }) === 15, "les anciennes sessions doivent conserver leur durée fixe");
check("chronomètre AMA", timeLimitSeconds({ limit: 15 }, { niveau: "moyen", chrono: 4 }) === 4, "le chrono de base doit être utilisé sans durée supplémentaire configurée");
check("chronomètre AMA", timeLimitSeconds({ extraSeconds: 3 }, { niveau: "moyen", chrono: 4 }) === 7, "la durée supplémentaire choisie doit s'ajouter au chrono de base");
check("chronomètre AMA", timeLimitSeconds({ extraSeconds: 1 }, { niveau: "moyen", chrono: 4 }) === 5 && timeLimitSeconds({ extraSeconds: 10 }, { niveau: "moyen", chrono: 4 }) === 14, "les valeurs supplémentaires de 1 à 10 s doivent être acceptées");
check("chronomètre AMA", timeLimitSeconds({ extraSeconds: 11 }, { niveau: "moyen", chrono: 4 }) === 4, "une durée supplémentaire hors limites ne doit pas être appliquée");
check("résultats", mentionFor(90).label === "Très bien" && mentionFor(70).label === "Bien" && mentionFor(49).label === "Insuffisant", "les mentions doivent correspondre au pourcentage de bonnes réponses");
const equationHtml = formatMathText("Les solutions de x² − 10x + 21 = 0 sont :");
check("affichage mathématique", equationHtml.includes("<sup>2</sup>") && !equationHtml.includes("²"), "les exposants doivent rester lisibles sans glyphe Unicode");
const systemHtml = formatMathText("La solution du système x + y = −3 et 3x − y = 7 est :");
check("affichage mathématique", systemHtml.includes("math-system") && systemHtml.includes("x + y") && systemHtml.includes("3x"), "les systèmes doivent être affichés en deux lignes alignées");
check("affichage mathématique", formatMathText("La solution du système x + y = −3 et 3x − y = 7 est :", true).includes("\\begin{cases}"), "les systèmes doivent être mis en forme comme un système LaTeX");
check("affichage mathématique", formatMathText("log₁₀(1 000)", false).includes("<sub>10</sub>"), "les indices doivent être affichés sans glyphe Unicode spécialisé");
check("affichage mathématique", formatMathText("5ˣ = ᵐⁿ", false).includes("<sup>x</sup>"), "les exposants alphabétiques rares doivent aussi être convertis");
check("affichage mathématique", formatMathText("<img src=x>").includes("&lt;img"), "le texte des questions doit rester échappé");
const ama = await loadAmaQuestions("ama/", fetcher);
check("AMA", ama.errors.length === 0, ama.errors[0] || "les banques AMA doivent être valides");
check("AMA", ama.questions.length === 500, `${ama.questions.length} questions chargées au lieu de 500`);
check("AMA", new Set(ama.questions.map(q => q.categorie)).size === 7, "les sept thèmes AMA doivent être disponibles");
const unsupportedIndexGlyph = /[⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻⁽⁾ˣᵐⁿ₀₁₂₃₄₅₆₇₈₉₊₋ₙ]/;
check("AMA", ama.questions.every(q => [q.enonce, ...q.options, q.explication].every(text => !unsupportedIndexGlyph.test(formatMathText(text, false)))), "aucune question AMA ne doit dépendre des glyphes d'exposants ou d'indices Unicode");
const amaSession = buildSession(ama.questions.filter(q => q.categorie === "Statistiques"), { count: "all", random: false });
check("AMA", amaSession.items.length === 60 && amaSession.items.every(q => Number.isFinite(q.chrono)), "le thème Statistiques doit charger ses questions avec leur chrono");
const mediumQuestion = { id: "test-moyen", categorie: "test", sous_theme: "test", niveau: "moyen", type: "theorique", enonce: "Test ?", options: ["a", "b", "c", "d", "e"], bonne_reponse: 0, explication: "test" };
check("niveau", !validateQuestion(mediumQuestion, "test", { ids: new Set(), seen: new Set() }).length, "le niveau moyen doit être valide");
check("niveau", buildSession([mediumQuestion], { count: 1, levels: ["moyen"], groups: { qcm: true, def: false, flash: false }, random: false }).items.length === 1, "le niveau moyen doit pouvoir être filtré");
for (const cat of idx.categories) {
  const { questions, errors } = await loadCategory(cat, { fetcher, gens: Object.keys(GENERATORS) }); check(cat.id, !errors.length, errors[0]);
  const row = [];
  for (const [label, groups] of [["QCM+déf", { qcm: true, def: true, flash: false }], ["tout", { qcm: true, def: true, flash: true }]]) for (const count of COUNTS) {
    const r = buildSession(questions, { count, groups, random: true });
    const ids = r.items.map(i => i.vid), want = count === "all" ? r.items.length : Math.min(count, r.items.length);
    check(cat.id, new Set(ids).size === ids.length, `doublon vid (${label}, ${count})`);
    check(cat.id, new Set(r.items.map(i => i.enonce + "|" + i.code)).size === ids.length, `énoncé en double (${label}, ${count})`);
    check(cat.id, r.items.length === want, `taille ${r.items.length} ≠ ${want}`);
    r.items.forEach(i => { if (i.type !== "flashcard") check(cat.id, i.options.length === 5 && new Set(i.options).size === 5 && i.answer >= 0 && i.answer < 5, "options invalides " + i.vid); });
    if (count !== "all" && label === "tout") row.push(`${count}→${r.items.length}${r.warnings.length ? "*" : ""}`);
  }
  const q50 = buildSession(questions, { count: 50, levels: ["difficile"], groups: { qcm: true, def: false, flash: true } });
  check(cat.id, q50.items.every(i => i.niveau === "difficile"), "filtre de niveau");
  console.log(cat.id.padEnd(27), row.join("  "));
}
console.log(fails ? `ÉCHECS : ${fails}` : "OK : aucune anomalie (* = banque plus petite que demandé, session raccourcie proprement)"); process.exit(fails ? 1 : 0);
