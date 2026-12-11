// Scenes for 054 "A Letter With No Name" (2026-12-11). K4, S9 letter; the sign (Virgo) is only named at the end.
// §4d new places only: a country lane with a mailbox at dawn, a lighthouse keeper's desk, a rainy city crosswalk, a bicycle repair shed,
// a night pharmacy counter, a restaurant terrace under string lights, a dressing-room bulb mirror, an allotment patch, a night tram, a wax-seal close-up.
// Y(v) = screen y -> drawing y.
var Y = v => v - LIFT;
var INK = '#24103a';
function wallU(c) { return `<rect x="-60" y="${Y(-200)}" width="1200" height="2600" fill="${c}"/>`; }
function floorU(y, c1, c2) { const id = 'uf' + Math.round(y) + c1.slice(1, 4); return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs><rect x="-60" y="${Y(y)}" width="1200" height="1400" fill="url(#${id})"/>`; }
function glowU(x, y, r, c, a = 1) { return `<circle cx="${x}" cy="${Y(y)}" r="${r * 3.2}" fill="${c}" opacity="${.16 * a}" filter="url(#blur20)"/><circle cx="${x}" cy="${Y(y)}" r="${r}" fill="${c}" opacity="${a}"/>`; }
function starsU(t, n, y0, y1, seed = 0) { let s = ''; for (let k = 0; k < n; k++) s += `<circle cx="${rnd(k + seed) * 1080}" cy="${Y(y0 + rnd(k + seed + 300) * (y1 - y0))}" r="${1 + rnd(k + seed + 7) * 2}" fill="#fff" opacity="${.3 + .6 * Math.abs(Math.sin(t * 1.2 + k))}"/>`; return s; }
function rainU(t, n, a = .35) { let s = ''; for (let k = 0; k < n; k++) { const x = rnd(k + 3) * 1080, y = ((rnd(k + 11) * 1400 + t * 1000) % 1300) + 80; s += `<line x1="${x}" y1="${Y(y)}" x2="${x - 5}" y2="${Y(y + 28)}" stroke="#d8e4ff" stroke-width="2" opacity="${a}"/>`; } return s; }
// an envelope; name = '' (blank line) or a word written in gold with progress p
function envelope(x, y, w, rot, name = '', p = 0) {
  const h = w * .62;
  let s = `<g transform="translate(${x},${Y(y)}) rotate(${rot})"><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="8" fill="#f4ead8"/><path d="M${-w / 2},${-h / 2} L0,${h * .08} L${w / 2},${-h / 2}" fill="none" stroke="#d8c8b0" stroke-width="3"/><circle cx="0" cy="${h * .08}" r="${w * .07}" fill="#a8324a"/>`;
  s += `<line x1="${-w * .28}" y1="${h * .32}" x2="${w * .28}" y2="${h * .32}" stroke="#c8b8a0" stroke-width="2"/>`;
  if (name) s += `<text x="0" y="${h * .29}" text-anchor="middle" font-family="Cinzel" font-weight="700" font-size="${w * .14}" fill="#b8862a" opacity="${cl(p * 2)}" letter-spacing="${w * .02}">${name.slice(0, Math.ceil(name.length * cl(p)))}</text>`;
  return s + '</g>';
}
// ---------- places ----------
SETS.lane = function (t) { // a country lane at dawn: hedges, a leaning wooden post with a mailbox, a pale sky
  let s = `<rect x="-60" y="${Y(-200)}" width="1200" height="2400" fill="url(#sk)"/>` + glowU(820, 960, 50, '#ffc79a', .8);
  s += `<path d="M-60,${Y(980)} Q300,${Y(940)} 540,${Y(970)} T1140,${Y(950)} L1140,${Y(1950)} L-60,${Y(1950)}Z" fill="#4a3a5a"/><path d="M460,${Y(1950)} L530,${Y(980)} L560,${Y(980)} L760,${Y(1950)}Z" fill="#8a6a7a"/>`;
  [[120, 1000, 180], [300, 1030, 140], [920, 1010, 200]].forEach(([x, y, r]) => s += `<ellipse cx="${x}" cy="${Y(y)}" rx="${r}" ry="${r * .45}" fill="#3a2e4a"/>`);
  s += `<rect x="760" y="${Y(900)}" width="16" height="330" fill="#6a4a3a" transform="rotate(4 768 ${Y(1230)})"/><path d="M700,${Y(900)} L840,${Y(900)} L840,${Y(830)} Q770,${Y(780)} 700,${Y(830)}Z" fill="#a8324a"/><rect x="836" y="${Y(820)}" width="8" height="50" fill="#e9786a"/><rect x="836" y="${Y(820)}" width="34" height="18" fill="#e9786a"/>`;
  return s;
};
SETS.lane2 = SETS.lane; SETS.lane3 = SETS.lane;
SETS.keeperdesk = function (t) { // a lighthouse keeper's desk: round window with the beam sweeping the sea, an oil lamp, ink and paper
  let s = wallU('#4a2e46') + `<circle cx="540" cy="${Y(640)}" r="170" fill="${C.sky0}"/>` + starsU(t, 12, 480, 640, 5) + `<rect x="370" y="${Y(700)}" width="340" height="110" fill="#3a2e6a"/>`;
  const a = Math.sin(t * .9) * 40; s += `<path d="M540,${Y(640)} L${540 + 200 * Math.cos((a - 8) * Math.PI / 180)},${Y(640) - 60} L${540 + 200 * Math.cos((a + 8) * Math.PI / 180)},${Y(640) + 10}Z" fill="#fff4c0" opacity=".18"/>`;
  s += `<circle cx="540" cy="${Y(640)}" r="170" fill="none" stroke="#8a6a5a" stroke-width="18"/><circle cx="540" cy="${Y(640)}" r="170" fill="none" stroke="${C.gold}" stroke-width="3" opacity=".5"/>`;
  s += `<rect x="60" y="${Y(980)}" width="960" height="40" fill="#7a4a3a"/><rect x="100" y="${Y(1020)}" width="30" height="200" fill="#5a3a2a"/><rect x="950" y="${Y(1020)}" width="30" height="200" fill="#5a3a2a"/>`;
  s += `<path d="M820,${Y(980)} q-30,-20 -24,-70 h48 q6,50 -24,70Z" fill="#c8a06a"/><ellipse cx="820" cy="${Y(895)}" rx="22" ry="34" fill="#ffe2a0" opacity=".6"/>${glowU(820, 895, 10, '#ffd28a', .9)}`;
  return s + floorU(1220, '#5a3a4a', C.sky0);
};
SETS.crosswalk = function (t) { // a city crosswalk at night in the rain: stripes, a walk signal, glowing windows
  let s = starsU(t, 8, 0, 300, 7);
  for (let k = 0; k < 5; k++) { const x = -40 + k * 240, h = 300 + rnd(k + 60) * 300; s += `<rect x="${x}" y="${Y(980 - h)}" width="200" height="${h}" fill="#3a2650"/>`; for (let r = 0; r < 5; r++) for (let c = 0; c < 3; c++) if (rnd(k * 15 + r * 3 + c) > .45) s += `<rect x="${x + 25 + c * 55}" y="${Y(1000 - h + 30 + r * 55)}" width="30" height="30" fill="#ffd9a0" opacity=".55"/>`; }
  s += floorU(980, '#4a3a5e', C.sky0);
  for (let k = 0; k < 6; k++) s += `<path d="M${80 + k * 160},${Y(1080)} L${140 + k * 160},${Y(1080)} L${110 + k * 190},${Y(1300)} L${30 + k * 190},${Y(1300)}Z" fill="#e8e0f0" opacity=".55"/>`;
  s += `<rect x="960" y="${Y(700)}" width="12" height="380" fill="#2a1a3a"/><rect x="940" y="${Y(700)}" width="52" height="70" rx="6" fill="#1a0a2e"/><circle cx="966" cy="${Y(735)}" r="16" fill="#8ae0a0" opacity=".9"/>`;
  return s + rainU(t, 70);
};
SETS.bikeshed = function (t) { // a bicycle repair shed: pegboard of tools, a bike on a stand, a bare bulb
  let s = wallU('#5a3e3a') + `<rect x="120" y="${Y(520)}" width="840" height="320" fill="#8a6a4a"/>`;
  for (let r = 0; r < 5; r++) for (let k = 0; k < 13; k++) s += `<circle cx="${150 + k * 62}" cy="${Y(545 + r * 62)}" r="4" fill="#5a3e2a"/>`;
  [[220, 'w'], [340, 'h'], [460, 'w'], [720, 'p'], [840, 'h']].forEach(([x, k]) => s += k === 'w' ? `<rect x="${x - 8}" y="${Y(560)}" width="16" height="140" rx="8" fill="#c8c4d8"/>` : k === 'h' ? `<rect x="${x - 6}" y="${Y(580)}" width="12" height="120" fill="#8a5a3a"/><rect x="${x - 30}" y="${Y(570)}" width="60" height="26" fill="#c8c4d8"/>` : `<circle cx="${x}" cy="${Y(640)}" r="60" fill="none" stroke="#2a1a2a" stroke-width="10"/>`);
  s += `<line x1="540" y1="${Y(300)}" x2="540" y2="${Y(470)}" stroke="${INK}" stroke-width="3"/>${glowU(540, 480, 14, '#ffe2a0', .9)}`;
  return s + floorU(1180, '#6a4a3e', C.sky0);
};
SETS.pharmacy = function (t) { // a night pharmacy: a glowing green cross sign, shelves of little boxes, a counter
  let s = wallU('#3e3456') + `<g transform="translate(540,${Y(520)})" opacity="${.85 + .15 * Math.sin(t * 3)}"><rect x="-22" y="-66" width="44" height="132" fill="#6ad08a"/><rect x="-66" y="-22" width="132" height="44" fill="#6ad08a"/></g><circle cx="540" cy="${Y(520)}" r="160" fill="#6ad08a" opacity=".12" filter="url(#blur20)"/>`;
  for (let r = 0; r < 3; r++) { s += `<rect x="80" y="${Y(700 + r * 110)}" width="920" height="10" fill="#e8e4f0" opacity=".6"/>`; for (let k = 0; k < 14; k++) s += `<rect x="${92 + k * 65}" y="${Y(640 + r * 110)}" width="50" height="58" rx="4" fill="${['#e9a0b4', '#a0c8e8', '#f4ead8', '#c8a0ff'][(k + r) % 4]}" opacity=".85"/>`; }
  s += `<rect x="-60" y="${Y(1030)}" width="1200" height="160" fill="#e8e0f0"/><rect x="-60" y="${Y(1030)}" width="1200" height="16" fill="#c8c0d8"/>`;
  return s + floorU(1190, '#4a3e5e', C.sky0);
};
SETS.terrace = function (t) { // a restaurant terrace at night: string lights, a table for two with one chair empty
  let s = starsU(t, 50, 0, 700, 21) + `<rect x="-60" y="${Y(760)}" width="1200" height="260" fill="#3a2244"/>`;
  let d = `M-60,${Y(640)}`; for (let k = 0; k < 6; k++) d += ` Q${130 + k * 220},${Y(720)} ${240 + k * 220},${Y(640)}`; s += `<path d="${d}" stroke="${INK}" stroke-width="2" fill="none"/>`;
  for (let k = 0; k < 22; k++) { const x = -40 + k * 55, ph = ((x + 60) % 220) / 220; s += `<circle cx="${x}" cy="${Y(640 + Math.sin(ph * Math.PI) * 60)}" r="7" fill="#ffe2a0" opacity="${.5 + .5 * Math.abs(Math.sin(t * 2 + k))}"/>`; }
  s += floorU(1020, '#6a4250', C.sky0);
  s += `<ellipse cx="560" cy="${Y(1020)}" rx="160" ry="28" fill="#f4ead8"/><rect x="552" y="${Y(1030)}" width="16" height="170" fill="#3a2a3a"/><path d="M760,${Y(1200)} L760,${Y(900)} L820,${Y(900)} L820,${Y(1060)} L760,${Y(1060)}" stroke="#3a2a3a" stroke-width="10" fill="none"/>${glowU(560, 990, 8, '#ffd28a', .9)}`;
  return s;
};
SETS.dressing = function (t) { // a dressing room: a mirror framed by bulbs, a counter with a single flower
  let s = wallU('#4a2a42') + `<rect x="260" y="${Y(500)}" width="560" height="460" rx="12" fill="#2a1a3a"/><rect x="290" y="${Y(530)}" width="500" height="400" fill="#5a4a6e"/>`;
  for (let k = 0; k < 6; k++) { s += glowU(260, 520 + k * 80, 10, '#ffe2a0', .9) + glowU(820, 520 + k * 80, 10, '#ffe2a0', .9); }
  s += `<rect x="200" y="${Y(980)}" width="680" height="30" fill="#8a5a5a"/><rect x="760" y="${Y(900)}" width="16" height="80" fill="#a0c8e8" opacity=".6"/><circle cx="768" cy="${Y(885)}" r="16" fill="#e9786a"/>`;
  return s + floorU(1200, '#5a3a4a', C.sky0);
};
SETS.allotment = function (t) { // an allotment patch at dusk: raised beds, bean poles, a watering can, a little shed
  let s = `<rect x="-60" y="${Y(-200)}" width="1200" height="2400" fill="url(#sk)"/>` + `<path d="M-60,${Y(940)} L1140,${Y(940)} L1140,${Y(1950)} L-60,${Y(1950)}Z" fill="#4a3e3e"/>`;
  s += `<rect x="820" y="${Y(760)}" width="200" height="180" fill="#6a4a5a"/><path d="M800,${Y(760)} L920,${Y(690)} L1040,${Y(760)}Z" fill="#3a2a3a"/><rect x="890" y="${Y(830)}" width="50" height="110" fill="#3a2a3a"/>`;
  for (let r = 0; r < 3; r++) { const y = 990 + r * 90; s += `<rect x="60" y="${Y(y)}" width="700" height="46" rx="8" fill="#6a4a3a"/>`; for (let k = 0; k < 9; k++) s += `<path d="M${100 + k * 75},${Y(y)} q-10,-30 0,-44 q10,14 0,44" fill="#7aa06a"/>`; }
  for (let k = 0; k < 4; k++) s += `<line x1="${640 + k * 40}" y1="${Y(960)}" x2="${660 + k * 30}" y2="${Y(740)}" stroke="#8a6a4a" stroke-width="5"/>`;
  return s;
};
SETS.tram = function (t) { // inside a night tram: a long rain-streaked window, city lights sliding past, hand straps
  let s = wallU('#3a2a4a') + `<rect x="60" y="${Y(560)}" width="960" height="380" rx="30" fill="${C.sky0}"/>`;
  for (let k = 0; k < 14; k++) { const x = ((k * 140 - t * 220) % 1100 + 1100) % 1100 + 40; s += `<circle cx="${x}" cy="${Y(700 + (k % 4) * 50)}" r="${10 + (k % 3) * 8}" fill="${['#ffd9a0', '#e9786a', '#a0c8e8'][k % 3]}" opacity=".35" filter="url(#blur8)"/>`; }
  for (let k = 0; k < 20; k++) { const x = 80 + rnd(k + 70) * 920, y = 580 + ((rnd(k + 71) * 340 + t * 60) % 340); s += `<line x1="${x}" y1="${Y(y)}" x2="${x - 30}" y2="${Y(y + 6)}" stroke="#d8e4ff" stroke-width="2" opacity=".4"/>`; }
  s += `<rect x="60" y="${Y(560)}" width="960" height="380" rx="30" fill="none" stroke="#6a4a6a" stroke-width="16"/><line x1="-60" y1="${Y(470)}" x2="1140" y2="${Y(470)}" stroke="#8a7a9a" stroke-width="8"/>`;
  for (let k = 0; k < 5; k++) s += `<line x1="${140 + k * 200}" y1="${Y(470)}" x2="${140 + k * 200}" y2="${Y(520)}" stroke="#8a7a9a" stroke-width="3"/><circle cx="${140 + k * 200}" cy="${Y(534)}" r="14" fill="none" stroke="#8a7a9a" stroke-width="4"/>`;
  s += `<rect x="60" y="${Y(1000)}" width="960" height="90" rx="20" fill="#7a3a5a"/>`;
  return s + floorU(1180, '#4a3a5a', C.sky0);
};
SETS.seal = function (t) { return wallU('#2a1238') + starsU(t, 40, 0, 1900, 90); };
// ---------- scenes ----------
var SCENES = {
  hook(u, D, t) { // a blank envelope waits on the mailbox lid; it lifts a little in the breeze
    return envelope(770, 770 - Math.sin(t * 2) * 6, 170, -6 + Math.sin(t * 1.6) * 3) + woman(420, Y(940), .72, { la: 20, ra: 40, look: 6 }, t);
  },
  l1(u, D, t) { // the keeper writes the first line by lamplight
    return woman(180, Y(975), .92, { la: 20, ra: 60, look: 6 }, t) + `<rect x="420" y="${Y(960)}" width="220" height="18" fill="#f4ead8" transform="rotate(-4 530 ${Y(970)})"/><path d="M${600 + Math.sin(u * 9) * 14},${Y(950)} l40,-70" stroke="${C.cream}" stroke-width="5"/>`;
  },
  l2(u, D, t) { // at the crosswalk he steps beside her and lifts the umbrella over her, not himself
    const o = eo(u / 1.5);
    return woman(420, Y(940), .82, { la: 10, ra: 20, look: 6 }, t) + man(lerp(760, 560, o), Y(935), .84, { la: 150, ra: 20, look: -6 }, t, { flip: true }) + `<path d="M${lerp(700, 480, o)},${Y(900)} Q${lerp(800, 580, o)},${Y(800)} ${lerp(900, 680, o)},${Y(900)}Z" fill="#a8324a"/><line x1="${lerp(800, 580, o)}" y1="${Y(820)}" x2="${lerp(800, 580, o) + 30}" y2="${Y(960)}" stroke="${INK}" stroke-width="4"/>`;
  },
  l3(u, D, t) { // she tightens a bike chain on the stand; the wheel starts to turn
    const sp = cl((u - 1) / 1) * t * 6;
    return `<g transform="translate(700,${Y(1000)})"><circle r="90" fill="none" stroke="#2a1a2a" stroke-width="10"/><g transform="rotate(${sp * 57})">${[0, 1, 2, 3, 4, 5].map(k => `<line x1="0" y1="0" x2="${Math.cos(k) * 88}" y2="${Math.sin(k) * 88}" stroke="#8a7a9a" stroke-width="3"/>`).join('')}</g><path d="M0,0 L-120,-110 L-240,0" stroke="#e9786a" stroke-width="12" fill="none"/></g><circle cx="460" cy="${Y(1000)}" r="90" fill="none" stroke="#2a1a2a" stroke-width="10"/>` + woman(300, Y(900), .8, { la: 20, ra: 70, look: 6, lean: 8 }, t);
  },
  l4(u, D, t) { // at the pharmacy counter: a small paper bag, a note with three ticks
    let s = `<path d="M600,${Y(1030)} L600,${Y(920)} L700,${Y(920)} L700,${Y(1030)}Z" fill="#d8c0a0"/><rect x="740" y="${Y(940)}" width="140" height="90" fill="#f4ead8" transform="rotate(4 810 ${Y(985)})"/>`;
    for (let k = 0; k < 3; k++) s += `<path d="M760,${Y(965 + k * 24)} l8,8 l14,-16" stroke="#6ad08a" stroke-width="4" fill="none" opacity="${cl((u - .6 - k * .7) / .3)}"/>`;
    return woman(380, Y(860), .9, { la: 20, ra: 80, look: 6 }, t) + `<rect x="-60" y="${Y(1030)}" width="1200" height="160" fill="#e8e0f0"/><rect x="-60" y="${Y(1030)}" width="1200" height="16" fill="#c8c0d8"/>` + s;
  },
  l5(u, D, t) { // on the terrace he sits alone at the table for two; she arrives anyway, again
    const c = eo(u / 2.4);
    return man(500, Y(850), .82, { la: 10, ra: 10, look: 0 }, t) + woman(lerp(1060, 760, c), Y(860), .8, { la: 20 * Math.sin(u * 6), ra: -20 * Math.sin(u * 6), look: -6 }, t, { flip: true });
  },
  twist(u, D, t) { // in the bulb mirror she looks down at her open hands; a small gold heart glows in them
    const g = eo((u - 1.8) / 1);
    return woman(540, Y(730), 1, { la: 80, ra: 80, look: 0 }, t) + `<g opacity="${g}">${glowU(540, 935, 18, C.gold, .9)}</g>` + heart(540, Y(905), 2.2 * g + .01, C.gold2, g);
  },
  l6(u, D, t) { // in the allotment she waters a bed; little letters of light rise like seedlings
    let s = `<g transform="translate(340,${Y(960)}) rotate(-20)"><rect x="-30" y="-30" width="70" height="56" rx="10" fill="#7aa0c8"/><path d="M40,-20 L90,-50" stroke="#7aa0c8" stroke-width="10"/></g>`;
    for (let k = 0; k < 7; k++) { const p = (u * .35 + k / 7) % 1; s += `<text x="${150 + k * 85}" y="${Y(990 - p * 260)}" font-family="Cormorant" font-style="italic" font-size="44" fill="${C.gold2}" opacity="${.8 * (1 - p)}">${'loveyou'[k]}</text>`; }
    return woman(240, Y(840), .82, { la: 30, ra: 100, look: 6 }, t) + s;
  },
  l7(u, D, t) { // on the night tram he puts his scarf around her shoulders; she leans her head on him
    const s2 = eo((u - .6) / 1.2);
    return woman(480, Y(860), .82, { la: 10, ra: 20, look: 4, lean: 6 * s2 }, t) + man(640, Y(852), .84, { la: 120 * (1 - s2) + 30, ra: 20, look: -4 }, t, { flip: true }) + `<path d="M440,${Y(910)} q40,${30 * s2} 90,0" stroke="#e9786a" stroke-width="16" fill="none" opacity="${s2}"/>`;
  },
  l8(u, D, t) { // close-up: a wax seal presses onto the folded letter
    const pr = eo(cl((u - .6) / .6));
    return envelope(540, 880, 560, 0) + `<g transform="translate(540,${Y(880) + 17 - 140 * (1 - pr)})"><rect opacity="${1 - cl((u - 1.5) / .4)}" x="-26" y="-190" width="52" height="150" rx="10" fill="#6a4a3a"/><circle r="${40 + 6 * pr}" cy="-20" fill="#a8324a" opacity="${pr}"/></g>`;
  },
  reveal(u, D, t) { // back at the mailbox: the envelope turns, and a name writes itself in gold
    const p = cl((u - 1.6) / 1.6);
    return envelope(560, 860, 520, 0, 'VIRGO', p) + `<text x="540" y="${Y(1120)}" text-anchor="middle" font-family="Cinzel" font-size="90" fill="${C.gold2}" opacity="${cl((u - 3) / .5)}" filter="url(#glow)">♍&#xFE0E;</text>`;
  },
  cta(u, D, t) { return SCENES.hook(u, D, t); },
};
