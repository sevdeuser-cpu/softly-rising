// Scenes for 065 "After a Fight: Aries vs Cancer" (2026-12-16). Pillar 1, S11 duel (3 rounds), bold-claim opening.
// Aries = him (left), Cancer = her (right). Rounds: ten minutes later / midnight / next morning; twist: texting first != caring more.
// §4d new places: two facing apartment windows over a narrow street, a gas station at night, a tiled bathroom, a tent at a campsite,
// a walk-in closet floor, a playground seesaw at night, a skatepark at sunrise, a dawn market stall, two cable cars over a valley.
var Y = v => v - LIFT;
var INK = '#24103a';
function wallF(c) { return `<rect x="-60" y="${Y(-200)}" width="1200" height="2600" fill="${c}"/>`; }
function floorF(y, c1, c2) { const id = 'af' + Math.round(y) + c1.slice(1, 4); return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs><rect x="-60" y="${Y(y)}" width="1200" height="1400" fill="url(#${id})"/>`; }
function glowF(x, y, r, c, a = 1) { return `<circle cx="${x}" cy="${Y(y)}" r="${r * 3.2}" fill="${c}" opacity="${.16 * a}" filter="url(#blur20)"/><circle cx="${x}" cy="${Y(y)}" r="${r}" fill="${c}" opacity="${a}"/>`; }
function starsF(t, n, x0, x1, y0, y1, seed = 0) { let s = ''; for (let k = 0; k < n; k++) s += `<circle cx="${x0 + rnd(k + seed) * (x1 - x0)}" cy="${Y(y0 + rnd(k + seed + 300) * (y1 - y0))}" r="${1 + rnd(k + seed + 7) * 2}" fill="#fff" opacity="${.3 + .6 * Math.abs(Math.sin(t * 1.2 + k))}"/>`; return s; }
function topShade() { return `<defs><linearGradient id="tsh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2d1150" stop-opacity=".78"/><stop offset="1" stop-color="#2d1150" stop-opacity="0"/></linearGradient></defs><rect x="-60" y="${Y(-200)}" width="1200" height="780" fill="url(#tsh)"/>`; }
function sym(x, y, g, s = 60, c = C.gold2, op = 1) { return `<text x="${x}" y="${Y(y)}" text-anchor="middle" font-family="DejaVu Sans" font-size="${s}" fill="${c}" opacity="${op}">${g}&#xFE0E;</text>`; }
function bubble(x, y, txt, p, w = 300, col = '#f4ead8', tc = INK) { if (p <= 0) return ''; return `<g opacity="${p}" transform="translate(${x},${Y(y)}) scale(${.85 + .15 * eo(p)})"><rect x="${-w / 2}" y="-38" width="${w}" height="76" rx="30" fill="${col}"/><text y="12" text-anchor="middle" font-family="Jost" font-weight="500" font-size="32" fill="${tc}">${txt}</text></g>`; }
function phone(x, y, on = 1, r = 0) { return `<g transform="translate(${x},${Y(y)}) rotate(${r})"><rect x="-18" y="-32" width="36" height="64" rx="6" fill="#1a0a2e" stroke="#ffd28a" stroke-width="2"/><rect x="-14" y="-26" width="28" height="50" rx="3" fill="#ffd28a" opacity="${.25 + .6 * on}"/></g>`; }
// ---------- places ----------
SETS.windows = function (t) { // a narrow old street at night: two facing buildings, one lit window each, washing line between
  let s = wallF('#1a0a2e') + starsF(t, 30, 300, 780, 120, 600, 3);
  s += `<rect x="-60" y="${Y(300)}" width="420" height="1700" fill="#3b1d55"/><rect x="720" y="${Y(260)}" width="420" height="1740" fill="#2d1450"/>`;
  for (let r = 0; r < 6; r++) for (let c = 0; c < 2; c++) { s += `<rect x="${40 + c * 150}" y="${Y(360 + r * 150)}" width="80" height="100" fill="#24103a"/><rect x="${790 + c * 150}" y="${Y(340 + r * 150)}" width="80" height="100" fill="#24103a"/>`; }
  s += `<rect x="150" y="${Y(780)}" width="200" height="250" fill="#ffd28a" opacity=".9"/><rect x="730" y="${Y(780)}" width="200" height="250" fill="#ffc0a0" opacity=".9"/>`;
  s += `<path d="M360,${Y(700)} Q540,${Y(760)} 720,${Y(700)}" stroke="#8a6aa8" stroke-width="3" fill="none"/>` + [430, 500, 580, 650].map((x, k) => `<rect x="${x}" y="${Y(724 + (k % 2) * 8)}" width="34" height="44" fill="${['#e9786a', '#f6d49a', '#b89ad8', '#f4ead8'][k]}"/>`).join('');
  return s + floorF(1300, '#3a2a5a', '#1a0a2e');
};
SETS.windows2 = SETS.windows; SETS.windows3 = SETS.windows;
SETS.gasstation = function (t) { // an empty gas station at night: canopy lights, one pump, a parked car
  let s = wallF('#1a0a2e') + starsF(t, 30, 0, 1080, 200, 600, 13) + floorF(1000, '#3a3050', '#1a1428');
  s += `<rect x="120" y="${Y(600)}" width="840" height="40" fill="#e9786a"/><rect x="140" y="${Y(640)}" width="800" height="12" fill="#fff0d0" opacity=".9"/><rect x="200" y="${Y(652)}" width="24" height="350" fill="#4a3a5a"/><rect x="860" y="${Y(652)}" width="24" height="350" fill="#4a3a5a"/>`;
  s += `<polygon points="140,${Y(652)} 940,${Y(652)} 1060,${Y(1000)} 20,${Y(1000)}" fill="#fff0d0" opacity=".08"/><rect x="760" y="${Y(820)}" width="70" height="180" rx="8" fill="#5a2a8a"/><rect x="772" y="${Y(840)}" width="46" height="40" fill="#ffd28a" opacity=".6"/>`;
  return s + `<path d="M260,${Y(1000)} v-80 q20,-60 100,-70 h160 q60,10 90,70 h40 v80Z" fill="#6a3a5a"/><circle cx="330" cy="${Y(1000)}" r="30" fill="#1a0a2e"/><circle cx="560" cy="${Y(1000)}" r="30" fill="#1a0a2e"/>`;
};
SETS.bathroom = function (t) { // a bright tiled bathroom: tiles, a claw-foot tub, a mirror, foam everywhere
  let s = wallF('#c8b0d8');
  for (let r = 0; r < 16; r++) for (let c = 0; c < 12; c++) s += `<rect x="${-60 + c * 100}" y="${Y(400 + r * 60)}" width="96" height="56" fill="#d8c4e4"/>`;
  s += floorF(1060, '#8a6aa8', '#5a3a7a') + `<rect x="160" y="${Y(560)}" width="220" height="260" rx="110" fill="#f4ead8" stroke="${C.gold}" stroke-width="8"/>`;
  return s + `<path d="M560,${Y(880)} h420 v60 q0,90 -100,100 h-220 q-100,-10 -100,-100Z" fill="#f4ead8"/>` + topShade();
};
SETS.campsite = function (t) { // a pine campsite at midnight: a glowing tent, the fire's last embers, a huge sky
  let s = wallF('#140a26') + starsF(t, 90, 0, 1080, 120, 900, 23) + floorF(1040, '#2a1a3a', '#120a1a');
  for (let k = 0; k < 9; k++) { const x = k * 140 - 20, h = 220 + (k % 3) * 60; s += `<path d="M${x},${Y(1040)} l60,-${h} l60,${h}Z" fill="#1a1028"/>`; }
  return s + `<path d="M360,${Y(1100)} L540,${Y(860)} L720,${Y(1100)}Z" fill="#e9786a" opacity=".85"/><path d="M500,${Y(1100)} L540,${Y(940)} L580,${Y(1100)}Z" fill="#3a1a2a"/>` + glowF(820, 1100, 10, '#ff8a5a', .6 + .3 * Math.sin(t * 4));
};
SETS.closet = function (t) { // a walk-in closet at midnight: rails of clothes, shoe boxes, a strip of hall light under the door
  let s = wallF('#3b1d55') + floorF(1080, '#4a2a5a', '#2a1440');
  s += `<rect x="-60" y="${Y(520)}" width="1200" height="12" fill="#8a6aa8"/>`;
  for (let k = 0; k < 16; k++) s += `<path d="M${k * 72},${Y(530)} l-24,30 v${200 + (k % 3) * 60} h48 v-${200 + (k % 3) * 60}Z" fill="${['#5a2a8a', '#e9786a', '#2d1150', '#b89ad8', '#8c5a7a'][k % 5]}" opacity=".9"/>`;
  for (let k = 0; k < 6; k++) s += `<rect x="${40 + k * 170}" y="${Y(960)}" width="140" height="80" fill="#6a4a6a" stroke="#4a2a4a" stroke-width="3"/>`;
  return s;
};
SETS.seesaw = function (t) { // an empty playground at night: a seesaw under one street lamp, a slide in the dark
  let s = wallF('#1a0a2e') + starsF(t, 50, 0, 1080, 150, 800, 33) + floorF(1040, '#3a2a5a', '#1a0a2e');
  s += `<rect x="910" y="${Y(560)}" width="12" height="480" fill="#4a3a5a"/><path d="M880,${Y(560)} h60 l-10,26 h-40Z" fill="#4a3a5a"/><polygon points="890,${Y(586)} 942,${Y(586)} 1100,${Y(1040)} 700,${Y(1040)}" fill="#ffd28a" opacity=".1"/>`;
  return s + `<path d="M80,${Y(1040)} v-180 h40 l140,180" stroke="#2a1a3a" stroke-width="12" fill="none"/>`;
};
SETS.skatepark = function (t) { // a concrete skatepark at sunrise: a curved ramp, graffiti hearts, a pink sky
  let s = wallF('#f0a0a8') + glowF(800, 760, 70, '#fff0c0', .85) + floorF(1000, '#a88aa8', '#6a5a7a');
  s += `<path d="M-60,${Y(1000)} h260 q200,0 240,-220 h20 v220Z" fill="#8a7a9a"/><rect x="500" y="${Y(780)}" width="20" height="220" fill="#7a6a8a"/>`;
  return s + `<path d="M760,${Y(1000)} h380 v-60 h-300 q-60,0 -80,60Z" fill="#8a7a9a"/>` + heart(140, Y(900), 2, '#e9786a', .6) + topShade();
};
SETS.market = function (t) { // a dawn market street: striped awnings, crates of fruit, bread on a board, string lights fading out
  let s = wallF('#e8b0a0') + floorF(1020, '#9a7a8a', '#6a4a5a');
  [[-40, '#e9786a'], [360, '#5a2a8a'], [760, '#f6d49a']].forEach(([x, c]) => { s += `<rect x="${x}" y="${Y(640)}" width="340" height="380" fill="#7a4a5a"/>`; for (let k = 0; k < 6; k++) s += `<path d="M${x + k * 57},${Y(640)} h57 v60 q-28,20 -57,0Z" fill="${k % 2 ? c : '#f4ead8'}"/>`; s += `<rect x="${x + 20}" y="${Y(900)}" width="300" height="60" fill="#5a3a3a"/>`; for (let k = 0; k < 7; k++) s += `<circle cx="${x + 50 + k * 40}" cy="${Y(892)}" r="16" fill="${['#e9786a', '#ffd28a', '#b8d070'][k % 3]}"/>`; });
  return s + topShade();
};
SETS.cablecar = function (t) { // a deep valley at dawn: one long cable, two small cabins coming from opposite peaks
  let s = wallF('#d8a0c0') + glowF(540, 900, 60, '#fff0c0', .8) + `<path d="M-60,${Y(700)} L200,${Y(560)} L420,${Y(820)} L640,${Y(880)} L880,${Y(560)} L1140,${Y(680)} L1140,${Y(1950)} L-60,${Y(1950)}Z" fill="#8a6aa8"/><path d="M-60,${Y(1000)} Q540,${Y(900)} 1140,${Y(1000)} L1140,${Y(1950)} L-60,${Y(1950)}Z" fill="#5a3a7a"/>`;
  return s + `<line x1="-60" y1="${Y(560)}" x2="1140" y2="${Y(560)}" stroke="#3a1a3a" stroke-width="4"/>` + topShade();
};
// ---------- scenes ----------
var SCENES = {
  hook(u, D, t) { // in two facing windows: him (Aries) with phone, her (Cancer) turned away; their signs glow over each window
    const p = cl(u / 1.2);
    return man(250, Y(1030 - 254 * .62), .62, { la: 20, ra: 120, look: 10 }, t) + woman(830, Y(1030 - 254 * .62), .62, { la: 20, ra: 20, look: -10 }, t, { flip: true }) + phone(300, 860, .5 + .5 * Math.sin(t * 5)) +
      sym(250, 1110, '♈', 70, C.gold2, p) + sym(830, 1110, '♋', 70, C.gold2, p);
  },
  intro(u, D, t) { // the two windows; a gold rope (the ring) stretches between them; ROUND 1 2 3 dots appear
    const p = eo(cl(u / 1.5));
    return man(250, Y(1030 - 254 * .62), .62, { la: 140, ra: 20, look: 10 }, t) + woman(830, Y(1030 - 254 * .62), .62, { la: 20, ra: 140, look: -10 }, t, { flip: true }) + sym(250, 1110, '♈', 70) + sym(830, 1110, '♋', 70) +
      `<line x1="360" y1="${Y(900)}" x2="${lerp(360, 720, p)}" y2="${Y(900)}" stroke="${C.gold}" stroke-width="6"/>` + [0, 1, 2].map(i => `<circle cx="${460 + i * 80}" cy="${Y(1200)}" r="18" fill="${C.gold2}" opacity="${cl((u - 1 - i * .5) / .4)}"/>`).join('');
  },
  r1l(u, D, t) { // at the gas station he leans on the car, typing and deleting; the bubble changes
    const k = Math.floor(u / (D / 4)) % 4, txts = ['are we', '', 'are we good?', 'are we good?'];
    return man(470, Y(1000 - 254 * .8), .8, { la: 20, ra: 120, look: 8 }, t) + phone(520, 820, 1) + bubble(560, 1180, txts[k] || '…', 1, 340);
  },
  r1r(u, D, t) { // she scrubs the bathtub with big foam bubbles floating up
    let s = ''; for (let k = 0; k < 14; k++) { const y = 880 - ((t * 60 + k * 40) % 400); s += `<circle cx="${600 + rnd(k) * 360}" cy="${Y(y)}" r="${10 + rnd(k + 5) * 16}" fill="#fff" opacity=".7"/>`; }
    return s + woman(470, Y(1060 - 254 * .8), .8, { la: 20, ra: 100 + Math.sin(t * 9) * 30, look: -6, lean: -8 }, t, { flip: true });
  },
  r2l(u, D, t) { // the tent glows, then goes dark: he's asleep, "z z z" drifts up; his phone lies face down outside
    const d = cl(u / 1.5);
    return `<path d="M360,${Y(1100)} L540,${Y(860)} L720,${Y(1100)}Z" fill="#1a0a2e" opacity="${.6 * d}"/>` + [0, 1, 2].map(i => `<text x="${600 + i * 40}" y="${Y(840 - i * 50 - (t * 20) % 40)}" font-family="Cinzel" font-size="${34 + i * 8}" fill="${C.gold2}" opacity="${d}">z</text>`).join('') + phone(300, 1140, 0, 80);
  },
  r2r(u, D, t) { // on the closet floor, knees up, phone lit; old message bubbles scroll past above her
    let s = ''; const msgs = ['see you at 8', 'lol ok', 'I miss this', 'goodnight ♡'];
    msgs.forEach((m, i) => { const y = 1340 - ((u * 60 + i * 110) % 440); s += bubble(i % 2 ? 800 : 640, y, m, .9, 260, i % 2 ? '#b89ad8' : '#f4ead8'); });
    return s + woman(300, Y(1080 - 254 * .55), .78, { la: 60, ra: 60, look: 10 }, t) + phone(320, 1010, 1);
  },
  twist(u, D, t) { // the seesaw under the lamp: his side down, her side up, then it slowly levels out
    const a = lerp(-14, 0, eo(cl((u - D * .4) / (D * .5))));
    return `<g transform="rotate(${a} 540 ${Y(980)})"><rect x="240" y="${Y(970)}" width="600" height="20" rx="8" fill="#e9786a"/>${sym(300, 950, '♈', 60)}${sym(780, 950, '♋', 60)}</g><path d="M520,${Y(1040)} L540,${Y(980)} L560,${Y(1040)}Z" fill="#4a3a5a"/>`;
  },
  r3l(u, D, t) { // at the sunrise skatepark he grins and sends a meme: a phone bubble with a laughing face
    return man(640, Y(1000 - 254 * .8), .8, { la: 20, ra: 130, look: -6 }, t, { flip: true }) + phone(590, 800, 1) + bubble(400, 1160, '😂', cl((u - .8) / .4), 140, '#f6d49a');
  },
  r3r(u, D, t) { // at the dawn market she buys warm bread and fruit; then a tray by a door with no note
    const p = cl((u - D * .5) / (D * .3));
    return woman(lerp(260, 420, cl(u / (D * .5))), Y(1020 - 254 * .8), .8, { la: 20, ra: 80, look: 8 }, t) + `<g opacity="${p}"><rect x="660" y="${Y(1120)}" width="220" height="24" rx="6" fill="#f4ead8"/><ellipse cx="730" cy="${Y(1110)}" rx="50" ry="22" fill="#c8864a"/><circle cx="820" cy="${Y(1106)}" r="18" fill="#e9786a"/></g>`;
  },
  end(u, D, t) { // two cable cars meet halfway over the valley: him and her, a heart lifting between the cabins
    const p = eo(cl(u / (D * .6))), xl = lerp(80, 440, p), xr = lerp(1000, 640, p);
    const cab = (x, c) => `<line x1="${x}" y1="${Y(560)}" x2="${x}" y2="${Y(640)}" stroke="#3a1a3a" stroke-width="4"/><rect x="${x - 70}" y="${Y(640)}" width="140" height="130" rx="14" fill="${c}"/><rect x="${x - 54}" y="${Y(660)}" width="108" height="60" rx="6" fill="#fff0d0" opacity=".85"/>`;
    return cab(xl, '#e9786a') + cab(xr, '#5a2a8a') + sym(xl, 760, '♈', 40, INK) + sym(xr, 760, '♋', 40, C.gold2) + `<g opacity="${cl((u - D * .6) / .5)}">${heart(540, Y(560), 2.2, '#e9786a')}</g>`;
  },
  cta(u, D, t) { return SCENES.hook(u, D, t); },
};
