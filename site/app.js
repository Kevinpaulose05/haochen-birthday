/* ============================================================
   Haochen's birthday — scene engine & puzzles
   ============================================================ */

const PORTFOLIO_URL = "https://kevinpaulose05.github.io/haochen-personal-website/";

document.getElementById("portfolio-link").href = PORTFOLIO_URL;

/* ---------- scene engine ---------- */

const SCENES = [
  "scene-sheryl",
  "scene-name",
  "scene-gate",
  "scene-met",
  "scene-biriyani",
  "scene-adventures",
  "scene-paintings",
  "scene-artist",
  "scene-gem",
  "scene-promotion",
  "scene-fishing",
  "scene-poker",
  "scene-parents",
  "scene-valentine",
  "scene-family",
  "scene-finale",
];

let current = 0;
let maxVisited = 0;

const progressEl = document.getElementById("progress");
SCENES.forEach((_, idx) => {
  const f = document.createElement("div");
  f.className = "frame";
  f.addEventListener("click", () => {
    if (idx <= maxVisited && idx !== current) showScene(idx);
  });
  progressEl.appendChild(f);
});

function showScene(i) {
  current = i;
  maxVisited = Math.max(maxVisited, i);
  document.getElementById("back-btn").classList.toggle("hidden", i === 0);
  document.querySelectorAll(".scene").forEach((s) => s.classList.remove("active"));
  const scene = document.getElementById(SCENES[i]);
  scene.classList.add("active");
  window.scrollTo({ top: 0, behavior: "instant" });
  scene.querySelectorAll(".rise").forEach((el) => {
    el.style.animation = "none";
    void el.offsetWidth;
    el.style.animation = "";
  });
  [...progressEl.children].forEach((f, idx) => {
    f.classList.toggle("done", idx < i);
    f.classList.toggle("current", idx === i);
    f.classList.toggle("visitable", idx <= maxVisited && idx !== i);
  });
  if (SCENES[i] === "scene-paintings") initPaintings();
  if (SCENES[i] === "scene-gem") initGem();
  if (SCENES[i] === "scene-fishing") initFishing();
  if (SCENES[i] === "scene-poker") initPoker();
}

function nextScene() {
  if (current < SCENES.length - 1) showScene(current + 1);
}

document.querySelectorAll("[data-next]").forEach((btn) =>
  btn.addEventListener("click", nextScene)
);

document.getElementById("back-btn").addEventListener("click", () => {
  if (current > 0) showScene(current - 1);
});

/* ---------- 3. the morning-ritual gate ---------- */

const gateInput = document.getElementById("gate-answer");
const gateBtn = document.getElementById("gate-btn");
const gateHint = document.getElementById("gate-hint");
let gateTries = 0;

const GATE_HINTS = [
  "hint: it starts with 🐒",
  "hint: …and it ends with 🎒",
  "hint: monkey ________ (you know this.)",
];

function tryGate() {
  const v = gateInput.value.trim().toLowerCase();
  const ok =
    (v.includes("monkey") || v.includes("monke") || v.includes("猴")) &&
    (v.includes("backpack") || v.includes("back pack") || v.includes("🎒"));
  if (ok) {
    gateHint.textContent = "correct. every single morning. 🐒🎒";
    gateHint.classList.add("show");
    setTimeout(nextScene, 900);
  } else {
    gateInput.classList.remove("shake");
    void gateInput.offsetWidth;
    gateInput.classList.add("shake");
    gateHint.textContent = GATE_HINTS[Math.min(gateTries, GATE_HINTS.length - 1)];
    gateHint.classList.add("show");
    gateTries++;
  }
}
gateBtn.addEventListener("click", tryGate);
gateInput.addEventListener("keydown", (e) => e.key === "Enter" && tryGate());

/* ---------- 7. the restoration room ---------- */
/* Famous paintings as minimalist posters, scrambled into 3x3 tiles.
   Tap two tiles to swap. Restore all four to move on. */

