// dioramas-south.js — four more paper-theatre scenes: rooftop garden, oasis
// caravan, bookshop at closing, sunken clocktower. Variant 1 flips exactly
// the nine registered differences per scene.

import * as B from "./brushes.js";

const W = 604, H = 500;
const pick = (v, a, b) => (v ? b : a);

// ---------------------------------------------------------------- rooftop
function paintRooftop(g, v) {
  B.sky(g, W, H, "#3d5a80", "#7fa8c9", "#f2c99a");
  // rainbow arcs (one band colour is a difference)
  const bands = v ? ["#d64533", "#e9a13b", "#f2d492", "#1f7a72", "#5b3a6e"]
                  : ["#d64533", "#e9a13b", "#f2d492", "#7fd4c9", "#5b3a6e"];
  g.lineWidth = 11;
  bands.forEach((c, i) => {
    g.strokeStyle = c;
    g.beginPath(); g.arc(470, 330, 196 - i * 12, Math.PI * 1.02, Math.PI * 1.78); g.stroke();
  });
  B.cloud(g, 120, 74, 1.05, "rgba(255,255,255,0.92)");
  B.cloud(g, 330, 52, 0.8, "rgba(255,255,255,0.8)");
  if (!v) B.bird(g, 210, 118, 0.9, "#2c3a55");
  B.bird(g, 248, 96, 0.75, "#2c3a55");
  // skyline
  const r = B.rng(121);
  let x = -6;
  while (x < W) {
    const bw = 44 + r() * 40, bh = 110 + r() * 130;
    g.fillStyle = ["#33506b", "#2c4460", "#3d5a80"][Math.floor(r() * 3)];
    g.fillRect(x, 356 - bh, bw, bh);
    B.windowGrid(g, x + 7, 356 - bh + 12, Math.floor(bw / 20), Math.floor(bh / 30), 20, 30, 120 + x, "#ffd98a", "#22344c");
    x += bw + 5;
  }
  // roof deck
  g.fillStyle = "#6e4a3a"; g.fillRect(0, 356, W, 144);
  g.fillStyle = "#7d5744"; g.fillRect(0, 356, W, 14);
  g.strokeStyle = "rgba(40,24,16,0.4)"; g.lineWidth = 2;
  for (let y = 392; y < 500; y += 26) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
  for (let x2 = 30; x2 < W; x2 += 86) { g.beginPath(); g.moveTo(x2, 370); g.lineTo(x2 - 14, 500); g.stroke(); }
  // puddle with a paper boat (boat presence is a difference)
  g.fillStyle = "#9fc6dd";
  g.beginPath(); g.ellipse(300, 464, 104, 22, 0, 0, 7); g.fill();
  g.strokeStyle = "rgba(255,255,255,0.75)"; g.lineWidth = 2.2;
  g.beginPath(); g.ellipse(300, 464, 76, 14, 0, 0.3, 2.6); g.stroke();
  if (!v) {
    g.fillStyle = "#f6ead2";
    g.beginPath(); g.moveTo(282, 462); g.lineTo(300, 438); g.lineTo(300, 462); g.closePath(); g.fill();
    g.beginPath(); g.moveTo(304, 462); g.lineTo(304, 446); g.lineTo(320, 462); g.closePath(); g.fill();
    g.fillStyle = "#d64533";
    g.beginPath(); g.moveTo(276, 462); g.lineTo(326, 462); g.lineTo(316, 472); g.lineTo(286, 472); g.closePath(); g.fill();
  }
  // water tower (tank stripe colour is a difference)
  g.strokeStyle = "#3a2a20"; g.lineWidth = 6;
  for (const dx of [-38, 38]) { g.beginPath(); g.moveTo(112 + dx, 372); g.lineTo(112 + dx * 0.72, 262); g.stroke(); }
  g.lineWidth = 3.4;
  g.beginPath(); g.moveTo(78, 330); g.lineTo(146, 286); g.moveTo(146, 330); g.lineTo(78, 286); g.stroke();
  g.fillStyle = "#8a5a33"; g.fillRect(64, 196, 96, 72);
  g.fillStyle = pick(v, "#d64533", "#1f7a72"); g.fillRect(64, 222, 96, 15);
  g.strokeStyle = "rgba(40,24,16,0.45)"; g.lineWidth = 2;
  for (let x3 = 80; x3 < 160; x3 += 16) { g.beginPath(); g.moveTo(x3, 196); g.lineTo(x3, 268); g.stroke(); }
  g.fillStyle = "#5d3a22";
  g.beginPath(); g.moveTo(56, 198); g.lineTo(112, 156); g.lineTo(168, 198); g.closePath(); g.fill();
  B.flag(g, 112, 158, 0.95, "#e9a13b");
  // greenhouse hut (door wreath / window plant)
  g.fillStyle = "#dcefe8"; g.fillRect(428, 300, 132, 84);
  g.strokeStyle = "#2e5d4b"; g.lineWidth = 4; g.strokeRect(428, 300, 132, 84);
  g.beginPath(); g.moveTo(428, 342); g.lineTo(560, 342); g.moveTo(494, 300); g.lineTo(494, 384); g.stroke();
  g.fillStyle = "#2e5d4b";
  g.beginPath(); g.moveTo(420, 302); g.lineTo(494, 262); g.lineTo(568, 302); g.closePath(); g.fill();
  B.plantPot(g, 461, 380, 0.85, "#2e7d5b", "#b5542f", "#d64533");
  if (!v) B.plantPot(g, 527, 380, 0.8, "#2e7d5b", "#5b3a6e", "#e9a13b"); // second pot
  // planters row (one flower colour is a difference)
  B.plantPot(g, 196, 428, 1.15, "#2e7d5b", "#b5542f", "#d64533");
  B.plantPot(g, 262, 434, 1.0, "#35795a", "#8a5a33", pick(v, "#e9a13b", "#5b3a6e"));
  B.plantPot(g, 392, 430, 1.1, "#2e7d5b", "#1f7a72", "#f2d492");
  // string lights (one bulb colour rides the palette)
  const bulbCols = ["#ffd98a", "#e4572e", "#f6ead2", "#ffd98a"];
  g.strokeStyle = "rgba(27,35,64,0.65)"; g.lineWidth = 2;
  g.beginPath(); g.moveTo(168, 252); g.quadraticCurveTo(300, 306, 428, 268); g.stroke();
  for (let i = 0; i < 9; i++) {
    const t = (i + 0.5) / 9;
    const bx = (1 - t) * (1 - t) * 168 + 2 * (1 - t) * t * 300 + t * t * 428;
    const by = (1 - t) * (1 - t) * 252 + 2 * (1 - t) * t * 306 + t * t * 268;
    g.fillStyle = i === 4 ? (v ? "#7fd4c9" : "#f6ead2") : bulbCols[i % 4];
    g.beginPath(); g.arc(bx, by + 8, 5.4, 0, 7); g.fill();
  }
  // cat + watering can (cat tail, can colour)
  B.cat(g, 486, 452, 1.25, "#1b2340", !v);
  g.fillStyle = pick(v, "#1f7a72", "#d64533");
  g.beginPath(); g.moveTo(96, 452); g.lineTo(128, 452); g.lineTo(122, 482); g.lineTo(102, 482); g.closePath(); g.fill();
  g.strokeStyle = pick(v, "#1f7a72", "#d64533"); g.lineWidth = 5; g.lineCap = "round";
  g.beginPath(); g.moveTo(98, 458); g.lineTo(76, 442); g.stroke();
  g.beginPath(); g.arc(112, 450, 12, Math.PI, 0); g.stroke();
  // bench + book left behind (book presence)
  g.fillStyle = "#5d3a22"; g.fillRect(168, 468, 96, 9); g.fillRect(176, 477, 8, 20); g.fillRect(248, 477, 8, 20);
  {
    g.fillStyle = "#5b3a6e"; g.fillRect(204, 452, 30, 16);
    g.fillStyle = "#f6ead2"; g.fillRect(207, 455, 24, 10);
  }
  B.grain(g, W, H, 131, 650, 0.035);
}

