// Dense HUD: score, wave, combo meter, lives and dash gauge — all big,
// all readable at thumbnail size.
import { W, COLORS } from "./config.js";

export function drawHud(ctx, s) {
  ctx.save();
  ctx.textBaseline = "top";
  // top bar
  ctx.fillStyle = "rgba(10,4,24,0.62)"; ctx.fillRect(0, 0, W, 58);
  ctx.fillStyle = "#ff9a3d"; ctx.fillRect(0, 58, W, 3);
  ctx.font = "800 30px 'Segoe UI', system-ui, sans-serif"; ctx.textAlign = "left";
  ctx.fillStyle = COLORS.text; ctx.fillText(String(s.score).padStart(6, "0"), 16, 12);
  ctx.font = "700 13px 'Segoe UI', system-ui, sans-serif"; ctx.fillStyle = COLORS.dim;
  ctx.fillText("SCORE", 17, 44 - 6);
  ctx.textAlign = "center";
  ctx.font = "800 30px 'Segoe UI', system-ui, sans-serif"; ctx.fillStyle = "#3dd6ff";
  ctx.fillText("WAVE " + s.wave, W / 2, 12);
  ctx.font = "700 13px 'Segoe UI', system-ui, sans-serif"; ctx.fillStyle = COLORS.dim;
  ctx.fillText(s.remaining + " HOSTILES LEFT", W / 2, 40);
  // combo
  ctx.textAlign = "right";
  const comboColor = s.combo >= 5 ? "#ffe66d" : s.combo >= 3 ? "#ff9a3d" : "#fff3e2";
  ctx.font = "800 30px 'Segoe UI', system-ui, sans-serif"; ctx.fillStyle = comboColor;
  ctx.fillText("x" + s.combo, W - 16, 12);
  ctx.font = "700 13px 'Segoe UI', system-ui, sans-serif"; ctx.fillStyle = COLORS.dim;
  ctx.fillText("COMBO", W - 17, 40);
  ctx.fillStyle = "rgba(255,255,255,.18)"; ctx.fillRect(W - 116, 52, 100, 4);
  ctx.fillStyle = comboColor; ctx.fillRect(W - 116, 52, 100 * s.comboFrac, 4);
  // bottom-left: lives as ships
  ctx.textAlign = "left"; ctx.font = "700 13px 'Segoe UI', system-ui, sans-serif";
  ctx.fillStyle = COLORS.dim; ctx.fillText("LIVES", 16, 540 - 46);
  for (let i = 0; i < s.lives; i++) {
    ctx.save(); ctx.translate(28 + i * 30, 540 - 18); ctx.fillStyle = COLORS.player;
    ctx.shadowColor = COLORS.player; ctx.shadowBlur = 8;
    ctx.beginPath(); ctx.moveTo(11, 0); ctx.lineTo(-8, -7); ctx.lineTo(-4, 0); ctx.lineTo(-8, 7); ctx.closePath(); ctx.fill(); ctx.restore();
  }
  // bottom-right: dash gauge
  ctx.fillStyle = COLORS.dim; ctx.fillText("DASH", W - 156, 540 - 46);
  ctx.fillStyle = "rgba(255,255,255,.18)"; ctx.fillRect(W - 156, 540 - 28, 140, 10);
  ctx.fillStyle = s.dashFrac >= 1 ? "#7dff9a" : "#3dd6ff";
  ctx.fillRect(W - 156, 540 - 28, 140 * s.dashFrac, 10);
  if (s.dashFrac >= 1) { ctx.fillStyle = "#7dff9a"; ctx.fillText("READY", W - 156, 540 - 14); }
  ctx.restore();
}