const PAINTINGS = [
  {
    title: "The Starry Night — van Gogh",
    label: "Oil on canvas · 1889",
    quip: "he painted this from an asylum window. you restored it at a birthday party. art finds a way.",
    svg: `<svg viewBox="0 0 380 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="minimalist starry night">
      <rect width="380" height="300" fill="#1b2a5e"/>
      <g stroke="#e8c33f" stroke-width="5" fill="none" stroke-linecap="round">
        <path d="M110 90 q30 -34 62 -12 q28 20 4 42 q-20 18 -38 2 q-14 -13 2 -26 q10 -8 20 0"/>
        <path d="M225 130 q40 -20 78 -2"/>
        <path d="M40 150 q50 -26 100 -6 q60 24 120 0 q40 -16 80 4" stroke-opacity="0.7"/>
      </g>
      <circle cx="322" cy="52" r="26" fill="#f5e17a"/>
      <circle cx="312" cy="46" r="20" fill="#1b2a5e"/>
      <g fill="#f5e17a">
        <circle cx="60" cy="52" r="7"/><circle cx="180" cy="40" r="5"/>
        <circle cx="250" cy="80" r="6"/><circle cx="140" cy="150" r="4"/>
      </g>
      <path d="M52 300 C40 210 70 170 62 120 C58 96 44 92 38 120 C30 170 60 210 40 300 Z" fill="#0c1220"/>
      <g fill="#0c1220">
        <rect x="120" y="240" width="200" height="60"/>
        <polygon points="150,240 170,214 190,240"/>
        <polygon points="230,240 252,206 274,240"/>
      </g>
      <g fill="#f5e17a"><rect x="158" y="252" width="8" height="10"/><rect x="242" y="250" width="8" height="10"/><rect x="292" y="256" width="8" height="10"/></g>
    </svg>`,
  },
  {
    title: "The Great Wave off Kanagawa — Hokusai",
    label: "Woodblock print · c. 1831",
    quip: "thirty-six views of mount fuji, and the wave still steals the show. relatable energy, honestly.",
    svg: `<svg viewBox="0 0 380 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="minimalist great wave">
      <rect width="380" height="300" fill="#efe6cf"/>
      <polygon points="235,208 275,148 315,208" fill="#5a6f8f"/>
      <polygon points="252,183 275,148 298,183" fill="#efe6cf"/>
      <path d="M-10 300 L-10 210 C60 150 90 90 70 60 C120 40 170 70 185 110 C200 80 250 90 260 120 C300 130 330 170 320 210 C360 230 380 260 380 300 Z" fill="#274b7a"/>
      <path d="M70 60 C90 46 116 48 128 62 C120 40 90 38 70 60 Z" fill="#efe6cf"/>
      <g fill="#efe6cf">
        <circle cx="96" cy="70" r="7"/><circle cx="120" cy="58" r="6"/><circle cx="146" cy="72" r="7"/>
        <circle cx="170" cy="92" r="6"/><circle cx="196" cy="104" r="7"/><circle cx="224" cy="112" r="6"/>
      </g>
      <path d="M0 244 C60 224 120 244 180 232 C240 220 300 240 380 226 L380 300 L0 300 Z" fill="#3a5c8c"/>
      <path d="M40 258 q60 -14 120 0 q60 14 120 0" stroke="#efe6cf" stroke-width="4" fill="none"/>
    </svg>`,
  },
  {
    title: "Girl with a Pearl Earring — Vermeer",
    label: "Oil on canvas · c. 1665",
    quip: "the mona lisa of the north. she'd trade the pearl for your jade bangle in a heartbeat.",
    svg: `<svg viewBox="0 0 380 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="minimalist girl with a pearl earring">
      <rect width="380" height="300" fill="#0d0d0f"/>
      <ellipse cx="190" cy="185" rx="72" ry="88" fill="#d9a878"/>
      <path d="M118 180 C110 120 140 62 200 66 C240 70 258 100 254 128 C220 110 160 116 140 160 C130 180 126 200 128 220 Z" fill="#2e6fae"/>
      <path d="M196 64 C230 58 258 74 256 100 C250 84 228 72 200 74 Z" fill="#e8c33f"/>
      <path d="M236 210 C258 196 268 170 262 148 L282 158 C286 186 268 210 244 220 Z" fill="#e8c33f"/>
      <ellipse cx="190" cy="196" rx="10" ry="7" fill="#8a5a3a"/>
      <path d="M162 250 q28 16 56 0 l8 50 l-72 0 Z" fill="#caa27a"/>
      <circle cx="243" cy="238" r="11" fill="#f4f0e6"/>
      <circle cx="240" cy="234" r="4" fill="#ffffff"/>
    </svg>`,
  },
  {
    title: "The Son of Man — Magritte",
    label: "Oil on canvas · 1964",
    quip: "'everything we see hides another thing.' except you. you're exactly as great as advertised.",
    svg: `<svg viewBox="0 0 380 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="minimalist son of man">
      <rect width="380" height="300" fill="#8fb4c9"/>
      <rect y="210" width="380" height="90" fill="#5a7d92"/>
      <rect x="0" y="196" width="380" height="16" fill="#6d8fa3"/>
      <g fill="#1a1a1e">
        <rect x="126" y="150" width="128" height="150" rx="10"/>
        <path d="M150 160 L190 210 L230 160 Z" fill="#f3ead9"/>
        <path d="M182 160 L190 210 L198 160 Z" fill="#8a2430"/>
        <circle cx="190" cy="120" r="46" fill="#e8c9a8"/>
        <path d="M136 108 C136 76 244 76 244 108 L248 96 C248 62 132 62 132 96 Z"/>
        <rect x="128" y="96" width="124" height="14" rx="7"/>
      </g>
      <circle cx="190" cy="128" r="30" fill="#4e8c3a"/>
      <path d="M190 100 q4 -12 14 -14" stroke="#2f5c22" stroke-width="5" fill="none"/>
      <path d="M182 106 q10 -8 18 -2 q-2 10 -14 10 Z" fill="#2f5c22"/>
    </svg>`,
  },
];