// ---------------------------------------------------------------- oasis
function camel(g, x, y, s, blanket, headUp = true) {
  g.fillStyle = "#c98f4e";
  g.beginPath(); g.ellipse(x, y - 44 * s, 44 * s, 24 * s, 0, 0, 7); g.fill(); // body
  g.beginPath(); g.ellipse(x - 14 * s, y - 66 * s, 17 * s, 15 * s, 0, 0, 7); g.fill(); // hump
  g.strokeStyle = "#c98f4e"; g.lineWidth = 13 * s; g.lineCap = "round";
  g.beginPath(); g.moveTo(x + 38 * s, y - 52 * s);
  g.quadraticCurveTo(x + 58 * s, y - 78 * s, x + 62 * s, y - (headUp ? 96 : 78) * s); g.stroke();
  g.fillStyle = "#c98f4e";
  g.beginPath(); g.ellipse(x + 70 * s, y - (headUp ? 98 : 80) * s, 14 * s, 8 * s, 0.3, 0, 7); g.fill();
  g.fillRect(x + 52 * s, y - (headUp ? 112 : 94) * s, 5 * s, 9 * s); // ear
  g.fillStyle = "#1b2340";
  g.beginPath(); g.arc(x + 66 * s, y - (headUp ? 101 : 83) * s, 2.4 * s, 0, 7); g.fill();
  g.strokeStyle = "#b57a3e"; g.lineWidth = 8 * s;
  for (const dx of [-30, -16, 24, 36]) {
    g.beginPath(); g.moveTo(x + dx * s, y - 26 * s); g.lineTo(x + dx * s + (dx > 0 ? 3 : -3) * s, y); g.stroke();
  }
  g.strokeStyle = "#b57a3e"; g.lineWidth = 5 * s;
  g.beginPath(); g.moveTo(x - 44 * s, y - 52 * s);
  g.quadraticCurveTo(x - 56 * s, y - 34 * s, x - 52 * s, y - 18 * s); g.stroke();
  // saddle blanket (colour is a difference on the lead camel)
  g.fillStyle = blanket;
  g.fillRect(x - 30 * s, y - 72 * s, 38 * s, 26 * s);
  g.fillStyle = "rgba(246,234,210,0.85)";
  for (let i = 0; i < 4; i++) g.fillRect(x - 26 * s + i * 9 * s, y - 50 * s, 4 * s, 6 * s);
  g.fillStyle = "#8a5a33"; g.fillRect(x - 24 * s, y - 84 * s, 26 * s, 13 * s); // pack
}

