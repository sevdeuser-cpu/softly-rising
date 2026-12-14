// Scenes for 061 "The Tarot Card Your Birthday Points To" (2026-12-14). Pillar 2, S8 howto, shock-number opening.
// Method: add every digit of the full birth date, reduce until <= 22; 22 = the Fool. Worked example 14.3.1995 -> 32 -> 5 (Hierophant).
// §4d new places only: a dawn balloon field with 22 numbered balloons, a beach where the date is written in wet sand,
// stepping stones over a stream, fireworks over a river town, a kite hill, a hilltop temple with two pillars, an old stone well,
// a lavender field with a clothesline of cards, a chapel of stained-glass cards, a desert night with cards as stars, a canoe at sunrise.
// Y(v) = screen y -> drawing y.
var Y = v => v - LIFT;
var INK = '#24103a';
var ARC = ['Fool', 'Magician', 'Priestess', 'Empress', 'Emperor', 'Hierophant', 'Lovers', 'Chariot', 'Strength', 'Hermit', 'Wheel', 'Justice', 'Hanged Man', 'Death', 'Temperance', 'Devil', 'Tower', 'Star', 'Moon', 'Sun', 'Judgement', 'World', 'Fool'];
var ROM = ['0', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI', 'XVII', 'XVIII', 'XIX', 'XX', 'XXI', 'XXII'];
function wallB(c) { return `<rect x="-60" y="${Y(-200)}" width="1200" height="2600" fill="${c}"/>`; }
function floorB(y, c1, c2) { const id = 'bc' + Math.round(y) + c1.slice(1, 4); return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs><rect x="-60" y="${Y(y)}" width="1200" height="1400" fill="url(#${id})"/>`; }
function glowB(x, y, r, c, a = 1) { return `<circle cx="${x}" cy="${Y(y)}" r="${r * 3.2}" fill="${c}" opacity="${.16 * a}" filter="url(#blur20)"/><circle cx="${x}" cy="${Y(y)}" r="${r}" fill="${c}" opacity="${a}"/>`; }
function starsB(t, n, x0, x1, y0, y1, seed = 0) { let s = ''; for (let k = 0; k < n; k++) s += `<circle cx="${x0 + rnd(k + seed) * (x1 - x0)}" cy="${Y(y0 + rnd(k + seed + 300) * (y1 - y0))}" r="${1 + rnd(k + seed + 7) * 2}" fill="#fff" opacity="${.3 + .6 * Math.abs(Math.sin(t * 1.2 + k))}"/>`; return s; }
// a small tarot card: number n (roman) and its name, at x,y (centre), scale sc, rotation r
function card(x, y, n, sc = 1, r = 0, op = 1, hi = false) {
  return `<g transform="translate(${x},${Y(y)}) rotate(${r}) scale(${sc})" opacity="${op}"><rect x="-50" y="-80" width="100" height="160" rx="10" fill="${hi ? '#3b1462' : '#f4ead8'}" stroke="${C.gold}" stroke-width="${hi ? 5 : 3}"/><rect x="-40" y="-70" width="80" height="140" rx="6" fill="none" stroke="${C.gold}" stroke-width="1.5" opacity=".7"/><text y="-36" text-anchor="middle" font-family="Cinzel" font-weight="700" font-size="26" fill="${hi ? C.gold2 : INK}">${ROM[n]}</text><circle cy="4" r="16" fill="none" stroke="${hi ? C.gold2 : '#8c3f5e'}" stroke-width="3"/><text y="58" text-anchor="middle" font-family="Jost" font-weight="600" font-size="${ARC[n].length > 8 ? 13 : 16}" fill="${hi ? C.gold2 : INK}">${ARC[n].toUpperCase()}</text></g>`;
}
function balloon(x, y, n, c, t) { const b = Math.sin(t * 1.2 + n) * 8; return `<line x1="${x}" y1="${Y(y) + 50 + b}" x2="${x}" y2="${Y(y) + 120 + b}" stroke="#5a3a4a" stroke-width="2"/><ellipse cx="${x}" cy="${Y(y) + b}" rx="38" ry="48" fill="${c}"/><text x="${x}" y="${Y(y) + b + 10}" text-anchor="middle" font-family="Cinzel" font-weight="700" font-size="26" fill="#fff">${n}</text>`; }
// ---------- places ----------
SETS.balloons = function (t) { // a misty dawn meadow: soft hills, a pale sun, far trees
  let s = `<rect x="-60" y="${Y(-200)}" width="1200" height="2600" fill="#c8a0c0"/><rect x="-60" y="${Y(500)}" width="1200" height="500" fill="#ffc79a" opacity=".45" filter="url(#blur20)"/>` + glowB(780, 880, 60, '#fff0d0', .9);
  s += `<path d="M-60,${Y(980)} Q300,${Y(900)} 640,${Y(970)} T1140,${Y(950)} L1140,${Y(1950)} L-60,${Y(1950)}Z" fill="#8aa07a"/><path d="M-60,${Y(1060)} Q500,${Y(1010)} 1140,${Y(1080)} L1140,${Y(1950)} L-60,${Y(1950)}Z" fill="#6a8a62"/>`;
  for (let k = 0; k < 8; k++) s += `<circle cx="${40 + k * 140}" cy="${Y(960 - (k % 2) * 20)}" r="${30 + (k % 3) * 8}" fill="#5a7a5a" opacity=".7"/>`;
  return s;
};
SETS.balloons2 = SETS.balloons;
SETS.sand = function (t) { // a wide beach at low tide: wet sand shine, a thin sea line, gulls
  let s = `<rect x="-60" y="${Y(-200)}" width="1200" height="2600" fill="#e8b8b0"/>` + glowB(240, 640, 46, '#fff0d0', .9) + `<rect x="-60" y="${Y(820)}" width="1200" height="110" fill="#8aa0c8"/>`;
  for (let k = 0; k < 6; k++) s += `<path d="M${(k * 190 + t * 25) % 1200 - 60},${Y(860 + k * 12)} q40,-6 80,0" stroke="#fff" stroke-width="3" fill="none" opacity=".5"/>`;
  s += `<path d="M-60,${Y(930)} Q540,${Y(900 + Math.sin(t) * 10)} 1140,${Y(930)} L1140,${Y(1950)} L-60,${Y(1950)}Z" fill="#d8b08a"/><rect x="-60" y="${Y(930)}" width="1200" height="60" fill="#fff" opacity=".12"/>`;
  [[200, 560], [700, 500]].forEach(([x, y], k) => s += `<path d="M${x + Math.sin(t + k) * 20},${Y(y)} q14,-14 28,0 q14,-14 28,0" stroke="#5a3a4a" stroke-width="4" fill="none"/>`);
  return s;
};
SETS.stones = function (t) { // a forest stream at morning: banks of ferns, flat stepping stones across the water
  let s = `<rect x="-60" y="${Y(-200)}" width="1200" height="2600" fill="#7a8a7a"/>`;
  for (let k = 0; k < 8; k++) s += `<rect x="${-20 + k * 150}" y="${Y(380)}" width="${30 + (k % 3) * 10}" height="600" fill="#4a5a4a"/><circle cx="${k * 150}" cy="${Y(400)}" r="${110 + (k % 2) * 30}" fill="#5a7a5a" opacity=".85"/>`;
  s += `<rect x="-60" y="${Y(920)}" width="1200" height="260" fill="#8aaac8"/>`;
  for (let k = 0; k < 8; k++) s += `<path d="M${((k * 170 + t * 60) % 1300) - 100},${Y(950 + k * 26)} q40,-8 80,0" stroke="#fff" stroke-width="3" fill="none" opacity=".45"/>`;
  return s + `<path d="M-60,${Y(940)} Q540,${Y(900)} 1140,${Y(940)} L1140,${Y(920)} L-60,${Y(920)}Z" fill="#5a6a4a"/>` + floorB(1180, '#6a7a5a', '#3a4a3a');
};
SETS.fireworks = function (t) { return wallB('#1a0a2e') + starsB(t, 40, 0, 1080, 0, 700, 21) + `<path d="M-60,${Y(1000)} ${Array.from({ length: 12 }, (_, k) => `L${k * 100},${Y(1000 - 60 - rnd(k + 9) * 80)} L${k * 100 + 60},${Y(1000 - 60 - rnd(k + 9) * 80)}`).join(' ')} L1140,${Y(1000)} L1140,${Y(1950)} L-60,${Y(1950)}Z" fill="#2a1a3e"/>` + floorB(1040, '#3a2a5a', '#1a0a2e'); };
SETS.kites = function (t) { // a windy green hill under a big sky with clouds
  let s = `<rect x="-60" y="${Y(-200)}" width="1200" height="2600" fill="#a8b8e0"/>`;
  for (let k = 0; k < 4; k++) s += `<ellipse cx="${((k * 330 + t * 20) % 1400) - 150}" cy="${Y(380 + k * 70)}" rx="110" ry="28" fill="#fff" opacity=".6"/>`;
  return s + `<path d="M-60,${Y(1000)} Q540,${Y(860)} 1140,${Y(1000)} L1140,${Y(1950)} L-60,${Y(1950)}Z" fill="#7aa06a"/>`;
};
SETS.temple = function (t) { // a hilltop temple at golden hour: two tall pillars, steps, a lintel, olive trees
  let s = `<rect x="-60" y="${Y(-200)}" width="1200" height="2600" fill="#e8a888"/>` + glowB(540, 740, 70, '#fff0c0', .7);
  s += `<path d="M-60,${Y(1040)} Q540,${Y(960)} 1140,${Y(1040)} L1140,${Y(1950)} L-60,${Y(1950)}Z" fill="#9a8a6a"/>`;
  s += `<rect x="300" y="${Y(560)}" width="480" height="50" fill="#e8dcc8"/>${[340, 680].map(x => `<rect x="${x}" y="${Y(610)}" width="60" height="380" fill="${x < 500 ? '#5a4a5a' : '#f4ead8'}"/>`).join('')}`;
  for (let k = 0; k < 4; k++) s += `<rect x="${280 - k * 20}" y="${Y(990 + k * 20)}" width="${520 + k * 40}" height="20" fill="#d8ccb8"/>`;
  [120, 960].forEach(x => s += `<rect x="${x - 8}" y="${Y(900)}" width="16" height="120" fill="#6a5a4a"/><circle cx="${x}" cy="${Y(880)}" r="60" fill="#8a9a6a"/>`);
  return s;
};
SETS.well = function (t) { // an old stone well in a dusk courtyard: ivy, a rope and bucket, first stars
  let s = `<rect x="-60" y="${Y(-200)}" width="1200" height="2600" fill="#3a2a50"/>` + starsB(t, 30, 0, 1080, 0, 600, 61) + floorB(980, '#6a5a6a', '#3a2a40');
  for (let k = 0; k < 12; k++) s += `<rect x="${-60 + k * 100}" y="${Y(700)}" width="96" height="60" fill="#5a4a60"/><rect x="${-10 + k * 100}" y="${Y(764)}" width="96" height="60" fill="#5a4a60"/>`;
  s += `<ellipse cx="540" cy="${Y(960)}" rx="200" ry="50" fill="#1a0a2e"/><path d="M340,${Y(960)} v130 q200,60 400,0 v-130 q-200,60 -400,0Z" fill="#7a6a7a"/>`;
  return s + `<rect x="350" y="${Y(700)}" width="20" height="260" fill="#5a3a2a"/><rect x="710" y="${Y(700)}" width="20" height="260" fill="#5a3a2a"/><rect x="330" y="${Y(690)}" width="420" height="24" fill="#6a4a3a"/><line x1="540" y1="${Y(714)}" x2="540" y2="${Y(860)}" stroke="#c8a87a" stroke-width="4"/><rect x="515" y="${Y(860)}" width="50" height="44" fill="#8a5a3a"/>`;
};
SETS.lavender = function (t) { // a lavender field: purple rows to the horizon, a clothesline on two posts
  let s = `<rect x="-60" y="${Y(-200)}" width="1200" height="2600" fill="#e8b8a8"/>` + glowB(860, 560, 50, '#fff0d0', .8) + `<rect x="-60" y="${Y(860)}" width="1200" height="1200" fill="#7a5a9a"/>`;
  for (let k = 0; k < 9; k++) s += `<path d="M540,${Y(860)} L${-400 + k * 240},${Y(1950)}" stroke="#a88ac8" stroke-width="${10 + k}" opacity=".7"/>`;
  return s + `<rect x="60" y="${Y(560)}" width="14" height="420" fill="#6a4a3a"/><rect x="1006" y="${Y(560)}" width="14" height="420" fill="#6a4a3a"/><path d="M67,${Y(580)} Q540,${Y(640)} 1013,${Y(580)}" stroke="#4a2a3a" stroke-width="3" fill="none"/>`;
};
SETS.chapel = function (t) { // inside a small chapel: pointed windows (the cards), light beams on the floor, a single bench
  let s = wallB('#2e1a3e') + floorB(1000, '#4a3050', '#1e0e28');
  for (let k = 0; k < 7; k++) s += `<path d="M${90 + k * 140},${Y(1000)} L${150 + k * 140},${Y(1000)} L${230 + k * 140},${Y(1300)} L${130 + k * 140},${Y(1300)}Z" fill="#ffd9a0" opacity=".06"/>`;
  return s + `<rect x="340" y="${Y(1120)}" width="400" height="30" rx="8" fill="#6a3a3a"/>`;
};
SETS.desert = function (t) { return wallB('#140a26') + starsB(t, 80, 0, 1080, 200, 900, 81) + `<path d="M-60,${Y(1000)} Q300,${Y(930)} 640,${Y(1010)} T1140,${Y(980)} L1140,${Y(1950)} L-60,${Y(1950)}Z" fill="#4a2a4a"/>`; };
SETS.canoe = function (t) { // a calm sea at sunrise: a coral sun on the line, long reflection, gentle ripples
  let s = `<rect x="-60" y="${Y(-200)}" width="1200" height="2600" fill="#d8a0b0"/><rect x="-60" y="${Y(600)}" width="1200" height="380" fill="#ffc79a" opacity=".5" filter="url(#blur20)"/>` + glowB(540, 940, 70, '#ffd9a0', .9);
  s += `<rect x="-60" y="${Y(950)}" width="1200" height="1200" fill="#8a7ab0"/>`;
  for (let k = 0; k < 10; k++) s += `<rect x="${480 - k * 4 + Math.sin(t * 2 + k) * 10}" y="${Y(970 + k * 26)}" width="${120 + k * 8}" height="6" fill="#ffd9a0" opacity="${.6 - k * .04}"/>`;
  return s;
};
// a soft dark band at the top of the light skies so the gold title + sub label stay readable
function topShade() { return `<defs><linearGradient id="tsh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2d1150" stop-opacity=".75"/><stop offset="1" stop-color="#2d1150" stop-opacity="0"/></linearGradient></defs><rect x="-60" y="${Y(-200)}" width="1200" height="760" fill="url(#tsh)"/>`; }
['balloons', 'sand', 'stones', 'kites', 'temple', 'lavender', 'canoe'].forEach(n => { const f = SETS[n]; SETS[n] = t => f(t) + topShade(); });
SETS.balloons2 = SETS.balloons;
// ---------- scenes ----------
var SCENES = {
  hook(u, D, t) { // 22 numbered balloons drift up from the meadow; one drifts down into her hands
    let s = ''; const cols = ['#e9786a', '#ffc79a', '#b89ad8', '#8c3f5e', '#f6d49a'];
    for (let k = 1; k <= 22; k++) { if (k === 17) continue; const x = 60 + ((k * 137) % 960), y = 1080 - ((t * 30 + k * 23) % 300); s += balloon(x, y, k, cols[k % 5], t); }
    const d = eo(cl(u / (D * .8)));
    return s + woman(540, Y(860), .78, { la: 160, ra: 160, look: -8 }, t) + balloon(560, lerp(700, 800, d), 17, C.gold, t);
  },
  s1(u, D, t) { // with a driftwood stick she writes 14.3.1995 in the wet sand
    const p = cl(u / (D * .8)), txt = '14.3.1995', n = Math.floor(p * txt.length);
    return woman(240, Y(780), .84, { la: 20, ra: 140, look: 8 }, t) + `<line x1="300" y1="${Y(890)}" x2="${360 + n * 4}" y2="${Y(1040)}" stroke="#8a5a3a" stroke-width="6"/>` +
      `<text x="640" y="${Y(1110)}" text-anchor="middle" font-family="Caveat" font-size="110" fill="#8a5a4a" opacity=".85">${txt.slice(0, n)}</text>`;
  },
  s2(u, D, t) { // each stepping stone wears one digit; she hops stone to stone as they light up
    const dg = [1, 4, 3, 1, 9, 9, 5], k = Math.min(6, Math.floor(u / (D * .85) * 7)); let s = '';
    dg.forEach((d, i) => { const x = 110 + i * 145, y = 1050 + (i % 2) * 20; s += `<ellipse cx="${x}" cy="${Y(y)}" rx="62" ry="24" fill="${i <= k ? '#f6d49a' : '#8a8a8a'}"/><text x="${x}" y="${Y(y) + 12}" text-anchor="middle" font-family="Cinzel" font-weight="700" font-size="34" fill="${INK}">${d}</text>`; });
    const hx = 110 + k * 145, hop = Math.abs(Math.sin(u / (D * .85) * 7 * Math.PI)) * 40;
    return s + woman(hx, Y(1050 - 218 - hop), .82, { la: 120, ra: 120, look: 0 }, t);
  },
  s3(u, D, t) { // fireworks burst over the river town and spell 32
    const p = eo(cl(u / .6)); let s = '';
    for (let k = 0; k < 24; k++) { const a = k / 24 * Math.PI * 2; s += `<line x1="${540 + Math.cos(a) * 60 * p}" y1="${Y(800) + Math.sin(a) * 60 * p}" x2="${540 + Math.cos(a) * 240 * p}" y2="${Y(800) + Math.sin(a) * 240 * p}" stroke="${k % 2 ? '#ffc79a' : '#e9786a'}" stroke-width="4" opacity="${1 - p * .5}"/>`; }
    return s + `<text x="540" y="${Y(850)}" text-anchor="middle" font-family="Cinzel" font-weight="700" font-size="${160 * p}" fill="${C.gold2}" filter="url(#glow)">32</text>`;
  },
  s4(u, D, t) { // two kites, 3 and 2, fly together and tangle into one kite marked 5; she holds both strings
    const m = eo(cl((u - .8) / 1.4)), x3 = lerp(340, 600, m), x2 = lerp(820, 600, m), y = 560 + Math.sin(t) * 16;
    const kite = (x, n, c, sc) => `<g transform="translate(${x},${Y(y)}) rotate(10) scale(${sc})"><path d="M0,-70 L50,0 L0,70 L-50,0Z" fill="${c}"/><text y="14" text-anchor="middle" font-family="Cinzel" font-weight="700" font-size="44" fill="#fff">${n}</text></g>`;
    return `<line x1="${x3}" y1="${Y(y + 70)}" x2="560" y2="${Y(890)}" stroke="${INK}" stroke-width="2"/><line x1="${x2}" y1="${Y(y + 70)}" x2="580" y2="${Y(890)}" stroke="${INK}" stroke-width="2"/>` +
      (m < 1 ? kite(x3, 3, '#e9786a', 1) + kite(x2, 2, '#5a2a8a', 1) : '') + (m > .9 ? kite(600, 5, C.gold, 1.4) : '') + woman(560, Y(860), .8, { la: 150, ra: 150, look: -8 }, t);
  },
  s5(u, D, t) { // between the pillars: a large card V glows; small figure (him) waiting with a question bubble
    const p = eo(cl(u / 1)), q = cl((u - 1.6) / .6);
    return card(540, 800, 5, 1.3 * p, 0, p, true) + man(220, Y(820), .8, { la: 20, ra: 60, look: 8 }, t) + `<g opacity="${q}"><circle cx="300" cy="${Y(760)}" r="30" fill="#fff"/><text x="300" y="${Y(772)}" text-anchor="middle" font-family="Cinzel" font-weight="700" font-size="34" fill="${INK}">?</text></g>`;
  },
  twist(u, D, t) { // she leans over the well: in the dark water, a second card glows beneath the first
    const p = eo(cl((u - 1) / 2));
    return woman(780, Y(740), .84, { la: 20, ra: 120, look: -10, lean: -10 }, t, { flip: true }) + `<g opacity="${p}"><ellipse cx="540" cy="${Y(960)}" rx="${120 * p}" ry="${30 * p}" fill="#ffd9a0" opacity=".25"/></g>` + card(470, 800, 19, .9, -8, 1, true) + card(610, 820, 1, .9, 8, p, true);
  },
  c1(u, D, t) { // seven cards hang on the clothesline over the lavender; each flips face-up in turn
    let s = '';
    for (let k = 1; k <= 7; k++) { const p = cl((u - (k - 1) * .65) / .4), x = 70 + k * 120, y = 650 + Math.sin(k / 8 * Math.PI) * 50; s += `<line x1="${x}" y1="${Y(y - 72)}" x2="${x}" y2="${Y(y - 82)}" stroke="#4a2a3a" stroke-width="6"/>` + `<g transform="translate(${x},0) scale(${Math.abs(1 - 2 * p) || .02},1) translate(${-x},0)">` + (p < .5 ? `<rect x="${x - 50}" y="${Y(y - 80)}" width="100" height="160" rx="10" fill="#5a2a8a" stroke="${C.gold}" stroke-width="3"/>` : card(x, y, k, 1, Math.sin(t + k) * 3)) + `</g>`; }
    return s + woman(540, Y(900), .7, { la: 20, ra: 60, look: -10 }, t);
  },
  c2(u, D, t) { // seven pointed chapel windows, each a card in stained glass, lighting one by one
    let s = '';
    for (let k = 8; k <= 14; k++) { const i = k - 8, x = 120 + i * 140, p = cl((u - i * .6) / .4); s += `<path d="M${x - 55},${Y(940)} v-260 q55,-90 110,0 v260Z" fill="#1a0a2e" stroke="#6a4a5a" stroke-width="6"/><g opacity="${.25 + .75 * p}">${card(x, 790, k, .95, 0, 1, true)}</g>`; }
    return s + man(540, Y(940), .66, { la: 20, ra: 20, look: -10 }, t);
  },
  c3(u, D, t) { // in the desert night, eight cards appear as constellations; the last, the Fool, falls like a shooting star
    let s = ''; const pos = [[160, 520], [400, 470], [660, 520], [900, 480], [200, 760], [440, 720], [700, 770], [920, 730]];
    pos.forEach(([x, y], i) => { const n = i < 7 ? 15 + i : 22, p = cl((u - i * .55) / .4); const yy = i === 7 ? lerp(300, y, eo(p)) : y; s += card(x, yy, n, .85, (i % 2 ? 6 : -6), p, n === 22); });
    return s + woman(540, Y(890), .72, { la: 20, ra: 140, look: -10 }, t);
  },
  feel(u, D, t) { // she floats in a canoe toward the sunrise holding one card to her chest
    const x = lerp(380, 460, u / D);
    return `<path d="M${x - 180},${Y(1000)} Q${x},${Y(1060)} ${x + 180},${Y(1000)} L${x + 150},${Y(1030)} Q${x},${Y(1080)} ${x - 150},${Y(1030)}Z" fill="#5a2a3a"/>` + woman(x, Y(790), .8, { la: 110, ra: 110, look: 6 }, t) + card(x + 10, 900, 5, .45, 0, 1, true);
  },
  cta(u, D, t) { return SCENES.hook(u, D, t); },
};