const GRID = 3;
const PW = 380, PH = 300;
let paintingIdx = 0;
let paintingsInit = false;
let perm = [];       // perm[position] = which piece sits there
let selTile = -1;
let solvedLock = false;

function svgInner(svg) {
  return svg.replace(/^[\s\S]*?<svg[^>]*>/, "").replace(/<\/svg>\s*$/, "");
}

function pieceSvg(painting, piece) {
  const col = piece % GRID, row = Math.floor(piece / GRID);
  const w = PW / GRID, h = PH / GRID;
  return `<svg viewBox="${col * w} ${row * h} ${w} ${h}" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">${svgInner(painting.svg)}</svg>`;
}

function shuffledPerm(n) {
  const p = [...Array(n).keys()];
  do {
    for (let i = n - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [p[i], p[j]] = [p[j], p[i]];
    }
  } while (p.every((v, i) => v === i));
  return p;
}

function initPaintings() {
  if (paintingsInit) return;
  paintingsInit = true;
  paintingIdx = 0;
  document.getElementById("painting-solve").addEventListener("click", autoSolvePainting);
  startPainting();
}

let autoSolving = false;

function autoSolvePainting() {
  if (solvedLock || autoSolving) return;
  autoSolving = true;
  selTile = -1;
  const step = () => {
    const pos = perm.findIndex((v, i) => v !== i);
    if (pos === -1 || solvedLock) { autoSolving = false; return; }
    tapTile(pos);           // select the misplaced tile
    tapTile(perm.indexOf(pos)); // swap it home
    setTimeout(step, 260);
  };
  step();
}

function startPainting() {
  perm = shuffledPerm(GRID * GRID);
  selTile = -1;
  solvedLock = false;
  autoSolving = false;
  document.getElementById("painting-solve").style.display = "";
  document.getElementById("painting-label").textContent = "";
  document.getElementById("painting-choices").innerHTML = "";
  document.getElementById("painting-progress").textContent =
    `restoration ${paintingIdx + 1} of ${PAINTINGS.length}`;
  renderTiles();
}

function renderTiles() {
  const stage = document.getElementById("painting-stage");
  const p = PAINTINGS[paintingIdx];
  const grid = document.createElement("div");
  grid.className = "puzzle-grid";
  perm.forEach((piece, pos) => {
    const t = document.createElement("div");
    t.className = "tile" + (pos === selTile ? " sel" : "");
    t.innerHTML = pieceSvg(p, piece);
    t.addEventListener("click", () => tapTile(pos));
    grid.appendChild(t);
  });
  stage.innerHTML = "";
  stage.appendChild(grid);
}

function tapTile(pos) {
  if (solvedLock) return;
  if (selTile === -1) {
    selTile = pos;
  } else if (selTile === pos) {
    selTile = -1;
  } else {
    [perm[selTile], perm[pos]] = [perm[pos], perm[selTile]];
    selTile = -1;
    if (perm.every((v, i) => v === i)) return paintingSolved();
  }
  renderTiles();
}

