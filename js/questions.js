// Chargement par catégorie + validation des banques JSON. Aucun accès au DOM (testable sous Node).
export const LEVELS = ["facile", "moyen", "intermediaire", "difficile"];
export const TYPES = ["theorique", "code", "situation", "comparaison", "instruction", "prediction", "debogage", "interpretation", "definition", "flashcard", "generateur"];
export const isQcm = q => !["definition", "flashcard", "generateur"].includes(q.type);
const ne = s => typeof s === "string" && s.trim().length > 0;

export function validateQuestion(q, catId, ctx, gens = []) {
  const e = [];
  if (!q || !ne(q.id)) return ["id manquant"];
  if (ctx.ids.has(q.id)) e.push("id en double");
  if (q.categorie !== catId) e.push("catégorie incohérente");
  if (!LEVELS.includes(q.niveau)) e.push("niveau invalide");
  if (!TYPES.includes(q.type)) e.push("type inconnu");
  if (!ne(q.sous_theme)) e.push("sous_theme manquant");
  if (q.type === "definition") { if (!ne(q.terme) || !ne(q.definition)) e.push("terme/definition manquant"); }
  else if (q.type === "flashcard") { if (!ne(q.enonce) || !ne(q.reponse)) e.push("enonce/reponse manquant"); }
  else if (q.type === "generateur") { if (!ne(q.generateur)) e.push("generateur manquant"); else if (gens.length && !gens.includes(q.generateur)) e.push("générateur inconnu"); }
  else {
    if (!ne(q.enonce)) e.push("enonce manquant");
    if (!Array.isArray(q.options) || q.options.length !== 5 || !q.options.every(ne)) e.push("5 propositions non vides requises");
    else if (new Set(q.options).size !== 5) e.push("propositions en double");
    if (!Number.isInteger(q.bonne_reponse) || q.bonne_reponse < 0 || q.bonne_reponse > 4) e.push("bonne_reponse invalide (0 à 4)");
    if (!ne(q.explication)) e.push("explication manquante");
    if (q.code !== undefined && !(typeof q.code === "string" || Array.isArray(q.code))) e.push("code invalide");
  }
  return e;
}
const sig = q => (q.type + "|" + (q.enonce || q.terme || q.generateur) + "|" + (Array.isArray(q.code) ? q.code.join("\n") : q.code || "")).toLowerCase().replace(/\s+/g, " ");

// ctx = { ids:Set, seen:Set } partagé entre les fichiers d'une même catégorie.
export function validateBank(data, catId, ctx = { ids: new Set(), seen: new Set() }, gens = []) {
  const list = Array.isArray(data) ? data : (data && data.questions) || [], valid = [], errors = [];
  list.forEach((q, i) => {
    const e = validateQuestion(q, catId, ctx, gens), k = q && sig(q);
    if (!e.length && ctx.seen.has(k)) e.push("question dupliquée");
    if (e.length) errors.push(`${(q && q.id) || "#" + i} : ${e.join(", ")}`);
    else { ctx.ids.add(q.id); ctx.seen.add(k); valid.push(q); }
  });
  return { valid, errors };
}

const cache = new Map();
export async function loadIndex(base = "questions/", fetcher = u => fetch(u)) {
  const r = await fetcher(base + "index.json");
  if (!r.ok) throw new Error("HTTP " + r.status);
  return r.json();
}
// Chargement paresseux : seuls les fichiers de la catégorie choisie sont téléchargés (puis mis en cache).
export async function loadCategory(cat, { base = "questions/", fetcher = u => fetch(u), gens = [] } = {}) {
  if (cache.has(cat.id)) return cache.get(cat.id);
  const ctx = { ids: new Set(), seen: new Set() }, out = { questions: [], errors: [] };
  for (const f of cat.fichiers) {
    try {
      const r = await fetcher(base + f);
      if (!r.ok) throw new Error("HTTP " + r.status);
      const v = validateBank(await r.json(), cat.id, ctx, gens);
      out.questions.push(...v.valid); out.errors.push(...v.errors);
    } catch (e) { out.errors.push(`${f} : chargement impossible (${e.message})`); }
  }
  if (out.errors.length && typeof console !== "undefined") console.warn(`[${cat.id}] ${out.errors.length} problème(s)`, out.errors);
  cache.set(cat.id, out);
  return out;
}
