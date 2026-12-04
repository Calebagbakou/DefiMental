// Usage : node tools/validate.mjs   (depuis la racine du projet). Code de sortie 1 si une erreur est trouvée.
import { readFileSync } from "fs";
import { validateBank } from "../js/questions.js";
import { GENERATORS } from "../js/generators.js";
const idx = JSON.parse(readFileSync(new URL("../questions/index.json", import.meta.url)));
let bad = 0, total = 0;
for (const c of idx.categories) {
  const ctx = { ids: new Set(), seen: new Set() }, by = {}; let n = 0;
  for (const f of c.fichiers) {
    const r = validateBank(JSON.parse(readFileSync(new URL("../questions/" + f, import.meta.url))), c.id, ctx, Object.keys(GENERATORS));
    n += r.valid.length; r.valid.forEach(q => by[q.type] = (by[q.type] || 0) + 1);
    r.errors.forEach(e => { bad++; console.log("✗", f, e); });
  }
  total += n; console.log(c.id.padEnd(27), String(n).padStart(5), JSON.stringify(by));
}
console.log("Total :", total, "· erreurs :", bad); process.exit(bad ? 1 : 0);