function paintingSolved() {
  solvedLock = true;
  document.getElementById("painting-solve").style.display = "none";
  renderTiles();
  document.querySelector("#painting-stage .puzzle-grid").classList.add("solved");
  const p = PAINTINGS[paintingIdx];
  document.getElementById("painting-label").textContent = `${p.title} · ${p.label}`;
  document.getElementById("painting-progress").textContent = p.quip;
  const choicesEl = document.getElementById("painting-choices");
  const btn = document.createElement("button");
  btn.className = "btn primary";
  const last = paintingIdx === PAINTINGS.length - 1;
  btn.textContent = last ? "exit through the gift shop →" : "next restoration →";
  btn.addEventListener("click", () => {
    if (last) {
      nextScene();
    } else {
      paintingIdx++;
      startPainting();
    }
  });
  choicesEl.innerHTML = "";
  choicesEl.appendChild(btn);
  burstConfetti(40);
}

/* ---------- 9. the gem gallery ---------- */

const GEMS = [
  { img: "IMG_4026.jpg", word: "capable.", cap: "left the arcade a wealthy woman" },
  { img: "IMG_5251.jpg", word: "badass.", cap: "do not text her 'k'" },
  { img: "IMG_3512.jpg", word: "confident.", cap: "leopard print obeys her" },
  { img: "IMG_4456.jpg", word: "quick-witted.", cap: "deadpan world champion" },
  { img: "DSC00127.jpg", word: "well-spoken.", cap: "could end me in two languages" },
  { img: "IMG_4673.jpg", word: "stylish.", cap: "hallway = runway" },
  { img: "IMG_6541.jpg", word: "always dripped out.", cap: "getting ready is also art" },
  { img: "FullSizeRender.jpg", word: "I said DRIPPED. OUT.", cap: "the elevator agrees" },
  { img: "IMG_3039.jpg", word: "and kind. so kind.", cap: "she writes back, always" },
  { img: "IMG_4370.jpg", word: "in summary: a gem. 💎", cap: "rare. certified." },
];

let gemIdx = 0;
let gemInit = false;

function initGem() {
  if (gemInit) return;
  gemInit = true;
  const stage = document.getElementById("gem-stage");
  GEMS.forEach((g, i) => {
    const d = document.createElement("div");
    d.className = "polaroid";
    d.style.setProperty("--tilt", `${(i % 2 === 0 ? -1 : 1) * (1 + (i % 3))}deg`);
    d.innerHTML = `<img src="assets/${g.img}" alt=""><span class="caption">${g.cap}</span>`;
    stage.appendChild(d);
  });
  renderGem();
  document.getElementById("gem-next").addEventListener("click", () => {
    if (gemIdx < GEMS.length - 1) {
      gemIdx++;
      renderGem();
    }
  });
}

function renderGem() {
  const stage = document.getElementById("gem-stage");
  [...stage.children].forEach((c, i) => c.classList.toggle("show", i === gemIdx));
  document.getElementById("gem-word").textContent = GEMS[gemIdx].word;
  document.getElementById("gem-counter").textContent = `${gemIdx + 1} / ${GEMS.length}`;
  const last = gemIdx === GEMS.length - 1;
  document.getElementById("gem-next").style.display = last ? "none" : "";
  document.getElementById("gem-done").style.display = last ? "" : "none";
}

/* ---------- 10. the potato fishing derby ---------- */

const POND = { W: 380, H: 430, SURFACE: 84 };
const CATCH_GOAL = 5;
let fishingInit = false;

