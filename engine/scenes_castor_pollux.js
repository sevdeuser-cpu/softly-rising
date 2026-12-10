// Scenes for 053 "Castor & Pollux: The Promise Behind the Geminids" (2026-12-10). Pillar 4, S5 story.
// §4d new places only: twin stars in deep space, a cliff-top temple, a royal nursery with two cradles, the Argo in a storm,
// a dusk battlefield, the cloud throne of Olympus, a door split between sky and underworld, a star close-up, a vineyard hill under the Geminids.
// Y(v) = screen y -> drawing y. The two brothers are both drawn with man(); Pollux wears a gold band so they can be told apart.
var Y = v => v - LIFT;
var INK = '#24103a';
function wallP(c) { return `<rect x="-60" y="${Y(-200)}" width="1200" height="2600" fill="${c}"/>`; }
function floorP(y, c1, c2) { const id = 'pf' + Math.round(y) + c1.slice(1, 4); return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs><rect x="-60" y="${Y(y)}" width="1200" height="1400" fill="url(#${id})"/>`; }
function glowP(x, y, r, c, a = 1) { return `<circle cx="${x}" cy="${Y(y)}" r="${r * 3.2}" fill="${c}" opacity="${.16 * a}" filter="url(#blur20)"/><circle cx="${x}" cy="${Y(y)}" r="${r}" fill="${c}" opacity="${a}"/>`; }
function starsP(t, n, y0, y1, seed = 0) { let s = ''; for (let k = 0; k < n; k++) s += `<circle cx="${rnd(k + seed) * 1080}" cy="${Y(y0 + rnd(k + seed + 300) * (y1 - y0))}" r="${1 + rnd(k + seed + 7) * 2}" fill="#fff" opacity="${.3 + .6 * Math.abs(Math.sin(t * 1.2 + k))}"/>`; return s; }
function star4(x, y, r, c, a = 1) { return `<path d="M${x},${Y(y) - r} L${x + r * .22},${Y(y) - r * .22} L${x + r},${Y(y)} L${x + r * .22},${Y(y) + r * .22} L${x},${Y(y) + r} L${x - r * .22},${Y(y) + r * .22} L${x - r},${Y(y)} L${x - r * .22},${Y(y) - r * .22}Z" fill="${c}" opacity="${a}"/>` + `<circle cx="${x}" cy="${Y(y)}" r="${r * 1.6}" fill="${c}" opacity="${.2 * a}" filter="url(#blur20)"/>`; }
// the two brothers: Castor (plain) and Pollux (gold headband)
function castor(x, y, sc, pose, t, o = {}) { return man(x, Y(y), sc, pose, t, o); }
function pollux(x, y, sc, pose, t, o = {}) { return man(x, Y(y), sc, pose, t, o) + `<rect x="${x - 26 * sc}" y="${Y(y) + 18 * sc}" width="${52 * sc}" height="${7 * sc}" rx="3" fill="${C.gold}"/>`; }
// meteor streaks radiating from (rx,ry)
function meteors(t, rx, ry, n, seed = 0) { let s = ''; for (let k = 0; k < n; k++) { const ph = (t * .7 + rnd(k + seed)) % 1, a = rnd(k + seed + 50) * Math.PI * 2, d0 = 80 + ph * 700, L = 90; if (ph > .6) continue; const x1 = rx + Math.cos(a) * d0, y1 = ry + Math.sin(a) * d0; s += `<line x1="${x1}" y1="${Y(y1)}" x2="${x1 + Math.cos(a) * L}" y2="${Y(y1 + Math.sin(a) * L)}" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity="${1 - ph / .6}"/>`; } return s; }
// ---------- places ----------
SETS.twinsky = function (t) { // deep space: two bright stars side by side, a faint Gemini outline, the Milky Way band
  let s = wallP('#140828') + `<path d="M-60,${Y(1500)} Q540,${Y(900)} 1140,${Y(300)}" stroke="#7a5ab0" stroke-width="240" fill="none" opacity=".18" filter="url(#blur20)"/>` + starsP(t, 140, 0, 1900, 70);
  return s;
};
SETS.twinsky2 = SETS.twinsky; SETS.twinsky3 = SETS.twinsky;
SETS.temple = function (t) { // a white cliff-top temple at sunset, columns, the sea far below
  let s = `<rect x="-60" y="${Y(-200)}" width="1200" height="2400" fill="url(#sk)"/>` + glowP(860, 860, 60, '#ffc79a', .9);
  s += `<rect x="-60" y="${Y(920)}" width="1200" height="400" fill="#4a3a7a"/>` + [...Array(8)].map((_, k) => `<path d="M${(k * 150 + t * 10) % 1200 - 60},${Y(960 + k * 30)} q40,-6 80,0" stroke="#ffc79a" stroke-width="3" fill="none" opacity=".35"/>`).join('');
  s += `<path d="M-60,${Y(1050)} L360,${Y(1000)} L760,${Y(1040)} L1140,${Y(1110)} L1140,${Y(1950)} L-60,${Y(1950)}Z" fill="#6a4a5e"/>`;
  s += `<path d="M120,${Y(620)} L540,${Y(500)} L960,${Y(620)}Z" fill="#e8dcd0"/><rect x="140" y="${Y(620)}" width="800" height="30" fill="#d8ccc0"/>${[0, 1, 2, 3, 4, 5].map(k => `<rect x="${170 + k * 140}" y="${Y(650)}" width="50" height="340" fill="#e8dcd0"/><rect x="${178 + k * 140}" y="${Y(650)}" width="6" height="340" fill="#c8bcb0"/>`).join('')}<rect x="120" y="${Y(990)}" width="840" height="30" fill="#d8ccc0"/>`;
  return s;
};
SETS.nursery = function (t) { // a royal nursery by night: two cradles, a tall window with a lightning-lit sky
  let s = wallP('#4a2e50') + `<path d="M380,${Y(900)} L380,${Y(560)} Q540,${Y(420)} 700,${Y(560)} L700,${Y(900)}Z" fill="${C.sky0}"/>` + starsP(t, 10, 470, 880, 81);
  const fl = Math.sin(t * 2.3) > .93 ? 1 : 0; s += `<path d="M600,${Y(520)} l-40,120 l40,0 l-50,140" stroke="#fff4c0" stroke-width="6" fill="none" opacity="${.4 + .6 * fl}" filter="url(#glow)"/>`;
  s += `<path d="M380,${Y(900)} L380,${Y(560)} Q540,${Y(420)} 700,${Y(560)} L700,${Y(900)}Z" fill="none" stroke="#8a6a7a" stroke-width="14"/>`;
  return s + floorP(1150, '#5a3a5a', C.sky0);
};
SETS.stormsea = function (t) { // the Argo on a stormy sea: a long ship, a striped sail, big waves
  let s = wallP('#2a1a44') + starsP(t, 20, 0, 400, 91);
  for (let r = 0; r < 4; r++) { let d = `M-60,${Y(980 + r * 90)}`; for (let k = 0; k <= 12; k++) d += ` Q${-10 + k * 100},${Y(940 + r * 90 + Math.sin(t * 2 + k + r) * 30)} ${40 + k * 100},${Y(980 + r * 90)}`; s += `<path d="${d} L1140,${Y(1950)} L-60,${Y(1950)}Z" fill="${['#3e2a6a', '#34225a', '#2a1a4a', '#22143e'][r]}"/>`; if (r === 0) { const b = Math.sin(t * 2) * 12, rot = Math.sin(t * 1.6) * 4; s += `<g transform="translate(540,${Y(960) + b}) rotate(${rot})"><path d="M-320,0 Q0,70 320,0 L280,60 Q0,110 -280,60Z" fill="#6a3a2a"/><path d="M320,0 q40,-60 10,-110" stroke="#6a3a2a" stroke-width="14" fill="none"/><rect x="-6" y="-330" width="12" height="340" fill="#5a3020"/><path d="M-150,-300 L150,-300 L130,-80 L-130,-80Z" fill="#e8dcd0"/>${[0, 1, 2].map(k => `<rect x="-140" y="${-270 + k * 70}" width="280" height="24" fill="#c8483e" opacity=".85"/>`).join('')}${[...Array(9)].map((_, k) => `<line x1="${-240 + k * 60}" y1="40" x2="${-260 + k * 60}" y2="110" stroke="#8a5a3a" stroke-width="6"/>`).join('')}</g>`; } }
  return s;
};
SETS.duskfield = function (t) { // a battlefield at dusk: long grass, broken spears, the sun almost gone
  let s = `<rect x="-60" y="${Y(-200)}" width="1200" height="2400" fill="url(#sk)"/>` + glowP(540, 960, 50, '#e9786a', .8);
  s += `<path d="M-60,${Y(960)} Q540,${Y(930)} 1140,${Y(960)} L1140,${Y(1950)} L-60,${Y(1950)}Z" fill="#4a2e44"/>`;
  [[180, 990, -20], [880, 1010, 25], [760, 1100, -35]].forEach(([x, y, r]) => s += `<line x1="${x}" y1="${Y(y)}" x2="${x + Math.sin(r * Math.PI / 180) * 160}" y2="${Y(y - 150)}" stroke="#2a1630" stroke-width="7"/>`);
  for (let k = 0; k < 40; k++) { const x = rnd(k + 5) * 1080, y = 980 + rnd(k + 6) * 260; s += `<path d="M${x},${Y(y)} q${6 + Math.sin(t * 2 + k) * 6},-30 ${4},-50" stroke="#6a4a5a" stroke-width="3" fill="none"/>`; }
  return s;
};
SETS.duskfield2 = SETS.duskfield;
SETS.olympus = function (t) { // the cloud throne of Olympus: a marble stair rising into clouds, a lightning glow
  let s = wallP('#3a2a6a') + starsP(t, 40, 0, 900, 101);
  s += `<ellipse cx="540" cy="${Y(560)}" rx="360" ry="220" fill="#fff4c0" opacity=".14" filter="url(#blur20)"/>`;
  s += `<path d="M380,${Y(780)} L380,${Y(480)} Q540,${Y(400)} 700,${Y(480)} L700,${Y(780)}Z" fill="#e8dcd0"/><path d="M430,${Y(780)} L430,${Y(540)} Q540,${Y(480)} 650,${Y(540)} L650,${Y(780)}Z" fill="#a89ac0"/>`;
  for (let k = 0; k < 6; k++) s += `<rect x="${330 - k * 40}" y="${Y(780 + k * 50)}" width="${420 + k * 80}" height="50" fill="${k % 2 ? '#d8ccc0' : '#e8dcd0'}"/>`;
  for (let k = 0; k < 9; k++) { const x = rnd(k + 111) * 1080, y = 1030 + rnd(k + 112) * 150 + Math.sin(t + k) * 6; s += `<ellipse cx="${x}" cy="${Y(y)}" rx="${140 + rnd(k) * 80}" ry="50" fill="#f0e8ff" opacity=".8"/>`; }
  return s;
};
SETS.olympus2 = SETS.olympus;
SETS.halfdoor = function (t) { // a great door split down the middle: one half golden sky, the other the dark underworld
  let s = `<rect x="-60" y="${Y(-200)}" width="600" height="2600" fill="#f6d49a" opacity=".9"/><rect x="540" y="${Y(-200)}" width="600" height="2600" fill="#1a0a2e"/>`;
  for (let k = 0; k < 6; k++) s += `<ellipse cx="${80 + rnd(k + 120) * 400}" cy="${Y(500 + rnd(k + 121) * 600)}" rx="90" ry="30" fill="#fff" opacity=".7"/>`;
  for (let k = 0; k < 30; k++) s += `<circle cx="${560 + rnd(k + 130) * 520}" cy="${Y(400 + rnd(k + 131) * 900)}" r="${1 + rnd(k + 132) * 2}" fill="#c8a0ff" opacity="${.3 + .5 * Math.abs(Math.sin(t + k))}"/>`;
  s += `<path d="M240,${Y(1200)} L240,${Y(640)} Q540,${Y(400)} 840,${Y(640)} L840,${Y(1200)}" stroke="${C.gold}" stroke-width="12" fill="none"/><line x1="540" y1="${Y(470)}" x2="540" y2="${Y(1200)}" stroke="${C.gold}" stroke-width="5"/>`;
  return s + `<rect x="-60" y="${Y(1200)}" width="600" height="800" fill="#e8c890"/><rect x="540" y="${Y(1200)}" width="600" height="800" fill="#2a1438"/>`;
};
SETS.starclose = function (t) { return wallP('#0e0620') + starsP(t, 80, 0, 1900, 140); };
SETS.vineyard = function (t) { // a vineyard hill on a December night, rows of bare vines, a blanket, the twins rising in the east
  let s = wallP('#1a0a2e') + `<path d="M-60,${Y(1300)} Q540,${Y(700)} 1140,${Y(-100)}" stroke="#7a5ab0" stroke-width="200" fill="none" opacity=".14" filter="url(#blur20)"/>` + starsP(t, 110, 0, 980, 150);
  s += `<path d="M-60,${Y(1010)} Q300,${Y(930)} 640,${Y(980)} T1140,${Y(960)} L1140,${Y(1950)} L-60,${Y(1950)}Z" fill="#3a2448"/>`;
  for (let r = 0; r < 5; r++) { const y = 1030 + r * 60; s += `<line x1="-60" y1="${Y(y)}" x2="1140" y2="${Y(y + 20)}" stroke="#5a3e5e" stroke-width="3"/>`; for (let k = 0; k < 12; k++) { const x = k * 100 + (r % 2) * 50; s += `<path d="M${x},${Y(y + 10)} l0,-36 m0,10 l-14,-14 m14,6 l14,-16" stroke="#6a4a6a" stroke-width="4" fill="none"/>`; } }
  return s;
};
SETS.vineyard2 = SETS.vineyard;
// ---------- scenes ----------
var CS = [430, 560], PS = [630, 540]; // Castor and Pollux screen positions in the twin sky
var SCENES = {
  hook(u, D, t) { // two stars side by side; meteors begin to fall from beside them
    return meteors(t, 530, 900, 14) + star4(CS[0], 880, 30, '#f0f4ff') + star4(PS[0], 840, 34, '#ffb46a');
  },
  twins(u, D, t) { // the two brothers on the temple steps, matching poses
    return castor(440, 750, .82, { la: 20, ra: 60, look: 4 }, t) + pollux(640, 750, .82, { la: 60, ra: 20, look: -4 }, t, { flip: true });
  },
  secret(u, D, t) { // two cradles; above one a golden glow, above the other only moonlight
    let s = '';
    [[360, 0], [720, 1]].forEach(([x, g]) => { s += `<path d="M${x - 110},${Y(1040)} Q${x},${Y(1130)} ${x + 110},${Y(1040)} L${x + 100},${Y(1000)} L${x - 100},${Y(1000)}Z" fill="#8a5a4a"/><path d="M${x - 90},${Y(1140)} q${90},40 ${180},0" stroke="#6a3a2a" stroke-width="10" fill="none"/>`; if (g) s += glowP(x, 900, 26, C.gold, .6 + .3 * Math.sin(t * 3)) + `<text x="${x}" y="${Y(830)}" text-anchor="middle" font-family="Cinzel" font-weight="700" font-size="40" fill="${C.gold2}" filter="url(#glow)" opacity="${cl((u - 1) / .5)}">IMMORTAL</text>`; else s += `<circle cx="${x}" cy="${Y(900)}" r="18" fill="#c8c4d8" opacity=".5"/><text x="${x}" y="${Y(830)}" text-anchor="middle" font-family="Cinzel" font-weight="700" font-size="40" fill="#c8c4d8" opacity="${cl((u - 2.2) / .5) * .8}">MORTAL</text>`; });
    return s;
  },
  argo(u, D, t) { return ''; },
  fall(u, D, t) { // Castor falls; Pollux turns too late
    const f = eo((u - .6) / 1);
    return `<g transform="rotate(${-80 * f} 420 ${Y(1060)})">${castor(420, 820 + 40 * f, .82, { la: 30 + 60 * f, ra: 30, look: 0 }, t)}</g>` + pollux(760, 820, .82, { la: 20, ra: 100 * f, look: -6 }, t, { flip: true });
  },
  alone(u, D, t) { // Pollux kneels in the dark grass; one white star appears above
    return pollux(540, 900, .82, { la: 40, ra: 40, look: 0, lean: 10 }, t) + star4(540, 560, 26 * eo(u / 1.5), '#f0f4ff', eo(u / 1.5));
  },
  twist(u, D, t) { // Pollux climbs the stair of Olympus toward the throne's light
    const c = eo(u / D);
    return pollux(lerp(540, 540, c), lerp(980, 820, c), lerp(.7, .55, c), { la: 20 * Math.sin(u * 6), ra: -20 * Math.sin(u * 6), look: 0 }, t);
  },
  ask(u, D, t) { // he holds up a golden light; it splits into two halves
    const sp = eo((u - .8) / 1.2);
    return pollux(540, 860, .7, { la: 150, ra: 150, look: 0 }, t) + glowP(540 - 70 * sp, 640, 26, C.gold, .9) + glowP(540 + 70 * sp, 640, 26 * sp, C.gold, sp);
  },
  share(u, D, t) { // one brother in the golden half, one in the dark half; they swap places
    const sw = eio(cl((u - 1.6) / 1.4));
    return castor(lerp(300, 780, sw), 840, .8, { la: 30, ra: 30, look: 0 }, t) + pollux(lerp(780, 300, sw), 840, .8, { la: 30, ra: 30, look: 0 }, t, { flip: true }) + `<text x="300" y="${Y(560)}" text-anchor="middle" font-family="Jost" font-weight="700" letter-spacing="6" font-size="34" fill="${INK}">DAY</text><text x="780" y="${Y(560)}" text-anchor="middle" font-family="Jost" font-weight="700" letter-spacing="6" font-size="34" fill="#c8a0ff">NIGHT</text>`;
  },
  sky(u, D, t) { // the Gemini figure draws itself; the two head stars light last
    const G = [[430, 600], [470, 780], [480, 960], [420, 1120], [630, 560], [650, 740], [700, 920], [740, 1100]];
    const p = cl(u / (D * .7)); let s = '';
    const L = [[0, 1], [1, 2], [2, 3], [4, 5], [5, 6], [6, 7], [1, 5]];
    L.forEach(([a, b], k) => { const q = cl(p * L.length - k); if (q > 0) s += `<line x1="${G[a][0]}" y1="${Y(G[a][1])}" x2="${lerp(G[a][0], G[b][0], q)}" y2="${Y(lerp(G[a][1], G[b][1], q))}" stroke="${C.gold}" stroke-width="3" opacity=".7"/>`; });
    for (let k = 1; k < 8; k++) if (k !== 4) s += `<circle cx="${G[k][0]}" cy="${Y(G[k][1])}" r="7" fill="#fff" opacity="${cl(p * 3)}"/>`;
    return s + star4(CS[0], 600, 30, '#f0f4ff', eo(p)) + star4(PS[0], 560, 34, '#ffb46a', eo(p)) + `<text x="${CS[0] - 70}" y="${Y(612)}" text-anchor="end" font-family="Cinzel" font-size="34" fill="${C.cream}" opacity="${p}">Castor</text><text x="${PS[0] + 70}" y="${Y(572)}" font-family="Cinzel" font-size="34" fill="${C.gold2}" opacity="${p}">Pollux</text>`;
  },
  fact(u, D, t) { // close-up: an orange giant beside a white star that splits into six
    const sp = eo((u - 1.8) / 1.2); let s = star4(780, 800, 90, '#ffa04a') + `<circle cx="780" cy="${Y(800)}" r="70" fill="#ffb46a"/><text x="780" y="${Y(1020)}" text-anchor="middle" font-family="Cinzel" font-size="40" fill="${C.gold2}">POLLUX</text>`;
    const P6 = [[-60, -50], [60, -50], [-90, 50], [-30, 70], [50, 60], [100, 20]];
    P6.forEach(([dx, dy], k) => { s += `<circle cx="${300 + dx * sp}" cy="${Y(800) + dy * sp}" r="${48 - 22 * sp + (k % 2) * 4 * sp}" fill="#f0f4ff" opacity="${sp > 0 ? .9 : (k ? 0 : 1)}"/>`; });
    return s + `<circle cx="300" cy="${Y(800)}" r="${140}" fill="#f0f4ff" opacity=".12" filter="url(#blur20)"/><text x="300" y="${Y(1020)}" text-anchor="middle" font-family="Cinzel" font-size="40" fill="${C.cream}">CASTOR <tspan fill="${C.gold2}" opacity="${sp}">× 6</tspan></text>`;
  },
  geminids(u, D, t) { // on the vineyard hill the twins rise in the east and meteors stream from beside them
    return meteors(t, 820, 500, 16, 3) + star4(800, 500, 16, '#f0f4ff') + star4(860, 480, 18, '#ffb46a') + woman(300, Y(930), .7, { la: 30, ra: 150, look: 4 }, t) + man(400, Y(935), .7, { la: 20, ra: 30, look: 4 }, t);
  },
  cta(u, D, t) { return SCENES.hook(u, D, t); },
};
SCENES.argo = function (u, D, t) { // two small figures at the bow, shoulder to shoulder
  return castor(740, 845 + Math.sin(t * 2) * 12, .45, { la: 20, ra: 120, look: 4 }, t) + pollux(800, 845 + Math.sin(t * 2) * 12, .45, { la: 120, ra: 20, look: 4 }, t);
};
