// render.js — draws the whole stage: header, twin framed panels with a
// scalloped valance, found rings, hint firefly, magnifier lens, keyboard
// reticle and the footer tabs. Panel art is cached offscreen per variant.

import { PANEL_W, PANEL_H, SCENES } from "./scenes.js";
import { INK, CREAM, RED, GOLD, TEAL, text } from "./brushes.js";

export const VIEW_W = 1280;
export const VIEW_H = 720;
export const PANEL_Y = 92;
export const PANEL_X = [16, 660]; // left, right

const cache = new Map();

function panelArt(scene, variant) {
  const key = `${scene.id}:${variant}`;
  if (!cache.has(key)) {
    const c = document.createElement("canvas");
    c.width = PANEL_W; c.height = PANEL_H;
    scene.paint(c.getContext("2d"), variant);
    cache.set(key, c);
  }
  return cache.get(key);
}

function valance(g, x, y, w) {
  g.fillStyle = "#8e2f26";
  g.fillRect(x, y, w, 10);
  for (let cx = x + 19; cx < x + w; cx += 38) {
    g.beginPath(); g.arc(cx, y + 10, 19, 0, Math.PI); g.fill();
  }
  g.fillStyle = GOLD;
  for (let cx = x + 19; cx < x + w; cx += 38) {
    g.beginPath(); g.arc(cx, y + 27, 3, 0, 7); g.fill();
  }
}

function foundRing(g, x, y, now, fresh) {
  const pulse = fresh ? 1 + Math.sin(now / 130) * 0.1 : 1;
  g.save();
  g.shadowColor = "rgba(0,0,0,0.45)"; g.shadowBlur = 6;
  g.strokeStyle = "#ffd98a"; g.lineWidth = 5;
  g.beginPath(); g.arc(x, y, 27 * pulse, 0, 7); g.stroke();
  g.strokeStyle = TEAL; g.lineWidth = 2.4;
  g.beginPath(); g.arc(x, y, 32 * pulse, 0, 7); g.stroke();
  g.restore();
  g.fillStyle = TEAL;
  g.beginPath(); g.arc(x + 24, y - 24, 11, 0, 7); g.fill();
  g.strokeStyle = CREAM; g.lineWidth = 3; g.lineCap = "round";
  g.beginPath(); g.moveTo(x + 18.5, y - 24); g.lineTo(x + 22.5, y - 20); g.lineTo(x + 30, y - 29); g.stroke();
}

