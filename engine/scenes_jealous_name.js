// Scenes for 050 "The Most Jealous Sign, Letter by Letter" (2026-12-09). S14 secret: the name T-A-U-R-U-S fills in tile by tile.
// §4d new places only: fairground, opera box, ballroom, hedge maze, cinema, phone booth in rain, car at a lookout, walled rose garden,
// playground swing, lantern field, starry bull. Y(v) = screen y -> drawing y.
var Y = v => v - LIFT;
var INK = '#24103a';
var WORD = 'TAURUS';
function wallJ(c) { return `<rect x="-60" y="${Y(-200)}" width="1200" height="2600" fill="${c}"/>`; }
function floorJ(y, c1, c2) { const id = 'jf' + Math.round(y); return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs><rect x="-60" y="${Y(y)}" width="1200" height="1400" fill="url(#${id})"/>`; }
function glowJ(x, y, r, c, a = 1) { return `<circle cx="${x}" cy="${Y(y)}" r="${r * 3.2}" fill="${c}" opacity="${.16 * a}" filter="url(#blur20)"/><circle cx="${x}" cy="${Y(y)}" r="${r}" fill="${c}" opacity="${a}"/>`; }
function starsJ(t, n, y0, y1, seed = 0) { let s = ''; for (let k = 0; k < n; k++) s += `<circle cx="${rnd(k + seed) * 1080}" cy="${Y(y0 + rnd(k + seed + 300) * (y1 - y0))}" r="${1 + rnd(k + seed + 7) * 2}" fill="#fff" opacity="${.3 + .6 * Math.abs(Math.sin(t * 1.2 + k))}"/>`; return s; }
// six letter tiles; n = letters already shown, the n-th one (index n-1) pops in with progress p
function tiles(y, n, p, scale = 1) {
  const w = 110 * scale, g = 16 * scale, x0 = 540 - (6 * w + 5 * g) / 2; let s = '';
  for (let k = 0; k < 6; k++) { const x = x0 + k * (w + g), on = k < n - 1 ? 1 : k === n - 1 ? eo(p) : 0;
    s += `<rect x="${x}" y="${Y(y)}" width="${w}" height="${w * 1.2}" rx="${12 * scale}" fill="#1a0a2e" opacity=".7" stroke="${C.gold}" stroke-width="${3 * scale}" stroke-opacity="${.35 + .65 * on}"/>`;
    if (on > 0) s += `<rect x="${x}" y="${Y(y)}" width="${w}" height="${w * 1.2}" rx="${12 * scale}" fill="${C.gold}" opacity="${.18 * on}" filter="url(#blur8)"/><text x="${x + w / 2}" y="${Y(y) + w * .88}" text-anchor="middle" font-family="Cinzel" font-weight="700" font-size="${w * .78}" fill="${C.gold2}" opacity="${on}" transform="translate(0,${(1 - on) * 30})" filter="url(#glow)">${WORD[k]}</text>`;
    else s += `<text x="${x + w / 2}" y="${Y(y) + w * .86}" text-anchor="middle" font-family="Cinzel" font-weight="700" font-size="${w * .6}" fill="${C.gold}" opacity=".35">?</text>`; }
  return s;
}
// ---------- places ----------
SETS.fairground = function (t) { // an empty fairground at night: a big wheel, striped tents, strings of bulbs
  let s = starsJ(t, 50, 0, 700, 3) + `<g transform="translate(780,${Y(820)})"><g transform="rotate(${t * 6})">${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(k => { const a = k / 12 * Math.PI * 2; return `<line x1="0" y1="0" x2="${Math.cos(a) * 250}" y2="${Math.sin(a) * 250}" stroke="#8a6a9a" stroke-width="4"/><circle cx="${Math.cos(a) * 250}" cy="${Math.sin(a) * 250}" r="9" fill="#ffd9a0"/>`; }).join('')}<circle r="250" fill="none" stroke="#8a6a9a" stroke-width="8"/></g>`;
  for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2 + t * 6 * Math.PI / 180; s += `<rect x="${Math.cos(a) * 250 - 22}" y="${Math.sin(a) * 250}" width="44" height="34" rx="6" fill="${['#c8483e', '#e9a04a', '#7a5aa0'][k % 3]}"/>`; }
  s += `<path d="M-40,330 L0,0 L40,330" stroke="#6a4a7a" stroke-width="12" fill="none"/></g>`;
  s += floorJ(1150, '#4a2e4a', C.sky0);
  [[160, 1150, 200], [440, 1150, 160]].forEach(([x, b, w], i) => { s += `<path d="M${x - w / 2},${Y(b)} L${x - w / 2},${Y(b - 140)} L${x},${Y(b - 260)} L${x + w / 2},${Y(b - 140)} L${x + w / 2},${Y(b)}Z" fill="#e8d8c8"/>`; for (let k = 0; k < 4; k++) s += `<path d="M${x - w / 2 + k * w / 4},${Y(b - 140)} L${x},${Y(b - 260)} L${x - w / 2 + (k + .5) * w / 4},${Y(b - 140)}Z" fill="#c8483e" opacity=".85"/>`; });
  let d = 'M-60,' + Y(640); for (let k = 0; k <= 12; k++) { d += ` Q${-10 + k * 100},${Y(700)} ${40 + k * 100},${Y(640)}`; }
  s += `<path d="${d}" stroke="${INK}" stroke-width="2" fill="none"/>${[...Array(24)].map((_, k) => `<circle cx="${-35 + k * 50}" cy="${Y(660 + (k % 2) * 14)}" r="6" fill="#ffe2a0" opacity="${.5 + .5 * Math.abs(Math.sin(t * 2 + k))}"/>`).join('')}`;
  return s;
};
SETS.fairground2 = SETS.fairground;
SETS.operabox = function (t) { // a private opera box: velvet rail, gilt arch, the stage glowing far below
  let s = wallJ('#3a1a30') + `<rect x="-60" y="${Y(700)}" width="1200" height="500" fill="#2a1024"/>`;
  s += `<ellipse cx="540" cy="${Y(1100)}" rx="700" ry="160" fill="#ffd9a0" opacity=".12" filter="url(#blur20)"/>`;
  for (let r = 0; r < 3; r++) for (let k = 0; k < 8; k++) s += `<path d="M${40 + k * 140},${Y(760 + r * 90)} q50,-30 100,0 v50 h-100Z" fill="#7a2a3a" opacity="${.5 + r * .15}"/>`;
  s += `<path d="M-60,${Y(-200)} L1140,${Y(-200)} L1140,${Y(1150)} L1020,${Y(1150)} L1020,${Y(480)} Q540,${Y(260)} 60,${Y(480)} L60,${Y(1150)} L-60,${Y(1150)}Z" fill="#5a1e36"/>`;
  s += `<path d="M60,${Y(480)} Q540,${Y(260)} 1020,${Y(480)}" stroke="${C.gold}" stroke-width="12" fill="none"/><rect x="-60" y="${Y(1080)}" width="1200" height="70" rx="20" fill="#8a2a42"/><rect x="-60" y="${Y(1076)}" width="1200" height="10" fill="${C.gold}" opacity=".7"/>`;
  return s + floorJ(1150, '#4a1a30', C.sky0);
};
SETS.ballroom = function (t) { // a ballroom: chandelier, tall mirrors, a polished floor
  let s = wallJ('#4a2442');
  for (let k = 0; k < 5; k++) s += `<rect x="${20 + k * 220}" y="${Y(440)}" width="150" height="560" rx="75" fill="#6a4a6a"/><rect x="${32 + k * 220}" y="${Y(452)}" width="126" height="536" rx="63" fill="#8a7a9a" opacity=".5"/>`;
  s += `<line x1="540" y1="${Y(-100)}" x2="540" y2="${Y(330)}" stroke="${C.gold}" stroke-width="3"/>${[0, 1, 2, 3, 4, 5, 6].map(k => `<path d="M${540 + (k - 3) * 40},${Y(360)} l0,${30 + Math.abs(k - 3) * -6}" stroke="${C.gold}" stroke-width="3"/><circle cx="${540 + (k - 3) * 40}" cy="${Y(400 - Math.abs(k - 3) * 6)}" r="8" fill="#fff6d0"/>`).join('')}<path d="M400,${Y(360)} Q540,${Y(330)} 680,${Y(360)}" stroke="${C.gold}" stroke-width="5" fill="none"/>${glowJ(540, 380, 20, '#fff6d0', .5)}`;
  s += floorJ(1150, '#7a4a5a', '#2a1428');
  for (let k = 0; k < 8; k++) s += `<line x1="${540 + (k - 3.5) * 60}" y1="${Y(1150)}" x2="${540 + (k - 3.5) * 340}" y2="${Y(1920)}" stroke="#9a6a7a" stroke-width="2" opacity=".5"/>`;
  return s;
};
SETS.maze = function (t) { // a hedge maze seen from above the wall line: two paths split at a stone sundial
  let s = starsJ(t, 40, 0, 600, 13) + floorJ(780, '#3a4a3a', '#1e2a24');
  for (let r = 0; r < 6; r++) { const y = 800 + r * r * 18 + r * 40, h = 30 + r * 16; s += `<rect x="-60" y="${Y(y)}" width="${300 - r * 30}" height="${h}" fill="#2e5a3e"/><rect x="${780 + r * 30}" y="${Y(y)}" width="400" height="${h}" fill="#2e5a3e"/><rect x="-60" y="${Y(y)}" width="${300 - r * 30}" height="6" fill="#4a7a5a"/><rect x="${780 + r * 30}" y="${Y(y)}" width="400" height="6" fill="#4a7a5a"/>`; }
  s += `<path d="M540,${Y(1950)} L540,${Y(1150)} L300,${Y(900)} M540,${Y(1150)} L780,${Y(900)}" stroke="#a89a88" stroke-width="40" fill="none" opacity=".5" stroke-linecap="round"/>`;
  s += `<rect x="510" y="${Y(1080)}" width="60" height="90" fill="#8a8a9a"/><ellipse cx="540" cy="${Y(1080)}" rx="60" ry="16" fill="#aaaabb"/><path d="M540,${Y(1078)} l30,-40 l0,40Z" fill="#6a6a7a"/>`;
  return s;
};
SETS.cinema = function (t) { // a small old cinema: the screen glow, rows of red seats from behind
  let s = wallJ('#1e0e22') + `<rect x="120" y="${Y(420)}" width="840" height="440" fill="#e8e0f0" opacity="${.75 + .1 * Math.sin(t * 3)}"/><rect x="120" y="${Y(420)}" width="840" height="440" fill="none" stroke="#5a2a3a" stroke-width="16"/>`;
  s += `<path d="M120,${Y(860)} L960,${Y(860)} L1140,${Y(1200)} L-60,${Y(1200)}Z" fill="#e8e0f0" opacity=".06" filter="url(#blur20)"/>`;
  return s + floorJ(1050, '#2a1424', '#120810');
};
function seats(y, n, sc) { let s = ''; const w = 1080 / n; for (let k = 0; k < n; k++) s += `<path d="M${k * w + 6},${Y(y + 120 * sc)} L${k * w + 6},${Y(y + 20 * sc)} Q${k * w + w / 2},${Y(y - 20 * sc)} ${k * w + w - 6},${Y(y + 20 * sc)} L${k * w + w - 6},${Y(y + 120 * sc)}Z" fill="#8a2a3a" filter="url(#ppr)"/>`; return s; }
SETS.phonebooth = function (t) { // a red phone booth on a wet street at night, rain in the lamp light
  let s = wallJ('#2e1a3a');
  for (let k = 0; k < 5; k++) s += `<rect x="${-60 + k * 250}" y="${Y(400 + rnd(k) * 120)}" width="230" height="800" fill="${['#3e2650', '#46305a'][k % 2]}"/>${[0, 1, 2, 3].map(r => `<rect x="${-30 + k * 250 + (r % 2) * 100}" y="${Y(470 + rnd(k) * 120 + Math.floor(r / 2) * 140)}" width="60" height="80" fill="${rnd(k * 4 + r) > .5 ? '#ffd9a0' : '#1e1030'}" opacity=".7"/>`).join('')}`;
  s += floorJ(1150, '#3a2a4a', '#140a1e');
  for (let k = 0; k < 6; k++) s += `<rect x="${k * 180 + 30}" y="${Y(1200 + (k % 3) * 70)}" width="70" height="4" fill="#ffd9a0" opacity=".25"/>`;
  for (let k = 0; k < 70; k++) { const x = (rnd(k) * 1100 + t * 20) % 1100, y = (rnd(k + 9) * 1600 + t * 700) % 1600 + 200; s += `<line x1="${x}" y1="${Y(y)}" x2="${x - 5}" y2="${Y(y + 34)}" stroke="#d8d0ff" stroke-width="2" opacity=".3"/>`; }
  return s;
};
SETS.lookout = function (t) { // a parked car at a hilltop lookout, the city lights spread below
  let s = starsJ(t, 60, 0, 760, 23) + `<path d="M-60,${Y(820)} Q540,${Y(780)} 1140,${Y(830)} L1140,${Y(1000)} L-60,${Y(1000)}Z" fill="${C.m3}"/>`;
  for (let k = 0; k < 90; k++) s += `<circle cx="${rnd(k + 100) * 1080}" cy="${Y(840 + rnd(k + 101) * 150)}" r="${1.5 + rnd(k) * 2}" fill="${rnd(k + 3) > .5 ? '#ffd9a0' : '#f4f0ff'}" opacity=".8"/>`;
  return s + `<path d="M-60,${Y(1000)} L1140,${Y(1000)} L1140,${Y(1950)} L-60,${Y(1950)}Z" fill="#2a1a34"/>`;
};
SETS.rosewall = function (t) { // a walled rose garden at night: old brick wall, an iron gate with a padlock, climbing roses
  let s = starsJ(t, 40, 0, 500, 33) + `<rect x="-60" y="${Y(560)}" width="1200" height="600" fill="#6a3a3a" filter="url(#ppr)"/>`;
  for (let r = 0; r < 12; r++) for (let k = 0; k < 10; k++) s += `<rect x="${-60 + k * 130 + (r % 2) * 65}" y="${Y(560 + r * 50)}" width="126" height="46" fill="#7a4440" opacity=".6"/>`;
  s += `<path d="M380,${Y(1150)} L380,${Y(700)} Q540,${Y(580)} 700,${Y(700)} L700,${Y(1150)}Z" fill="#1e1028"/>${[0, 1, 2, 3, 4, 5, 6].map(k => `<line x1="${400 + k * 46}" y1="${Y(1150)}" x2="${400 + k * 46}" y2="${Y(690 - Math.sin((k + .5) / 7 * Math.PI) * 90)}" stroke="#4a3a4a" stroke-width="8"/>`).join('')}`;
  for (let k = 0; k < 22; k++) { const x = rnd(k + 40) * 1080, y = 600 + rnd(k + 41) * 400; if (x > 360 && x < 720) continue; s += `<circle cx="${x}" cy="${Y(y)}" r="${12 + rnd(k) * 8}" fill="${k % 3 ? '#e9607a' : '#f49aa8'}"/><path d="M${x - 14},${Y(y + 10)} q14,10 28,0" stroke="#3e6a4a" stroke-width="5" fill="none"/>`; }
  return s + floorJ(1150, '#3a2a3a', C.sky0);
};
SETS.swing = function (t) { // a quiet old playground at night: one swing, a slide, a lamp
  let s = starsJ(t, 60, 0, 800, 43) + `<path d="M-60,${Y(980)} Q540,${Y(940)} 1140,${Y(990)} L1140,${Y(1950)} L-60,${Y(1950)}Z" fill="${C.m2}"/>` + floorJ(1060, '#4a3a4a', C.sky0);
  s += `<path d="M780,${Y(1080)} L880,${Y(780)} L980,${Y(1080)}" stroke="#7a6a8a" stroke-width="10" fill="none"/><path d="M880,${Y(790)} L1040,${Y(1080)}" stroke="#c8483e" stroke-width="22" stroke-linecap="round"/>`;
  s += `<rect x="186" y="${Y(700)}" width="10" height="440" fill="${INK}"/>${glowJ(191, 700, 12, '#ffe2b0')}<path d="M151,${Y(720)} L231,${Y(1150)}" stroke="#ffe2b0" stroke-width="160" opacity=".05" filter="url(#blur20)"/>`;
  return s;
};
SETS.lanterns = function (t) { // a wide field at night where paper lanterns are being released
  let s = starsJ(t, 80, 0, 1000, 53) + `<path d="M-60,${Y(1000)} Q400,${Y(960)} 1140,${Y(1000)} L1140,${Y(1950)} L-60,${Y(1950)}Z" fill="${C.m2}"/>` + floorJ(1080, '#3a2e48', C.sky0);
  for (let k = 0; k < 18; k++) { const y = (1000 - ((t * 30 + rnd(k) * 900) % 900)), x = rnd(k + 5) * 1080 + Math.sin(t + k) * 14, sc = .5 + rnd(k + 6) * .6; s += `<g transform="translate(${x},${Y(y)}) scale(${sc})"><path d="M-20,-30 L20,-30 L26,20 L-26,20Z" fill="#ffc070" opacity=".9"/><circle cx="0" cy="0" r="50" fill="#ffb070" opacity=".18" filter="url(#blur8)"/></g>`; }
  return s;
};
SETS.bull = function (t) { // the night sky up close: the Bull's stars and the little Pleiades cluster
  let s = `<rect x="-60" y="${Y(-200)}" width="1200" height="2600" fill="${C.sky0}"/>` + starsJ(t, 120, 0, 1900, 63);
  return s;
};
// ---------- scenes ----------
var TAU = [[300, 900], [420, 860], [520, 820], [600, 780], [700, 700], [800, 620], [560, 700], [640, 600], [460, 760]];
var SCENES = {
  hook(u, D, t) { // at the fair the couple stands under the wheel; six empty tiles glow, waiting for a name
    return tiles(740, 0, 0, .8) + man(250, Y(905), .82, { la: 10, ra: 20, look: 8 }, t) + woman(350, Y(906), .82, { la: 20, ra: 40, look: 8 }, t);
  },
  sco(u, D, t) { // from the shadowed opera box a figure watches through little opera glasses; a scorpion glyph glints on the gilt
    let s = man(470, Y(800), .9, { la: 10, ra: 120, look: -4 }, t) + `<g transform="translate(${470 - 30},${Y(840)})"><rect x="-26" y="-10" width="22" height="20" rx="8" fill="${C.gold}"/><rect x="6" y="-10" width="22" height="20" rx="8" fill="${C.gold}"/></g>`;
    s += `<text x="540" y="${Y(370)}" text-anchor="middle" font-family="DejaVu Sans" font-size="70" fill="${C.gold}" opacity="${.5 + .5 * Math.sin(t * 2)}" filter="url(#glow)">♏&#xFE0E;</text>`;
    return s + `<rect x="-60" y="${Y(1080)}" width="1200" height="70" rx="20" fill="#8a2a42"/><rect x="-60" y="${Y(1076)}" width="1200" height="10" fill="${C.gold}" opacity=".7"/>`;
  },
  leo(u, D, t) { // in the ballroom she steps into the light, and every mirror reflects only her
    const g = eo(u / (D * .7));
    let s = `<path d="M480,${Y(-100)} L600,${Y(-100)} L720,${Y(1160)} L360,${Y(1160)}Z" fill="#fff1d6" opacity="${.12 * g}" filter="url(#blur20)"/>`;
    for (let k = 0; k < 5; k++) if (k !== 2) s += `<g opacity="${.6 * g}">${woman(95 + k * 220, Y(640), .45, { la: 20, ra: 140, look: 0 }, t)}</g>`;
    s += `<text x="540" y="${Y(420)}" text-anchor="middle" font-family="DejaVu Sans" font-size="70" fill="${C.gold}" opacity="${g}" filter="url(#glow)">♌&#xFE0E;</text>`;
    return s + woman(540, Y(905), .9, { la: 20, ra: 140, look: 0 }, t);
  },
  not(u, D, t) { // at the maze fork she pauses by the sundial; both paths are crossed out in soft coral light
    const x = eo(u / (D * .6));
    let s = `<g opacity="${x}" stroke="${C.rose}" stroke-width="8" stroke-linecap="round"><line x1="${330}" y1="${Y(880)}" x2="${410}" y2="${Y(960)}"/><line x1="${410}" y1="${Y(880)}" x2="${330}" y2="${Y(960)}"/><line x1="${670}" y1="${Y(880)}" x2="${750}" y2="${Y(960)}"/><line x1="${750}" y1="${Y(880)}" x2="${670}" y2="${Y(960)}"/></g>`;
    s += `<text x="370" y="${Y(840)}" text-anchor="middle" font-family="DejaVu Sans" font-size="40" fill="${C.gold}">♏&#xFE0E;</text><text x="710" y="${Y(840)}" text-anchor="middle" font-family="DejaVu Sans" font-size="40" fill="${C.gold}">♌&#xFE0E;</text>`;
    return s + woman(540, Y(1200), .9, { la: 15, ra: 30, look: 0 }, t);
  },
  t(u, D, t) { // at the cinema, while the film plays, a glowing little list writes itself: "smiled at: 3"
    let s = tiles(220, 1, u / .8);
    s += seats(1060, 6, 1) + `<g>${woman(400, Y(930), .8, { la: 10, ra: 10, look: -2 }, t)}${man(560, Y(925), .8, { la: 10, ra: 10, look: 2 }, t)}</g>` + seats(1150, 5, 1.2);
    const l = cl((u - 1) / 2.5);
    s += `<g opacity="${l}"><rect x="610" y="${Y(560)}" width="300" height="220" rx="14" fill="${C.cream}" filter="url(#ppr)" transform="rotate(4 760 ${Y(670)})"/>${['smiled at:', '— the waiter', '— your friend', '— a stranger'].map((w, i) => `<text x="640" y="${Y(610 + i * 46)}" font-family="Cormorant" font-style="italic" font-weight="700" font-size="${i ? 32 : 36}" fill="${i ? '#6a4a6a' : '#4a2e62'}" opacity="${cl(l * 4 - i)}" transform="rotate(4 760 ${Y(670)})">${w}</text>`).join('')}</g>`;
    return s;
  },
  a(u, D, t) { // in the phone booth in the rain she lifts the receiver; on the glass a tiny map pin already glows
    let s = tiles(220, 2, u / .8);
    s += `<g filter="url(#ppr)"><rect x="380" y="${Y(640)}" width="320" height="520" rx="10" fill="#c8302e"/><rect x="400" y="${Y(700)}" width="280" height="420" fill="#ffe9c0" opacity=".25"/>${[0, 1, 2, 3].map(r => `<line x1="400" y1="${Y(800 + r * 90)}" x2="680" y2="${Y(800 + r * 90)}" stroke="#c8302e" stroke-width="8"/>`).join('')}<line x1="540" y1="${Y(700)}" x2="540" y2="${Y(1120)}" stroke="#c8302e" stroke-width="8"/><rect x="420" y="${Y(650)}" width="240" height="34" fill="#f4f0e0"/></g><text x="540" y="${Y(677)}" text-anchor="middle" font-family="Cinzel" font-weight="700" font-size="24" fill="#c8302e">TELEPHONE</text>`;
    s += woman(540, Y(880), .8, { la: 15, ra: 140, look: 0 }, t);
    const p = eo((u - .9) / .8); s += `<g transform="translate(640,${Y(760)}) scale(${p})"><path d="M0,30 C-20,0 -20,-20 0,-24 C20,-20 20,0 0,30Z" fill="${C.rose}"/><circle cx="0" cy="-8" r="7" fill="#fff"/></g>${glowJ(640, 760, 10, C.rose, .4 * p)}`;
    return s;
  },
  u1(u, D, t) { // in the parked car at the lookout neither speaks; frost slowly creeps over the windscreen between them
    let s = tiles(220, 3, u / .8);
    s += `<g filter="url(#ppr)"><path d="M120,${Y(1150)} L180,${Y(820)} Q540,${Y(740)} 900,${Y(820)} L960,${Y(1150)}Z" fill="#2a1a34"/><path d="M200,${Y(1000)} L240,${Y(840)} Q540,${Y(780)} 840,${Y(840)} L880,${Y(1000)}Z" fill="${C.sky1}" opacity=".6"/></g>`;
    s += `<g>${woman(400, Y(870), .7, { la: 10, ra: 10, look: -6 }, t, { flip: true })}${man(680, Y(868), .7, { la: 10, ra: 10, look: 6 }, t, { flip: true })}</g>`;
    const f = eio(u / D);
    s += `<path d="M200,${Y(1000)} L240,${Y(840)} Q540,${Y(780)} 840,${Y(840)} L880,${Y(1000)}Z" fill="#e8f0ff" opacity="${.35 * f}"/>`;
    for (let k = 0; k < 10; k++) s += `<path d="M${540 + (rnd(k) - .5) * 500 * f},${Y(900 + (rnd(k + 2) - .5) * 160)} l10,-14 m-10,14 l-12,-10 m12,10 l2,16" stroke="#fff" stroke-width="2" opacity="${f}"/>`;
    s += `<rect x="120" y="${Y(1000)}" width="840" height="160" rx="20" fill="#3a2440"/><circle cx="700" cy="${Y(1060)}" r="60" fill="none" stroke="#5a4a6a" stroke-width="12"/>`;
    return s;
  },
  r(u, D, t) { // at the walled garden she turns a small gold key in the gate's padlock — to keep, not to lock out
    let s = tiles(220, 4, u / .8);
    const k = eio((u - .6) / 1.2);
    s += `<g transform="translate(540,${Y(930)})"><path d="M-40,0 a40,40 0 0,1 80,0" stroke="${C.gold}" stroke-width="12" fill="none" transform="translate(0,${-12 * k})"/><rect x="-55" y="0" width="110" height="90" rx="14" fill="${C.gold}"/><circle cx="0" cy="40" r="10" fill="#6a4a2a"/><g transform="rotate(${90 * k} 0 40)"><rect x="-4" y="40" width="8" height="60" fill="#e8c88a"/><circle cx="0" cy="110" r="16" fill="none" stroke="#e8c88a" stroke-width="7"/></g></g>`;
    s += heart(540, Y(840), 1.3, C.rose, cl((u - 2) / .6));
    return s + woman(250, Y(905), .9, { la: 15, ra: 80, look: 6 }, t);
  },
  twist(u, D, t) { // on the playground swing a small child sits alone under the lamp; a figure walks up and gives the swing a gentle push
    let s = tiles(220, 4, 1);
    const sw = Math.sin(t * 1.6) * eo((u - 2) / 1.5) * 18, w = eo((u - .8) / 2);
    s += `<rect x="300" y="${Y(760)}" width="10" height="400" fill="#7a6a8a"/><rect x="560" y="${Y(760)}" width="10" height="400" fill="#7a6a8a"/><rect x="290" y="${Y(752)}" width="290" height="12" fill="#7a6a8a"/>`;
    s += `<g transform="rotate(${sw} 435 ${Y(764)})"><line x1="400" y1="${Y(764)}" x2="400" y2="${Y(1020)}" stroke="#c8c0d8" stroke-width="3"/><line x1="470" y1="${Y(764)}" x2="470" y2="${Y(1020)}" stroke="#c8c0d8" stroke-width="3"/><rect x="390" y="${Y(1020)}" width="90" height="12" rx="4" fill="#8a5a4a"/>${person(435, Y(900), .55, { la: 30, ra: 30, look: 0 }, t, { who: 'kid' })}</g>`;
    return s + man(lerp(760, 560, w), Y(895), .85, { la: 10, ra: 70 * w, look: -4 }, t, { flip: true });
  },
  u2(u, D, t) { // in the lantern field he places a lit lantern in her hands, and stays beside her as it rises
    let s = tiles(220, 5, u / .8);
    const r = eo((u - .8) / 1.4);
    s += `<g transform="translate(470,${Y(860 - 260 * r)})"><path d="M-30,-44 L30,-44 L38,30 L-38,30Z" fill="#ffc070"/><circle r="80" fill="#ffb070" opacity=".22" filter="url(#blur8)"/></g>`;
    return s + woman(400, Y(905), .88, { la: 120 - 60 * r, ra: 30, look: 6 }, t) + man(540, Y(903), .86, { la: 40, ra: 10, look: 6 }, t);
  },
  s(u, D, t) { // close on the sky: the Bull's stars draw themselves, the Pleiades sparkle, and the final S lands
    let s = tiles(220, 6, (u - 1.2) / .8);
    const g = cl(u / 1.4); let d = '';
    TAU.slice(0, Math.ceil(g * TAU.length)).forEach(([x, y], i) => { d += (i ? ' L' : 'M') + x + ',' + Y(y + 200); s += `<circle cx="${x}" cy="${Y(y + 200)}" r="${i === 2 ? 12 : 7}" fill="${i === 2 ? '#ffb070' : '#fff'}" filter="url(#glow)"/>`; });
    s = `<path d="${d}" stroke="${C.gold}" stroke-width="3" fill="none" opacity=".7"/>` + s;
    for (let k = 0; k < 7; k++) s += `<circle cx="${820 + Math.cos(k) * 30}" cy="${Y(700 + Math.sin(k * 1.7) * 24)}" r="4" fill="#e8f0ff" opacity="${.5 + .5 * Math.sin(t * 3 + k)}" filter="url(#glow)"/>`;
    s += `<text x="540" y="${Y(1250)}" text-anchor="middle" font-family="DejaVu Sans" font-size="120" fill="${C.gold}" opacity="${cl((u - 1.6) / .6)}" filter="url(#glow)">♉&#xFE0E;</text>`;
    return s;
  },
  cta(u, D, t) { // back at the fair: the six tiles read TAURUS, the wheel lights up, the couple laugh
    return tiles(740, 6, 1, .8) + man(250, Y(905), .82, { la: 10, ra: 100, look: 8 }, t) + woman(350, Y(906), .82, { la: 100, ra: 20, look: 8 }, t);
  },
};
