// Scenes for 048 "The New Moon Night, Step by Step" (2026-12-08). §4d: new places only — desert dunes, night highway, kitchen, drawer
// close-up, lighthouse, campsite, tent inside, hot-air balloon, water mill, post box corner, vineyard, library. Y(v) = screen y -> drawing y.
var Y = v => v - LIFT;
var INK = '#24103a';
function wallN(c) { return `<rect x="-60" y="${Y(-200)}" width="1200" height="2600" fill="${c}"/>`; }
function floorN(y, c1, c2) { const id = 'nf' + Math.round(y); return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs><rect x="-60" y="${Y(y)}" width="1200" height="1400" fill="url(#${id})"/>`; }
function glowN(x, y, r, c, a = 1) { return `<circle cx="${x}" cy="${Y(y)}" r="${r * 3.2}" fill="${c}" opacity="${.16 * a}" filter="url(#blur20)"/><circle cx="${x}" cy="${Y(y)}" r="${r}" fill="${c}" opacity="${a}"/>`; }
function crescent(x, y, r, k, a = 1) { // k: 1 = thin waning sliver, 0 = gone; the dark disc is the sky colour
  return `<g opacity="${a}"><circle cx="${x}" cy="${Y(y)}" r="${r * 2.4}" fill="#e8e0ff" opacity="${.1 * k}" filter="url(#blur20)"/><circle cx="${x}" cy="${Y(y)}" r="${r}" fill="#f4f0e0" opacity="${k}"/><circle cx="${x + r * (.35 + .6 * (1 - k))}" cy="${Y(y)}" r="${r}" fill="${C.sky0}"/><circle cx="${x}" cy="${Y(y)}" r="${r}" fill="none" stroke="#e8e0ff" stroke-width="2" opacity="${.25 * (1 - k)}"/></g>`;
}
function stars(t, n, y0, y1, seed = 0) { let s = ''; for (let k = 0; k < n; k++) s += `<circle cx="${rnd(k + seed) * 1080}" cy="${Y(y0 + rnd(k + seed + 300) * (y1 - y0))}" r="${1 + rnd(k + seed + 7) * 2.2}" fill="#fff" opacity="${.3 + .6 * Math.abs(Math.sin(t * 1.3 + k))}"/>`; return s; }
function fireflies(t, n, y0, y1) { let s = ''; for (let k = 0; k < n; k++) s += `<circle cx="${(rnd(k + 70) * 1080 + Math.sin(t * .7 + k) * 40)}" cy="${Y(y0 + rnd(k + 71) * (y1 - y0) + Math.cos(t * .9 + k) * 20)}" r="4" fill="#f4f0a0" opacity="${.3 + .6 * Math.abs(Math.sin(t * 2 + k * 3))}" filter="url(#glow)"/>`; return s; }
var SAG = '♐&#xFE0E;';
// ---------- places ----------
SETS.dunes = function (t) { // a desert at night: soft dunes layered to the horizon
  let s = stars(t, 70, 0, 900, 11);
  [[900, C.m1, 1], [990, C.m2, .9], [1090, '#5a3a6a', .8]].forEach(([y, c], i) => s += `<path d="M-60,${Y(y)} Q${180 + i * 90},${Y(y - 90 + i * 20)} ${420 + i * 60},${Y(y - 10)} T${900 - i * 40},${Y(y - 40)} T1140,${Y(y - 20)} L1140,${Y(1950)} L-60,${Y(1950)}Z" fill="${c}"/>`);
  s += `<path d="M-60,${Y(1180)} Q400,${Y(1080)} 760,${Y(1150)} T1140,${Y(1120)} L1140,${Y(1950)} L-60,${Y(1950)}Z" fill="#6e4a72"/>`;
  for (let k = 0; k < 6; k++) s += `<path d="M${100 + k * 170},${Y(1240 + (k % 2) * 40)} q50,-12 100,0" stroke="#8a6488" stroke-width="3" fill="none" opacity=".6"/>`;
  return s;
};
SETS.dunes2 = SETS.dunes;
SETS.highway = function (t) { // a straight desert highway running to a vanishing point, a road sign
  let s = stars(t, 60, 0, 900, 21) + `<path d="M-60,${Y(960)} L1140,${Y(960)} L1140,${Y(1950)} L-60,${Y(1950)}Z" fill="${C.m2}"/>`;
  s += `<path d="M520,${Y(960)} L560,${Y(960)} L1000,${Y(1950)} L80,${Y(1950)}Z" fill="#2e1e3a"/>`;
  for (let k = 0; k < 8; k++) { const q = ((k / 8 + t * .12) % 1), y = 960 + q * q * 990, w = 3 + q * 14, h = 8 + q * 70; s += `<rect x="${540 - w / 2}" y="${Y(y)}" width="${w}" height="${h}" fill="${C.gold}" opacity=".8"/>`; }
  s += `<rect x="806" y="${Y(780)}" width="10" height="260" fill="${INK}"/><rect x="740" y="${Y(720)}" width="150" height="100" rx="8" fill="#3e6a4a"/><rect x="746" y="${Y(726)}" width="138" height="88" rx="6" fill="none" stroke="#e8f0e0" stroke-width="3"/><text x="815" y="${Y(788)}" text-anchor="middle" font-family="DejaVu Sans" font-size="54" fill="#f4f0e0">${SAG}</text>`;
  return s;
};
SETS.kitchen = function (t) { // a small kitchen at night: one hanging bulb, a cluttered counter, a window with stars
  let s = wallN('#4a2c50') + `<rect x="620" y="${Y(470)}" width="320" height="300" fill="${C.sky0}"/>` + stars(t, 16, 480, 760, 31).replace(/cx="(\d+(\.\d+)?)"/g, (m, v) => `cx="${630 + (+v) * .28}"`);
  s += `<rect x="610" y="${Y(460)}" width="340" height="320" fill="none" stroke="#7a5a6a" stroke-width="16"/><line x1="780" y1="${Y(470)}" x2="780" y2="${Y(770)}" stroke="#7a5a6a" stroke-width="8"/>`;
  for (let k = 0; k < 3; k++) s += `<rect x="${110 + k * 160}" y="${Y(440)}" width="140" height="200" rx="6" fill="#6a4a5a" filter="url(#ppr)"/><circle cx="${230 + k * 160}" cy="${Y(540)}" r="5" fill="${C.gold}"/>`;
  s += `<rect x="-60" y="${Y(950)}" width="1200" height="30" fill="#9a7a6a" filter="url(#ppr)"/><rect x="-60" y="${Y(980)}" width="1200" height="170" fill="#6a4a5a"/>`;
  for (let k = 0; k < 5; k++) s += `<rect x="${30 + k * 220}" y="${Y(1000)}" width="190" height="60" rx="4" fill="#7a5a6a" stroke="${INK}" stroke-width="2"/><rect x="${105 + k * 220}" y="${Y(1024)}" width="40" height="8" rx="4" fill="${C.gold}"/>`;
  return s + floorN(1150, '#5a3a5a', C.sky0);
};
SETS.drawer = function (t) { // close-up: an open drawer seen from above, wood grain, warm light
  let s = wallN('#3a2440');
  s += `<rect x="140" y="${Y(560)}" width="800" height="640" rx="14" fill="#8a5a4a" filter="url(#ppr)"/><rect x="180" y="${Y(600)}" width="720" height="560" rx="8" fill="#5a3630"/>`;
  for (let k = 0; k < 9; k++) s += `<path d="M180,${Y(630 + k * 60)} q360,${(k % 2 ? 14 : -14)} 720,0" stroke="#4a2a26" stroke-width="2" fill="none" opacity=".6"/>`;
  s += `<rect x="140" y="${Y(1200)}" width="800" height="70" rx="10" fill="#9a6a52"/><rect x="480" y="${Y(1222)}" width="120" height="20" rx="10" fill="${C.gold}"/>`;
  return s;
};
SETS.lighthouse = function (t) { // a lighthouse on black rocks, its lamp dark tonight, no moon over the sea
  let s = stars(t, 90, 0, 950, 41) + `<rect x="-60" y="${Y(950)}" width="1200" height="400" fill="${C.sky1}"/>`;
  for (let k = 0; k < 10; k++) s += `<path d="M${(k * 131 + t * 18) % 1200 - 60},${Y(980 + k * 22)} q30,-5 60,0" stroke="#c8c0e0" stroke-width="2" fill="none" opacity=".25"/>`;
  s += `<path d="M560,${Y(1200)} Q640,${Y(1050)} 760,${Y(1060)} Q900,${Y(1020)} 1140,${Y(1100)} L1140,${Y(1950)} L560,${Y(1950)}Z" fill="#2a1a36"/>`;
  s += `<path d="M770,${Y(1060)} L800,${Y(640)} L880,${Y(640)} L910,${Y(1060)}Z" fill="#e8e0f0"/>${[0, 1, 2].map(k => `<path d="M${776 + k * 4},${Y(960 - k * 120)} L${904 - k * 4},${Y(960 - k * 120)} L${900 - k * 4},${Y(910 - k * 120)} L${780 + k * 4},${Y(910 - k * 120)}Z" fill="${C.rose}"/>`).join('')}`;
  s += `<rect x="790" y="${Y(600)}" width="100" height="44" fill="#3a2a4a"/><path d="M780,${Y(600)} L840,${Y(550)} L900,${Y(600)}Z" fill="${INK}"/><rect x="784" y="${Y(640)}" width="112" height="10" fill="${INK}"/>`;
  return s + `<rect x="-60" y="${Y(1200)}" width="640" height="760" fill="#3a2a46"/>`;
};
SETS.camp = function (t) { // a campsite in a clearing: a hammock between two trees, a small fire, the Milky Way
  let s = `<path d="M-60,${Y(-100)} Q540,${Y(400)} 1140,${Y(200)}" stroke="#e8e0ff" stroke-width="140" fill="none" opacity=".08" filter="url(#blur20)"/>` + stars(t, 110, 0, 950, 51);
  s += `<path d="M-60,${Y(960)} Q300,${Y(900)} 600,${Y(950)} T1140,${Y(930)} L1140,${Y(1950)} L-60,${Y(1950)}Z" fill="${C.m3}"/>` + floorN(1000, '#3a3a4a', C.sky0);
  [[160, 1080], [920, 1080]].forEach(([x, b]) => s += `<rect x="${x - 14}" y="${Y(b - 420)}" width="28" height="420" fill="#4a3040"/>${[0, 1, 2, 3].map(k => `<path d="M${x},${Y(b - 600 + k * 70)} l-${110 - k * 15},${110} h${220 - k * 30}Z" fill="#2e4a3e"/>`).join('')}`);
  return s;
};
SETS.tent = function (t) { // inside a canvas tent: sloping walls, a lantern hanging from the ridge, an open flap to the stars
  let s = wallN('#5a4a3a') + `<path d="M-60,${Y(1150)} L540,${Y(260)} L1140,${Y(1150)}Z" fill="#c9a87a"/><path d="M540,${Y(260)} L540,${Y(1150)}" stroke="#9a7a52" stroke-width="6"/>`;
  s += `<path d="M640,${Y(1150)} L540,${Y(500)} L800,${Y(1150)}Z" fill="${C.sky0}"/>` + `<g>${[0, 1, 2, 3, 4, 5].map(k => `<circle cx="${600 + k * 25}" cy="${Y(820 + (k % 3) * 90)}" r="2.5" fill="#fff"/>`).join('')}</g>`;
  s += `<line x1="380" y1="${Y(470)}" x2="380" y2="${Y(560)}" stroke="${INK}" stroke-width="3"/><rect x="360" y="${Y(560)}" width="40" height="60" rx="8" fill="${C.gold}" opacity=".9"/>${glowN(380, 590, 12, '#ffe2b0')}`;
  return s + floorN(1150, '#7a5a3a', '#3a2a2a');
};
SETS.balloon = function (t) { // high above clouds in a hot-air balloon basket at night, the world tiny below
  let s = stars(t, 80, 0, 1100, 61);
  for (let k = 0; k < 7; k++) s += `<ellipse cx="${rnd(k + 80) * 1080}" cy="${Y(1200 + k * 60)}" rx="${260 + rnd(k) * 200}" ry="60" fill="#e8e0ff" opacity="${.12 + k * .02}" filter="url(#blur8)"/>`;
  return s;
};
SETS.mill = function (t) { // an old water mill by a stream at night: stone house, big wooden wheel
  let s = stars(t, 50, 0, 700, 71) + `<path d="M-60,${Y(880)} Q500,${Y(820)} 1140,${Y(870)} L1140,${Y(1950)} L-60,${Y(1950)}Z" fill="${C.m2}"/>`;
  s += `<rect x="120" y="${Y(640)}" width="440" height="440" fill="#6a5a72" filter="url(#ppr)"/><path d="M90,${Y(650)} L340,${Y(470)} L590,${Y(650)}Z" fill="#4a2e46"/><rect x="200" y="${Y(760)}" width="80" height="110" fill="#ffd9a0" opacity=".8"/><rect x="400" y="${Y(760)}" width="80" height="110" fill="#2a1840"/>`;
  s += `<path d="M-60,${Y(1080)} Q540,${Y(1050)} 1140,${Y(1090)} L1140,${Y(1200)} L-60,${Y(1200)}Z" fill="${C.sky2}" opacity=".7"/>`;
  return s + floorN(1200, '#3e3050', C.sky0);
};
SETS.postbox = function (t) { // a quiet street corner at night: a post box under a lamp, a bench, shop shutters
  let s = wallN('#3e2850');
  for (let k = 0; k < 4; k++) { const x = -60 + k * 300; s += `<rect x="${x}" y="${Y(500)}" width="290" height="600" fill="${['#4a3060', '#523868'][k % 2]}"/><rect x="${x + 30}" y="${Y(800)}" width="230" height="250" fill="#2a1a3a"/>${[0, 1, 2, 3, 4, 5].map(r => `<line x1="${x + 30}" y1="${Y(810 + r * 40)}" x2="${x + 260}" y2="${Y(810 + r * 40)}" stroke="#4a3a5a" stroke-width="3"/>`).join('')}<rect x="${x + 40}" y="${Y(560)}" width="210" height="160" fill="${rnd(k + 5) > .5 ? '#ffd9a0' : '#2a1840'}" opacity=".7"/>`; }
  s += floorN(1100, '#5a4a6a', C.sky0) + `<rect x="760" y="${Y(560)}" width="10" height="560" fill="${INK}"/>${glowN(765, 560, 14, '#ffe2b0')}`;
  return s;
};
SETS.vineyard = function (t) { // rows of vines running over hills under a full moon
  let s = stars(t, 50, 0, 700, 81) + `<path d="M-60,${Y(860)} Q300,${Y(780)} 640,${Y(840)} T1140,${Y(820)} L1140,${Y(1950)} L-60,${Y(1950)}Z" fill="${C.m2}"/>`;
  for (let r = 0; r < 7; r++) { const y = 900 + r * r * 22 + r * 30; s += `<path d="M-60,${Y(y)} Q540,${Y(y - 40 + r * 4)} 1140,${Y(y)}" stroke="#3e5a3e" stroke-width="${10 + r * 6}" fill="none" stroke-linecap="round"/>`; }
  return s;
};
SETS.library = function (t) { // an old library: tall shelves, a green reading lamp, a ladder
  let s = wallN('#3a2236');
  for (let c = 0; c < 4; c++) { const x = -60 + c * 300; s += `<rect x="${x}" y="${Y(300)}" width="280" height="780" fill="#5a3a3a"/>`;
    for (let r = 0; r < 6; r++) { s += `<rect x="${x}" y="${Y(420 + r * 120)}" width="280" height="12" fill="#7a5040"/>`; for (let b = 0; b < 11; b++) { const h = 70 + rnd(c * 99 + r * 11 + b) * 30; s += `<rect x="${x + 10 + b * 24}" y="${Y(420 + r * 120 - h)}" width="20" height="${h}" fill="${['#8a3a4a', '#3e5a6a', '#c9a060', '#5a4a7a', '#7a6a4a'][(b + r + c) % 5]}" opacity=".85"/>`; } } }
  s += `<path d="M880,${Y(300)} L820,${Y(1150)} M960,${Y(300)} L900,${Y(1150)}" stroke="#9a6a4a" stroke-width="10"/>${[0, 1, 2, 3, 4, 5, 6].map(k => `<line x1="${876 - k * 8}" y1="${Y(380 + k * 110)}" x2="${956 - k * 8}" y2="${Y(380 + k * 110)}" stroke="#9a6a4a" stroke-width="8"/>`).join('')}`;
  return s + floorN(1150, '#4a2e3a', C.sky0);
};
// ---------- scenes ----------
var SCENES = {
  hook(u, D, t) { // on the dunes she watches the last thin crescent fade until the sky is only stars
    const k = 1 - eio((u - .6) / (D * .7));
    return crescent(820, 800, 55, k, 1) + woman(420, Y(888), .8, { la: 15, ra: 60, look: 10 }, t) + man(320, Y(895), .78, { la: 10, ra: 10, look: 10 }, t);
  },
  road(u, D, t) { // the couple walk down the empty highway; the archer's arrow streaks across the sky ahead
    const a = cl((u - .8) / 3);
    let s = `<path d="M${120 + 700 * a},${Y(420 - 140 * a)} l-150,50" stroke="${C.gold}" stroke-width="5" stroke-linecap="round" opacity="${Math.sin(a * Math.PI)}" filter="url(#glow)"/><path d="M${120 + 700 * a},${Y(420 - 140 * a)} l-26,-6 l8,22Z" fill="${C.gold}" opacity="${Math.sin(a * Math.PI)}"/>`;
    const w = u * 10;
    return s + man(470, Y(1060 - 6 * Math.abs(Math.sin(w))), .55, { la: 20 * Math.sin(w), ra: -20 * Math.sin(w), look: 0 }, t) + woman(560, Y(1062 - 6 * Math.abs(Math.cos(w))), .55, { la: -20 * Math.sin(w), ra: 20 * Math.sin(w), look: 0 }, t);
  },
  k1(u, D, t) { // in the kitchen she lifts the clutter off one corner of the counter: a clear, glowing space appears
    const c = eio((u - .4) / (D * .6));
    let s = '';
    [[700, 0], [760, 1], [820, 2], [880, 0], [740, 2]].forEach(([x, k], i) => { const dy = c * (120 + i * 30), dx = c * (200 + i * 40); s += `<rect x="${x + dx}" y="${Y(950 - 40 - (i % 2) * 30) + dy}" width="${50 + k * 10}" height="${40 + (i % 2) * 30}" rx="4" fill="${['#c9a08a', '#a89ac8', '#e6c9a0'][k]}" stroke="${INK}" stroke-width="2" opacity="${1 - c}"/>`; });
    s += `<rect x="680" y="${Y(948)}" width="240" height="6" fill="#fff6d0" opacity="${c}" filter="url(#glow)"/><ellipse cx="800" cy="${Y(940)}" rx="${130 * c}" ry="30" fill="#fff6d0" opacity="${.2 * c}" filter="url(#blur8)"/>`;
    return s + woman(470, Y(705), .9, { la: 20, ra: 80 + 30 * Math.sin(u * 2), look: 6 }, t);
  },
  k2(u, D, t) { // the empty drawer fills with soft starlight, like something is about to land
    const q = eo(u / (D * .8));
    let s = '';
    for (let k = 0; k < 24; k++) { const x = 220 + rnd(k + 400) * 640, y0 = 300 + rnd(k + 401) * 300, y = lerp(y0, 650 + rnd(k + 402) * 480, q); s += `<circle cx="${x}" cy="${Y(y)}" r="${3 + rnd(k) * 4}" fill="#fff6d0" opacity="${.4 + .6 * q}" filter="url(#glow)"/>`; }
    return s + `<rect x="180" y="${Y(600)}" width="720" height="560" fill="#ffe9b0" opacity="${.12 * q}" filter="url(#blur20)"/>`;
  },
  d1(u, D, t) { // the lighthouse stands dark; the last glow drains out of the sky — a moonless night
    const f = eo(u / D);
    return `<circle cx="300" cy="${Y(500)}" r="200" fill="#e8e0ff" opacity="${.12 * (1 - f)}" filter="url(#blur20)"/>` + woman(280, Y(1012), .75, { la: 10, ra: 10, look: 4 }, t) + `<rect x="-60" y="${Y(-200)}" width="1200" height="2400" fill="${C.sky0}" opacity="${.25 * f}"/>`;
  },
  d2(u, D, t) { // at the campsite she lies in the hammock; the fire crackles, and a quiet thought glows above her
    const sw = Math.sin(t * 1.2) * 10, q = cl((u - .8) / 1.2);
    let s = `<path d="M160,${Y(840)} Q540,${Y(960 + sw)} 920,${Y(840)}" stroke="#c9a08a" stroke-width="8" fill="none"/><path d="M300,${Y(900 + sw * .6)} Q540,${Y(990 + sw)} 780,${Y(900 + sw * .6)}" stroke="#e6c9a0" stroke-width="40" fill="none" stroke-linecap="round"/>`;
    s += `<g transform="translate(560,${Y(880 + sw)}) rotate(-84)">${woman(0, 0, .6, { la: 10, ra: 10, look: 0 }, t)}</g>`;
    s += `<g transform="translate(540,${Y(1180)})">${[0, 1, 2].map(k => `<path d="M${-20 + k * 20},0 q${-10 + 5 * Math.sin(t * 8 + k)},-40 0,-${60 + 10 * Math.sin(t * 6 + k)} q10,30 10,60Z" fill="${['#ff8f5a', '#ffc94a', '#ff6a3a'][k]}"/>`).join('')}<rect x="-40" y="0" width="80" height="12" rx="6" fill="#5a3a2a"/></g>${glowN(540, 1160, 18, '#ffb070', .6)}`;
    s += `<g opacity="${q}"><text x="690" y="${Y(670)}" text-anchor="middle" font-size="90" fill="${C.gold}" filter="url(#glow)">✦</text><circle cx="640" cy="${Y(740)}" r="12" fill="#fff6d0" opacity=".7"/><circle cx="615" cy="${Y(790)}" r="7" fill="#fff6d0" opacity=".6"/></g>`;
    return s + fireflies(t, 10, 700, 1100);
  },
  d3(u, D, t) { // in the tent, by lantern light, "I am" is written in a notebook; "I hope" is crossed out first
    const a = cl((u - .3) / .8), b = cl((u - 1.4) / 1.2);
    let s = `<g transform="rotate(-3 540 ${Y(1050)})"><rect x="280" y="${Y(930)}" width="520" height="300" rx="6" fill="${C.cream}" filter="url(#ppr)"/><line x1="540" y1="${Y(930)}" x2="540" y2="${Y(1230)}" stroke="#d8c8b0" stroke-width="3"/>`;
    s += `<text x="410" y="${Y(1040)}" text-anchor="middle" font-family="Cormorant" font-style="italic" font-weight="600" font-size="54" fill="#6a5a6a" opacity="${a}">I hope</text><line x1="330" y1="${Y(1025)}" x2="${330 + 160 * b}" y2="${Y(1025)}" stroke="${C.rose}" stroke-width="5"/>`;
    s += `<text x="670" y="${Y(1130)}" text-anchor="middle" font-family="Cormorant" font-style="italic" font-weight="700" font-size="72" fill="#4a2e62" opacity="${cl((u - 1.9) / .8)}">I am</text></g>`;
    return s + woman(160, Y(870), .85, { la: 15, ra: 90, look: 6 }, t);
  },
  d4(u, D, t) { // she rises in a balloon over the clouds, arms open; the archer's constellation draws itself beside her
    const y = 760 - 60 * eo(u / D), sw = Math.sin(t) * 6;
    let s = `<g transform="translate(${540 + sw},${Y(y)})"><path d="M-150,0 C-170,-250 170,-250 150,0 C140,60 50,110 40,130 L-40,130 C-50,110 -140,60 -150,0Z" fill="${C.rose}" filter="url(#ppr)"/>${[-90, -30, 30, 90].map(x => `<path d="M${x * .2},-200 Q${x},-60 ${x * .3},120" stroke="#ffd2b0" stroke-width="10" fill="none" opacity=".6"/>`).join('')}<line x1="-40" y1="130" x2="-50" y2="250" stroke="${INK}" stroke-width="3"/><line x1="40" y1="130" x2="50" y2="250" stroke="${INK}" stroke-width="3"/>${glowN(0, 0, 0, '#000', 0)}</g>`;
    s += woman(540 + sw, Y(y + 165), .45, { la: 150, ra: 150, look: 0 }, t);
    s += `<g transform="translate(${540 + sw},${Y(y + 250)})"><rect x="-60" y="0" width="120" height="70" rx="8" fill="#9a6a4a" filter="url(#ppr)"/></g><circle cx="${540 + sw}" cy="${Y(y + 120)}" r="22" fill="#ffc94a" opacity=".6" filter="url(#glow)"/>`;
    const P = [[180, 420], [260, 520], [330, 470], [300, 600], [400, 640], [200, 640]], a = cl((u - .6) / 2.4);
    let d = ''; P.forEach(([x, yy], i) => { if (a * P.length > i) { d += (d ? ' L' : 'M') + (x + 600) + ',' + Y(yy); s += `<circle cx="${x + 600}" cy="${Y(yy)}" r="6" fill="#fff"/>`; } });
    return s + `<path d="${d}" stroke="${C.gold}" stroke-width="3" fill="none" opacity=".8"/><text x="880" y="${Y(760)}" text-anchor="middle" font-family="DejaVu Sans" font-size="60" fill="${C.gold}" opacity="${a}" filter="url(#glow)">${SAG}</text>`;
  },
  s1(u, D, t) { // the old water wheel, still for months, creaks and starts to turn; Saturn's ring glows above
    const sp = eio((u - .8) / 2.2), ang = sp * u * 40;
    let s = planet('saturn', 820, 430, 50, .95, t);
    s += `<g transform="translate(640,${Y(940)}) rotate(${ang})" filter="url(#ppr)"><circle r="170" fill="none" stroke="#8a5a4a" stroke-width="22"/><circle r="40" fill="#6a3f36"/>${[0, 1, 2, 3, 4, 5, 6, 7].map(k => `<g transform="rotate(${k * 45})"><rect x="-6" y="-170" width="12" height="170" fill="#7a4a3a"/><rect x="-26" y="-200" width="52" height="34" fill="#9a6a52"/></g>`).join('')}</g>`;
    for (let k = 0; k < 8; k++) { const ph = (u * 1.4 + k / 8) % 1; s += `<circle cx="${780 + ph * 40}" cy="${Y(1000 + ph * 120)}" r="${5}" fill="#e8e0ff" opacity="${sp * (1 - ph)}"/>`; }
    return s + woman(300, Y(870), .8, { la: 15, ra: 50, look: 6 }, t);
  },
  s2(u, D, t) { // at the post box she drops a letter in; a paper bird lifts from the slot and flies off over the roofs
    const d = eo((u - .3) / .9), f = eio((u - 1.4) / 2.5);
    let s = `<g filter="url(#ppr)"><rect x="540" y="${Y(900)}" width="120" height="240" rx="50" fill="#c8483e"/><rect x="540" y="${Y(900)}" width="120" height="70" rx="50" fill="#d8584e"/><rect x="560" y="${Y(990)}" width="80" height="12" rx="6" fill="${INK}"/></g>`;
    if (d < 1) s += `<rect x="565" y="${Y(940 + 60 * d)}" width="70" height="44" fill="${C.cream}" stroke="#c8b8a0" stroke-width="2" opacity="${1 - d}"/>`;
    if (f > 0) { const x = 600 + f * 380, y = 980 - f * 600; s += `<g transform="translate(${x},${Y(y)}) rotate(-20)"><path d="M0,0 L-40,${-18 + 16 * Math.sin(t * 9)} L-16,4 L-40,${26 - 16 * Math.sin(t * 9)}Z" fill="${C.cream}"/></g><circle cx="${x}" cy="${Y(y)}" r="40" fill="${C.gold}" opacity=".18" filter="url(#blur8)"/>`; }
    return s + woman(390, Y(860), .9, { la: 15, ra: 70 - 40 * d, look: 4 }, t);
  },
  f1(u, D, t) { // weeks later in the vineyard: the full moon is up and little green shoots glow along the rows
    const g = eo(u / (D * .8));
    let s = planet('moon', 820, 430, 70, 1, t) + `<circle cx="820" cy="${Y(430)}" r="180" fill="#e8e0ff" opacity=".12" filter="url(#blur20)"/>`;
    for (let k = 0; k < 16; k++) { const r = k % 4, x = 80 + (k * 137) % 940, y = 900 + r * r * 22 + r * 30; s += `<g transform="translate(${x},${Y(y)}) scale(${g})"><path d="M0,0 q-4,-30 0,-50" stroke="#8ad08a" stroke-width="5" fill="none"/><ellipse cx="-12" cy="-40" rx="12" ry="6" fill="#9ae09a"/><ellipse cx="12" cy="-48" rx="12" ry="6" fill="#9ae09a"/></g><circle cx="${x}" cy="${Y(y + 40)}" r="18" fill="#c8ffb0" opacity="${.15 * g}" filter="url(#blur8)"/>`; }
    return s + woman(460, Y(870), .8, { la: 15, ra: 30, look: 4 }, t) + man(560, Y(870), .78, { la: 30, ra: 10, look: 4 }, t, { flip: true });
  },
  step(u, D, t) { // in the library, at a desk under a green lamp, she writes one sentence and closes the book softly
    const w = cl((u - .3) / (D * .6));
    let s = `<g filter="url(#ppr)"><rect x="160" y="${Y(1010)}" width="560" height="24" fill="#7a4a3a"/><rect x="180" y="${Y(1034)}" width="16" height="120" fill="${INK}"/><rect x="684" y="${Y(1034)}" width="16" height="120" fill="${INK}"/></g>`;
    s += `<path d="M560,${Y(1010)} L560,${Y(900)} M520,${Y(900)} L620,${Y(900)} L600,${Y(860)} L540,${Y(860)}Z" stroke="${C.gold}" stroke-width="6" fill="#3e7a5a"/>${glowN(570, 905, 10, '#fff6d0')}`;
    s += `<rect x="300" y="${Y(996)}" width="200" height="14" fill="${C.cream}"/><rect x="${300 + 180 * w}" y="${Y(994)}" width="4" height="4" fill="${INK}"/>`;
    s += `<g opacity="${w}"><rect x="140" y="${Y(640)}" width="800" height="110" rx="55" fill="#1a0a2e" opacity=".75"/>${word3(540, 712, 'I am free to want more.', 56)}</g>`;
    return s + woman(250, Y(780), .88, { la: 15, ra: 80, look: 6 }, t);
  },
  cta(u, D, t) { // back on the dunes: the sky is moonless and full of stars; she points up where the new moon hides
    return crescent(820, 800, 55, 0, 1) + `<circle cx="820" cy="${Y(800)}" r="${70 + 10 * Math.sin(t * 2)}" fill="none" stroke="${C.gold}" stroke-width="2" stroke-dasharray="6 10" opacity=".6"/>` + woman(420, Y(888), .8, { la: 15, ra: 140, look: 10 }, t) + man(320, Y(895), .78, { la: 10, ra: 10, look: 10 }, t);
  },
};
function word3(x, y, w, sz) { return `<text x="${x}" y="${Y(y)}" text-anchor="middle" font-family="Cormorant" font-style="italic" font-weight="600" font-size="${sz}" fill="${C.gold2}" filter="url(#glow)">${w}</text>`; }