function initFishing() {
  if (fishingInit) return;
  fishingInit = true;

  const canvas = document.getElementById("pond");
  const fctx = canvas.getContext("2d");
  const msg = document.getElementById("fishing-msg");

  const swimmers = [];
  function spawn(kind) {
    const dir = Math.random() < 0.5 ? 1 : -1;
    swimmers.push({
      kind, // "potato" | "fish" | "boot"
      x: dir === 1 ? -30 : POND.W + 30,
      y: POND.SURFACE + 50 + Math.random() * (POND.H - POND.SURFACE - 90),
      vx: dir * (0.5 + Math.random() * 1.1),
      phase: Math.random() * Math.PI * 2,
    });
  }
  for (let i = 0; i < 4; i++) spawn("potato");
  spawn("fish");
  spawn("fish");
  spawn("boot");

  const hook = { state: "idle", x: 0, y: 0, caught: null };
  let score = 0;
  let done = false;
  // debug handle (harmless in production)
  window.__pond = { swimmers, hook, getScore: () => score };

  const POTATO_MSGS = [
    "a potato! nature is healing.",
    "another spud secured. 🥔",
    "the pond fears you.",
    "textbook technique. flawless.",
    "that one has a family. caught anyway.",
  ];

  canvas.addEventListener("pointerdown", (e) => {
    if (hook.state !== "idle" || done) return;
    const rect = canvas.getBoundingClientRect();
    hook.x = (e.clientX - rect.left) * (POND.W / rect.width);
    hook.y = POND.SURFACE - 16;
    hook.state = "dropping";
  });

  function emoji(kind) {
    return kind === "potato" ? "🥔" : kind === "fish" ? "🐟" : "🥾";
  }

  let lastT = 0;
  function tick(t) {
    // delta time in 60fps-frame units, capped so hidden-tab throttling can't teleport things
    const dt = lastT ? Math.min((t - lastT) / 16.67, 4) : 1;
    lastT = t;

    // move swimmers
    swimmers.forEach((s) => {
      s.x += s.vx * dt;
      s.phase += 0.05 * dt;
      s.y += Math.sin(s.phase) * 0.4 * dt;
      if (s.vx > 0 && s.x > POND.W + 40) { s.x = -40; s.y = POND.SURFACE + 50 + Math.random() * (POND.H - POND.SURFACE - 90); }
      if (s.vx < 0 && s.x < -40) { s.x = POND.W + 40; s.y = POND.SURFACE + 50 + Math.random() * (POND.H - POND.SURFACE - 90); }
    });

    // hook motion
    if (hook.state === "dropping") {
      hook.y += 4.5 * dt;
      const hit = swimmers.find((s) => !s.caught && Math.hypot(s.x - hook.x, s.y - hook.y) < 24);
      if (hit) {
        hook.caught = hit;
        hit.caught = true;
        hook.state = "reeling";
      } else if (hook.y > POND.H - 14) {
        hook.state = "reeling";
      }
    } else if (hook.state === "reeling") {
      hook.y -= 6 * dt;
      if (hook.caught) { hook.caught.x = hook.x; hook.caught.y = hook.y + 16; }
      if (hook.y <= POND.SURFACE - 16) {
        if (hook.caught) {
          const k = hook.caught.kind;
          swimmers.splice(swimmers.indexOf(hook.caught), 1);
          if (k === "potato") {
            score++;
            msg.textContent = POTATO_MSGS[(score - 1) % POTATO_MSGS.length] + `  ·  🥔 ${score}/${CATCH_GOAL}`;
            spawn("potato");
            if (score >= CATCH_GOAL) {
              done = true;
              msg.innerHTML = `<span class="big">potato limit reached. 🥔👑</span>the derby is yours, as everything should be.`;
              document.getElementById("fishing-continue").style.display = "";
              burstConfetti(80);
            }
          } else if (k === "fish") {
            msg.textContent = "a fish?? this is a POTATO establishment. thrown back.";
            spawn("fish");
          } else {
            msg.textContent = "a boot. vintage. still not a potato.";
            spawn("boot");
          }
          hook.caught = null;
        }
        hook.state = "idle";
      }
    }

    draw();
    requestAnimationFrame(tick);
  }

  function draw() {
    // sky
    fctx.fillStyle = "#2a201b";
    fctx.fillRect(0, 0, POND.W, POND.SURFACE);
    // water
    const g = fctx.createLinearGradient(0, POND.SURFACE, 0, POND.H);
    g.addColorStop(0, "#274434");
    g.addColorStop(1, "#152a20");
    fctx.fillStyle = g;
    fctx.fillRect(0, POND.SURFACE, POND.W, POND.H - POND.SURFACE);
    // surface ripples
    fctx.strokeStyle = "rgba(243,234,217,0.35)";
    fctx.lineWidth = 2;
    fctx.beginPath();
    for (let x = 0; x < POND.W; x += 24) {
      fctx.moveTo(x + 4, POND.SURFACE);
      fctx.quadraticCurveTo(x + 12, POND.SURFACE - 4, x + 20, POND.SURFACE);
    }
    fctx.stroke();

    fctx.textAlign = "center";
    fctx.textBaseline = "middle";

    // the angler
    fctx.font = "30px serif";
    fctx.fillText("🎣", 34, 40);
    fctx.font = "12px monospace";
    fctx.fillStyle = "#d4a95c";
    fctx.textAlign = "left";
    fctx.fillText(`🥔 ${score}/${CATCH_GOAL}`, 70, 40);
    fctx.textAlign = "center";

    // swimmers
    fctx.font = "26px serif";
    swimmers.forEach((s) => {
      fctx.save();
      if (s.vx > 0 && s.kind !== "boot") {
        fctx.translate(s.x, s.y);
        fctx.scale(-1, 1);
        fctx.fillText(emoji(s.kind), 0, 0);
      } else {
        fctx.fillText(emoji(s.kind), s.x, s.y);
      }
      fctx.restore();
    });

    // hook & line
    if (hook.state !== "idle") {
      fctx.strokeStyle = "rgba(243,234,217,0.6)";
      fctx.lineWidth = 1.5;
      fctx.beginPath();
      fctx.moveTo(hook.x, 0);
      fctx.lineTo(hook.x, hook.y);
      fctx.stroke();
      fctx.font = "20px serif";
      fctx.fillText("🪝", hook.x, hook.y + 8);
    } else if (!done) {
      fctx.font = "11px monospace";
      fctx.fillStyle = "rgba(243,234,217,0.55)";
      fctx.fillText("tap the water to cast", POND.W / 2, POND.SURFACE + 22);
    }
  }

  requestAnimationFrame(tick);
}