function palm(g, x, y, s, lean = 1, dates = true) {
  g.strokeStyle = "#8a5a33"; g.lineWidth = 9 * s; g.lineCap = "round";
  g.beginPath(); g.moveTo(x, y);
  g.quadraticCurveTo(x + 10 * s * lean, y - 70 * s, x + 30 * s * lean, y - 128 * s); g.stroke();
  g.strokeStyle = "rgba(40,24,16,0.4)"; g.lineWidth = 2 * s;
  for (let i = 1; i < 6; i++) {
    const t = i / 6;
    const px = x + 30 * s * lean * t * t, py = y - 128 * s * t;
    g.beginPath(); g.moveTo(px - 6 * s, py); g.lineTo(px + 6 * s, py - 3 * s); g.stroke();
  }
  const tx = x + 30 * s * lean, ty = y - 128 * s;
  g.strokeStyle = "#2e7d5b"; g.lineWidth = 5 * s;
  for (let i = 0; i < 7; i++) {
    const a = Math.PI * (0.08 + i * 0.14);
    g.beginPath(); g.moveTo(tx, ty);
    g.quadraticCurveTo(tx + Math.cos(a) * 44 * s, ty - Math.sin(a) * 40 * s,
                       tx + Math.cos(a) * 74 * s, ty - Math.sin(a) * 34 * s + 26 * s);
    g.stroke();
  }
  if (dates) {
    g.fillStyle = "#e4572e";
    const r = B.rng(Math.round(x));
    for (let i = 0; i < 9; i++) {
      g.beginPath(); g.arc(tx + (r() - 0.5) * 22 * s, ty + 8 * s + r() * 16 * s, 4 * s, 0, 7); g.fill();
    }
  }
}

function paintOasis(g, v) {
  B.sky(g, W, H, "#f6c177", "#f9dcae", "#fcecc9");
  g.fillStyle = "#e4572e"; g.beginPath(); g.arc(96, 84, 36, 0, 7); g.fill();
  if (!v) {
    g.fillStyle = "#7a2d16";
    g.beginPath(); g.arc(84, 78, 3.4, 0, 7); g.arc(108, 78, 3.4, 0, 7); g.fill();
    g.strokeStyle = "#7a2d16"; g.lineWidth = 3; g.lineCap = "round";
    g.beginPath(); g.arc(96, 88, 12, 0.25, Math.PI - 0.25); g.stroke();
  }
  g.fillStyle = "rgba(228,87,46,0.35)"; g.beginPath(); g.arc(96, 84, 52, 0, 7); g.fill();
  B.cloud(g, 330, 66, 0.9, "rgba(255,246,224,0.9)");
  if (!v) B.bird(g, 470, 74, 0.9, "#7a3a22");
  B.bird(g, 508, 98, 0.75, "#7a3a22");
  // dunes
  B.tornLayer(g, [[0, 300], [170, 252], [360, 296], [604, 258]], H, "#eec27f", 141);
  B.tornLayer(g, [[0, 392], [220, 348], [460, 388], [604, 362]], H, "#e3ac5e", 142);
  g.strokeStyle = "rgba(160,105,45,0.55)"; g.lineWidth = 2.4;
  for (const [x, y, w] of [[60, 330, 120], [330, 330, 150], [120, 428, 170], [420, 440, 130]]) {
    g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + w / 2, y - 12, x + w, y); g.stroke();
  }
  // pool
  g.fillStyle = "#3d9db5";
  g.beginPath(); g.ellipse(438, 452, 132, 34, 0, 0, 7); g.fill();
  g.fillStyle = "#7fc9d8";
  g.beginPath(); g.ellipse(438, 446, 104, 24, 0, 0, 7); g.fill();
  g.strokeStyle = "rgba(255,255,255,0.85)"; g.lineWidth = 2.4;
  for (const [x, y, w] of [[372, 448, 56], [452, 460, 70], [408, 472, 44]]) {
    g.beginPath(); g.moveTo(x, y); g.lineTo(x + w, y); g.stroke();
  }
  // reeds (one clump is a difference)
  const reeds = (x, y) => {
    g.strokeStyle = "#2e7d5b"; g.lineWidth = 3.4; g.lineCap = "round";
    for (let i = -2; i <= 2; i++) {
      g.beginPath(); g.moveTo(x + i * 7, y);
      g.quadraticCurveTo(x + i * 10, y - 26, x + i * 13, y - 44 - Math.abs(i) * -4); g.stroke();
    }
    g.fillStyle = "#8a5a33"; g.fillRect(x - 3, y - 52, 6, 15);
  };
  reeds(330, 452); reeds(548, 446);
  if (!v) reeds(356, 486);
  // palms (dates on the tall palm are a difference)
  palm(g, 500, 430, 1.25, -1, !v);
  palm(g, 356, 436, 0.95, 1, true);
  palm(g, 66, 404, 0.8, 1, true);
  // tent (stripe colour is a difference)
  g.fillStyle = "#efe0c3";
  g.beginPath(); g.moveTo(120, 448); g.lineTo(196, 356); g.lineTo(272, 448); g.closePath(); g.fill();
  g.fillStyle = pick(v, "#d64533", "#1f7a72");
  g.beginPath(); g.moveTo(158, 448); g.lineTo(196, 356); g.lineTo(234, 448); g.lineTo(214, 448);
  g.lineTo(196, 392); g.lineTo(178, 448); g.closePath(); g.fill();
  g.fillStyle = "#3a2a20";
  g.beginPath(); g.moveTo(182, 448); g.lineTo(196, 408); g.lineTo(210, 448); g.closePath(); g.fill();
  B.flag(g, 196, 358, 1, "#e9a13b");
  g.strokeStyle = "rgba(58,42,32,0.6)"; g.lineWidth = 2;
  g.beginPath(); g.moveTo(128, 440); g.lineTo(96, 462); g.moveTo(264, 440); g.lineTo(296, 462); g.stroke();
  // camels (blanket colour + second camel's head are differences)
  camel(g, 150, 500, 1.05, pick(v, "#d64533", "#5b3a6e"), true);
  camel(g, 330, 506, 0.82, "#1f7a72", !v);
  // jars + campfire (fire presence is a difference)
  g.fillStyle = pick(v, "#b5542f", "#1f7a72");
  g.beginPath(); g.ellipse(292, 468, 13, 17, 0, 0, 7); g.fill();
  g.fillRect(286, 444, 12, 9);
  g.fillStyle = "#8a5a33";
  g.beginPath(); g.ellipse(318, 474, 10, 13, 0, 0, 7); g.fill();
  if (!v) {
    g.fillStyle = "#e4572e";
    g.beginPath(); g.moveTo(252, 486); g.quadraticCurveTo(240, 462, 252, 444);
    g.quadraticCurveTo(264, 462, 252, 486); g.fill();
    g.fillStyle = "#f2c14e";
    g.beginPath(); g.moveTo(252, 486); g.quadraticCurveTo(245, 470, 252, 458);
    g.quadraticCurveTo(259, 470, 252, 486); g.fill();
  }
  g.strokeStyle = "#5d3a22"; g.lineWidth = 5; g.lineCap = "round";
  g.beginPath(); g.moveTo(234, 490); g.lineTo(270, 482); g.moveTo(270, 490); g.lineTo(234, 482); g.stroke();
  // footprints trail
  g.fillStyle = "rgba(160,105,45,0.6)";
  for (let i = 0; i < 7; i++) {
    g.beginPath(); g.ellipse(60 + i * 34, 478 + (i % 2) * 10, 7, 4, 0.4, 0, 7); g.fill();
  }
  B.grain(g, W, H, 151, 650, 0.035);
}

