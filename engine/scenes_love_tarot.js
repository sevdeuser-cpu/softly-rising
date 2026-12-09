// Scenes for 051 "Pick a Card: Your Love Life in 30 Days" (2026-12-09). S3 pick. §4d new places only: a fortune-teller's wagon,
// a card-table close-up, an ice cave, a riverside tea house, a sunflower field at dawn. Y(v) = screen y -> drawing y.
var Y = v => v - LIFT;
var INK = '#24103a';
function wallL(c) { return `<rect x="-60" y="${Y(-200)}" width="1200" height="2600" fill="${c}"/>`; }
function floorL(y, c1, c2) { const id = 'lf' + Math.round(y); return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs><rect x="-60" y="${Y(y)}" width="1200" height="1400" fill="url(#${id})"/>`; }
function glowL(x, y, r, c, a = 1) { return `<circle cx="${x}" cy="${Y(y)}" r="${r * 3.2}" fill="${c}" opacity="${.16 * a}" filter="url(#blur20)"/><circle cx="${x}" cy="${Y(y)}" r="${r}" fill="${c}" opacity="${a}"/>`; }
function starsL(t, n, y0, y1, seed = 0) { let s = ''; for (let k = 0; k < n; k++) s += `<circle cx="${rnd(k + seed) * 1080}" cy="${Y(y0 + rnd(k + seed + 300) * (y1 - y0))}" r="${1 + rnd(k + seed + 7) * 2}" fill="#fff" opacity="${.3 + .6 * Math.abs(Math.sin(t * 1.2 + k))}"/>`; return s; }
// a tarot card: back (deep purple, gold moon & border, number) or face (art by id); flip 0..1 squashes through the edge
function card(x, y, w, num, face, flip, t, lit = 0) {
  const h = w * 1.65, sx = Math.abs(Math.cos(flip * Math.PI)), showFace = flip > .5;
  let s = `<g transform="translate(${x},${Y(y)}) scale(${Math.max(.02, sx)},1)">`;
  if (lit > 0) s += `<rect x="${-w * .62}" y="${-h * .58}" width="${w * 1.24}" height="${h * 1.16}" rx="20" fill="${C.gold}" opacity="${.25 * lit}" filter="url(#blur20)"/>`;
  if (!showFace) {
    s += `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="14" fill="#3b1462" stroke="${C.gold}" stroke-width="4"/><rect x="${-w / 2 + 12}" y="${-h / 2 + 12}" width="${w - 24}" height="${h - 24}" rx="8" fill="none" stroke="${C.gold}" stroke-width="1.5" opacity=".6"/>`;
    s += `<circle cx="0" cy="${-h * .12}" r="${w * .22}" fill="none" stroke="${C.gold}" stroke-width="3"/><circle cx="${w * .08}" cy="${-h * .14}" r="${w * .19}" fill="#3b1462"/>`;
    s += `<text x="0" y="${h * .3}" text-anchor="middle" font-family="Cinzel" font-weight="700" font-size="${w * .34}" fill="${C.gold}">${num}</text>`;
  } else {
    s += `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="14" fill="${C.cream}" stroke="${C.gold}" stroke-width="5"/>`;
    s += `<g transform="translate(0,${-h * .08})">${FACE[face](w, t)}</g>`;
    s += `<rect x="${-w / 2 + 10}" y="${h / 2 - w * .3}" width="${w - 20}" height="${w * .2}" fill="#3b1462"/><text x="0" y="${h / 2 - w * .155}" text-anchor="middle" font-family="Cinzel" font-weight="700" font-size="${w * .11}" fill="${C.gold}" letter-spacing="2">${NAME[face]}</text>`;
  }
  return s + '</g>';
}
var NAME = { star: 'THE STAR', cups: 'TWO OF CUPS', sun: 'THE SUN' };
var FACE = {
  star: (w, t) => { let s = `<rect x="${-w * .42}" y="${w * .2}" width="${w * .84}" height="${w * .3}" fill="#8ab0e0"/>`; const P = []; for (let k = 0; k < 16; k++) { const a = k / 16 * Math.PI * 2, r = k % 2 ? w * .1 : w * .26; P.push((Math.cos(a) * r) + ',' + (Math.sin(a) * r - w * .25)); } s += `<polygon points="${P.join(' ')}" fill="#f6c94a"/>`; for (let k = 0; k < 6; k++) s += `<circle cx="${(rnd(k) - .5) * w * .7}" cy="${-w * .55 + rnd(k + 3) * w * .25}" r="${w * .025}" fill="#f6c94a"/>`; return s + `<path d="M${-w * .1},${w * .2} q${w * .1},${-w * .2} ${w * .2},0" stroke="#5a7ab0" stroke-width="3" fill="none"/>`; },
  cups: (w, t) => { const cup = dx => `<path d="M${dx - w * .14},${-w * .2} L${dx + w * .14},${-w * .2} Q${dx + w * .12},${w * .05} ${dx},${w * .08} Q${dx - w * .12},${w * .05} ${dx - w * .14},${-w * .2}Z M${dx - w * .02},${w * .08} L${dx - w * .02},${w * .28} L${dx - w * .1},${w * .32} L${dx + w * .1},${w * .32} L${dx + w * .02},${w * .28} L${dx + w * .02},${w * .08}Z" fill="#d8a84a"/>`; return cup(-w * .2) + cup(w * .2) + `<path d="M0,${-w * .5} l${w * .1},${w * .12} l${-w * .1},${w * .12} l${-w * .1},${-w * .12}Z" fill="#e9607a"/>`; },
  sun: (w, t) => { let s = ''; for (let k = 0; k < 16; k++) { const a = k / 16 * Math.PI * 2 + t * .3; s += `<line x1="${Math.cos(a) * w * .2}" y1="${Math.sin(a) * w * .2 - w * .15}" x2="${Math.cos(a) * w * .38}" y2="${Math.sin(a) * w * .38 - w * .15}" stroke="#f6a93a" stroke-width="5"/>`; } return s + `<circle cx="0" cy="${-w * .15}" r="${w * .2}" fill="#f6c94a"/><path d="M${-w * .42},${w * .4} q${w * .42},${-w * .3} ${w * .84},0" fill="#8ac07a"/>`; },
};
// ---------- places ----------
SETS.wagon = function (t) { // inside a fortune-teller's wagon: curved wooden roof, hanging charms, a round table with a fringed cloth
  let s = wallL('#4a2238') + `<path d="M-60,${Y(520)} Q540,${Y(180)} 1140,${Y(520)} L1140,${Y(-200)} L-60,${Y(-200)}Z" fill="#2e1426"/>`;
  for (let k = 0; k < 7; k++) s += `<path d="M${-60 + k * 200},${Y(520 - Math.sin((k + .5) / 7 * Math.PI) * 320)} L${-60 + k * 200},${Y(1150)}" stroke="#3a1a30" stroke-width="10" opacity=".7"/>`;
  s += `<circle cx="930" cy="${Y(840)}" r="80" fill="${C.sky0}"/>` + `<circle cx="910" cy="${Y(820)}" r="24" fill="#f4f0e0"/><circle cx="922" cy="${Y(814)}" r="22" fill="${C.sky0}"/><circle cx="930" cy="${Y(840)}" r="80" fill="none" stroke="#8a5a4a" stroke-width="12"/>`;
  [[60, 520], [130, 440], [1020, 500]].forEach(([x, y], i) => s += `<line x1="${x}" y1="${Y(y - 140)}" x2="${x}" y2="${Y(y)}" stroke="${C.gold}" stroke-width="2"/>${['<circle', '<rect', '<circle'][i]} ${i === 1 ? `x="${x - 12}" y="${Y(y)}" width="24" height="24" transform="rotate(45 ${x} ${Y(y + 12)})"` : `cx="${x}" cy="${Y(y + 14)}" r="14"`} fill="${[C.rose, C.gold, '#a0d6ff'][i]}"/>`);
  return s + floorL(1150, '#5a3040', C.sky0);
};
SETS.wagon2 = SETS.wagon; SETS.wagon3 = SETS.wagon;
SETS.spread = function (t) { // close-up: the velvet card table from above, a candle and scattered crystals
  let s = wallL('#3a1a40') + `<ellipse cx="540" cy="${Y(1000)}" rx="640" ry="520" fill="#5a2a62"/><ellipse cx="540" cy="${Y(1000)}" rx="600" ry="480" fill="none" stroke="${C.gold}" stroke-width="3" opacity=".4"/>`;
  s += `<rect x="900" y="${Y(560)}" width="30" height="90" fill="${C.cream}"/><path d="M915,${Y(560)} q-10,-20 0,-36 q10,16 0,36" fill="#ffd28a"/>${glowL(915, 545, 14, '#ffd28a', .9)}`;
  [[150, 1300, '#a0d6ff'], [940, 1330, '#e9a0b4'], [120, 700, '#c8a0ff']].forEach(([x, y, c]) => s += `<path d="M${x},${Y(y - 40)} l20,30 l-8,40 h-24 l-8,-40Z" fill="${c}" opacity=".85"/>`);
  return s;
};
SETS.spread2 = SETS.spread; SETS.spread3 = SETS.spread;
SETS.icecave = function (t) { // a blue-violet ice cave opening onto a starry night, icicles, a frozen floor
  let s = starsL(t, 60, 300, 900, 5) + `<path d="M-60,${Y(-200)} L1140,${Y(-200)} L1140,${Y(1200)} L960,${Y(1200)} Q980,${Y(700)} 760,${Y(420)} Q540,${Y(300)} 320,${Y(420)} Q100,${Y(700)} 120,${Y(1200)} L-60,${Y(1200)}Z" fill="#6a5aa0" opacity=".95"/>`;
  for (let k = 0; k < 14; k++) { const x = 160 + k * 60, y = 420 + Math.abs(k - 6.5) * 30; s += `<path d="M${x - 14},${Y(y - 20)} L${x + 14},${Y(y - 20)} L${x},${Y(y + 40 + rnd(k) * 60)}Z" fill="#c8d8ff" opacity=".7"/>`; }
  s += `<path d="M120,${Y(1200)} Q540,${Y(1100)} 960,${Y(1200)}" fill="none" stroke="#c8d8ff" stroke-width="6" opacity=".5"/>`;
  return s + floorL(1180, '#8a9ad8', '#3a3070');
};
SETS.teahouse = function (t) { // a small tea house on a river: paper lanterns, an open veranda, the water below
  let s = starsL(t, 40, 0, 500, 15) + `<rect x="-60" y="${Y(1060)}" width="1200" height="400" fill="${C.sky1}"/>`;
  for (let k = 0; k < 10; k++) s += `<path d="M${(k * 131 + t * 16) % 1200 - 60},${Y(1100 + k * 20)} q30,-5 60,0" stroke="#e8e0ff" stroke-width="2" fill="none" opacity=".3"/>`;
  s += `<g filter="url(#ppr)"><path d="M60,${Y(520)} L540,${Y(380)} L1020,${Y(520)} L980,${Y(560)} L100,${Y(560)}Z" fill="#4a2a3a"/><rect x="120" y="${Y(560)}" width="840" height="480" fill="#8a5a4a"/><rect x="160" y="${Y(600)}" width="760" height="400" fill="#f4e0c0" opacity=".8"/>${[0, 1, 2, 3].map(k => `<line x1="${160 + k * 253}" y1="${Y(600)}" x2="${160 + k * 253}" y2="${Y(1000)}" stroke="#8a5a4a" stroke-width="10"/>`).join('')}<rect x="60" y="${Y(1040)}" width="960" height="30" fill="#6a3f36"/></g>`;
  [[200, 580], [880, 580]].forEach(([x, y], i) => s += `<line x1="${x}" y1="${Y(y - 20)}" x2="${x}" y2="${Y(y + 20)}" stroke="${INK}" stroke-width="2"/><ellipse cx="${x}" cy="${Y(y + 50)}" rx="26" ry="34" fill="#e9605a"/>${glowL(x, y + 50, 8, '#ffd9a0', .6)}`);
  return s + `<rect x="-60" y="${Y(1460)}" width="1200" height="600" fill="${C.sky0}"/>`;
};
SETS.sunfield = function (t) { // a sunflower field just before sunrise, the sky warming at the edge
  let s = `<rect x="-60" y="${Y(-200)}" width="1200" height="2400" fill="url(#sk)"/>` + `<path d="M-60,${Y(900)} Q540,${Y(860)} 1140,${Y(900)} L1140,${Y(1950)} L-60,${Y(1950)}Z" fill="#3e4a2e"/>`;
  for (let r = 0; r < 4; r++) for (let k = 0; k < 9 + r * 2; k++) { const x = (k + .5) * 1080 / (9 + r * 2) + (r % 2) * 30, y = 930 + r * 90, sc = .5 + r * .3; s += `<line x1="${x}" y1="${Y(y)}" x2="${x}" y2="${Y(y + 100 * sc)}" stroke="#4a6a3a" stroke-width="${4 * sc}"/><circle cx="${x}" cy="${Y(y)}" r="${26 * sc}" fill="#f6b93a"/><circle cx="${x}" cy="${Y(y)}" r="${12 * sc}" fill="#6a3a2a"/>`; }
  return s;
};
SETS.sunfield2 = SETS.sunfield;
// ---------- scenes ----------
var CX = [260, 540, 820];
function three(t, flipIdx, flip, faces, lit = -1, y = 1000, w = 220) { let s = ''; for (let k = 0; k < 3; k++) s += card(CX[k], y + Math.sin(t * 1.5 + k) * 6, w, k + 1, faces[k], k === flipIdx ? flip : (faces[k] && k < flipIdx ? 1 : 0), t, lit === k || lit === 9 ? 1 : 0); return s; }
var FCS = ['star', 'cups', 'sun'];
var SCENES = {
  hook(u, D, t) { // in the wagon she fans three face-down cards across the fringed table toward you
    const f = eo(u / 1.4);
    let s = `<ellipse cx="540" cy="${Y(1290)}" rx="470" ry="80" fill="#7a2a4a"/><path d="M70,${Y(1290)} ${[...Array(24)].map((_, k) => `L${90 + k * 40},${Y(1340 + (k % 2) * 14)}`).join(' ')} L1010,${Y(1290)}Z" fill="${C.gold}" opacity=".5"/>`;
    for (let k = 0; k < 3; k++) s += card(lerp(540, CX[k], f), 1090, 200, k + 1, null, 0, t, 0);
    return woman(540, Y(670), .95, { la: 60, ra: 60, look: 0 }, t) + s;
  },
  count(u, D, t) { // the three cards lift and glow in turn: one, two, three
    let s = `<ellipse cx="540" cy="${Y(1290)}" rx="470" ry="80" fill="#7a2a4a"/>`;
    const L = Math.floor(u / (D / 3.2));
    for (let k = 0; k < 3; k++) s += card(CX[k], 1090 - (k === L ? 30 : 0), 200, k + 1, null, 0, t, k <= L ? 1 : 0);
    return woman(540, Y(670), .95, { la: 30, ra: 30, look: 0 }, t) + s;
  },
  c1a(u, D, t) { return three(t, 0, eio(u / (D * .8)), ['star', null, null], 0); },
  c1b(u, D, t) { // in the ice cave he walks in from the far starry mouth, slowly, toward her
    const w = eo(u / D);
    let s = card(900, 420, 120, 1, 'star', 1, t, 1);
    return s + man(lerp(540, 600, w), Y(lerp(820, 905, w)), lerp(.45, .82, w), { la: 15 * Math.sin(u * 5), ra: -15 * Math.sin(u * 5), look: -4 }, t, { flip: true }) + woman(300, Y(910), .88, { la: 15, ra: 60 * w, look: 6 }, t);
  },
  c2a(u, D, t) { return three(t, 1, eio(u / (D * .8)), ['star', 'cups', null], 1); },
  c2b(u, D, t) { // at the tea house veranda two cups are poured; she finally speaks, and he nods
    const n = eo((u - 1.4) / .8);
    let s = card(900, 420, 120, 2, 'cups', 1, t, 1) + `<rect x="420" y="${Y(990)}" width="240" height="14" fill="#6a3f36"/>`;
    [[480], [600]].forEach(([x]) => s += `<path d="M${x - 18},${Y(960)} h36 l-6,30 h-24Z" fill="${C.cream}"/>`);
    s += `<text x="540" y="${Y(780)}" text-anchor="middle" font-family="Cormorant" font-style="italic" font-weight="700" font-size="60" fill="${C.gold2}" opacity="${n}" filter="url(#glow)">yes.</text>`;
    return s + woman(360, Y(820), .85, { la: 15, ra: 60, look: 4 }, t) + man(720, Y(818 + 10 * Math.sin(u * 6) * n), .85, { la: 10, ra: 20, look: -4 }, t, { flip: true });
  },
  c3a(u, D, t) { return three(t, 2, eio(u / (D * .8)), ['star', 'cups', 'sun'], 2); },
  c3b(u, D, t) { // in the sunflower field the sun breaks the horizon behind her; he turns from across the field and sees her
    const r = eo(u / (D * .8));
    let s = planet('sun', 760, 960 - 140 * r, 90, 1, t) + `<circle cx="760" cy="${Y(960 - 140 * r)}" r="260" fill="#ffd28a" opacity="${.25 * r}" filter="url(#blur20)"/>` + SETS.sunfield(t).split('</path>').slice(1).join('</path>');
    s += card(160, 420, 120, 3, 'sun', 1, t, 1);
    return s + woman(560, Y(760), .8, { la: 120 * r, ra: 120 * r, look: 0 }, t) + man(260, Y(800), .7, { la: 10, ra: 10, look: 4 + 4 * r }, t);
  },
  c3c(u, D, t) { // the sun is up; across the flowers they face each other, a thin gold thread already between them
    const q = cl((u - .5) / 1.8);
    let s = planet('sun', 540, 690, 80, 1, t) + `<circle cx="540" cy="${Y(690)}" r="280" fill="#ffd28a" opacity=".25" filter="url(#blur20)"/>` + SETS.sunfield(t).split('</path>').slice(1).join('</path>');
    s += `<path d="M360,${Y(870)} Q540,${Y(800)} ${360 + 360 * q},${Y(870 - Math.sin(q * Math.PI) * 0)}" stroke="${C.gold}" stroke-width="4" fill="none" opacity=".9" filter="url(#glow)"/>`;
    return s + woman(330, Y(780), .8, { la: 15, ra: 80, look: 6 }, t) + man(740, Y(780), .8, { la: 80, ra: 15, look: -6 }, t, { flip: true }) + card(160, 420, 120, 3, 'sun', 1, t, 1);
  },
  cta(u, D, t) { // back in the wagon: all three cards lie face down again, glowing, waiting for the next viewer
    let s = `<ellipse cx="540" cy="${Y(1290)}" rx="470" ry="80" fill="#7a2a4a"/>`;
    for (let k = 0; k < 3; k++) s += card(CX[k], 1090, 200, k + 1, null, 0, t, .6 + .4 * Math.sin(t * 2 + k));
    return woman(540, Y(670), .95, { la: 60, ra: 60, look: 0 }, t) + s;
  },
};