/* ---------- 11. poker night (three seats, honest deck) ---------- */

const SUITS = ["♠", "♥", "♦", "♣"];
const RANKS = ["2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K", "A"];
const RANK_VAL = Object.fromEntries(RANKS.map((r, i) => [r, i + 2]));

const HAND_NAMES = [
  "High Card", "Pair", "Two Pair", "Three of a Kind", "Straight",
  "Flush", "Full House", "Four of a Kind", "Straight Flush",
];

let pokerInit = false;
let deck = [];
let hands = [[], [], []]; // 0: kevin, 1: valentine, 2: her
let herWins = 0, rounds = 0;

function freshDeck() {
  const d = [];
  SUITS.forEach((s) => RANKS.forEach((r) => d.push({ rank: r, suit: s })));
  for (let i = d.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [d[i], d[j]] = [d[j], d[i]];
  }
  return d;
}

function evalHand(cards) {
  const vals = cards.map((c) => RANK_VAL[c.rank]).sort((a, b) => b - a);
  const counts = {};
  vals.forEach((v) => (counts[v] = (counts[v] || 0) + 1));
  // sort ranks by count desc, then value desc
  const groups = Object.entries(counts)
    .map(([v, n]) => [Number(v), n])
    .sort((a, b) => b[1] - a[1] || b[0] - a[0]);
  const isFlush = cards.every((c) => c.suit === cards[0].suit);
  const uniq = [...new Set(vals)].sort((a, b) => b - a);
  let straightHigh = 0;
  if (uniq.length === 5) {
    if (uniq[0] - uniq[4] === 4) straightHigh = uniq[0];
    else if (uniq.join() === "14,5,4,3,2") straightHigh = 5; // wheel
  }
  let cat;
  if (straightHigh && isFlush) cat = 8;
  else if (groups[0][1] === 4) cat = 7;
  else if (groups[0][1] === 3 && groups[1][1] === 2) cat = 6;
  else if (isFlush) cat = 5;
  else if (straightHigh) cat = 4;
  else if (groups[0][1] === 3) cat = 3;
  else if (groups[0][1] === 2 && groups[1][1] === 2) cat = 2;
  else if (groups[0][1] === 2) cat = 1;
  else cat = 0;
  const tiebreak = straightHigh && (cat === 4 || cat === 8)
    ? [straightHigh]
    : groups.map((g) => g[0]);
  let name = HAND_NAMES[cat];
  if (cat === 8 && straightHigh === 14) name = "ROYAL FLUSH";
  return { score: [cat, ...tiebreak], name };
}

function cmpScore(a, b) {
  for (let i = 0; i < Math.max(a.length, b.length); i++) {
    const d = (a[i] || 0) - (b[i] || 0);
    if (d) return d;
  }
  return 0;
}

// best 5-card hand out of 7 (hole + board)
function best7(cards) {
  let best = null;
  for (let a = 0; a < 3; a++)
    for (let b = a + 1; b < 4; b++)
      for (let c = b + 1; c < 5; c++)
        for (let d = c + 1; d < 6; d++)
          for (let e = d + 1; e < 7; e++) {
            const ev = evalHand([cards[a], cards[b], cards[c], cards[d], cards[e]]);
            if (!best || cmpScore(ev.score, best.score) > 0) best = ev;
          }
  return best;
}

