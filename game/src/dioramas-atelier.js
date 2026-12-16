// dioramas-atelier.js — the atelier's touring plates: twenty-four more
// paper dioramas re-dressed from six stage sets (lighthouse, windmill,
// clocktower, pagoda, chapel, keep), each in four lights. Every plate is
// painted by the same parametric stage painter from its theme table entry —
// palette, landmark, seed — and hides sixteen registered lies: celestial
// phase, bird count, a stray balloon, a comet or kite, flag and window
// colours, plaque number, door wreath, chimney smoke, roof cat, tree fruit,
// lamp, crate, gear and the foreground cat. Variant 1 flips exactly those
// sixteen and nothing else, so the twin is honest by construction.

import * as B from "./brushes.js";

const W = 604, H = 500;
const pick = (v, a, b) => (v ? b : a);

// Sixteen lie anchors, shared by every plate and spread so no two rings
// can overlap: sky row, landmark column, houses, foreground props.
const LIES = [
  { x: 96, y: 84, r: 42, label: "the sky lantern's face" },
  { x: 300, y: 70, r: 34, label: "the third bird" },
  { x: 492, y: 92, r: 36, label: "the stray balloon" },
  { x: 150, y: 150, r: 34, label: "the comet" },
  { x: 215, y: 138, r: 30, label: "the tower flag" },
  { x: 215, y: 215, r: 34, label: "the round window's glow" },
  { x: 215, y: 392, r: 34, label: "the number on the plaque" },
  { x: 215, y: 438, r: 28, label: "the door wreath" },
  { x: 430, y: 300, r: 36, label: "the chimney smoke" },
  { x: 520, y: 385, r: 30, label: "the lit window" },
  { x: 525, y: 318, r: 30, label: "the roof cat" },
  { x: 78, y: 360, r: 36, label: "the fruit in the tree" },
  { x: 330, y: 414, r: 30, label: "the street lamp" },
  { x: 120, y: 478, r: 32, label: "the painted crate" },
  { x: 455, y: 470, r: 36, label: "the brass gear" },
  { x: 560, y: 482, r: 30, label: "the foreground cat" },
];

// Colour pairs the lies flip between, rotated per plate so no two touring
// scenes lie in quite the same colours.
const PAIRS = [
  ["#d64533", "#1f7a72"], ["#e9a13b", "#5b3a6e"], ["#1f7a72", "#d64533"],
  ["#5b3a6e", "#e9a13b"], ["#b5542f", "#2e7d5b"], ["#e4572e", "#33506b"],
];

