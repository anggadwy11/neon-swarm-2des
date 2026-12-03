// The swarm: four enemy kinds, spawned at the arena edges in waves.
import { W, H, COLORS, enemySpeed } from "./config.js";
import { range } from "./rng.js";

const KINDS = {
  chaser:   { r: 14, hp: 1, score: 100, color: COLORS.chaser },
  dart:     { r: 10, hp: 1, score: 150, color: COLORS.dart },
  tank:     { r: 24, hp: 5, score: 400, color: COLORS.tank },
  splitter: { r: 16, hp: 2, score: 250, color: COLORS.splitter },
};
export function kindForWave(rng, wave) {
  const roll = rng();
  if (wave >= 3 && roll < 0.14) return "tank";
  if (wave >= 2 && roll < 0.34) return "splitter";
  if (roll < 0.62) return "dart";
  return "chaser";
}
export class Enemy {
  constructor(rng, wave, kind) {
    const spec = KINDS[kind];
    const side = Math.floor(rng() * 4);
    const pos = [
      { x: range(rng, 30, W - 30), y: -26 }, { x: range(rng, 30, W - 30), y: H + 26 },
      { x: -26, y: range(rng, 30, H - 30) }, { x: W + 26, y: range(rng, 30, H - 30) },
    ][side];
    Object.assign(this, { kind, ...spec, x: pos.x, y: pos.y, hp: spec.hp, maxHp: spec.hp,
      speed: enemySpeed(kind, wave), phase: range(rng, 0, Math.PI * 2), wobble: range(rng, 0.4, 1.1) });
  }
  update(dt, player, t) {
    const dx = player.x - this.x, dy = player.y - this.y;
    const d = Math.hypot(dx, dy) || 1;
    const sway = Math.sin(t * 2.2 + this.phase) * this.wobble * 26;
    this.x += ((dx / d) * this.speed - (dy / d) * sway * 0.12) * dt;
    this.y += ((dy / d) * this.speed + (dx / d) * sway * 0.12) * dt;
  }
  draw(ctx, t) {
    const pulse = 1 + Math.sin(t * 5 + this.phase) * 0.10;
    ctx.save(); ctx.translate(this.x, this.y); ctx.scale(pulse, pulse);
    ctx.shadowColor = this.color; ctx.shadowBlur = 16; ctx.fillStyle = this.color;
    if (this.kind === "chaser") { ctx.beginPath(); ctx.arc(0, 0, this.r, 0, Math.PI * 2); ctx.fill(); }
    else if (this.kind === "dart") { ctx.beginPath(); ctx.moveTo(this.r + 4, 0); ctx.lineTo(-this.r, -this.r * 0.7); ctx.lineTo(-this.r, this.r * 0.7); ctx.closePath(); ctx.fill(); }
    else if (this.kind === "tank") { ctx.beginPath(); for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2 + t * 0.7; ctx[i ? "lineTo" : "moveTo"](Math.cos(a) * this.r, Math.sin(a) * this.r); } ctx.closePath(); ctx.fill(); }
    else { ctx.beginPath(); ctx.arc(0, 0, this.r, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = "#160a2a"; ctx.beginPath(); ctx.arc(0, 0, this.r * 0.45, 0, Math.PI * 2); ctx.fill(); }
    ctx.shadowBlur = 0; ctx.fillStyle = "#fff";
    ctx.beginPath(); ctx.arc(-this.r * 0.3, -this.r * 0.25, 2.4, 0, Math.PI * 2); ctx.fill();
    if (this.maxHp > 1 && this.hp < this.maxHp) {
      ctx.fillStyle = "rgba(0,0,0,.55)"; ctx.fillRect(-this.r, -this.r - 11, this.r * 2, 5);
      ctx.fillStyle = "#7dff9a"; ctx.fillRect(-this.r, -this.r - 11, this.r * 2 * (this.hp / this.maxHp), 5);
    }
    ctx.restore();
  }
}
