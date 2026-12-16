// brushes.js — shared paper-theatre drawing primitives.
// Every scene is cut from the same paper: layered silhouettes with torn
// edges, halftone grain, ink outlines and a small warm palette. Both panels
// of a scene call the same painter, so the twin differs only where a
// registered difference says so.

export const INK = "#1b2340";
export const CREAM = "#f6ead2";
export const PAPER = "#efe0c3";
export const RED = "#d64533";
export const GOLD = "#e9a13b";
export const TEAL = "#1f7a72";
export const PLUM = "#5b3a6e";

// Deterministic RNG so grain, stars and leaves land identically on both
// panels and on every reload.
export function rng(seed) {
  let s = seed >>> 0 || 1;
  return () => {
    s ^= s << 13; s >>>= 0;
    s ^= s >> 17;
    s ^= s << 5; s >>>= 0;
    return s / 4294967296;
  };
}

export function sky(g, w, h, top, mid, low) {
  const grad = g.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0, top);
  grad.addColorStop(0.55, mid);
  grad.addColorStop(1, low);
  g.fillStyle = grad;
  g.fillRect(0, 0, w, h);
}

// A torn-paper silhouette: a polygon whose top edge is jittered like a
// hand-cut strip. pts are [x, y] along the top; the shape closes downward.
export function tornLayer(g, pts, bottom, color, seed = 7, jitter = 3) {
  const r = rng(seed);
  g.fillStyle = color;
  g.beginPath();
  g.moveTo(-4, bottom + 4);
  for (const [x, y] of pts) g.lineTo(x, y + (r() - 0.5) * jitter);
  g.lineTo(pts[pts.length - 1][0] + 4, bottom + 4);
  g.closePath();
  g.fill();
  // pale cut edge along the top
  g.strokeStyle = "rgba(246,234,210,0.35)";
  g.lineWidth = 1.4;
  g.beginPath();
  pts.forEach(([x, y], i) => (i ? g.lineTo(x, y - 1) : g.moveTo(x, y - 1)));
  g.stroke();
}

export function grain(g, w, h, seed, n = 900, alpha = 0.05) {
  const r = rng(seed);
  g.fillStyle = `rgba(27,35,64,${alpha})`;
  for (let i = 0; i < n; i++) {
    g.beginPath();
    g.arc(r() * w, r() * h, 0.6 + r() * 1.1, 0, 7);
    g.fill();
  }
  g.fillStyle = `rgba(246,234,210,${alpha * 0.8})`;
  for (let i = 0; i < n / 2; i++) {
    g.beginPath();
    g.arc(r() * w, r() * h, 0.5 + r(), 0, 7);
    g.fill();
  }
}

export function stars(g, w, h, seed, n = 90, color = "#f6ead2") {
  const r = rng(seed);
  g.fillStyle = color;
  for (let i = 0; i < n; i++) {
    const x = r() * w, y = r() * h, s = 0.8 + r() * 2.2;
    g.globalAlpha = 0.35 + r() * 0.65;
    g.beginPath();
    g.moveTo(x, y - s * 2);
    g.quadraticCurveTo(x, y, x + s * 2, y);
    g.quadraticCurveTo(x, y, x, y + s * 2);
    g.quadraticCurveTo(x, y, x - s * 2, y);
    g.quadraticCurveTo(x, y, x, y - s * 2);
    g.fill();
  }
  g.globalAlpha = 1;
}

export function moon(g, x, y, r, color = "#f2d492", crescent = 0) {
  g.save();
  g.shadowColor = "rgba(242,212,146,0.8)";
  g.shadowBlur = 26;
  g.fillStyle = color;
  g.beginPath(); g.arc(x, y, r, 0, 7); g.fill();
  g.restore();
  if (crescent) {
    g.fillStyle = crescent;
    g.beginPath(); g.arc(x + r * 0.45, y - r * 0.18, r * 0.86, 0, 7); g.fill();
  } else {
    g.fillStyle = "rgba(201,160,90,0.5)";
    for (const [dx, dy, rr] of [[-0.3, 0.15, 0.16], [0.25, -0.3, 0.12], [0.1, 0.4, 0.1]]) {
      g.beginPath(); g.arc(x + dx * r, y + dy * r, rr * r, 0, 7); g.fill();
    }
  }
}

