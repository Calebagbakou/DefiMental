// Usage : node tools/test-sessions.mjs — teste des sessions de 20/50/100/500/1000/toutes questions sur chaque catégorie.
import { readFileSync } from "fs";
import { loadCategory, loadIndex } from "../js/questions.js";
import { buildSession, COUNTS } from "../js/quiz.js";
import { GENERATORS } from "../js/generators.js";
const fetcher = async u => ({ ok: true, json: async () => JSON.parse(readFileSync(new URL("../" + u, import.meta.url))) });
const idx = await loadIndex("questions/", fetcher); let fails = 0;
const check = (c, ok, msg) => { if (!ok) { fails++; console.log("✗", c, msg); } };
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