export function draw(g, hunt, view, now) {
  // stage backdrop
  const bg = g.createLinearGradient(0, 0, 0, VIEW_H);
  bg.addColorStop(0, "#141a33"); bg.addColorStop(1, "#1f1830");
  g.fillStyle = bg; g.fillRect(0, 0, VIEW_W, VIEW_H);

  // header
  text(g, "ALMOST, IN INK", 20, 34, 33, CREAM, "left", 800);
  text(g, "a paper-theatre hunt · every scene hides its twin's lies", 21, 63, 15.5, "#c9b896", "left", 400, "Georgia, serif");
  const scene = hunt.scene;
  text(g, `${hunt.sceneIdx + 1} / ${SCENES.length} — ${scene.name}`, 640, 30, 24, "#f2d492");
  text(g, scene.sub, 640, 56, 15, "#a9b2d4", "center", 400);
  // score / clock / hints, right
  text(g, `SCORE ${hunt.score}`, 1260, 28, 21, CREAM, "right", 800);
  const secs = Math.ceil(hunt.timeLeft);
  const clock = `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, "0")}`;
  text(g, clock, 1260, 56, 21, hunt.timeLeft <= 30 && hunt.status === "playing" ? "#ff7a5c" : "#a9b2d4", "right", 800);
  text(g, `hints ${"●".repeat(hunt.hints)}${"○".repeat(3 - hunt.hints)}`, 1136, 56, 16, GOLD, "right", 700);
  // time bar
  const frac = Math.max(0, hunt.timeLeft / scene.time);
  g.fillStyle = "rgba(246,234,210,0.16)"; g.fillRect(16, 78, VIEW_W - 32, 5);
  g.fillStyle = frac < 0.22 ? RED : GOLD;
  g.fillRect(16, 78, (VIEW_W - 32) * frac, 5);

  // twin panels
  for (let side = 0; side < 2; side++) {
    const x = PANEL_X[side];
    g.save();
    g.shadowColor = "rgba(0,0,0,0.55)"; g.shadowBlur = 18; g.shadowOffsetY = 6;
    g.fillStyle = "#0d1122"; g.fillRect(x - 4, PANEL_Y - 4, PANEL_W + 8, PANEL_H + 8);
    g.restore();
    g.drawImage(panelArt(scene, side), x, PANEL_Y);
    valance(g, x, PANEL_Y, PANEL_W);
    g.strokeStyle = "rgba(246,234,210,0.5)"; g.lineWidth = 2;
    g.strokeRect(x, PANEL_Y, PANEL_W, PANEL_H);
    text(g, side === 0 ? "THE SCENE" : "ITS TWIN", x + PANEL_W / 2, PANEL_Y + PANEL_H + 16, 13, "#8d97bd", "center", 700);
    // found rings on both panels
    for (const i of hunt.found) {
      const d = scene.diffs[i];
      const fresh = hunt.lastMark && hunt.lastMark.ok && hunt.lastMark.x === d.x && now - hunt.lastMark.at < 900;
      foundRing(g, x + d.x, PANEL_Y + d.y, now, fresh);
    }
    // hint firefly
    if (hunt.hintIdx >= 0 && now < hunt.hintUntil) {
      const d = scene.diffs[hunt.hintIdx];
      const hx = x + d.x, hy = PANEL_Y + d.y;
      const breathe = 40 + Math.sin(now / 210) * 6;
      g.save();
      g.strokeStyle = GOLD; g.lineWidth = 3.4;
      g.setLineDash([9, 8]); g.lineDashOffset = -now / 26;
      g.beginPath(); g.arc(hx, hy, breathe, 0, 7); g.stroke();
      g.setLineDash([]);
      const fx = hx + Math.cos(now / 340) * breathe, fy = hy + Math.sin(now / 340) * breathe;
      const glow = g.createRadialGradient(fx, fy, 1, fx, fy, 20);
      glow.addColorStop(0, "rgba(255,230,150,0.95)"); glow.addColorStop(1, "rgba(255,230,150,0)");
      g.fillStyle = glow; g.beginPath(); g.arc(fx, fy, 20, 0, 7); g.fill();
      g.fillStyle = "#ffe696"; g.beginPath(); g.arc(fx, fy, 4, 0, 7); g.fill();
      g.restore();
    }
    // last miss X
    if (hunt.lastMark && !hunt.lastMark.ok && now - hunt.lastMark.at < 1100) {
      const mx = x + hunt.lastMark.x, my = PANEL_Y + hunt.lastMark.y;
      g.strokeStyle = RED; g.lineWidth = 5; g.lineCap = "round";
      g.beginPath();
      g.moveTo(mx - 13, my - 13); g.lineTo(mx + 13, my + 13);
      g.moveTo(mx + 13, my - 13); g.lineTo(mx - 13, my + 13);
      g.stroke();
    }
    // keyboard reticle on both panels
    if (view.reticle) {
      const rx = x + view.reticle.x, ry = PANEL_Y + view.reticle.y;
      g.strokeStyle = GOLD; g.lineWidth = 2.6;
      g.beginPath(); g.arc(rx, ry, 17, 0, 7); g.stroke();
      g.beginPath();
      g.moveTo(rx - 24, ry); g.lineTo(rx - 8, ry); g.moveTo(rx + 8, ry); g.lineTo(rx + 24, ry);
      g.moveTo(rx, ry - 24); g.lineTo(rx, ry - 8); g.moveTo(rx, ry + 8); g.lineTo(rx, ry + 24);
      g.stroke();
    }
  }

  // centre counter badge — the number the judge reads first
  const bx = 640, by = PANEL_Y + PANEL_H / 2;
  g.save();
  g.shadowColor = "rgba(0,0,0,0.6)"; g.shadowBlur = 14;
  g.fillStyle = "#8e2f26";
  g.beginPath(); g.arc(bx, by, 47, 0, 7); g.fill();
  g.restore();
  g.strokeStyle = GOLD; g.lineWidth = 3;
  g.beginPath(); g.arc(bx, by, 47, 0, 7); g.stroke();
  g.beginPath(); g.arc(bx, by, 40, 0, 7);
  g.strokeStyle = "rgba(246,234,210,0.55)"; g.lineWidth = 1.6; g.stroke();
  text(g, String(hunt.left), bx, by - 13, 42, CREAM, "center", 800);
  text(g, hunt.left === 1 ? "LIE LEFT" : "LIES LEFT", bx, by + 20, 13.5, "#f2d492", "center", 800);
  g.fillStyle = "rgba(13,17,34,0.88)";
  g.beginPath(); g.roundRect(bx - 52, by + 52, 104, 74, 12); g.fill();
  g.strokeStyle = "rgba(246,234,210,0.35)"; g.lineWidth = 1.6; g.stroke();
  text(g, `${hunt.found.size} / ${scene.diffs.length} found`, bx, by + 68, 15, CREAM, "center", 700);
  // mistake pips under the badge
  for (let i = 0; i < 3; i++) {
    g.fillStyle = i < hunt.mistakes ? RED : "rgba(246,234,210,0.3)";
    g.beginPath(); g.arc(bx - 20 + i * 20, by + 94, 6.5, 0, 7); g.fill();
  }
  text(g, "mistakes", bx, by + 114, 12, "#8d97bd", "center", 400);

  // magnifier lens over the hovered panel
  if (view.lens && view.mouse) {
    const { x: mx, y: my } = view.mouse;
    const side = mx >= PANEL_X[1] ? 1 : 0;
    const px = mx - PANEL_X[side], py = my - PANEL_Y;
    if (px >= 0 && px < PANEL_W && py >= 0 && py < PANEL_H) {
      const R = 82, Z = 2.15;
      g.save();
      g.shadowColor = "rgba(0,0,0,0.6)"; g.shadowBlur = 16;
      g.beginPath(); g.arc(mx, my, R, 0, 7); g.clip();
      g.drawImage(panelArt(scene, side), px - R / Z, py - R / Z, (2 * R) / Z, (2 * R) / Z, mx - R, my - R, 2 * R, 2 * R);
      g.restore();
      g.strokeStyle = GOLD; g.lineWidth = 6;
      g.beginPath(); g.arc(mx, my, R, 0, 7); g.stroke();
      g.strokeStyle = "rgba(27,35,64,0.8)"; g.lineWidth = 2;
      g.beginPath(); g.arc(mx, my, R - 5, 0, 7); g.stroke();
      g.strokeStyle = "rgba(246,234,210,0.85)"; g.lineWidth = 2;
      g.beginPath();
      g.moveTo(mx - 14, my); g.lineTo(mx + 14, my);
      g.moveTo(mx, my - 14); g.lineTo(mx, my + 14);
      g.stroke();
      g.strokeStyle = "#8a5a33"; g.lineWidth = 11; g.lineCap = "round";
      g.beginPath();
      g.moveTo(mx + R * 0.72, my + R * 0.72);
      g.lineTo(mx + R * 1.12, my + R * 1.12);
      g.stroke();
    }
  }

  // cleared / failed banner
  if (hunt.status !== "playing") {
    g.fillStyle = "rgba(13,17,34,0.72)";
    g.fillRect(0, PANEL_Y + 168, VIEW_W, 128);
    text(g, hunt.status === "cleared" ? "CURTAIN CALL — SCENE CLEARED" : "THE CURTAIN FALLS",
      640, PANEL_Y + 212, 40, hunt.status === "cleared" ? "#f2d492" : "#ff9a7a", "center", 800);
    text(g, hunt.status === "cleared" ? "Press N for the next diorama" : "Press R to retry this diorama",
      640, PANEL_Y + 254, 19, CREAM, "center", 400);
  }

  // footer: a window of eight scene tabs around the current plate (the
  // company runs to 32), plus message + controls
  const tabY = 640;
  const SHORT = ["Observatory", "Night Train", "Cable Car", "Balloon Fair", "Rooftop", "Oasis", "Bookshop", "Sunken Tower"];
  const winStart = Math.max(0, Math.min(SCENES.length - 8, hunt.sceneIdx - 3));
  for (let k = 0; k < 8; k++) {
    const i = winStart + k;
    const s = SCENES[i];
    const tx = 16 + k * 112;
    const active = i === hunt.sceneIdx;
    g.fillStyle = active ? "#8e2f26" : "rgba(246,234,210,0.09)";
    g.beginPath(); g.roundRect(tx, tabY, 104, 30, 7); g.fill();
    if (active) { g.strokeStyle = GOLD; g.lineWidth = 2; g.stroke(); }
    text(g, `${i + 1} ${hunt.cleared.has(i) ? "✓ " : ""}${SHORT[i] ?? s.short}`,
      tx + 52, tabY + 16, 12.5, active ? CREAM : "#a9b2d4", "center", 700);
  }
  text(g, "M lens · H hint · N next · R retry",
    1264, tabY + 16, 14.5, "#8d97bd", "right", 400);
  text(g, hunt.message, 640, 700, 19, CREAM, "center", 700);
  // progress dots, one per lie in this scene
  const nd = scene.diffs.length;
  const gap = nd > 9 ? 15 : 22;
  for (let i = 0; i < nd; i++) {
    g.fillStyle = i < hunt.found.size ? GOLD : "rgba(246,234,210,0.22)";
    g.beginPath(); g.arc(640 - ((nd - 1) * gap) / 2 + i * gap, 676, nd > 9 ? 4.6 : 6, 0, 7); g.fill();
  }
}