export function cloud(g, x, y, s, color) {
  g.fillStyle = color;
  g.beginPath();
  g.ellipse(x, y, 46 * s, 15 * s, 0, 0, 7);
  g.ellipse(x - 28 * s, y + 5 * s, 30 * s, 11 * s, 0, 0, 7);
  g.ellipse(x + 30 * s, y + 5 * s, 32 * s, 12 * s, 0, 0, 7);
  g.ellipse(x + 2 * s, y - 10 * s, 28 * s, 14 * s, 0, 0, 7);
  g.fill();
}

export function pine(g, x, y, s, color, trunk = "#3a2a20") {
  g.fillStyle = trunk;
  g.fillRect(x - 3 * s, y - 14 * s, 6 * s, 14 * s);
  g.fillStyle = color;
  for (let i = 0; i < 3; i++) {
    const wdt = (30 - i * 7) * s, top = y - (34 + i * 24) * s;
    g.beginPath();
    g.moveTo(x - wdt / 2, top + 30 * s);
    g.lineTo(x, top);
    g.lineTo(x + wdt / 2, top + 30 * s);
    g.closePath(); g.fill();
  }
}

export function roundTree(g, x, y, s, color, fruit = null) {
  g.strokeStyle = "#3a2a20";
  g.lineWidth = 7 * s; g.lineCap = "round";
  g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 4 * s, y - 34 * s, x, y - 58 * s); g.stroke();
  g.lineWidth = 4 * s;
  g.beginPath(); g.moveTo(x, y - 40 * s); g.lineTo(x - 24 * s, y - 62 * s); g.stroke();
  g.beginPath(); g.moveTo(x, y - 46 * s); g.lineTo(x + 26 * s, y - 68 * s); g.stroke();
  g.fillStyle = color;
  for (const [dx, dy, r] of [[0, -84, 34], [-30, -64, 24], [30, -66, 25], [-12, -100, 22], [16, -102, 20]]) {
    g.beginPath(); g.arc(x + dx * s, y + dy * s, r * s, 0, 7); g.fill();
  }
  if (fruit) {
    g.fillStyle = fruit;
    const r = rng(Math.round(x * 10 + y));
    for (let i = 0; i < 14; i++) {
      g.beginPath();
      g.arc(x + (r() - 0.5) * 72 * s, y - (52 + r() * 62) * s, 3.4 * s, 0, 7);
      g.fill();
    }
  }
}

export function lampPost(g, x, y, s, lit = "#ffd98a", post = INK) {
  g.strokeStyle = post; g.lineWidth = 4 * s; g.lineCap = "round";
  g.beginPath(); g.moveTo(x, y); g.lineTo(x, y - 64 * s); g.stroke();
  g.beginPath(); g.moveTo(x - 9 * s, y); g.lineTo(x + 9 * s, y); g.stroke();
  if (lit) {
    const grad = g.createRadialGradient(x, y - 72 * s, 2, x, y - 72 * s, 34 * s);
    grad.addColorStop(0, "rgba(255,217,138,0.85)");
    grad.addColorStop(1, "rgba(255,217,138,0)");
    g.fillStyle = grad;
    g.beginPath(); g.arc(x, y - 72 * s, 34 * s, 0, 7); g.fill();
  }
  g.fillStyle = lit || "#8d93a8";
  g.beginPath();
  g.moveTo(x - 8 * s, y - 62 * s); g.lineTo(x + 8 * s, y - 62 * s);
  g.lineTo(x + 5 * s, y - 80 * s); g.lineTo(x - 5 * s, y - 80 * s);
  g.closePath(); g.fill();
  g.fillStyle = post;
  g.beginPath();
  g.moveTo(x - 10 * s, y - 80 * s); g.lineTo(x + 10 * s, y - 80 * s); g.lineTo(x, y - 90 * s);
  g.closePath(); g.fill();
}

export function windowGrid(g, x, y, cols, rows, cw, ch, litSeed, litColor = "#ffd98a", dark = "#2c3350") {
  const r = rng(litSeed);
  for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
    g.fillStyle = r() > 0.42 ? litColor : dark;
    g.fillRect(x + i * cw, y + j * ch, cw * 0.58, ch * 0.62);
  }
}

