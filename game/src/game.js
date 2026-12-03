// NEON SWARM — game orchestration: states, waves, collisions, combo, shake.
// Modules: config (tuning) · rng (seeded) · world (arena) · input (one stick)
// · player · enemies · bullets · particles · hud · poster (title/end art).
import { W, H, FIRE_MS, START_LIVES, COMBO_WINDOW_MS, COMBO_MAX, WAVE_REST_MS, waveSize, waveSpawnMs } from "./config.js";
import { makeRng } from "./rng.js";
import { World } from "./world.js";
import { Input } from "./input.js";
import { Player } from "./player.js";
import { Enemy, kindForWave } from "./enemies.js";
import { Bullets, aimAngle } from "./bullets.js";
import { Particles } from "./particles.js";
import { drawHud } from "./hud.js";
import { drawTitle, drawGameOver, drawWaveBanner } from "./poster.js";

const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
const params = new URLSearchParams(location.search);
const DEMO = params.has("demo");
const SEED = Number(params.get("seed") || 20261202);

class Game {
  constructor() {
    this.rng = makeRng(SEED);
    this.world = new World(SEED);
    this.input = new Input();
    this.player = new Player();
    this.bullets = new Bullets();
    this.fx = new Particles();
    this.enemies = [];
    this.state = "title";
    this.score = 0; this.lives = START_LIVES; this.wave = 0;
    this.combo = 1; this.comboUntil = 0; this.killsInWave = 0;
    this.toSpawn = 0; this.spawnAt = 0; this.nextWaveAt = 0;
    this.lastFire = 0; this.shake = 0; this.time = 0; this.bannerUntil = 0;
    this.demoDir = { x: 1, y: 0, active: true }; this.demoSwitchAt = 0;
    addEventListener("keydown", (e) => { if (e.key === "Enter") this.startOrRestart(); });
    canvas.addEventListener("pointerdown", () => this.startOrRestart());
    if (DEMO) this.startOrRestart();
  }
  startOrRestart() {
    if (this.state === "playing") return;
    this.score = 0; this.lives = START_LIVES; this.wave = 0; this.combo = 1;
    this.enemies = []; this.bullets = new Bullets(); this.fx = new Particles();
    this.player.reset(); this.state = "playing"; this.nextWave();
  }
  nextWave() {
    this.wave += 1; this.killsInWave = 0;
    this.toSpawn = waveSize(this.wave); this.spawnAt = performance.now();
    this.bannerUntil = performance.now() + 1300;
  }
  spawnOne(now) {
    this.enemies.push(new Enemy(this.rng, this.wave, kindForWave(this.rng, this.wave)));
    this.toSpawn -= 1; this.spawnAt = now + waveSpawnMs(this.wave);
  }
  demoMove(now) {
    if (now > this.demoSwitchAt) {
      const a = this.rng() * Math.PI * 2;
      this.demoDir = { x: Math.cos(a), y: Math.sin(a), active: true };
      this.demoSwitchAt = now + 700 + this.rng() * 900;
      // steer away from the nearest enemy a little
      let best = null, bd = 1e9;
      for (const e of this.enemies) { const d = (e.x - this.player.x) ** 2 + (e.y - this.player.y) ** 2; if (d < bd) { bd = d; best = e; } }
      if (best && bd < 160 * 160) { this.demoDir = { x: this.player.x - best.x, y: this.player.y - best.y, active: true }; const l = Math.hypot(this.demoDir.x, this.demoDir.y) || 1; this.demoDir.x /= l; this.demoDir.y /= l; }
    }
    return this.demoDir;
  }
  update(dt, now) {
    this.world.update(dt); this.fx.update(dt);
    if (this.state !== "playing") {
      // title world stays alive: a few decorative enemies drift through
      if (this.enemies.length < 7 && this.rng() < dt * 0.8) this.enemies.push(new Enemy(this.rng, 1, kindForWave(this.rng, 1)));
      for (const e of this.enemies) e.update(dt, { x: W / 2, y: H + 200 }, this.time);
      this.enemies = this.enemies.filter((e) => e.y < H + 60 && e.x > -60 && e.x < W + 60);
      return;
    }
    const move = DEMO ? this.demoMove(now) : this.input.vector();
    const wantDash = DEMO ? false : this.input.takeDash();
    this.player.update(dt, move, wantDash, now);
    if (this.toSpawn > 0 && now >= this.spawnAt) this.spawnOne(now);
    if (now - this.lastFire >= FIRE_MS && this.enemies.length > 0) {
      this.lastFire = now;
      this.bullets.fire(this.player.x + Math.cos(this.player.angle) * 16, this.player.y + Math.sin(this.player.angle) * 16, aimAngle(this.player, this.enemies));
    }
    this.bullets.update(dt, now);
    for (const e of this.enemies) e.update(dt, this.player, this.time);
    // bullet hits
    for (const b of [...this.bullets.list]) {
      for (const e of [...this.enemies]) {
        if ((b.x - e.x) ** 2 + (b.y - e.y) ** 2 < (e.r + 5) ** 2) {
          this.bullets.list.splice(this.bullets.list.indexOf(b), 1);
          e.hp -= 1;
          if (e.hp <= 0) this.kill(e, now);
          break;
        }
      }
    }
    // player hits
    if (now > this.player.invulnUntil) {
      for (const e of [...this.enemies]) {
        if ((e.x - this.player.x) ** 2 + (e.y - this.player.y) ** 2 < (e.r + this.player.r - 2) ** 2) {
          this.kill(e, now, false);
          this.lives -= 1; this.combo = 1; this.shake = Math.max(this.shake, 13);
          this.fx.burst(this.player.x, this.player.y, "#ffd23d", 22, 240);
          this.player.invulnUntil = now + 1400;
          if (this.lives <= 0) { this.player.alive = false; this.state = "over"; this.fx.burst(this.player.x, this.player.y, "#ff4fa3", 46, 320); }
          break;
        }
      }
    }
    if (this.toSpawn === 0 && this.enemies.length === 0 && this.state === "playing") {
      if (!this.nextWaveAt) this.nextWaveAt = now + WAVE_REST_MS;
      if (now >= this.nextWaveAt) { this.nextWaveAt = 0; this.nextWave(); }
    }
    if (now > this.comboUntil) this.combo = 1;
    this.shake = Math.max(0, this.shake - dt * 26);
  }
  kill(e, now, scored = true) {
    this.enemies.splice(this.enemies.indexOf(e), 1);
    this.fx.burst(e.x, e.y, e.color, e.kind === "tank" ? 30 : 16, 210);
    this.shake = Math.max(this.shake, e.kind === "tank" ? 10 : 5);
    if (scored) {
      // combo steps up every 3 quick kills, resets when the window lapses
      this.quickKills = (now < this.comboUntil ? (this.quickKills || 0) + 1 : 1);
      this.combo = Math.min(COMBO_MAX, 1 + Math.floor(this.quickKills / 3));
      this.comboUntil = now + COMBO_WINDOW_MS;
      const gained = e.score * this.combo;
      this.score += gained;
      this.fx.popup(e.x, e.y - 10, "+" + gained, this.combo >= 4 ? "#ffe66d" : "#fff3e2");
    }
    if (e.kind === "splitter") {
      for (let i = 0; i < 2; i++) {
        const child = new Enemy(this.rng, this.wave, "dart");
        child.x = e.x + (i ? 14 : -14); child.y = e.y + (i ? -8 : 8);
        this.enemies.push(child);
      }
    }
  }
  draw(now) {
    ctx.save();
    if (this.shake > 0.4) ctx.translate((Math.random() - 0.5) * this.shake, (Math.random() - 0.5) * this.shake);
    this.world.draw(ctx);
    for (const e of this.enemies) e.draw(ctx, this.time);
    this.bullets.draw(ctx);
    if (this.state !== "title") this.player.draw(ctx, now);
    this.fx.draw(ctx);
    ctx.restore();
    if (this.state === "title") { drawTitle(ctx, this.time); return; }
    drawHud(ctx, {
      score: this.score, wave: Math.max(1, this.wave), lives: Math.max(0, this.lives),
      combo: this.combo, comboFrac: Math.max(0, (this.comboUntil - now) / COMBO_WINDOW_MS),
      remaining: this.toSpawn + this.enemies.length, dashFrac: this.player.dashFraction(now),
    });
    drawWaveBanner(ctx, this.wave, (this.bannerUntil - now) / 1300);
    if (this.state === "over") drawGameOver(ctx, this);
  }
  frame(ts) {
    const now = ts;
    const dt = Math.min(0.033, (now - (this.prevTs || now)) / 1000 || 0.016);
    this.prevTs = now; this.time += dt;
    this.update(dt, now);
    this.draw(now);
    requestAnimationFrame((t) => this.frame(t));
  }
}
const game = new Game();
// Deterministic screenshot hooks: ?shot=game freezes a rich mid-game scene.
if (params.has("shot")) {
  game.startOrRestart();
  game.score = 12450; game.wave = 3; game.combo = 5; game.quickKills = 13;
  game.comboUntil = performance.now() + 1600;
  for (let i = 0; i < 15; i++) game.spawnOne(performance.now());
  game.player.x = 330; game.player.y = 330;
}
requestAnimationFrame((t) => game.frame(t));