// name, sub, landmark, night?, sky[3], hill, ground, wall, roof, accent
const THEMES = [
  ["Gullrock Light", "lighthouse · gulls · tide crates", "lighthouse", 1, ["#101736", "#27335e", "#7a4a5e"], "#2c3a6e", "#1c2748", "#efe0c3", "#d64533", "#e9a13b"],
  ["Harbor of Bells", "lighthouse · dusk water · bells", "lighthouse", 0, ["#f2a65a", "#f6c177", "#f9e2b8"], "#7d9c5a", "#5d7d43", "#f6ead2", "#1f7a72", "#d64533"],
  ["Saltmarsh Beacon", "lighthouse · dawn mist · reeds", "lighthouse", 0, ["#8fc3dd", "#cfe6ef", "#f2e3c8"], "#6d8cae", "#4a6b57", "#efe0c3", "#33506b", "#e4572e"],
  ["The Widow's Lantern", "lighthouse · storm teal · wreck wood", "lighthouse", 1, ["#0d2b33", "#175263", "#3d7a72"], "#14424f", "#0d2b33", "#dfe6da", "#8e2f26", "#ffd98a"],
  ["Mill on the Fenn", "windmill · flat water · herons", "windmill", 0, ["#a8d3e6", "#d9ecf2", "#f6ead2"], "#8fae6b", "#5d7d43", "#efe0c3", "#8a5a33", "#d64533"],
  ["The Harvest Wheel", "windmill · gold fields · crows", "windmill", 0, ["#f6c177", "#f9e2b8", "#f2a65a"], "#c99a4a", "#a87b33", "#f6ead2", "#b5542f", "#1f7a72"],
  ["The Night Miller", "windmill · moon flour · owls", "windmill", 1, ["#141c3d", "#2c3a6e", "#6e4a72"], "#27335e", "#1c2748", "#d8cdb4", "#4a2233", "#ffd98a"],
  ["Tulip Mill", "windmill · spring rows · kites", "windmill", 0, ["#bfe3f0", "#e8f4f8", "#fdeef2"], "#7dbb7d", "#4a7d4f", "#ffffff", "#d64533", "#e9a13b"],
  ["The Market Clock", "clocktower · stalls · pigeons", "clocktower", 0, ["#9fd0e8", "#d9ecf2", "#f6ead2"], "#7d9cbd", "#5d7d6b", "#e8d9b8", "#8e2f26", "#1f7a72"],
  ["Midnight Post", "clocktower · last train · letters", "clocktower", 1, ["#101736", "#27335e", "#5b3a6e"], "#2c3a6e", "#1c2748", "#cbbfa8", "#33302c", "#ffd98a"],
  ["Bellfounders' Tower", "clocktower · bronze · evening", "clocktower", 0, ["#e88ca0", "#f6c177", "#f9e2b8"], "#8a6b8e", "#5d4a6b", "#e8d9b8", "#5b3a6e", "#e9a13b"],
  ["Railway Time", "clocktower · grey dawn · steam", "clocktower", 0, ["#b8c4cc", "#dde6ea", "#f2e3c8"], "#6d8cae", "#4a5d6b", "#d8cdb4", "#33506b", "#d64533"],
  ["Crane Pagoda", "pagoda · dawn cranes · pine", "pagoda", 0, ["#f6c9d4", "#fdeef2", "#f9e2b8"], "#7dbb9e", "#4a7d63", "#f6ead2", "#8e2f26", "#1f7a72"],
  ["Lantern Pagoda", "pagoda · festival night · sparks", "pagoda", 1, ["#1a1433", "#3d2a5e", "#8e2f26"], "#2c2150", "#1c1838", "#e8d9b8", "#d64533", "#ffd98a"],
  ["Bamboo Court", "pagoda · green noon · dragonflies", "pagoda", 0, ["#a8e0c8", "#e0f4e8", "#f6ead2"], "#5da87d", "#35704f", "#f6ead2", "#2e5d4b", "#e4572e"],
  ["Snow Pagoda", "pagoda · first snow · still pond", "pagoda", 0, ["#cfe0ee", "#eef4f8", "#ffffff"], "#9db8cc", "#e8eef4", "#ffffff", "#33506b", "#d64533"],
  ["Chapel of Tides", "chapel · salt wind · gulls", "chapel", 0, ["#8fc3dd", "#cfe6ef", "#f2e3c8"], "#6d9c8e", "#4a7d63", "#ffffff", "#33506b", "#e9a13b"],
  ["The Hill Chapel", "chapel · dusk bells · sheep path", "chapel", 0, ["#e88ca0", "#f6c177", "#f9e2b8"], "#7d9c5a", "#55703d", "#f6ead2", "#8a5a33", "#d64533"],
  ["Chapel of Bees", "chapel · noon honey · lavender", "chapel", 0, ["#a8d3e6", "#f9e2b8", "#f6ead2"], "#a8b86b", "#7d8f43", "#fff8e6", "#b5542f", "#e9a13b"],
  ["Winter Chapel", "chapel · blue snow · candlelight", "chapel", 1, ["#1c2a4d", "#33507d", "#6d8cae"], "#4a6b8e", "#dfe9f2", "#eef2f6", "#1b2340", "#ffd98a"],
  ["Keep of the Ford", "castle keep · river mist · banners", "keep", 0, ["#b8d8e8", "#e0eef4", "#f2e3c8"], "#6d8cae", "#4a6b57", "#cbbfa8", "#5d4a38", "#d64533"],
  ["Raven Keep", "castle keep · rookery · cold moon", "keep", 1, ["#101736", "#27335e", "#4a3a5e"], "#2c3a6e", "#1c2748", "#9a8d78", "#1b2340", "#e4572e"],
  ["The Summer Keep", "castle keep · hay meadow · swallows", "keep", 0, ["#9fd8f0", "#e8f6fa", "#f9e2b8"], "#8fbf6b", "#5d8f43", "#e8d9b8", "#b5542f", "#1f7a72"],
  ["Keep of Embers", "castle keep · forge glow · ash", "keep", 1, ["#2b1430", "#5e2a3d", "#8e2f26"], "#3d2138", "#241428", "#b8a48c", "#33302c", "#e9a13b"],
];