// ---------------------------------------------------------------- bookshop
function paintBookshop(g, v) {
  B.sky(g, W, H, "#3a2c44", "#4a3550", "#5d4038");
  // back wall panelling
  g.strokeStyle = "rgba(246,234,210,0.14)"; g.lineWidth = 2;
  for (let x = 40; x < W; x += 76) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 430); g.stroke(); }
  // arched window with rain (moon in window is a difference)
  g.fillStyle = "#1d2a4a";
  g.beginPath(); g.moveTo(452, 330); g.lineTo(452, 130);
  g.quadraticCurveTo(514, 52, 576, 130); g.lineTo(576, 330); g.closePath(); g.fill();
  B.stars(g, 0, 0, 161, 0);
  const r = B.rng(162);
  g.fillStyle = "#f6ead2";
  for (let i = 0; i < 26; i++) {
    g.globalAlpha = 0.4 + r() * 0.6;
    g.beginPath(); g.arc(462 + r() * 104, 84 + r() * 220, 1.6, 0, 7); g.fill();
  }
  g.globalAlpha = 1;
  if (!v) B.moon(g, 536, 128, 21, "#f2d492", "#1d2a4a");
  g.strokeStyle = "rgba(159,198,221,0.55)"; g.lineWidth = 2;
  for (let i = 0; i < 16; i++) {
    const x = 460 + r() * 108, y = 90 + r() * 210;
    g.beginPath(); g.moveTo(x, y); g.lineTo(x - 5, y + 20); g.stroke();
  }
  g.strokeStyle = "#2e2118"; g.lineWidth = 7;
  g.beginPath(); g.moveTo(452, 330); g.lineTo(452, 130);
  g.quadraticCurveTo(514, 52, 576, 130); g.lineTo(576, 330); g.stroke();
  g.lineWidth = 4;
  g.beginPath(); g.moveTo(514, 72); g.lineTo(514, 330); g.moveTo(452, 216); g.lineTo(576, 216); g.stroke();
  g.fillStyle = "#2e2118"; g.fillRect(442, 330, 144, 12);
  // shelves of books (one leaning book + one gap are differences)
  const palette = ["#d64533", "#e9a13b", "#1f7a72", "#5b3a6e", "#33506b", "#b5542f", "#7d9c5a"];
  for (let s = 0; s < 4; s++) {
    const y = 118 + s * 86;
    B.bookRow(g, 36, y, 372, 170 + s, palette, s === 1 && !v ? 6 : -1);
    g.fillStyle = "#2e2118"; g.fillRect(28, y, 392, 9);
  }
  if (v) { // a gap where a book was taken, shelf 3
    g.fillStyle = "#4a3550"; g.fillRect(238, 242, 30, 48);
  }
  // ladder (rung count rides the rails; ladder side is fixed, scarf on it differs)
  g.strokeStyle = "#8a5a33"; g.lineWidth = 6; g.lineCap = "round";
  g.beginPath(); g.moveTo(330, 446); g.lineTo(392, 96); g.stroke();
  g.beginPath(); g.moveTo(372, 446); g.lineTo(434, 96); g.stroke();
  g.lineWidth = 4.4;
  for (let i = 0; i < 7; i++) {
    const t = i / 6;
    g.beginPath();
    g.moveTo(330 + 62 * t, 446 - 350 * t);
    g.lineTo(372 + 62 * t, 446 - 350 * t);
    g.stroke();
  }
  if (!v) { // scarf draped on the ladder
    g.fillStyle = "#d64533";
    g.fillRect(366, 238, 13, 58);
    g.fillRect(384, 238, 13, 40);
    g.fillStyle = "#f6ead2"; g.fillRect(366, 282, 13, 6);
  }
  // floor + rug (rug stripe colour is a difference)
  g.fillStyle = "#4a3226"; g.fillRect(0, 430, W, 70);
  g.strokeStyle = "rgba(0,0,0,0.35)"; g.lineWidth = 2;
  for (let x = 20; x < W; x += 64) { g.beginPath(); g.moveTo(x, 430); g.lineTo(x - 18, 500); g.stroke(); }
  g.fillStyle = "#6e3348";
  g.beginPath(); g.ellipse(250, 472, 196, 27, 0, 0, 7); g.fill();
  g.strokeStyle = pick(v, "#e9a13b", "#1f7a72"); g.lineWidth = 5;
  g.beginPath(); g.ellipse(250, 472, 168, 19, 0, 0, 7); g.stroke();
  // reading chair + lamp (lamp shade colour is a difference)
  g.fillStyle = "#5b3a6e";
  g.beginPath();
  g.moveTo(96, 452); g.lineTo(96, 372); g.quadraticCurveTo(96, 344, 128, 344);
  g.lineTo(168, 344); g.quadraticCurveTo(198, 344, 198, 372); g.lineTo(198, 452);
  g.closePath(); g.fill();
  g.fillStyle = "#4a2d59"; g.fillRect(84, 404, 28, 52); g.fillRect(184, 404, 28, 52);
  g.fillStyle = "#e9a13b"; g.fillRect(118, 392, 60, 34); // cushion
  g.strokeStyle = "#1b2340"; g.lineWidth = 5;
  g.beginPath(); g.moveTo(248, 456); g.lineTo(248, 348); g.stroke();
  const grad = g.createRadialGradient(248, 330, 6, 248, 330, 96);
  grad.addColorStop(0, "rgba(255,217,138,0.75)"); grad.addColorStop(1, "rgba(255,217,138,0)");
  g.fillStyle = grad; g.beginPath(); g.arc(248, 330, 96, 0, 7); g.fill();
  g.fillStyle = pick(v, "#e4572e", "#1f7a72");
  g.beginPath(); g.moveTo(222, 348); g.lineTo(274, 348); g.lineTo(262, 308); g.lineTo(234, 308); g.closePath(); g.fill();
  // open book on the chair (presence is a difference)
  if (!v) {
    g.fillStyle = "#f6ead2";
    g.beginPath(); g.moveTo(147, 420); g.quadraticCurveTo(128, 410, 112, 416);
    g.lineTo(112, 434); g.quadraticCurveTo(128, 428, 147, 438);
    g.quadraticCurveTo(166, 428, 182, 434); g.lineTo(182, 416);
    g.quadraticCurveTo(166, 410, 147, 420); g.closePath(); g.fill();
    g.strokeStyle = "rgba(58,42,32,0.6)"; g.lineWidth = 1.6;
    g.beginPath(); g.moveTo(147, 420); g.lineTo(147, 438); g.stroke();
  }
  // clock on the wall (hands are a difference)
  g.fillStyle = "#f6ead2"; g.beginPath(); g.arc(514, 392, 30, 0, 7); g.fill();
  g.strokeStyle = "#2e2118"; g.lineWidth = 5;
  g.beginPath(); g.arc(514, 392, 30, 0, 7); g.stroke();
  g.lineWidth = 3.6; g.lineCap = "round";
  const ha = pick(v, 2.6, 0.9);
  g.beginPath(); g.moveTo(514, 392); g.lineTo(514 + Math.cos(ha) * 16, 392 + Math.sin(ha) * 16); g.stroke();
  g.beginPath(); g.moveTo(514, 392); g.lineTo(514, 370); g.stroke();
  // cat asleep on a stack (presence is a difference)
  const stackCols = ["#33506b", "#d64533", "#1f7a72"];
  stackCols.forEach((c, i) => { g.fillStyle = c; g.fillRect(418, 452 - i * 15, 74 - i * 8, 14); });
  if (!v) {
    g.fillStyle = "#1b2340";
    g.beginPath(); g.ellipse(452, 404, 30, 13, 0, 0, 7); g.fill();
    g.beginPath(); g.arc(478, 400, 11, 0, 7); g.fill();
    for (const dx of [470, 482]) {
      g.beginPath(); g.moveTo(dx, 392); g.lineTo(dx + 3, 382); g.lineTo(dx + 7, 391); g.closePath(); g.fill();
    }
    g.strokeStyle = "#1b2340"; g.lineWidth = 5;
    g.beginPath(); g.moveTo(424, 406); g.quadraticCurveTo(408, 414, 416, 424); g.stroke();
  }
  // teapot on the side table (steam is a difference)
  g.fillStyle = "#2e2118"; g.fillRect(300, 440, 56, 8); g.fillRect(322, 448, 8, 34);
  g.fillStyle = "#1f7a72";
  g.beginPath(); g.ellipse(328, 428, 19, 14, 0, 0, 7); g.fill();
  g.beginPath(); g.moveTo(344, 424); g.lineTo(360, 414); g.lineTo(346, 434); g.closePath(); g.fill();
  g.strokeStyle = "#1f7a72"; g.lineWidth = 4;
  g.beginPath(); g.arc(308, 428, 9, Math.PI * 0.5, Math.PI * 1.5); g.stroke();
  {
    g.strokeStyle = "rgba(246,234,210,0.8)"; g.lineWidth = 2.6;
    g.beginPath(); g.moveTo(328, 408);
    g.quadraticCurveTo(320, 394, 328, 382);
    g.quadraticCurveTo(336, 370, 328, 358); g.stroke();
  }
  B.grain(g, W, H, 181, 650, 0.04);
}

