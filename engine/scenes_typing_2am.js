// Scenes for 060 "Someone Was Typing at 2 AM" (2026-12-14). K7 (who secretly misses you), pillar 1, S13 chat story, POV opening.
// One unsent message travels sign to sign; the twist: the one who misses you most never types. Reveal: Sagittarius, who left first.
// §4d new places only: a houseboat cabin on a canal, a night basketball court, a pizza slice window, a night bus, a neon diner booth,
// a car under a streetlight, a rain-streaked window seat, an empty office at night, a desert motel with a neon sign.
// Y(v) = screen y -> drawing y.
var Y = v => v - LIFT;
var INK = '#24103a';
function wallT(c) { return `<rect x="-60" y="${Y(-200)}" width="1200" height="2600" fill="${c}"/>`; }
function floorT(y, c1, c2) { const id = 'ty' + Math.round(y) + c1.slice(1, 4); return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs><rect x="-60" y="${Y(y)}" width="1200" height="1400" fill="url(#${id})"/>`; }
function glowT(x, y, r, c, a = 1) { return `<circle cx="${x}" cy="${Y(y)}" r="${r * 3.2}" fill="${c}" opacity="${.16 * a}" filter="url(#blur20)"/><circle cx="${x}" cy="${Y(y)}" r="${r}" fill="${c}" opacity="${a}"/>`; }
function starsT(t, n, x0, x1, y0, y1, seed = 0) { let s = ''; for (let k = 0; k < n; k++) s += `<circle cx="${x0 + rnd(k + seed) * (x1 - x0)}" cy="${Y(y0 + rnd(k + seed + 300) * (y1 - y0))}" r="${1 + rnd(k + seed + 7) * 2}" fill="#fff" opacity="${.3 + .6 * Math.abs(Math.sin(t * 1.2 + k))}"/>`; return s; }
function esc(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
// a floating chat bubble whose text is typed (0..1) then deleted (1..2); a blinking caret; struck "deleted" look at the end
function draft(x, y, txt, p, opt = {}) {
  const n = txt.length, k = p < 1 ? Math.floor(n * cl(p)) : Math.floor(n * (1 - cl(p - 1))), shown = esc(txt.slice(0, k));
  const w = Math.max(150, Math.min(620, n * 21 + 70));
  const caret = (Math.floor(p * 6) % 2 === 0) ? `<rect x="${x - w / 2 + 34 + k * 21 * .95}" y="${Y(y) - 18}" width="3" height="34" fill="${C.gold2}"/>` : '';
  return `<g opacity="${opt.op ?? 1}"><rect x="${x - w / 2}" y="${Y(y) - 40}" width="${w}" height="80" rx="40" fill="#3b1462" stroke="${C.gold}" stroke-width="2"/><text x="${x - w / 2 + 34}" y="${Y(y) + 11}" font-family="Jost" font-size="34" fill="${C.cream}">${shown}</text>${caret}</g>`;
}
// three typing dots
function dots(x, y, t, op = 1) { return `<g opacity="${op}"><rect x="${x - 70}" y="${Y(y) - 32}" width="140" height="64" rx="32" fill="#3b1462" stroke="${C.gold}" stroke-width="2"/>${[0, 1, 2].map(k => `<circle cx="${x - 32 + k * 32}" cy="${Y(y) - 4 * Math.max(0, Math.sin(t * 7 - k))}" r="9" fill="${C.gold2}"/>`).join('')}</g>`; }
// a phone glow held near a face
function phoneGlow(x, y) { return `<rect x="${x - 12}" y="${Y(y) - 20}" width="24" height="40" rx="5" fill="#cfe0ff"/><circle cx="${x}" cy="${Y(y)}" r="70" fill="#cfe0ff" opacity=".12" filter="url(#blur20)"/>`; }
// ---------- places ----------
SETS.houseboat = function (t) { // inside a houseboat cabin at night: round porthole with canal lights, wood panels, a bunk with a quilt
  let s = wallT('#3a2030');
  for (let k = 0; k < 9; k++) s += `<rect x="${-60 + k * 140}" y="${Y(300)}" width="6" height="800" fill="#2a1420" opacity=".6"/>`;
  s += `<circle cx="800" cy="${Y(800)}" r="100" fill="#1a0a2e" stroke="#a8844a" stroke-width="18"/>` + starsT(t, 10, 720, 880, 720, 880, 3);
  for (let k = 0; k < 4; k++) s += `<rect x="${730 + k * 36}" y="${Y(850 + Math.sin(t * 2 + k) * 4)}" width="22" height="6" fill="#ffd28a" opacity=".8"/>`;
  s += `<rect x="60" y="${Y(900)}" width="560" height="120" rx="20" fill="#5a2a48"/><path d="M80,${Y(900)} q260,-50 520,0 v70 h-520Z" fill="#8c3f5e"/>${[0, 1, 2, 3].map(k => `<rect x="${110 + k * 120}" y="${Y(880)}" width="60" height="60" fill="${['#e9786a', '#ffc79a', '#d8c8e8', '#e9786a'][k]}" opacity=".5"/>`).join('')}`;
  s += `<rect x="960" y="${Y(860)}" width="10" height="160" fill="#2a1420"/>` + glowT(965, 850, 14, '#ffd28a', .8);
  return s + floorT(1020, '#4a2838', '#2a1420');
};
SETS.houseboat2 = SETS.houseboat; SETS.houseboat3 = SETS.houseboat;
SETS.court = function (t) { // a night basketball court in a chain-link cage, tall floodlight, painted lines
  let s = wallT('#1e0e30') + starsT(t, 40, 0, 1080, 0, 600, 11) + glowT(160, 420, 30, '#f4f0e0', .9) + `<rect x="150" y="${Y(440)}" width="20" height="620" fill="#3a2a4a"/>`;
  for (let k = 0; k < 24; k++) s += `<line x1="${-60 + k * 50}" y1="${Y(560)}" x2="${-60 + k * 50 + 100}" y2="${Y(1000)}" stroke="#6a5a80" stroke-width="2" opacity=".35"/><line x1="${-60 + k * 50 + 100}" y1="${Y(560)}" x2="${-60 + k * 50}" y2="${Y(1000)}" stroke="#6a5a80" stroke-width="2" opacity=".35"/>`;
  s += `<rect x="820" y="${Y(560)}" width="160" height="100" fill="#f4ead8" opacity=".85"/><rect x="890" y="${Y(660)}" width="16" height="400" fill="#3a2a4a"/><ellipse cx="898" cy="${Y(680)}" rx="40" ry="10" fill="none" stroke="#e9786a" stroke-width="6"/>`;
  return s + floorT(1000, '#4a2a5a', '#2a1640') + `<path d="M-60,${Y(1200)} Q540,${Y(1100)} 1140,${Y(1200)}" stroke="${C.cream}" stroke-width="4" fill="none" opacity=".4"/>`;
};
SETS.pizza = function (t) { // a pizza slice window on a dark street: a lit counter, a neon slice sign, a stool outside
  let s = wallT('#2a1628') + `<rect x="200" y="${Y(560)}" width="680" height="420" fill="#ffd9a0" opacity=".85"/><rect x="200" y="${Y(560)}" width="680" height="420" fill="none" stroke="#5a2a3a" stroke-width="14"/>`;
  s += `<rect x="230" y="${Y(860)}" width="620" height="30" fill="#c8584a"/>${[0, 1, 2].map(k => `<path d="M${300 + k * 200},${Y(860)} l60,-80 l60,80Z" fill="#e8a84a"/>${[0, 1].map(m => `<circle cx="${345 + k * 200 + m * 30}" cy="${Y(840 - m * 20)}" r="8" fill="#c8483a"/>`).join('')}`).join('')}`;
  s += `<g opacity="${.7 + .3 * Math.sin(t * 5)}" filter="url(#glow)"><path d="M260,${Y(470)} l40,60 l40,-60Z" fill="none" stroke="#ffc79a" stroke-width="6"/><text x="760" y="${Y(540)}" text-anchor="middle" font-family="Caveat" font-size="56" fill="#e9a0b4">open 'til 3</text></g>`;
  return s + floorT(1000, '#3a2238', '#1a0a20');
};
SETS.nightbus = function (t) { // inside a night bus: rows of seats, dark windows with passing streetlights, a hand rail
  let s = wallT('#2a1a3e');
  for (let k = 0; k < 4; k++) { const x = 40 + k * 260; s += `<rect x="${x}" y="${Y(500)}" width="220" height="240" rx="18" fill="#140a24"/>`; const lx = ((t * 400 + k * 300) % 1200) - 100; if (lx > x && lx < x + 220) s += `<circle cx="${lx}" cy="${Y(560)}" r="14" fill="#ffd28a" opacity=".8" filter="url(#glow)"/>`; }
  s += `<rect x="-60" y="${Y(440)}" width="1200" height="10" fill="#c8c4e8" opacity=".6"/>`;
  return s + floorT(980, '#3a2a4a', '#1a0a28') + [0, 1, 2].map(k => `<rect x="${80 + k * 340}" y="${Y(800)}" width="180" height="220" rx="24" fill="#5a2a8a"/><rect x="${80 + k * 340}" y="${Y(1000)}" width="180" height="40" rx="10" fill="#4a2270"/>`).join('');
};
SETS.diner = function (t) { // a neon diner booth: checkerboard floor, a long window, a red booth, a jukebox glow
  let s = wallT('#2a1236') + `<rect x="60" y="${Y(420)}" width="960" height="380" fill="#1a0a2e"/>` + starsT(t, 20, 70, 1010, 430, 790, 22);
  s += `<text x="540" y="${Y(520)}" text-anchor="middle" font-family="Caveat" font-size="86" fill="#ff9ac0" opacity="${.75 + .25 * Math.sin(t * 4)}" filter="url(#glow)">late night diner</text>`;
  s += floorT(1000, '#3a1e44', '#1a0a20');
  for (let r = 0; r < 5; r++) for (let c = 0; c < 12; c++) if ((r + c) % 2) s += `<rect x="${-60 + c * 100}" y="${Y(1000 + r * 100)}" width="100" height="100" fill="#f4ead8" opacity=".12"/>`;
  return s + `<rect x="560" y="${Y(780)}" width="440" height="240" rx="40" fill="#c8384a"/><rect x="600" y="${Y(880)}" width="360" height="24" fill="#f4ead8" opacity=".85"/>`;
};
SETS.parkedcar = function (t) { // a quiet street: one streetlight cone, a parked car, sleeping houses
  let s = wallT('#160a26') + starsT(t, 50, 0, 1080, 0, 600, 33);
  for (let k = 0; k < 4; k++) s += `<path d="M${-40 + k * 300},${Y(900)} l0,-180 l120,-90 l120,90 l0,180Z" fill="#2a1a3e"/><rect x="${40 + k * 300}" y="${Y(780)}" width="40" height="40" fill="#3a2a50"/>`;
  s += `<rect x="830" y="${Y(500)}" width="12" height="560" fill="#3a2a4a"/><path d="M836,${Y(510)} L700,${Y(1060)} L980,${Y(1060)}Z" fill="#ffd9a0" opacity=".12"/>` + glowT(836, 505, 16, '#ffd9a0', .9);
  return s + floorT(1000, '#2e1e40', '#140a20') + `<rect x="-60" y="${Y(990)}" width="1200" height="12" fill="#4a3a5a"/>`;
};
SETS.rainseat = function (t) { // a window seat on a rainy night: tall window with running drops, cushions, a mug
  let s = wallT('#3a2440') + `<rect x="160" y="${Y(380)}" width="760" height="560" fill="#241640"/>`;
  for (let k = 0; k < 40; k++) { const x = 170 + rnd(k + 5) * 740, y = 390 + ((t * 120 * (1 + rnd(k)) + k * 60) % 540); s += `<line x1="${x}" y1="${Y(y)}" x2="${x}" y2="${Y(y + 26)}" stroke="#c8c4e8" stroke-width="2" opacity=".5"/>`; }
  s += `<rect x="160" y="${Y(380)}" width="760" height="560" fill="none" stroke="#5a3a48" stroke-width="18"/><line x1="540" y1="${Y(380)}" x2="540" y2="${Y(940)}" stroke="#5a3a48" stroke-width="12"/>`;
  return s + `<rect x="100" y="${Y(940)}" width="880" height="110" fill="#6a3a50"/><rect x="140" y="${Y(900)}" width="140" height="60" rx="20" fill="#e9786a" opacity=".8"/><rect x="800" y="${Y(906)}" width="120" height="54" rx="20" fill="#d8c8e8" opacity=".8"/>` + floorT(1050, '#4a2a40', '#1e0e24');
};
SETS.office = function (t) { // an empty office at night: rows of dark desks, one lamp on, city towers through glass
  let s = wallT('#1e1034') + starsT(t, 20, 0, 1080, 0, 360, 44);
  for (let k = 0; k < 7; k++) { s += `<rect x="${-40 + k * 160}" y="${Y(420 - (k % 3) * 60)}" width="120" height="${500 + (k % 3) * 60}" fill="#2e1e48"/>`; for (let w = 0; w < 6; w++) if (rnd(k * 7 + w) > .6) s += `<rect x="${-20 + k * 160 + (w % 2) * 50}" y="${Y(460 + Math.floor(w / 2) * 90)}" width="30" height="40" fill="#ffd9a0" opacity=".5"/>`; }
  s += `<rect x="-60" y="${Y(900)}" width="1200" height="10" fill="#5a4a70"/>` + floorT(910, '#2a1a3e', '#140a24');
  for (let k = 0; k < 3; k++) s += `<rect x="${60 + k * 360}" y="${Y(1080)}" width="260" height="18" fill="#4a3a5a"/><rect x="${90 + k * 360}" y="${Y(1010)}" width="90" height="70" fill="#3a2a4a"/>`;
  return s + `<path d="M770,${Y(1080)} l20,-90 l50,-20" stroke="#1a0a20" stroke-width="8" fill="none"/>` + glowT(850, 970, 14, '#ffd28a', .9);
};
SETS.motel = function (t) { // a desert motel at night: flat roofline, a tall flickering neon VACANCY sign, cactus, far mountains
  let s = wallT('#1e0c30') + starsT(t, 90, 0, 1080, 0, 760, 55) + `<path d="M-60,${Y(840)} L200,${Y(720)} L420,${Y(820)} L700,${Y(700)} L1140,${Y(830)} L1140,${Y(900)} L-60,${Y(900)}Z" fill="#3a2048"/>`;
  s += floorT(900, '#6a3a4a', '#2a1424') + `<rect x="80" y="${Y(780)}" width="620" height="200" fill="#8c5a6a"/><rect x="60" y="${Y(760)}" width="660" height="30" fill="#5a2a3a"/>`;
  for (let k = 0; k < 5; k++) s += `<rect x="${110 + k * 120}" y="${Y(840)}" width="60" height="140" fill="#3a1a2a"/><rect x="${180 + k * 120}" y="${Y(830)}" width="20" height="20" fill="#ffd28a" opacity="${k === 3 ? .9 : .15}"/>`;
  const fl = (Math.sin(t * 13) > -.7) ? 1 : .3;
  s += `<rect x="830" y="${Y(560)}" width="14" height="440" fill="#3a2a4a"/><g opacity="${fl}" filter="url(#glow)"><rect x="740" y="${Y(470)}" width="200" height="90" rx="10" fill="none" stroke="#ff9ac0" stroke-width="5"/><text x="840" y="${Y(530)}" text-anchor="middle" font-family="Jost" font-weight="700" font-size="34" letter-spacing="3" fill="#ff9ac0">VACANCY</text></g>`;
  return s + `<path d="M990,${Y(1000)} v-110 m0,40 q-40,0 -40,-40 m40,60 q40,0 40,-40" stroke="#3a5a3a" stroke-width="18" stroke-linecap="round" fill="none"/>`;
};
// ---------- scenes ----------
var SCENES = {
  hook(u, D, t) { // she sits up on the bunk, the phone lights her face; three typing dots appear… then vanish
    const on = u > .6 && u < D * .75;
    return woman(340, Y(760), .82, { la: 20, ra: 120, look: 4 }, t) + phoneGlow(405, 855) + dots(540, 1130, t, on ? 1 : 0) + `<text x="540" y="${Y(1220)}" text-anchor="middle" font-family="Space Mono" font-size="30" fill="${C.gold2}">02:00</text>`;
  },
  ari(u, D, t) { // on the court he types "hey", deletes, and breaks into a run past the hoop
    const p = u / 1.6, run = cl((u - 3) / 1.5);
    return man(lerp(380, 760, eo(run)), Y(820), .84, { la: run > 0 ? 60 * Math.sin(u * 12) : 20, ra: run > 0 ? -60 * Math.sin(u * 12) : 110, look: 6, lean: run * 10 }, t) + (run < .2 ? phoneGlow(440, 900) : '') + draft(540, 1140, 'hey', p, { op: 1 - run });
  },
  tau(u, D, t) { // at the pizza window she types about the hoodie, deletes, pulls the (his) hoodie sleeves over her hands
    return woman(320, Y(800), .84, { la: 20, ra: 110, look: 6 }, t) + `<path d="M284,${Y(880)} q36,-12 72,0 v110 q-36,10 -72,0Z" fill="#5a2a8a" opacity=".9"/>` + phoneGlow(380, 890) + draft(540, 1140, 'do you still have my hoodie', u / 2.2);
  },
  gem(u, D, t) { // on the night bus his paragraph keeps growing… then gone; a little meme square flies off the other way
    const fly = cl((u - 3.2) / 1);
    return man(500, Y(760), .84, { la: 20, ra: 110, look: 6 }, t) + phoneGlow(560, 850) + draft(540, 1140, 'ok so I was thinking about', u / 1.5, { op: 1 - fly }) +
      (fly > 0 ? `<g transform="translate(${lerp(700, 1000, fly)},${Y(lerp(1140, 980, fly))}) rotate(${fly * 30})" opacity="${1 - fly * .5}"><rect x="-50" y="-50" width="100" height="100" rx="12" fill="#ffc79a"/><circle cx="-14" cy="-8" r="8" fill="${INK}"/><circle cx="14" cy="-8" r="8" fill="${INK}"/><path d="M-20,18 q20,18 40,0" stroke="${INK}" stroke-width="5" fill="none"/></g>` : '');
  },
  leo(u, D, t) { // in the diner booth she types "I'm doing great btw", deletes, and the neon flickers out for a second
    return woman(400, Y(770), .84, { la: 20, ra: 110, look: 6 }, t) + phoneGlow(460, 860) + draft(540, 1140, "I'm doing great btw", u / 1.8) +
      (u > 3.6 ? `<rect x="-60" y="${Y(-200)}" width="1200" height="2600" fill="#000" opacity="${.25 * Math.abs(Math.sin(u * 9))}"/>` : '');
  },
  sco(u, D, t) { // in the parked car under the streetlight: no typing, only a small "Seen" tag and an eye of light
    const p = eo((u - .6) / .6);
    return `<path d="M520,${Y(1000)} q0,-70 70,-80 l70,-60 h170 l70,60 q60,10 60,80Z" fill="#5a2a48"/><path d="M640,${Y(930)} l50,-50 h130 l40,50Z" fill="#1a0a2e"/>` + `<circle cx="760" cy="${Y(905)}" r="16" fill="#e8c8a8" opacity=".7"/>` + phoneGlow(790, 925) + `<circle cx="580" cy="${Y(1005)}" r="34" fill="${INK}"/><circle cx="880" cy="${Y(1005)}" r="34" fill="${INK}"/>` +
      `<g opacity="${p}"><rect x="660" y="${Y(700)}" width="200" height="64" rx="32" fill="#3b1462" stroke="${C.gold}" stroke-width="2"/><text x="760" y="${Y(743)}" text-anchor="middle" font-family="Jost" font-size="32" fill="${C.gold2}">Seen · 2×</text></g>`;
  },
  twist(u, D, t) { // back in the cabin: the porthole slowly fills with a single still star; the phone lies face-down
    const p = eo(u / D);
    return woman(340, Y(760), .82, { la: 20, ra: 20, look: 10 }, t) + `<rect x="430" y="${Y(905)}" width="40" height="16" rx="4" fill="${INK}"/>` + glowT(800, 800, 10 + 14 * p, '#fff4d0', p);
  },
  can(u, D, t) { // on the window seat he scrolls up through old message bubbles that float upward like rain in reverse
    let s = man(540, Y(800), .84, { la: 20, ra: 110, look: 6 }, t) + phoneGlow(600, 890);
    for (let k = 0; k < 5; k++) { const y = 860 - ((u * 120 + k * 90) % 450); s += `<rect x="${640 + (k % 2) * 60}" y="${Y(y)}" width="${110 + (k % 3) * 30}" height="44" rx="22" fill="${k % 2 ? '#3b1462' : '#f4ead8'}" opacity="${.8 * cl((y - 420) / 120)}"/>`; }
    return s;
  },
  cap(u, D, t) { // at the one lit desk she types, then the draft folds into a folder tab labeled "someday"
    const f = cl((u - 1.2) / .8);
    return woman(620, Y(790), .84, { la: 20, ra: 110, look: -4 }, t, { flip: true }) + phoneGlow(560, 880) + draft(540, 1140, 'I miss', u / .9, { op: 1 - f }) +
      `<g opacity="${f}" transform="translate(540,${Y(1140)})"><path d="M-110,-50 h80 l20,20 h120 v90 h-220Z" fill="#a8844a"/><text x="0" y="20" text-anchor="middle" font-family="Caveat" font-size="44" fill="${INK}">someday</text></g>`;
  },
  sag(u, D, t) { // outside the desert motel he sits on the car hood; a music bar with a repeat icon loops above him
    const p = (u * .35) % 1;
    return `<path d="M120,${Y(1020)} q0,-60 60,-70 l60,-50 h150 l60,50 q50,8 50,70Z" fill="#4a2a5a"/><circle cx="170" cy="${Y(1025)}" r="28" fill="${INK}"/><circle cx="420" cy="${Y(1025)}" r="28" fill="${INK}"/>` +
      man(300, Y(720), .78, { la: 20, ra: 110, look: 6 }, t) + phoneGlow(350, 800) +
      `<g transform="translate(560,${Y(640)})"><rect x="-150" y="-40" width="300" height="80" rx="40" fill="#3b1462" stroke="${C.gold}" stroke-width="2"/><rect x="-110" y="-4" width="160" height="8" rx="4" fill="#5a4a70"/><rect x="-110" y="-4" width="${160 * p}" height="8" rx="4" fill="${C.gold2}"/><path d="M84,-14 a16,16 0 1 1 -2,24 m2,-24 l-12,-2 m12,2 l2,-12" stroke="${C.gold2}" stroke-width="4" fill="none"/></g>`;
  },
  cta(u, D, t) { return SCENES.hook(u, D, t); },
};
