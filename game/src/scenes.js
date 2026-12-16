// scenes.js — the full company: eight hand-cut dioramas (nine lies each)
// plus the atelier's twenty-four touring plates (sixteen lies each), 456
// fair differences in all. Validates its own registry at load: 32 scenes,
// every difference inside the panel and clear of its neighbours.

import { northScenes } from "./dioramas-north.js";
import { southScenes } from "./dioramas-south.js";
import { atelierScenes } from "./dioramas-atelier.js";

export const PANEL_W = 604;
export const PANEL_H = 500;

export const SCENES = [...northScenes, ...southScenes, ...atelierScenes];

export const TOTAL_DIFFS = SCENES.reduce((n, s) => n + s.diffs.length, 0);

export function validateScenes() {
  const problems = [];
  if (SCENES.length !== 32) problems.push(`expected 32 scenes, got ${SCENES.length}`);
  if (TOTAL_DIFFS !== 456) problems.push(`expected 456 differences, got ${TOTAL_DIFFS}`);
  for (const scene of SCENES) {
    const want = scene.id.startsWith("atelier-") ? 16 : 9;
    if (scene.diffs.length !== want)
      problems.push(`${scene.id}: expected ${want} differences, got ${scene.diffs.length}`);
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
