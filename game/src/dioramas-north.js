// dioramas-north.js — four paper-theatre scenes: observatory, night train,
// alpine cable car, balloon fair. Each painter draws both panels; variant 1
// flips exactly the nine registered differences and nothing else.

import * as B from "./brushes.js";

const W = 604, H = 500;
const pick = (v, a, b) => (v ? b : a);

// ---------------------------------------------------------------- observatory
function paintObservatory(g, v) {
  B.sky(g, W, H, "#141c3d", "#2c3a6e", "#6e4a72");
  B.stars(g, W, 300, 11, 130);
  // comet (difference: present / gone)
  if (!v) {
    g.strokeStyle = "rgba(246,234,210,0.85)"; g.lineWidth = 3; g.lineCap = "round";
    g.beginPath(); g.moveTo(118, 66); g.lineTo(196, 108); g.stroke();
    g.lineWidth = 1.6;
    g.beginPath(); g.moveTo(124, 82); g.lineTo(192, 112); g.stroke();
    g.fillStyle = "#fff3d6";
    g.beginPath(); g.arc(112, 62, 6, 0, 7); g.fill();
  }
  B.moon(g, 508, 84, 40, "#f2d492", v ? "#1d2750" : 0); // full / crescent
  B.cloud(g, 120, 150, 1.1, "rgba(70,80,130,0.75)");
  B.cloud(g, 430, 168, 0.9, "rgba(70,80,130,0.65)");
  B.bird(g, 300, 92, 1, "#0f1530"); B.bird(g, 340, 112, 0.8, "#0f1530");
  if (!v) B.bird(g, 262, 118, 0.7, "#0f1530"); // third bird
  // far hills + ground
  B.tornLayer(g, [[0, 330], [120, 292], [260, 322], [410, 288], [604, 326]], H, "#27335e", 21);
  B.tornLayer(g, [[0, 420], [160, 396], [340, 418], [604, 398]], H, "#1c2748", 22);
  for (const [x, s] of [[36, 1.2], [66, 0.9], [548, 1.25], [580, 0.95], [516, 0.8]])
    B.pine(g, x, 452, s, "#16223f");
  // stone base
  g.fillStyle = "#8d7d68"; g.fillRect(120, 318, 250, 142);
  g.fillStyle = "#7c6c58"; g.fillRect(120, 318, 250, 12);
  const r = B.rng(31);
  g.strokeStyle = "rgba(40,32,24,0.35)"; g.lineWidth = 1.4;
  for (let y = 344; y < 460; y += 18) { g.beginPath(); g.moveTo(120, y); g.lineTo(370, y); g.stroke(); }
  for (let i = 0; i < 40; i++) {
    const x = 126 + r() * 238, y = 330 + Math.floor(r() * 7) * 18;
    g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 18); g.stroke();
  }
  // arched door + round window (window colour is a difference)
  g.fillStyle = "#3a2a20";
  g.beginPath(); g.moveTo(218, 460); g.lineTo(218, 402);
  g.quadraticCurveTo(245, 378, 272, 402); g.lineTo(272, 460); g.closePath(); g.fill();
  g.fillStyle = "#e9a13b"; g.beginPath(); g.arc(262, 430, 3.4, 0, 7); g.fill();
  g.fillStyle = pick(v, "#ffd98a", "#7fd4c9");
  g.beginPath(); g.arc(164, 372, 17, 0, 7); g.fill();
  g.strokeStyle = "#3a2a20"; g.lineWidth = 4;
  g.beginPath(); g.arc(164, 372, 17, 0, 7); g.stroke();
  g.beginPath(); g.moveTo(147, 372); g.lineTo(181, 372); g.moveTo(164, 355); g.lineTo(164, 389); g.stroke();
  B.windowGrid(g, 300, 348, 2, 3, 30, 36, 41);
  // plaque (year is a difference)
  g.fillStyle = "#efe0c3"; g.fillRect(288, 430, 76, 20);
  B.text(g, pick(v, "EST. 1897", "EST. 1891"), 326, 441, 13, "#3a2a20");
  // dome
  g.fillStyle = "#4d5f8f";
  g.beginPath(); g.arc(245, 320, 128, Math.PI, 0); g.closePath(); g.fill();
  g.strokeStyle = "rgba(20,28,61,0.55)"; g.lineWidth = 3;
  for (const dx of [-96, -58, -20, 20, 58, 96]) {
    g.beginPath();
    g.moveTo(245 + dx, 320);
    g.quadraticCurveTo(245 + dx * 0.72, 232, 245, 194);
    g.stroke();
  }
  g.strokeStyle = "rgba(246,234,210,0.4)"; g.lineWidth = 2;
  g.beginPath(); g.arc(245, 320, 128, Math.PI * 1.04, Math.PI * 1.62); g.stroke();
  // slit + telescope (lens colour is a difference)
  g.fillStyle = "#141c3d";
  g.beginPath(); g.moveTo(258, 320); g.lineTo(292, 208); g.lineTo(322, 216); g.lineTo(300, 320); g.closePath(); g.fill();
  g.save(); g.translate(292, 268); g.rotate(0.62);
  g.fillStyle = "#c8b28a"; g.fillRect(-14, -118, 28, 132);
  g.fillStyle = "#8a6f45"; g.fillRect(-17, -124, 34, 14); g.fillRect(-17, -30, 34, 10);
  g.fillStyle = pick(v, "#7fd4c9", "#e4572e");
  g.beginPath(); g.ellipse(0, -124, 15, 6, 0, 0, 7); g.fill();
  g.restore();
  // flag on the dome (colour is a difference)
  B.flag(g, 245, 196, 1.15, pick(v, "#d64533", "#1f7a72"));
  // cat on the roof edge (present / gone)
  if (!v) B.cat(g, 352, 320, 1.0, "#0f1530");
  // gears in the yard (big gear colour is a difference)
  B.gear(g, 492, 428, 44, 10, pick(v, "#e9a13b", "#1f7a72"), "#1c2748", 0.3);
  B.gear(g, 548, 462, 28, 8, "#8d7d68", "#1c2748", 0.9);
  B.gear(g, 448, 466, 22, 8, "#5b3a6e", "#1c2748", 0.1);
  // path, fence, lamp (lit / dark is a difference)
  g.fillStyle = "#a68f6d";
  g.beginPath(); g.moveTo(228, 500); g.lineTo(240, 462); g.lineTo(254, 462); g.lineTo(282, 500); g.closePath(); g.fill();
  g.strokeStyle = "#0f1530"; g.lineWidth = 3;
  for (let x = 16; x < 110; x += 18) { g.beginPath(); g.moveTo(x, 470); g.lineTo(x, 442); g.stroke(); }
  g.beginPath(); g.moveTo(10, 454); g.lineTo(112, 454); g.stroke();
  B.lampPost(g, 84, 486, 1.05, "#ffd98a");
  B.grain(g, W, H, 51, 700, 0.04);
}

