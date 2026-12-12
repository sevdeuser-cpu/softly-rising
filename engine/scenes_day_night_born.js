// Scenes for 057 "Born by Day or Born at Night?" (2026-12-12). Pillar 2, S11 duel: day-born vs night-born, three rounds, viewer picks the winner.
// §4d new places only: a split day/night sky with a VS medal, a running track at sunrise, a midnight jazz club, a picnic hill at noon,
// an apartment window lit at 3 a.m., a bright shore, a night meadow with a lantern, a birth-chart wheel. Y(v) = screen y -> drawing y.
var Y = v => v - LIFT;
var INK = '#24103a';
function wallD(c) { return `<rect x="-60" y="${Y(-200)}" width="1200" height="2600" fill="${c}"/>`; }
function floorD(y, c1, c2) { const id = 'dn' + Math.round(y) + c1.slice(1, 4); return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs><rect x="-60" y="${Y(y)}" width="1200" height="1400" fill="url(#${id})"/>`; }
function glowD(x, y, r, c, a = 1) { return `<circle cx="${x}" cy="${Y(y)}" r="${r * 3.2}" fill="${c}" opacity="${.16 * a}" filter="url(#blur20)"/><circle cx="${x}" cy="${Y(y)}" r="${r}" fill="${c}" opacity="${a}"/>`; }
function starsD(t, n, x0, x1, y0, y1, seed = 0) { let s = ''; for (let k = 0; k < n; k++) s += `<circle cx="${x0 + rnd(k + seed) * (x1 - x0)}" cy="${Y(y0 + rnd(k + seed + 300) * (y1 - y0))}" r="${1 + rnd(k + seed + 7) * 2}" fill="#fff" opacity="${.3 + .6 * Math.abs(Math.sin(t * 1.2 + k))}"/>`; return s; }
function sunD(x, y, r, t) { let s = ''; for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2 + t * .2; s += `<line x1="${x + Math.cos(a) * r * 1.25}" y1="${Y(y) + Math.sin(a) * r * 1.25}" x2="${x + Math.cos(a) * r * 1.6}" y2="${Y(y) + Math.sin(a) * r * 1.6}" stroke="#ffc79a" stroke-width="5" stroke-linecap="round"/>`; } return glowD(x, y, r, '#ffd9a0') + s; }
function moonD(x, y, r, bg) { return glowD(x, y, r, '#f4f0e0') + `<circle cx="${x + r * .45}" cy="${Y(y) - r * .2}" r="${r * .9}" fill="${bg}"/>`; }
// a small corner badge saying which side is speaking
function side(isDay) { return `<g transform="translate(${isDay ? 120 : 960},${Y(1290)})"><rect x="-80" y="-30" width="160" height="60" rx="30" fill="${isDay ? '#ffd9a0' : '#3b1462'}" stroke="${C.gold}" stroke-width="2"/><text x="0" y="11" text-anchor="middle" font-family="Jost" font-weight="700" font-size="28" letter-spacing="4" fill="${isDay ? INK : C.gold2}">${isDay ? 'DAY' : 'NIGHT'}</text></g>`; }
// ---------- places ----------
SETS.split = function (t) { // left half a peach morning sky over hills, right half deep night with stars; a gold seam between
  let s = `<rect x="-60" y="${Y(-200)}" width="600" height="2600" fill="#f2b48c"/><rect x="-60" y="${Y(-200)}" width="600" height="1100" fill="#e9967a" opacity=".5"/><rect x="540" y="${Y(-200)}" width="600" height="2600" fill="#1a0a2e"/>` + starsD(t, 50, 560, 1080, 0, 1100, 40);
  s += `<path d="M-60,${Y(1080)} Q250,${Y(980)} 540,${Y(1060)} L540,${Y(1950)} L-60,${Y(1950)}Z" fill="#c87a6a"/><path d="M540,${Y(1060)} Q830,${Y(990)} 1140,${Y(1080)} L1140,${Y(1950)} L540,${Y(1950)}Z" fill="#2a1640"/>`;
  return s + `<line x1="540" y1="${Y(-200)}" x2="540" y2="${Y(2000)}" stroke="${C.gold}" stroke-width="4"/>`;
};
SETS.split2 = SETS.split; SETS.split3 = SETS.split;
SETS.track = function (t) { // a running track at sunrise: curved lanes, bleachers, the sun just above the stands
  let s = `<rect x="-60" y="${Y(-200)}" width="1200" height="2400" fill="#f2b48c"/>` + sunD(820, 720, 60, t) + `<rect x="-60" y="${Y(780)}" width="1200" height="160" fill="#a86a6a"/>${[0, 1, 2, 3].map(k => `<rect x="-60" y="${Y(800 + k * 36)}" width="1200" height="8" fill="#c88a7a"/>`).join('')}`;
  s += `<rect x="-60" y="${Y(940)}" width="1200" height="1000" fill="#c8584a"/>`;
  for (let k = 0; k < 6; k++) s += `<path d="M-60,${Y(980 + k * 60)} Q540,${Y(960 + k * 70)} 1140,${Y(980 + k * 60)}" stroke="#f4ead8" stroke-width="4" fill="none" opacity=".7"/>`;
  return s;
};
SETS.jazz = function (t) { // a midnight jazz club: round tables with candles, a double bass on a tiny stage, a neon "open late"
  let s = wallD('#1e0e2c') + `<text x="780" y="${Y(560)}" text-anchor="middle" font-family="Caveat" font-size="70" fill="#e9a0b4" opacity="${.75 + .25 * Math.sin(t * 6)}" filter="url(#glow)">open late</text>`;
  s += `<rect x="560" y="${Y(980)}" width="480" height="40" fill="#4a2a3a"/><path d="M860,${Y(980)} q-50,-80 0,-150 q-30,-50 0,-90 q40,40 10,90 q50,70 0,150Z" fill="#8a4a2a"/><line x1="860" y1="${Y(660)}" x2="860" y2="${Y(980)}" stroke="#2a1420" stroke-width="5"/>`;
  [[180, 1120], [460, 1160]].forEach(([x, y]) => s += `<ellipse cx="${x}" cy="${Y(y)}" rx="90" ry="20" fill="#3a2a3a"/><rect x="${x - 6}" y="${Y(y)}" width="12" height="90" fill="#3a2a3a"/>${glowD(x, y - 18, 7, '#ffd28a', .9)}`);
  return s + floorD(1020, '#2e1630', C.sky0);
};
SETS.picnic = function (t) { // a picnic hill at noon: a checked blanket, a big tree, kites, a bright sky
  let s = `<rect x="-60" y="${Y(-200)}" width="1200" height="2400" fill="#b8a0d8"/>` + sunD(860, 500, 50, t) + `<path d="M-60,${Y(980)} Q540,${Y(860)} 1140,${Y(980)} L1140,${Y(1950)} L-60,${Y(1950)}Z" fill="#7aa06a"/>`;
  s += `<rect x="170" y="${Y(660)}" width="40" height="330" fill="#6a4a3a"/><circle cx="190" cy="${Y(620)}" r="150" fill="#5a8a5a"/><circle cx="110" cy="${Y(680)}" r="90" fill="#5a8a5a"/>`;
  s += `<g transform="translate(${700 + Math.sin(t) * 20},${Y(620 + Math.cos(t * 1.3) * 16)}) rotate(20)"><path d="M0,-50 L36,0 L0,50 L-36,0Z" fill="#e9786a"/><path d="M0,50 q-20,60 10,120 q-30,60 0,120" stroke="${INK}" stroke-width="2" fill="none"/></g>`;
  s += `<path d="M380,${Y(1040)} L720,${Y(1040)} L760,${Y(1140)} L340,${Y(1140)}Z" fill="#e8dcd0"/>${[0, 1, 2, 3, 4].map(k => `<line x1="${370 + k * 90}" y1="${Y(1040)}" x2="${350 + k * 100}" y2="${Y(1140)}" stroke="#e9786a" stroke-width="10"/>`).join('')}`;
  return s;
};
SETS.window = function (t) { // the outside of an apartment block at 3 a.m.: all windows dark except one
  let s = wallD('#140a24') + starsD(t, 30, 0, 1080, 0, 420, 60) + `<rect x="160" y="${Y(440)}" width="760" height="1100" fill="#2a1a3e"/>`;
  for (let r = 0; r < 7; r++) for (let c = 0; c < 5; c++) { const lit = r === 3 && c === 2; s += `<rect x="${200 + c * 144}" y="${Y(480 + r * 130)}" width="100" height="90" fill="${lit ? '#ffd9a0' : '#3a2a50'}"/>`; if (lit) s += `<rect x="${170 + c * 144}" y="${Y(450 + r * 130)}" width="160" height="150" fill="#ffd9a0" opacity=".2" filter="url(#blur20)"/>`; }
  return s;
};
SETS.shore = function (t) { // a bright shore at mid-morning: pale sea, wet sand, one dark shell
  let s = `<rect x="-60" y="${Y(-200)}" width="1200" height="2400" fill="#f4c8a8"/>` + sunD(240, 560, 46, t) + `<rect x="-60" y="${Y(820)}" width="1200" height="240" fill="#9ab0d8"/>`;
  for (let k = 0; k < 8; k++) s += `<path d="M${(k * 150 + t * 20) % 1200 - 60},${Y(860 + k * 24)} q40,-6 80,0" stroke="#fff" stroke-width="3" fill="none" opacity=".5"/>`;
  s += `<path d="M-60,${Y(1060)} Q540,${Y(1030 + Math.sin(t) * 10)} 1140,${Y(1060)} L1140,${Y(1950)} L-60,${Y(1950)}Z" fill="#e8c8a0"/>`;
  return s;
};
SETS.meadow = function (t) { // a night meadow: tall grass, fireflies, a glowing lantern at the edge, dawn line far away
  let s = wallD('#160a28') + starsD(t, 70, 0, 1080, 0, 900, 80) + `<rect x="-60" y="${Y(940)}" width="1200" height="30" fill="#e9786a" opacity=".35" filter="url(#blur8)"/><path d="M-60,${Y(960)} Q540,${Y(920)} 1140,${Y(960)} L1140,${Y(1950)} L-60,${Y(1950)}Z" fill="#241438"/>`;
  for (let k = 0; k < 60; k++) { const x = rnd(k + 90) * 1080, y = 980 + rnd(k + 91) * 300; s += `<path d="M${x},${Y(y)} q${4 + Math.sin(t * 2 + k) * 6},-26 2,-48" stroke="#3a2a50" stroke-width="3" fill="none"/>`; }
  for (let k = 0; k < 14; k++) s += `<circle cx="${rnd(k + 120) * 1080 + Math.sin(t + k) * 20}" cy="${Y(900 + rnd(k + 121) * 300 + Math.cos(t * 1.3 + k) * 14)}" r="4" fill="#fff4a0" opacity="${.4 + .6 * Math.abs(Math.sin(t * 2 + k))}"/>`;
  return s;
};
SETS.chart = function (t) { return wallD('#1a0a2e') + starsD(t, 80, 0, 1080, 0, 1900, 140); };
// ---------- scenes ----------
var SCENES = {
  hook(u, D, t) { // on the split horizon: a sun rises on the left, a moon on the right; she stands exactly on the seam
    const r = eo(u / 2);
    return sunD(270, 1100 - 260 * r, 60, t) + moonD(810, 1100 - 260 * r, 54, '#1a0a2e') + woman(540, Y(830), .85, { la: 90, ra: 90, look: 0 }, t);
  },
  intro(u, D, t) { // a gold VS medal drops onto the seam; a little figure on each side
    const d = eb(cl(u / .8));
    return sunD(270, 760, 50, t) + moonD(810, 760, 46, '#1a0a2e') + `<g transform="translate(540,${Y(lerp(500, 900, d))})"><circle r="90" fill="#3b1462" stroke="${C.gold}" stroke-width="8"/><text y="22" text-anchor="middle" font-family="Cinzel" font-weight="700" font-size="64" fill="${C.gold2}">VS</text></g>` + woman(270, Y(860), .7, { la: 120, ra: 20, look: 0 }, t) + man(810, Y(860), .72, { la: 20, ra: 120, look: 0 }, t, { flip: true });
  },
  r1d(u, D, t) { // she sprints off the line at sunrise
    const w = eo(u / D);
    return woman(lerp(180, 760, w), Y(950), .85, { la: 60 * Math.sin(u * 14), ra: -60 * Math.sin(u * 14), look: 6, lean: 10 }, t) + side(true);
  },
  r1n(u, D, t) { // in the jazz club he sways slowly by the candle, glowing brighter as the clock passes midnight
    const g = eo(u / D);
    return `<circle cx="300" cy="${Y(900)}" r="${120 + 60 * g}" fill="#ffd9a0" opacity="${.12 + .2 * g}" filter="url(#blur20)"/>` + man(300, Y(820), .9, { la: 30 + 20 * Math.sin(u * 2), ra: 30 - 20 * Math.sin(u * 2), look: 4, lean: 4 * Math.sin(u * 2) }, t) + `<text x="300" y="${Y(560)}" text-anchor="middle" font-family="Space Mono" font-size="40" fill="${C.gold2}">${g < .5 ? '23:58' : '00:00'}</text>` + side(false);
  },
  r2d(u, D, t) { // on the picnic hill she stands up on the blanket and calls it out, a speech bubble with a heart
    const p = eb(cl((u - .6) / .5));
    return man(420, Y(860), .8, { la: 20, ra: 20, look: 6 }, t) + woman(640, Y(830), .82, { la: 150, ra: 150, look: -4 }, t) + `<g opacity="${p}" transform="translate(760,${Y(700)}) scale(${.5 + .5 * p})"><rect x="-90" y="-60" width="180" height="100" rx="40" fill="#fff"/>${heart(-4, -46, 2.6, C.rose)}</g>` + side(true);
  },
  r2n(u, D, t) { // one lit window at 3 a.m.; a single message bubble floats out of it, 03:00
    const p = cl((u - .8) / 1.6);
    return `<g transform="translate(${540 + 40 * p},${Y(860 - 260 * p)})" opacity="${cl(p * 3)}"><rect x="-150" y="-40" width="300" height="80" rx="40" fill="#3b1462" stroke="${C.gold}" stroke-width="2"/><text y="12" text-anchor="middle" font-family="Jost" font-weight="600" font-size="34" fill="${C.gold2}">I love you · 03:00</text></g>` + side(false);
  },
  r3d(u, D, t) { // on the bright shore she lifts a dark shell; inside it, a tiny night sky
    const o = eo((u - .8) / 1.2);
    return woman(420, Y(860), .9, { la: 20, ra: 140, look: 6 }, t) + `<g transform="translate(560,${Y(800)})"><path d="M-70,0 Q0,-90 70,0 Q0,50 -70,0Z" fill="#2a1640"/>${[0, 1, 2, 3, 4].map(k => `<circle cx="${-40 + k * 20}" cy="${-14 + (k % 2) * 10}" r="3" fill="#fff" opacity="${o}"/>`).join('')}</g>` + side(true);
  },
  r3n(u, D, t) { // in the night meadow he raises a lantern; its light is the color of sunrise
    const o = eo(u / 1.6);
    return man(540, Y(830), .9, { la: 20, ra: 150, look: 0 }, t) + glowD(606, 790, 18 + 10 * o, '#ffc79a', .9) + `<circle cx="606" cy="${Y(790)}" r="${200 * o}" fill="#ffc79a" opacity="${.12 * o}" filter="url(#blur20)"/>` + side(false);
  },
  twist(u, D, t) { // a birth-chart wheel: the top half lights gold for a day chart, the bottom half silver for a night chart
    const p = cl(u / (D * .6)); let s = `<circle cx="540" cy="${Y(880)}" r="330" fill="none" stroke="${C.gold}" stroke-width="4"/><circle cx="540" cy="${Y(880)}" r="250" fill="none" stroke="${C.gold}" stroke-width="2" opacity=".6"/>`;
    for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2; s += `<line x1="${540 + Math.cos(a) * 250}" y1="${Y(880) + Math.sin(a) * 250}" x2="${540 + Math.cos(a) * 330}" y2="${Y(880) + Math.sin(a) * 330}" stroke="${C.gold}" stroke-width="2" opacity=".6"/>`; }
    s += `<line x1="160" y1="${Y(880)}" x2="920" y2="${Y(880)}" stroke="${C.gold2}" stroke-width="4"/><path d="M290,${Y(880)} A250,250 0 0 1 790,${Y(880)}Z" fill="#ffd9a0" opacity="${.25 * p}"/><path d="M290,${Y(880)} A250,250 0 0 0 790,${Y(880)}Z" fill="#c8c4e8" opacity="${.2 * cl(p * 2 - 1)}"/>`;
    return s + sunD(540, 740, 34, t) + moonD(540, 1030, 30, '#1a0a2e') + `<text x="940" y="${Y(865)}" text-anchor="end" font-family="Jost" font-weight="700" font-size="24" letter-spacing="4" fill="${C.cream}">HORIZON</text>`;
  },
  cta(u, D, t) { return SCENES.hook(u, D, t); },
};
