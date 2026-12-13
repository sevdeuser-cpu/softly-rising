// Scenes for 058 "How Fast Each Sign Falls in Love" (2026-12-13). K6, pillar 1, S12 timeline: one road of time from HOUR 1 to DAY 365.
// §4d new places only: a giant hourglass on a dusk dune, a street coffee cart, a rowboat on a misty lake, a portrait gallery,
// a bookshop with a rolling ladder, a mirrored dance studio, a courtyard with washing lines and a tea table, an apple orchard,
// a night metro platform, a post office wall of mailboxes, a switchback mountain summit with a flag, a planetarium dome.
// Y(v) = screen y -> drawing y.
var Y = v => v - LIFT;
var INK = '#24103a';
function wallL(c) { return `<rect x="-60" y="${Y(-200)}" width="1200" height="2600" fill="${c}"/>`; }
function floorL(y, c1, c2) { const id = 'lc' + Math.round(y) + c1.slice(1, 4); return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs><rect x="-60" y="${Y(y)}" width="1200" height="1400" fill="url(#${id})"/>`; }
function glowL(x, y, r, c, a = 1) { return `<circle cx="${x}" cy="${Y(y)}" r="${r * 3.2}" fill="${c}" opacity="${.16 * a}" filter="url(#blur20)"/><circle cx="${x}" cy="${Y(y)}" r="${r}" fill="${c}" opacity="${a}"/>`; }
function starsL(t, n, x0, x1, y0, y1, seed = 0) { let s = ''; for (let k = 0; k < n; k++) s += `<circle cx="${x0 + rnd(k + seed) * (x1 - x0)}" cy="${Y(y0 + rnd(k + seed + 300) * (y1 - y0))}" r="${1 + rnd(k + seed + 7) * 2}" fill="#fff" opacity="${.3 + .6 * Math.abs(Math.sin(t * 1.2 + k))}"/>`; return s; }
// a small heart that pops above someone at time p (0..1)
function popHeart(x, y, p) { const e = eb(cl(p)); return e > 0 ? `<g opacity="${cl(p * 3)}" transform="translate(${x},${Y(y) - 30 * e}) scale(${e})">${heart(0, 0, 1.6, C.rose)}</g>` : ''; }
// the hourglass: sand fraction f in the top bulb (1 = full top)
function hourglass(x, y, h, f, t) {
  const w = h * .42, top = Y(y) - h / 2, mid = Y(y), bot = Y(y) + h / 2;
  let s = `<rect x="${x - w - 20}" y="${top - 24}" width="${2 * w + 40}" height="24" rx="6" fill="#8a5a3a"/><rect x="${x - w - 20}" y="${bot}" width="${2 * w + 40}" height="24" rx="6" fill="#8a5a3a"/>`;
  s += `<path d="M${x - w},${top} L${x + w},${top} Q${x + w},${mid - h * .12} ${x + 10},${mid} Q${x + w},${mid + h * .12} ${x + w},${bot} L${x - w},${bot} Q${x - w},${mid + h * .12} ${x - 10},${mid} Q${x - w},${mid - h * .12} ${x - w},${top}Z" fill="#e8e4f4" opacity=".22" stroke="${C.cream}" stroke-width="4"/>`;
  const st = mid - (h / 2 - 20) * f; // top sand surface
  s += `<path d="M${x - w * .8 * f},${st} L${x + w * .8 * f},${st} L${x + 8},${mid - 6} L${x - 8},${mid - 6}Z" fill="#f2c88a"/>`;
  const bh = (h / 2 - 20) * (1 - f);
  s += `<path d="M${x - w * .85},${bot - 4} Q${x},${bot - 4 - bh * 1.6} ${x + w * .85},${bot - 4}Z" fill="#f2c88a"/>`;
  if (f > 0 && f < 1) s += `<line x1="${x}" y1="${mid}" x2="${x}" y2="${bot - 4 - bh * .8}" stroke="#f2c88a" stroke-width="4" stroke-dasharray="6 6" stroke-dashoffset="${-t * 60}"/>`;
  return s;
}
// ---------- places ----------
SETS.hourglass = function (t) { // a dusk desert: long dunes, a low coral sun, stars appearing
  let s = `<rect x="-60" y="${Y(-200)}" width="1200" height="2600" fill="#2a1240"/><rect x="-60" y="${Y(500)}" width="1200" height="600" fill="#8c3f5e" opacity=".45" filter="url(#blur20)"/>` + starsL(t, 50, 0, 1080, 0, 700, 10);
  s += glowL(820, 930, 70, '#e9786a', .9);
  s += `<path d="M-60,${Y(1000)} Q300,${Y(920)} 640,${Y(1010)} T1140,${Y(980)} L1140,${Y(1950)} L-60,${Y(1950)}Z" fill="#b8706a"/><path d="M-60,${Y(1080)} Q400,${Y(1020)} 1140,${Y(1100)} L1140,${Y(1950)} L-60,${Y(1950)}Z" fill="#9a5a5e"/>`;
  return s;
};
SETS.hourglass2 = SETS.hourglass; SETS.hourglass3 = SETS.hourglass;
SETS.coffeecart = function (t) { // a cobbled corner at morning: a striped coffee cart, a lamp post, steam
  let s = `<rect x="-60" y="${Y(-200)}" width="1200" height="2600" fill="#d8a0a0"/><rect x="-60" y="${Y(400)}" width="1200" height="660" fill="#b07a8a"/>`;
  for (let k = 0; k < 4; k++) s += `<rect x="${k * 290 - 20}" y="${Y(420)}" width="230" height="640" fill="#9a6478"/><rect x="${k * 290 + 20}" y="${Y(480)}" width="60" height="90" fill="#f2d0a0" opacity=".6"/><rect x="${k * 290 + 120}" y="${Y(480)}" width="60" height="90" fill="#f2d0a0" opacity=".6"/>`;
  s += floorL(1060, '#7a5068', '#4a2a48');
  for (let k = 0; k < 30; k++) s += `<ellipse cx="${(k % 10) * 120 + (Math.floor(k / 10) % 2) * 60}" cy="${Y(1090 + Math.floor(k / 10) * 40)}" rx="46" ry="12" fill="#8a6078" opacity=".6"/>`;
  s += `<rect x="540" y="${Y(830)}" width="300" height="200" rx="10" fill="#f4ead8"/>${[0, 1, 2, 3, 4].map(k => `<path d="M${540 + k * 60},${Y(770)} h60 v50 q-30,20 -60,0Z" fill="${k % 2 ? '#f4ead8' : '#e9786a'}"/>`).join('')}<circle cx="590" cy="${Y(1040)}" r="26" fill="${INK}"/><circle cx="790" cy="${Y(1040)}" r="26" fill="${INK}"/>`;
  s += `<rect x="150" y="${Y(560)}" width="12" height="500" fill="${INK}"/>` + glowL(156, 550, 22, '#ffd9a0', .9);
  return s;
};
SETS.rowboat = function (t) { // a misty lake before dawn: pale mist bands, reeds, a moon low over the water
  let s = `<rect x="-60" y="${Y(-200)}" width="1200" height="2600" fill="#3a1e50"/>` + starsL(t, 40, 0, 1080, 0, 600, 30) + glowL(300, 640, 50, '#f4f0e0', .9);
  s += `<rect x="-60" y="${Y(860)}" width="1200" height="1200" fill="#4a3070"/>`;
  for (let k = 0; k < 5; k++) s += `<rect x="${-200 + ((t * 20 + k * 260) % 1400)}" y="${Y(840 + k * 70)}" width="500" height="40" rx="20" fill="#e8e0f4" opacity=".14" filter="url(#blur8)"/>`;
  for (let k = 0; k < 12; k++) s += `<path d="M${880 + k * 18},${Y(980)} q${6 + Math.sin(t + k) * 4},-60 ${-4},-${110 + (k % 3) * 30}" stroke="#2a1640" stroke-width="5" fill="none"/>`;
  return s;
};
SETS.gallery = function (t) { // a portrait gallery: dark red wall, gilt frames, picture lights, a velvet bench
  let s = wallL('#4a1e3a') + `<rect x="-60" y="${Y(980)}" width="1200" height="10" fill="#2a1022"/>`;
  [[150, 640, 180, 230], [540, 560, 240, 320], [910, 640, 180, 230]].forEach(([x, y, w, h], k) => {
    s += `<rect x="${x - w / 2}" y="${Y(y - h / 2)}" width="${w}" height="${h}" fill="${C.gold}"/><rect x="${x - w / 2 + 14}" y="${Y(y - h / 2) + 14}" width="${w - 28}" height="${h - 28}" fill="${['#6a4a7a', '#7a5a8a', '#5a3a6a'][k]}"/><circle cx="${x}" cy="${Y(y - 20)}" r="${w * .17}" fill="#e8c8a8" opacity=".8"/><path d="M${x - w * .3},${Y(y + h / 2 - 14)} q${w * .3},-${h * .35} ${w * .6},0Z" fill="#3b1462"/>`;
    s += `<path d="M${x - 60},${Y(y - h / 2 - 30)} L${x + 60},${Y(y - h / 2 - 30)} L${x + w / 2 + 20},${Y(y + h / 2)} L${x - w / 2 - 20},${Y(y + h / 2)}Z" fill="#ffd9a0" opacity=".08"/>`;
  });
  return s + floorL(990, '#5a2a40', '#2a1030') + `<rect x="420" y="${Y(1120)}" width="240" height="40" rx="12" fill="#8c3f5e"/>`;
};
SETS.bookshop = function (t) { // a tall bookshop: shelves to the ceiling, a rolling ladder, warm hanging bulbs
  let s = wallL('#3a1e3a');
  for (let c = 0; c < 4; c++) for (let r = 0; r < 6; r++) { s += `<rect x="${-20 + c * 280}" y="${Y(380 + r * 110)}" width="260" height="10" fill="#6a3a2a"/>`; for (let b = 0; b < 11; b++) s += `<rect x="${-10 + c * 280 + b * 22}" y="${Y(380 + r * 110) - 60 - rnd(c * 70 + r * 11 + b) * 30}" width="18" height="${60 + rnd(c * 70 + r * 11 + b) * 30}" fill="${['#8c3f5e', '#5a2a8a', '#c88a5a', '#e9786a', '#4a6a7a'][(b + r + c) % 5]}" opacity=".85"/>`; }
  s += `<line x1="760" y1="${Y(320)}" x2="840" y2="${Y(1060)}" stroke="#8a5a3a" stroke-width="10"/><line x1="860" y1="${Y(320)}" x2="940" y2="${Y(1060)}" stroke="#8a5a3a" stroke-width="10"/>${[0, 1, 2, 3, 4, 5, 6].map(k => `<line x1="${768 + k * 10}" y1="${Y(400 + k * 100)}" x2="${868 + k * 10}" y2="${Y(400 + k * 100)}" stroke="#8a5a3a" stroke-width="8"/>`).join('')}`;
  [200, 540].forEach((x, k) => s += `<line x1="${x}" y1="${Y(-100)}" x2="${x}" y2="${Y(300 + k * 30)}" stroke="#1a0a20" stroke-width="2"/>` + glowL(x, 310 + k * 30, 14, '#ffd28a', .9));
  return s + floorL(1060, '#5a3030', '#2a1424');
};
SETS.dancestudio = function (t) { // a mirrored dance studio at dusk: a barre, tall windows, a wooden floor
  let s = wallL('#5a3a6a') + `<rect x="40" y="${Y(420)}" width="1000" height="560" fill="#7a6a9a" opacity=".55"/>`;
  for (let k = 0; k < 4; k++) s += `<line x1="${40 + k * 250}" y1="${Y(420)}" x2="${40 + k * 250}" y2="${Y(980)}" stroke="#3a2a4a" stroke-width="6"/><line x1="${120 + k * 250}" y1="${Y(440)}" x2="${60 + k * 250}" y2="${Y(700)}" stroke="#fff" stroke-width="10" opacity=".12"/>`;
  s += `<rect x="40" y="${Y(820)}" width="1000" height="10" fill="${C.gold}" opacity=".8"/>`;
  s += floorL(990, '#b07a5a', '#6a4038');
  for (let k = 0; k < 9; k++) s += `<line x1="${k * 140 - 60}" y1="${Y(990)}" x2="${k * 200 - 300}" y2="${Y(1950)}" stroke="#8a5a40" stroke-width="3" opacity=".6"/>`;
  return s;
};
SETS.courtyard = function (t) { // an old courtyard at teatime: plaster walls, washing lines with swaying sheets, a small tea table
  let s = `<rect x="-60" y="${Y(-200)}" width="1200" height="2600" fill="#c89aa8"/><rect x="-60" y="${Y(300)}" width="300" height="780" fill="#a87888"/><rect x="840" y="${Y(300)}" width="300" height="780" fill="#a87888"/>`;
  s += `<rect x="30" y="${Y(420)}" width="110" height="160" rx="55" fill="#5a3a5a"/><rect x="930" y="${Y(420)}" width="110" height="160" rx="55" fill="#5a3a5a"/>`;
  [470, 560].forEach((y, r) => { s += `<path d="M240,${Y(y)} Q540,${Y(y + 40)} 840,${Y(y)}" stroke="#4a2a4a" stroke-width="3" fill="none"/>`; for (let k = 0; k < 4; k++) { const x = 290 + k * 140 + r * 60, sw = Math.sin(t * 1.5 + k + r) * 8; s += `<path d="M${x},${Y(y + 20)} h90 l${sw},${110} h-90Z" fill="${['#f4ead8', '#e9786a', '#ffc79a', '#d8c8e8'][(k + r) % 4]}" opacity=".9"/>`; } });
  s += floorL(1060, '#9a6a78', '#5a3a50') + `<ellipse cx="760" cy="${Y(1000)}" rx="90" ry="18" fill="#f4ead8"/><rect x="752" y="${Y(1000)}" width="16" height="70" fill="#6a4a4a"/><path d="M730,${Y(990)} h40 v-30 h-40Z" fill="#e9786a"/>`;
  for (let k = 0; k < 3; k++) s += `<path d="M${742 + k * 8},${Y(950)} q${8 + Math.sin(t * 3 + k) * 6},-20 0,-40" stroke="#fff" stroke-width="2" fill="none" opacity=".5"/>`;
  return s;
};
SETS.orchard = function (t) { // an apple orchard in late afternoon: rows of round trees, red apples, a wooden crate
  let s = `<rect x="-60" y="${Y(-200)}" width="1200" height="2600" fill="#e8a888"/>` + glowL(540, 620, 80, '#ffd9a0', .7) + floorL(960, '#8a8a5a', '#4a4a3a');
  [[100, 820, 130], [360, 780, 150], [720, 790, 150], [990, 830, 130]].forEach(([x, y, r], k) => {
    s += `<rect x="${x - 14}" y="${Y(y)}" width="28" height="${980 - y + 40}" fill="#6a4a3a"/><circle cx="${x}" cy="${Y(y - 40)}" r="${r}" fill="#5a7a4a"/>`;
    for (let a = 0; a < 7; a++) s += `<circle cx="${x + Math.cos(a * 2.1 + k) * r * .65}" cy="${Y(y - 40) + Math.sin(a * 2.1 + k) * r * .6}" r="12" fill="#d8483a"/>`;
  });
  return s + `<rect x="160" y="${Y(1080)}" width="150" height="80" fill="#a87a4a"/><line x1="160" y1="${Y(1120)}" x2="310" y2="${Y(1120)}" stroke="#6a4a2a" stroke-width="4"/>${[0, 1, 2, 3].map(k => `<circle cx="${180 + k * 36}" cy="${Y(1076)}" r="14" fill="#d8483a"/>`).join('')}`;
};
SETS.platform = function (t) { // a night metro platform: tiled wall, a clock, a train pulling away in a streak of light
  let s = wallL('#2a1a3e');
  for (let r = 0; r < 8; r++) for (let c = 0; c < 9; c++) s += `<rect x="${-40 + c * 130 + (r % 2) * 65}" y="${Y(380 + r * 70)}" width="120" height="62" fill="#3a2a50"/>`;
  s += `<rect x="-60" y="${Y(560)}" width="1200" height="60" fill="#8c3f5e"/><text x="540" y="${Y(603)}" text-anchor="middle" font-family="Jost" font-weight="700" font-size="40" letter-spacing="10" fill="${C.cream}">MIDNIGHT LINE</text>`;
  s += `<circle cx="860" cy="${Y(460)}" r="44" fill="${C.cream}"/><line x1="860" y1="${Y(460)}" x2="860" y2="${Y(430)}" stroke="${INK}" stroke-width="5"/><line x1="860" y1="${Y(460)}" x2="882" y2="${Y(470)}" stroke="${INK}" stroke-width="4"/>`;
  const tx = ((t * 500) % 2400) - 1200;
  s += `<rect x="-60" y="${Y(980)}" width="1200" height="40" fill="${C.gold}" opacity=".7"/><rect x="${tx}" y="${Y(760)}" width="1200" height="220" rx="30" fill="#4a3a60" opacity=".6"/>`;
  return s + floorL(1020, '#3a2a48', C.sky0);
};
SETS.postoffice = function (t) { // a post office: a wall of brass mailboxes, a counter with a stamp and a paper list
  let s = wallL('#4a2a4a');
  for (let r = 0; r < 6; r++) for (let c = 0; c < 7; c++) s += `<rect x="${60 + c * 140}" y="${Y(400 + r * 90)}" width="120" height="76" rx="4" fill="#a8844a"/><circle cx="${150 + c * 140}" cy="${Y(438 + r * 90)}" r="6" fill="#5a3a2a"/><rect x="${74 + c * 140}" y="${Y(414 + r * 90)}" width="50" height="16" fill="#f4ead8" opacity=".7"/>`;
  return s + floorL(980, '#5a3a50', '#2a1830') + `<rect x="-60" y="${Y(1010)}" width="1200" height="60" fill="#6a3a3a"/>`;
};
SETS.summit = function (t) { // a snowy mountain at dawn: a switchback trail with milestones climbing to the top
  let s = `<rect x="-60" y="${Y(-200)}" width="1200" height="2600" fill="#4a2a5e"/><rect x="-60" y="${Y(600)}" width="1200" height="400" fill="#e9786a" opacity=".4" filter="url(#blur20)"/>` + starsL(t, 30, 0, 1080, 0, 400, 50);
  s += `<path d="M-60,${Y(1950)} L-60,${Y(1100)} L540,${Y(720)} L1140,${Y(1100)} L1140,${Y(1950)}Z" fill="#6a4a7e"/><path d="M440,${Y(785)} L540,${Y(720)} L640,${Y(785)} L600,${Y(800)} L540,${Y(770)} L480,${Y(800)}Z" fill="#f4f0fa"/>`;
  s += `<path d="M120,${Y(1300)} L820,${Y(1100)} L300,${Y(960)} L700,${Y(860)} L540,${Y(740)}" stroke="#f4ead8" stroke-width="6" fill="none" stroke-dasharray="14 12" opacity=".7"/>`;
  [[120, 1300], [820, 1100], [300, 960], [700, 860]].forEach(([x, y]) => s += `<rect x="${x - 10}" y="${Y(y) - 34}" width="20" height="34" rx="6" fill="#c8b8d8"/>`);
  return s;
};
SETS.planetarium = function (t) { // inside a planetarium dome: projected stars, the projector in the middle, rows of seats
  let s = wallL('#120a22') + `<path d="M-60,${Y(1000)} Q540,${Y(-100)} 1140,${Y(1000)}Z" fill="#1e1036"/>` + starsL(t, 120, 0, 1080, 220, 980, 70);
  s += `<g transform="rotate(${t * 6} 540 ${Y(1000)})">${[0, 1, 2, 3, 4, 5].map(k => `<line x1="540" y1="${Y(1000)}" x2="${540 + Math.cos(-k / 5 * Math.PI) * 700}" y2="${Y(1000) + Math.sin(-k / 5 * Math.PI) * 700}" stroke="#c8c4e8" stroke-width="1" opacity=".12"/>`).join('')}</g>`;
  s += floorL(1000, '#2a1840', '#120a22');
  for (let r = 0; r < 3; r++) for (let c = 0; c < 9; c++) s += `<rect x="${30 + c * 120}" y="${Y(1120 + r * 70)}" width="90" height="40" rx="14" fill="#3b1462"/>`;
  return s + `<ellipse cx="540" cy="${Y(1000)}" rx="40" ry="34" fill="#4a3a60"/><rect x="530" y="${Y(1000)}" width="20" height="80" fill="#4a3a60"/>`;
};
// ---------- scenes ----------
var SCENES = {
  hook(u, D, t) { // a giant hourglass on the dune, the sand just starting to fall; two tiny figures at its foot
    return hourglass(540, 880, 360, 1 - .15 * cl(u / D), t) + woman(380, Y(890), .62, { la: 20, ra: 60, look: 6 }, t) + man(700, Y(890), .64, { la: 60, ra: 20, look: -6 }, t, { flip: true });
  },
  ari(u, D, t) { // at the coffee cart: she takes the cup, turns, and a heart pops before the steam fades
    let s = man(920, Y(850), .82, { la: 20, ra: 100, look: -6 }, t, { flip: true }) + woman(380, Y(860), .82, { la: 20, ra: 110, look: 6 }, t);
    for (let k = 0; k < 3; k++) s += `<path d="M${500 + k * 10},${Y(890)} q${8 + Math.sin(t * 3 + k) * 6},-20 0,-40" stroke="#fff" stroke-width="3" fill="none" opacity="${.6 * (1 - cl(u / D))}"/>`;
    return s + popHeart(380, 820, (u - .8) / .6) + `<text x="690" y="${Y(990)}" text-anchor="middle" font-family="Space Mono" font-size="30" fill="${INK}">00:0${Math.min(9, Math.floor(u * 2))}</text>`;
  },
  pis(u, D, t) { // asleep in a drifting rowboat; a dream bubble opens with a small heart inside
    const bx = 420 + u * 30, p = eo((u - .5) / 1.2);
    let s = `<path d="M${bx - 200},${Y(1000)} Q${bx},${Y(1080)} ${bx + 200},${Y(1000)} L${bx + 170},${Y(1040)} Q${bx},${Y(1100)} ${bx - 170},${Y(1040)}Z" fill="#6a3a2a"/><ellipse cx="${bx - 40}" cy="${Y(990)}" rx="70" ry="20" fill="#f4ead8"/><circle cx="${bx - 110}" cy="${Y(980)}" r="22" fill="#f2c87a"/>`;
    s += `<g opacity="${p}"><circle cx="${bx - 80}" cy="${Y(920)}" r="10" fill="#fff" opacity=".7"/><circle cx="${bx - 50}" cy="${Y(870)}" r="18" fill="#fff" opacity=".7"/><ellipse cx="${bx + 40}" cy="${Y(760)}" rx="${110 * p}" ry="${80 * p}" fill="#fff" opacity=".85"/>${heart(bx + 40, Y(760) - 20, 1.8 * p, C.rose)}</g>`;
    return s;
  },
  leo(u, D, t) { // in the gallery he admires the big portrait; she watches him from the bench; a spotlight finds her instead
    const l = eo((u - .6) / 1.2);
    return `<ellipse cx="380" cy="${Y(1060)}" rx="${120 * l}" ry="${30 * l}" fill="#ffd9a0" opacity=".25"/>` + man(700, Y(800), .82, { la: 20, ra: 20, look: -8 }, t, { flip: true }) + woman(380, Y(800), .82, { la: 30, ra: 30, look: 10 }, t) + popHeart(700, 760, (u - 1.6) / .6);
  },
  gem(u, D, t) { // in the bookshop: he is up the ladder, she laughs below, words fly out as little speech bubbles
    let s = man(860, Y(560), .7, { la: 130, ra: 60, look: -10 }, t, { flip: true }) + woman(420, Y(840), .84, { la: 40, ra: 120, look: 10 }, t);
    for (let k = 0; k < 4; k++) { const p = cl((u - .4 - k * .45) / .6); if (p > 0) s += `<g opacity="${p}" transform="translate(${720 - k * 70},${Y(820 - k * 45)})"><rect x="-50" y="-28" width="100" height="56" rx="26" fill="#fff"/><text y="10" text-anchor="middle" font-family="Jost" font-weight="700" font-size="28" fill="${INK}">${['ha', 'and', '…', '♡'][k]}</text></g>`; }
    return s;
  },
  lib(u, D, t) { // a slow dance in the mirrored studio; they turn, and her reflection in the window blushes rose
    const a = Math.sin(u * 1.6) * 14;
    return `<g transform="rotate(${a * .2} 540 ${Y(1060)})">` + man(500, Y(830), .86, { la: 70, ra: 110, look: 6 }, t) + woman(590, Y(840), .82, { la: 110, ra: 70, look: -6 }, t, { flip: true }) + `</g>` + `<circle cx="760" cy="${Y(560)}" r="${50 + 10 * Math.sin(t * 2)}" fill="${C.rose}" opacity="${.25 * eo(u / D)}" filter="url(#blur20)"/>`;
  },
  twist(u, D, t) { // the hourglass alone, sand still pouring: the slow fall runs to the bottom
    return hourglass(540, 860, 520, .5 - .4 * cl(u / D), t);
  },
  can(u, D, t) { // in the courtyard he sets down exactly the right cup; she cradles it with both hands
    const p = eo((u - .3) / 1);
    return woman(620, Y(830), .84, { la: 90 * p + 20, ra: 90 * p + 20, look: -4 }, t, { flip: true }) + man(lerp(420, 470, p), Y(830), .84, { la: 20, ra: 90, look: 6 }, t) + popHeart(620, 780, (u - 1.6) / .6);
  },
  tau(u, D, t) { // under the apple trees they sit side by side on the crate in silence; one apple drops into her hand
    const f = cl((u - .5) / .9);
    return man(520, Y(860), .84, { la: 20, ra: 30, look: 6 }, t) + woman(680, Y(870), .82, { la: 30, ra: 120, look: -6 }, t, { flip: true }) + `<circle cx="760" cy="${Y(lerp(640, 900, eb(f)))}" r="16" fill="#d8483a"/>` + popHeart(520, 800, (u - 2.2) / .6);
  },
  sco(u, D, t) { // on the metro platform: he has stood under the clock all this time; now he takes one step toward her
    const p = eo((u - .5) / 1.4);
    return man(lerp(860, 690, p), Y(800), .86, { la: 20, ra: 20 + 70 * p, look: -8 }, t, { flip: true }) + woman(330, Y(810), .84, { la: 20, ra: 20 + 60 * p, look: 8 }, t) + `<circle cx="${lerp(860, 690, p)}" cy="${Y(1040)}" r="${80 * p}" fill="#ffd9a0" opacity=".12" filter="url(#blur20)"/>`;
  },
  vir(u, D, t) { // at the post office counter she ticks a paper list: every box fills with a tick, then a heart stamp
    let s = woman(300, Y(820), .84, { la: 30, ra: 100, look: 8 }, t) + `<rect x="520" y="${Y(700)}" width="300" height="320" rx="10" fill="#f4ead8" transform="rotate(-4 670 ${Y(860)})"/>`;
    for (let k = 0; k < 5; k++) { const p = cl((u - .3 - k * .35) / .3); s += `<rect x="550" y="${Y(730 + k * 56)}" width="34" height="34" fill="none" stroke="${INK}" stroke-width="3"/><rect x="600" y="${Y(742 + k * 56)}" width="${150 - k * 12}" height="8" fill="#c8b8c8"/>` + (p > 0 ? `<path d="M556,${Y(748 + k * 56)} l10,12 l20,-24" stroke="${C.rose}" stroke-width="5" fill="none" stroke-dasharray="50" stroke-dashoffset="${50 - 50 * p}"/>` : ''); }
    const st = eb(cl((u - 2.4) / .4));
    return s + (st > 0 ? `<g transform="translate(760,${Y(760)}) rotate(12) scale(${st})" opacity="${st}"><circle r="46" fill="none" stroke="${C.rose}" stroke-width="5"/>${heart(0, -14, 1.3, C.rose)}</g>` : '');
  },
  cap(u, D, t) { // they reach the top of the switchbacks together; she plants a small flag stamped 365
    const w = eo(u / (D * .7)), f = eb(cl((u - D * .6) / .5));
    return man(lerp(640, 600, w), Y(lerp(860, 480, w)), .5, { la: 20, ra: 60, look: -6 }, t, { flip: true }) + woman(lerp(560, 500, w), Y(lerp(880, 500, w)), .48, { la: 60, ra: 140, look: 6 }, t) +
      `<g opacity="${f}"><line x1="470" y1="${Y(610)}" x2="470" y2="${Y(470)}" stroke="${C.cream}" stroke-width="5"/><path d="M470,${Y(470)} h90 l-20,26 l20,26 h-90Z" fill="${C.rose}"/><text x="508" y="${Y(506)}" text-anchor="middle" font-family="Jost" font-weight="700" font-size="22" fill="#fff">365</text></g>`;
  },
  aqu(u, D, t) { // in the planetarium he sits alone; a projected constellation quietly draws a heart over him
    const p = cl(u / (D * .8)); const pts = [[540, 420], [610, 360], [680, 400], [660, 500], [540, 600], [420, 500], [400, 400], [470, 360], [540, 420]];
    let s = man(540, Y(860), .8, { la: 20, ra: 20, look: 0 }, t), n = Math.floor(p * 8);
    for (let k = 0; k < n; k++) s += `<line x1="${pts[k][0]}" y1="${Y(pts[k][1] + 200)}" x2="${pts[k + 1][0]}" y2="${Y(pts[k + 1][1] + 200)}" stroke="${C.gold2}" stroke-width="2" opacity=".8"/>`;
    pts.slice(0, 8).forEach(([x, y], k) => s += `<circle cx="${x}" cy="${Y(y + 200)}" r="${k < n + 1 ? 6 : 3}" fill="#fff" filter="url(#glow)"/>`);
    return s;
  },
  cta(u, D, t) { return SCENES.hook(u, D, t); },
};
