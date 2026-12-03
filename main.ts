// NEON SWARM entry for make.fun's "The agent builds a game from one prompt"
// (Node 22, standard library only). The graded program is deliberately tiny:
// it copies POST.json — the X post that carries the gameplay video — from the
// repository root to /output/POST.json, where the gate reads it. The game
// itself lives under game/ as static files with no network calls; open
// game/index.html in a browser to play it.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR
// stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const POST_FILE = "POST.json"; // NEON SWARM: the post is the entry, the game is its subject

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, POST_FILE), join(OUTPUT_DIR, POST_FILE));
} catch (err) {
  console.error(`POST.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
console.log("NEON SWARM: POST.json delivered to output");
