// Mode concours. Limites : un navigateur ne peut pas empêcher les captures d'écran ni garantir l'intégrité d'une épreuve.
// Ces mesures dissuadent et journalisent ; elles n'appliquent AUCUNE pénalité automatique.
// Android natif : exposer window.DefiNative.setSecure(bool) qui active/désactive WindowManager.LayoutParams.FLAG_SECURE (voir README).
export class Security {
  constructor(onWarn) { this.events = []; this.on = false; this.onWarn = onWarn || (() => {}); this.L = []; }
  log(type, detail = "") { this.events.push({ t: new Date().toISOString(), type, detail }); }
  warn(type, msg, detail) { this.log(type, detail); this.onWarn(msg); }
  add(tg, ev, fn) { tg.addEventListener(ev, fn); this.L.push([tg, ev, fn]); }
  shield(v) { const s = document.getElementById("shield"); if (s) s.classList.toggle("hide", !v); }
  native(v) { try { window.DefiNative && window.DefiNative.setSecure && window.DefiNative.setSecure(v); } catch {} }
  start() {
    if (this.on) return; this.on = true; this.events = []; const d = document; d.body.classList.add("secure");
    const block = (ev, label) => this.add(d, ev, e => { e.preventDefault(); this.warn(label, "Action bloquée en mode concours (enregistrée).", ev); });
    this.add(d, "selectstart", e => e.preventDefault());
    [["contextmenu", "clic_droit"], ["copy", "copie"], ["cut", "coupe"], ["paste", "collage"], ["dragstart", "glisser"]].forEach(([a, b]) => block(a, b));
    this.add(d, "keydown", e => {
      const k = (e.key || "").toLowerCase(), m = e.ctrlKey || e.metaKey;
      if ((m && ["c", "x", "a", "s", "p", "u", "v"].includes(k)) || e.key === "F12" || (m && e.shiftKey && ["i", "j", "c"].includes(k))) { e.preventDefault(); this.warn("raccourci", "Raccourci bloqué en mode concours (enregistré).", e.key); }
      if (e.key === "PrintScreen") { this.warn("capture_ecran", "Touche de capture détectée (enregistrée) : un navigateur ne peut pas la bloquer.", "PrintScreen"); try { navigator.clipboard.writeText(""); } catch {} }
    });
    this.add(d, "visibilitychange", () => {
      if (d.hidden) { this.shield(true); this.warn("page_masquee", "Page passée en arrière-plan : questions masquées. Événement enregistré, sans pénalité automatique.", "visibilitychange"); }
      else this.log("page_revenue");
    });
    this.add(window, "blur", () => { if (!d.hidden) this.warn("focus_perdu", "La fenêtre a perdu le focus (enregistré, sans pénalité).", "blur"); });
    this.add(window, "pagehide", () => this.log("pagehide"));
    this.native(true);
  }
  stop() {
    this.L.forEach(([t, e, f]) => t.removeEventListener(e, f)); this.L = []; document.body.classList.remove("secure");
    this.shield(false); if (this.on) this.native(false); this.on = false;
  }
  summary() { const c = {}; this.events.forEach(e => { c[e.type] = (c[e.type] || 0) + 1; }); return c; }
}