// ---------------------------------------------------------------- sunken tower
function paintReef(g, v) {
  B.sky(g, W, H, "#0d3b4c", "#14606e", "#1f7a72");
  // light rays
  g.fillStyle = "rgba(190,240,225,0.13)";
  for (const [x, w] of [[70, 54], [220, 74], [420, 60]]) {
    g.beginPath(); g.moveTo(x, 0); g.lineTo(x + w, 0); g.lineTo(x + w + 90, H); g.lineTo(x + 40, H);
    g.closePath(); g.fill();
  }
  // sunken clocktower
  g.fillStyle = "#3d5a63"; g.fillRect(238, 150, 128, 300);
  g.fillStyle = "#33505a"; g.fillRect(238, 150, 128, 16);
  const r = B.rng(191);
  g.strokeStyle = "rgba(10,30,40,0.4)"; g.lineWidth = 1.6;
  for (let y = 182; y < 450; y += 24) { g.beginPath(); g.moveTo(238, y); g.lineTo(366, y); g.stroke(); }
  for (let i = 0; i < 26; i++) {
    const x = 244 + r() * 116, y = 166 + Math.floor(r() * 12) * 24;
    g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 24); g.stroke();
  }
  g.fillStyle = "#2a444e";
  g.beginPath(); g.moveTo(226, 152); g.lineTo(302, 84); g.lineTo(378, 152); g.closePath(); g.fill();
  // clock face (hands are a difference)
  g.fillStyle = "#dfe8dd"; g.beginPath(); g.arc(302, 216, 42, 0, 7); g.fill();
  g.strokeStyle = "#1d333c"; g.lineWidth = 6;
  g.beginPath(); g.arc(302, 216, 42, 0, 7); g.stroke();
  g.fillStyle = "#1d333c";
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    g.beginPath(); g.arc(302 + Math.cos(a) * 34, 216 + Math.sin(a) * 34, 2.6, 0, 7); g.fill();
  }
  g.strokeStyle = "#1d333c"; g.lineWidth = 5; g.lineCap = "round";
  const ha = pick(v, -1.1, 0.6);
  g.beginPath(); g.moveTo(302, 216); g.lineTo(302 + Math.cos(ha) * 24, 216 + Math.sin(ha) * 24); g.stroke();
  g.beginPath(); g.moveTo(302, 216); g.lineTo(302, 186); g.stroke();
  // arched doorway + window (window glow is a difference)
  g.fillStyle = "#12262e";
  g.beginPath(); g.moveTo(278, 450); g.lineTo(278, 386);
  g.quadraticCurveTo(302, 362, 326, 386); g.lineTo(326, 450); g.closePath(); g.fill();
  g.fillStyle = pick(v, "#ffd98a", "#12262e");
  g.beginPath(); g.arc(302, 318, 15, 0, 7); g.fill();
  g.strokeStyle = "#1d333c"; g.lineWidth = 4;
  g.beginPath(); g.arc(302, 318, 15, 0, 7); g.stroke();
  // seaweed on the tower (one strand is a difference)
  const weed = (x, y, hgt, c) => {
    g.strokeStyle = c; g.lineWidth = 6; g.lineCap = "round";
    g.beginPath(); g.moveTo(x, y);
    g.bezierCurveTo(x - 12, y - hgt * 0.35, x + 12, y - hgt * 0.65, x - 4, y - hgt);
    g.stroke();
  };
  weed(246, 452, 150, "#2e7d5b"); weed(360, 452, 190, "#35795a"); weed(262, 452, 96, "#2e7d5b");
  if (!v) weed(344, 452, 120, "#2e7d5b");
  // seabed + coral (coral colour is a difference)
  B.tornLayer(g, [[0, 452], [200, 432], [420, 452], [604, 436]], H, "#c9b183", 192);
  const coral = (x, y, s, c) => {
    g.strokeStyle = c; g.lineWidth = 7 * s; g.lineCap = "round";
    const branch = (bx, by, a, len, wdt) => {
      if (len < 9 * s) return;
      const ex = bx + Math.cos(a) * len, ey = by + Math.sin(a) * len;
      g.lineWidth = wdt;
      g.beginPath(); g.moveTo(bx, by); g.lineTo(ex, ey); g.stroke();
      branch(ex, ey, a - 0.45, len * 0.72, wdt * 0.75);
      branch(ex, ey, a + 0.4, len * 0.72, wdt * 0.75);
    };
    branch(x, y, -Math.PI / 2, 34 * s, 8 * s);
  };
  coral(96, 486, 1.15, pick(v, "#e4572e", "#c95d8f"));
  coral(516, 490, 1.0, "#e9a13b");
  coral(452, 496, 0.75, "#c95d8f");
  // anemone + starfish (starfish presence)
  g.strokeStyle = "#c95d8f"; g.lineWidth = 4; g.lineCap = "round";
  for (let i = 0; i < 9; i++) {
    const a = Math.PI * (0.15 + i * 0.09);
    g.beginPath(); g.moveTo(176, 478);
    g.quadraticCurveTo(176 + Math.cos(a) * 22, 478 - Math.sin(a) * 26, 176 + Math.cos(a) * 30, 478 - Math.sin(a) * 34);
    g.stroke();
  }
  if (!v) {
    g.fillStyle = "#e9a13b";
    g.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + (i * Math.PI) / 5, rr = i % 2 ? 9 : 21;
      const x = 410 + Math.cos(a) * rr, y = 472 + Math.sin(a) * rr * 0.72;
      i ? g.lineTo(x, y) : g.moveTo(x, y);
    }
    g.closePath(); g.fill();
  }
  // turtle (shell pattern spot is a difference via flipper stripe colour)
  g.fillStyle = "#2e7d5b";
  g.beginPath(); g.ellipse(140, 150, 52, 34, -0.15, 0, 7); g.fill();
  g.fillStyle = "#35795a";
  g.beginPath(); g.ellipse(140, 146, 40, 25, -0.15, 0, 7); g.fill();
  g.strokeStyle = "rgba(13,59,76,0.6)"; g.lineWidth = 2.4;
  for (const [x, y, rr] of [[122, 138, 12], [150, 132, 10], [140, 158, 11], [166, 150, 8]]) {
    g.beginPath(); g.arc(x, y, rr, 0, 7); g.stroke();
  }
  g.fillStyle = "#7d9c5a";
  g.beginPath(); g.arc(198, 138, 14, 0, 7); g.fill(); // head
  g.fillStyle = "#1b2340"; g.beginPath(); g.arc(203, 134, 2.6, 0, 7); g.fill();
  g.fillStyle = pick(v, "#2e7d5b", "#e9a13b"); // front flipper
  g.beginPath(); g.ellipse(176, 178, 22, 10, 0.7, 0, 7); g.fill();
  g.fillStyle = "#2e7d5b";
  g.beginPath(); g.ellipse(100, 182, 20, 9, -0.6, 0, 7); g.fill();
  // fish school (one fish colour + one missing fish are differences)
  const fish = (x, y, s, c, flip = 1) => {
    g.fillStyle = c;
    g.beginPath(); g.ellipse(x, y, 17 * s, 9 * s, 0, 0, 7); g.fill();
    g.beginPath();
    g.moveTo(x - 15 * s * flip, y);
    g.lineTo(x - 28 * s * flip, y - 10 * s);
    g.lineTo(x - 28 * s * flip, y + 10 * s);
    g.closePath(); g.fill();
    g.fillStyle = "#0d3b4c";
    g.beginPath(); g.arc(x + 9 * s * flip, y - 2 * s, 2.2 * s, 0, 7); g.fill();
  };
  fish(452, 120, 1, "#e9a13b"); fish(502, 150, 0.85, "#e4572e");
  fish(428, 172, 0.8, pick(v, "#7fd4c9", "#c95d8f"));
  fish(540, 104, 0.7, "#f2d492");
  if (!v) fish(486, 206, 0.75, "#e9a13b");
  fish(96, 262, 0.9, "#c95d8f", -1); fish(142, 296, 0.75, "#7fd4c9", -1);
  // diver with lantern (lantern glow is a difference)
  g.strokeStyle = "#1b2340"; g.lineWidth = 13; g.lineCap = "round";
  g.beginPath(); g.moveTo(500, 320); g.quadraticCurveTo(530, 344, 524, 382); g.stroke(); // body
  g.lineWidth = 9;
  g.beginPath(); g.moveTo(524, 382); g.lineTo(556, 408); g.stroke(); // legs
  g.beginPath(); g.moveTo(524, 382); g.lineTo(540, 416); g.stroke();
  g.fillStyle = "#e9a13b"; // fins
  g.beginPath(); g.moveTo(556, 408); g.lineTo(580, 404); g.lineTo(562, 422); g.closePath(); g.fill();
  g.beginPath(); g.moveTo(540, 416); g.lineTo(562, 428); g.lineTo(538, 434); g.closePath(); g.fill();
  g.save(); g.translate(522, 338); g.rotate(0.5);
  g.fillStyle = "#c8b28a"; g.fillRect(-8, -26, 16, 52);
  g.fillStyle = "#8a6f45"; g.fillRect(-8, -26, 16, 8); g.restore();
  g.fillStyle = "#c8b28a"; g.beginPath(); g.arc(492, 306, 17, 0, 7); g.fill(); // helmet
  g.fillStyle = "#7fd4c9"; g.beginPath(); g.arc(486, 306, 10, 0, 7); g.fill();
  g.strokeStyle = "#1b2340"; g.lineWidth = 8;
  g.beginPath(); g.moveTo(506, 334); g.quadraticCurveTo(478, 352, 458, 346); g.stroke(); // arm
  if (!v) {
    const grad = g.createRadialGradient(450, 352, 4, 450, 352, 62);
    grad.addColorStop(0, "rgba(255,217,138,0.85)"); grad.addColorStop(1, "rgba(255,217,138,0)");
    g.fillStyle = grad; g.beginPath(); g.arc(450, 352, 62, 0, 7); g.fill();
  }
  g.fillStyle = v ? "#6b7280" : "#ffd98a"; g.fillRect(438, 336, 24, 32);
  g.strokeStyle = "#1b2340"; g.lineWidth = 3; g.strokeRect(438, 336, 24, 32);
  // bubbles (one bubble column is a difference)
  g.strokeStyle = "rgba(220,245,240,0.8)"; g.lineWidth = 2;
  const bubbles = (x, y, n) => {
    for (let i = 0; i < n; i++) {
      g.beginPath(); g.arc(x + (i % 2) * 9 - 4, y - i * 30, 4 + (i % 3) * 2.2, 0, 7); g.stroke();
    }
  };
  bubbles(478, 282, 5);
  bubbles(212, 116, 4);
  bubbles(84, 420, 4);
  B.grain(g, W, H, 201, 600, 0.03);
}

