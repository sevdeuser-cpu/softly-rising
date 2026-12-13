// Scenes for 059 "Jupiter Looks Backward Tonight" (2026-12-13). Pillar 4, S10 myth vs fact: why planets look backward.
// Jupiter stations retrograde in Leo 26.6° on Dec 13 2026, direct ~Apr 13 2027 (ephem).
// §4d new places only: a night wheat field under a drawn retrograde loop, an old library lectern, an orbit diagram, two trains
// crossing a valley, a close-up of Jupiter, a messy desk at night, a record shop with a turntable, the Leo constellation,
// a river bank with a paper boat. Y(v) = screen y -> drawing y.
var Y = v => v - LIFT;
var INK = '#24103a';
function wallJ(c) { return `<rect x="-60" y="${Y(-200)}" width="1200" height="2600" fill="${c}"/>`; }
function floorJ(y, c1, c2) { const id = 'jb' + Math.round(y) + c1.slice(1, 4); return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs><rect x="-60" y="${Y(y)}" width="1200" height="1400" fill="url(#${id})"/>`; }
function glowJ(x, y, r, c, a = 1) { return `<circle cx="${x}" cy="${Y(y)}" r="${r * 3.2}" fill="${c}" opacity="${.16 * a}" filter="url(#blur20)"/><circle cx="${x}" cy="${Y(y)}" r="${r}" fill="${c}" opacity="${a}"/>`; }
function starsJ(t, n, x0, x1, y0, y1, seed = 0) { let s = ''; for (let k = 0; k < n; k++) s += `<circle cx="${x0 + rnd(k + seed) * (x1 - x0)}" cy="${Y(y0 + rnd(k + seed + 300) * (y1 - y0))}" r="${1 + rnd(k + seed + 7) * 2}" fill="#fff" opacity="${.3 + .6 * Math.abs(Math.sin(t * 1.2 + k))}"/>`; return s; }
// a striped Jupiter
function jup(x, y, r, a = 1) {
  const id = 'jc' + Math.round(x) + Math.round(r);
  let s = `<defs><clipPath id="${id}"><circle cx="${x}" cy="${Y(y)}" r="${r}"/></clipPath></defs><circle cx="${x}" cy="${Y(y)}" r="${r * 2.4}" fill="#ffd9a0" opacity="${.14 * a}" filter="url(#blur20)"/><circle cx="${x}" cy="${Y(y)}" r="${r}" fill="#e8c8a0" opacity="${a}"/><g clip-path="url(#${id})" opacity="${a}">`;
  [[-.55, .14, '#c88a6a'], [-.2, .12, '#a86a5a'], [.15, .16, '#c88a6a'], [.5, .1, '#b87a6a']].forEach(([o, h, c]) => s += `<rect x="${x - r}" y="${Y(y) + o * r}" width="${2 * r}" height="${h * r}" fill="${c}"/>`);
  return s + `<ellipse cx="${x + r * .3}" cy="${Y(y) + r * .32}" rx="${r * .16}" ry="${r * .09}" fill="#c8584a"/></g>`;
}
// the retrograde loop: x = k*tau - r*sin(tau), drawn up to fraction p
function loopPath(cx, cy, p, sc = 1) {
  let d = '', n = Math.max(2, Math.floor(80 * p));
  for (let i = 0; i <= n; i++) { const tau = -1.5 * Math.PI + 3 * Math.PI * i / 80; d += (i ? 'L' : 'M') + (cx + sc * (62 * tau - 150 * Math.sin(tau))).toFixed(1) + ',' + (Y(cy) - sc * 70 * Math.cos(tau)).toFixed(1); }
  return d;
}
function loopDot(cx, cy, p, sc = 1) { const tau = -1.5 * Math.PI + 3 * Math.PI * p; return [cx + sc * (62 * tau - 150 * Math.sin(tau)), Y(cy) - sc * 70 * Math.cos(tau)]; }
// MYTH (rose cross) and FACT (gold tick) stamps
function stamp(x, y, kind, p) {
  const e = eb(cl(p)); if (e <= 0) return '';
  const c = kind === 'myth' ? C.rose : C.gold2;
  const mark = kind === 'myth' ? `<path d="M-34,-34 L34,34 M34,-34 L-34,34" stroke="${c}" stroke-width="12" stroke-linecap="round"/>` : `<path d="M-38,0 L-10,30 L40,-34" stroke="${c}" stroke-width="12" stroke-linecap="round" fill="none"/>`;
  return `<g transform="translate(${x},${Y(y)}) rotate(-10) scale(${1.6 - .6 * e})" opacity="${e}"><circle r="70" fill="none" stroke="${c}" stroke-width="6"/>${mark}</g>`;
}
// a passenger train: n cars, at x, track y
function train(x, y, n, sc, col) {
  let s = '';
  for (let k = 0; k < n; k++) { const cx = x + k * 230 * sc; s += `<rect x="${cx}" y="${Y(y) - 90 * sc}" width="${220 * sc}" height="${90 * sc}" rx="${14 * sc}" fill="${col}"/>${[0, 1, 2, 3].map(w => `<rect x="${cx + (18 + w * 50) * sc}" y="${Y(y) - 72 * sc}" width="${36 * sc}" height="${30 * sc}" rx="4" fill="#ffd9a0" opacity=".85"/>`).join('')}<circle cx="${cx + 40 * sc}" cy="${Y(y)}" r="${12 * sc}" fill="${INK}"/><circle cx="${cx + 180 * sc}" cy="${Y(y)}" r="${12 * sc}" fill="${INK}"/>`; }
  return s;
}
// ---------- places ----------
SETS.wheatfield = function (t) { // a night wheat field: stars, a faint dawn line, swaying ears of wheat
  let s = wallJ('#1a0a2e') + starsJ(t, 90, 0, 1080, 0, 950, 5) + `<rect x="-60" y="${Y(940)}" width="1200" height="40" fill="#e9786a" opacity=".3" filter="url(#blur8)"/>`;
  s += `<path d="M-60,${Y(980)} Q540,${Y(950)} 1140,${Y(980)} L1140,${Y(1950)} L-60,${Y(1950)}Z" fill="#4a2a3e"/>`;
  for (let k = 0; k < 70; k++) { const x = rnd(k + 20) * 1100 - 10, y = 990 + rnd(k + 21) * 260, sw = Math.sin(t * 1.4 + x * .01) * 8; s += `<path d="M${x},${Y(y)} q${sw},-40 ${sw * 1.4},-70" stroke="#8a6a4a" stroke-width="3" fill="none"/><ellipse cx="${x + sw * 1.4}" cy="${Y(y) - 76}" rx="5" ry="12" fill="#c8a06a"/>`; }
  return s;
};
SETS.wheatfield2 = SETS.wheatfield;
SETS.library = function (t) { // an old library: tall arched window with moonlight, a lectern with an open book, dust in the beam
  let s = wallJ('#2e1838') + `<path d="M380,${Y(900)} L380,${Y(500)} Q540,${Y(320)} 700,${Y(500)} L700,${Y(900)}Z" fill="#4a3a70"/><line x1="540" y1="${Y(400)}" x2="540" y2="${Y(900)}" stroke="#2e1838" stroke-width="8"/><line x1="380" y1="${Y(650)}" x2="700" y2="${Y(650)}" stroke="#2e1838" stroke-width="8"/>`;
  s += `<path d="M390,${Y(900)} L700,${Y(900)} L900,${Y(1300)} L250,${Y(1300)}Z" fill="#c8c4e8" opacity=".08"/>`;
  for (let k = 0; k < 14; k++) s += `<circle cx="${420 + rnd(k + 60) * 340 + Math.sin(t + k) * 10}" cy="${Y(920 + rnd(k + 61) * 300)}" r="2" fill="#fff" opacity="${.3 + .4 * Math.sin(t * 2 + k)}"/>`;
  [[-40, 0], [800, 0]].forEach(([x]) => { for (let r = 0; r < 6; r++) s += `<rect x="${x}" y="${Y(420 + r * 100)}" width="320" height="8" fill="#5a3a2a"/>${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(b => `<rect x="${x + 10 + b * 30}" y="${Y(420 + r * 100) - 70}" width="24" height="70" fill="${['#6a3a4a', '#4a3a6a', '#7a5a3a', '#5a2a3a'][(b + r) % 4]}"/>`).join('')}`; });
  return s + floorJ(1060, '#3a2230', '#1a0a20');
};
SETS.orbits = function (t) { return wallJ('#14081f') + starsJ(t, 110, 0, 1080, 200, 1500, 40); };
SETS.orbits2 = SETS.orbits; SETS.jupiter = SETS.orbits;
SETS.railway = function (t, cam = 0) { // a valley at dusk: layered hills, two parallel tracks on embankments
  let s = `<rect x="-60" y="${Y(-200)}" width="1200" height="2600" fill="#4a2a5e"/><rect x="-60" y="${Y(500)}" width="1200" height="400" fill="#e9786a" opacity=".35" filter="url(#blur20)"/>` + starsJ(t, 30, 0, 1080, 0, 500, 70);
  const off1 = -(cam * 40) % 600, off2 = -(cam * 120) % 400;
  s += `<path d="M${-660 + off1 % 600},${Y(820)} ${Array.from({ length: 8 }, (_, k) => `Q${-510 + off1 % 600 + k * 300},${Y(700)} ${-360 + off1 % 600 + k * 300},${Y(820)}`).join(' ')} L1800,${Y(1950)} L-660,${Y(1950)}Z" fill="#6a3a6e"/>`;
  s += `<path d="M${-660 + off2 % 400},${Y(880)} ${Array.from({ length: 10 }, (_, k) => `Q${-560 + off2 % 400 + k * 200},${Y(820)} ${-460 + off2 % 400 + k * 200},${Y(880)}`).join(' ')} L1800,${Y(1950)} L-660,${Y(1950)}Z" fill="#54306a"/>`;
  s += `<rect x="-60" y="${Y(915)}" width="1200" height="8" fill="#2a1630"/><rect x="-60" y="${Y(940)}" width="1200" height="400" fill="#3a2048"/><rect x="-60" y="${Y(1075)}" width="1200" height="10" fill="#1a0a20"/>`;
  for (let k = 0; k < 14; k++) s += `<rect x="${((k * 90 - cam * 300) % 1260 + 1260) % 1260 - 90}" y="${Y(1080)}" width="40" height="10" fill="#5a3a40"/>`;
  return s;
};
SETS.railway2 = function (t) { return SETS.railway(t, t); };
SETS.desk = function (t) { // a desk at night: lamp, scattered papers, a tipped coffee cup, a cracked phone
  let s = wallJ('#2a1638') + `<rect x="680" y="${Y(420)}" width="260" height="320" fill="#3a2a58"/>` + starsJ(t, 14, 690, 930, 430, 730, 90) + `<rect x="680" y="${Y(420)}" width="260" height="320" fill="none" stroke="#1a0a20" stroke-width="10"/>`;
  s += `<rect x="-60" y="${Y(900)}" width="1200" height="40" fill="#6a3a3a"/><rect x="-60" y="${Y(940)}" width="1200" height="1200" fill="#3a1e2e"/>`;
  s += `<path d="M180,${Y(900)} L200,${Y(700)} L280,${Y(640)}" stroke="#1a0a20" stroke-width="10" fill="none"/><path d="M250,${Y(620)} l90,30 l-30,50Z" fill="#8c3f5e"/>` + glowJ(310, 690, 10, '#ffd9a0', .8);
  return s;
};
SETS.recordshop = function (t) { // a record shop: crates of sleeves, posters, a counter turntable
  let s = wallJ('#3a1e40');
  for (let k = 0; k < 4; k++) s += `<rect x="${60 + k * 250}" y="${Y(420)}" width="180" height="180" fill="${['#e9786a', '#5a2a8a', '#ffc79a', '#8c3f5e'][k]}" opacity=".7"/><circle cx="${150 + k * 250}" cy="${Y(510)}" r="50" fill="${INK}" opacity=".5"/>`;
  s += floorJ(1000, '#5a3040', '#2a1424') + `<rect x="-60" y="${Y(960)}" width="1200" height="40" fill="#6a3a3a"/>`;
  for (let c = 0; c < 3; c++) { s += `<rect x="${40 + c * 150}" y="${Y(1060)}" width="130" height="90" fill="#8a5a3a"/>`; for (let k = 0; k < 6; k++) s += `<rect x="${48 + c * 150 + k * 20}" y="${Y(1010 + (k % 2) * 6)}" width="14" height="56" fill="${['#e9786a', '#f4ead8', '#5a2a8a', '#ffc79a'][(k + c) % 4]}"/>`; }
  return s;
};
SETS.leosky = function (t) { return wallJ('#160a28') + starsJ(t, 120, 0, 1080, 150, 1500, 110); };
SETS.river = function (t) { // a river bank at night: water with moon streaks, reeds, a lantern on a post
  let s = wallJ('#1e0e34') + starsJ(t, 60, 0, 1080, 0, 760, 130) + glowJ(780, 520, 40, '#f4f0e0', .85);
  s += `<rect x="-60" y="${Y(780)}" width="1200" height="320" fill="#3a2860"/>`;
  for (let k = 0; k < 9; k++) s += `<rect x="${740 + Math.sin(t * 2 + k) * 20}" y="${Y(800 + k * 30)}" width="${80 - k * 6}" height="5" fill="#f4f0e0" opacity=".4"/><path d="M${((k * 160 + t * 30) % 1200) - 60},${Y(830 + k * 28)} q30,-6 60,0" stroke="#8a7ab0" stroke-width="3" fill="none" opacity=".5"/>`;
  s += `<path d="M-60,${Y(1100)} Q540,${Y(1060)} 1140,${Y(1100)} L1140,${Y(1950)} L-60,${Y(1950)}Z" fill="#3a2a3a"/>`;
  for (let k = 0; k < 12; k++) s += `<path d="M${40 + k * 14},${Y(1100)} q${6 + Math.sin(t + k) * 4},-60 -4,-${100 + (k % 3) * 30}" stroke="#2a1630" stroke-width="5" fill="none"/>`;
  return s + `<rect x="960" y="${Y(900)}" width="12" height="200" fill="#2a1630"/>` + glowJ(966, 890, 14, '#ffd28a', .9);
};
// ---------- scenes ----------
var SCENES = {
  hook(u, D, t) { // two small figures in the wheat look up; a glowing dot draws a loop across the sky
    const p = cl(u / (D * .9)), [dx, dy] = loopDot(540, 780, p);
    return `<path d="${loopPath(540, 780, p)}" stroke="${C.gold2}" stroke-width="5" fill="none" opacity=".9" filter="url(#glow)"/><circle cx="${dx}" cy="${dy}" r="12" fill="#fff" filter="url(#glow)"/>` + woman(440, Y(900), .6, { la: 20, ra: 130, look: -14 }, t) + man(600, Y(900), .62, { la: 20, ra: 20, look: -14 }, t, { flip: true });
  },
  myth1(u, D, t) { // at the lectern she reads an old book: a planet drawn walking backward; a MYTH stamp lands
    const p = cl(u / 1.2);
    return `<path d="M480,${Y(1100)} L600,${Y(1100)} L570,${Y(900)} L510,${Y(900)}Z" fill="#5a3a2a"/><path d="M420,${Y(900)} L540,${Y(880)} L660,${Y(900)} L640,${Y(830)} L540,${Y(812)} L440,${Y(830)}Z" fill="#f4ead8"/><line x1="540" y1="${Y(812)}" x2="540" y2="${Y(880)}" stroke="#c8b8a0" stroke-width="2"/>` +
      `<circle cx="${600 - 30 * p}" cy="${Y(850)}" r="12" fill="#c88a6a"/><path d="M630,${Y(850)} l-18,-8 l0,16Z" fill="#c88a6a" transform="rotate(180 620 ${Y(850)})"/>` + woman(300, Y(840), .84, { la: 30, ra: 100, look: 8 }, t) + stamp(800, 760, 'myth', (u - 1.6) / .4);
  },
  fact1(u, D, t) { // the orbit diagram: Sun in the middle, Earth and Jupiter both circling the same way; a FACT stamp
    const a = t * .9; let s = `<circle cx="540" cy="${Y(880)}" r="160" fill="none" stroke="#c8c4e8" stroke-width="2" opacity=".35"/><circle cx="540" cy="${Y(880)}" r="340" fill="none" stroke="#c8c4e8" stroke-width="2" opacity=".35"/>` + glowJ(540, 880, 44, '#ffc79a');
    const ex = 540 + Math.cos(a) * 160, ey = Y(880) + Math.sin(a) * 160, jx = 540 + Math.cos(a * .35 + 1) * 340, jy = Y(880) + Math.sin(a * .35 + 1) * 340;
    s += `<circle cx="${ex}" cy="${ey}" r="16" fill="#6aa0d8"/>` + jup(jx, jy + LIFT, 30);
    [[160, a], [340, a * .35 + 1]].forEach(([r, b]) => s += `<path d="M${540 + Math.cos(b + .35) * r},${Y(880) + Math.sin(b + .35) * r} l${-Math.sin(b + .35) * 22 - Math.cos(b + .35) * 10},${Math.cos(b + .35) * 22 - Math.sin(b + .35) * 10} M${540 + Math.cos(b + .35) * r},${Y(880) + Math.sin(b + .35) * r} l${-Math.sin(b + .35) * 22 + Math.cos(b + .35) * 10},${Math.cos(b + .35) * 22 + Math.sin(b + .35) * 10}" stroke="${C.gold2}" stroke-width="4" stroke-linecap="round"/>`);
    return s + stamp(860, 1220, 'fact', (u - 1.4) / .4);
  },
  trains(u, D, t) { // two trains cross the valley the same way: the near one fast, the far one slow
    return train(-300 + u * 60, 915, 3, .55, '#8c3f5e') + train(-700 + u * 260, 1075, 4, .9, '#5a2a8a') + `<circle cx="${-700 + u * 260 + 230 * .9 * 2 + 60}" cy="${Y(1030)}" r="12" fill="#f2c87a"/>`;
  },
  pass(u, D, t) { // the camera rides the fast train: the slow train drifts backward past the window
    return train(500 - u * 120, 915, 3, .55, '#8c3f5e') + train(80, 1075, 4, .9, '#5a2a8a') + `<circle cx="${80 + 230 * .9 * 2 + 60}" cy="${Y(1030)}" r="12" fill="#f2c87a"/>` +
      `<path d="M${520 - u * 120},${Y(800)} l-60,0 m20,-16 l-20,16 l20,16" stroke="${C.rose}" stroke-width="5" fill="none" opacity="${cl(u - .5)}"/>`;
  },
  earth(u, D, t) { // Earth overtakes Jupiter on the inner orbit; the sight line pins Jupiter on the star band, and the pin slides back
    const p = u / D, ae = -1.1 + 1.6 * p, aj = -.35 + .35 * p, R = 600;
    const ex = 540 + Math.cos(ae) * 170, ey = Y(1000) + Math.sin(ae) * 170, jx = 540 + Math.cos(aj) * 330, jy = Y(1000) + Math.sin(aj) * 330;
    let dx = jx - ex, dy = jy - ey; const L = Math.hypot(dx, dy); dx /= L; dy /= L;
    const bx = ex - 540, by = ey - Y(1000), b = bx * dx + by * dy, c = bx * bx + by * by - R * R, k = -b + Math.sqrt(b * b - c), px = ex + dx * k, py = ey + dy * k;
    let s = `<circle cx="540" cy="${Y(1000)}" r="${R}" fill="none" stroke="${C.gold}" stroke-width="2" stroke-dasharray="4 10" opacity=".6"/><circle cx="540" cy="${Y(1000)}" r="170" fill="none" stroke="#c8c4e8" stroke-width="2" opacity=".3"/><circle cx="540" cy="${Y(1000)}" r="330" fill="none" stroke="#c8c4e8" stroke-width="2" opacity=".3"/>` + glowJ(540, 1000, 36, '#ffc79a');
    s += `<line x1="${ex}" y1="${ey}" x2="${px}" y2="${py}" stroke="${C.gold2}" stroke-width="2" opacity=".7"/><circle cx="${ex}" cy="${ey}" r="14" fill="#6aa0d8"/>` + jup(jx, jy + LIFT, 24) + `<circle cx="${px}" cy="${py}" r="12" fill="#fff" filter="url(#glow)"/>`;
    return s;
  },
  twist(u, D, t) { // Jupiter swells close and bright, a little Earth far below with a short distance line
    const z = eo(u / D);
    return jup(540, 760, 160 + 90 * z, 1) + `<circle cx="540" cy="${Y(1260)}" r="12" fill="#6aa0d8"/><line x1="540" y1="${Y(1240)}" x2="540" y2="${Y(1020 + 60 * z)}" stroke="${C.gold2}" stroke-width="3" stroke-dasharray="8 8"/>`;
  },
  myth2(u, D, t) { // the messy desk: papers fly, the cup tips, the phone cracks; MYTH stamp
    const p = eo(u / 1.2); let s = '';
    for (let k = 0; k < 5; k++) s += `<rect x="${380 + k * 70 + p * (k - 2) * 40}" y="${Y(880 - p * (60 + k * 20))}" width="90" height="110" fill="#f4ead8" transform="rotate(${(k - 2) * 12 * p} ${420 + k * 70} ${Y(840)})"/>`;
    s += `<g transform="rotate(${-80 * p} 760 ${Y(890)})"><rect x="730" y="${Y(830)}" width="60" height="60" rx="6" fill="#e9786a"/></g><path d="M760,${Y(895)} q60,10 120,0" stroke="#6a3a2a" stroke-width="8" opacity="${p}"/>`;
    s += `<rect x="560" y="${Y(880)}" width="70" height="20" rx="4" fill="${INK}"/><path d="M580,${Y(882)} l10,8 l10,-6 l12,8" stroke="#fff" stroke-width="2" fill="none" opacity="${p}"/>`;
    return s + stamp(540, 1180, 'myth', (u - 1.2) / .4);
  },
  fact2(u, D, t) { // in the record shop she lifts the needle and plays a song again, the record turning back; FACT stamp
    const r = -t * 120;
    return woman(300, Y(800), .84, { la: 30, ra: 100, look: 8 }, t) + `<rect x="480" y="${Y(900)}" width="300" height="60" rx="8" fill="#4a2a3a"/><g transform="rotate(${r} 610 ${Y(880)})"><ellipse cx="610" cy="${Y(880)}" rx="110" ry="30" fill="${INK}"/><ellipse cx="610" cy="${Y(880)}" rx="30" ry="8" fill="${C.rose}"/></g>` +
      `<path d="M740,${Y(860)} L720,${Y(830)} L650,${Y(874)}" stroke="#c8c4e8" stroke-width="5" fill="none"/><path d="M700,${Y(780)} a60,40 0 1 0 -120,0" stroke="${C.gold2}" stroke-width="4" fill="none"/><path d="M580,${Y(780)} l-10,-18 m10,18 l18,-8" stroke="${C.gold2}" stroke-width="4" stroke-linecap="round"/>` + stamp(860, 640, 'fact', (u - 1.6) / .4);
  },
  date(u, D, t) { // the Leo constellation draws itself; Jupiter shines near its tail and draws a short curl backward
    const pts = [[300, 760], [380, 690], [470, 700], [520, 780], [470, 840], [640, 880], [800, 860], [860, 940], [700, 960], [520, 940], [470, 840]];
    const p = cl(u / (D * .6)), n = Math.floor(p * (pts.length - 1)); let s = '';
    for (let k = 0; k < n; k++) s += `<line x1="${pts[k][0]}" y1="${Y(pts[k][1])}" x2="${pts[k + 1][0]}" y2="${Y(pts[k + 1][1])}" stroke="${C.gold2}" stroke-width="2" opacity=".7"/>`;
    pts.forEach(([x, y]) => s += `<circle cx="${x}" cy="${Y(y)}" r="5" fill="#fff" filter="url(#glow)"/>`);
    const q = cl((u - D * .5) / (D * .4));
    s += jup(860, 790, 20) + `<path d="${loopPath(860, 790, .3 + .25 * q, .45)}" stroke="${C.gold2}" stroke-width="3" fill="none" opacity="${q}" transform="translate(${-860 * .0} 0)"/>`;
    return s + `<text x="540" y="${Y(1130)}" text-anchor="middle" font-family="Jost" font-weight="700" font-size="34" letter-spacing="6" fill="${C.cream}" opacity="${cl((u - 1) / .6)}">DEC 13 → MID-APRIL</text>`;
  },
  feel(u, D, t) { // a paper boat she once let go drifts back along the river and stops at her feet
    const p = eo(u / (D * .8)), bx = lerp(820, 470, p), by = lerp(830, 1060, p);
    return woman(380, Y(860), .86, { la: 20 + 40 * cl((u - D * .7) / .5), ra: 20, look: 8 }, t) + `<g transform="translate(${bx},${Y(by)}) scale(${.6 + .5 * p})"><path d="M-50,0 L50,0 L30,22 L-30,22Z" fill="#f4ead8"/><path d="M-10,0 L0,-44 L26,0Z" fill="#f4ead8"/></g>`;
  },
  cta(u, D, t) { return SCENES.hook(u, D, t); },
};
