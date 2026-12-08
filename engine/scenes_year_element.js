// Scenes for 049 "Your Birth Year's Last Digit Is Your Element" (2026-12-08). §4d: new places only — a pond of numbered stepping stones,
// a bell tower, a waterfall pool, a treehouse, a beach bonfire, terraced hills, a horse made of stars over a meadow. Y(v) = screen y -> drawing y.
var Y = v => v - LIFT;
var INK = '#24103a';
function wallE(c) { return `<rect x="-60" y="${Y(-200)}" width="1200" height="2600" fill="${c}"/>`; }
function floorE(y, c1, c2) { const id = 'ef' + Math.round(y); return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs><rect x="-60" y="${Y(y)}" width="1200" height="1400" fill="url(#${id})"/>`; }
function glowE(x, y, r, c, a = 1) { return `<circle cx="${x}" cy="${Y(y)}" r="${r * 3.2}" fill="${c}" opacity="${.16 * a}" filter="url(#blur20)"/><circle cx="${x}" cy="${Y(y)}" r="${r}" fill="${c}" opacity="${a}"/>`; }
function starsE(t, n, y0, y1, seed = 0) { let s = ''; for (let k = 0; k < n; k++) s += `<circle cx="${rnd(k + seed) * 1080}" cy="${Y(y0 + rnd(k + seed + 300) * (y1 - y0))}" r="${1 + rnd(k + seed + 7) * 2}" fill="#fff" opacity="${.3 + .6 * Math.abs(Math.sin(t * 1.2 + k))}"/>`; return s; }
// the ten stepping stones (0..9) laid in a gentle S across the pond, near ones bigger
var STONES = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(k => { const q = k / 9; return [540 + Math.sin(q * Math.PI * 1.6 + .4) * 330 * (1 - q * .4), 1300 - q * 360, 70 - q * 34]; });
var ELC = ['#c8c8d8', '#c8c8d8', '#6aa8d8', '#6aa8d8', '#7ac07a', '#7ac07a', '#ff8a5a', '#ff8a5a', '#c9a060', '#c9a060'];
function stone(k, lit) { const [x, y, r] = STONES[k]; return `<ellipse cx="${x}" cy="${Y(y + r * .25)}" rx="${r * 1.15}" ry="${r * .42}" fill="#2a1a3a" opacity=".5"/><ellipse cx="${x}" cy="${Y(y)}" rx="${r}" ry="${r * .42}" fill="#7a6a88" filter="url(#ppr)"/>${lit > 0 ? `<ellipse cx="${x}" cy="${Y(y)}" rx="${r * 1.4}" ry="${r * .6}" fill="${ELC[k]}" opacity="${.35 * lit}" filter="url(#blur8)"/>` : ''}<text x="${x}" y="${Y(y) + r * .18}" text-anchor="middle" font-family="Cinzel" font-weight="700" font-size="${r * .62}" fill="${lit > 0 ? ELC[k] : C.gold}" opacity="${.65 + .35 * lit}">${k}</text>`; }
// ---------- places ----------
SETS.stones = function (t) { // a still pond at night in a hollow of reeds, ten numbered stepping stones across it
  let s = starsE(t, 60, 0, 760, 5) + `<path d="M-60,${Y(820)} Q300,${Y(760)} 600,${Y(800)} T1140,${Y(780)} L1140,${Y(1950)} L-60,${Y(1950)}Z" fill="${C.m2}"/>`;
  s += `<ellipse cx="540" cy="${Y(1180)}" rx="760" ry="330" fill="${C.sky1}"/><ellipse cx="540" cy="${Y(1180)}" rx="760" ry="330" fill="none" stroke="${C.m3}" stroke-width="30"/>`;
  for (let k = 0; k < 9; k++) s += `<path d="M${(k * 137 + t * 12) % 1000 + 40},${Y(950 + (k % 4) * 90)} q30,-5 60,0" stroke="#e8e0ff" stroke-width="2" fill="none" opacity=".25"/>`;
  for (let k = 0; k < 22; k++) { const x = k < 11 ? rnd(k) * 220 - 40 : 860 + rnd(k) * 240, h = 80 + rnd(k + 5) * 120; s += `<path d="M${x},${Y(1000 + rnd(k + 9) * 300)} q${(rnd(k + 2) - .5) * 30},-${h / 2} ${(rnd(k + 3) - .5) * 40},-${h}" stroke="#4a6a5a" stroke-width="5" fill="none"/>`; }
  return s;
};
SETS.stones2 = SETS.stones; SETS.stones3 = SETS.stones;
SETS.belltower = function (t) { // inside an open bell tower: stone arches, a great bronze bell, the town asleep far below
  let s = starsE(t, 50, 0, 1100, 15) + `<rect x="-60" y="${Y(1000)}" width="1200" height="200" fill="${C.m3}"/>`;
  for (let k = 0; k < 14; k++) s += `<rect x="${-40 + k * 85}" y="${Y(1000 - 40 - rnd(k) * 80)}" width="70" height="${40 + rnd(k) * 80}" fill="${C.m2}"/><rect x="${-20 + k * 85}" y="${Y(990 - rnd(k) * 60)}" width="10" height="12" fill="#ffd9a0" opacity="${rnd(k + 3) > .5 ? .7 : 0}"/>`;
  s += `<path d="M-60,${Y(-200)} L1140,${Y(-200)} L1140,${Y(1150)} L960,${Y(1150)} L960,${Y(520)} Q540,${Y(220)} 120,${Y(520)} L120,${Y(1150)} L-60,${Y(1150)}Z" fill="#5a4a62" filter="url(#ppr)"/>`;
  for (let r = 0; r < 8; r++) s += `<line x1="-60" y1="${Y(600 + r * 70)}" x2="120" y2="${Y(600 + r * 70)}" stroke="#4a3a52" stroke-width="3"/><line x1="960" y1="${Y(600 + r * 70)}" x2="1140" y2="${Y(600 + r * 70)}" stroke="#4a3a52" stroke-width="3"/>`;
  s += `<rect x="-60" y="${Y(1150)}" width="1200" height="800" fill="#4a3a52"/><rect x="-60" y="${Y(1150)}" width="1200" height="14" fill="#6a5a72"/>`;
  return s;
};
SETS.belltower2 = SETS.belltower;
SETS.waterfall = function (t) { // a waterfall into a round pool, ferns and rocks, mist
  let s = starsE(t, 40, 0, 500, 25) + `<path d="M-60,${Y(400)} L380,${Y(400)} L380,${Y(1060)} L-60,${Y(1060)}Z M700,${Y(380)} L1140,${Y(380)} L1140,${Y(1060)} L700,${Y(1060)}Z" fill="#3a2e4a" filter="url(#ppr)"/>`;
  s += `<rect x="380" y="${Y(420)}" width="320" height="640" fill="#8ab8e0" opacity=".55"/>`;
  for (let k = 0; k < 12; k++) { const x = 395 + k * 26, ph = (t * .9 + rnd(k)) % 1; s += `<line x1="${x}" y1="${Y(420 + ph * 600)}" x2="${x}" y2="${Y(420 + ph * 600 + 120)}" stroke="#e8f4ff" stroke-width="5" opacity=".6"/>`; }
  s += `<ellipse cx="540" cy="${Y(1100)}" rx="560" ry="90" fill="#4a6aa0"/><ellipse cx="540" cy="${Y(1070)}" rx="240" ry="40" fill="#fff" opacity=".35" filter="url(#blur8)"/>`;
  [[80, 1100], [1000, 1110], [300, 1140]].forEach(([x, y]) => s += `<ellipse cx="${x}" cy="${Y(y)}" rx="110" ry="50" fill="#4a3a5a" filter="url(#ppr)"/>`);
  return s + floorE(1170, '#3a3a52', C.sky0);
};
SETS.waterfall2 = SETS.waterfall;
SETS.treehouse = function (t) { // a huge old tree with a treehouse, a rope ladder, paper lanterns in the branches
  let s = starsE(t, 50, 0, 700, 35) + floorE(1120, '#3e4a3e', C.sky0);
  s += `<path d="M440,${Y(1130)} C470,${Y(900)} 430,${Y(700)} 470,${Y(420)} L610,${Y(420)} C650,${Y(700)} 610,${Y(900)} 650,${Y(1130)}Z" fill="#5a3a3a" filter="url(#ppr)"/>`;
  [[300, 520, 230], [780, 500, 250], [540, 470, 240], [200, 660, 190], [880, 660, 200]].forEach(([x, y, r]) => s += `<circle cx="${x}" cy="${Y(y)}" r="${r}" fill="#2e4a3e" opacity=".95"/>`);
  s += `<g filter="url(#ppr)"><rect x="360" y="${Y(600)}" width="360" height="30" fill="#8a5a4a"/><rect x="400" y="${Y(470)}" width="280" height="130" fill="#9a6a52"/><path d="M380,${Y(470)} L540,${Y(390)} L700,${Y(470)}Z" fill="#6a3f36"/><rect x="510" y="${Y(510)}" width="60" height="70" fill="#ffd9a0" opacity=".85"/></g>`;
  s += `<line x1="380" y1="${Y(630)}" x2="380" y2="${Y(1060)}" stroke="#c9a08a" stroke-width="4"/><line x1="420" y1="${Y(630)}" x2="420" y2="${Y(1060)}" stroke="#c9a08a" stroke-width="4"/>${[0, 1, 2, 3, 4, 5].map(k => `<line x1="380" y1="${Y(680 + k * 70)}" x2="420" y2="${Y(680 + k * 70)}" stroke="#c9a08a" stroke-width="4"/>`).join('')}`;
  [[230, 640], [850, 620], [720, 480], [340, 480]].forEach(([x, y], i) => s += glowE(x, y + Math.sin(t + i) * 6, 12, ['#ffb0a0', '#ffe2a0', '#c8a0ff', '#a0e0c0'][i], .9));
  return s;
};
SETS.treehouse2 = SETS.treehouse;
SETS.bonfire = function (t) { // a beach at night: a driftwood bonfire, sparks rising, waves behind
  let s = starsE(t, 60, 0, 850, 45) + `<rect x="-60" y="${Y(900)}" width="1200" height="200" fill="${C.sky2}" opacity=".6"/>`;
  for (let k = 0; k < 6; k++) s += `<path d="M-60,${Y(940 + k * 30)} Q${270 + k * 30},${Y(925 + k * 30 + 8 * Math.sin(t + k))} 540,${Y(940 + k * 30)} T1140,${Y(940 + k * 30)}" stroke="#e8e0ff" stroke-width="2" fill="none" opacity="${.3 - k * .03}"/>`;
  return s + floorE(1100, '#8a6a6a', '#3a2a3a');
};
SETS.bonfire2 = SETS.bonfire;
SETS.terraces = function (t) { // terraced hills stepping down a valley, a farmhouse with a lit window
  let s = starsE(t, 50, 0, 600, 55);
  for (let k = 0; k < 7; k++) { const y = 700 + k * 85; s += `<path d="M-60,${Y(y)} Q300,${Y(y - 40 + k * 5)} 600,${Y(y - 10)} T1140,${Y(y - 30)} L1140,${Y(y + 85)} L-60,${Y(y + 85)}Z" fill="${['#5a4a3a', '#6a5a3a', '#4a5a3a', '#6a5a42', '#5a5a3a', '#6a5a3e', '#5a4e3a'][k]}"/><path d="M-60,${Y(y)} Q300,${Y(y - 40 + k * 5)} 600,${Y(y - 10)} T1140,${Y(y - 30)}" stroke="#c9a060" stroke-width="3" fill="none" opacity=".5"/>`; }
  s += `<g filter="url(#ppr)"><rect x="780" y="${Y(700)}" width="160" height="110" fill="#c9a08a"/><path d="M760,${Y(700)} L860,${Y(630)} L960,${Y(700)}Z" fill="#6a3f36"/><rect x="840" y="${Y(735)}" width="40" height="40" fill="#ffd9a0"/></g>${glowE(860, 755, 6, '#ffd9a0', .7)}`;
  return s + floorE(1300, '#4a4030', C.sky0);
};
SETS.terraces2 = SETS.terraces;
SETS.horse = function (t) { // a wide meadow under a huge sky: a horse made of fire-coloured stars gallops across it
  let s = starsE(t, 90, 0, 1000, 65) + `<path d="M-60,${Y(1000)} Q400,${Y(950)} 1140,${Y(990)} L1140,${Y(1950)} L-60,${Y(1950)}Z" fill="${C.m2}"/>`;
  for (let k = 0; k < 30; k++) s += `<path d="M${rnd(k + 90) * 1080},${Y(1100 + rnd(k + 91) * 300)} q-4,-20 0,-36" stroke="#5a6a4a" stroke-width="3" fill="none"/>`;
  return s;
};
// ---------- props ----------
function bell(x, y, r, sw) { return `<g transform="translate(${x},${Y(y)}) rotate(${sw})"><rect x="-8" y="-40" width="16" height="40" fill="#5a3a2a"/><path d="M${-r * .5},0 C${-r * .5},${r * .6} ${-r},${r * .9} ${-r * 1.05},${r * 1.25} L${r * 1.05},${r * 1.25} C${r},${r * .9} ${r * .5},${r * .6} ${r * .5},0Z" fill="#c9903a" filter="url(#ppr)"/><path d="M${-r * .3},${r * .15} C${-r * .3},${r * .6} ${-r * .6},${r * .8} ${-r * .7},${r * 1.1}" stroke="#ffe0a0" stroke-width="6" fill="none" opacity=".5"/><circle cx="0" cy="${r * 1.32}" r="${r * .14}" fill="#8a5a2a"/></g>`; }
function fire(x, y, sc, t) { return `<g transform="translate(${x},${Y(y)}) scale(${sc})">${[[-40, 0], [40, 0], [0, 0]].map(([dx], i) => `<rect x="${-70 + i * 20}" y="-6" width="140" height="14" rx="7" fill="#6a4a3a" transform="rotate(${[-15, 15, 0][i]})"/>`).join('')}${[0, 1, 2, 3].map(k => `<path d="M${-36 + k * 24},0 q${-14 + 6 * Math.sin(t * 7 + k)},-60 ${4},-${100 + 20 * Math.sin(t * 5 + k)} q14,50 16,100Z" fill="${['#ff6a3a', '#ffc94a', '#ff8f5a', '#ffe08a'][k]}"/>`).join('')}</g>${glowE(x, y - 50 * sc, 30 * sc, '#ffb070', .5)}`; }
function sprout(x, y, s) { return `<g transform="translate(${x},${Y(y)}) scale(${s})"><path d="M0,0 q-4,-30 0,-56" stroke="#8ad08a" stroke-width="6" fill="none"/><ellipse cx="-14" cy="-44" rx="14" ry="7" fill="#9ae09a"/><ellipse cx="14" cy="-54" rx="14" ry="7" fill="#9ae09a"/></g>`; }
var HORSE = [[0, 0], [60, -30], [130, -40], [200, -30], [250, -80], [280, -130], [310, -110], [270, -40], [240, 20], [220, 90], [150, 30], [60, 40], [20, 100], [-20, 30], [-60, -40]];
// ---------- scenes ----------
var SCENES = {
  hook(u, D, t) { // ten numbered stones in the pond light up one by one; she stands at the edge deciding
    const L = cl(u / (D * .85)) * 10; let s = '';
    for (let k = 9; k >= 0; k--) s += stone(k, cl(L - k));
    return s + woman(180, Y(1150), .8, { la: 15, ra: 50, look: 8 }, t);
  },
  how(u, D, t) { // she hops across, stone to stone; a little note shows "Jan / early Feb → the year before"
    const p = eio(u / (D * .85)) * 6, k = Math.floor(p), f = p - k, a = STONES[Math.min(9, k)], b = STONES[Math.min(9, k + 1)];
    const x = lerp(a[0], b[0], f), y = lerp(a[1], b[1], f) - Math.sin(f * Math.PI) * 60, sc = lerp(.85, .55, (k + f) / 9);
    let s = ''; for (let j = 9; j >= 0; j--) s += stone(j, j <= k ? .6 : 0);
    const n = cl((u - 2.4) / .8);
    s += `<g opacity="${n}"><rect x="290" y="${Y(560)}" width="500" height="150" rx="20" fill="${C.cream}" filter="url(#ppr)" transform="rotate(-2 540 ${Y(635)})"/><text x="540" y="${Y(625)}" text-anchor="middle" font-family="Cormorant" font-style="italic" font-weight="700" font-size="44" fill="#4a2e62">born Jan – early Feb?</text><text x="540" y="${Y(680)}" text-anchor="middle" font-family="Cinzel" font-weight="700" font-size="34" fill="${C.rose}">use the year before</text></g>`;
    return s + woman(x, Y(y - 254 * sc), sc, { la: 40, ra: 40, look: 0 }, t);
  },
  m1(u, D, t) { // in the bell tower she holds the rope steady; the great bell rings exactly on time
    const r = cl((u - .6) / .3), sw = Math.sin(u * 4) * 10 * cl(u - .5);
    let s = bell(540, 560, 110, sw);
    for (let k = 0; k < 3; k++) { const ph = cl((u - .8 - k * .35) / 1.4); if (ph > 0 && ph < 1) s += `<circle cx="540" cy="${Y(700)}" r="${120 + ph * 380}" fill="none" stroke="${C.gold}" stroke-width="4" opacity="${(1 - ph) * .6}"/>`; }
    s += `<line x1="${540 + sw * 3}" y1="${Y(640)}" x2="640" y2="${Y(980)}" stroke="#c9a08a" stroke-width="5"/>`;
    return s + woman(600, Y(905), .9, { la: 15, ra: 150, look: -2 }, t);
  },
  m2(u, D, t) { // the stiff metal rail bends into a soft curve — and nothing breaks
    const b = eio((u - .3) / (D * .7));
    let s = bell(540, 560, 110, 0);
    s += `<path d="M180,${Y(1000)} Q540,${Y(1000 - 160 * b)} 900,${Y(1000)}" stroke="#c8c8d8" stroke-width="18" fill="none" stroke-linecap="round" filter="url(#ppr)"/>`;
    s += `<path d="M180,${Y(1000)} Q540,${Y(1000 - 160 * b)} 900,${Y(1000)}" stroke="#fff" stroke-width="4" fill="none" opacity=".5"/>`;
    for (let k = 0; k < 5; k++) s += `<circle cx="${300 + k * 120}" cy="${Y(980 - 140 * b * Math.sin((k + 1) / 6 * Math.PI))}" r="5" fill="${C.gold}" opacity="${b}" filter="url(#glow)"/>`;
    return s + woman(540, Y(1000 - 150 * b - 228), .9, { la: 60, ra: 60, look: 0 }, t);
  },
  w1(u, D, t) { // she wades into the pool; a wall of rock stands in the way, and the water curls around it and her
    const q = cl(u / (D * .9));
    let s = `<path d="M600,${Y(1150)} L720,${Y(1150)} L700,${Y(1000)} L620,${Y(990)}Z" fill="#4a3a5a" filter="url(#ppr)"/>`;
    for (let k = 0; k < 4; k++) { const ph = (u * .6 + k / 4) % 1; s += `<path d="M${560 + ph * 40},${Y(1080)} Q660,${Y(1060 - 40 * ph)} ${760 + ph * 60},${Y(1080)}" stroke="#e8f4ff" stroke-width="4" fill="none" opacity="${.7 * (1 - ph) * q}"/>`; }
    return s + woman(420, Y(880), .85, { la: 20, ra: 40, look: 6 }, t) + `<ellipse cx="460" cy="${Y(1110)}" rx="110" ry="22" fill="#4a6aa0" opacity=".9"/>`;
  },
  w2(u, D, t) { // by the pool at night she hears little coloured sounds rising from the water — the feelings no one says
    let s = '';
    for (let k = 0; k < 9; k++) { const ph = ((u * .5 + k / 9) % 1); s += `<circle cx="${300 + rnd(k + 60) * 480 + Math.sin(t + k) * 20}" cy="${Y(1080 - ph * 520)}" r="${8 + rnd(k) * 10}" fill="${['#e9a0b4', '#a0b4e9', '#f6d49a', '#a0d6b4'][k % 4]}" opacity="${Math.sin(ph * Math.PI) * .8}" filter="url(#glow)"/>`; }
    return s + woman(240, Y(905), .9, { la: 15, ra: 120, look: 8, lean: 4 }, t);
  },
  o1(u, D, t) { // under the tree she plants seeds; around her, children's saplings shoot up and lean towards her
    const g = eo(u / (D * .85));
    let s = ''; [[200, 1180], [320, 1210], [760, 1200], [880, 1170], [640, 1230]].forEach(([x, y], i) => s += sprout(x, y, g * (.8 + .4 * rnd(i))));
    return s + woman(520, Y(980), .85, { la: 40, ra: 90, look: 4, lean: 10 }, t) + person(720, Y(1040), .55, { la: 30, ra: 60, look: -4 }, t, { who: 'kid', flip: true });
  },
  o2(u, D, t) { // a shaft of moonlight falls through the leaves onto her own little sprout; she keeps it, smiling
    const g = eio(u / (D * .8));
    let s = `<path d="M520,${Y(260)} L600,${Y(260)} L700,${Y(1220)} L420,${Y(1220)}Z" fill="#fff6d0" opacity="${.12 * g}" filter="url(#blur20)"/>`;
    s += sprout(560, 1200, .8 + .8 * g) + glowE(560, 1170, 10, '#c8ffb0', .5 * g);
    return s + woman(420, Y(960), .85, { la: 15, ra: 60, look: 6 }, t);
  },
  f1(u, D, t) { // she arrives at the beach bonfire; the flame leaps up and the friends around it brighten
    const b = eo((u - .4) / 1.2);
    let s = fire(540, 1150, .9 + .5 * b, t);
    for (let k = 0; k < 14; k++) { const ph = (t * .5 + rnd(k)) % 1; s += `<circle cx="${540 + (rnd(k + 3) - .5) * 160 + Math.sin(t * 2 + k) * 20}" cy="${Y(1080 - ph * 500)}" r="3" fill="#ffc94a" opacity="${(1 - ph) * b}"/>`; }
    return s + man(260, Y(930), .85, { la: 10, ra: 40 + 30 * b, look: 6 }, t) + person(820, Y(1000), .6, { la: 40 * b, ra: 10, look: -6 }, t, { who: 'kid', flip: true }) + woman(680, Y(925), .85, { la: 15, ra: 70, look: -4 }, t, { flip: true });
  },
  f2(u, D, t) { // later, alone, the fire sinks to embers; then he comes back with an armful of driftwood
    const e = 1 - eo(u / (D * .5)), back = eo((u - D * .5) / (D * .45));
    let s = fire(540, 1150, .4 + .5 * e + .4 * back, t);
    s += woman(380, Y(935), .85, { la: 10, ra: 10, look: 4, lean: 6 }, t);
    s += `<g opacity="${back}">${man(lerp(1000, 720, back), Y(925), .85, { la: 90, ra: 90, look: -4 }, t, { flip: true })}<rect x="${lerp(1000, 720, back) - 60}" y="${Y(1030)}" width="120" height="16" rx="8" fill="#8a6a5a" transform="rotate(-8 ${lerp(1000, 720, back)} ${Y(1030)})"/></g>`;
    return s;
  },
  e1(u, D, t) { // on the terraces, people walk up the paths towards the farmhouse light where she waits
    const w = eo(u / D);
    let s = '';
    [[150, 1280, .7, 'man'], [900, 1220, .55, 'kid'], [300, 1100, .5, 'grandpa']].forEach(([x, y, sc, who], i) => { const yy = y - 120 * w * (i + 1) / 3, xx = lerp(x, 760, w * .35); s += who === 'man' ? man(xx, Y(yy - 254 * sc), sc, { la: 20 * Math.sin(u * 6), ra: -20 * Math.sin(u * 6), look: 4 }, t) : person(xx, Y(yy - 254 * sc), sc, { la: 20, ra: 10, look: 4 }, t, { who }); });
    return s + woman(700, Y(800 - 254 * .5 + 20), .5, { la: 120, ra: 15, look: -4 }, t);
  },
  e2(u, D, t) { // in the farmhouse doorway the man wraps a warm shawl around her shoulders; she lets him
    const h = eo((u - .3) / 1.2);
    let s = `<g filter="url(#ppr)"><rect x="300" y="${Y(560)}" width="480" height="600" fill="#c9a08a"/><rect x="420" y="${Y(700)}" width="240" height="460" fill="#ffd9a0"/></g>${glowE(540, 950, 60, '#ffd9a0', .4)}`;
    s += woman(500, Y(920), .9, { la: 15, ra: 15, look: 2 }, t) + man(lerp(640, 590, h), Y(912), .9, { la: 10, ra: 120 * h, look: -4 }, t, { flip: true });
    s += `<path d="M${480 - 50},${Y(1000)} Q500,${Y(970)} ${540 + 30},${Y(1000)} L${540 + 40},${Y(1080)} Q500,${Y(1060)} ${470 - 50},${Y(1080)}Z" fill="${C.rose}" opacity="${h}" filter="url(#ppr)"/>`;
    return s;
  },
  year(u, D, t) { // a horse drawn in fire-coloured stars gallops across the sky over the meadow; "2026 · FIRE"
    const g = cl(u / (D * .6)), x0 = lerp(80, 380, eo(u / D)), y0 = 560;
    let s = '', d = '';
    HORSE.forEach(([x, y], i) => { if (g * HORSE.length > i) { const X = x0 + x * 1.4, YY = y0 + y * 1.4 + Math.sin(t * 6 + i) * 4; d += (d ? ' L' : 'M') + X + ',' + Y(YY); s += `<circle cx="${X}" cy="${Y(YY)}" r="7" fill="#ffd28a" filter="url(#glow)"/>`; } });
    s = `<path d="${d}" stroke="#ff8a5a" stroke-width="4" fill="none" opacity=".8" filter="url(#glow)"/>` + s;
    s += `<text x="540" y="${Y(880)}" text-anchor="middle" font-family="Cinzel" font-weight="700" font-size="56" letter-spacing="6" fill="#ffb070" opacity="${cl((u - 1.2) / .8)}" filter="url(#glow)">2026 · FIRE</text>`;
    return s + woman(460, Y(905), .85, { la: 15, ra: 130, look: 10 }, t) + man(560, Y(908), .82, { la: 10, ra: 10, look: 10 }, t);
  },
  cta(u, D, t) { // all ten stones glow in their element colours; she stands on the bank pointing to hers
    let s = ''; for (let k = 9; k >= 0; k--) s += stone(k, 1);
    return s + woman(180, Y(1150), .8, { la: 15, ra: 120, look: 8 }, t);
  },
};
