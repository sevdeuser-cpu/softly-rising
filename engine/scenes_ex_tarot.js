// Scenes for 064 "Pick a Card: Is Your Ex Coming Back?" (2026-12-16). K9, pillar 2, S3 pick, direct-address opening.
// Cards: Six of Cups (they remember / old you), Eight of Cups (the kindest no), Judgement (the one who comes back is you).
// §4d new places: a lantern-lit canal with a small boat (the card table), a schoolyard at dusk with chalk hearts and a swing,
// a rocky moonlit shore with eight cups in a row and a path up the cliffs, an old river ferry at first light, a dawn hilltop.
var Y = v => v - LIFT;
var INK = '#24103a';
function wallE(c) { return `<rect x="-60" y="${Y(-200)}" width="1200" height="2600" fill="${c}"/>`; }
function floorE(y, c1, c2) { const id = 'ex' + Math.round(y) + c1.slice(1, 4); return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs><rect x="-60" y="${Y(y)}" width="1200" height="1400" fill="url(#${id})"/>`; }
function glowE(x, y, r, c, a = 1) { return `<circle cx="${x}" cy="${Y(y)}" r="${r * 3.2}" fill="${c}" opacity="${.16 * a}" filter="url(#blur20)"/><circle cx="${x}" cy="${Y(y)}" r="${r}" fill="${c}" opacity="${a}"/>`; }
function starsE(t, n, x0, x1, y0, y1, seed = 0) { let s = ''; for (let k = 0; k < n; k++) s += `<circle cx="${x0 + rnd(k + seed) * (x1 - x0)}" cy="${Y(y0 + rnd(k + seed + 300) * (y1 - y0))}" r="${1 + rnd(k + seed + 7) * 2}" fill="#fff" opacity="${.3 + .6 * Math.abs(Math.sin(t * 1.2 + k))}"/>`; return s; }
function topShade() { return `<defs><linearGradient id="tsh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2d1150" stop-opacity=".78"/><stop offset="1" stop-color="#2d1150" stop-opacity="0"/></linearGradient></defs><rect x="-60" y="${Y(-200)}" width="1200" height="780" fill="url(#tsh)"/>`; }
function cup(x, y, s = 1, c = C.gold) { return `<g transform="translate(${x},${Y(y)}) scale(${s})"><path d="M-22,-40 h44 q0,40 -22,46 q-22,-6 -22,-46Z" fill="${c}"/><rect x="-3" y="6" width="6" height="22" fill="${c}"/><rect x="-14" y="26" width="28" height="6" rx="3" fill="${c}"/></g>`; }
// card face art (inside a 100x160 card centred at 0,0)
var FACE = {
  six: () => [[-26, -30], [0, -30], [26, -30], [-26, 10], [0, 10], [26, 10]].map(([x, y]) => `<g transform="translate(${x},${y}) scale(.42)"><path d="M-22,-40 h44 q0,40 -22,46 q-22,-6 -22,-46Z" fill="${C.gold2}"/><rect x="-3" y="6" width="6" height="22" fill="${C.gold2}"/></g>`).join('') + heart(0, 34, .9, C.gold2),
  eight: () => `<path d="M-32,-46 a20,20 0 1,0 22,-14 a15,15 0 1,1 -22,14Z" fill="${C.gold2}"/>` + [-30, -10, 10, 30].map(x => `<rect x="${x - 6}" y="20" width="12" height="16" fill="${C.gold2}"/>`).join('') + [-20, 0, 20, 40].map(x => `<rect x="${x - 16}" y="0" width="12" height="16" fill="${C.gold2}" opacity=".7"/>`).join('') + `<path d="M-30,58 L30,-6" stroke="${C.gold2}" stroke-width="2" stroke-dasharray="4 5"/>`,
  judge: () => `<path d="M-10,-50 l40,-12 l-6,10 l6,10 l-40,-6Z" fill="${C.gold2}"/><circle cy="-10" r="8" fill="none" stroke="${C.gold2}" stroke-width="3"/>` + [-24, 0, 24].map(x => `<path d="M${x},50 v-28 m-10,8 l10,-10 l10,10" stroke="${C.gold2}" stroke-width="3" fill="none"/>`).join(''),
};
function card(x, y, sc, flip, face, glow, r = 0) { // flip 0 = back, 1 = face
  const w = Math.abs(Math.cos(flip * Math.PI)), showFace = flip > .5;
  return `<g transform="translate(${x},${Y(y)}) rotate(${r}) scale(${sc * Math.max(.04, w)},${sc})">${glow ? `<rect x="-62" y="-92" width="124" height="184" rx="14" fill="${C.gold2}" opacity="${.35 * glow}" filter="url(#blur8)"/>` : ''}<rect x="-50" y="-80" width="100" height="160" rx="10" fill="${showFace ? '#3b1462' : '#5a2a8a'}" stroke="${C.gold}" stroke-width="3"/>` +
    (showFace ? FACE[face]() : `<rect x="-38" y="-68" width="76" height="136" rx="6" fill="none" stroke="${C.gold}" stroke-width="1.5" opacity=".7"/><path d="M0,-26 l8,18 l20,2 l-15,13 l5,20 l-18,-10 l-18,10 l5,-20 l-15,-13 l20,-2Z" fill="${C.gold}" opacity=".8"/>`) + `</g>`;
}
// the three cards on the boat's little table; open = how many are face up, k = which is being turned (with p progress)
function three(t, k, p, open) {
  const xs = [330, 540, 750], faces = ['six', 'eight', 'judge']; let s = '';
  xs.forEach((x, i) => { const f = i < open ? 1 : i === k ? eo(p) : 0, lift = i === k ? Math.sin(cl(p) * Math.PI) * 40 : 0; s += card(x, 900 - lift, 1.25, f, faces[i], i === k ? 1 : .2, (i - 1) * 4); });
  return s;
}
// ---------- places ----------
SETS.canal = function (t) { // a night canal: old houses with lit windows on both banks, lanterns on a string, a small boat with a table
  let s = wallE('#1a0a2e') + starsE(t, 30, 0, 1080, 150, 500, 4) + glowE(600, 720, 40, '#fff0d0', .9);
  [[-60, 560, 300], [240, 620, 160], [800, 600, 340]].forEach(([x, y, w], k) => { s += `<rect x="${x}" y="${Y(y)}" width="${w}" height="${1060 - y}" fill="${k % 2 ? '#3b1d55' : '#2d1450'}"/>`; for (let r = 0; r < 4; r++) for (let c = 0; c < Math.floor(w / 90); c++) s += `<rect x="${x + 30 + c * 90}" y="${Y(y + 50 + r * 110)}" width="34" height="52" fill="${rnd(k * 9 + r * 3 + c) > .45 ? '#ffd28a' : '#24103a'}" opacity=".85"/>`; });
  s += `<path d="M-60,${Y(520)} Q540,${Y(600)} 1140,${Y(520)}" stroke="#5a3a6a" stroke-width="3" fill="none"/>` + Array.from({ length: 9 }, (_, k) => { const x = k * 135, y = 520 + Math.sin(k / 8 * Math.PI) * 70; return glowE(x, y + 18, 9, '#ffc79a', .9 + .1 * Math.sin(t * 3 + k)); }).join('');
  s += floorE(1060, '#3a2a6a', '#1a0a2e');
  for (let k = 0; k < 10; k++) s += `<rect x="${(k * 130 + t * 20) % 1200 - 60}" y="${Y(1100 + k * 40)}" width="${60 + (k % 3) * 30}" height="4" fill="#ffd28a" opacity=".35"/>`;
  return s;
};
SETS.canal2 = SETS.canal; SETS.canal3 = SETS.canal;
SETS.spread = function (t) { // close on the boat table: velvet cloth, a candle, water lapping
  return wallE('#1a0a2e') + starsE(t, 30, 0, 1080, 300, 700, 9) + floorE(980, '#5a2a6a', '#2d1150') + `<path d="M-60,${Y(980)} h1200" stroke="${C.gold}" stroke-width="4" opacity=".6"/>` + glowE(940, 790, 10, '#ffd28a', .9) + `<rect x="928" y="${Y(800)}" width="24" height="70" fill="#f4ead8"/>`;
};
SETS.spread2 = SETS.spread; SETS.spread3 = SETS.spread;
SETS.schoolyard = function (t) { // an empty schoolyard at dusk: brick wall, a swing set, chalk hearts on the ground, a hoop
  let s = wallE('#c8889a') + glowE(240, 700, 60, '#ffd8a8', .8) + `<rect x="-60" y="${Y(640)}" width="1200" height="360" fill="#8a4a5a"/>`;
  for (let r = 0; r < 9; r++) for (let c = 0; c < 14; c++) s += `<rect x="${-60 + c * 90 + (r % 2) * 45}" y="${Y(650 + r * 38)}" width="84" height="32" fill="#9a5a6a" opacity=".6"/>`;
  s += floorE(1000, '#7a6a8a', '#4a3a5a') + `<path d="M560,${Y(1000)} L620,${Y(720)} L840,${Y(720)} L900,${Y(1000)}" stroke="#3a2a4a" stroke-width="12" fill="none"/>`;
  return s + topShade();
};
SETS.schoolyard2 = SETS.schoolyard;
SETS.cupshore = function (t) { // a moonlit rocky shore: eight cups in a row on the sand, a path up the cliffs to the right
  let s = wallE('#2d1150') + starsE(t, 50, 0, 1080, 150, 760, 21) + `<rect x="-60" y="${Y(800)}" width="1200" height="200" fill="#4a3a7a"/>`;
  for (let k = 0; k < 6; k++) s += `<path d="M${((k * 210 + t * 30) % 1300) - 100},${Y(840 + k * 22)} q40,-6 80,0" stroke="#fff" stroke-width="3" fill="none" opacity=".4"/>`;
  s += `<path d="M700,${Y(1000)} L780,${Y(760)} L900,${Y(620)} L1140,${Y(560)} L1140,${Y(1950)} L700,${Y(1950)}Z" fill="#3b1d55"/><path d="M760,${Y(1000)} q80,-80 60,-140 q-20,-60 80,-120 q60,-40 120,-60" stroke="#8a6aa8" stroke-width="6" fill="none" stroke-dasharray="14 10"/>`;
  return s + floorE(1000, '#6a5a8a', '#3a2a5a');
};
SETS.ferry = function (t) { // a wide misty river at first light: an old wooden ferry reaching the far landing, posts in the water
  let s = wallE('#d8a0b8') + `<rect x="-60" y="${Y(560)}" width="1200" height="300" fill="#fff0e0" opacity=".45" filter="url(#blur20)"/>` + glowE(760, 820, 50, '#fff0d0', .85);
  s += `<rect x="-60" y="${Y(860)}" width="1200" height="1100" fill="#8a7aa8"/>`;
  for (let k = 0; k < 9; k++) s += `<rect x="${((k * 140 + t * 18) % 1300) - 100}" y="${Y(900 + k * 46)}" width="90" height="4" fill="#fff" opacity=".35"/>`;
  s += `<rect x="760" y="${Y(980)}" width="380" height="30" fill="#5a3a4a"/>` + [800, 900, 1000, 1100].map(x => `<rect x="${x}" y="${Y(980)}" width="12" height="110" fill="#4a2a3a"/>`).join('');
  return s + topShade();
};
SETS.dawnhill = function (t) { // a grassy hilltop at sunrise, the sky opening coral and gold
  let s = wallE('#f0a888') + `<rect x="-60" y="${Y(500)}" width="1200" height="500" fill="#ffc79a" opacity=".55" filter="url(#blur20)"/>` + glowE(540, 900, 110, '#fff0c0', .9);
  s += `<path d="M-60,${Y(920)} Q300,${Y(880)} 600,${Y(930)} T1140,${Y(900)} L1140,${Y(1950)} L-60,${Y(1950)}Z" fill="#9a6a8a"/><path d="M-60,${Y(1040)} Q540,${Y(960)} 1140,${Y(1050)} L1140,${Y(1950)} L-60,${Y(1950)}Z" fill="#6a4a6a"/>`;
  for (let k = 0; k < 40; k++) s += `<path d="M${k * 28},${Y(1050)} q${Math.sin(t * 2 + k) * 6},-30 ${Math.sin(t * 2 + k) * 12},-46" stroke="#8a5a7a" stroke-width="3" fill="none"/>`;
  return s + topShade();
};
function boat(x, y) { return `<path d="M${x - 260},${Y(y)} Q${x},${Y(y + 90)} ${x + 260},${Y(y)} L${x + 230},${Y(y + 40)} Q${x},${Y(y + 120)} ${x - 230},${Y(y + 40)}Z" fill="#5a2a3a"/><rect x="${x - 120}" y="${Y(y - 30)}" width="240" height="20" fill="#7a3a4a"/>`; }
// ---------- scenes ----------
var SCENES = {
  hook(u, D, t) { // in the boat she lays three face-down cards on the little table; her phone glows, face down, beside them
    const b = Math.sin(t * 1.3) * 6, p = eo(cl(u / (D * .6)));
    let s = boat(540, 1100 + b) + woman(400, Y(905 + b), .74, { la: 20, ra: 120, look: 10 }, t);
    [480, 560, 640].forEach((x, i) => s += card(x, 1040 + b - 8 * Math.sin(t * 2 + i), .45, 0, 'six', .3 + .3 * Math.sin(t * 3 + i), (i - 1) * 6));
    return s + `<rect x="700" y="${Y(1060 + b)}" width="40" height="70" rx="6" fill="#1a0a2e" stroke="#ffd28a" stroke-width="2"/><rect x="704" y="${Y(1056 + b)}" width="32" height="6" fill="#ffd28a" opacity="${.5 + .5 * Math.sin(t * 4)}"/>`;
  },
  count(u, D, t) { // the three cards rise off the table and glow one by one with 1, 2, 3
    let s = ''; [330, 540, 750].forEach((x, i) => { const g = cl((u - i * .8) / .5); s += card(x, 860 - g * 30, 1.2, 0, 'six', g, (i - 1) * 4) + `<text x="${x}" y="${Y(1060)}" text-anchor="middle" font-family="Cinzel" font-weight="700" font-size="64" fill="${C.gold2}" opacity="${g}">${i + 1}</text>`; });
    return s;
  },
  c1a(u, D, t) { return three(t, 0, u / (D * .7), 0); },
  c1b(u, D, t) { // in the dusk schoolyard: an empty swing still moving, chalk hearts; he stands at the far gate, looking back
    const sw = Math.sin(t * 2) * 18;
    let s = `<g transform="rotate(${sw} 730 ${Y(720)})"><line x1="690" y1="${Y(720)}" x2="690" y2="${Y(900)}" stroke="#3a2a4a" stroke-width="4"/><line x1="770" y1="${Y(720)}" x2="770" y2="${Y(900)}" stroke="#3a2a4a" stroke-width="4"/><rect x="680" y="${Y(900)}" width="100" height="14" fill="#5a3a4a"/></g>`;
    [[200, 1120], [380, 1180], [300, 1260]].forEach(([x, y], k) => s += `<g opacity="${cl((u - k * .4) / .5)}">${heart(x, Y(y), 1.4, '#f4ead8')}</g>`);
    return s + man(160, Y(1000 - 220 * .76), .76, { la: 20, ra: 20, look: 10 }, t);
  },
  c1c(u, D, t) { // she sits on the swing now; beside her, a faded "younger her" outline fades away
    const sw = Math.sin(t * 1.4) * 10, f = 1 - cl((u - D * .4) / (D * .4));
    return `<g transform="rotate(${sw} 730 ${Y(720)})"><line x1="690" y1="${Y(720)}" x2="690" y2="${Y(900)}" stroke="#3a2a4a" stroke-width="4"/><line x1="770" y1="${Y(720)}" x2="770" y2="${Y(900)}" stroke="#3a2a4a" stroke-width="4"/>${woman(730, Y(900 - 150), .62, { la: 160, ra: 160, look: -6 }, t)}</g>` +
      `<g opacity="${.45 * f}">${person(400, Y(1000 - 180), .7, { la: 20, ra: 40, look: 8 }, t, { who: 'kid' })}</g>`;
  },
  c2a(u, D, t) { return three(t, 1, u / (D * .7), 1); },
  c2b(u, D, t) { // eight cups stand in a row on the moonlit sand; she walks away from them up the cliff path
    let s = ''; for (let k = 0; k < 8; k++) s += cup(90 + k * 80, 1030 - (k % 2) * 30, 1.1, k === 7 ? '#8a6a8a' : C.gold);
    const p = cl(u / D), x = lerp(780, 1000, p), y = lerp(1000, 620, p);
    return s + woman(x, Y(y - 254 * .5), .5, { la: 20, ra: 20, look: 4 }, t, { flip: true });
  },
  c3a(u, D, t) { return three(t, 2, u / (D * .7), 2); },
  c3b(u, D, t) { // the old ferry comes out of the mist to the landing; she steps off it, in front, onto the dock
    const p = eo(cl(u / (D * .6))), x = lerp(200, 560, p);
    return `<path d="M${x - 200},${Y(960)} L${x + 200},${Y(960)} L${x + 170},${Y(1020)} L${x - 170},${Y(1020)}Z" fill="#5a3a4a"/><rect x="${x - 160}" y="${Y(900)}" width="12" height="60" fill="#4a2a3a"/><rect x="${x + 148}" y="${Y(900)}" width="12" height="60" fill="#4a2a3a"/>` +
      woman(lerp(x, 860, cl((u - D * .6) / (D * .3))), Y(980 - 254 * .7), .7, { la: 20, ra: 20, look: 6 }, t) + glowE(x, 960, 12, '#ffd28a', .4 * (1 - p));
  },
  c3c(u, D, t) { // alone on the dawn hill she opens her arms; the sun clears the horizon
    return woman(540, Y(1000 - 254 * .86), .86, { la: 150 * eo(cl(u / 1.4)), ra: 150 * eo(cl(u / 1.4)), look: 0 }, t);
  },
  cta(u, D, t) { return SCENES.hook(u, D, t); },
};
