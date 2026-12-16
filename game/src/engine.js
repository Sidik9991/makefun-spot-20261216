// engine.js — hunt rules only, no DOM: marking, mistakes, hints, the clock,
// streak scoring and scene flow. Render and input read this state.

import { SCENES } from "./scenes.js";

export class Hunt {
  constructor() {
    this.sceneIdx = 0;
    this.score = 0;
    this.cleared = new Set();
    this.totalFound = 0;
    this.loadScene(0);
  }

  loadScene(idx) {
    this.sceneIdx = ((idx % SCENES.length) + SCENES.length) % SCENES.length;
    this.scene = SCENES[this.sceneIdx];
    this.found = new Set();
    this.mistakes = 0;
    this.streak = 0;
    this.hints = 3;
    this.hintIdx = -1;
    this.hintUntil = 0;
    this.timeLeft = this.scene.time;
    this.status = "playing"; // playing | cleared | failed
    this.message = `${this.scene.diffs.length} lies hide in ${this.scene.name}. Find them all.`;
    this.lastMark = null;
    this.hintCursor = 0;
  }

  get left() {
    return this.scene.diffs.length - this.found.size;
  }

  // Mark a point in panel coordinates. Returns "found" | "miss" | "done".
  mark(x, y, now) {
    if (this.status !== "playing") return "done";
    let best = -1, bestDist = Infinity;
    this.scene.diffs.forEach((d, i) => {
      if (this.found.has(i)) return;
      const dist = Math.hypot(d.x - x, d.y - y);
      if (dist < Math.max(d.r, 30) && dist < bestDist) { best = i; bestDist = dist; }
    });
    if (best >= 0) {
      this.found.add(best);
      this.totalFound++;
      this.streak++;
      const gained = 100 + (this.streak - 1) * 25;
      this.score += gained;
      if (this.hintIdx === best) this.hintIdx = -1;
      const d = this.scene.diffs[best];
      this.lastMark = { x: d.x, y: d.y, ok: true, at: now };
      if (this.left === 0) {
        const bonus = Math.round(this.timeLeft) * 2 + this.hints * 30;
        this.score += bonus;
        this.cleared.add(this.sceneIdx);
        this.status = "cleared";
        this.message = `Scene cleared — every lie found. Time + hint bonus +${bonus}. Press N for the next diorama.`;
      } else {
        this.message = `Found: ${d.label} (+${gained}). ${this.left} still hiding.`;
      }
      return "found";
    }
    this.mistakes++;
    this.streak = 0;
    this.timeLeft = Math.max(0, this.timeLeft - 5);
    this.lastMark = { x, y, ok: false, at: now };
    if (this.mistakes >= 3) {
      this.status = "failed";
      this.message = "Three wrong marks — the curtain falls. Press R to retry this diorama.";
    } else {
      this.message = `Not a difference. −5s. ${3 - this.mistakes} mistake${this.mistakes === 2 ? "" : "s"} left.`;
    }
    return "miss";
  }

  hint(now) {
    if (this.status !== "playing" || this.hints <= 0 || this.left === 0) return -1;
    const unfound = this.scene.diffs.map((_, i) => i).filter((i) => !this.found.has(i));
    this.hintCursor = (this.hintCursor + 1) % unfound.length;
    this.hintIdx = unfound[this.hintCursor];
    this.hintUntil = now + 2600;
    this.hints--;
    this.score = Math.max(0, this.score - 40);
    this.message = "A firefly circles one hiding lie (−40).";
    return this.hintIdx;
  }

  tick(dtSeconds) {
    if (this.status !== "playing") return;
    this.timeLeft -= dtSeconds;
    if (this.timeLeft <= 0) {
      this.timeLeft = 0;
      this.status = "failed";
      this.message = "The clock ran out. Press R to retry this diorama.";
    }
  }

  next() {
    this.loadScene(this.sceneIdx + 1);
  }

  retry() {
    this.loadScene(this.sceneIdx);
  }
}
