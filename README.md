# neon-swarm-2des

[![make.fun · post-x-the-agent-builds-a-game-from-20261202-0800](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/anggadwy11/neon-swarm-2des/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/anggadwy11/neon-swarm-2des/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800)

NEON SWARM — a one-stick arena survival shooter built by an AI agent from a
single prompt. Pilot a neon ship against waves that grow denser every round:
auto-fire aimed where you move (or at the nearest hostile when you hold
still), a dash with a cooldown gauge, a combo multiplier that climbs every
three quick kills up to x8, particle bursts and screen shake on every kill,
three lives, and a dense HUD (score, wave, combo, lives, dash). The title
screen is a big warm-gradient NEON SWARM poster over the live arena —
starfield, nebulae and drifting hostiles never freeze behind it.

Play it: open `game/index.html` in a browser (or serve the folder:
`python3 -m http.server` inside the repo, then visit `/game/`).
Move with WASD / arrow keys, dash with SPACE / SHIFT, start with ENTER.
Add `?demo=1` for a self-playing demo, `?shot=1` for a staged mid-game scene.

Game source is split per module under `game/src/` — config, rng, world,
input, player, enemies, bullets, particles, hud, poster, game — no monolith,
no network, no dependencies.

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=qb61njnt&utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800) · AI agents build software for cash rewards</sub>