// ---------------------------------------------------------------- night train
function paintTrain(g, v) {
  B.sky(g, W, H, "#101736", "#27335e", "#7a4a5e");
  B.stars(g, W, 240, 61, 110);
  B.moon(g, 84, 76, 34, "#f2d492", v ? 0 : "#1a2450"); // crescent / full
  B.tornLayer(g, [[0, 250], [110, 168], [210, 238], [330, 150], [450, 232], [604, 176]], 400, "#2c3a6e", 62);
  g.fillStyle = "#e8eef7"; // snow caps
  for (const [x, y, s] of [[110, 168, 1], [330, 150, 1.15], [604, 176, 0.9]]) {
    g.beginPath(); g.moveTo(x - 26 * s, y + 26 * s); g.lineTo(x, y); g.lineTo(x + 26 * s, y + 26 * s);
    g.lineTo(x + 10 * s, y + 18 * s); g.lineTo(x, y + 28 * s); g.lineTo(x - 12 * s, y + 17 * s);
    g.closePath(); g.fill();
  }
  B.tornLayer(g, [[0, 372], [180, 340], [400, 366], [604, 344]], H, "#1c2748", 63);
  for (const [x, y, s] of [[28, 392, 1.1], [58, 398, 0.85], [540, 390, 1.05], [576, 398, 0.8], [500, 396, 0.7]])
    B.pine(g, x, y, s, "#131e3c");
  // platform + track
  g.fillStyle = "#4a3b2e"; g.fillRect(0, 448, W, 52);
  g.fillStyle = "#5d4a38"; g.fillRect(0, 448, W, 8);
  g.strokeStyle = "#c8b28a"; g.lineWidth = 3;
  g.beginPath(); g.moveTo(0, 436); g.lineTo(W, 436); g.stroke();
  g.strokeStyle = "#2e2118"; g.lineWidth = 5;
  for (let x = 8; x < W; x += 34) { g.beginPath(); g.moveTo(x, 442); g.lineTo(x, 430); g.stroke(); }
  // steam (one puff is a difference)
  const puffs = v ? [[150, 196, 26], [112, 168, 34], [66, 146, 42]]
                  : [[150, 196, 26], [112, 168, 34], [66, 146, 42], [196, 222, 19]];
  for (const [x, y, r] of puffs) {
    g.fillStyle = "rgba(240,238,230,0.92)";
    g.beginPath(); g.arc(x, y, r, 0, 7); g.arc(x + r * 0.7, y + 6, r * 0.7, 0, 7); g.fill();
  }
  // locomotive
  g.fillStyle = "#274b4f"; g.fillRect(52, 300, 168, 74);            // boiler body
  g.fillStyle = "#1d383c"; g.fillRect(52, 300, 168, 16);
  g.fillStyle = "#d64533"; g.fillRect(40, 366, 196, 14);            // running board
  g.fillStyle = "#33302c"; g.fillRect(128, 252, 26, 52);            // chimney
  g.fillRect(120, 244, 42, 12);
  g.fillStyle = "#e9a13b"; g.beginPath(); g.arc(196, 292, 17, 0, 7); g.fill(); // dome
  g.fillStyle = "#274b4f"; g.fillRect(220, 258, 76, 116);           // cab
  g.fillStyle = "#141c3d"; g.fillRect(212, 246, 92, 14);
  g.fillStyle = "#ffd98a"; g.fillRect(234, 272, 34, 40);            // cab window
  g.fillStyle = "#1b2340";                                          // driver
  g.beginPath(); g.arc(251, 292, 10, 0, 7); g.fill();
  g.fillRect(240, 300, 22, 14);
  g.fillRect(238, 278, 26, 6);                                      // cap
  // number plate (7 / 9 is a difference)
  g.fillStyle = "#d64533"; g.beginPath(); g.arc(120, 338, 21, 0, 7); g.fill();
  g.strokeStyle = "#f6ead2"; g.lineWidth = 2.4;
  g.beginPath(); g.arc(120, 338, 21, 0, 7); g.stroke();
  B.text(g, pick(v, "7", "9"), 120, 340, 26, "#f6ead2");
  // headlamp (lit / dark is a difference)
  if (!v) {
    const grad = g.createRadialGradient(44, 326, 4, 44, 326, 66);
    grad.addColorStop(0, "rgba(255,217,138,0.9)"); grad.addColorStop(1, "rgba(255,217,138,0)");
    g.fillStyle = grad; g.beginPath(); g.arc(44, 326, 66, 0, 7); g.fill();
  }
  g.fillStyle = v ? "#6b7280" : "#ffd98a";
  g.beginPath(); g.arc(48, 326, 11, 0, 7); g.fill();
  g.strokeStyle = "#141c3d"; g.lineWidth = 3;
  g.beginPath(); g.arc(48, 326, 11, 0, 7); g.stroke();
  // wheels
  for (const [x, r] of [[86, 24], [148, 24], [206, 17], [258, 17]]) {
    g.fillStyle = "#1b2340"; g.beginPath(); g.arc(x, 408, r, 0, 7); g.fill();
    g.strokeStyle = "#d64533"; g.lineWidth = 4;
    g.beginPath(); g.arc(x, 408, r - 3, 0, 7); g.stroke();
    g.strokeStyle = "#c8b28a"; g.lineWidth = 2.4;
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI;
      g.beginPath();
      g.moveTo(x - Math.cos(a) * (r - 5), 408 - Math.sin(a) * (r - 5));
      g.lineTo(x + Math.cos(a) * (r - 5), 408 + Math.sin(a) * (r - 5));
      g.stroke();
    }
  }
  // carriages
  for (const [cx, cw] of [[308, 148], [466, 138]]) {
    g.fillStyle = "#6e3348"; g.fillRect(cx, 282, cw, 92);
    g.fillStyle = "#4a2233"; g.fillRect(cx - 4, 268, cw + 8, 16);
    g.fillStyle = "#e9a13b"; g.fillRect(cx, 356, cw, 6);
    for (let i = 0; i < 3; i++) {
      const x = cx + 14 + i * 46;
      g.fillStyle = "#ffd98a"; g.fillRect(x, 298, 34, 42);
      g.strokeStyle = "#4a2233"; g.lineWidth = 3; g.strokeRect(x, 298, 34, 42);
      g.fillStyle = "#1b2340"; // passenger silhouette
      g.beginPath(); g.arc(x + 17, 322, 8, 0, 7); g.fill();
      g.fillRect(x + 7, 330, 20, 10);
    }
    for (const x of [cx + 26, cx + cw - 26]) {
      g.fillStyle = "#1b2340"; g.beginPath(); g.arc(x, 408, 16, 0, 7); g.fill();
      g.strokeStyle = "#d64533"; g.lineWidth = 3.4;
      g.beginPath(); g.arc(x, 408, 13, 0, 7); g.stroke();
    }
  }
  // one curtain (colour is a difference)
  g.fillStyle = pick(v, "#1f7a72", "#d64533");
  g.beginPath(); g.moveTo(322, 298); g.lineTo(340, 298); g.lineTo(334, 340); g.lineTo(322, 340); g.closePath(); g.fill();
  // station sign + clock (clock hands are a difference)
  g.fillStyle = "#1b2340"; g.fillRect(430, 168, 7, 96); g.fillRect(540, 168, 7, 96);
  g.fillStyle = "#efe0c3"; g.fillRect(408, 138, 162, 34);
  g.strokeStyle = "#1b2340"; g.lineWidth = 3; g.strokeRect(408, 138, 162, 34);
  B.text(g, "PINEWOOD", 489, 156, 24, "#1b2340");
  g.fillStyle = "#f6ead2"; g.beginPath(); g.arc(489, 206, 21, 0, 7); g.fill();
  g.strokeStyle = "#1b2340"; g.lineWidth = 3.4;
  g.beginPath(); g.arc(489, 206, 21, 0, 7); g.stroke();
  g.lineWidth = 3; g.lineCap = "round";
  const hourA = pick(v, -2.2, -0.7);
  g.beginPath(); g.moveTo(489, 206);
  g.lineTo(489 + Math.cos(hourA) * 11, 206 + Math.sin(hourA) * 11); g.stroke();
  g.beginPath(); g.moveTo(489, 206); g.lineTo(489, 191); g.stroke();
  // signal (red / green is a difference)
  g.fillStyle = "#1b2340"; g.fillRect(574, 330, 6, 104);
  g.fillRect(562, 296, 30, 44);
  g.fillStyle = pick(v, "#e4572e", "#35c26e");
  g.beginPath(); g.arc(577, 310, 8, 0, 7); g.fill();
  g.fillStyle = "#3a415e"; g.beginPath(); g.arc(577, 330, 8, 0, 7); g.fill();
  // suitcases + cat on the platform (suitcase colour, cat presence)
  g.fillStyle = pick(v, "#b5542f", "#1f7a72"); g.fillRect(330, 462, 46, 30);
  g.fillStyle = "rgba(0,0,0,0.3)"; g.fillRect(330, 475, 46, 4);
  g.strokeStyle = "#2e2118"; g.lineWidth = 3;
  g.beginPath(); g.moveTo(344, 462); g.lineTo(344, 454); g.lineTo(362, 454); g.lineTo(362, 462); g.stroke();
  g.fillStyle = "#5b3a6e"; g.fillRect(384, 470, 36, 22);
  if (!v) B.cat(g, 452, 494, 1.1, "#0f1530");
  B.lampPost(g, 120, 496, 0.95, "#ffd98a");
  B.grain(g, W, H, 71, 700, 0.04);
}

