// Persistance locale (localStorage). Remplaçable par Supabase : gardez les mêmes fonctions exportées.
const K = "defimental:";
export const store = {
  get(k, d = null) { try { const v = localStorage.getItem(K + k); return v === null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem(K + k, JSON.stringify(v)); return true; } catch { return false; } },
  del(k) { try { localStorage.removeItem(K + k); } catch {} }
};
export const saveSession = s => store.set("session", s);
export const loadSession = () => store.get("session", null);
export const clearSession = () => store.del("session");
export const history = () => store.get("history", {});
export function recordResult(cat, r) {
  const h = history(), c = h[cat] || { best: 0, runs: 0 };
  c.runs++; c.best = Math.max(c.best, r.points); c.last = r; h[cat] = c; store.set("history", h);
}
