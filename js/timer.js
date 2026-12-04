export class Timer {
  constructor(onTick, onEnd) { this.onTick = onTick; this.onEnd = onEnd; this.id = null; this.end = 0; }
  start(ms) { this.stop(); this.end = Date.now() + ms; this.id = setInterval(() => this.tick(), 100); this.tick(); }
  tick() { const l = this.left(); this.onTick(l); if (l <= 0) { this.stop(); this.onEnd(); } }
  left() { return Math.max(0, this.end - Date.now()); }
  stop() { clearInterval(this.id); this.id = null; }
}
