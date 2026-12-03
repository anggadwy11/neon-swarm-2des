// Explosion particles + floating score popups. Pure juice, zero gameplay effect.
export class Particles {
  constructor() { this.bits = []; this.popups = []; }
  burst(x, y, color, n = 16, power = 190) {
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2 + Math.random() * 0.5;
      const sp = power * (0.35 + Math.random() * 0.85);
      this.bits.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 1, color, r: 2 + Math.random() * 3 });
    }
  }
  popup(x, y, text, color = "#ffe66d") { this.popups.push({ x, y, text, color, life: 1 }); }
  update(dt) {
    for (const b of this.bits) { b.x += b.vx * dt; b.y += b.vy * dt; b.vx *= 0.92; b.vy *= 0.92; b.life -= dt * 1.6; }
    for (const p of this.popups) { p.y -= 34 * dt; p.life -= dt * 1.1; }
    this.bits = this.bits.filter((b) => b.life > 0);
    this.popups = this.popups.filter((p) => p.life > 0);
  }
  draw(ctx) {
    for (const b of this.bits) {
      ctx.globalAlpha = Math.max(0, b.life);
      ctx.fillStyle = b.color;
      ctx.beginPath(); ctx.arc(b.x, b.y, b.r * b.life + 0.4, 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalAlpha = 1;
    ctx.font = "700 17px 'Segoe UI', system-ui, sans-serif"; ctx.textAlign = "center";
    for (const p of this.popups) {
      ctx.globalAlpha = Math.max(0, p.life);
      ctx.fillStyle = p.color; ctx.fillText(p.text, p.x, p.y);
    }
    ctx.globalAlpha = 1;
  }
}
