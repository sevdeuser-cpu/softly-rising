// Scenes for 063 "The Hidden Drawing in Your Zodiac Symbol" (2026-12-15). Pillar 4, S5 story, question opening.
// Each sign: the old picture is drawn in the landscape, then the glyph glows over it (the drawing becomes the symbol).
// §4d new places only: a painted cave by firelight, a ram pasture on a misty slope, a bull meadow with a stone wall,
// twin pillars in a ruined desert city, a rocky tide pool, a savanna at dusk with an acacia, a wheat field under a harvest moon,
// a flat sea horizon at sunset, wind-carved dunes, a sea cliff with a goat path, a turquoise lagoon, a night writing desk.
// Y(v) = screen y -> drawing y.
var Y = v => v - LIFT;
var INK = '#24103a';
function wallG(c) { return `<rect x="-60" y="${Y(-200)}" width="1200" height="2600" fill="${c}"/>`; }
function floorG(y, c1, c2) { const id = 'gs' + Math.round(y) + c1.slice(1, 4); return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs><rect x="-60" y="${Y(y)}" width="1200" height="1400" fill="url(#${id})"/>`; }
function glowG(x, y, r, c, a = 1) { return `<circle cx="${x}" cy="${Y(y)}" r="${r * 3.2}" fill="${c}" opacity="${.16 * a}" filter="url(#blur20)"/><circle cx="${x}" cy="${Y(y)}" r="${r}" fill="${c}" opacity="${a}"/>`; }
function starsG(t, n, x0, x1, y0, y1, seed = 0) { let s = ''; for (let k = 0; k < n; k++) s += `<circle cx="${x0 + rnd(k + seed) * (x1 - x0)}" cy="${Y(y0 + rnd(k + seed + 300) * (y1 - y0))}" r="${1 + rnd(k + seed + 7) * 2}" fill="#fff" opacity="${.3 + .6 * Math.abs(Math.sin(t * 1.2 + k))}"/>`; return s; }
function topShade() { return `<defs><linearGradient id="tsh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2d1150" stop-opacity=".78"/><stop offset="1" stop-color="#2d1150" stop-opacity="0"/></linearGradient></defs><rect x="-60" y="${Y(-200)}" width="1200" height="780" fill="url(#tsh)"/>`; }
// the zodiac glyph, glowing gold, at screen x,y; p = 0..1 reveal
function glyphG(x, y, g, size, p) {
  if (p <= 0) return '';
  return `<g opacity="${p}" transform="translate(${x},${Y(y)}) scale(${.8 + .2 * eo(p)})"><text y="${size * .35}" text-anchor="middle" font-family="DejaVu Sans" font-size="${size}" fill="${C.gold2}" opacity=".35" filter="url(#blur8)">${g}&#xFE0E;</text><text y="${size * .35}" text-anchor="middle" font-family="DejaVu Sans" font-size="${size}" fill="none" stroke="${C.gold2}" stroke-width="3">${g}&#xFE0E;</text></g>`;
}
// a chalky line drawing that draws itself in (dash reveal)
function drawn(d, p, col = '#f4ead8', w = 7, op = 1) { const L = 2400; return `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="${L}" stroke-dashoffset="${L * (1 - cl(p))}" opacity="${op}"/>`; }
function T(x, y) { return `${x},${Y(y)}`; }
// ---------- places ----------
SETS.cave = function (t) { // inside a cave mouth at night: rough rock wall, a fire, stars outside the opening
  let s = wallG('#2a1430') + `<path d="M760,${Y(300)} Q920,${Y(260)} 1140,${Y(340)} L1140,${Y(1000)} L780,${Y(1000)} Q700,${Y(640)} 760,${Y(300)}Z" fill="#1a0a2e"/>` + starsG(t, 20, 790, 1080, 320, 900, 3);
  s += `<path d="M-60,${Y(140)} Q300,${Y(60)} 700,${Y(200)} Q760,${Y(260)} 760,${Y(300)} Q690,${Y(640)} 780,${Y(1000)} L-60,${Y(1000)}Z" fill="#5a3448"/>`;
  for (let k = 0; k < 9; k++) s += `<ellipse cx="${40 + rnd(k + 4) * 640}" cy="${Y(260 + rnd(k + 14) * 680)}" rx="${60 + rnd(k) * 80}" ry="${20 + rnd(k + 2) * 30}" fill="#6a4058" opacity=".55"/>`;
  s += floorG(1000, '#4a2a3a', '#1a0a20');
  const f = Math.sin(t * 9) * .12 + Math.sin(t * 5.3) * .08;
  s += `<circle cx="640" cy="${Y(1040)}" r="380" fill="#ffb070" opacity="${.12 + f * .3}" filter="url(#blur20)"/>`;
  s += `<path d="M590,${Y(1080)} l100,-20 M600,${Y(1060)} l90,30" stroke="#3a2010" stroke-width="12" stroke-linecap="round"/><path d="M640,${Y(1060)} q-36,-60 0,-${110 + f * 80} q36,60 0,${110 + f * 80}Z" fill="#ffb060"/><path d="M640,${Y(1062)} q-16,-30 0,-${60 + f * 40} q16,30 0,${60 + f * 40}Z" fill="#fff0b0"/>`;
  return s;
};
SETS.cave2 = SETS.cave; SETS.cave3 = SETS.cave;
SETS.pasture = function (t) { // a misty upland slope at dawn: far ridges, a dry-stone wall, fog bands
  let s = wallG('#d8a8b8') + glowG(820, 700, 50, '#fff0d0', .8) + `<path d="M-60,${Y(820)} Q300,${Y(720)} 600,${Y(800)} T1140,${Y(760)} L1140,${Y(1950)} L-60,${Y(1950)}Z" fill="#9a8aa8"/>`;
  s += `<rect x="-60" y="${Y(800)}" width="1200" height="70" fill="#fff" opacity=".35" filter="url(#blur20)"/><path d="M-60,${Y(960)} Q540,${Y(880)} 1140,${Y(980)} L1140,${Y(1950)} L-60,${Y(1950)}Z" fill="#8aa078"/>`;
  for (let k = 0; k < 14; k++) s += `<ellipse cx="${-30 + k * 85}" cy="${Y(1150 - Math.sin(k / 3) * 14)}" rx="44" ry="20" fill="#9a9a90"/>`;
  return s;
};
SETS.meadowbull = function (t) { // a summer meadow with wildflowers, an old oak and a wooden gate
  let s = wallG('#e8b8a0') + `<path d="M-60,${Y(940)} Q540,${Y(880)} 1140,${Y(950)} L1140,${Y(1950)} L-60,${Y(1950)}Z" fill="#7a9a5a"/>`;
  s += `<rect x="882" y="${Y(700)}" width="36" height="260" fill="#5a3a2a"/><circle cx="900" cy="${Y(660)}" r="130" fill="#5a7a4a"/><circle cx="820" cy="${Y(720)}" r="80" fill="#4a6a3a"/>`;
  for (let k = 0; k < 40; k++) s += `<circle cx="${rnd(k + 70) * 1080}" cy="${Y(980 + rnd(k + 90) * 300)}" r="5" fill="${['#ffe0f0', '#ffd27a', '#e9786a'][k % 3]}"/>`;
  s += `<g stroke="#8a6a4a" stroke-width="10"><line x1="40" y1="${Y(960)}" x2="40" y2="${Y(1060)}"/><line x1="240" y1="${Y(960)}" x2="240" y2="${Y(1060)}"/><line x1="40" y1="${Y(980)}" x2="240" y2="${Y(980)}"/><line x1="40" y1="${Y(1020)}" x2="240" y2="${Y(1020)}"/><line x1="40" y1="${Y(1060)}" x2="240" y2="${Y(980)}"/></g>`;
  return s;
};
SETS.pillars = function (t) { // a ruined city in the desert at blue hour: broken columns, sand, a crescent
  let s = wallG('#5a3a7a') + starsG(t, 25, 0, 1080, 400, 800, 31) + `<path d="M180,${Y(560)} a40,40 0 1,0 40,-50 a30,30 0 1,1 -40,50Z" fill="#fff0d0"/>`;
  s += floorG(1000, '#c89a7a', '#8a6a5a');
  [[60, 820], [1000, 860], [140, 900]].forEach(([x, y]) => s += `<rect x="${x - 26}" y="${Y(y)}" width="52" height="${1000 - y}" fill="#a88a8a"/>`);
  return s;
};
SETS.tidepool = function (t) { // a rocky shore at low tide: dark rocks, pools that mirror the sky, a far sea line
  let s = wallG('#e0a0a8') + `<rect x="-60" y="${Y(820)}" width="1200" height="120" fill="#7a8ab8"/>`;
  for (let k = 0; k < 5; k++) s += `<path d="M${((k * 260 + t * 30) % 1300) - 100},${Y(860 + k * 14)} q40,-6 80,0" stroke="#fff" stroke-width="3" fill="none" opacity=".5"/>`;
  s += floorG(930, '#6a4a5a', '#3a2a3a');
  s += `<ellipse cx="560" cy="${Y(1130)}" rx="330" ry="70" fill="#9ab0d8"/><ellipse cx="560" cy="${Y(1130)}" rx="330" ry="70" fill="#fff" opacity=".18"/>`;
  [[120, 1000, 90], [960, 1020, 110], [300, 1240, 70], [860, 1260, 80]].forEach(([x, y, r]) => s += `<ellipse cx="${x}" cy="${Y(y)}" rx="${r}" ry="${r * .55}" fill="#4a3040"/>`);
  return s;
};
SETS.savanna = function (t) { // a savanna at sunset: a huge orange sun, flat-topped acacia, tall grass swaying
  let s = wallG('#e98a6a') + glowG(540, 860, 170, '#ffd07a', .85) + floorG(950, '#b8805a', '#6a3a3a');
  s += `<rect x="826" y="${Y(760)}" width="16" height="200" fill="#3a1a2a"/><ellipse cx="830" cy="${Y(750)}" rx="170" ry="34" fill="#3a1a2a"/><ellipse cx="760" cy="${Y(770)}" rx="90" ry="20" fill="#3a1a2a"/>`;
  for (let k = 0; k < 40; k++) { const x = k * 28 - 20, w = Math.sin(t * 2 + k) * 8; s += `<path d="M${x},${Y(1000)} q${w},-40 ${w * 2},-${60 + (k % 4) * 10}" stroke="#7a3a2a" stroke-width="4" fill="none"/>`; }
  return s;
};
SETS.wheat = function (t) { // a wheat field at night under a big harvest moon
  let s = wallG('#2d1150') + starsG(t, 40, 0, 1080, 380, 800, 51) + glowG(820, 560, 90, '#ffe0a0', .95) + floorG(940, '#c8964a', '#6a4a2a');
  for (let k = 0; k < 50; k++) { const x = k * 23 - 20, w = Math.sin(t * 1.6 + k * .5) * 6; s += `<path d="M${x},${Y(1060)} q${w},-60 ${w * 2},-${110 + (k % 5) * 10}" stroke="#e8b860" stroke-width="3" fill="none"/><ellipse cx="${x + w * 2}" cy="${Y(1060 - 116 - (k % 5) * 10)}" rx="5" ry="14" fill="#f6d49a"/>`; }
  return s;
};
SETS.horizon = function (t) { // the open sea at sunset: a perfectly flat horizon, the sun half-sunk, a long jetty
  let s = wallG('#f0a888') + `<rect x="-60" y="${Y(500)}" width="1200" height="400" fill="#ffc79a" opacity=".6" filter="url(#blur20)"/>`;
  s += floorG(880, '#8a6a9a', '#3a2a5a');
  for (let k = 0; k < 9; k++) s += `<rect x="${540 - 160 + k * 20 - (k % 2) * 10}" y="${Y(900 + k * 34)}" width="${320 - k * 28}" height="6" fill="#ffc79a" opacity="${.55 - k * .05}"/>`;
  s += `<rect x="-60" y="${Y(1120)}" width="560" height="22" fill="#4a2a3a"/>`; for (let k = 0; k < 6; k++) s += `<rect x="${k * 90}" y="${Y(1120)}" width="12" height="90" fill="#4a2a3a"/>`;
  return s;
};
SETS.dunes = function (t) { // wind-carved dunes under a deep violet night, a red star low (Antares)
  let s = wallG('#24103a') + starsG(t, 60, 0, 1080, 380, 860, 71) + glowG(260, 720, 9, '#ff7a5a', 1);
  s += `<path d="M-60,${Y(900)} Q260,${Y(800)} 520,${Y(900)} T1140,${Y(880)} L1140,${Y(1950)} L-60,${Y(1950)}Z" fill="#7a4a6a"/><path d="M-60,${Y(1000)} Q400,${Y(920)} 760,${Y(1010)} T1140,${Y(990)} L1140,${Y(1950)} L-60,${Y(1950)}Z" fill="#9a5a6a"/>`;
  for (let k = 0; k < 7; k++) s += `<path d="M${k * 170 - 40},${Y(1100 + (k % 2) * 30)} q60,-14 120,0" stroke="#c88a7a" stroke-width="3" fill="none" opacity=".6"/>`;
  return s;
};
SETS.seacliff = function (t) { // a tall sea cliff: a zig-zag goat path, waves breaking far below
  let s = wallG('#c8a0d0') + `<rect x="-60" y="${Y(880)}" width="1200" height="900" fill="#5a6aa8"/>`;
  for (let k = 0; k < 8; k++) s += `<path d="M${((k * 170 + t * 40) % 1300) - 100},${Y(940 + k * 40)} q40,-8 80,0" stroke="#fff" stroke-width="3" fill="none" opacity=".5"/>`;
  s += `<path d="M560,${Y(560)} L1140,${Y(520)} L1140,${Y(1950)} L640,${Y(1950)} Q600,${Y(1300)} 660,${Y(1100)} Q580,${Y(900)} 560,${Y(560)}Z" fill="#6a4a5a"/>`;
  s += `<path d="M600,${Y(620)} L1000,${Y(700)} L640,${Y(800)} L1040,${Y(900)}" stroke="#8a6a6a" stroke-width="8" fill="none"/>`;
  return s;
};
SETS.lagoon = function (t) { // a turquoise lagoon seen from a wooden dock, palms, a pale moon
  let s = wallG('#b890c8') + glowG(220, 560, 40, '#fff8e0', .9) + `<rect x="-60" y="${Y(820)}" width="1200" height="1200" fill="#4a9aa8"/>`;
  for (let k = 0; k < 12; k++) s += `<path d="M${((k * 113 + t * 30) % 1300) - 100},${Y(860 + k * 34)} q40,-8 80,0" stroke="#e0fff8" stroke-width="3" fill="none" opacity=".45"/>`;
  s += `<path d="M960,${Y(820)} q-20,-160 20,-300" stroke="#4a2a3a" stroke-width="16" fill="none"/>` + [0, 60, 120, 180, 240].map(a => `<path d="M980,${Y(520)} q${Math.cos(a / 57) * 80},${-30 + Math.sin(a / 57) * 20} ${Math.cos(a / 57) * 150},${30}" stroke="#3a5a4a" stroke-width="14" fill="none"/>`).join('');
  s += `<rect x="-60" y="${Y(1160)}" width="520" height="30" fill="#7a4a3a"/>`;
  return s;
};
SETS.desk = function (t) { // a writing desk by a night window: lamp, notebook, ink pot, stars through the glass
  let s = wallG('#3b1462') + `<rect x="300" y="${Y(320)}" width="480" height="520" rx="12" fill="#1a0a2e" stroke="#6a3a8a" stroke-width="16"/><line x1="540" y1="${Y(320)}" x2="540" y2="${Y(840)}" stroke="#6a3a8a" stroke-width="10"/>` + starsG(t, 22, 320, 760, 340, 820, 91);
  s += `<rect x="-60" y="${Y(960)}" width="1200" height="40" fill="#6a3a3a"/><rect x="-60" y="${Y(1000)}" width="1200" height="1000" fill="#4a2440"/>`;
  s += `<circle cx="860" cy="${Y(700)}" r="300" fill="#ffd28a" opacity=".14" filter="url(#blur20)"/><path d="M800,${Y(860)} L920,${Y(860)} L890,${Y(780)} L830,${Y(780)}Z" fill="#e9786a"/><rect x="852" y="${Y(860)}" width="16" height="100" fill="#3a1a2a"/>`;
  return s;
};
['pasture', 'meadowbull', 'tidepool', 'savanna', 'horizon', 'seacliff', 'lagoon'].forEach(n => { const f = SETS[n]; SETS[n] = t => f(t) + topShade(); });
// ---------- pictures (each drawn as a chalky line, centre x,y screen) ----------
var PIC = {
  ram: (x, y) => `M${T(x - 150, y + 60)} q0,-90 120,-90 h90 q60,0 60,60 v40 M${T(x + 120, y - 30)} q50,-70 0,-110 q-40,-20 -50,20 q-6,30 24,34 M${T(x + 160, y - 20)} l60,20 l-20,50 M${T(x - 120, y + 60)} v80 M${T(x - 40, y + 60)} v80 M${T(x + 40, y + 70)} v70 M${T(x + 100, y + 70)} v70`,
  bull: (x, y) => `M${T(x - 70, y - 20)} q70,-40 140,0 q20,90 -30,150 h-80 q-50,-60 -30,-150Z M${T(x - 70, y - 20)} q-90,-10 -110,-120 M${T(x + 70, y - 20)} q90,-10 110,-120 M${T(x - 30, y + 90)} h60`,
  pillars: (x, y) => `M${T(x - 170, y - 160)} h340 M${T(x - 170, y + 180)} h340 M${T(x - 110, y - 160)} v340 M${T(x - 70, y - 160)} v340 M${T(x + 70, y - 160)} v340 M${T(x + 110, y - 160)} v340`,
  crab: (x, y) => `M${T(x - 90, y + 40)} q90,-70 180,0 q-90,70 -180,0Z M${T(x - 90, y + 20)} q-90,-40 -60,-140 q40,-10 50,40 M${T(x + 90, y + 20)} q90,-40 60,-140 q-40,-10 -50,40 M${T(x - 70, y + 70)} l-50,50 M${T(x - 30, y + 80)} l-30,60 M${T(x + 70, y + 70)} l50,50 M${T(x + 30, y + 80)} l30,60`,
  lion: (x, y) => `M${T(x - 120, y)} a60,60 0 1,1 0,1 M${T(x - 70, y + 30)} h170 q40,0 40,40 v70 M${T(x - 60, y + 30)} v110 M${T(x + 20, y + 40)} v100 M${T(x + 140, y + 70)} q70,-10 60,-90 q-6,-50 40,-40`,
  sheaf: (x, y) => `M${T(x, y + 160)} L${T(x - 60, y - 120)} M${T(x, y + 160)} L${T(x, y - 140)} M${T(x, y + 160)} L${T(x + 60, y - 120)} M${T(x - 40, y + 40)} h80 M${T(x - 80, y - 160)} q20,30 20,40 M${T(x + 80, y - 160)} q-20,30 -20,40 M${T(x, y - 190)} v50`,
  sunset: (x, y) => `M${T(x - 220, y + 60)} h440 M${T(x - 160, y + 120)} h320 M${T(x - 110, y + 60)} a110,110 0 0,1 220,0`,
  scorp: (x, y) => `M${T(x - 160, y + 80)} q-40,-30 -10,-60 M${T(x - 150, y + 90)} q-50,10 -40,50 M${T(x - 140, y + 80)} h180 q60,0 80,-40 q30,-80 -10,-140 l-24,30 M${T(x - 100, y + 80)} l-20,50 M${T(x - 40, y + 80)} l-10,50 M${T(x + 20, y + 80)} l10,50`,
  seagoat: (x, y) => `M${T(x - 160, y - 100)} q-30,-60 20,-90 M${T(x - 140, y - 100)} q20,-60 60,-70 M${T(x - 170, y - 90)} q-20,60 30,80 q60,30 120,70 q80,60 120,40 q60,-20 30,-80 l40,-20 l-30,-40 M${T(x - 120, y - 20)} l-40,90 M${T(x - 70, y)} l-20,90`,
  fish2: (x, y) => `M${T(x - 200, y - 100)} q80,-60 160,0 q-80,60 -160,0Z M${T(x - 40, y - 100)} l40,-30 v60Z M${T(x + 200, y + 100)} q-80,-60 -160,0 q80,60 160,0Z M${T(x + 40, y + 100)} l-40,-30 v60Z M${T(x - 120, y - 70)} q120,90 240,140`,
};
function picScene(set, pic, g, x, y, gx, gy, u, D, fig, col) {
  const p1 = cl(u / (D * .45)), p2 = cl((u - D * .4) / (D * .35));
  return drawn(PIC[pic](x, y), p1, col || '#fff6e8', 7, 1 - .55 * p2) + glyphG(gx, gy, g, 330, p2) + (fig || '');
}
// ---------- scenes ----------
var SCENES = {
  hook(u, D, t) { // in the firelit cave a lion is painted on the wall; its tail glows and lifts off as ♌
    const p = cl(u / (D * .4)), q = cl((u - D * .3) / (D * .4));
    return drawn(PIC.lion(330, 860), 1, '#e9a07a', 8, .85 - .5 * q) + glyphG(330, 860, '♌', 300 + q * 40, q) + woman(800, Y(800), .72, { la: 20, ra: 140, look: -10 }, t, { flip: true }) + `<circle cx="330" cy="${Y(860)}" r="${200 + p * 40}" fill="#ffb070" opacity="${.08 * p}" filter="url(#blur20)"/>`;
  },
  story(u, D, t) { // a sky-watcher points at the stars through the cave mouth and paints with a stick: dots joined into a ram
    const p = cl(u / (D * .7)); const pts = [[180, 640], [280, 600], [380, 620], [430, 700], [360, 780], [240, 760]];
    let s = ''; pts.forEach(([x, y], i) => { const a = cl(p * 6 - i); s += `<circle cx="${x}" cy="${Y(y)}" r="10" fill="${C.gold2}" opacity="${a}"/>`; if (i && a > 0) s += `<line x1="${pts[i - 1][0]}" y1="${Y(pts[i - 1][1])}" x2="${lerp(pts[i - 1][0], x, a)}" y2="${Y(lerp(pts[i - 1][1], y, a))}" stroke="#e9a07a" stroke-width="5"/>`; });
    return s + man(520, Y(820), .74, { la: 150, ra: 60, look: 10 }, t) + `<line x1="470" y1="${Y(900)}" x2="420" y2="${Y(820)}" stroke="#8a5a3a" stroke-width="6"/>`;
  },
  ari(u, D, t) { return picScene('pasture', 'ram', '♈', 540, 760, 540, 700, u, D, woman(180, Y(910), .7, { la: 20, ra: 30, look: 8 }, t)); },
  tau(u, D, t) { return picScene('meadowbull', 'bull', '♉', 540, 720, 540, 680, u, D, man(380, Y(940), .72, { la: 20, ra: 80, look: 8 }, t)); },
  gem(u, D, t) { // twin pillars of the ruined city become ♊; two small figures stand one at each pillar
    return picScene('pillars', 'pillars', '♊', 540, 760, 540, 740, u, D, woman(330, Y(985), .62, { la: 20, ra: 20, look: 8 }, t) + man(750, Y(985), .62, { la: 20, ra: 20, look: -8 }, t, { flip: true }), '#fff0d8');
  },
  can(u, D, t) { return picScene('tidepool', 'crab', '♋', 560, 780, 560, 740, u, D, woman(880, Y(970), .66, { la: 20, ra: 60, look: -10, lean: -6 }, t, { flip: true })); },
  leo(u, D, t) { return picScene('savanna', 'lion', '♌', 500, 760, 520, 720, u, D, man(160, Y(980), .64, { la: 20, ra: 20, look: 8 }, t), '#3a1a2a'); },
  twist(u, D, t) { // three answers float over the wheat: the maiden (her), a sheaf, and a question mark — then ♍ settles
    const a = cl(u / 1.2), b = cl((u - 2.2) / 1.2), c = cl((u - 4) / 1.2), g = cl((u - 5.6) / 1.2);
    return woman(200, Y(820), .74, { la: 20, ra: 140, look: 8 }, t) + `<g opacity="${a * (1 - .6 * g)}"><circle cx="200" cy="${Y(760)}" r="150" fill="none" stroke="${C.gold}" stroke-width="3" stroke-dasharray="8 10"/></g>` +
      `<g opacity="${1 - .6 * g}">${drawn(PIC.sheaf(540, 760), b, '#fff6e8', 7)}</g>` +
      `<text x="880" y="${Y(820)}" text-anchor="middle" font-family="Cinzel" font-weight="700" font-size="200" fill="#e9786a" opacity="${c * (1 - .6 * g)}">?</text>` + glyphG(540, 640, '♍', 280, g);
  },
  lib(u, D, t) { // the half-sunk sun on the flat sea becomes ♎; she sits at the end of the jetty
    const p = cl(u / (D * .5)), q = cl((u - D * .45) / (D * .35));
    return `<path d="M430,${Y(880)} a110,110 0 0,1 220,0Z" fill="#ffe0a0" opacity="${.9 - .5 * q}"/>` + drawn(PIC.sunset(540, 820), p, '#fff6e8', 6, 1 - .5 * q) + glyphG(540, 790, '♎', 320, q) + woman(300, Y(915), .7, { la: 20, ra: 20, look: 8 }, t);
  },
  sco(u, D, t) { return picScene('dunes', 'scorp', '♏', 560, 800, 560, 740, u, D, man(860, Y(990), .64, { la: 20, ra: 60, look: -8 }, t, { flip: true }), '#ffb090'); },
  cap(u, D, t) { // a goat with a fish tail on the cliff path becomes ♑
    return picScene('seacliff', 'seagoat', '♑', 380, 760, 380, 720, u, D, woman(860, Y(450), .6, { la: 20, ra: 120, look: -8 }, t, { flip: true }));
  },
  pis(u, D, t) { // two fish swimming apart, tied by a cord, become ♓; he sits on the dock
    return picScene('lagoon', 'fish2', '♓', 540, 840, 540, 800, u, D, man(220, Y(940), .7, { la: 20, ra: 20, look: 8 }, t), '#fff8f0');
  },
  feel(u, D, t) { // at her desk she writes her sign in a notebook; the twelve glyphs drift up past the window
    const p = cl(u / (D * .7)); const gl = ['♈', '♉', '♊', '♋', '♌', '♍', '♎', '♏', '♐', '♑', '♒', '♓'];
    let s = gl.map((g, i) => { const y = 860 - ((t * 40 + i * 70) % 560); return `<text x="${360 + (i % 4) * 120}" y="${Y(y)}" text-anchor="middle" font-family="DejaVu Sans" font-size="52" fill="${C.gold2}" opacity="${.25 + .6 * p}">${g}&#xFE0E;</text>`; }).join('');
    return s + woman(250, Y(800), .78, { la: 70, ra: 20, look: 10, lean: 6 }, t) + `<rect x="420" y="${Y(930)}" width="240" height="30" rx="4" fill="#f4ead8" transform="rotate(-4 540 ${Y(945)})"/><text x="540" y="${Y(955)}" text-anchor="middle" font-family="DejaVu Sans" font-size="28" fill="${INK}" opacity="${p}">♌&#xFE0E;</text><circle cx="700" cy="${Y(946)}" r="18" fill="#1a0a2e"/>`;
  },
  cta(u, D, t) { return SCENES.hook(u, D, t); },
};
// ---------- added: Sagittarius + Aquarius ----------
SETS.canyon = function (t) { // a red-rock canyon at dusk: layered walls, a narrow river far below, first stars
  let s = wallG('#4a2a6a') + starsG(t, 30, 0, 1080, 380, 700, 111) + glowG(540, 760, 30, '#ffe0b0', .6);
  s += `<path d="M-60,${Y(600)} L260,${Y(640)} L320,${Y(1950)} L-60,${Y(1950)}Z" fill="#a85a5a"/><path d="M1140,${Y(580)} L800,${Y(620)} L740,${Y(1950)} L1140,${Y(1950)}Z" fill="#a85a5a"/>`;
  for (let k = 0; k < 5; k++) s += `<line x1="-60" y1="${Y(700 + k * 70)}" x2="${280 + k * 6}" y2="${Y(700 + k * 70)}" stroke="#7a3a4a" stroke-width="6"/><line x1="${780 - k * 6}" y1="${Y(680 + k * 70)}" x2="1140" y2="${Y(680 + k * 70)}" stroke="#7a3a4a" stroke-width="6"/>`;
  return s + `<path d="M440,${Y(1950)} Q520,${Y(1200)} 540,${Y(900)} Q560,${Y(1200)} 640,${Y(1950)}Z" fill="#6a8ab8" opacity=".7"/>` + floorG(1040, '#8a4a5a', '#4a2a3a');
};
SETS.waterfall = function (t) { // a fern grotto: a thin waterfall into a round pool, mist, moss stones
  let s = wallG('#3a4a5a') + `<rect x="-60" y="${Y(-200)}" width="1200" height="2600" fill="#4a3a6a" opacity=".6"/>`;
  for (let k = 0; k < 7; k++) s += `<circle cx="${k * 170}" cy="${Y(420 + (k % 2) * 60)}" r="${140}" fill="#3a5a4a" opacity=".8"/>`;
  s += `<rect x="760" y="${Y(400)}" width="70" height="620" fill="#c8e0f0" opacity=".8"/>`;
  for (let k = 0; k < 8; k++) s += `<line x1="${768 + k * 8}" y1="${Y(400 + (t * 300 + k * 90) % 600)}" x2="${768 + k * 8}" y2="${Y(440 + (t * 300 + k * 90) % 600)}" stroke="#fff" stroke-width="3" opacity=".7"/>`;
  s += floorG(1000, '#3a4a3a', '#1a2a2a') + `<ellipse cx="700" cy="${Y(1080)}" rx="360" ry="80" fill="#5a9ab0"/><ellipse cx="795" cy="${Y(1030)}" rx="140" ry="40" fill="#fff" opacity=".35" filter="url(#blur8)"/>`;
  return s + topShade();
};
PIC.arrow = (x, y) => `M${T(x - 170, y + 170)} L${T(x + 150, y - 150)} M${T(x + 150, y - 150)} l-90,6 M${T(x + 150, y - 150)} l-6,90 M${T(x - 40, y - 40)} l90,90 M${T(x - 170, y + 170)} l-20,-40 M${T(x - 170, y + 170)} l40,20`;
PIC.waves = (x, y) => `M${T(x - 60, y - 240)} q30,-50 80,-40 v60 q-50,30 -80,-20Z M${T(x - 200, y - 20)} l50,-40 l50,40 l50,-40 l50,40 l50,-40 l50,40 l50,-40 l50,40 M${T(x - 200, y + 70)} l50,-40 l50,40 l50,-40 l50,40 l50,-40 l50,40 l50,-40 l50,40`;
SCENES.sag = function (u, D, t) { return picScene('canyon', 'arrow', '♐', 540, 760, 540, 720, u, D, woman(170, Y(840), .64, { la: 120, ra: 160, look: 8 }, t), '#fff0d8'); };
SCENES.aqu = function (u, D, t) { return picScene('waterfall', 'waves', '♒', 420, 820, 420, 760, u, D, man(180, Y(985), .64, { la: 20, ra: 40, look: 8 }, t), '#e8f6ff'); };
