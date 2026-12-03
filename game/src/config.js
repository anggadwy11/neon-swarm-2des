// NEON SWARM — central tuning. Every number the game balances on lives here.
export const W = 960;
export const H = 540;
export const PLAYER_SPEED = 265;
export const PLAYER_RADIUS = 13;
export const DASH_SPEED = 880;
export const DASH_MS = 150;
export const DASH_COOLDOWN_MS = 2400;
export const FIRE_MS = 145;
export const BULLET_SPEED = 620;
export const BULLET_LIFE_MS = 900;
export const START_LIVES = 3;
export const COMBO_WINDOW_MS = 2100;
export const COMBO_MAX = 8;
export const WAVE_REST_MS = 1600;
export const COLORS = {
  player: "#ffd23d",
  playerCore: "#fff6d8",
  bullet: "#ffe66d",
  chaser: "#ff4fa3",
  dart: "#ff8a3d",
  tank: "#b06bff",
  splitter: "#3dd6ff",
  text: "#fff3e2",
  dim: "#ffb3d9",
};
export function waveSize(wave) { return 5 + wave * 3; }
export function waveSpawnMs(wave) { return Math.max(260, 950 - wave * 75); }
export function enemySpeed(kind, wave) {
  const base = { chaser: 92, dart: 168, tank: 52, splitter: 118 }[kind] || 90;
  return base + wave * 6;
}
