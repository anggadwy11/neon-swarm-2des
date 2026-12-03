// Title poster + end screens. The title is typography first: NEON SWARM
// huge, warm gradient, over the live arena — never a plain menu page.
import { W, H } from "./config.js";

export function drawTitle(ctx, t) {
  ctx.save(); ctx.textAlign = "center";
  const bob = Math.sin(t * 1.4) * 5;
  ctx.font = "900 118px 'Segoe UI', system-ui, sans-serif";
  const g = ctx.createLinearGradient(0, 130, 0, 260);
  g.addColorStop(0, "#ffe66d"); g.addColorStop(0.45, "#ff9a3d"); g.addColorStop(1, "#ff4fa3");
  ctx.shadowColor = "rgba(0,0,0,.8)"; ctx.shadowBlur = 0; ctx.shadowOffsetY = 7;
  ctx.fillStyle = "#1b0730";
  ctx.fillText("NEON", W / 2, 148 + bob); ctx.fillText("SWARM", W / 2, 262 + bob);
  ctx.shadowOffsetY = 0; ctx.fillStyle = g;
  ctx.fillText("NEON", W / 2, 141 + bob); ctx.fillText("SWARM", W / 2, 255 + bob);
  // ribbon
  ctx.fillStyle = "#0e7f86"; ctx.fillRect(W / 2 - 252, 292 + bob, 504, 40);
  ctx.fillStyle = "#eafffb"; ctx.font = "800 21px 'Segoe UI', system-ui, sans-serif";
  ctx.fillText("ARENA SURVIVAL SHOOTER", W / 2, 319 + bob);
  ctx.font = "700 22px 'Segoe UI', system-ui, sans-serif"; ctx.fillStyle = "#fff3e2";
  const blink = Math.floor(t * 1.6) % 2 === 0;
  if (blink) ctx.fillText("PRESS ENTER OR CLICK TO PLAY", W / 2, 384);
  ctx.font = "600 16px 'Segoe UI', system-ui, sans-serif"; ctx.fillStyle = "#ffb3d9";
  ctx.fillText("One stick to move · auto-fire · SPACE to dash · chain kills for combo x8", W / 2, 424);
  ctx.restore();
}
export function drawGameOver(ctx, s) {
  ctx.save(); ctx.fillStyle = "rgba(10,3,22,0.66)"; ctx.fillRect(0, 0, W, H);
  ctx.textAlign = "center";
  ctx.font = "900 74px 'Segoe UI', system-ui, sans-serif"; ctx.fillStyle = "#ff4fa3";
  ctx.fillText("SWARM WINS", W / 2, 168);
  ctx.font = "800 30px 'Segoe UI', system-ui, sans-serif"; ctx.fillStyle = "#fff3e2";
  ctx.fillText("SCORE " + String(s.score).padStart(6, "0") + "   ·   WAVE " + s.wave, W / 2, 268);
  ctx.font = "700 20px 'Segoe UI', system-ui, sans-serif"; ctx.fillStyle = "#ffb3d9";
  ctx.fillText("Press ENTER to dive back in", W / 2, 322);
  ctx.restore();
}
export function drawWaveBanner(ctx, wave, frac) {
  if (frac <= 0) return;
  ctx.save(); ctx.globalAlpha = Math.min(1, frac * 1.6); ctx.textAlign = "center";
  ctx.font = "900 56px 'Segoe UI', system-ui, sans-serif"; ctx.fillStyle = "#3dd6ff";
  ctx.shadowColor = "#3dd6ff"; ctx.shadowBlur = 22;
  ctx.fillText("WAVE " + wave, W / 2, 218);
  ctx.restore();
}