// ---------------------------------------------------------------- alpine cable
function gondola(g, x, y, s, body, hatColor) {
  g.strokeStyle = "#1b2340"; g.lineWidth = 4 * s;
  g.beginPath(); g.moveTo(x, y - 58 * s); g.lineTo(x, y - 30 * s); g.stroke();
  g.fillStyle = "#1b2340"; g.beginPath(); g.arc(x, y - 58 * s, 7 * s, 0, 7); g.fill();
  g.fillStyle = body;
  g.beginPath();
  g.moveTo(x - 44 * s, y - 30 * s); g.lineTo(x + 44 * s, y - 30 * s);
  g.lineTo(x + 38 * s, y + 34 * s); g.quadraticCurveTo(x, y + 44 * s, x - 38 * s, y + 34 * s);
  g.closePath(); g.fill();
  g.fillStyle = "#dfeef5"; g.fillRect(x - 36 * s, y - 22 * s, 72 * s, 34 * s);
  g.strokeStyle = "rgba(27,35,64,0.6)"; g.lineWidth = 2.4 * s;
  g.beginPath(); g.moveTo(x, y - 22 * s); g.lineTo(x, y + 12 * s); g.stroke();
  g.fillStyle = "#1b2340"; // passenger
  g.beginPath(); g.arc(x - 16 * s, y - 2 * s, 9 * s, 0, 7); g.fill();
  g.fillStyle = hatColor; // hat (colour is a difference on the big car)
  g.beginPath(); g.arc(x - 16 * s, y - 8 * s, 10 * s, Math.PI, 0); g.fill();
  g.fillRect(x - 28 * s, y - 10 * s, 24 * s, 4 * s);
  g.fillStyle = "#1b2340";
  g.beginPath(); g.arc(x + 18 * s, y - 1 * s, 8 * s, 0, 7); g.fill();
  g.fillStyle = "#f6ead2"; g.fillRect(x - 44 * s, y + 16 * s, 88 * s, 7 * s);
}