function cardEl(card, faceUp, mini) {
  const el = document.createElement("div");
  el.className =
    "card" + (card.suit === "♥" || card.suit === "♦" ? " red" : "") + (faceUp ? " flipped" : "");
  el.innerHTML = `
    <div class="back"></div>
    <div class="face"><span class="rank">${card.rank}</span><span class="suit">${card.suit}</span></div>
    <span class="held-tag">HELD</span>`;
  return el;
}

let board = [];
let pot = 30;
let stage = "peek"; // peek | preflop | flop | turn | river | done

const KEVIN_LINES = [
  "kevin calls, pretending he has a plan.",
  "kevin checks and sips his drink like a villain.",
  "kevin squints at the board. checks.",
  "kevin calls without looking. reckless.",
];
const VAL_LINES = [
  "valentine sniffs his cards. calls.",
  "valentine checks. his tail wags — is that a tell?",
  "valentine chews the corner of a chip. checks.",
  "valentine stares into your soul. calls anyway.",
];
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

function setPot(v) {
  pot = v;
  document.getElementById("pot-display").textContent = `pot · ${pot}`;
}

function setMsg(html) {
  document.getElementById("poker-msg").innerHTML = html;
}

function setAction(label, show = true) {
  const b = document.getElementById("poker-action");
  b.textContent = label;
  b.style.display = show ? "" : "none";
}

function initPoker() {
  if (pokerInit) return;
  pokerInit = true;
  document.getElementById("poker-action").addEventListener("click", playStreet);
  document.getElementById("poker-again").addEventListener("click", newRound);
  newRound();
}

function newRound() {
  deck = freshDeck();
  hands = [deck.splice(0, 2), deck.splice(0, 2), deck.splice(0, 2)]; // kevin, valentine, her
  board = deck.splice(0, 5);
  stage = "peek";
  rounds++;
  setPot(30);
  setMsg("blinds posted · tap your cards to peek");
  setAction("", false);
  document.getElementById("poker-again").style.display = "none";
  ["opp-result-0", "opp-result-1", "you-result"].forEach(
    (id) => (document.getElementById(id).textContent = "")
  );

  // opponents' hole cards, face down
  [0, 1].forEach((o) => {
    const wrap = document.getElementById(`opp-cards-${o}`);
    wrap.innerHTML = "";
    hands[o].forEach((c) => wrap.appendChild(cardEl(c, false, true)));
  });

  // community cards, face down
  const bw = document.getElementById("board-cards");
  bw.innerHTML = "";
  board.forEach((c) => bw.appendChild(cardEl(c, false, true)));

  // her hole cards — tap to peek
  const wrap = document.getElementById("poker-cards");
  wrap.innerHTML = "";
  hands[2].forEach((c) => {
    const el = cardEl(c, false);
    el.addEventListener("click", () => {
      if (stage !== "peek") return;
      stage = "preflop";
      [...wrap.children].forEach((x, i) => setTimeout(() => x.classList.add("flipped"), i * 200));
      setTimeout(() => {
        setMsg("your move, birthday girl.");
        setAction("call 20");
      }, 600);
    });
    wrap.appendChild(el);
  });
}

function flipBoard(from, to) {
  const cards = [...document.getElementById("board-cards").children];
  for (let i = from; i < to; i++) {
    setTimeout(() => cards[i].classList.add("flipped"), (i - from) * 260);
  }
}

// one action button per street: she acts, the table reacts, dealer deals
function playStreet() {
  setAction("", false);
  const seq = (lines, after) => {
    setMsg(lines[0]);
    setTimeout(() => setMsg(lines[1]), 950);
    setTimeout(after, 1900);
  };

  if (stage === "preflop") {
    stage = "flop";
    setMsg("you call 20.");
    setTimeout(() => seq([pick(KEVIN_LINES), pick(VAL_LINES)], () => {
      setPot(60);
      setMsg("the dealer burns one… and spreads the flop.");
      flipBoard(0, 3);
      setTimeout(() => setAction("check"), 1100);
    }), 800);
  } else if (stage === "flop") {
    stage = "turn";
    setMsg("you check, unreadable.");
    setTimeout(() => seq([pick(KEVIN_LINES), pick(VAL_LINES)], () => {
      setMsg("the turn.");
      flipBoard(3, 4);
      setTimeout(() => setAction("check"), 700);
    }), 800);
  } else if (stage === "turn") {
    stage = "river";
    setMsg("you check again. ice cold.");
    setTimeout(() => seq([pick(KEVIN_LINES), pick(VAL_LINES)], () => {
      setMsg("…and the river.");
      flipBoard(4, 5);
      setTimeout(() => setAction("showdown ♠"), 700);
    }), 800);
  } else if (stage === "river") {
    stage = "done";
    setMsg("cards on the table. everyone show.");
    // reveal opponents' hole cards
    [0, 1].forEach((o) => {
      [...document.getElementById(`opp-cards-${o}`).children].forEach((c, i) =>
        setTimeout(() => c.classList.add("flipped"), 500 + o * 450 + i * 200)
      );
    });
    setTimeout(showdown, 2000);
  }
}

