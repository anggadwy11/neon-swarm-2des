// Auto-fire bullets: aimed along the player's last movement direction,
// or at the nearest enemy when the player holds still.
import { BULLET_SPEED, BULLET_LIFE_MS, COLORS } from "./config.js";

export class Bullets {
  constructor() { this.list = []; }
  fire(x, y, angle) {
    this.list.push({ x, y, vx: Math.cos(angle) * BULLET_SPEED, vy: Math.sin(angle) * BULLET_SPEED, born: performance.now() });
  }
  update(dt, now) {
    for (const b of this.list) { b.x += b.vx * dt; b.y += b.vy * dt; }
    this.list = this.list.filter((b) => now - b.born < BULLET_LIFE_MS && b.x > -20 && b.x < 980 && b.y > -20 && b.y < 560);
  }
  draw(ctx) {
    ctx.save(); ctx.shadowColor = COLORS.bullet; ctx.shadowBlur = 12; ctx.fillStyle = COLORS.bullet;
    for (const b of this.list) { ctx.beginPath(); ctx.arc(b.x, b.y, 4, 0, Math.PI * 2); ctx.fill(); }
    ctx.restore();
  }
}
export function aimAngle(player, enemies) {
  if (enemies.length === 0) return player.angle;
  let best = null, bestD = Infinity;
  for (const e of enemies) { const d = (e.x - player.x) ** 2 + (e.y - player.y) ** 2; if (d < bestD) { bestD = d; best = e; } }
  return Math.atan2(best.y - player.y, best.x - player.x);
}