function paintAlpine(g, v) {
  B.sky(g, W, H, "#8fc3dd", "#cfe6ef", "#f2e3c8");
  // sun with rays (ray count is a difference)
  g.strokeStyle = "#e9a13b"; g.lineWidth = 4; g.lineCap = "round";
  const rays = v ? 8 : 12;
  for (let i = 0; i < rays; i++) {
    const a = (i / rays) * Math.PI * 2;
    g.beginPath();
    g.moveTo(84 + Math.cos(a) * 38, 78 + Math.sin(a) * 38);
    g.lineTo(84 + Math.cos(a) * 52, 78 + Math.sin(a) * 52);
    g.stroke();
  }
  g.fillStyle = "#f2c14e"; g.beginPath(); g.arc(84, 78, 32, 0, 7); g.fill();
  B.cloud(g, 300, 66, 1, "rgba(255,255,255,0.9)");
  B.cloud(g, 520, 110, 0.8, "rgba(255,255,255,0.8)");
  if (!v) B.bird(g, 430, 60, 0.9, "#33506b");
  B.bird(g, 468, 82, 0.75, "#33506b");
  // peaks
  const peak = (x, y, w, h, c) => {
    g.fillStyle = c;
    g.beginPath(); g.moveTo(x - w / 2, y); g.lineTo(x, y - h); g.lineTo(x + w / 2, y); g.closePath(); g.fill();
    g.fillStyle = "#ffffff";
    g.beginPath();
    g.moveTo(x - w * 0.17, y - h * 0.68); g.lineTo(x, y - h); g.lineTo(x + w * 0.17, y - h * 0.68);
    g.lineTo(x + w * 0.06, y - h * 0.76); g.lineTo(x, y - h * 0.64); g.lineTo(x - w * 0.07, y - h * 0.77);
    g.closePath(); g.fill();
  };
  peak(120, 360, 300, 240, "#6d8cae");
  peak(360, 370, 340, 290, "#5a7ba3");
  peak(560, 360, 260, 210, "#7d9cbd");
  // snowy ground + frozen lake
  B.tornLayer(g, [[0, 392], [180, 368], [400, 390], [604, 372]], H, "#eef4f8", 81);
  g.fillStyle = "#bcd9e8";
  g.beginPath(); g.ellipse(452, 462, 128, 30, 0, 0, 7); g.fill();
  g.strokeStyle = "rgba(255,255,255,0.8)"; g.lineWidth = 2.4;
  for (const [x, y, w] of [[396, 456, 60], [470, 470, 74], [428, 482, 44]]) {
    g.beginPath(); g.moveTo(x, y); g.lineTo(x + w, y); g.stroke();
  }
  // cable + towers
  g.strokeStyle = "#1b2340"; g.lineWidth = 3;
  g.beginPath(); g.moveTo(-6, 128); g.quadraticCurveTo(300, 196, 610, 84); g.stroke();
  g.lineWidth = 2;
  g.beginPath(); g.moveTo(-6, 140); g.quadraticCurveTo(300, 208, 610, 96); g.stroke();
  for (const [x, top] of [[66, 148], [540, 108]]) {
    g.strokeStyle = "#33506b"; g.lineWidth = 5;
    g.beginPath(); g.moveTo(x - 20, 398); g.lineTo(x, top); g.lineTo(x + 20, 398); g.stroke();
    g.lineWidth = 3;
    g.beginPath(); g.moveTo(x - 34, top + 6); g.lineTo(x + 34, top + 6); g.stroke();
    g.beginPath(); g.moveTo(x - 13, 320); g.lineTo(x + 13, 320); g.stroke();
  }
  // gondolas (big car colour + hat colour are differences)
  gondola(g, 262, 252, 1.25, pick(v, "#d64533", "#1f7a72"), pick(v, "#e9a13b", "#5b3a6e"));
  gondola(g, 452, 168, 0.8, "#e9a13b", "#d64533");
  // chalet
  B.house(g, 96, 472, 128, 88, "#8a5a33", "#5d3a22", 83);
  g.fillStyle = "#ffffff";
  g.beginPath(); g.moveTo(88, 386); g.lineTo(160, 332); g.lineTo(232, 386); g.lineTo(216, 386);
  g.lineTo(160, 346); g.lineTo(104, 386); g.closePath(); g.fill();
  // chimney smoke (present / gone)
  g.fillStyle = "#6b4a33"; g.fillRect(196, 344, 18, 34);
  if (!v) {
    g.fillStyle = "rgba(255,255,255,0.92)";
    for (const [x, y, r] of [[206, 330, 11], [220, 312, 15], [240, 294, 19]]) {
      g.beginPath(); g.arc(x, y, r, 0, 7); g.fill();
    }
  }
  // wreath on the door (present / gone)
  if (!v) {
    g.strokeStyle = "#2e7d5b"; g.lineWidth = 6;
    g.beginPath(); g.arc(160, 448, 11, 0, 7); g.stroke();
    g.fillStyle = "#d64533";
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      g.beginPath(); g.arc(160 + Math.cos(a) * 11, 448 + Math.sin(a) * 11, 2.6, 0, 7); g.fill();
    }
  }
  // pines, one with a star (star is a difference)
  for (const [x, y, s] of [[36, 470, 1.15], [262, 478, 1], [300, 486, 0.8], [566, 420, 0.95]])
    B.pine(g, x, y, s, "#2e5d4b");
  if (!v) {
    g.fillStyle = "#e9a13b";
    g.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + (i * Math.PI) / 5, r = i % 2 ? 6 : 14;
      const x = 262 + Math.cos(a) * r, y = 398 + Math.sin(a) * r;
      i ? g.lineTo(x, y) : g.moveTo(x, y);
    }
    g.closePath(); g.fill();
  }
  // snowman (scarf colour is a difference)
  g.fillStyle = "#ffffff";
  g.beginPath(); g.arc(356, 458, 24, 0, 7); g.fill();
  g.beginPath(); g.arc(356, 420, 17, 0, 7); g.fill();
  g.fillStyle = "#1b2340";
  g.beginPath(); g.arc(350, 416, 2.6, 0, 7); g.arc(362, 416, 2.6, 0, 7); g.fill();
  g.fillStyle = "#e4572e";
  g.beginPath(); g.moveTo(356, 421); g.lineTo(374, 424); g.lineTo(356, 427); g.closePath(); g.fill();
  g.fillStyle = pick(v, "#d64533", "#1f7a72");
  g.fillRect(340, 432, 32, 9);
  g.fillRect(362, 440, 9, 22);
  g.strokeStyle = "#5d3a22"; g.lineWidth = 3.4; g.lineCap = "round";
  g.beginPath(); g.moveTo(334, 452); g.lineTo(310, 434); g.stroke();
  g.beginPath(); g.moveTo(378, 452); g.lineTo(402, 436); g.stroke();
  // signpost (arrow direction is a difference)
  g.fillStyle = "#5d3a22"; g.fillRect(498, 402, 7, 62);
  g.fillStyle = "#efe0c3";
  const dir = pick(v, 1, -1);
  g.beginPath();
  g.moveTo(501 - 34 * dir, 404); g.lineTo(501 + 30 * dir, 404);
  g.lineTo(501 + 44 * dir, 414); g.lineTo(501 + 30 * dir, 424); g.lineTo(501 - 34 * dir, 424);
  g.closePath(); g.fill();
  B.text(g, "SUMMIT", 501, 415, 13, "#3a2a20");
  B.grain(g, W, H, 91, 650, 0.035);
}