export function gear(g, x, y, r, teeth, color, hole = null, rot = 0) {
  g.save(); g.translate(x, y); g.rotate(rot);
  g.fillStyle = color;
  g.beginPath();
  for (let i = 0; i < teeth; i++) {
    const a = (i / teeth) * Math.PI * 2, step = Math.PI / teeth;
    g.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    g.lineTo(Math.cos(a + step * 0.45) * r, Math.sin(a + step * 0.45) * r);
    g.lineTo(Math.cos(a + step * 0.7) * r * 0.82, Math.sin(a + step * 0.7) * r * 0.82);
    g.lineTo(Math.cos(a + step * 1.55) * r * 0.82, Math.sin(a + step * 1.55) * r * 0.82);
  }
  g.closePath(); g.fill();
  if (hole) {
    g.fillStyle = hole;
    g.beginPath(); g.arc(0, 0, r * 0.34, 0, 7); g.fill();
  }
  g.restore();
}

export function bird(g, x, y, s, color = INK, flip = 1) {
  g.strokeStyle = color; g.lineWidth = 2.6 * s; g.lineCap = "round";
  g.beginPath();
  g.moveTo(x - 13 * s * flip, y);
  g.quadraticCurveTo(x - 5 * s * flip, y - 8 * s, x, y);
  g.quadraticCurveTo(x + 5 * s * flip, y - 8 * s, x + 13 * s * flip, y);
  g.stroke();
}

export function cat(g, x, y, s, color = INK, tailUp = true) {
  g.fillStyle = color;
  g.beginPath(); g.ellipse(x, y - 10 * s, 15 * s, 11 * s, 0, 0, 7); g.fill(); // body
  g.beginPath(); g.arc(x + 14 * s, y - 22 * s, 8.5 * s, 0, 7); g.fill(); // head
  for (const dx of [8, 19]) { // ears
    g.beginPath();
    g.moveTo(x + dx * s, y - 28 * s);
    g.lineTo(x + (dx + 2) * s, y - 37 * s);
    g.lineTo(x + (dx + 5) * s, y - 27 * s);
    g.closePath(); g.fill();
  }
  g.strokeStyle = color; g.lineWidth = 4.5 * s; g.lineCap = "round";
  g.beginPath();
  g.moveTo(x - 14 * s, y - 12 * s);
  if (tailUp) g.quadraticCurveTo(x - 26 * s, y - 26 * s, x - 20 * s, y - 40 * s);
  else g.quadraticCurveTo(x - 28 * s, y - 4 * s, x - 34 * s, y - 2 * s);
  g.stroke();
  g.fillRect(x + 6 * s, y - 6 * s, 4 * s, 6 * s);
  g.fillRect(x - 10 * s, y - 6 * s, 4 * s, 6 * s);
}

export function balloon(g, x, y, s, c1, c2, basket = true) {
  g.save(); g.translate(x, y);
  for (let i = -2; i <= 2; i++) {
    g.fillStyle = i % 2 ? c2 : c1;
    g.beginPath();
    g.ellipse(0, 0, 34 * s, 40 * s, 0, 0, 7);
    g.save(); g.clip();
    g.fillRect(i * 14 * s - 7 * s, -42 * s, 14 * s, 84 * s);
    g.restore();
  }
  g.strokeStyle = "rgba(27,35,64,0.55)"; g.lineWidth = 1.6 * s;
  g.beginPath(); g.ellipse(0, 0, 34 * s, 40 * s, 0, 0, 7); g.stroke();
  g.beginPath();
  g.moveTo(-16 * s, 34 * s); g.lineTo(-9 * s, 56 * s);
  g.moveTo(16 * s, 34 * s); g.lineTo(9 * s, 56 * s);
  g.stroke();
  if (basket) {
    g.fillStyle = "#8a5a33";
    g.fillRect(-11 * s, 56 * s, 22 * s, 15 * s);
    g.fillStyle = "rgba(0,0,0,0.25)";
    g.fillRect(-11 * s, 62 * s, 22 * s, 2.4 * s);
  }
  g.restore();
}

export function flag(g, x, y, s, color, flip = 1) {
  g.strokeStyle = INK; g.lineWidth = 2.4 * s;
  g.beginPath(); g.moveTo(x, y); g.lineTo(x, y - 34 * s); g.stroke();
  g.fillStyle = color;
  g.beginPath();
  g.moveTo(x, y - 34 * s);
  g.quadraticCurveTo(x + 16 * s * flip, y - 30 * s, x + 30 * s * flip, y - 26 * s);
  g.quadraticCurveTo(x + 15 * s * flip, y - 21 * s, x, y - 18 * s);
  g.closePath(); g.fill();
}

