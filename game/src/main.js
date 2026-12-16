// main.js — boot, frame loop, and staged screenshot hunts (?shot=1..4) that
// freeze a real mid-hunt state: rings on found lies, several still hiding,
// the counter mid-count. ?scene=1..32 opens any of the 32 plates (eight
// hand-cut dioramas, then the atelier's twenty-four touring plates).

import { Hunt } from "./engine.js";
import { draw, VIEW_W, VIEW_H, PANEL_X, PANEL_Y } from "./render.js";
import { attachInput } from "./input.js";
import { validateScenes, TOTAL_DIFFS } from "./scenes.js";
import { sfx } from "./audio.js";

const canvas = document.getElementById("stage");
canvas.width = VIEW_W;
canvas.height = VIEW_H;
const g = canvas.getContext("2d");

const problems = validateScenes();
if (problems.length) console.warn("scene registry:", problems.join("; "));
console.info(`Almost, in Ink: 32 plates, ${TOTAL_DIFFS} differences`);

const hunt = new Hunt();
const view = { mouse: null, lens: true, reticle: null };
const params = new URLSearchParams(location.search);
if (params.get("shot") || params.get("scene")) document.body.classList.add("shot");

// Staged hunts for screenshots: genuine engine states, reached by marking
// real differences through the same code path a click takes.
const SHOTS = {
  1: { scene: 0, found: [1, 3, 6, 8, 0], time: 97, score: 640 },
  2: { scene: 1, found: [2, 4, 5, 7], time: 74, score: 520, hint: 6, lensAt: [331, 319] },
  3: { scene: 6, found: [0, 3, 5, 7, 8], time: 63, score: 780, reticle: [253, 266] },
  4: { scene: 8, found: [0, 2, 5, 8, 11, 14], time: 96, score: 910 },
};

let frozenAt = null;
const shot = SHOTS[params.get("shot")];
if (shot) {
  hunt.loadScene(shot.scene);
  const t0 = 100000;
  shot.found.forEach((i, k) => {
    const d = hunt.scene.diffs[i];
    hunt.mark(d.x, d.y, t0 + k * 400);
  });
  hunt.score = shot.score;
  hunt.timeLeft = shot.time;
  hunt.streak = shot.found.length;
  hunt.lastMark = null;
  if (shot.hint !== undefined) {
    hunt.hintIdx = shot.hint;
    hunt.hintUntil = t0 + 60000;
    hunt.hints = 2;
    hunt.message = "A firefly circles one hiding lie (−40). 5 still hiding.";
  }
  if (shot.lensAt) {
    view.lens = true;
    view.mouse = { x: PANEL_X[1] + shot.lensAt[0], y: PANEL_Y + shot.lensAt[1] };
  } else {
    view.lens = false;
  }
  if (shot.reticle) view.reticle = { x: shot.reticle[0], y: shot.reticle[1] };
  frozenAt = t0 + shot.found.length * 400 + 500;
} else if (params.get("scene")) {
  hunt.loadScene(Math.min(31, Math.max(0, Number(params.get("scene")) - 1)));
  view.lens = false;
}

const hooks = {
  mark(x, y) {
    const before = hunt.status;
    const result = hunt.mark(x, y, performance.now());
    if (result === "found") {
      sfx.found(hunt.streak);
      if (hunt.status === "cleared" && before === "playing") sfx.cleared();
    } else if (result === "miss") {
      sfx.miss();
      if (hunt.status === "failed") sfx.failed();
    }
  },
  hint() { if (hunt.hint(performance.now()) >= 0) sfx.hint(); },
  next() { hunt.next(); },
  retry() { hunt.retry(); },
  scene(i) { hunt.loadScene(i); },
};
attachInput(canvas, hunt, view, hooks);

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.1, (now - last) / 1000);
  last = now;
  if (frozenAt === null) {
    hunt.tick(dt);
    draw(g, hunt, view, now);
  } else {
    draw(g, hunt, view, frozenAt);
  }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