function showdown() {
  const evals = hands.map((h) => best7([...h, ...board]));
  document.getElementById("opp-result-0").textContent = evals[0].name.toLowerCase();
  document.getElementById("opp-result-1").textContent = evals[1].name.toLowerCase();
  document.getElementById("you-result").textContent = evals[2].name.toLowerCase();

  const best = evals.reduce((b, e) => (cmpScore(e.score, b.score) > 0 ? e : b), evals[0]);
  const winners = evals.map((e) => cmpScore(e.score, best.score) === 0);

  let text;
  if (winners[2] && !winners[0] && !winners[1]) {
    herWins++;
    text = `<span class="big">you win — ${evals[2].name}. ♥</span>${pot} chips slide your way. naturally.`;
    burstConfetti(80);
  } else if (winners[2]) {
    text = `<span class="big">split pot.</span>a chop? on your birthday? the deck will be spoken to.`;
  } else if (winners[1]) {
    text = `<span class="big">valentine wins — ${evals[1].name}. 🐶</span>he can't even shuffle. demand a rematch.`;
  } else {
    text = `<span class="big">kevin wins — ${evals[0].name}.</span>this feels illegal. deal again immediately.`;
  }
  if (evals[2].name === "ROYAL FLUSH") {
    text += `<br>A ROYAL FLUSH?! 1 in 649,740. of course it's you.`;
    burstConfetti(200);
  }
  setMsg(text + `<br><span style="opacity:0.6">score: you ${herWins} · the table ${rounds - herWins}</span>`);

  document.getElementById("poker-again").style.display = "";
  document.getElementById("poker-continue").style.display = "";
}

/* ---------- 15. eggs & finale ---------- */

const eggState = { 1: false, 2: false };
["1", "2"].forEach((n) => {
  const egg = document.getElementById(`egg-${n}`);
  egg.addEventListener("click", () => {
    if (eggState[n]) return;
    eggState[n] = true;
    egg.classList.add("cracked");
    egg.textContent = n === "1" ? "🍳" : "✨";
    if (eggState[1] && eggState[2]) {
      setTimeout(() => {
        document.getElementById("finale-message").style.display = "";
        burstConfetti(220);
      }, 500);
    }
  });
});

document.getElementById("replay").addEventListener("click", () => location.reload());

/* ---------- confetti ---------- */

const canvas = document.getElementById("confetti-canvas");
const ctx = canvas.getContext("2d");
let particles = [];
let confettiRunning = false;

function sizeCanvas() {
  canvas.width = innerWidth;
  canvas.height = innerHeight;
}
sizeCanvas();
addEventListener("resize", sizeCanvas);

const CONFETTI_COLORS = ["#d84f6f", "#d4a95c", "#9caf88", "#f3ead9"];

function burstConfetti(count) {
  for (let i = 0; i < count; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: -20 - Math.random() * canvas.height * 0.3,
      w: 6 + Math.random() * 6,
      h: 8 + Math.random() * 8,
      vy: 1.5 + Math.random() * 2.5,
      vx: -1 + Math.random() * 2,
      rot: Math.random() * Math.PI,
      vr: -0.1 + Math.random() * 0.2,
      color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
    });
  }
  if (!confettiRunning) {
    confettiRunning = true;
    requestAnimationFrame(tickConfetti);
  }
}

function tickConfetti() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach((p) => {
    p.x += p.vx;
    p.y += p.vy;
    p.rot += p.vr;
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.fillStyle = p.color;
    ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
    ctx.restore();
  });
  particles = particles.filter((p) => p.y < canvas.height + 30);
  if (particles.length) {
    requestAnimationFrame(tickConfetti);
  } else {
    confettiRunning = false;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
}

/* ---------- go ---------- */

showScene(0);
