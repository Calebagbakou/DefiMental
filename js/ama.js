import { LEVELS } from "./questions.js";

const FILES = [
  "ama_theme1_mathematiques.json",
  "ama_theme2_algebre_lineaire_geometrie.json",
  "ama_theme3_probabilites_denombrement.json",
  "ama_theme4_statistiques.json",
  "ama_theme5_algorithmique.json",
  "ama_theme6_logique_booleenne.json",
  "ama_theme7_enigmes_suites_raisonnement.json"
];

export async function loadAmaQuestions(base = "ama/", fetcher = u => fetch(u)) {
  const out = { questions: [], errors: [] }, ids = new Set();
  for (const file of FILES) {
    try {
      const response = await fetcher(base + file);
      if (!response.ok) throw new Error("HTTP " + response.status);
      const data = await response.json();
      if (!data || !Array.isArray(data.questions)) throw new Error("format de banque invalide");
      for (const [index, q] of data.questions.entries()) {
        const valid = q && typeof q.id === "string" && q.id &&
          typeof q.categorie === "string" && q.categorie &&
          typeof q.enonce === "string" && q.enonce &&
          typeof q.sous_theme === "string" && q.sous_theme &&
          LEVELS.includes(q.niveau) &&
          Array.isArray(q.options) && q.options.length >= 2 &&
          q.options.every(option => typeof option === "string" && option) &&
          new Set(q.options).size === q.options.length &&
          Number.isInteger(q.bonne_reponse) && q.bonne_reponse >= 0 &&
          q.bonne_reponse < q.options.length &&
          typeof q.explication === "string" && q.explication &&
          Number.isFinite(q.chrono) && q.chrono > 0;
        if (!valid) {
          out.errors.push(`${file} : question #${index + 1} invalide`);
        } else if (ids.has(q.id)) {
          out.errors.push(`${file} : identifiant en double (${q.id})`);
        } else {
          ids.add(q.id);
          out.questions.push(q);
        }
      }
    } catch (error) {
      out.errors.push(`${file} : chargement impossible (${error.message})`);
    }
  }
  return out;
}
