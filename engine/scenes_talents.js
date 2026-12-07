// Scenes for 046 "12 Signs, 12 Hidden Talents" (2026-12-07). CLAUDE.md §4d: every beat its own place, none used in earlier videos
// (not the engine sets, not 009/010 superpower motifs, not 045's places). Screen coordinates via Y(v) (drawing sits under translate(0,LIFT)).
var Y = v => v - LIFT;
var INK = '#2a1236';
function floorTo(y, c1, c2) { return `<defs><linearGradient id="fl${Math.round(y)}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs><rect x="-60" y="${Y(y)}" width="1200" height="1400" fill="url(#fl${Math.round(y)})"/>`; }
function wall(c) { return `<rect x="-60" y="${Y(-200)}" width="1200" height="2600" fill="${c}"/>`; }
function glowDot(x, y, r, c, a = 1) { return `<circle cx="${x}" cy="${Y(y)}" r="${r * 3}" fill="${c}" opacity="${.18 * a}" filter="url(#blur20)"/><circle cx="${x}" cy="${Y(y)}" r="${r}" fill="${c}" opacity="${a}"/>`; }
var GL = '♈♉♊♋♌♍♎♏♐♑♒♓';
// ---------- places ----------
SETS.gallery = function (t) { // a long arched hall with twelve small doors, moonlight on the tiles
  let s = wall(C.sky1);
  for (let k = 0; k < 6; k++) { const x = 90 + k * 180; s += `<path d="M${x - 70},${Y(1150)} L${x - 70},${Y(560)} Q${x},${Y(470)} ${x + 70},${Y(560)} L${x + 70},${Y(1150)}" fill="${C.sky0}" opacity=".35"/>`; }
  s += `<rect x="-60" y="${Y(420)}" width="1200" height="40" fill="${C.m3}"/>`;
  for (let k = 0; k < 7; k++) s += `<rect x="${-10 + k * 180}" y="${Y(440)}" width="20" height="710" fill="${C.m2}" filter="url(#ppr)"/>`;
  s += floorTo(1150, C.m1, C.sky0);
  for (let k = 0; k < 9; k++) s += `<line x1="${540 + (k - 4) * 40}" y1="${Y(1150)}" x2="${540 + (k - 4) * 260}" y2="${Y(1920)}" stroke="${C.sky0}" stroke-width="2" opacity=".4"/>`;
  for (let k = 0; k < 6; k++) s += `<line x1="-60" y1="${Y(1170 + k * k * 22)}" x2="1140" y2="${Y(1170 + k * k * 22)}" stroke="${C.sky0}" stroke-width="2" opacity=".35"/>`;
  return s;
};
SETS.harbor = function (t) { // a small wooden dock at first light, calm water, a moored sailboat
  let s = `<rect x="-60" y="${Y(1000)}" width="1200" height="1100" fill="${C.sky2}" opacity=".55"/>`;
  s += `<path d="M-60,${Y(1010)} Q300,${Y(980)} 600,${Y(1005)} T1140,${Y(995)} L1140,${Y(1030)} L-60,${Y(1030)}Z" fill="${C.m2}"/>`;
  for (let k = 0; k < 16; k++) { const y = 1040 + k * 26; s += `<path d="M${(k * 97 + t * 14) % 1200 - 80},${Y(y)} q30,-5 60,0" stroke="${C.hz2}" stroke-width="2" fill="none" opacity="${.45 - k * .02}"/>`; }
  s += `<rect x="-60" y="${Y(1030)}" width="1200" height="900" fill="${C.sky1}" opacity=".5"/>`;
  s += `<g filter="url(#ppr)"><rect x="-60" y="${Y(1150)}" width="560" height="26" fill="#8a5a4a"/>${[0, 1, 2, 3, 4].map(k => `<rect x="${k * 110 - 20}" y="${Y(1150)}" width="14" height="110" fill="#6a3f36"/>`).join('')}</g>`;
  return s;
};
SETS.workshop = function (t) { // a potter's workshop: shelves of pots, a hanging lamp, warm wood
  let s = wall('#5a3048');
  for (let k = 0; k < 2; k++) { const y = 620 + k * 190; s += `<rect x="60" y="${Y(y)}" width="960" height="16" fill="#8a5a4a" filter="url(#ppr)"/>`;
    for (let j = 0; j < 8; j++) { const x = 110 + j * 118 + (k % 2) * 40, h = 50 + rnd(j + k * 9) * 60, w = 28 + rnd(j + 3 + k) * 22; s += `<path d="M${x - w * .5},${Y(y)} C${x - w},${Y(y - h * .6)} ${x - w * .4},${Y(y - h)} ${x - w * .3},${Y(y - h)} L${x + w * .3},${Y(y - h)} C${x + w * .4},${Y(y - h)} ${x + w},${Y(y - h * .6)} ${x + w * .5},${Y(y)}Z" fill="${[C.rose, C.hz2, '#c9a08a', C.m1][(j + k) % 4]}" filter="url(#ppr)"/>`; } }
  s += `<line x1="760" y1="${Y(150)}" x2="760" y2="${Y(980)}" stroke="${INK}" stroke-width="3"/><path d="M720,${Y(980)} L800,${Y(980)} L780,${Y(1010)} L740,${Y(1010)}Z" fill="${C.gold}"/>${glowDot(760, 1010, 10, '#ffe2b0')}`;
  return s + floorTo(1150, '#7a4a42', C.sky0);
};
SETS.cafe = function (t) { // a corner café at night: big window onto the street, a round table, warm pendant light
  let s = wall('#3a1d3e') + `<rect x="80" y="${Y(500)}" width="920" height="560" fill="${C.sky0}"/>`;
  for (let k = 0; k < 7; k++) { const x = 120 + k * 135, h = 120 + rnd(k + 2) * 180; s += `<rect x="${x}" y="${Y(1060 - h)}" width="110" height="${h}" fill="${C.m3}"/>`; for (let r = 0; r < 4; r++) if (rnd(k * 5 + r) > .4) s += `<rect x="${x + 20 + (r % 2) * 50}" y="${Y(1060 - h + 20 + Math.floor(r / 2) * 50)}" width="20" height="26" fill="#ffd9a0" opacity=".7"/>`; }
  s += `<rect x="80" y="${Y(500)}" width="920" height="560" fill="none" stroke="#6a3a4a" stroke-width="22"/><line x1="540" y1="${Y(500)}" x2="540" y2="${Y(1060)}" stroke="#6a3a4a" stroke-width="12"/>`;
  s += `<text x="540" y="${Y(600)}" text-anchor="middle" font-family="Cinzel" font-weight="600" font-size="44" fill="${C.gold}" opacity=".35" letter-spacing="8">CAFÉ</text>`;
  return s + floorTo(1150, '#6a3a4a', C.sky0);
};
SETS.attic = function (t) { // a slanted attic: beams, a round window with the moon, an old trunk
  let s = wall('#4a2a48') + `<path d="M-60,${Y(300)} L540,${Y(80)} L1140,${Y(300)} L1140,${Y(-300)} L-60,${Y(-300)}Z" fill="#2e1630"/>`;
  for (let k = 0; k < 6; k++) s += `<line x1="${-60 + k * 120}" y1="${Y(300 - k * 44)}" x2="${-60 + k * 120}" y2="${Y(1150)}" stroke="#2e1630" stroke-width="16" opacity=".5"/>`;
  s += `<circle cx="790" cy="${Y(560)}" r="110" fill="${C.sky0}"/><circle cx="790" cy="${Y(560)}" r="110" fill="none" stroke="#8a5a4a" stroke-width="14"/><line x1="680" y1="${Y(560)}" x2="900" y2="${Y(560)}" stroke="#8a5a4a" stroke-width="8"/><line x1="790" y1="${Y(450)}" x2="790" y2="${Y(670)}" stroke="#8a5a4a" stroke-width="8"/>${planet('moon', 830, 520, 30, 1, t)}`;
  s += `<g filter="url(#ppr)"><rect x="720" y="${Y(1040)}" width="230" height="120" rx="10" fill="#7a4a3a"/><rect x="720" y="${Y(1040)}" width="230" height="30" rx="10" fill="#8a5a4a"/><rect x="825" y="${Y(1065)}" width="22" height="28" fill="${C.gold}"/></g>`;
  return s + floorTo(1150, '#6a3f46', C.sky0);
};
SETS.stage = function (t) { // a small theatre stage: heavy curtains, footlights, empty seats in the dark
  let s = wall(C.sky0);
  s += `<path d="M-60,${Y(260)} L1140,${Y(260)} L1140,${Y(360)} Q540,${Y(440)} -60,${Y(360)}Z" fill="${C.rose}" opacity=".85" filter="url(#ppr)"/>`;
  [[-60, 1], [1140, -1]].forEach(([x, d]) => { for (let k = 0; k < 5; k++) s += `<path d="M${x + d * k * 44},${Y(300)} Q${x + d * (k * 44 + 30)},${Y(700)} ${x + d * k * 50},${Y(1150)} L${x + d * (k * 50 + 50)},${Y(1150)} Q${x + d * (k * 44 + 70)},${Y(700)} ${x + d * (k * 44 + 44)},${Y(300)}Z" fill="${k % 2 ? C.rose : '#b85a6a'}" filter="url(#ppr)"/>`; });
  s += `<rect x="-60" y="${Y(1150)}" width="1200" height="60" fill="#7a4a3a"/><rect x="-60" y="${Y(1150)}" width="1200" height="8" fill="${C.gold}" opacity=".6"/>`;
  for (let k = 0; k < 9; k++) s += glowDot(80 + k * 115, 1172, 5, '#ffe2b0', .8);
  s += `<rect x="-60" y="${Y(1210)}" width="1200" height="900" fill="${C.sky0}"/>`;
  for (let r = 0; r < 3; r++) for (let k = 0; k < 9; k++) s += `<path d="M${30 + k * 125 + r * 30},${Y(1300 + r * 70)} q40,-40 80,0 v30 h-80Z" fill="${C.m3}" opacity=".7"/>`;
  return s;
};
SETS.greenhouse = function (t) { // a glass greenhouse: iron frame, hanging ferns, potted plants on a long table
  let s = `<rect x="-60" y="${Y(200)}" width="1200" height="960" fill="${C.sky2}" opacity=".3"/>`;
  s += `<path d="M-60,${Y(520)} L540,${Y(260)} L1140,${Y(520)}" fill="none" stroke="${C.m3}" stroke-width="14"/>`;
  for (let k = 0; k < 9; k++) { const x = -60 + k * 150; s += `<line x1="${x}" y1="${Y(520 - Math.max(0, 1 - Math.abs(x - 540) / 600) * 260)}" x2="${x}" y2="${Y(1150)}" stroke="${C.m3}" stroke-width="8"/>`; }
  for (let k = 0; k < 4; k++) s += `<line x1="-60" y1="${Y(640 + k * 130)}" x2="1140" y2="${Y(640 + k * 130)}" stroke="${C.m3}" stroke-width="5"/>`;
  [[200, 430], [880, 440]].forEach(([x, y]) => { s += `<line x1="${x}" y1="${Y(y - 140)}" x2="${x}" y2="${Y(y)}" stroke="${INK}" stroke-width="2"/>`; for (let k = 0; k < 7; k++) s += `<ellipse cx="${x + (k - 3) * 14}" cy="${Y(y + 30 + Math.abs(k - 3) * 22)}" rx="10" ry="34" fill="#7aa07a" transform="rotate(${(k - 3) * 14} ${x + (k - 3) * 14} ${Y(y + 30)})"/>`; });
  s += `<rect x="-60" y="${Y(1010)}" width="1200" height="24" fill="#8a5a4a" filter="url(#ppr)"/>`;
  for (let k = 0; k < 7; k++) { const x = 60 + k * 160; s += `<path d="M${x - 26},${Y(1010)} L${x - 20},${Y(970)} L${x + 20},${Y(970)} L${x + 26},${Y(1010)}Z" fill="${C.rose}"/>`; for (let j = 0; j < 4; j++) s += `<ellipse cx="${x + (j - 1.5) * 12}" cy="${Y(950 - j % 2 * 14)}" rx="9" ry="22" fill="#86b086" transform="rotate(${(j - 1.5) * 20} ${x} ${Y(960)})"/>`; }
  return s + floorTo(1150, '#5a6a5a', C.sky0);
};
SETS.parlor = function (t) { // an empty parlour with tall windows — Libra will make it beautiful
  let s = wall('#4a2848');
  [[200, 1], [880, 1]].forEach(([x]) => s += `<rect x="${x - 100}" y="${Y(430)}" width="200" height="520" rx="100" fill="${C.sky0}"/><rect x="${x - 100}" y="${Y(430)}" width="200" height="520" rx="100" fill="none" stroke="${C.gold}" stroke-width="6" opacity=".6"/>`);
  s += `<rect x="-60" y="${Y(1060)}" width="1200" height="10" fill="${C.gold}" opacity=".4"/>`;
  return s + floorTo(1150, '#6a3a58', C.sky0);
};
SETS.park = function (t) { // a quiet park at night: one streetlamp, a bench, bare trees
  let s = '';
  for (let k = 0; k < 5; k++) { const x = 60 + k * 250, b = Y(1120); s += `<path d="M${x},${b} L${x},${b - 300} M${x},${b - 200} l-60,-90 M${x},${b - 240} l70,-110 M${x},${b - 300} l-30,-80 M${x},${b - 300} l40,-70" stroke="${C.m3}" stroke-width="${10 - k % 2 * 3}" stroke-linecap="round" fill="none"/>`; }
  s += floorTo(1120, C.m2, C.sky0);
  s += `<path d="M-60,${Y(1150)} Q540,${Y(1120)} 1140,${Y(1150)}" stroke="${C.m1}" stroke-width="40" fill="none" opacity=".5"/>`;
  const lx = 780; s += `<rect x="${lx - 6}" y="${Y(700)}" width="12" height="430" fill="${INK}"/><path d="M${lx - 40},${Y(700)} L${lx + 40},${Y(700)} L${lx + 24},${Y(660)} L${lx - 24},${Y(660)}Z" fill="${INK}"/>${glowDot(lx, 715, 14, '#ffe2b0')}<path d="M${lx - 30},${Y(720)} L${lx + 30},${Y(720)} L${lx + 260},${Y(1160)} L${lx - 260},${Y(1160)}Z" fill="#ffe2b0" opacity=".1" filter="url(#blur20)"/>`;
  s += `<g filter="url(#ppr)"><rect x="300" y="${Y(1050)}" width="360" height="18" rx="6" fill="#7a4a3a"/><rect x="300" y="${Y(1000)}" width="360" height="14" rx="6" fill="#7a4a3a"/><rect x="320" y="${Y(1068)}" width="12" height="70" fill="${INK}"/><rect x="628" y="${Y(1068)}" width="12" height="70" fill="${INK}"/></g>`;
  return s;
};
SETS.classroom = function (t) { // an old classroom: a big chalkboard, a globe, tall windows with stars
  let s = wall('#3e2a4a') + `<rect x="120" y="${Y(470)}" width="840" height="440" rx="8" fill="#2d3a3a"/><rect x="120" y="${Y(470)}" width="840" height="440" rx="8" fill="none" stroke="#8a5a4a" stroke-width="18"/><rect x="120" y="${Y(905)}" width="840" height="14" fill="#8a5a4a"/>`;
  s += `<g filter="url(#ppr)"><circle cx="900" cy="${Y(1000)}" r="60" fill="#6a8aa0"/><path d="M870,${Y(970)} q30,10 40,40 q-20,20 -50,0Z" fill="#8ab08a"/><path d="M900,${Y(1060)} L900,${Y(1110)} M860,${Y(1110)} L940,${Y(1110)}" stroke="${C.gold}" stroke-width="8"/></g>`;
  return s + floorTo(1150, '#5a3a48', C.sky0);
};
SETS.clocktower = function (t) { // inside a clock tower: a huge glass clock face from behind, turning gears
  let s = wall('#2e1630') + `<circle cx="540" cy="${Y(760)}" r="290" fill="${C.sky2}" opacity=".45"/><circle cx="540" cy="${Y(760)}" r="290" fill="none" stroke="${C.gold}" stroke-width="16" opacity=".8"/>`;
  for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2; s += `<text x="${540 + Math.sin(a) * 245}" y="${Y(760) - Math.cos(a) * 245 + 14}" text-anchor="middle" font-family="Cinzel" font-weight="600" font-size="40" fill="${C.gold}" opacity=".7">${['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'][k]}</text>`; }
  return s + floorTo(1150, '#4a2a3a', C.sky0);
};
function gear(x, y, r, teeth, ang, col) { let d = ''; for (let k = 0; k < teeth * 2; k++) { const a = ang + k / (teeth * 2) * Math.PI * 2, rr = k % 2 ? r : r * 1.16; d += (k ? 'L' : 'M') + (x + Math.cos(a) * rr) + ',' + (Y(y) + Math.sin(a) * rr); }
  return `<path d="${d}Z" fill="${col}" filter="url(#ppr)"/><circle cx="${x}" cy="${Y(y)}" r="${r * .45}" fill="#2e1630"/><circle cx="${x}" cy="${Y(y)}" r="${r * .15}" fill="${C.gold}"/>`; }