// The landmark column: every kind stands on the same footprint (base
// y=452, flag at 138, round window at 215, plaque at 392, door at 438)
// so the sixteen anchors hold whichever set is dressed.
function landmark(g, kind, v, t, pair) {
  const [, , , , , , , wall, roof, accent] = t;
  const cx = 215;
  if (kind === "lighthouse") {
    for (let i = 0; i < 5; i++) { // striped tapered shaft
      const y0 = 452 - i * 52, w0 = 118 - i * 11, w1 = 118 - (i + 1) * 11;
      g.fillStyle = i % 2 ? roof : wall;
      g.beginPath();
      g.moveTo(cx - w0 / 2, y0); g.lineTo(cx + w0 / 2, y0);
      g.lineTo(cx + w1 / 2, y0 - 52); g.lineTo(cx - w1 / 2, y0 - 52);
      g.closePath(); g.fill();
    }
    g.fillStyle = "#1b2340"; g.fillRect(cx - 34, 168, 68, 10); // gallery
    g.fillStyle = pick(v, "#ffd98a", "#7fd4c9"); // lamp room (lie 6 rides here)
    g.fillRect(cx - 20, 182, 40, 40);
    g.strokeStyle = "#1b2340"; g.lineWidth = 3.4; g.strokeRect(cx - 20, 182, 40, 40);
    g.fillStyle = roof;
    g.beginPath(); g.moveTo(cx - 30, 182); g.lineTo(cx, 148); g.lineTo(cx + 30, 182); g.closePath(); g.fill();
  } else if (kind === "windmill") {
    g.fillStyle = wall;
    g.beginPath();
    g.moveTo(cx - 62, 452); g.lineTo(cx + 62, 452); g.lineTo(cx + 34, 196); g.lineTo(cx - 34, 196);
    g.closePath(); g.fill();
    g.fillStyle = roof;
    g.beginPath(); g.moveTo(cx - 42, 200); g.lineTo(cx, 150); g.lineTo(cx + 42, 200); g.closePath(); g.fill();
    g.save(); g.translate(cx, 215); g.rotate(0.42); // sails around the hub
    for (let i = 0; i < 4; i++) {
      g.rotate(Math.PI / 2);
      g.fillStyle = "#f6ead2";
      g.beginPath();
      g.moveTo(6, -8); g.lineTo(96, -20); g.lineTo(96, 10); g.lineTo(6, 8);
      g.closePath(); g.fill();
      g.strokeStyle = "rgba(27,35,64,0.6)"; g.lineWidth = 2.4; g.stroke();
    }
    g.restore();
    g.fillStyle = pick(v, accent, pair[1]);
    g.beginPath(); g.arc(cx, 215, 15, 0, 7); g.fill();
    g.strokeStyle = "#1b2340"; g.lineWidth = 3.4;
    g.beginPath(); g.arc(cx, 215, 15, 0, 7); g.stroke();
  } else if (kind === "clocktower") {
    g.fillStyle = wall; g.fillRect(cx - 48, 196, 96, 256);
    g.fillStyle = "rgba(27,35,64,0.18)"; g.fillRect(cx - 48, 196, 16, 256);
    g.fillStyle = roof;
    g.beginPath(); g.moveTo(cx - 58, 200); g.lineTo(cx, 118); g.lineTo(cx + 58, 200); g.closePath(); g.fill();
    g.fillStyle = "#f6ead2"; // clock face; the hands are lie 6
    g.beginPath(); g.arc(cx, 215, 30, 0, 7); g.fill();
    g.strokeStyle = "#1b2340"; g.lineWidth = 4;
    g.beginPath(); g.arc(cx, 215, 30, 0, 7); g.stroke();
    g.lineWidth = 3.6; g.lineCap = "round";
    const hourA = pick(v, -2.2, -0.55);
    g.beginPath(); g.moveTo(cx, 215);
    g.lineTo(cx + Math.cos(hourA) * 17, 215 + Math.sin(hourA) * 17); g.stroke();
    g.beginPath(); g.moveTo(cx, 215); g.lineTo(cx, 193); g.stroke();
    B.windowGrid(g, cx - 26, 272, 2, 2, 30, 40, 17);
  } else if (kind === "pagoda") {
    g.fillStyle = wall; g.fillRect(cx - 44, 300, 88, 152);
    g.fillStyle = wall; g.fillRect(cx - 36, 222, 72, 62);
    g.fillStyle = wall; g.fillRect(cx - 27, 162, 54, 46);
    for (const [wdt, y] of [[150, 306], [122, 228], [96, 168]]) { // swept roofs
      g.fillStyle = roof;
      g.beginPath();
      g.moveTo(cx - wdt / 2, y);
      g.quadraticCurveTo(cx, y - 34, cx + wdt / 2, y);
      g.quadraticCurveTo(cx, y - 12, cx - wdt / 2, y);
      g.closePath(); g.fill();
    }
    g.fillStyle = pick(v, "#ffd98a", "#7fd4c9"); // round window, middle tier
    g.beginPath(); g.arc(cx, 215, 16, 0, 7); g.fill();
    g.strokeStyle = "#1b2340"; g.lineWidth = 3.4;
    g.beginPath(); g.arc(cx, 215, 16, 0, 7); g.stroke();
    g.beginPath(); g.moveTo(cx - 16, 215); g.lineTo(cx + 16, 215); g.stroke();
  } else if (kind === "chapel") {
    g.fillStyle = wall; g.fillRect(cx - 74, 318, 148, 134); // nave
    g.fillStyle = roof;
    g.beginPath(); g.moveTo(cx - 84, 322); g.lineTo(cx, 252); g.lineTo(cx + 84, 322); g.closePath(); g.fill();
    g.fillStyle = wall; g.fillRect(cx - 26, 196, 52, 140); // tower
    g.fillStyle = roof;
    g.beginPath(); g.moveTo(cx - 34, 200); g.lineTo(cx, 112); g.lineTo(cx + 34, 200); g.closePath(); g.fill();
    g.fillStyle = pick(v, "#ffd98a", "#e4572e"); // rose window
    g.beginPath(); g.arc(cx, 215, 17, 0, 7); g.fill();
    g.strokeStyle = "#1b2340"; g.lineWidth = 3.4;
    g.beginPath(); g.arc(cx, 215, 17, 0, 7); g.stroke();
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI;
      g.beginPath();
      g.moveTo(cx - Math.cos(a) * 17, 215 - Math.sin(a) * 17);
      g.lineTo(cx + Math.cos(a) * 17, 215 + Math.sin(a) * 17);
      g.stroke();
    }
    for (const dx of [-52, 52]) { // arched nave windows
      g.fillStyle = "#ffd98a";
      g.beginPath();
      g.moveTo(cx + dx - 10, 430); g.lineTo(cx + dx - 10, 372);
      g.quadraticCurveTo(cx + dx, 354, cx + dx + 10, 372); g.lineTo(cx + dx + 10, 430);
      g.closePath(); g.fill();
    }
  } else { // keep
    g.fillStyle = wall; g.fillRect(cx - 62, 208, 124, 244);
    g.fillStyle = "rgba(27,35,64,0.16)";
    for (let y = 240; y < 450; y += 30) g.fillRect(cx - 62, y, 124, 3);
    for (let i = 0; i < 5; i++) g.fillRect(cx - 62 + i * 27, 182, 17, 28); // battlements
    g.fillStyle = wall; g.fillRect(cx - 62, 204, 124, 10);
    g.fillStyle = pick(v, "#ffd98a", "#7fd4c9"); // round window
    g.beginPath(); g.arc(cx, 215, 16, 0, 7); g.fill();
    g.strokeStyle = "#1b2340"; g.lineWidth = 3.4;
    g.beginPath(); g.arc(cx, 215, 16, 0, 7); g.stroke();
    g.fillStyle = accent; // hanging banner
    g.beginPath();
    g.moveTo(cx - 15, 258); g.lineTo(cx + 15, 258); g.lineTo(cx + 15, 330);
    g.lineTo(cx, 316); g.lineTo(cx - 15, 330);
    g.closePath(); g.fill();
    g.fillStyle = "#f6ead2";
    g.beginPath(); g.arc(cx, 288, 8, 0, 7); g.fill();
  }
  // shared furniture: flag, plaque, door, wreath
  B.flag(g, cx, 152, 1.05, pick(v, pair[0], pair[1]));
  g.fillStyle = "#efe0c3"; g.fillRect(cx - 34, 380, 68, 24);
  g.strokeStyle = "#3a2a20"; g.lineWidth = 2.6; g.strokeRect(cx - 34, 380, 68, 24);
  g.fillStyle = "#3a2a20";
  g.beginPath();
  g.moveTo(cx - 17, 452); g.lineTo(cx - 17, 420);
  g.quadraticCurveTo(cx, 404, cx + 17, 420); g.lineTo(cx + 17, 452);
  g.closePath(); g.fill();
  if (!v) { // door wreath
    g.strokeStyle = "#2e7d5b"; g.lineWidth = 6;
    g.beginPath(); g.arc(cx, 438, 11, 0, 7); g.stroke();
    g.fillStyle = "#d64533";
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      g.beginPath(); g.arc(cx + Math.cos(a) * 11, 438 + Math.sin(a) * 11, 2.6, 0, 7); g.fill();
    }
  }
}

