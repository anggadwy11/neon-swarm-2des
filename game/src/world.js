// The living arena: drifting starfield, warm nebula blobs, pulsing grid.
// Nothing here is static — the title screen sits on top of this same world.
import { W, H } from "./config.js";
import { makeRng, range } from "./rng.js";

export class World {
  constructor(seed = 1337) {
    const rng = makeRng(seed);
    this.stars = Array.from({ length: 130 }, () => ({
      x: rng() * W, y: rng() * H, r: range(rng, 0.6, 2.2),
      speed: range(rng, 6, 30), tw: range(rng, 0, Math.PI * 2),
    }));
    this.nebulae = [
      { x: 180, y: 110, r: 240, hue: "255,79,163" },
      { x: 790, y: 420, r: 280, hue: "255,154,61" },
      { x: 700, y: 90, r: 190, hue: "176,107,255" },
      { x: 240, y: 450, r: 210, hue: "61,214,255" },
    ];
    this.t = 0;
  }
  update(dt) {
    this.t += dt;
    for (const s of this.stars) {
      s.y += s.speed * dt; s.x -= s.speed * 0.25 * dt;
      if (s.y > H + 4) { s.y = -4; s.x = Math.random() * W; }
      if (s.x < -4) s.x = W + 4;
    }
  }
  draw(ctx) {
    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, "#1d0b38"); bg.addColorStop(0.55, "#2a0f3d"); bg.addColorStop(1, "#170826");
    ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
    for (const n of this.nebulae) {
      const pulse = 1 + Math.sin(this.t * 0.5 + n.x) * 0.06;
      const g = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, n.r * pulse);
      g.addColorStop(0, `rgba(${n.hue},0.20)`); g.addColorStop(1, `rgba(${n.hue},0)`);
      ctx.fillStyle = g; ctx.fillRect(n.x - n.r, n.y - n.r, n.r * 2, n.r * 2);
    }
    ctx.strokeStyle = "rgba(255,120,200,0.10)"; ctx.lineWidth = 1;
    const off = (this.t * 14) % 48;
    for (let x = -48 + off; x < W; x += 48) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
    for (let y = 0; y < H; y += 48) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
    for (const s of this.stars) {
      const a = 0.45 + 0.55 * Math.abs(Math.sin(this.t * 1.7 + s.tw));
      ctx.fillStyle = `rgba(255,240,214,${a.toFixed(3)})`;
      ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2); ctx.fill();
    }
    ctx.strokeStyle = "rgba(255,154,61,0.85)"; ctx.lineWidth = 3;
    ctx.strokeRect(1.5, 1.5, W - 3, H - 3);
  }
}