export function bunting(g, x1, y1, x2, y2, sag, colors, n = 9, seed = 3) {
  const r = rng(seed);
  g.strokeStyle = "rgba(27,35,64,0.7)"; g.lineWidth = 1.8;
  g.beginPath(); g.moveTo(x1, y1);
  g.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + sag, x2, y2);
  g.stroke();
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n;
    const x = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * ((x1 + x2) / 2) + t * t * x2;
    const y = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * (Math.max(y1, y2) + sag) + t * t * y2;
    g.fillStyle = colors[i % colors.length];
    g.beginPath();
    g.moveTo(x - 9, y); g.lineTo(x + 9, y); g.lineTo(x + (r() - 0.5) * 4, y + 20);
    g.closePath(); g.fill();
  }
}

export function bookRow(g, x, y, w, seed, palette, leanAt = -1) {
  const r = rng(seed);
  let cx = x;
  let i = 0;
  while (cx < x + w - 12) {
    const bw = 11 + r() * 10, bh = 34 + r() * 18;
    g.save();
    g.translate(cx + bw / 2, y);
    if (i === leanAt) g.rotate(0.22);
    g.fillStyle = palette[Math.floor(r() * palette.length)];
    g.fillRect(-bw / 2, -bh, bw, bh);
    g.fillStyle = "rgba(246,234,210,0.75)";
    g.fillRect(-bw / 2 + 2, -bh + 5, bw - 4, 2.4);
    g.fillRect(-bw / 2 + 2, -9, bw - 4, 2.4);
    g.restore();
    cx += bw + 2.5;
    i++;
  }
}

export function plantPot(g, x, y, s, leaf = "#2e7d5b", pot = "#b5542f", flowers = null) {
  g.strokeStyle = leaf; g.lineWidth = 3 * s; g.lineCap = "round";
  const r = rng(Math.round(x + y * 3));
  for (let i = 0; i < 7; i++) {
    const a = -Math.PI / 2 + (i - 3) * 0.34;
    const len = (30 + r() * 22) * s;
    const ex = x + Math.cos(a) * len, ey = y - 16 * s + Math.sin(a) * len;
    g.beginPath(); g.moveTo(x, y - 14 * s);
    g.quadraticCurveTo(x + Math.cos(a) * len * 0.5, y - 16 * s + Math.sin(a) * len * 0.7, ex, ey);
    g.stroke();
    g.fillStyle = flowers && i % 2 ? flowers : leaf;
    g.beginPath(); g.ellipse(ex, ey, 7 * s, 4 * s, a, 0, 7); g.fill();
  }
  g.fillStyle = pot;
  g.beginPath();
  g.moveTo(x - 15 * s, y - 18 * s); g.lineTo(x + 15 * s, y - 18 * s);
  g.lineTo(x + 11 * s, y); g.lineTo(x - 11 * s, y);
  g.closePath(); g.fill();
  g.fillRect(x - 17 * s, y - 23 * s, 34 * s, 6 * s);
}

export function house(g, x, y, w, h, wall, roof, litSeed = 5) {
  g.fillStyle = wall;
  g.fillRect(x, y - h, w, h);
  g.fillStyle = roof;
  g.beginPath();
  g.moveTo(x - 7, y - h); g.lineTo(x + w / 2, y - h - w * 0.42); g.lineTo(x + w + 7, y - h);
  g.closePath(); g.fill();
  windowGrid(g, x + 10, y - h + 14, Math.max(1, Math.floor(w / 30)), Math.max(1, Math.floor(h / 34)), 30, 34, litSeed);
  g.fillStyle = "#3a2a20";
  g.fillRect(x + w / 2 - 9, y - 30, 18, 30);
}

export function text(g, str, x, y, size, color, align = "center", weight = 700, font = "Georgia, 'Times New Roman', serif") {
  g.fillStyle = color;
  g.font = `${weight} ${size}px ${font}`;
  g.textAlign = align;
  g.textBaseline = "middle";
  g.fillText(str, x, y);
}
