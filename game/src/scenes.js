// scenes.js — the eight dioramas and their 72 registered differences.
// Validates its own registry at load: 8 scenes, 9 fair differences each,
// every difference inside the panel and clear of its neighbours.

import { northScenes } from "./dioramas-north.js";
import { southScenes } from "./dioramas-south.js";

export const PANEL_W = 604;
export const PANEL_H = 500;

export const SCENES = [...northScenes, ...southScenes];

export const TOTAL_DIFFS = SCENES.reduce((n, s) => n + s.diffs.length, 0);

export function validateScenes() {
  const problems = [];
  if (SCENES.length !== 8) problems.push(`expected 8 scenes, got ${SCENES.length}`);
  for (const scene of SCENES) {
    if (scene.diffs.length !== 9)
      problems.push(`${scene.id}: expected 9 differences, got ${scene.diffs.length}`);
    scene.diffs.forEach((d, i) => {
      if (d.x < 8 || d.x > PANEL_W - 8 || d.y < 8 || d.y > PANEL_H - 8)
        problems.push(`${scene.id} diff ${i} (${d.label}) outside panel`);
      if (!d.label) problems.push(`${scene.id} diff ${i} has no label`);
      scene.diffs.forEach((e, j) => {
        if (j <= i) return;
        const dist = Math.hypot(d.x - e.x, d.y - e.y);
        if (dist < 34) problems.push(`${scene.id}: "${d.label}" and "${e.label}" only ${Math.round(dist)}px apart`);
      });
    });
  }
  return problems;
}
