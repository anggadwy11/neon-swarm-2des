// The player's ship: one stick to move, dash on a cooldown, auto-fire.
import { W, H, PLAYER_SPEED, PLAYER_RADIUS, DASH_SPEED, DASH_MS, DASH_COOLDOWN_MS, COLORS } from "./config.js";

export class Player {
  constructor() { this.reset(); }
  reset() {
    this.x = W / 2; this.y = H / 2; this.r = PLAYER_RADIUS;
    this.angle = -Math.PI / 2; this.dashUntil = 0; this.dashReadyAt = 0;
    this.invulnUntil = 0; this.alive = true; this.trail = [];
  }
  update(dt, move, wantDash, now) {
    if (!this.alive) return;
    if (move.active) this.angle = Math.atan2(move.y, move.x);
    const dashing = now < this.dashUntil;
    if (wantDash && now >= this.dashReadyAt && move.active) {
      this.dashUntil = now + DASH_MS; this.dashReadyAt = now + DASH_COOLDOWN_MS;
      this.invulnUntil = Math.max(this.invulnUntil, now + DASH_MS + 90);
    }
    const speed = dashing ? DASH_SPEED : PLAYER_SPEED;
    this.x = Math.min(W - this.r, Math.max(this.r, this.x + move.x * speed * dt));
    this.y = Math.min(H - this.r, Math.max(this.r, this.y + move.y * speed * dt));
    this.trail.push({ x: this.x, y: this.y, life: 1 });
    if (this.trail.length > 14) this.trail.shift();
    for (const t of this.trail) t.life -= dt * 3.2;
    this.trail = this.trail.filter((t) => t.life > 0);
  }
  dashFraction(now) { return Math.min(1, Math.max(0, 1 - (this.dashReadyAt - now) / DASH_COOLDOWN_MS)); }
  draw(ctx, now) {
    if (!this.alive) return;
    for (const t of this.trail) {
      ctx.globalAlpha = t.life * 0.35; ctx.fillStyle = COLORS.player;
      ctx.beginPath(); ctx.arc(t.x, t.y, this.r * 0.55 * t.life, 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalAlpha = 1;
    if (now < this.invulnUntil && Math.floor(now / 70) % 2 === 0) ctx.globalAlpha = 0.45;
    ctx.save(); ctx.translate(this.x, this.y); ctx.rotate(this.angle);
    ctx.shadowColor = COLORS.player; ctx.shadowBlur = 18;
    ctx.fillStyle = COLORS.player;
    ctx.beginPath(); ctx.moveTo(19, 0); ctx.lineTo(-13, -11); ctx.lineTo(-7, 0); ctx.lineTo(-13, 11); ctx.closePath(); ctx.fill();
    ctx.shadowBlur = 0; ctx.fillStyle = COLORS.playerCore;
    ctx.beginPath(); ctx.arc(2, 0, 4.6, 0, Math.PI * 2); ctx.fill();
    ctx.restore(); ctx.globalAlpha = 1;
  }
}
