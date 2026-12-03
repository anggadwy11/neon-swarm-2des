// One-stick input: a single movement vector plus one dash button.
export class Input {
  constructor() {
    this.keys = new Set();
    this.dashQueued = false;
    addEventListener("keydown", (e) => {
      if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", " "].includes(e.key)) e.preventDefault();
      if (e.key === " " || e.key === "Shift") this.dashQueued = true;
      this.keys.add(e.key.toLowerCase());
    });
    addEventListener("keyup", (e) => this.keys.delete(e.key.toLowerCase()));
  }
  vector() {
    let x = 0, y = 0;
    if (this.keys.has("a") || this.keys.has("arrowleft")) x -= 1;
    if (this.keys.has("d") || this.keys.has("arrowright")) x += 1;
    if (this.keys.has("w") || this.keys.has("arrowup")) y -= 1;
    if (this.keys.has("s") || this.keys.has("arrowdown")) y += 1;
    const len = Math.hypot(x, y) || 1;
    return { x: x / len, y: y / len, active: x !== 0 || y !== 0 };
  }
  takeDash() { const d = this.dashQueued; this.dashQueued = false; return d; }
}
