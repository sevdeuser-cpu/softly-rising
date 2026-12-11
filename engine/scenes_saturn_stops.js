// Scenes for 055 "Saturn Stops Walking Backwards" (2026-12-11). Pillar 3, S2 countdown. Saturn stations direct in Aries 7.5° on Dec 11 after
// a retrograde that began Jul 28 (ephem, ~137 days). Whole-sign houses: Cancer 10th, Libra 7th, Capricorn 4th (Saturn rules Capricorn).
// §4d new places only: Saturn in deep space, a hall of grandfather clocks, an office tower at night, a brass nameplate door, a lake pier,
// a ram on a cliff, an old stone farmhouse, an old door lock close-up, an outdoor stone staircase. Y(v) = screen y -> drawing y.
var Y = v => v - LIFT;
var INK = '#24103a';
function wallS(c) { return `<rect x="-60" y="${Y(-200)}" width="1200" height="2600" fill="${c}"/>`; }
function floorS(y, c1, c2) { const id = 'sf' + Math.round(y) + c1.slice(1, 4); return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs><rect x="-60" y="${Y(y)}" width="1200" height="1400" fill="url(#${id})"/>`; }
function glowS(x, y, r, c, a = 1) { return `<circle cx="${x}" cy="${Y(y)}" r="${r * 3.2}" fill="${c}" opacity="${.16 * a}" filter="url(#blur20)"/><circle cx="${x}" cy="${Y(y)}" r="${r}" fill="${c}" opacity="${a}"/>`; }
function starsS(t, n, y0, y1, seed = 0) { let s = ''; for (let k = 0; k < n; k++) s += `<circle cx="${rnd(k + seed) * 1080}" cy="${Y(y0 + rnd(k + seed + 300) * (y1 - y0))}" r="${1 + rnd(k + seed + 7) * 2}" fill="#fff" opacity="${.3 + .6 * Math.abs(Math.sin(t * 1.2 + k))}"/>`; return s; }
function saturn(x, y, r, tilt = -18, a = 1) {
  const ring = (sw) => [[2.2, .5, .22, '#e8c89a', .85], [1.75, .38, .1, '#c8a07a', .7]].map(([rx, ry, w, c, o]) => `<path d="M${-r * rx},0 A${r * rx},${r * ry} 0 0 ${sw} ${r * rx},0" fill="none" stroke="${c}" stroke-width="${r * w}" opacity="${o}"/>`).join('');
  return `<g transform="translate(${x},${Y(y)}) rotate(${tilt})" opacity="${a}"><circle r="${r * 2.6}" fill="#ffd9a0" opacity=".08" filter="url(#blur20)"/>${ring(1)}<circle r="${r}" fill="#e8c08a"/><path d="M${-r * .97},${-r * .2} Q0,${-r * .35} ${r * .97},${-r * .2}" stroke="#c89a6a" stroke-width="${r * .14}" fill="none" opacity=".7"/><path d="M${-r * .95},${r * .25} Q0,${r * .1} ${r * .95},${r * .25}" stroke="#d8aa7a" stroke-width="${r * .1}" fill="none"/>${ring(0)}</g>`;
}
// ---------- places ----------
SETS.ringspace = function (t) { return wallS('#160a2a') + `<path d="M-60,${Y(1700)} Q540,${Y(1000)} 1140,${Y(500)}" stroke="#6a4aa0" stroke-width="220" fill="none" opacity=".16" filter="url(#blur20)"/>` + starsS(t, 150, 0, 1900, 200); };
SETS.ringspace2 = SETS.ringspace;
SETS.clockhall = function (t) { // a long hall of grandfather clocks on both sides, a checkered floor
  let s = wallS('#3a2244') + `<path d="M-60,${Y(1900)} L1140,${Y(1900)} L700,${Y(1000)} L380,${Y(1000)}Z" fill="#5a3a5a"/>`;
  for (let k = 0; k < 8; k++) s += `<line x1="${380 - k * 70}" y1="${Y(1000 + k * 60)}" x2="${700 + k * 70}" y2="${Y(1000 + k * 60)}" stroke="#7a5a7a" stroke-width="3" opacity=".6"/>`;
  [[90, 1], [990, -1]].forEach(([x, d]) => { for (let k = 2; k >= 0; k--) { const xx = x + d * k * 110, sc = 1 - k * .2, y = 1000 + (2 - k) * 60; s += `<g transform="translate(${xx},${Y(y)}) scale(${sc})"><rect x="-50" y="-420" width="100" height="420" fill="#6a3e3a"/><circle cy="-340" r="40" fill="#f4ead8"/><rect x="-26" y="-250" width="52" height="200" fill="#2a1420"/><circle cy="${-120 + Math.sin(t * 3 + k) * 6}" cx="${Math.sin(t * 3 + k) * 16}" r="12" fill="${C.gold}"/></g>`; } });
  return s;
};
SETS.tower = function (t) { // an office tower at night: a grid of dark windows, a glass elevator on the outside
  let s = starsS(t, 40, 0, 600, 210) + `<rect x="280" y="${Y(520)}" width="520" height="860" fill="#2e1e46"/>`;
  for (let r = 0; r < 10; r++) for (let c = 0; c < 6; c++) s += `<rect x="${300 + c * 84}" y="${Y(545 + r * 80)}" width="62" height="44" fill="${rnd(r * 6 + c + 5) > .82 ? '#ffd9a0' : '#3e2e5e'}" opacity=".7"/>`;
  s += `<rect x="810" y="${Y(520)}" width="10" height="860" fill="#5a4a7a"/>`;
  return s + floorS(1380, '#3a2844', C.sky0);
};
SETS.nameplate = function (t) { return wallS('#4a2e44') + `<rect x="320" y="${Y(460)}" width="440" height="760" fill="#6a3e3a"/><rect x="340" y="${Y(480)}" width="400" height="720" fill="none" stroke="#5a2e2a" stroke-width="8"/><circle cx="700" cy="${Y(880)}" r="16" fill="${C.gold}"/>` + floorS(1220, '#5a3a4a', C.sky0); };
SETS.pier = function (t) { // a long wooden pier into a still lake at dusk, a lamp at the end
  let s = `<rect x="-60" y="${Y(-200)}" width="1200" height="2400" fill="url(#sk)"/>` + glowS(300, 900, 40, '#ffc79a', .7) + `<rect x="-60" y="${Y(940)}" width="1200" height="1000" fill="#3e2e60"/>`;
  for (let k = 0; k < 8; k++) s += `<path d="M${(k * 160 + t * 12) % 1200 - 60},${Y(980 + k * 40)} q40,-5 80,0" stroke="#ffc79a" stroke-width="2" fill="none" opacity=".3"/>`;
  s += `<path d="M380,${Y(1950)} L500,${Y(960)} L600,${Y(960)} L800,${Y(1950)}Z" fill="#7a5a4a"/>${[0, 1, 2, 3, 4, 5, 6].map(k => `<line x1="${490 - k * 18}" y1="${Y(1000 + k * 120)}" x2="${610 + k * 30}" y2="${Y(1000 + k * 120)}" stroke="#5a3e32" stroke-width="3"/>`).join('')}`;
  s += `<rect x="596" y="${Y(780)}" width="8" height="180" fill="#3a2a2a"/>${glowS(600, 770, 12, '#ffe2a0', .9)}`;
  return s;
};
SETS.pier2 = SETS.pier;
SETS.ramcliff = function (t) { // a rocky cliff edge at night, the red planet Mars-like glow absent: just a ram's silhouette and a big sky
  let s = starsS(t, 100, 0, 1100, 230) + `<path d="M-60,${Y(1060)} L380,${Y(1000)} L520,${Y(1040)} L640,${Y(980)} L700,${Y(1100)} L700,${Y(1950)} L-60,${Y(1950)}Z" fill="#2a1638"/><rect x="700" y="${Y(1100)}" width="500" height="900" fill="#1a0a2e"/>`;
  return s;
};
SETS.stonehouse = function (t) { // an old stone farmhouse at night in a valley, smoke from the chimney
  let s = starsS(t, 60, 0, 700, 240) + `<path d="M-60,${Y(900)} Q300,${Y(760)} 600,${Y(880)} T1140,${Y(820)} L1140,${Y(1950)} L-60,${Y(1950)}Z" fill="#3a2a4e"/>`;
  s += `<rect x="300" y="${Y(780)}" width="480" height="300" fill="#8a7a8a"/>`;
  for (let k = 0; k < 30; k++) s += `<rect x="${305 + (k % 8) * 60}" y="${Y(790 + Math.floor(k / 8) * 72)}" width="54" height="66" rx="8" fill="#7a6a7a" opacity=".7"/>`;
  s += `<path d="M270,${Y(790)} L540,${Y(620)} L810,${Y(790)}Z" fill="#4a2e3e"/><rect x="680" y="${Y(640)}" width="40" height="90" fill="#6a5a6a"/>`;
  for (let k = 0; k < 3; k++) { const p = (t * .25 + k / 3) % 1; s += `<circle cx="${700 + p * 60}" cy="${Y(620 - p * 200)}" r="${16 + p * 26}" fill="#c8c4d8" opacity="${.35 * (1 - p)}"/>`; }
  return s + floorS(1080, '#4a3a50', C.sky0);
};
SETS.oldlock = function (t) { return wallS('#5a3a36') + `<rect x="-60" y="${Y(300)}" width="1200" height="1300" fill="#7a4e3e"/>${[0, 1, 2, 3, 4].map(k => `<line x1="${-60 + k * 280}" y1="${Y(300)}" x2="${-60 + k * 280}" y2="${Y(1600)}" stroke="#5a3a2e" stroke-width="10"/>`).join('')}<rect x="380" y="${Y(720)}" width="320" height="400" rx="30" fill="#2a1a1a"/><rect x="400" y="${Y(740)}" width="280" height="360" rx="20" fill="#b8862a"/>`; };
SETS.stairs = function (t) { // an outdoor stone staircase climbing a hillside into the night
  let s = starsS(t, 80, 0, 900, 260) + `<path d="M-60,${Y(1950)} L-60,${Y(900)} Q540,${Y(700)} 1140,${Y(900)} L1140,${Y(1950)}Z" fill="#3a2a4a"/>`;
  for (let k = 0; k < 10; k++) { const y = 1300 - k * 52, w = 500 - k * 34; s += `<rect x="${540 - w / 2}" y="${Y(y)}" width="${w}" height="52" fill="${k % 2 ? '#8a7a8a' : '#7a6a7a'}"/>`; }
  return s;
};
// ---------- scenes ----------
var SCENES = {
  hook(u, D, t) { // Saturn drifts backward along its loop, slows, and stops; a gold trail shows the loop it walked
    const p = cl(u / (D * .85)), x = 540 + 200 * Math.sin(p * Math.PI * .9), y = 880 + 60 * Math.sin(p * Math.PI * 1.8);
    let tr = `M${540},${Y(880)}`; for (let k = 1; k <= 30; k++) { const q = p * k / 30; tr += ` L${540 + 200 * Math.sin(q * Math.PI * .9)},${Y(880 + 60 * Math.sin(q * Math.PI * 1.8))}`; }
    return `<path d="${tr}" stroke="${C.gold}" stroke-width="3" fill="none" stroke-dasharray="8 10" opacity=".6"/>` + saturn(x, y, 80);
  },
  info(u, D, t) { // in the clock hall, every pendulum swings, and the man walking through starts to move faster
    const w = eo(u / D);
    return man(lerp(470, 560, w), Y(lerp(820, 760, w)), lerp(.8, .55, w), { la: 25 * Math.sin(u * 8), ra: -25 * Math.sin(u * 8), look: 0 }, t) + `<text x="540" y="${Y(540)}" text-anchor="middle" font-family="Cinzel" font-weight="700" font-size="56" fill="${C.gold2}" filter="url(#glow)" opacity="${cl((u - .4) / .5)}">♄ → ♈&#xFE0E;</text>`;
  },
  can(u, D, t) { // the glass elevator rides up the tower; one window on the top floor lights
    const e = eo(u / D);
    return `<rect x="790" y="${Y(1300 - 740 * e)}" width="50" height="70" rx="6" fill="#a0d6ff" opacity=".8"/>` + `<rect x="300" y="${Y(545)}" width="62" height="44" fill="#ffe2a0" opacity="${e}"/><rect x="260" y="${Y(515)}" width="142" height="104" fill="#ffe2a0" opacity="${.2 * e}" filter="url(#blur20)"/>`;
  },
  can2(u, D, t) { // a brass nameplate on the door fills in; she stands back and looks at it
    const p = cl((u - .5) / 1.2);
    return `<rect x="420" y="${Y(640)}" width="240" height="70" rx="6" fill="${C.gold}" opacity=".9"/><text x="540" y="${Y(688)}" text-anchor="middle" font-family="Cinzel" font-weight="700" font-size="34" fill="${INK}" opacity="${p}">${'YOU'.slice(0, Math.ceil(3 * p))}</text>` + woman(170, Y(990), .9, { la: 20, ra: 30, look: 6 }, t);
  },
  lib(u, D, t) { // on the pier he walks toward her and stops hesitating mid-step
    const w = eo(u / (D * .8));
    return woman(560, Y(800), .62, { la: 15, ra: 20, look: 0 }, t) + man(lerp(700, 610, w), Y(lerp(1060, 830, w)), lerp(.95, .64, w), { la: 20 * Math.sin(u * 7), ra: -20 * Math.sin(u * 7), look: 0 }, t);
  },
  lib2(u, D, t) { // at the lamp: they face each other; between them a ring of light and a fork in the reflection
    return woman(500, Y(800), .62, { la: 20, ra: 60, look: 6 }, t) + man(620, Y(798), .64, { la: 60, ra: 20, look: -6 }, t, { flip: true }) + `<circle cx="560" cy="${Y(1050)}" r="${30 + 6 * Math.sin(t * 3)}" fill="none" stroke="${C.gold}" stroke-width="4" opacity=".8"/>`;
  },
  twist(u, D, t) { // a ram stands on the cliff edge, horns lit; the label "Saturn is here" points at it, then a question mark appears
    let s = `<g transform="translate(560,${Y(930)})"><ellipse cx="0" cy="0" rx="90" ry="50" fill="#e8dcd0"/><circle cx="90" cy="-30" r="34" fill="#e8dcd0"/><path d="M80,-56 q40,-40 50,10 q-6,24 -26,10" stroke="${C.gold}" stroke-width="10" fill="none"/>${[-60, -20, 30, 60].map(x => `<rect x="${x}" y="30" width="12" height="70" fill="#c8bcb0"/>`).join('')}</g>`;
    s += saturn(820, 560, 40, -18, .9) + `<text x="540" y="${Y(1240)}" text-anchor="middle" font-family="Cinzel" font-weight="700" font-size="120" fill="${C.gold2}" filter="url(#glow)" opacity="${cl((u - 2.4) / .4)}">?</text>`;
    return s;
  },
  cap(u, D, t) { // the stone farmhouse: windows light one by one
    let s = ''; [[380, 880], [540, 880], [700, 880], [380, 1000], [700, 1000]].forEach(([x, y], k) => { const on = cl((u - .5 - k * .45) / .3); s += `<rect x="${x - 34}" y="${Y(y - 40)}" width="68" height="80" fill="#ffd9a0" opacity="${.15 + .8 * on}"/>` + (on > 0 ? `<rect x="${x - 60}" y="${Y(y - 70)}" width="120" height="140" fill="#ffd9a0" opacity="${.12 * on}" filter="url(#blur20)"/>` : ''); });
    return s + `<rect x="510" y="${Y(960)}" width="60" height="120" fill="#4a2e2e"/>` + woman(180, Y(950), .7, { la: 10, ra: 20, look: 6 }, t);
  },
  cap2(u, D, t) { // close-up: an old iron key turns in the lock
    const r = eio(cl((u - .8) / 1.4)) * 90;
    return `<g transform="translate(540,${Y(920)}) rotate(${r})"><circle cx="-150" cy="0" r="56" fill="none" stroke="#3a2a2a" stroke-width="22"/><rect x="-100" y="-12" width="180" height="24" fill="#3a2a2a"/><rect x="40" y="12" width="20" height="36" fill="#3a2a2a"/><rect x="70" y="12" width="14" height="26" fill="#3a2a2a"/></g><circle cx="540" cy="${Y(920)}" r="22" fill="#1a0a0a"/>`;
  },
  cap3(u, D, t) { // she takes the first step of the stone stair; that step glows
    const s1 = eo(u / 1.4);
    return `<rect x="290" y="${Y(1300)}" width="500" height="52" fill="${C.gold}" opacity="${.35 * s1}" filter="url(#blur8)"/>` + woman(540, Y(lerp(1110, 1060, s1)), .78, { la: 15, ra: 30, look: 0 }, t);
  },
  cta(u, D, t) { return SCENES.hook(u, D, t); },
};
