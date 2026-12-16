// input.js — mouse, touch and keyboard. Clicks land on either panel and are
// converted to panel coordinates; arrows move a reticle shown on both panels
// at once, Enter marks it. M toggles the magnifier, H asks the firefly.

import { PANEL_W, PANEL_H } from "./scenes.js";
import { PANEL_X, PANEL_Y, VIEW_W, VIEW_H } from "./render.js";

export function attachInput(canvas, hunt, view, hooks) {
  const toView = (ev) => {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((ev.clientX - rect.left) / rect.width) * VIEW_W,
      y: ((ev.clientY - rect.top) / rect.height) * VIEW_H,
    };
  };

  const toPanel = (p) => {
    for (let side = 0; side < 2; side++) {
      const x = p.x - PANEL_X[side], y = p.y - PANEL_Y;
      if (x >= 0 && x < PANEL_W && y >= 0 && y < PANEL_H) return { x, y, side };
    }
    return null;
  };

  canvas.addEventListener("pointermove", (ev) => {
    view.mouse = toView(ev);
  });
  canvas.addEventListener("pointerleave", () => { view.mouse = null; });
  canvas.addEventListener("pointerdown", (ev) => {
    const p = toView(ev);
    view.mouse = p;
    const hit = toPanel(p);
    if (hit) hooks.mark(hit.x, hit.y);
  });

  window.addEventListener("keydown", (ev) => {
    const key = ev.key.toLowerCase();
    const step = ev.shiftKey ? 4 : 16;
    if (!view.reticle) view.reticle = { x: PANEL_W / 2, y: PANEL_H / 2 };
    let used = true;
    if (key === "arrowleft") view.reticle.x = Math.max(6, view.reticle.x - step);
    else if (key === "arrowright") view.reticle.x = Math.min(PANEL_W - 6, view.reticle.x + step);
    else if (key === "arrowup") view.reticle.y = Math.max(6, view.reticle.y - step);
    else if (key === "arrowdown") view.reticle.y = Math.min(PANEL_H - 6, view.reticle.y + step);
    else if (key === "enter" || key === " ") hooks.mark(view.reticle.x, view.reticle.y);
    else if (key === "m") view.lens = !view.lens;
    else if (key === "h") hooks.hint();
    else if (key === "n") hooks.next();
    else if (key === "r") hooks.retry();
    else if (key >= "1" && key <= "8") hooks.scene(Number(key) - 1);
    else used = false;
    if (used) ev.preventDefault();
  });
}