function paintPlate(t, seed, plaqueNo) {
  return (g, v) => {
    const [, , kind, night, skyCols, hill, ground, wall, roof, accent] = t;
    const pair = PAIRS[seed % PAIRS.length];
    const pair2 = PAIRS[(seed + 2) % PAIRS.length];
    B.sky(g, W, H, skyCols[0], skyCols[1], skyCols[2]);
    if (night) B.stars(g, W, 280, seed * 7 + 3, 110);
    else {
      B.cloud(g, 330, 120, 0.85, "rgba(255,255,255,0.85)");
      B.cloud(g, 120, 210, 0.7, "rgba(255,255,255,0.7)");
    }
    // lie 1: moon phase at night, sun face by day
    if (night) B.moon(g, 96, 84, 34, "#f2d492", v ? skyCols[0] : 0);
    else {
      g.fillStyle = "#f2c14e";
      g.beginPath(); g.arc(96, 84, 32, 0, 7); g.fill();
      if (!v) {
        g.fillStyle = "#7a4a16";
        g.beginPath(); g.arc(85, 78, 3.4, 0, 7); g.arc(107, 78, 3.4, 0, 7); g.fill();
        g.strokeStyle = "#7a4a16"; g.lineWidth = 3; g.lineCap = "round";
        g.beginPath(); g.arc(96, 88, 12, 0.25, Math.PI - 0.25); g.stroke();
      }
    }
    // lie 2: the third bird
    const birdCol = night ? "#0f1530" : "#33506b";
    B.bird(g, 282, 62, 0.95, birdCol); B.bird(g, 322, 82, 0.8, birdCol);
    if (!v) B.bird(g, 300, 44, 0.7, birdCol);
    // lie 3: the stray balloon
    if (!v) B.balloon(g, 492, 92, 0.72, pair[0], "#f6ead2");
    B.balloon(g, 560, 150, 0.45, accent, "#f6ead2");
    // lie 4: comet at night, kite by day
    if (!v) {
      if (night) {
        g.strokeStyle = "rgba(246,234,210,0.85)"; g.lineWidth = 3; g.lineCap = "round";
        g.beginPath(); g.moveTo(128, 132); g.lineTo(196, 168); g.stroke();
        g.fillStyle = "#fff3d6";
        g.beginPath(); g.arc(122, 129, 6, 0, 7); g.fill();
      } else {
        g.fillStyle = pair[1];
        g.beginPath();
        g.moveTo(150, 118); g.lineTo(172, 150); g.lineTo(150, 186); g.lineTo(128, 150);
        g.closePath(); g.fill();
        g.strokeStyle = "rgba(27,35,64,0.65)"; g.lineWidth = 1.8;
        g.beginPath(); g.moveTo(150, 186);
        g.quadraticCurveTo(132, 222, 148, 252); g.stroke();
      }
    }
    // hills and ground
    B.tornLayer(g, [[0, 336], [150, 300], [330, 330], [604, 306]], H, hill, seed * 3 + 1);
    B.tornLayer(g, [[0, 428], [220, 406], [604, 424]], H, ground, seed * 3 + 2);
    // houses right, with chimney (lie 9 smoke), roof cat (lie 11),
    // and one window whose glow flips (lie 10)
    B.house(g, 372, 452, 104, 96, wall, roof, seed * 5 + 4);
    B.house(g, 486, 452, 96, 82, wall, roof, seed * 5 + 9);
    g.fillStyle = "#6b4a33"; g.fillRect(420, 318, 18, 34);
    if (!v) {
      g.fillStyle = night ? "rgba(240,238,230,0.9)" : "rgba(255,255,255,0.95)";
      for (const [x, y, r] of [[430, 306, 11], [444, 288, 15], [464, 270, 19]]) {
        g.beginPath(); g.arc(x, y, r, 0, 7); g.fill();
      }
    }
    g.fillStyle = pick(v, "#ffd98a", "#7fd4c9");
    g.fillRect(510, 372, 20, 26);
    g.strokeStyle = "rgba(27,35,64,0.7)"; g.lineWidth = 2.6; g.strokeRect(510, 372, 20, 26);
    if (!v) B.cat(g, 525, 332, 0.95, "#1b2340");
    // landmark, tree with fruit (lie 12), lamp (lie 13)
    landmark(g, kind, v, t, pair);
    B.text(g, `No. ${pick(v, plaqueNo, plaqueNo + 2)}`, 215, 393, 15, "#3a2a20");
    B.roundTree(g, 78, 452, 1.05, night ? "#1d3a2e" : "#2e7d5b", v ? null : "#d64533");
    B.lampPost(g, 330, 486, 1.0, v ? null : "#ffd98a");
    // foreground: crate (lie 14), gear (lie 15), cat (lie 16), plant pots
    g.fillStyle = pick(v, pair2[0], pair2[1]); g.fillRect(92, 458, 56, 40);
    g.strokeStyle = "rgba(27,35,64,0.55)"; g.lineWidth = 3;
    g.strokeRect(92, 458, 56, 40);
    g.beginPath(); g.moveTo(92, 458); g.lineTo(148, 498); g.moveTo(148, 458); g.lineTo(92, 498); g.stroke();
    B.gear(g, 455, 470, 30, 9, pick(v, "#e9a13b", "#1f7a72"), ground, 0.4);
    B.plantPot(g, 262, 496, 0.9, "#2e7d5b", "#b5542f", accent);
    B.plantPot(g, 392, 498, 0.8, "#2e7d5b", "#8a5a33", null);
    if (!v) B.cat(g, 560, 496, 1.05, "#1b2340");
    // fence along the left edge
    g.strokeStyle = night ? "#0f1530" : "#5d4a38"; g.lineWidth = 3;
    for (let x = 8; x < 64; x += 16) { g.beginPath(); g.moveTo(x, 496); g.lineTo(x, 468); g.stroke(); }
    g.beginPath(); g.moveTo(4, 480); g.lineTo(66, 480); g.stroke();
    B.grain(g, W, H, seed * 11 + 5, 650, 0.04);
  };
}

// Labels name the lie the way the found-message reads it; the clocktower's
// sixth lie is its hands, the lighthouse's its lamp.
function labelsFor(kind, night) {
  const base = LIES.map((d) => d.label);
  base[0] = night ? "the moon's phase" : "the sun's face";
  base[3] = night ? "the comet" : "the kite";
  if (kind === "clocktower") base[5] = "the clock hands";
  if (kind === "lighthouse") base[5] = "the lamp room's glow";
  if (kind === "windmill") base[5] = "the mill hub";
  if (kind === "chapel") base[5] = "the rose window";
  return base;
}

export const atelierScenes = THEMES.map((t, i) => {
  const [name, sub, kind, night] = t;
  const labels = labelsFor(kind, night);
  return {
    id: `atelier-${i + 1}`,
    name,
    sub,
    short: name.replace(/^The /, "").split(" ")[0],
    time: 175 - (i % 6) * 9,
    paint: paintPlate(t, i + 1, 3 + (i % 7)),
    diffs: LIES.map((d, j) => ({ ...d, label: labels[j] })),
  };
});