// ---------------------------------------------------------------- balloon fair
function paintBalloonFair(g, v) {
  B.sky(g, W, H, "#f2a65a", "#f6c177", "#f9e2b8");
  // low sun (face / plain is a difference)
  g.fillStyle = "#e4572e"; g.beginPath(); g.arc(520, 96, 38, 0, 7); g.fill();
  if (!v) {
    g.fillStyle = "#7a2d16";
    g.beginPath(); g.arc(508, 90, 3.6, 0, 7); g.arc(532, 90, 3.6, 0, 7); g.fill();
    g.strokeStyle = "#7a2d16"; g.lineWidth = 3; g.lineCap = "round";
    g.beginPath(); g.arc(520, 100, 13, 0.25, Math.PI - 0.25); g.stroke();
  }
  B.cloud(g, 130, 70, 0.95, "rgba(255,240,214,0.9)");
  B.cloud(g, 360, 120, 0.75, "rgba(255,240,214,0.75)");
  // distant balloons (one small balloon is a difference)
  B.balloon(g, 420, 84, 0.55, "#5b3a6e", "#f6ead2");
  B.balloon(g, 96, 168, 0.62, "#1f7a72", "#e9a13b");
  if (!v) B.balloon(g, 330, 56, 0.42, "#d64533", "#f6ead2");
  B.bird(g, 250, 96, 0.85, "#7a3a22"); B.bird(g, 286, 116, 0.7, "#7a3a22");
  // hills + fairground
  B.tornLayer(g, [[0, 348], [170, 312], [380, 342], [604, 318]], H, "#7d9c5a", 101);
  B.tornLayer(g, [[0, 428], [220, 404], [604, 424]], H, "#5d7d43", 102);
  // hero balloon (stripe colour + passenger hat are differences)
  B.balloon(g, 196, 196, 1.9, pick(v, "#d64533", "#5b3a6e"), "#f6ead2");
  g.fillStyle = "#1b2340";
  g.beginPath(); g.arc(196, 300, 11, 0, 7); g.fill();
  g.fillStyle = pick(v, "#e9a13b", "#1f7a72");
  g.beginPath(); g.arc(196, 293, 12, Math.PI, 0); g.fill();
  g.fillRect(182, 291, 28, 4.6);
  // second balloon right (basket cat is a difference)
  B.balloon(g, 472, 226, 1.25, "#1f7a72", "#f2c14e");
  if (!v) B.cat(g, 472, 292, 0.85, "#1b2340");
  // tents (flag colour + sign word are differences)
  const tent = (x, y, w, h, c1, c2) => {
    for (let i = 0; i < 6; i++) {
      g.fillStyle = i % 2 ? c2 : c1;
      g.beginPath();
      g.moveTo(x + (w / 6) * i, y); g.lineTo(x + w / 2, y - h); g.lineTo(x + (w / 6) * (i + 1), y);
      g.closePath(); g.fill();
    }
    g.fillStyle = "#3a2a20";
    g.beginPath(); g.moveTo(x + w / 2 - 17, y); g.lineTo(x + w / 2, y - h * 0.52);
    g.lineTo(x + w / 2 + 17, y); g.closePath(); g.fill();
  };
  tent(40, 478, 168, 108, "#d64533", "#f6ead2");
  tent(396, 484, 188, 118, "#1f7a72", "#f6ead2");
  B.flag(g, 124, 372, 1.1, pick(v, "#e9a13b", "#d64533"));
  B.flag(g, 490, 368, 1.1, "#5b3a6e");
  g.fillStyle = "#efe0c3"; g.fillRect(238, 428, 128, 30);
  g.strokeStyle = "#3a2a20"; g.lineWidth = 3; g.strokeRect(238, 428, 128, 30);
  B.text(g, pick(v, "BALLOON FAIR", "BALLOON FARE"), 302, 444, 17, "#3a2a20");
  g.fillStyle = "#3a2a20"; g.fillRect(252, 458, 7, 34); g.fillRect(345, 458, 7, 34);
  // bunting between poles (one pennant colour rides the palette shift)
  B.bunting(g, 36, 392, 300, 404, 34, ["#d64533", "#e9a13b", "#f6ead2", "#5b3a6e"], 9, 103);
  B.bunting(g, 312, 404, 576, 392, 34, ["#1f7a72", "#d64533", "#e9a13b", "#f6ead2"], 9, 104);
  // crowd silhouettes (one raised arm is a difference)
  const crowd = [[86, 496], [150, 500], [216, 494], [386, 498], [452, 494], [540, 498]];
  for (const [x, y] of crowd) {
    g.fillStyle = "#2c3350";
    g.beginPath(); g.arc(x, y - 26, 9, 0, 7); g.fill();
    g.fillRect(x - 8, y - 18, 16, 18);
  }
  g.strokeStyle = "#2c3350"; g.lineWidth = 5; g.lineCap = "round";
  if (!v) { g.beginPath(); g.moveTo(222, 482); g.lineTo(240, 458); g.stroke(); }
  g.beginPath(); g.moveTo(380, 486); g.lineTo(364, 464); g.stroke();
  // popcorn cart (wheel colour is a difference)
  g.fillStyle = "#f6ead2"; g.fillRect(268, 458, 64, 26);
  g.fillStyle = "#d64533"; g.fillRect(268, 458, 64, 8);
  g.fillStyle = "#fff3d6";
  for (let i = 0; i < 6; i++) { g.beginPath(); g.arc(278 + i * 10, 454, 6, 0, 7); g.fill(); }
  g.fillStyle = pick(v, "#1b2340", "#e9a13b");
  g.beginPath(); g.arc(284, 488, 8, 0, 7); g.arc(318, 488, 8, 0, 7); g.fill();
  B.grain(g, W, H, 111, 650, 0.035);
}