SETS.studio = function (t) { // an inventor's studio: blueprints pinned up, a drafting table, a desk lamp
  let s = wall('#33203e');
  [[150, 520, -4], [470, 480, 3], [790, 530, -2]].forEach(([x, y, r]) => { s += `<g transform="rotate(${r} ${x + 120} ${Y(y + 90)})"><rect x="${x}" y="${Y(y)}" width="240" height="180" fill="#4a6a9a" opacity=".85"/>`;
    for (let k = 1; k < 6; k++) s += `<line x1="${x}" y1="${Y(y + k * 30)}" x2="${x + 240}" y2="${Y(y + k * 30)}" stroke="#c8dcf0" stroke-width="1" opacity=".4"/>`;
    s += `<circle cx="${x + 120}" cy="${Y(y + 90)}" r="50" fill="none" stroke="#e8f0ff" stroke-width="2"/><path d="M${x + 60},${Y(y + 150)} L${x + 180},${Y(y + 40)}" stroke="#e8f0ff" stroke-width="2"/><circle cx="${x + 120}" cy="${Y(y)}" r="6" fill="${C.rose}"/></g>`; });
  s += `<g filter="url(#ppr)"><path d="M180,${Y(1000)} L900,${Y(1000)} L860,${Y(1040)} L220,${Y(1040)}Z" fill="#8a5a4a"/><rect x="240" y="${Y(1040)}" width="14" height="110" fill="${INK}"/><rect x="826" y="${Y(1040)}" width="14" height="110" fill="${INK}"/></g>`;
  return s + floorTo(1150, '#4a3048', C.sky0);
};
SETS.lakeside = function (t) { // a summer lake at night: reeds, fireflies, a piano on the jetty
  let s = `<path d="M-60,${Y(960)} Q300,${Y(900)} 560,${Y(950)} T1140,${Y(930)} L1140,${Y(1000)} L-60,${Y(1000)}Z" fill="${C.m2}"/>`;
  s += `<rect x="-60" y="${Y(990)}" width="1200" height="400" fill="${C.sky2}" opacity=".5"/>`;
  for (let k = 0; k < 10; k++) s += `<rect x="${520 - (60 - k * 5)}" y="${Y(1000 + k * 14)}" width="${(60 - k * 5) * 2}" height="3" fill="${C.hz2}" opacity="${.5 - k * .04}"/>`;
  s += `<rect x="-60" y="${Y(1150)}" width="1200" height="900" fill="${C.sky0}" opacity=".8"/>`;
  for (let k = 0; k < 26; k++) { const x = rnd(k) * 1080, h = 60 + rnd(k + 4) * 90; s += `<path d="M${x},${Y(1170)} q${(rnd(k + 9) - .5) * 30},-${h / 2} ${(rnd(k + 9) - .5) * 40},-${h}" stroke="#5a6a5a" stroke-width="4" fill="none"/>`; }
  s += `<rect x="260" y="${Y(1140)}" width="560" height="22" fill="#7a4a3a" filter="url(#ppr)"/>`;
  return s;
};
// ---------- props ----------
function door(x, y, k, open, t) { // small arched door with a zodiac glyph; open = 0..1 light spill
  const b = Y(y);
  let s = `<path d="M${x - 34},${b} L${x - 34},${b - 120} A34,34 0 0,1 ${x + 34},${b - 120} L${x + 34},${b}Z" fill="${open > 0 ? '#ffe2b0' : C.m2}" opacity="${open > 0 ? .4 + .6 * open : 1}" filter="url(#ppr)"/>`;
  if (open > 0) s += `<path d="M${x - 34},${b} L${x + 34},${b} L${x + 70},${b + 90} L${x - 70},${b + 90}Z" fill="#ffe2b0" opacity="${.25 * open}" filter="url(#blur8)"/>`;
  s += `<path d="M${x - 34},${b} L${x - 34},${b - 120} A34,34 0 0,1 ${x + 34},${b - 120} L${x + 34},${b}" fill="none" stroke="${C.gold}" stroke-width="3" opacity=".7"/>`;
  s += `<text x="${x}" y="${b - 150}" text-anchor="middle" font-family="DejaVu Sans" font-size="22" fill="${C.gold}" opacity="${.5 + .5 * open}">${GL[k]}&#xFE0E;</text>`;
  return s;
}
function hallDoors(t, lit) { let s = ''; for (let k = 0; k < 12; k++) { const row = k < 6 ? 0 : 1, x = 90 + (k % 6) * 180 + (row ? 0 : 0), y = row ? 1140 : 900; if (row === 0) s += door(x, y, k, cl(lit - k), t); else s += door(x, y + 0, k, cl(lit - k), t); } return s; }
function sail(x, y, h, rise) { const b = Y(y); return `<line x1="${x}" y1="${b}" x2="${x}" y2="${b - h}" stroke="${INK}" stroke-width="6"/><path d="M${x + 4},${b - 20} L${x + 4},${b - 20 - (h - 30) * rise} L${x + 4 + 170 * rise},${b - 20}Z" fill="${C.cream}" filter="url(#ppr)"/>${rise > .6 ? `<text x="${x + 50}" y="${b - 50}" font-family="DejaVu Sans" font-size="40" fill="${C.rose}" opacity="${(rise - .6) * 2.5}">♈&#xFE0E;</text>` : ''}`; }
function pot(x, y, h, col) { const b = Y(y), w = 46; return `<path d="M${x - w * .55},${b} C${x - w * 1.1},${b - h * .55} ${x - w * .45},${b - h} ${x - w * .3},${b - h} L${x + w * .3},${b - h} C${x + w * .45},${b - h} ${x + w * 1.1},${b - h * .55} ${x + w * .55},${b}Z" fill="${col}" filter="url(#ppr)"/><path d="M${x - w * .7},${b - h * .4} Q${x},${b - h * .3} ${x + w * .7},${b - h * .4}" stroke="#fff" stroke-width="3" fill="none" opacity=".4"/>`; }
function word(x, y, w, a, sz = 34) { return `<text x="${x}" y="${Y(y)}" text-anchor="middle" font-family="Cormorant" font-weight="600" font-style="italic" font-size="${sz}" fill="${C.gold2}" opacity="${a}" filter="url(#glow)">${w}</text>`; }
function photo(x, y, r, a, col) { const b = Y(y); return `<g opacity="${a}" transform="rotate(${r} ${x} ${b})" filter="url(#ppr)"><rect x="${x - 46}" y="${b - 56}" width="92" height="112" fill="${C.cream}"/><rect x="${x - 38}" y="${b - 48}" width="76" height="76" fill="${col}"/><circle cx="${x}" cy="${b - 14}" r="14" fill="${C.hz2}" opacity=".8"/></g>`; }
var SCENES = {
  hook(u, D, t) { // twelve doors in a moonlit hall; one by one their glyphs wake, the couple in the middle
    const lit = cl(u / (D * .9)) * 12;
    return hallDoors(t, lit * .35) + man(470, Y(930), .85, { la: 10, ra: 15, look: 4 }, t) + woman(590, Y(933), .85, { la: 15, ra: 10, look: 4 }, t, { flip: true });
  },
  aries(u, D, t) { // at first light she pushes the boat off and the sail rises — the first one out
    const r = eio((u - .4) / 1.6), bx = 700 + eo((u - 1.6) / 2.5) * 140;
    let s = `<g filter="url(#ppr)"><path d="M${bx - 130},${Y(1100)} L${bx + 130},${Y(1100)} L${bx + 100},${Y(1150)} L${bx - 100},${Y(1150)}Z" fill="#8a5a4a"/></g>` + sail(bx, 1100, 280, r);
    s += planet('sun', 940, 990, 50, .9, t);
    return s + woman(380, Y(920), .9, { la: 20, ra: 100 + 20 * Math.sin(u * 2), look: 8 }, t) + man(150, Y(924), .85, { la: 10, ra: 10, look: 6 }, t);
  },
  taurus(u, D, t) { // at the potter's wheel a tall vase rises under her hands
    const g = eio(u / (D * .85)), wx = 620, wy = 1060;
    let s = `<g filter="url(#ppr)"><rect x="${wx - 90}" y="${Y(wy)}" width="180" height="90" rx="10" fill="#6a3f36"/><ellipse cx="${wx}" cy="${Y(wy)}" rx="110" ry="20" fill="#8a5a4a"/></g>`;
    for (let k = 0; k < 4; k++) { const a = u * 8 + k * 1.57; s += `<line x1="${wx + Math.cos(a) * 80}" y1="${Y(wy) + Math.sin(a) * 14}" x2="${wx + Math.cos(a + .3) * 90}" y2="${Y(wy) + Math.sin(a + .3) * 16}" stroke="${C.cream}" stroke-width="2" opacity=".5"/>`; }
    s += pot(wx, wy - 4, 40 + 150 * g, '#c98a72');
    return s + woman(470, Y(890), .92, { la: 20, ra: 110, look: -6 }, t);
  },
  gemini(u, D, t) { // at the café table she says one sentence; the words float across and light his face
    let s = `<g filter="url(#ppr)"><ellipse cx="540" cy="${Y(1060)}" rx="130" ry="22" fill="#8a5a4a"/><rect x="532" y="${Y(1060)}" width="16" height="90" fill="${INK}"/></g><path d="M500,${Y(1030)} h30 v26 h-30Z M560,${Y(1030)} h30 v26 h-30Z" fill="${C.cream}"/>`;
    const w = ['you', 'are', 'going', 'to', 'be', 'okay'];
    w.forEach((x, i) => { const q = cl((u - .4 - i * .3) / 1.2); if (q > 0) s += word(400 + q * 280, 820 - Math.sin(q * Math.PI) * 120 + i * 4, x, Math.sin(q * Math.PI) * .9 + (q >= 1 ? 0 : 0)); });
    const lit = cl((u - 1.4) / 1);
    s += `<circle cx="700" cy="${Y(880)}" r="${60 + 30 * lit}" fill="${C.gold}" opacity="${.18 * lit}" filter="url(#blur20)"/>`;
    return s + woman(380, Y(905), .9, { la: 15, ra: 60, look: 4 }, t) + man(710, Y(905), .9, { la: 10, ra: 15, look: 4 + 6 * lit }, t, { flip: true });
  },
  cancer(u, D, t) { // she opens the old trunk; little photographs float up, each one glowing with a feeling
    const o = eo((u - .3) / .8);
    let s = `<path d="M720,${Y(1040)} L950,${Y(1040)} L950,${Y(1040 - 30 - 60 * o)} L720,${Y(1040 - 30 - 60 * o)}Z" fill="#8a5a4a" opacity="${o}" filter="url(#ppr)"/><rect x="725" y="${Y(1040)}" width="220" height="16" fill="#ffe2b0" opacity="${.6 * o}" filter="url(#blur8)"/>`;
    [[0, 640, -8, C.rose], [1, 520, 6, C.sky2], [2, 760, 10, '#86b086'], [3, 430, -4, C.hz]].forEach(([i, x, r, c]) => { const q = eio((u - .6 - i * .35) / 1.8); if (q > 0) s += photo(lerp(835, x, q), lerp(1020, 760 - i * 40, q), r * q, q, c) + `<circle cx="${lerp(835, x, q)}" cy="${Y(lerp(1020, 760 - i * 40, q))}" r="70" fill="${C.gold}" opacity="${.12 * q}" filter="url(#blur20)"/>`; });
    return s + woman(560, Y(905), .9, { la: 15, ra: 60, look: -4 }, t);
  },
  leo(u, D, t) { // on the stage a spotlight finds her; she steps forward, and a shy little one steps out beside her
    const step = eo((u - .3) / 1), kid = eo((u - 1.6) / 1.2);
    let s = `<path d="M${500 - 40},${Y(-100)} L${500 + 40},${Y(-100)} L${560 + 170},${Y(1160)} L${560 - 170},${Y(1160)}Z" fill="#fff1d6" opacity=".14" filter="url(#blur20)"/><ellipse cx="560" cy="${Y(1155)}" rx="${170}" ry="22" fill="#fff1d6" opacity=".35"/>`;
    s += `<path d="M${640 + 60 * kid},${Y(-100)} L${700 + 60 * kid},${Y(-100)} L${770},${Y(1160)} L${690},${Y(1160)}Z" fill="#fff1d6" opacity="${.1 * kid}" filter="url(#blur20)"/>`;
    return s + woman(540 + 20 * step, Y(925), .9, { la: 20, ra: 130 * step + 10, look: 2 }, t) + person(760 + 20 * (1 - kid), Y(990), .65, { la: 10, ra: 40 * kid, look: -4 }, t, { who: 'kid', op: .5 + .5 * kid, flip: true });
  },
  virgo(u, D, t) { // in the greenhouse her magnifier finds a hairline crack in a pot; she seals it before it splits
    const m = eio((u - .2) / 1), fix = cl((u - 1.8) / .8), px = 700, py = 1010;
    let s = `<path d="M${px - 4},${Y(py - 36)} l8,12 l-6,10 l8,12" stroke="${INK}" stroke-width="3" fill="none" opacity="${1 - fix}"/>`;
    s += `<g opacity="${m}"><circle cx="${px}" cy="${Y(py - 20)}" r="80" fill="${C.cream}" opacity=".2"/><circle cx="${px}" cy="${Y(py - 20)}" r="80" fill="none" stroke="${C.gold}" stroke-width="8"/><line x1="${px - 56}" y1="${Y(py + 36)}" x2="${px - 130}" y2="${Y(py + 110)}" stroke="#8a5a4a" stroke-width="16" stroke-linecap="round"/>
      <path d="M${px - 8},${Y(py - 70)} l18,28 l-14,22 l18,28" stroke="${INK}" stroke-width="5" fill="none" opacity="${1 - fix}"/><path d="M${px - 8},${Y(py - 70)} l18,28 l-14,22 l18,28" stroke="${C.gold}" stroke-width="6" fill="none" opacity="${fix}" filter="url(#glow)"/></g>`;
    if (fix > 0) s += star(px + 40, Y(py - 90), 10, C.gold2, Math.sin(fix * Math.PI));
    return s + woman(500, Y(900), .9, { la: 15, ra: 70, look: -6 }, t);
  },
  libra(u, D, t) { // the bare parlour comes alive as she moves: a rug unrolls, a lamp glows, flowers bloom, curtains fall
    const a = k => eo((u - .3 - k * .5) / .7);
    let s = `<ellipse cx="540" cy="${Y(1220)}" rx="${380 * a(0)}" ry="60" fill="${C.rose}" opacity=".6"/><ellipse cx="540" cy="${Y(1220)}" rx="${330 * a(0)}" ry="46" fill="none" stroke="${C.gold}" stroke-width="3" opacity=".6"/>`;
    s += `<g opacity="${a(1)}"><line x1="880" y1="${Y(1150)}" x2="880" y2="${Y(940)}" stroke="${C.gold}" stroke-width="6"/><path d="M840,${Y(940)} L920,${Y(940)} L900,${Y(890)} L860,${Y(890)}Z" fill="${C.hz2}"/><circle cx="880" cy="${Y(930)}" r="120" fill="#ffe2b0" opacity=".2" filter="url(#blur20)"/></g>`;
    s += `<g opacity="${a(2)}"><path d="M180,${Y(1150)} L170,${Y(1060)} L230,${Y(1060)} L220,${Y(1150)}Z" fill="${C.cream}"/>${[0, 1, 2, 3, 4].map(k => `<circle cx="${180 + k * 10 + Math.sin(k) * 12}" cy="${Y(1030 - (k % 3) * 22)}" r="${14 * a(2)}" fill="${k % 2 ? C.rose : C.hz2}"/>`).join('')}</g>`;
    [[200], [880]].forEach(([x]) => s += `<path d="M${x - 110},${Y(420)} L${x - 60},${Y(420)} L${x - 70},${Y(420 + 560 * a(3))} L${x - 120},${Y(420 + 560 * a(3))}Z M${x + 110},${Y(420)} L${x + 60},${Y(420)} L${x + 70},${Y(420 + 560 * a(3))} L${x + 120},${Y(420 + 560 * a(3))}Z" fill="${C.rose}" opacity=".85"/>`);
    return s + woman(540, Y(920), .9, { la: 60 * Math.sin(u * 2) + 70, ra: 40, look: 2 }, t);
  },
  scorpio(u, D, t) { // on the park bench he finally says it; a soft ribbon of light carries the secret to her, and stays between them
    const q = eio((u - .5) / 1.6);
    let s = `<path d="M560,${Y(940)} C${600 + 40 * Math.sin(t * 2)},${Y(860)} ${470},${Y(860)} ${470 + 0 * q},${Y(940 - 10 * q)}" stroke="${C.gold}" stroke-width="5" fill="none" opacity="${.8 * q}" stroke-dasharray="${300 * q} 400" filter="url(#glow)"/>`;
    s += heart(515, Y(870 - 20 * q), 1.2, C.rose, cl((u - 2) / .5));
    return s + woman(430, Y(895), .85, { la: 10, ra: 40, look: 6 }, t) + man(610, Y(892), .85, { la: 10, ra: 30, look: 6 }, t, { flip: true });
  },
  sagittarius(u, D, t) { // she draws a constellation on the chalkboard; it lights up, and he finally gets it
    const d = cl((u - .2) / (D * .6)); const P = [[240, 620], [340, 560], [460, 600], [560, 540], [660, 640], [780, 580], [860, 700]];
    let s = '', path = '';
    P.forEach(([x, y], i) => { const on = cl(d * P.length - i); if (on > 0) { s += `<circle cx="${x}" cy="${Y(y)}" r="${6 + 4 * on}" fill="#f4f0e8" opacity="${on}"/>`; path += (path ? ' L' : 'M') + x + ',' + Y(y); } });
    s += `<path d="${path}" stroke="#f4f0e8" stroke-width="3" fill="none" opacity=".8"/>`;
    const lit = cl((u - D * .65) / .6);
    s += `<g opacity="${lit}" filter="url(#glow)"><path d="${path}" stroke="${C.gold}" stroke-width="4" fill="none"/></g>`;
    s += `<g opacity="${lit}"><circle cx="740" cy="${Y(870)}" r="22" fill="${C.gold2}"/><circle cx="740" cy="${Y(870)}" r="60" fill="${C.gold}" opacity=".25" filter="url(#blur20)"/><rect x="732" y="${Y(892)}" width="16" height="14" fill="${C.gold}"/></g>`;
    return s + woman(300, Y(920), .9, { la: 15, ra: 140, look: 4 }, t) + man(740, Y(925), .85, { la: 10, ra: 15, look: -2 + 6 * lit }, t, { flip: true });
  },
  capricorn(u, D, t) { // in the clock tower the gears turn; she waits, then steps onto the moving gear at the exact moment
    let s = gear(220, 1040, 120, 14, u * .8, '#8a5a4a') + gear(860, 1000, 90, 11, -u * 1.05, '#9a6a52') + gear(540, 1150, 70, 9, u * 1.4, C.gold);
    const go = eo((u - D * .6) / .8);
    const hand = (u * .3) % (Math.PI * 2);
    s += `<line x1="540" y1="${Y(760)}" x2="${540 + Math.sin(hand + 2) * 210}" y2="${Y(760) - Math.cos(hand + 2) * 210}" stroke="${C.gold}" stroke-width="10" stroke-linecap="round" opacity=".8"/><circle cx="540" cy="${Y(760)}" r="16" fill="${C.gold}"/>`;
    return s + woman(lerp(560, 760, go), Y(860 - 60 * go), .8, { la: 15, ra: 20 + 40 * go, look: 2 }, t);
  },
  aquarius(u, D, t) { // at the drafting table a paper airship lifts off the blueprint and sails up past the lamp
    const q = eio((u - .4) / (D * .8)), ax = 540 + 160 * q, ay = 990 - 420 * q;
    let s = `<rect x="400" y="${Y(1000)}" width="280" height="10" fill="#c8dcf0" opacity=".8"/>`;
    s += `<g transform="translate(${ax},${Y(ay)}) rotate(${-6 + 4 * Math.sin(t * 2)})" filter="url(#ppr)"><ellipse rx="90" ry="34" fill="#c8dcf0"/><path d="M-90,0 Q0,-30 90,0" stroke="#4a6a9a" stroke-width="2" fill="none"/><path d="M-30,34 L30,34 L22,58 L-22,58Z" fill="#8a5a4a"/><line x1="-30" y1="34" x2="-20" y2="28" stroke="${INK}" stroke-width="2"/><line x1="30" y1="34" x2="20" y2="28" stroke="${INK}" stroke-width="2"/><path d="M90,0 l26,-16 v32Z" fill="${C.rose}"/></g>`;
    s += `<circle cx="${ax}" cy="${Y(ay)}" r="140" fill="${C.gold}" opacity="${.12 * q}" filter="url(#blur20)"/>`;
    return s + woman(330, Y(900), .9, { la: 20, ra: 130 * q + 10, look: 10 * q }, t);
  },
  pisces(u, D, t) { // she plays the piano on the jetty; each mood becomes a coloured ribbon of music over the lake
    let s = `<g filter="url(#ppr)"><path d="M520,${Y(1140)} L520,${Y(1020)} Q580,${Y(960)} 760,${Y(990)} L780,${Y(1140)}Z" fill="${INK}"/><rect x="520" y="${Y(1060)}" width="200" height="18" fill="#f4f0e8"/>${[0, 1, 2, 3, 4, 5].map(k => `<rect x="${532 + k * 30}" y="${Y(1060)}" width="12" height="10" fill="${INK}"/>`).join('')}<rect x="540" y="${Y(1140)}" width="10" height="20" fill="${INK}"/><rect x="760" y="${Y(1140)}" width="10" height="20" fill="${INK}"/></g>`;
    ['#e9a0b4', '#a0b4e9', C.gold, '#a0d6b4'].forEach((c, i) => { const q = cl((u - .4 - i * .5) / 2.2); if (q <= 0) return; let d = ''; for (let k = 0; k <= 30 * q; k++) { const x = 620 + k * 14, y = 900 - i * 60 - k * 4 + Math.sin(k * .4 + t * 2 + i) * 26; d += (k ? ' L' : 'M') + x + ',' + Y(y); }
      s += `<path d="${d}" stroke="${c}" stroke-width="6" fill="none" opacity=".85" stroke-linecap="round" filter="url(#glow)"/>`; });
    for (let k = 0; k < 14; k++) s += `<circle cx="${rnd(k + 50) * 1080 + Math.sin(t + k) * 20}" cy="${Y(820 + rnd(k + 80) * 300)}" r="3" fill="#ffe9a0" opacity="${.4 + .5 * Math.abs(Math.sin(t * 2 + k))}" filter="url(#glow)"/>`;
    return s + woman(470, Y(905), .9, { la: 120, ra: 120, look: 6 }, t);
  },
  cta(u, D, t) { // back in the hall: all twelve doors open at once, light pours over the floor
    return hallDoors(t, 12) + `<rect x="-60" y="${Y(1150)}" width="1200" height="300" fill="#ffe2b0" opacity=".08" filter="url(#blur20)"/>` + man(470, Y(930), .85, { la: 10, ra: 90, look: 4 }, t) + woman(590, Y(933), .85, { la: 90, ra: 10, look: 4 }, t, { flip: true });
  },
};