export const southScenes = [
  {
    id: "rooftop", name: "Rooftop Garden, After Rain", sub: "rainbow · puddle boat · string lights",
    time: 125, paint: paintRooftop,
    diffs: [
      { x: 356, y: 196, r: 52, label: "the rainbow band" },
      { x: 210, y: 118, r: 28, label: "the high bird" },
      { x: 300, y: 456, r: 42, label: "the paper boat" },
      { x: 112, y: 230, r: 42, label: "the water-tower stripe" },
      { x: 527, y: 352, r: 36, label: "the greenhouse pot" },
      { x: 262, y: 398, r: 38, label: "the middle planter's flowers" },
      { x: 298, y: 282, r: 44, label: "the string lights" },
      { x: 478, y: 430, r: 38, label: "the cat's tail" },
      { x: 112, y: 464, r: 38, label: "the watering can" },
    ],
  },
  {
    id: "oasis", name: "The Oasis Caravan", sub: "camels · palms · campfire",
    time: 120, paint: paintOasis,
    diffs: [
      { x: 470, y: 74, r: 28, label: "the high bird" },
      { x: 356, y: 468, r: 34, label: "the reed clump" },
      { x: 462, y: 282, r: 44, label: "the palm dates" },
      { x: 196, y: 404, r: 52, label: "the tent stripe" },
      { x: 138, y: 442, r: 44, label: "the lead camel's blanket" },
      { x: 382, y: 438, r: 36, label: "the second camel's head" },
      { x: 252, y: 466, r: 32, label: "the campfire" },
      { x: 292, y: 462, r: 30, label: "the water jar" },
      { x: 96, y: 84, r: 44, label: "the sun's face" },
    ],
  },
  {
    id: "bookshop", name: "The Bookshop at Closing", sub: "shelves · ladder · rain window",
    time: 115, paint: paintBookshop,
    diffs: [
      { x: 536, y: 128, r: 32, label: "the moon in the window" },
      { x: 150, y: 182, r: 52, label: "the leaning book" },
      { x: 253, y: 266, r: 36, label: "the missing book" },
      { x: 381, y: 264, r: 38, label: "the scarf on the ladder" },
      { x: 250, y: 472, r: 60, label: "the rug stripe" },
      { x: 248, y: 328, r: 40, label: "the lamp shade" },
      { x: 147, y: 424, r: 36, label: "the open book" },
      { x: 514, y: 392, r: 38, label: "the wall clock" },
      { x: 452, y: 402, r: 44, label: "the sleeping cat" },
    ],
  },
  {
    id: "reef", name: "The Sunken Clocktower", sub: "turtle · diver · coral",
    time: 110, paint: paintReef,
    diffs: [
      { x: 302, y: 216, r: 50, label: "the tower clock" },
      { x: 302, y: 318, r: 28, label: "the tower window" },
      { x: 344, y: 392, r: 40, label: "the seaweed strand" },
      { x: 96, y: 452, r: 46, label: "the red coral" },
      { x: 410, y: 472, r: 32, label: "the starfish" },
      { x: 176, y: 178, r: 34, label: "the turtle's flipper" },
      { x: 428, y: 172, r: 34, label: "the small fish" },
      { x: 486, y: 206, r: 32, label: "the fifth fish" },
      { x: 450, y: 352, r: 36, label: "the diver's lantern" },
    ],
  },
];
