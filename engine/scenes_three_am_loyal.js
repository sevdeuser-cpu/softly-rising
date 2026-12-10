// Scenes for 052 "3 AM: Who Shows Up?" (2026-12-10). K2 most loyal sign, S13 chatstory: one 3 a.m. text, eleven replies, one silent sign at the door.
// §4d new places only: night-train compartment, 24h laundromat, hostel bunk room, karaoke bar, night kitchen, rainy bus stop, campervan in the desert,
// radio hut, candlelit stairwell, bakery at dawn, apartment hallway, front door. Y(v) = screen y -> drawing y.
var Y = v => v - LIFT;
var INK = '#24103a';
function wallA(c) { return `<rect x="-60" y="${Y(-200)}" width="1200" height="2600" fill="${c}"/>`; }
function floorA(y, c1, c2) { const id = 'af' + Math.round(y) + c1.slice(1, 4); return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs><rect x="-60" y="${Y(y)}" width="1200" height="1400" fill="url(#${id})"/>`; }
function glowA(x, y, r, c, a = 1) { return `<circle cx="${x}" cy="${Y(y)}" r="${r * 3.2}" fill="${c}" opacity="${.16 * a}" filter="url(#blur20)"/><circle cx="${x}" cy="${Y(y)}" r="${r}" fill="${c}" opacity="${a}"/>`; }
function starsA(t, n, y0, y1, seed = 0) { let s = ''; for (let k = 0; k < n; k++) s += `<circle cx="${rnd(k + seed) * 1080}" cy="${Y(y0 + rnd(k + seed + 300) * (y1 - y0))}" r="${1 + rnd(k + seed + 7) * 2}" fill="#fff" opacity="${.3 + .6 * Math.abs(Math.sin(t * 1.2 + k))}"/>`; return s; }
// a chat bubble; out = sent by you (gold), else incoming (ink purple, gold text). p = pop-in progress
function bubble(x, y, txt, out, p = 1, fs = 40) {
  const w = Math.min(900, txt.length * fs * .52 + 60), h = fs * 1.9, q = eb(cl(p)), x0 = out ? x - w : x;
  return `<g opacity="${cl(p * 2)}" transform="translate(${x0 + (out ? w : 0)},${Y(y) + h / 2}) scale(${.6 + .4 * q}) translate(${-(out ? w : 0)},${-h / 2})"><rect width="${w}" height="${h}" rx="${h / 2}" fill="${out ? C.gold : '#3b1462'}" stroke="${C.gold}" stroke-width="2" opacity=".96"/><text x="${w / 2}" y="${h * .64}" text-anchor="middle" font-family="Jost" font-weight="600" font-size="${fs}" fill="${out ? INK : C.gold2}">${txt}</text></g>`;
}
function phoneA(x, y, sc, glow = 1) { return `<g transform="translate(${x},${Y(y)}) scale(${sc})"><rect x="-26" y="-46" width="52" height="92" rx="9" fill="${INK}"/><rect x="-21" y="-39" width="42" height="74" rx="4" fill="#cfe0ff" opacity="${.5 + .5 * glow}"/></g>` + `<circle cx="${x}" cy="${Y(y)}" r="${90 * sc}" fill="#cfe0ff" opacity="${.18 * glow}" filter="url(#blur20)"/>`; }
function dots(x, y, t) { let s = `<rect x="${x}" y="${Y(y)}" width="130" height="64" rx="32" fill="#3b1462" stroke="${C.gold}" stroke-width="2"/>`; for (let k = 0; k < 3; k++) s += `<circle cx="${x + 35 + k * 30}" cy="${Y(y) + 32 - 8 * Math.max(0, Math.sin(t * 8 - k))}" r="8" fill="${C.gold2}"/>`; return s; }
// ---------- places ----------
SETS.nighttrain = function (t) { // a sleeper-train compartment: wide window with the night sliding past, a fold-down bunk
  let s = wallA('#3a1d44') + `<rect x="90" y="${Y(720)}" width="900" height="460" rx="40" fill="${C.sky0}"/>`;
  s += `<g clip-path="inset(0)">` + starsA(t, 40, 730, 1060, 2);
  for (let k = 0; k < 6; k++) { const x = ((k * 260 - t * 260) % 1300 + 1300) % 1300 - 110; s += `<path d="M${x},${Y(1170)} l70,-${90 + (k % 3) * 40} l70,${90 + (k % 3) * 40}Z" fill="#2a1438"/>`; }
  for (let k = 0; k < 4; k++) { const x = ((k * 380 - t * 520) % 1500 + 1500) % 1500 - 200; s += `<line x1="${x}" y1="${Y(760)}" x2="${x}" y2="${Y(1170)}" stroke="#1a0a2e" stroke-width="14"/>`; }
  s += `</g><rect x="90" y="${Y(720)}" width="900" height="460" rx="40" fill="none" stroke="#7a4a6a" stroke-width="22"/>`;
  s += `<rect x="40" y="${Y(1240)}" width="1000" height="110" rx="20" fill="#6a3050"/><rect x="40" y="${Y(1220)}" width="1000" height="40" rx="14" fill="#8a4a6a"/>`;
  return s + floorA(1190, '#2a1430', C.sky0);
};
SETS.nighttrain2 = SETS.nighttrain;
SETS.laundromat = function (t) { // a 24-hour laundromat: a wall of round washer windows, one drum spinning
  let s = wallA('#4a3a5e') + `<rect x="-60" y="${Y(560)}" width="1200" height="50" fill="#e9786a"/><text x="540" y="${Y(598)}" text-anchor="middle" font-family="Jost" font-weight="700" font-size="34" fill="#fff" letter-spacing="10">OPEN 24 H</text>`;
  for (let r = 0; r < 2; r++) for (let k = 0; k < 4; k++) { const x = 150 + k * 260, y = 760 + r * 230; s += `<rect x="${x - 110}" y="${Y(y - 100)}" width="220" height="210" rx="16" fill="#e8e4f0"/><circle cx="${x}" cy="${Y(y + 5)}" r="72" fill="#5a6a9a" stroke="#c8c4d8" stroke-width="12"/>`; if (r === 1 && k === 3) s += `<g transform="rotate(${t * 220} ${x} ${Y(y + 5)})"><path d="M${x - 40},${Y(y)} q40,-40 80,0" stroke="#f6d49a" stroke-width="12" fill="none"/></g>`; }
  return s + floorA(1110, '#6a5a7e', C.sky0);
};
SETS.hostel = function (t) { // a hostel bunk room: metal bunk beds, backpacks, string lights, a round window
  let s = wallA('#3e2a50') + `<circle cx="540" cy="${Y(620)}" r="90" fill="${C.sky0}"/><circle cx="540" cy="${Y(620)}" r="90" fill="none" stroke="#8a6a9a" stroke-width="10"/>` + starsA(t, 6, 560, 680, 9);
  [130, 950].forEach(x => { s += `<rect x="${x - 120}" y="${Y(680)}" width="10" height="500" fill="#9a8aaa"/><rect x="${x + 110}" y="${Y(680)}" width="10" height="500" fill="#9a8aaa"/>`; [800, 1060].forEach(y => s += `<rect x="${x - 120}" y="${Y(y)}" width="240" height="30" fill="#c8b8d8"/><rect x="${x - 112}" y="${Y(y - 20)}" width="224" height="22" rx="10" fill="#e9a0b4"/>`); });
  s += `<path d="M880,${Y(1120)} q-20,-110 30,-130 q60,10 40,130Z" fill="#5a7a5a"/>`;
  return s + floorA(1180, '#5a3e5a', C.sky0);
};
SETS.karaoke = function (t) { // a tiny karaoke bar: spotlight cone, a mic stand, a screen with bouncing lyrics
  let s = wallA('#2e1640') + `<rect x="200" y="${Y(600)}" width="680" height="280" rx="14" fill="#1a0a2e" stroke="#e9786a" stroke-width="6"/>`;
  for (let k = 0; k < 4; k++) s += `<rect x="${260 + k * 150}" y="${Y(720 + Math.sin(t * 4 + k) * 20)}" width="110" height="16" rx="8" fill="${k < 2 ? C.gold : '#8a6a9a'}"/>`;
  s += `<path d="M540,${Y(380)} L380,${Y(1180)} L700,${Y(1180)}Z" fill="#ffe2a0" opacity=".16"/><ellipse cx="540" cy="${Y(1180)}" rx="180" ry="30" fill="#ffe2a0" opacity=".25"/>`;
  for (let k = 0; k < 10; k++) s += `<circle cx="${rnd(k + 40) * 1080}" cy="${Y(420 + rnd(k + 41) * 120)}" r="6" fill="${['#e9786a', '#f6d49a', '#a0d6ff'][k % 3]}" opacity="${.4 + .6 * Math.abs(Math.sin(t * 3 + k))}"/>`;
  return s + floorA(1180, '#4a2240', C.sky0);
};
SETS.kitchen = function (t) { // a night kitchen: one warm lamp, a stove with a big pot, steam, jars on a shelf
  let s = wallA('#4a2e3e') + `<rect x="-60" y="${Y(940)}" width="1200" height="240" fill="#6a3e4a"/><rect x="-60" y="${Y(930)}" width="1200" height="20" fill="#c89a7a"/>`;
  s += `<line x1="540" y1="${Y(300)}" x2="540" y2="${Y(470)}" stroke="${INK}" stroke-width="3"/><path d="M480,${Y(520)} L600,${Y(520)} L570,${Y(470)} L510,${Y(470)}Z" fill="#e9a04a"/>${glowA(540, 525, 12, '#ffd9a0', .9)}`;
  s += `<rect x="120" y="${Y(620)}" width="300" height="14" fill="#8a5a4a"/>${[0, 1, 2, 3].map(k => `<rect x="${140 + k * 70}" y="${Y(560)}" width="50" height="60" rx="8" fill="${['#e9a0b4', '#f6d49a', '#a0c8a0', '#c8a0ff'][k]}" opacity=".8"/>`).join('')}`;
  return s + floorA(1180, '#3a2030', C.sky0);
};
SETS.busstop = function (t) { // a lonely bus stop in the rain under one streetlight
  let s = starsA(t, 10, 0, 300, 4) + `<rect x="760" y="${Y(420)}" width="14" height="760" fill="#3a2a4a"/><path d="M767,${Y(420)} q60,0 80,40" stroke="#3a2a4a" stroke-width="12" fill="none"/>${glowA(850, 470, 16, '#ffe2a0', .9)}<path d="M850,${Y(480)} L700,${Y(1180)} L1000,${Y(1180)}Z" fill="#ffe2a0" opacity=".1"/>`;
  s += `<rect x="140" y="${Y(720)}" width="460" height="20" fill="#5a4a6a"/><rect x="150" y="${Y(740)}" width="14" height="440" fill="#5a4a6a"/><rect x="580" y="${Y(740)}" width="14" height="440" fill="#5a4a6a"/><rect x="170" y="${Y(760)}" width="400" height="300" fill="#a0c0e0" opacity=".18"/><rect x="200" y="${Y(1060)}" width="340" height="20" fill="#5a4a6a"/>`;
  for (let k = 0; k < 70; k++) { const x = rnd(k) * 1080, y = ((rnd(k + 9) * 1400 + t * 900) % 1200) + 100; s += `<line x1="${x}" y1="${Y(y)}" x2="${x - 6}" y2="${Y(y + 30)}" stroke="#cfe0ff" stroke-width="2" opacity=".35"/>`; }
  return s + floorA(1180, '#3a2e50', C.sky0);
};
SETS.camper = function (t) { // a campervan parked on a desert road, mesas, a huge starry sky
  let s = starsA(t, 90, 0, 900, 21) + `<path d="M-60,${Y(900)} L80,${Y(900)} L120,${Y(820)} L300,${Y(820)} L340,${Y(900)} L700,${Y(900)} L740,${Y(760)} L960,${Y(760)} L1000,${Y(900)} L1140,${Y(900)} L1140,${Y(1300)} L-60,${Y(1300)}Z" fill="#6a3a4a"/>`;
  s += floorA(940, '#a0604a', C.sky0) + `<path d="M440,${Y(1600)} L520,${Y(940)} L560,${Y(940)} L640,${Y(1600)}Z" fill="#3a2030"/>`;
  s += `<g transform="translate(700,${Y(960)})"><rect x="0" y="0" width="300" height="150" rx="30" fill="#e8d8c8"/><rect x="0" y="70" width="300" height="24" fill="#e9786a"/><rect x="30" y="20" width="90" height="46" rx="8" fill="#ffd9a0"/><circle cx="70" cy="150" r="30" fill="${INK}"/><circle cx="240" cy="150" r="30" fill="${INK}"/></g>`;
  return s;
};
SETS.radiohut = function (t) { // a hilltop radio hut at noon: a lattice mast, satellite dish, bright sky for once
  let s = `<rect x="-60" y="${Y(-200)}" width="1200" height="2400" fill="#8a6ab0"/>` + `<circle cx="860" cy="${Y(460)}" r="70" fill="#ffe2a0"/>` + `<path d="M-60,${Y(1000)} Q540,${Y(880)} 1140,${Y(1000)} L1140,${Y(1950)} L-60,${Y(1950)}Z" fill="#5a4a7e"/>`;
  s += `<path d="M300,${Y(1000)} L360,${Y(460)} L420,${Y(1000)}" stroke="#2e1a40" stroke-width="8" fill="none"/>${[0, 1, 2, 3, 4, 5].map(k => `<line x1="${306 + k * 9}" y1="${Y(950 - k * 90)}" x2="${414 - k * 9}" y2="${Y(900 - k * 90)}" stroke="#2e1a40" stroke-width="4"/>`).join('')}${glowA(360, 455, 8, '#e9786a', .6 + .4 * Math.sin(t * 5))}`;
  s += `<rect x="560" y="${Y(880)}" width="300" height="160" fill="#e8d8c8"/><path d="M540,${Y(880)} L710,${Y(800)} L880,${Y(880)}Z" fill="#6a3a4a"/><path d="M760,${Y(800)} q50,-60 100,0" fill="#c8c4d8" transform="rotate(-20 810 ${Y(790)})"/>`;
  return s;
};
SETS.stairwell = function (t) { // a dark spiral stairwell lit by a single candle on the landing
  let s = wallA('#24122e');
  for (let k = 0; k < 9; k++) { const y = 1150 - k * 80, x = 540 + Math.sin(k * .8) * 260; s += `<path d="M${x - 140},${Y(y)} L${x + 140},${Y(y)} L${x + 120},${Y(y + 26)} L${x - 120},${Y(y + 26)}Z" fill="#4a2e50" opacity="${.4 + k * .06}"/>`; }
  s += `<path d="M120,${Y(1180)} Q200,${Y(600)} 540,${Y(400)} Q880,${Y(600)} 960,${Y(1180)}" stroke="#6a4a6a" stroke-width="10" fill="none" opacity=".6"/>`;
  return s + floorA(1180, '#3a1e3e', C.sky0);
};
SETS.bakery = function (t) { // a bakery just before dawn: a stone oven glowing, loaves on racks
  let s = wallA('#5a3a3e') + `<path d="M620,${Y(1120)} L620,${Y(760)} Q790,${Y(560)} 960,${Y(760)} L960,${Y(1120)}Z" fill="#8a5a4a"/><path d="M700,${Y(1120)} L700,${Y(900)} Q790,${Y(800)} 880,${Y(900)} L880,${Y(1120)}Z" fill="#2a1010"/>${glowA(790, 1040, 40, '#f6a04a', .7 + .2 * Math.sin(t * 6))}`;
  for (let r = 0; r < 3; r++) { s += `<rect x="100" y="${Y(640 + r * 150)}" width="400" height="10" fill="#8a6a5a"/>`; for (let k = 0; k < 4; k++) s += `<ellipse cx="${150 + k * 100}" cy="${Y(620 + r * 150)}" rx="42" ry="22" fill="#d89a5a"/>`; }
  return s + floorA(1140, '#6a4a4a', C.sky0);
};
SETS.chatlist = function (t) { SETS.nighttrain(t); return wallA('#1a0a2e') + starsA(t, 50, 0, 1900, 33); };
SETS.hallway = function (t) { // a long apartment hallway at night: numbered doors, one buzzing ceiling light
  let s = wallA('#3e2a4a') + `<path d="M-60,${Y(-200)} L1140,${Y(-200)} L640,${Y(700)} L440,${Y(700)}Z" fill="#2e1a3a"/><path d="M-60,${Y(1900)} L1140,${Y(1900)} L640,${Y(980)} L440,${Y(980)}Z" fill="#5a3a50"/><rect x="440" y="${Y(700)}" width="200" height="280" fill="#1a0a2e"/>`;
  [[150, 1], [930, -1]].forEach(([x, d]) => { s += `<path d="M${x},${Y(560)} L${x + d * 140},${Y(660)} L${x + d * 140},${Y(1060)} L${x},${Y(1240)}Z" fill="#6a3e5a"/>`; });
  s += glowA(540, 560, 14, '#e8f0ff', .5 + .5 * (Math.sin(t * 17) > -.7 ? 1 : 0));
  return s;
};
SETS.doorway = function (t) { // your front door from inside: a little entry, coat hooks, a mat, light under the door
  let s = wallA('#4a2e4a') + `<rect x="330" y="${Y(560)}" width="420" height="640" fill="#7a4a3e"/><rect x="330" y="${Y(560)}" width="420" height="640" fill="none" stroke="#5a2e2a" stroke-width="16"/><circle cx="700" cy="${Y(900)}" r="14" fill="${C.gold}"/>`;
  s += `<rect x="330" y="${Y(1192)}" width="420" height="8" fill="#ffe2a0" opacity=".9" filter="url(#glow)"/><rect x="380" y="${Y(1200)}" width="320" height="30" rx="8" fill="#8a3a4a"/>`;
  s += `<rect x="100" y="${Y(620)}" width="160" height="12" fill="#8a5a4a"/><path d="M130,${Y(632)} q-20,140 20,200 h40 q30,-60 -20,-200Z" fill="#c8a07a"/>`;
  return s + floorA(1200, '#5a3a4a', C.sky0);
};
SETS.doorway2 = function (t) { // the door is open: the stairwell landing behind, cold blue night light
  let s = wallA('#4a2e4a') + `<rect x="330" y="${Y(560)}" width="420" height="640" fill="#3a3a6a"/>` + starsA(t, 10, 600, 900, 50) + `<path d="M330,${Y(560)} L250,${Y(520)} L250,${Y(1240)} L330,${Y(1200)}Z" fill="#7a4a3e"/><rect x="330" y="${Y(560)}" width="420" height="640" fill="none" stroke="#5a2e2a" stroke-width="16"/>`;
  return s + floorA(1200, '#5a3a4a', C.sky0);
};
// ---------- scenes ----------
var SCENES = {
  hook(u, D, t) { // on the night train you type under the blanket; your message flies out
    return woman(330, Y(990), .9, { la: 100, ra: 100, look: 2 }, t) + phoneA(440, 1120, 1.1) + bubble(1000, 1580, 'I need you.', 1, u / .6, 46);
  },
  ari(u, D, t) { // Aries is already running out of the laundromat, jacket half on
    return bubble(80, 470, 'Where are you? I\'m coming.', 0, u / .4) + man(lerp(400, 880, eio(u / D)), Y(880), .9, { la: 40 * Math.sin(u * 12), ra: -40 * Math.sin(u * 12), look: 6 }, t);
  },
  gem(u, D, t) { // on the top bunk, Gemini's messages stack up fast
    let s = man(540, Y(840), .85, { la: 110, ra: 110, look: 0 }, t) + phoneA(540, 960, .9);
    const M = ['omg', 'are you ok??', 'wait', '😭', 'calling', '▶ voice note 0:48'];
    for (let k = 0; k < 6; k++) s += bubble(k % 2 ? 300 : 80, 470 + k * 66, M[k], 0, (u - k * .32) / .3, 32);
    return s;
  },
  leo(u, D, t) { // on the karaoke stage Leo holds the phone like a mic
    const ring = Math.sin(u * 30) * 4;
    return `<g transform="translate(${ring},0)">${man(540, Y(890), .92, { la: 20, ra: 150, look: 0 }, t)}</g>` + bubble(80, 470, '📞 Leo is calling…', 0, u / .3, 40) + `<text x="740" y="${Y(990)}" font-family="Cinzel" font-weight="700" font-size="64" fill="${C.gold2}" opacity="${cl((u - 1.2) / .3)}" filter="url(#glow)">WHO?!</text>`;
  },
  can(u, D, t) { // in the night kitchen a pot simmers; the phone waits beside it
    let s = `<path d="M600,${Y(930)} L840,${Y(930)} L820,${Y(820)} L620,${Y(820)}Z" fill="#c8c4d8"/><rect x="600" y="${Y(812)}" width="240" height="14" rx="6" fill="#9a94b0"/>`;
    for (let k = 0; k < 3; k++) { const p = (u * .5 + k / 3) % 1; s += `<path d="M${660 + k * 60},${Y(800 - p * 200)} q20,-30 0,-60 q-20,-30 0,-60" stroke="#fff" stroke-width="6" fill="none" opacity="${.5 * (1 - p)}"/>`; }
    return s + man(380, Y(690), .95, { la: 20, ra: 90, look: 6 }, t) + bubble(80, 470, 'making soup. just in case 🍲', 0, u / .4, 38);
  },
  lib(u, D, t) { // at the rainy bus stop Libra keeps typing and deleting
    const ph = Math.floor(u / .9) % 3;
    return man(380, Y(810), .9, { la: 100, ra: 100, look: 0 }, t) + phoneA(380, 920, .9) + (ph === 2 ? bubble(80, 470, 'are you okay, really?', 0, (u % .9) / .3, 40) : dots(80, 470, t));
  },
  sag(u, D, t) { // by the campervan a paper plane ticket flies up into the stars
    const f = eo(u / D);
    return man(560, Y(880), .85, { la: 30, ra: 150, look: 4 }, t) + `<g transform="translate(${lerp(620, 900, f)},${Y(lerp(860, 560, f))}) rotate(-20)"><path d="M0,0 L80,20 L0,40 L14,20Z" fill="${C.cream}"/></g>` + bubble(80, 470, '✈ ticket sent · wrong city 😅', 0, u / .4, 38);
  },
  aqu(u, D, t) { // noon at the radio hut: Aquarius finally answers, with a diagram
    return man(480, Y(820), .85, { la: 20, ra: 80, look: 4 }, t) + bubble(80, 470, 'step 1 · step 2 · step 3 ✔', 0, (u - .4) / .4, 38) + `<text x="860" y="${Y(590)}" text-anchor="middle" font-family="Jost" font-weight="700" font-size="44" fill="${INK}">12:04</text>`;
  },
  sco(u, D, t) { // on the dark stairs, a candle; one word
    return glowA(540, 1000, 10, '#ffd28a', .9) + man(380, Y(860), .85, { la: 10, ra: 90, look: 4 }, t) + bubble(440, 640, 'Who?', 0, (u - .5) / .3, 70);
  },
  tau(u, D, t) { // the bakery at dawn: Taurus asleep on flour sacks, phone face down
    let s = `<rect x="150" y="${Y(1080)}" width="360" height="100" rx="40" fill="#e8d8c8"/>`;
    s += `<g transform="rotate(-80 330 ${Y(1060)})">${man(330, Y(940), .8, { la: 0, ra: 0, look: 0 }, t)}</g>`;
    for (let k = 0; k < 3; k++) { const p = (u * .6 + k / 3) % 1; s += `<text x="${330 + p * 120}" y="${Y(900 - p * 160)}" font-family="Cinzel" font-size="${30 + p * 20}" fill="${C.gold2}" opacity="${1 - p}">z</text>`; }
    return s + bubble(80, 470, 'sorry!! breakfast on me 🥐', 0, (u - 1.4) / .4, 38);
  },
  twist(u, D, t) { // the chat list: eleven names lit, one name still grey
    const N = ['Aries', 'Gemini', 'Leo', 'Cancer', 'Libra', 'Sagittarius', 'Virgo', 'Pisces', 'Aquarius', 'Scorpio', 'Taurus', 'Capricorn'];
    let s = `<rect x="160" y="${Y(420)}" width="760" height="${12 * 76 + 40}" rx="40" fill="#2a1240" stroke="${C.gold}" stroke-width="3"/>`;
    N.forEach((n, k) => { const last = k === 11, y = 450 + k * 76; s += `<circle cx="230" cy="${Y(y + 30)}" r="22" fill="${last ? '#5a4a6a' : C.gold}" opacity="${last ? 1 : .85}"/><text x="280" y="${Y(y + 42)}" font-family="Jost" font-weight="600" font-size="34" fill="${last ? '#8a7a9a' : C.cream}">${n}</text><text x="880" y="${Y(y + 42)}" text-anchor="end" font-family="Jost" font-size="26" fill="${last ? '#e9786a' : C.gold}" opacity="${last ? .5 + .5 * Math.sin(t * 4) : .7}">${last ? '—' : 'replied'}</text>`; });
    return s;
  },
  silence(u, D, t) { // you in the hallway light, phone screen still, no dots
    return woman(540, Y(780), .9, { la: 100, ra: 100, look: 0 }, t) + phoneA(540, 890, .9, .6) + `<text x="540" y="${Y(470)}" text-anchor="middle" font-family="Jost" font-size="34" letter-spacing="8" fill="#8a7a9a">CAPRICORN · LAST SEEN —</text>`;
  },
  knock(u, D, t) { // three knocks ripple through the door
    let s = woman(160, Y(880), .82, { la: 10, ra: 20, look: 6 }, t);
    for (let k = 0; k < 3; k++) { const p = cl((u - .9 - k * .35) / .6); if (p > 0 && p < 1) s += `<circle cx="540" cy="${Y(820)}" r="${40 + p * 200}" fill="none" stroke="${C.gold}" stroke-width="5" opacity="${1 - p}"/>`; }
    return s + `<text x="540" y="${Y(520)}" text-anchor="middle" font-family="Cinzel" font-weight="700" font-size="58" fill="${C.gold2}" opacity="${cl((u - 1) / .3)}" filter="url(#glow)">knock · knock</text>`;
  },
  cap(u, D, t) { // the door is open: Capricorn in a long coat, car keys in hand, two cups; you step in for the hug
    const h = eo((u - 1.2) / 1.2);
    let s = `<path d="M${470},${Y(1010)} l-30,190 h60Z" fill="#3a2a3a" opacity="0"/>` + man(560, Y(880), .9, { la: 20, ra: 60 + 50 * h, look: -6 }, t, { flip: true });
    s += `<path d="M506,${Y(930)} L614,${Y(930)} L630,${Y(1120)} L490,${Y(1120)}Z" fill="#3a2e44" opacity=".85"/>` + `<g transform="translate(470,${Y(990)})"><rect x="-12" y="0" width="24" height="10" rx="3" fill="${C.gold}"/><circle cx="0" cy="-8" r="10" fill="none" stroke="${C.gold}" stroke-width="4"/></g>`;
    return s + woman(lerp(200, 400, h), Y(900), .82, { la: 20 + 100 * h, ra: 20 + 100 * h, look: 6 }, t);
  },
  cta(u, D, t) { // back on the night train: your phone lights up with one reply… a knock symbol
    return woman(330, Y(990), .9, { la: 100, ra: 100, look: 2 }, t) + phoneA(440, 1120, 1.1) + bubble(1000, 1580, 'I need you.', 1, 1, 46);
  },
};