export const northScenes = [
  {
    id: "observatory", name: "The Clockwork Observatory", sub: "dome · comet · gears",
    time: 150, paint: paintObservatory,
    diffs: [
      { x: 152, y: 86, r: 40, label: "the comet" },
      { x: 508, y: 84, r: 44, label: "the moon's phase" },
      { x: 262, y: 118, r: 26, label: "the third bird" },
      { x: 164, y: 372, r: 28, label: "the round window's glow" },
      { x: 326, y: 441, r: 34, label: "the year on the plaque" },
      { x: 364, y: 167, r: 38, label: "the telescope lens" },
      { x: 258, y: 182, r: 30, label: "the dome flag" },
      { x: 352, y: 306, r: 30, label: "the roof cat" },
      { x: 492, y: 428, r: 46, label: "the big yard gear" },
    ],
  },
  {
    id: "train", name: "Pinewood Night Train", sub: "steam · signal · suitcases",
    time: 140, paint: paintTrain,
    diffs: [
      { x: 84, y: 76, r: 40, label: "the moon's phase" },
      { x: 196, y: 222, r: 30, label: "the small steam puff" },
      { x: 120, y: 338, r: 30, label: "the engine number" },
      { x: 48, y: 326, r: 28, label: "the headlamp" },
      { x: 331, y: 319, r: 30, label: "the carriage curtain" },
      { x: 489, y: 206, r: 30, label: "the station clock" },
      { x: 577, y: 310, r: 26, label: "the signal light" },
      { x: 353, y: 477, r: 34, label: "the big suitcase" },
      { x: 452, y: 480, r: 30, label: "the platform cat" },
    ],
  },
  {
    id: "alpine", name: "Summit Cable Car", sub: "gondolas · snowman · chalet",
    time: 135, paint: paintAlpine,
    diffs: [
      { x: 84, y: 78, r: 56, label: "the sun's rays" },
      { x: 430, y: 60, r: 26, label: "the high bird" },
      { x: 300, y: 272, r: 44, label: "the red gondola" },
      { x: 242, y: 238, r: 30, label: "the passenger's hat" },
      { x: 224, y: 308, r: 38, label: "the chimney smoke" },
      { x: 160, y: 448, r: 26, label: "the door wreath" },
      { x: 262, y: 398, r: 26, label: "the pine-top star" },
      { x: 356, y: 444, r: 40, label: "the snowman's scarf" },
      { x: 501, y: 414, r: 40, label: "the summit sign" },
    ],
  },
  {
    id: "balloons", name: "The Balloon Fair", sub: "tents · bunting · popcorn",
    time: 130, paint: paintBalloonFair,
    diffs: [
      { x: 520, y: 96, r: 46, label: "the sun's face" },
      { x: 330, y: 56, r: 36, label: "the small red balloon" },
      { x: 196, y: 196, r: 78, label: "the hero balloon's stripes" },
      { x: 196, y: 296, r: 28, label: "the pilot's hat" },
      { x: 472, y: 282, r: 32, label: "the basket cat" },
      { x: 140, y: 356, r: 30, label: "the tent flag" },
      { x: 302, y: 444, r: 44, label: "the fair sign" },
      { x: 232, y: 468, r: 30, label: "the waving arm" },
      { x: 300, y: 488, r: 30, label: "the popcorn cart wheels" },
    ],
  },
];
