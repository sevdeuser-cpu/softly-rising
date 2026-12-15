// Scenes for 062 "Your Sign's Red Flag in Love" (2026-12-15). K8, pillar 1, S7 stop-on-your-sign, challenge opening.
// A split-flap departure board in an old station hall flips through the 12 signs; each sign then gets one quick scene with a small red flag.
// §4d new places only: a grand station hall with a split-flap board, a boxing ring, a backyard hammock, a neon arcade, a photo darkroom,
// an ice rink under a spotlight, a bicycle repair shop, a restaurant terrace with string lights, a chess club, an airport gate,
// a co-working loft with a whiteboard, a rooftop of satellite dishes, an aquarium tunnel. Y(v) = screen y -> drawing y.
var Y = v => v - LIFT;
var INK = '#24103a';
var GL = ['♈', '♉', '♊', '♋', '♌', '♍', '♎', '♏', '♐', '♑', '♒', '♓'];
function wallR(c) { return `<rect x="-60" y="${Y(-200)}" width="1200" height="2600" fill="${c}"/>`; }
function floorR(y, c1, c2) { const id = 'rf' + Math.round(y) + c1.slice(1, 4); return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs><rect x="-60" y="${Y(y)}" width="1200" height="1400" fill="url(#${id})"/>`; }
function glowR(x, y, r, c, a = 1) { return `<circle cx="${x}" cy="${Y(y)}" r="${r * 3.2}" fill="${c}" opacity="${.16 * a}" filter="url(#blur20)"/><circle cx="${x}" cy="${Y(y)}" r="${r}" fill="${c}" opacity="${a}"/>`; }
function starsR(t, n, x0, x1, y0, y1, seed = 0) { let s = ''; for (let k = 0; k < n; k++) s += `<circle cx="${x0 + rnd(k + seed) * (x1 - x0)}" cy="${Y(y0 + rnd(k + seed + 300) * (y1 - y0))}" r="${1 + rnd(k + seed + 7) * 2}" fill="#fff" opacity="${.3 + .6 * Math.abs(Math.sin(t * 1.2 + k))}"/>`; return s; }
// a little waving red flag on a pole (pole foot at x,y screen)
function redFlag(x, y, t, sc = 1, pop = 1) {
  const e = eb(cl(pop)); if (e <= 0) return '';
  const w = Math.sin(t * 6) * 6;
  return `<g transform="translate(${x},${Y(y)}) scale(${sc * e})"><line x1="0" y1="0" x2="0" y2="-120" stroke="${C.cream}" stroke-width="5"/><path d="M0,-120 q30,${-8 + w} 60,0 t60,0 v50 q-30,${-8 - w} -60,0 t-60,0Z" fill="#e0483a"/></g>`;
}
// a split-flap board showing glyph index i (flipping fast when spin>0)
function board(t, i, spin) {
  let s = `<g transform="translate(0,220)"><rect x="190" y="${Y(560)}" width="700" height="300" rx="16" fill="#1a1020" stroke="#a8844a" stroke-width="10"/><text x="540" y="${Y(610)}" text-anchor="middle" font-family="Jost" font-weight="700" font-size="30" letter-spacing="8" fill="${C.gold2}">NOW DEPARTING</text>`;
  const cur = spin > 0 ? Math.floor(t * 12) % 12 : i;
  for (let k = -1; k <= 1; k++) { const g = GL[(cur + k + 12) % 12], x = 540 + k * 190; s += `<rect x="${x - 80}" y="${Y(640)}" width="160" height="190" rx="10" fill="${k ? '#2a1a30' : '#3a2440'}"/><line x1="${x - 80}" y1="${Y(735)}" x2="${x + 80}" y2="${Y(735)}" stroke="#120a18" stroke-width="4"/><text x="${x}" y="${Y(780)}" text-anchor="middle" font-family="DejaVu Sans" font-size="${k ? 90 : 120}" fill="${k ? '#8a7a90' : C.gold2}">${g}&#xFE0E;</text>`; }
  return s + '</g>';
}
// ---------- places ----------
SETS.station = function (t) { // a grand old station hall: iron arches, a round clock, the glass roof at night
  let s = wallR('#2a1838');
  for (let k = 0; k < 5; k++) s += `<path d="M${-100 + k * 300},${Y(1000)} L${-100 + k * 300},${Y(500)} Q${50 + k * 300},${Y(280)} ${200 + k * 300},${Y(500)} L${200 + k * 300},${Y(1000)}" stroke="#5a4060" stroke-width="16" fill="none"/>`;
  s += starsR(t, 30, 0, 1080, 200, 480, 7) + `<circle cx="990" cy="${Y(680)}" r="40" fill="${C.cream}"/><line x1="990" y1="${Y(680)}" x2="990" y2="${Y(654)}" stroke="${INK}" stroke-width="4"/><line x1="990" y1="${Y(680)}" x2="1008" y2="${Y(688)}" stroke="${INK}" stroke-width="4"/>`;
  return s + floorR(1000, '#4a3050', '#1e0e28') + `<rect x="-60" y="${Y(1000)}" width="1200" height="14" fill="${C.gold}" opacity=".5"/>`;
};
SETS.station2 = SETS.station; SETS.station3 = SETS.station;
SETS.ring = function (t) { // a boxing ring under hard lights: ropes, corner posts, dark crowd
  let s = wallR('#1e0e26') + [200, 540, 880].map(x => `<path d="M${x - 40},${Y(300)} L${x + 40},${Y(300)} L${x + 220},${Y(1000)} L${x - 220},${Y(1000)}Z" fill="#fff4d0" opacity=".05"/>`).join('');
  for (let k = 0; k < 14; k++) s += `<circle cx="${k * 80}" cy="${Y(820)}" r="30" fill="#140a1a"/>`;
  s += `<rect x="-60" y="${Y(980)}" width="1200" height="60" fill="#8c3f5e"/>` + floorR(1040, '#3a1e30', '#140a18');
  [120, 960].forEach(x => s += `<rect x="${x - 10}" y="${Y(700)}" width="20" height="300" fill="#c8c4e8"/>`);
  [740, 800, 860].forEach(y => s += `<line x1="120" y1="${Y(y)}" x2="960" y2="${Y(y)}" stroke="#e0483a" stroke-width="5"/>`);
  return s;
};
SETS.hammock = function (t) { // a backyard at dusk: two trees, a hammock between them, a wooden fence, fireflies
  let s = `<rect x="-60" y="${Y(-200)}" width="1200" height="2600" fill="#8c5a7a"/>` + starsR(t, 20, 0, 1080, 0, 500, 13) + floorR(980, '#5a6a4a', '#2a3a2a');
  for (let k = 0; k < 14; k++) s += `<rect x="${-40 + k * 85}" y="${Y(820)}" width="70" height="170" fill="#6a4a4a"/>`;
  [200, 880].forEach(x => s += `<rect x="${x - 18}" y="${Y(560)}" width="36" height="440" fill="#4a3030"/><circle cx="${x}" cy="${Y(520)}" r="150" fill="#3a5a3a"/>`);
  for (let k = 0; k < 10; k++) s += `<circle cx="${rnd(k + 70) * 1080 + Math.sin(t + k) * 20}" cy="${Y(700 + rnd(k + 71) * 250)}" r="4" fill="#fff4a0" opacity="${.4 + .6 * Math.abs(Math.sin(t * 2 + k))}"/>`;
  return s;
};
SETS.arcade = function (t) { // a neon arcade: cabinets with glowing screens, a claw machine, carpet with shapes
  let s = wallR('#1a0a28');
  for (let k = 0; k < 5; k++) { const x = 40 + k * 210, c = ['#ff9ac0', '#9ad8ff', '#ffd28a', '#b89aff', '#9affc8'][k]; s += `<rect x="${x}" y="${Y(560)}" width="170" height="440" rx="14" fill="#2e1a40"/><rect x="${x + 20}" y="${Y(600)}" width="130" height="110" fill="${c}" opacity="${.6 + .3 * Math.sin(t * 4 + k)}"/><rect x="${x}" y="${Y(540)}" width="170" height="30" rx="8" fill="${c}" opacity=".8" filter="url(#glow)"/>`; }
  s += floorR(1000, '#2a1438', '#120a1e');
  for (let k = 0; k < 12; k++) s += `<circle cx="${rnd(k + 40) * 1080}" cy="${Y(1040 + rnd(k + 41) * 300)}" r="10" fill="${['#ff9ac0', '#9ad8ff', '#ffd28a'][k % 3]}" opacity=".25"/>`;
  return s;
};
SETS.darkroom = function (t) { // a photo darkroom: red safelight, prints pinned on lines, trays on a bench
  let s = wallR('#2a0a14') + glowR(860, 420, 22, '#ff5a4a', .9) + `<rect x="-60" y="${Y(-200)}" width="1200" height="2600" fill="#ff3a2a" opacity=".08"/>`;
  [500, 640].forEach((y, r) => { s += `<line x1="-60" y1="${Y(y)}" x2="1140" y2="${Y(y)}" stroke="#1a0608" stroke-width="3"/>`; for (let k = 0; k < 7; k++) { const x = 40 + k * 150 + r * 60; s += `<rect x="${x}" y="${Y(y + 8)}" width="100" height="80" fill="#e8d0c8" opacity=".75"/><rect x="${x + 10}" y="${Y(y + 18)}" width="80" height="60" fill="#5a2a30" opacity=".5"/>`; } });
  return s + `<rect x="-60" y="${Y(940)}" width="1200" height="40" fill="#3a1a20"/>` + floorR(980, '#2a0e16', '#12060a') + [200, 420, 640].map(x => `<rect x="${x}" y="${Y(925)}" width="160" height="20" rx="6" fill="#5a3a40"/>`).join('');
};
SETS.rink = function (t) { // an indoor ice rink: boards around the ice, a big spotlight circle, dark stands of clapping hands
  let s = wallR('#1a1030');
  for (let r = 0; r < 4; r++) for (let k = 0; k < 16; k++) s += `<circle cx="${k * 72 + (r % 2) * 36}" cy="${Y(560 + r * 60)}" r="22" fill="#2a1a40"/>`;
  s += `<rect x="-60" y="${Y(820)}" width="1200" height="60" fill="#e8e0f0"/><rect x="-60" y="${Y(820)}" width="1200" height="12" fill="#e0483a"/>` + floorR(880, '#c8d0e8', '#8a90b8');
  return s + `<ellipse cx="540" cy="${Y(1060)}" rx="${280 + 20 * Math.sin(t * 2)}" ry="70" fill="#fff" opacity=".35"/>`;
};
SETS.bikeshop = function (t) { // a bicycle repair shop: wheels hanging on the wall, a pegboard of tools, a repair stand
  let s = wallR('#3a2a30');
  for (let k = 0; k < 5; k++) s += `<circle cx="${120 + k * 200}" cy="${Y(480)}" r="70" fill="none" stroke="#1a1018" stroke-width="8"/>${[0, 1, 2, 3].map(m => `<line x1="${120 + k * 200}" y1="${Y(480)}" x2="${120 + k * 200 + Math.cos(m * .8 + t * .3) * 70}" y2="${Y(480) + Math.sin(m * .8 + t * .3) * 70}" stroke="#8a7a80" stroke-width="2"/>`).join('')}`;
  s += `<rect x="60" y="${Y(600)}" width="960" height="220" fill="#8a6a4a" opacity=".6"/>`;
  for (let k = 0; k < 10; k++) s += `<rect x="${90 + k * 92}" y="${Y(630 + (k % 3) * 20)}" width="14" height="${110 - (k % 3) * 20}" rx="4" fill="#c8c4d8"/>`;
  return s + floorR(980, '#4a3a3a', '#1e1418');
};
SETS.terrace = function (t) { // a restaurant terrace at night: string lights, a round table set for many, potted olive trees
  let s = wallR('#2a1640') + starsR(t, 40, 0, 1080, 0, 520, 23);
  for (let k = 0; k < 3; k++) { s += `<path d="M-60,${Y(460 + k * 40)} Q540,${Y(560 + k * 40)} 1140,${Y(460 + k * 40)}" stroke="#1a0a20" stroke-width="2" fill="none"/>`; for (let m = 0; m < 12; m++) { const x = -40 + m * 100, y = 460 + k * 40 + 100 * (1 - Math.pow((x - 540) / 600, 2)); s += `<circle cx="${x}" cy="${Y(y)}" r="7" fill="#ffd28a" opacity="${.7 + .3 * Math.sin(t * 3 + m + k)}" filter="url(#glow)"/>`; } }
  s += floorR(980, '#5a3a40', '#2a1820') + `<ellipse cx="540" cy="${Y(1170)}" rx="300" ry="50" fill="#f4ead8"/><rect x="530" y="${Y(1170)}" width="20" height="100" fill="#5a3a3a"/>`;
  return s + [80, 1000].map(x => `<rect x="${x - 40}" y="${Y(920)}" width="80" height="80" fill="#a86a4a"/><circle cx="${x}" cy="${Y(860)}" r="70" fill="#5a7a5a"/>`).join('');
};
SETS.chessclub = function (t) { // a quiet chess club: green lamps over boards, wood panels, a big checkered board floor
  let s = wallR('#2a1a24');
  for (let k = 0; k < 8; k++) s += `<rect x="${-60 + k * 150}" y="${Y(300)}" width="8" height="700" fill="#1a0e16"/>`;
  [300, 780].forEach(x => s += `<line x1="${x}" y1="${Y(-100)}" x2="${x}" y2="${Y(560)}" stroke="#1a0a10" stroke-width="2"/><path d="M${x - 60},${Y(600)} L${x - 30},${Y(560)} h60 l30,40Z" fill="#2a6a4a"/>` + glowR(x, 610, 12, '#fff0c0', .8));
  s += floorR(980, '#3a2a30', '#1a0e14');
  for (let r = 0; r < 4; r++) for (let c = 0; c < 8; c++) if ((r + c) % 2) s += `<rect x="${200 + c * 85}" y="${Y(1000 + r * 40)}" width="85" height="40" fill="#f4ead8" opacity=".14"/>`;
  return s;
};
SETS.airport = function (t) { // an airport gate at night: tall window, a plane tail outside, rows of seats, a gate sign
  let s = wallR('#2a2040') + `<rect x="40" y="${Y(420)}" width="1000" height="460" fill="#140a26"/>` + starsR(t, 20, 50, 1030, 430, 700, 31);
  s += `<path d="M${640 - t * 20},${Y(820)} l120,-200 h50 l-40,200Z" fill="#c8c4e8"/><rect x="${300 - t * 20}" y="${Y(800)}" width="600" height="40" rx="20" fill="#c8c4e8"/>`;
  s += `<rect x="40" y="${Y(420)}" width="1000" height="460" fill="none" stroke="#5a4a70" stroke-width="14"/><rect x="780" y="${Y(790)}" width="220" height="60" rx="8" fill="#ffd28a"/><text x="890" y="${Y(833)}" text-anchor="middle" font-family="Jost" font-weight="700" font-size="34" fill="${INK}">GATE 12</text>`;
  return s + floorR(880, '#3a3050', '#1a1428') + [0, 1, 2, 3, 4].map(k => `<rect x="${80 + k * 200}" y="${Y(1080)}" width="160" height="60" rx="10" fill="#5a2a8a"/>`).join('');
};
SETS.loft = function (t) { // a co-working loft: brick wall, a big whiteboard with a quarterly calendar grid, pendant lamps
  let s = wallR('#4a2a30');
  for (let r = 0; r < 14; r++) for (let c = 0; c < 10; c++) s += `<rect x="${-60 + c * 120 + (r % 2) * 60}" y="${Y(300 + r * 50)}" width="110" height="42" fill="#5a3438" opacity=".7"/>`;
  s += `<rect x="200" y="${Y(500)}" width="680" height="360" fill="#f4f0f4"/>`;
  for (let k = 0; k < 4; k++) s += `<line x1="${200 + k * 170}" y1="${Y(500)}" x2="${200 + k * 170}" y2="${Y(860)}" stroke="#c8b8c8" stroke-width="3"/><text x="${285 + k * 170}" y="${Y(545)}" text-anchor="middle" font-family="Jost" font-weight="700" font-size="28" fill="#8c3f5e">Q${k + 1}</text>`;
  return s + floorR(980, '#4a3a3a', '#1e1418');
};
SETS.dishes = function (t) { // a rooftop crowded with satellite dishes and antennas under a big starry sky
  let s = wallR('#160a2a') + starsR(t, 110, 0, 1080, 0, 900, 51) + floorR(960, '#3a2a48', '#1a1028');
  [[150, 820, 1], [420, 760, 1.3], [800, 800, 1.1], [980, 860, .8]].forEach(([x, y, k]) => s += `<g transform="translate(${x},${Y(y)}) scale(${k}) rotate(-25)"><path d="M-70,0 a70,30 0 0 0 140,0Z" fill="#c8c4e8"/><line x1="0" y1="0" x2="0" y2="-60" stroke="#c8c4e8" stroke-width="4"/><circle cx="0" cy="-60" r="6" fill="#e0483a"/></g><line x1="${x}" y1="${Y(y)}" x2="${x}" y2="${Y(960)}" stroke="#5a4a70" stroke-width="8"/>`);
  return s;
};
SETS.aquarium = function (t) { // an aquarium tunnel: an arch of blue water overhead, fish gliding, light ripples
  let s = wallR('#1a1440') + `<path d="M-60,${Y(1000)} L-60,${Y(600)} Q540,${Y(200)} 1140,${Y(600)} L1140,${Y(1000)}Z" fill="#3a5aa0" opacity=".85"/>`;
  for (let k = 0; k < 10; k++) { const x = ((t * (40 + k * 6) + k * 130) % 1300) - 100, y = 480 + (k % 5) * 90; s += `<g transform="translate(${x},${Y(y)})"><ellipse rx="34" ry="14" fill="${['#ffc79a', '#e9786a', '#f6d49a'][k % 3]}"/><path d="M-30,0 l-20,-14 v28Z" fill="${['#ffc79a', '#e9786a', '#f6d49a'][k % 3]}"/></g>`; }
  for (let k = 0; k < 6; k++) s += `<path d="M${k * 200 - 60},${Y(560 + Math.sin(t + k) * 20)} q60,-20 120,0" stroke="#fff" stroke-width="3" fill="none" opacity=".2"/>`;
  return s + floorR(1000, '#2a2a50', '#10102a');
};
// ---------- scenes ----------
var SCENES = {
  hook(u, D, t) { // the departure board spins through the 12 signs; she stands under it with her hand up: "stop"
    return board(t, 0, 1) + woman(540, Y(1110), .78, { la: 20, ra: 160, look: -10 }, t) + `<g transform="translate(540,${Y(1420)})"><circle r="46" fill="#e0483a"/><text y="12" text-anchor="middle" font-family="Jost" font-weight="700" font-size="30" fill="#fff">STOP</text></g>`;
  },
  ari(u, D, t) { // in the ring he throws a punch at the air, then turns around smiling as if nothing happened
    const turn = u > D * .55;
    return man(540, Y(760), .84, { la: turn ? 20 : 30 + 70 * Math.abs(Math.sin(u * 8)), ra: turn ? 20 : 90, look: turn ? -6 : 8, lean: turn ? 0 : 8 }, t, { flip: turn }) + redFlag(860, 990, t, 1, u / .4);
  },
  tau(u, D, t) { // she lies in the hammock, arms folded, a tiny "I'm fine" bubble and days ticking by (tally marks)
    let s = `<path d="M200,${Y(820)} Q540,${Y(960)} 880,${Y(820)}" stroke="#e8dcc8" stroke-width="30" fill="none"/>` + `<g transform="rotate(90 540 ${Y(880)})">` + woman(540, Y(760), .7, { la: 60, ra: 60, look: 0 }, t) + `</g>`;
    s += `<g transform="translate(420,${Y(700)})"><rect x="-80" y="-30" width="160" height="60" rx="30" fill="#fff"/><text y="10" text-anchor="middle" font-family="Jost" font-weight="600" font-size="30" fill="${INK}">I'm fine</text></g>`;
    const n = Math.min(21, Math.floor(u / D * 22));
    for (let k = 0; k < n; k++) s += `<line x1="${640 + (k % 7) * 22}" y1="${Y(640 + Math.floor(k / 7) * 50)}" x2="${640 + (k % 7) * 22}" y2="${Y(680 + Math.floor(k / 7) * 50)}" stroke="${C.cream}" stroke-width="4"/>`;
    return s + redFlag(960, 1000, t, .9, (u - .3) / .4);
  },
  gem(u, D, t) { // at the arcade he fires off a message bubble instantly… then fades out, leaving an empty spot
    const fade = cl((u - D * .5) / .6);
    return `<g opacity="${1 - fade}">` + man(430, Y(780), .84, { la: 20, ra: 110, look: 6 }, t) + `</g><g transform="translate(640,${Y(700)})" opacity="${cl(u / .3)}"><rect x="-70" y="-30" width="140" height="60" rx="30" fill="#3b1462" stroke="${C.gold}" stroke-width="2"/><text y="10" text-anchor="middle" font-family="Jost" font-size="28" fill="${C.gold2}">haha yes</text></g>` + redFlag(860, 1000, t, .9, (u - .3) / .4);
  },
  can(u, D, t) { // in the darkroom she pins up one more photo: a dated memory, "2019", then a whole row
    const p = eo(cl(u / 1));
    return woman(380, Y(760), .84, { la: 20, ra: 150, look: 6 }, t) + `<g transform="translate(560,${Y(lerp(860, 720, p))})"><rect x="-60" y="-45" width="120" height="90" fill="#f4ead8"/><text y="10" text-anchor="middle" font-family="Caveat" font-size="38" fill="#8c3f5e">2019</text></g>` + redFlag(880, 990, t, .9, (u - .3) / .4);
  },
  leo(u, D, t) { // in the rink spotlight she spins, then stops, arms out, waiting: little clapping hands pop up around
    let s = woman(540, Y(830), .84, { la: 140, ra: 140, look: 0 }, t);
    for (let k = 0; k < 5; k++) { const p = cl((u - .4 - k * .25) / .3); if (p > 0) s += `<text x="${180 + k * 180}" y="${Y(700 - (k % 2) * 40)}" text-anchor="middle" font-family="Jost" font-weight="700" font-size="34" fill="${C.gold2}" opacity="${p}">clap</text>`; }
    return s + redFlag(900, 1080, t, .9, (u - .3) / .4);
  },
  vir(u, D, t) { // at the bike shop he holds out a wrench and a checklist; she just opens her arms for a hug
    return man(380, Y(780), .84, { la: 20, ra: 100, look: 6 }, t) + `<rect x="450" y="${Y(840)}" width="70" height="90" fill="#f4ead8"/>${[0, 1, 2].map(k => `<line x1="460" y1="${Y(860 + k * 22)}" x2="510" y2="${Y(860 + k * 22)}" stroke="#8c3f5e" stroke-width="3"/>`).join('')}` +
      woman(680, Y(790), .82, { la: 120, ra: 120, look: -6 }, t, { flip: true }) + redFlag(930, 1000, t, .9, (u - .3) / .4);
  },
  twist(u, D, t) { // the station board stops on a blank flap; a single red flag on the floor slowly turns into a small heart
    const p = eo(cl((u - 1) / 2));
    return board(t, 0, 0) + `<g opacity="${1 - p}">${redFlag(540, 1310, t, 1, 1)}</g><g opacity="${p}" transform="translate(540,${Y(1260)}) scale(${p})">${heart(0, 0, 2.4, C.rose)}</g>` + woman(200, Y(1110), .78, { la: 20, ra: 20, look: 8 }, t);
  },
  lib(u, D, t) { // at the terrace table she nods to the left, nods to the right, nods to everyone (a ghostly ex figure too)
    const n = Math.sin(u * 5) * 8;
    return man(240, Y(800), .8, { la: 20, ra: 60, look: 6 }, t) + `<g opacity=".45">` + man(860, Y(800), .8, { la: 20, ra: 20, look: -6 }, t, { flip: true }) + `</g>` + woman(540, Y(800), .82, { la: 40, ra: 40, look: n }, t) + redFlag(960, 1090, t, .8, (u - .3) / .4);
  },
  sco(u, D, t) { // in the chess club he quietly moves a piece and watches you from under the lamp
    const m = eo(cl((u - .6) / .8));
    return man(300, Y(780), .84, { la: 20, ra: 100, look: 8 }, t) + `<g transform="translate(${lerp(560, 640, m)},${Y(lerp(1020, 1000, m))})"><path d="M-14,0 h28 l-6,-40 q8,-14 0,-24 h-16 q-8,10 0,24Z" fill="${INK}"/></g>` + woman(820, Y(790), .8, { la: 20, ra: 20, look: -6 }, t, { flip: true }) + redFlag(980, 1000, t, .8, (u - .3) / .4);
  },
  sag(u, D, t) { // at gate 12 he hands her a ring box… and walks off toward the gate with a backpack
    const w = eo(cl((u - D * .45) / 1.4));
    return woman(320, Y(780), .84, { la: 20, ra: 60, look: 6 }, t) + man(lerp(460, 900, w), Y(780), .84, { la: 30 * Math.sin(u * 8) * w + 20, ra: w > .1 ? 20 : 100, look: w > .1 ? 6 : -6 }, t, { flip: w < .1 }) + `<rect x="${lerp(460, 900, w) + 20}" y="${Y(860)}" width="44" height="70" rx="10" fill="#c8584a"/>` + redFlag(160, 1100, t, .8, (u - .3) / .4);
  },
  cap(u, D, t) { // at the loft whiteboard she writes "feelings" in the Q4 column and caps the marker
    const p = cl((u - .4) / 1.2), w = 'feelings';
    return woman(300, Y(800), .84, { la: 20, ra: 150, look: 8 }, t) + `<text x="795" y="${Y(700)}" text-anchor="middle" font-family="Caveat" font-size="44" fill="#e0483a">${w.slice(0, Math.floor(p * w.length))}</text>` + redFlag(980, 1100, t, .8, (u - .3) / .4);
  },
  aqu(u, D, t) { // on the dish rooftop he waves at the whole sky; behind him his phone buzzes, ignored, on a ledge
    const b = Math.sin(t * 30) * 3 * (Math.floor(t * 2) % 2);
    return man(560, Y(720), .84, { la: 160, ra: 150, look: -10 }, t) + `<rect x="${250 + b}" y="${Y(940)}" width="30" height="50" rx="6" fill="#cfe0ff"/><text x="265" y="${Y(920)}" text-anchor="middle" font-family="Jost" font-weight="700" font-size="26" fill="${C.gold2}">3</text>` + redFlag(900, 1100, t, .8, (u - .3) / .4);
  },
  pis(u, D, t) { // in the aquarium tunnel she looks at him; his reflection in the glass is a glowing, idealised version
    return man(640, Y(790), .84, { la: 20, ra: 20, look: -6 }, t, { flip: true }) + `<g opacity=".4" filter="url(#glow)">` + man(800, Y(640), .7, { la: 140, ra: 140, look: -6 }, t, { flip: true }) + `</g>` + woman(400, Y(790), .82, { la: 20, ra: 110, look: 8 }, t) + redFlag(180, 1100, t, .8, (u - .3) / .4);
  },
  cta(u, D, t) { return SCENES.hook(u, D, t); },
};
