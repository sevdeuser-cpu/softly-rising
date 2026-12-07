// Scenes for 047 "The Cold Moon Changes These 3 Signs" (2026-12-07). §4d: new places only (station platform, moon vault, night office,
// lift, castle stairs, long table, snowy garden gate, tide pool, bus stop, fountain square, window sill). Y(v) = screen y -> drawing y.
var Y = v => v - LIFT;
var INK = '#24103a';
function wallC(c) { return `<rect x="-60" y="${Y(-200)}" width="1200" height="2600" fill="${c}"/>`; }
function floorC(y, c1, c2) { const id = 'cf' + Math.round(y); return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs><rect x="-60" y="${Y(y)}" width="1200" height="1400" fill="url(#${id})"/>`; }
function bigMoon(x, y, r, a = 1, t = 0) { // screen coords
  return `<circle cx="${x}" cy="${Y(y)}" r="${r * 2.6}" fill="#e8e0ff" opacity="${.13 * a}" filter="url(#blur20)"/><circle cx="${x}" cy="${Y(y)}" r="${r * 1.5}" fill="#e8e0ff" opacity="${.12 * a}" filter="url(#blur8)"/>` + planet('moon', x, y, r, a, t);
}
function lamp(x, y, a = 1) { return `<circle cx="${x}" cy="${Y(y)}" r="40" fill="#ffe2b0" opacity="${.2 * a}" filter="url(#blur20)"/><circle cx="${x}" cy="${Y(y)}" r="8" fill="#fff1d6" opacity="${a}"/>`; }
function snowFall(t, n = 40, op = .7) { let s = ''; for (let k = 0; k < n; k++) { const x = (rnd(k) * 1140 + Math.sin(t * .8 + k) * 30) % 1140 - 30, y = (rnd(k + 70) * 1900 + t * (40 + rnd(k + 9) * 40)) % 1900; s += `<circle cx="${x}" cy="${Y(y)}" r="${2 + rnd(k + 3) * 3}" fill="#fff" opacity="${op * (.4 + rnd(k + 5) * .6)}"/>`; } return s; }
var CRAB = [[-60, 20], [-20, -10], [0, 30], [30, -20], [70, 10], [10, 70]];
function crabLines(x, y, sc, a) { const P = CRAB.map(([px, py]) => [x + px * sc, Y(y) + py * sc]); let s = `<path d="M${P[0]} L${P[1]} L${P[3]} L${P[4]} M${P[1]} L${P[2]} L${P[5]}" stroke="#e8e0ff" stroke-width="2" fill="none" opacity="${.7 * a}"/>`; P.forEach(p => s += `<circle cx="${p[0]}" cy="${p[1]}" r="5" fill="#fff" opacity="${a}"/>`); return s; }
// ---------- places ----------
SETS.platform = function (t) { // a small country station at night: canopy, lamp posts, rails running to the horizon
  let s = `<path d="M-60,${Y(1010)} Q300,${Y(960)} 600,${Y(1000)} T1140,${Y(985)} L1140,${Y(1040)} L-60,${Y(1040)}Z" fill="${C.m2}"/>`;
  s += floorC(1040, C.m3, C.sky0);
  [[520, 2], [560, 2]].forEach(([x]) => s += `<line x1="${x}" y1="${Y(1040)}" x2="${x === 520 ? 120 : 960}" y2="${Y(1920)}" stroke="#a090c0" stroke-width="5"/>`);
  for (let k = 0; k < 10; k++) { const q = k / 9, y = 1050 + q * q * 860, w = 50 + q * 860; s += `<rect x="${540 - w / 2}" y="${Y(y)}" width="${w}" height="${4 + q * 16}" fill="#3a2440"/>`; }
  s += `<rect x="-60" y="${Y(1130)}" width="420" height="800" fill="#4a3060"/><rect x="-60" y="${Y(1130)}" width="420" height="12" fill="${C.gold}" opacity=".5"/>`;
  s += `<rect x="-60" y="${Y(700)}" width="430" height="30" fill="${INK}"/><rect x="40" y="${Y(730)}" width="14" height="400" fill="${INK}"/><rect x="290" y="${Y(730)}" width="14" height="400" fill="${INK}"/>${lamp(170, 752)}`;
  s += `<rect x="80" y="${Y(770)}" width="180" height="50" rx="6" fill="${INK}"/><text x="170" y="${Y(805)}" text-anchor="middle" font-family="Cinzel" font-weight="600" font-size="24" fill="${C.gold}" letter-spacing="3">MOONSIDE</text>`;
  return s;
};
SETS.platform2 = SETS.platform;
SETS.moonvault = function (t) { // the night sky itself, very close: the moon with the Crab drawn in its halo
  let s = `<rect x="-60" y="${Y(-200)}" width="1200" height="2600" fill="${C.sky0}"/>`;
  for (let k = 0; k < 90; k++) s += `<circle cx="${rnd(k + 300) * 1080}" cy="${Y(rnd(k + 400) * 1900)}" r="${1 + rnd(k + 2) * 2}" fill="#fff" opacity="${.3 + .6 * Math.abs(Math.sin(t + k))}"/>`;
  return s;
};
SETS.moonvault2 = SETS.moonvault;
SETS.office = function (t) { // a high office at night: glass wall onto a sleeping city, rows of desks
  let s = wallC('#2a1846') + `<rect x="60" y="${Y(380)}" width="960" height="680" fill="${C.sky1}"/>`;
  for (let k = 0; k < 9; k++) { const x = 70 + k * 110, h = 160 + rnd(k + 20) * 260; s += `<rect x="${x}" y="${Y(1060 - h)}" width="96" height="${h}" fill="${C.m3}"/>`; for (let r = 0; r < 6; r++) if (rnd(k * 7 + r) > .55) s += `<rect x="${x + 14 + (r % 2) * 40}" y="${Y(1060 - h + 20 + Math.floor(r / 2) * 44)}" width="22" height="24" fill="#ffd9a0" opacity=".55"/>`; }
  for (let k = 0; k <= 4; k++) s += `<rect x="${54 + k * 240}" y="${Y(380)}" width="12" height="680" fill="${INK}"/>`;
  s += `<rect x="60" y="${Y(374)}" width="960" height="12" fill="${INK}"/>`;
  return s + floorC(1060, '#3a2656', C.sky0);
};
SETS.office2 = SETS.office;
SETS.lift = function (t) { // a lift lobby: brass doors sliding open onto a moonlit roof garden
  let s = wallC('#3a2250') + `<rect x="300" y="${Y(470)}" width="480" height="680" fill="${C.sky1}"/>`;
  s += `<rect x="290" y="${Y(460)}" width="500" height="20" fill="${C.gold}" opacity=".7"/><rect x="290" y="${Y(460)}" width="20" height="690" fill="${C.gold}" opacity=".7"/><rect x="770" y="${Y(460)}" width="20" height="690" fill="${C.gold}" opacity=".7"/>`;
  s += `<path d="M540,${Y(400)} m-40,0 a40,26 0 1,0 80,0 a40,26 0 1,0 -80,0" fill="${INK}"/><text x="540" y="${Y(410)}" text-anchor="middle" font-family="Cinzel" font-size="22" fill="${C.gold}">R</text>`;
  return s + floorC(1150, '#4a2e62', C.sky0);
};
SETS.stairs = function (t) { // an old stone stairway winding up a tower, an arrow-slit window with the moon
  let s = wallC('#2e1a44');
  for (let r = 0; r < 14; r++) for (let k = 0; k < 6; k++) s += `<rect x="${-60 + k * 200 + (r % 2) * 100}" y="${Y(r * 90 - 100)}" width="196" height="86" fill="#3a2452" opacity=".8"/>`;
  s += `<rect x="760" y="${Y(420)}" width="70" height="260" rx="35" fill="${C.sky0}"/>${bigMoon(795, 500, 22, 1, t)}`;
  for (let k = 0; k < 9; k++) { const x = -60 + k * 140, y = 1250 - k * 70; s += `<path d="M${x},${Y(y)} h150 v${30}h-150Z" fill="#6a5280"/><rect x="${x}" y="${Y(y + 30)}" width="150" height="${1000}" fill="#4a3462"/>`; }
  return s;
};
SETS.table = function (t) { // a long dining hall: one chair at the end of a very long table, a single candle
  let s = wallC('#2c1640');
  for (let k = 0; k < 3; k++) s += `<rect x="${150 + k * 320}" y="${Y(420)}" width="140" height="380" rx="70" fill="${C.sky0}"/>`;
  s += floorC(1150, '#3e2450', C.sky0);
  s += `<path d="M60,${Y(1180)} L1020,${Y(1180)} L760,${Y(1010)} L320,${Y(1010)}Z" fill="#6a3f4a" filter="url(#ppr)"/><path d="M60,${Y(1180)} L1020,${Y(1180)} L1020,${Y(1200)} L60,${Y(1200)}Z" fill="#4a2a36"/>`;
  for (let k = 0; k < 4; k++) { const q = k / 3, y = lerp(1015, 1150, q), w = lerp(220, 480, q); s += `<path d="M${540 - w},${Y(y)} q-16,-50 0,-90 M${540 + w},${Y(y)} q16,-50 0,-90" stroke="#4a2a36" stroke-width="${6 + 6 * q}" fill="none" opacity=".8"/>`; }
  return s;
};
SETS.gate = function (t) { // a snowy garden: tall hedges, a wooden gate, lanterns coming up the path
  let s = `<path d="M-60,${Y(980)} Q540,${Y(940)} 1140,${Y(980)} L1140,${Y(1000)} L-60,${Y(1000)}Z" fill="${C.m2}"/>`;
  s += floorC(1000, '#d8d0ee', '#8a80b0');
  s += `<path d="M440,${Y(1000)} L640,${Y(1000)} L860,${Y(1920)} L220,${Y(1920)}Z" fill="#b8aed8" opacity=".7"/>`;
  [[-60, 400], [680, 1140]].forEach(([a, b]) => { s += `<rect x="${a}" y="${Y(700)}" width="${b - a}" height="420" rx="40" fill="#3e5a4a"/><path d="M${a},${Y(720)} q${(b - a) / 4},-40 ${(b - a) / 2},0 t${(b - a) / 2},0 v20 h-${b - a}Z" fill="#fff" opacity=".85"/>`; });
  return s;
};
SETS.tidepool = function (t) { // a winter shore at night: dark rocks, a still pool that holds the moon
  let s = `<rect x="-60" y="${Y(900)}" width="1200" height="300" fill="${C.sky2}" opacity=".5"/>`;
  for (let k = 0; k < 12; k++) s += `<path d="M${(k * 113 + t * 20) % 1200 - 60},${Y(930 + k * 18)} q30,-6 60,0" stroke="#e8e0ff" stroke-width="2" fill="none" opacity=".35"/>`;
  s += floorC(1100, '#2a1a3e', C.sky0);
  [[80, 1080, 220, 90], [930, 1060, 260, 120], [200, 1260, 300, 110], [880, 1300, 320, 130]].forEach(([x, y, w, h]) => s += `<path d="M${x - w / 2},${Y(y + h / 3)} Q${x - w / 2.4},${Y(y - h)} ${x},${Y(y - h)} Q${x + w / 2.2},${Y(y - h * .9)} ${x + w / 2},${Y(y + h / 3)}Z" fill="#3a2a4a" filter="url(#ppr)"/>`);
  s += `<ellipse cx="560" cy="${Y(1220)}" rx="250" ry="60" fill="${C.sky1}"/><ellipse cx="560" cy="${Y(1220)}" rx="250" ry="60" fill="none" stroke="#5a4a6a" stroke-width="10"/>`;
  return s;
};
SETS.busstop = function (t) { // a late bus stop in the rain-snow: glass shelter, a timetable glowing, wet street
  let s = `<rect x="-60" y="${Y(500)}" width="1200" height="560" fill="${C.sky1}" opacity=".6"/>`;
  for (let k = 0; k < 6; k++) { const x = -40 + k * 200, h = 260 + rnd(k + 40) * 200; s += `<rect x="${x}" y="${Y(1060 - h)}" width="180" height="${h}" fill="${C.m3}"/>`; }
  s += floorC(1060, '#3a2a50', C.sky0);
  for (let k = 0; k < 8; k++) s += `<rect x="${k * 140 + 20}" y="${Y(1200 + (k % 3) * 60)}" width="${60}" height="4" fill="#ffd9a0" opacity=".25"/>`;
  s += `<rect x="220" y="${Y(700)}" width="560" height="20" fill="${INK}"/><rect x="230" y="${Y(720)}" width="540" height="420" fill="#c8c0f0" opacity=".12"/><rect x="230" y="${Y(720)}" width="10" height="430" fill="${INK}"/><rect x="760" y="${Y(720)}" width="10" height="430" fill="${INK}"/>`;
  s += `<rect x="640" y="${Y(780)}" width="100" height="150" fill="#ffe9c0" opacity=".8"/>${[0, 1, 2, 3, 4].map(k => `<rect x="652" y="${Y(800 + k * 24)}" width="${50 + (k % 2) * 26}" height="6" fill="${INK}" opacity=".5"/>`).join('')}`;
  s += `<rect x="280" y="${Y(1010)}" width="300" height="14" fill="#6a4a5a"/><rect x="300" y="${Y(1024)}" width="8" height="120" fill="${INK}"/><rect x="552" y="${Y(1024)}" width="8" height="120" fill="${INK}"/>`;
  return s;
};
SETS.fountain = function (t) { // a small town square with an old fountain under the moon, shuttered houses all round
  let s = '';
  for (let k = 0; k < 6; k++) { const x = -60 + k * 210, h = 300 + rnd(k + 60) * 160, b = 1000; s += `<rect x="${x}" y="${Y(b - h)}" width="200" height="${h}" fill="${['#4a2e62', '#3e2856', '#52346a'][k % 3]}"/><path d="M${x - 10},${Y(b - h)} L${x + 100},${Y(b - h - 70)} L${x + 210},${Y(b - h)}Z" fill="${INK}"/>`;
    for (let r = 0; r < 4; r++) s += `<rect x="${x + 30 + (r % 2) * 90}" y="${Y(b - h + 50 + Math.floor(r / 2) * 110)}" width="50" height="70" fill="${rnd(k * 4 + r) > .6 ? '#ffd9a0' : '#2a1840'}" opacity=".75"/>`; }
  s += floorC(1000, '#5a4a72', C.sky0);
  for (let k = 0; k < 8; k++) s += `<ellipse cx="540" cy="${Y(1180)}" rx="${180 + k * 90}" ry="${40 + k * 22}" fill="none" stroke="#3a2a50" stroke-width="3" opacity=".5"/>`;
  return s;
};
SETS.sill = function (t) { // close-up: a wide window sill, frost on the glass, the full moon outside, a sheet of paper
  let s = `<rect x="-60" y="${Y(-200)}" width="1200" height="2600" fill="#2a1840"/><rect x="100" y="${Y(380)}" width="880" height="640" fill="${C.sky0}"/>`;
  for (let k = 0; k < 50; k++) s += `<circle cx="${110 + rnd(k + 500) * 860}" cy="${Y(390 + rnd(k + 600) * 620)}" r="${1 + rnd(k) * 1.6}" fill="#fff" opacity=".7"/>`;
  s += bigMoon(700, 600, 90, 1, t);
  [[100, 380], [980, 380]].forEach(([x]) => s += `<path d="M${x},${Y(380)} q${x < 500 ? 90 : -90},60 0,180 q${x < 500 ? 60 : -60},50 0,140" stroke="#fff" stroke-width="3" fill="none" opacity=".35"/>`);
  s += `<rect x="90" y="${Y(370)}" width="900" height="660" fill="none" stroke="#6a4a5a" stroke-width="22"/><line x1="540" y1="${Y(380)}" x2="540" y2="${Y(1020)}" stroke="#6a4a5a" stroke-width="12"/>`;
  s += `<path d="M-60,${Y(1030)} L1140,${Y(1030)} L1140,${Y(1300)} L-60,${Y(1300)}Z" fill="#7a5a6a" filter="url(#ppr)"/><rect x="-60" y="${Y(1030)}" width="1200" height="14" fill="#9a7a84"/>`;
  return s;
};
// ---------- scenes ----------
var SCENES = {
  hook(u, D, t) { // the couple waits on the platform while a huge full moon rises behind the rails, a "?" of stars over it
    const r = eo(u / (D * .8));
    let s = bigMoon(540, 990 - 230 * r, 120, 1, t);
    s += `<path d="M540,${Y(1010)} L540,${Y(1040)}" stroke="none"/>` + SETS.platform(t);  // redraw the land over the moon's lower edge
    return s + man(150, Y(870), .85, { la: 10, ra: 15, look: 8 }, t) + woman(250, Y(872), .85, { la: 15, ra: 10, look: 8 }, t) + snowFall(t, 24, .5);
  },
  sky(u, D, t) { // close: the moon grows nearer (supermoon), the Crab's stars draw themselves in its halo
    const g = eio(u / (D * .7)), a = cl((u - 2) / 3);
    let s = bigMoon(540, 820, 170 + 70 * g, 1, t) + crabLines(540, 820, 3.2 + .6 * g, a);
    s += `<text x="540" y="${Y(1240)}" text-anchor="middle" font-family="Cinzel" font-weight="600" font-size="34" letter-spacing="6" fill="${C.gold}" opacity="${cl((u - 3.5) / 1)}">♋&#xFE0E;  DEC 24  ·  356,738 KM</text>`;
    return s;
  },
  sky2(u, D, t) { // from the moon, a ray falls on a small figure carrying a heavy bundle on her back
    let s = bigMoon(800, 450, 120, 1, t) + `<path d="M760,${Y(520)} L840,${Y(520)} L620,${Y(1170)} L380,${Y(1170)}Z" fill="#e8e0ff" opacity=".12" filter="url(#blur20)"/>`;
    s += `<rect x="-60" y="${Y(1170)}" width="1200" height="800" fill="${C.m3}"/><ellipse cx="500" cy="${Y(1172)}" rx="140" ry="18" fill="#e8e0ff" opacity=".25"/>`;
    const b = 1 + .04 * Math.sin(u * 3);
    s += woman(480, Y(915), .9, { la: 30, ra: 30, look: 6, lean: 8 }, t);
    s += `<g transform="translate(560,${Y(960)}) scale(${b})" filter="url(#ppr)"><ellipse rx="70" ry="80" fill="#8a6a8a"/><path d="M-40,-60 Q0,-90 40,-60" stroke="${INK}" stroke-width="5" fill="none"/></g>`;
    return s;
  },
  l1(u, D, t) { // empty night office, one desk lamp; the moonlight crosses the floor and stops at her desk
    const m = eio(u / (D * .8));
    let s = bigMoon(860, 520, 60, 1, t) + `<path d="M820,${Y(560)} L900,${Y(560)} L${700 - 200 * m},${Y(1250)} L${460 - 200 * m},${Y(1250)}Z" fill="#e8e0ff" opacity=".12" filter="url(#blur20)"/>`;
    s += `<g filter="url(#ppr)"><rect x="300" y="${Y(1050)}" width="420" height="20" fill="#6a4a5a"/><rect x="320" y="${Y(1070)}" width="12" height="90" fill="${INK}"/><rect x="690" y="${Y(1070)}" width="12" height="90" fill="${INK}"/><rect x="520" y="${Y(960)}" width="150" height="90" rx="6" fill="${INK}"/><rect x="530" y="${Y(970)}" width="130" height="70" fill="#8a80c0" opacity=".6"/></g>`;
    s += `<text x="540" y="${Y(820)}" text-anchor="middle" font-family="DejaVu Sans" font-size="110" fill="${C.gold}" opacity="${cl(u / .6) * .8}" filter="url(#glow)">♎&#xFE0E;</text>`;
    return s + woman(420, Y(900), .9, { la: 15, ra: 40, look: 4 }, t);
  },
  l2(u, D, t) { // files and boxes keep landing in her arms, the stack gets taller, others walk away
    const n = Math.min(6, Math.floor(u / (D / 6.5)) + 1);
    let s = '';
    for (let k = 0; k < n; k++) { const drop = k === n - 1 ? eo((u % (D / 6.5)) / (D / 13)) : 1; s += `<rect x="${470 + (k % 2) * 10 - 6 * k}" y="${Y(1000 - k * 46 - (1 - drop) * 140)}" width="${110 + (k % 3) * 8}" height="42" rx="4" fill="${['#c9a08a', '#a89ac8', '#e6c9a0'][k % 3]}" stroke="${INK}" stroke-width="2" filter="url(#ppr)"/>`; }
    s += man(820 + 60 * eo(u / D), Y(905), .85, { la: 10, ra: 10, look: -3 }, t) ;
    return s + woman(520, Y(905), .9, { la: 120, ra: 120, look: 2, lean: 4 }, t);
  },
  l3(u, D, t) { // the lift opens onto the roof; she sets the boxes down on the threshold and steps into the moonlight
    const o = eio(u / (D * .45)), go = eo((u - D * .5) / (D * .45));
    let s = bigMoon(540, 640, 80, 1, t) + `<rect x="300" y="${Y(1090)}" width="480" height="60" fill="#5a7a6a" opacity=".6"/>`;
    s += `<rect x="${300 - 240 * o}" y="${Y(470)}" width="240" height="680" fill="#b89a6a"/><rect x="${540 + 240 * o}" y="${Y(470)}" width="240" height="680" fill="#b89a6a"/>`;
    s += `<rect x="300" y="${Y(470)}" width="${-0}" height="0"/>`;
    for (let k = 0; k < 4; k++) s += `<rect x="${250 - k * 4}" y="${Y(1150 - (k + 1) * 40)}" width="100" height="38" rx="4" fill="${['#c9a08a', '#a89ac8', '#e6c9a0'][k % 3]}" stroke="${INK}" stroke-width="2"/>`;
    return s + woman(lerp(420, 560, go), Y(lerp(900, 880, go)), lerp(.9, .8, go), { la: 20 + 40 * go, ra: 20 + 40 * go, look: -2 }, t);
  },
  c1(u, D, t) { // she climbs the stone stairs alone, step by step, the glyph glows in the slit window
    const p = u / D;
    const x = lerp(150, 700, p), y = lerp(1250, 1250 - 70 * (700 - 150) / 140, p);
    return `<text x="795" y="${Y(620)}" text-anchor="middle" font-family="DejaVu Sans" font-size="60" fill="${C.gold}" opacity="${cl(u / .6)}" filter="url(#glow)">♑&#xFE0E;</text>` + woman(x, Y(y - 254 * .85), .85, { la: 20 * Math.sin(u * 5), ra: -20 * Math.sin(u * 5), look: 6 }, t);
  },
  c2(u, D, t) { // at the end of the long table she sits alone with one candle; empty places all along
    let s = '';
    for (let k = 0; k < 4; k++) { const q = k / 3, y = lerp(1015, 1150, q), w = lerp(220, 480, q); s += `<ellipse cx="${540 - w + 60}" cy="${Y(y - 4)}" rx="${20 + 14 * q}" ry="${6 + 4 * q}" fill="#e8e0ff" opacity=".5"/><ellipse cx="${540 + w - 60}" cy="${Y(y - 4)}" rx="${20 + 14 * q}" ry="${6 + 4 * q}" fill="#e8e0ff" opacity=".5"/>`; }
    s += woman(540, Y(1010 - 254 * .55), .55, { la: 30, ra: 30, look: 2 }, t);
    s += `<rect x="534" y="${Y(1040)}" width="12" height="40" fill="${C.cream}"/><path d="M540,${Y(1040)} q-7,-14 0,-26 q7,12 0,26" fill="#ffd28a"/>${lamp(540, 1030, .9 + .1 * Math.sin(t * 9))}`;
    return s;
  },
  c3(u, D, t) { // the gate opens: up the snowy path come the ones who stayed, lanterns in hand
    const o = eio(u / (D * .4)), w = eo((u - D * .3) / (D * .6));
    let s = `<g filter="url(#ppr)"><rect x="400" y="${Y(820)}" width="16" height="300" fill="#6a4a3a"/><rect x="664" y="${Y(820)}" width="16" height="300" fill="#6a4a3a"/>`;
    s += `<g transform="translate(416,${Y(1000)}) scale(${1 - .85 * o},1)"><rect x="0" y="-150" width="124" height="230" fill="#8a5a4a"/>${[0, 1, 2].map(k => `<rect x="${10 + k * 40}" y="-140" width="24" height="210" fill="#9a6a52"/>`).join('')}</g>`;
    s += `<g transform="translate(664,${Y(1000)}) scale(${-(1 - .85 * o)},1)"><rect x="0" y="-150" width="124" height="230" fill="#8a5a4a"/>${[0, 1, 2].map(k => `<rect x="${10 + k * 40}" y="-140" width="24" height="210" fill="#9a6a52"/>`).join('')}</g></g>`;
    const my = lerp(760, 880, w);
    s += man(500, Y(my), lerp(.55, .8, w), { la: 10, ra: 70, look: 2 }, t, { op: cl(w * 3) }) + lamp(500 + 60 * lerp(.55, .8, w), my + 120 * lerp(.55, .8, w), cl(w * 3));
    s += person(600, Y(my + 50), lerp(.4, .6, w), { la: 70, ra: 10, look: 2 }, t, { who: 'kid', op: cl(w * 3) }) + lamp(580, my + 150, cl(w * 3));
    return s + woman(280, Y(950), .9, { la: 20, ra: 40 + 40 * w, look: -2 }, t, { flip: true }) + snowFall(t, 30, .6);
  },
  k1(u, D, t) { // the full moon rests in the tide pool; a little crab climbs a rock beside her
    let s = bigMoon(820, 560, 90, 1, t) + `<ellipse cx="560" cy="${Y(1220)}" rx="${70}" ry="18" fill="#f4f0fc" opacity=".85"/><ellipse cx="560" cy="${Y(1220)}" rx="${140}" ry="34" fill="#f4f0fc" opacity=".15" filter="url(#blur8)"/>`;
    const cx = lerp(980, 900, eo(u / D)), cy = 960;
    s += `<g transform="translate(${cx},${Y(cy)})"><ellipse rx="34" ry="22" fill="${C.rose}"/><path d="M-30,-10 q-30,-30 -10,-40 M30,-10 q30,-30 10,-40" stroke="${C.rose}" stroke-width="8" fill="none"/>${[-1, 1].map(d => [0, 1, 2].map(k => `<line x1="${d * 20}" y1="${k * 8}" x2="${d * 46}" y2="${10 + k * 10}" stroke="${C.rose}" stroke-width="4"/>`).join('')).join('')}<circle cx="-8" cy="-16" r="4" fill="${INK}"/><circle cx="8" cy="-16" r="4" fill="${INK}"/></g>`;
    s += `<text x="300" y="${Y(700)}" text-anchor="middle" font-family="DejaVu Sans" font-size="90" fill="${C.gold}" opacity="${cl(u / .6) * .85}" filter="url(#glow)">♋&#xFE0E;</text>`;
    return s + woman(340, Y(1000), .85, { la: 15, ra: 40, look: 8 }, t);
  },
  k2(u, D, t) { // at the bus stop, each passing bus window shows a memory; she watches them go by
    const bx = 1300 - ((u * 420) % 2200);
    let s = `<g transform="translate(${bx},0)"><rect x="0" y="${Y(820)}" width="900" height="260" rx="30" fill="#7a5a9a"/>`;
    for (let k = 0; k < 5; k++) s += `<rect x="${40 + k * 170}" y="${Y(850)}" width="140" height="100" rx="10" fill="#ffe9c0" opacity=".85"/><circle cx="${110 + k * 170}" cy="${Y(895)}" r="${18}" fill="${['#c98a95', '#8a80c0', '#e6b8a0', '#a0c0a0', '#e9786a'][k]}"/>`;
    s += `<circle cx="160" cy="${Y(1085)}" r="40" fill="${INK}"/><circle cx="740" cy="${Y(1085)}" r="40" fill="${INK}"/></g>`;
    for (let k = 0; k < 40; k++) { const x = (rnd(k) * 1100 + t * 30) % 1100, y = (rnd(k + 9) * 1500 + t * 600) % 1500 + 300; s += `<line x1="${x}" y1="${Y(y)}" x2="${x - 6}" y2="${Y(y + 30)}" stroke="#d8d0ff" stroke-width="2" opacity=".35"/>`; }
    return woman(420, Y(890), .9, { la: 15, ra: 15, look: 8 }, t) + s;
  },
  k3(u, D, t) { // by the fountain her tears fall like light into the water, and the square slowly brightens
    const q = eio(u / (D * .9));
    let s = bigMoon(880, 470, 60, 1, t) + `<rect x="-60" y="${Y(-200)}" width="1200" height="1300" fill="#ffd9a0" opacity="${.08 * q}"/>`;
    s += `<g filter="url(#ppr)"><ellipse cx="540" cy="${Y(1130)}" rx="240" ry="50" fill="#7a6a90"/><ellipse cx="540" cy="${Y(1120)}" rx="210" ry="38" fill="${C.sky1}"/><rect x="525" y="${Y(980)}" width="30" height="140" fill="#7a6a90"/><ellipse cx="540" cy="${Y(980)}" rx="80" ry="18" fill="#7a6a90"/></g>`;
    for (let k = 0; k < 6; k++) { const ph = (u * .9 + k / 6) % 1; s += `<circle cx="${540 + Math.cos(k) * 60 * ph}" cy="${Y(980 + ph * 140)}" r="4" fill="#e8e0ff" opacity="${1 - ph}"/>`; }
    for (let k = 0; k < 7; k++) { const ph = cl((u - .5 - k * .5) / 1.4); if (ph > 0 && ph < 1) s += `<circle cx="${660 - 30 * ph}" cy="${Y(840 + ph * 270)}" r="6" fill="#fff6d0" opacity="${1 - ph * .4}" filter="url(#glow)"/>`;
      const r = cl((u - 1.9 - k * .5) / 1.2); if (r > 0) s += `<ellipse cx="625" cy="${Y(1115)}" rx="${10 + 120 * r}" ry="${3 + 22 * r}" fill="none" stroke="#fff6d0" stroke-width="3" opacity="${(1 - r) * .8}"/>`; }
    for (let k = 0; k < 9; k++) s += `<circle cx="${rnd(k + 90) * 1080}" cy="${Y(500 + rnd(k + 91) * 500)}" r="${8 * q}" fill="#ffd9a0" opacity="${.4 * q}" filter="url(#blur8)"/>`;
    return s + woman(700, Y(860), .9, { la: 70, ra: 15, look: -4, lean: 6 }, t, { flip: true });
  },
  step(u, D, t) { // on the sill a hand writes one word; the paper glows and moonlight settles on it
    const w = cl((u - .3) / (D * .55)), word = 'let go';
    let s = `<g transform="rotate(-4 540 ${Y(1150)})"><rect x="330" y="${Y(1060)}" width="420" height="230" fill="${C.cream}" filter="url(#ppr)"/>${[0, 1, 2, 3].map(k => `<line x1="360" y1="${Y(1120 + k * 40)}" x2="720" y2="${Y(1120 + k * 40)}" stroke="#c8c0e0" stroke-width="2"/>`).join('')}`;
    s += `<text x="540" y="${Y(1190)}" text-anchor="middle" font-family="Cormorant" font-style="italic" font-weight="600" font-size="80" fill="#4a2e62">${word.slice(0, Math.round(word.length * w))}</text></g>`;
    const px = 540 - 120 + 240 * w;
    s += `<g transform="translate(${px + 40},${Y(1170)}) rotate(30)"><rect x="-6" y="-170" width="12" height="170" fill="${C.gold}"/><path d="M-6,0 L0,20 L6,0Z" fill="${INK}"/></g>`;
    s += `<g transform="translate(${px + 60},${Y(1180)})"><ellipse rx="70" ry="44" fill="${C.skin}"/><rect x="40" y="-10" width="200" height="70" rx="30" fill="${C.dress}"/></g>`;
    const g = cl((u - D * .7) / .8);
    s += `<rect x="330" y="${Y(1060)}" width="420" height="230" fill="#fff6d0" opacity="${.3 * g}" filter="url(#blur8)"/><path d="M640,${Y(690)} L760,${Y(690)} L700,${Y(1070)} L460,${Y(1070)}Z" fill="#e8e0ff" opacity="${.12 * g}" filter="url(#blur20)"/>`;
    return s;
  },
  cta(u, D, t) { // back on the platform: the moon is full and high, a little train arrives with every window lit
    let s = bigMoon(540, 640, 120, 1, t) + SETS.platform(t);
    const tx = lerp(1300, 380, eo(u / (D * .8)));
    s += `<g transform="translate(${tx},0)"><rect x="0" y="${Y(880)}" width="900" height="200" rx="24" fill="#6a4a8a"/><rect x="0" y="${Y(880)}" width="900" height="24" rx="12" fill="${C.gold}" opacity=".6"/>`;
    for (let k = 0; k < 6; k++) s += `<rect x="${30 + k * 140}" y="${Y(920)}" width="100" height="80" rx="8" fill="#ffe9c0"/>`;
    s += `<circle cx="0" cy="${Y(960)}" r="30" fill="#fff6d0" filter="url(#glow)"/></g>`;
    return s + man(150, Y(870), .85, { la: 10, ra: 90, look: 8 }, t) + woman(250, Y(872), .85, { la: 90, ra: 10, look: 8 }, t) + snowFall(t, 24, .5);
  },
};
