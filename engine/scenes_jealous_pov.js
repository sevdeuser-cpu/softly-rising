// Scenes for 056 "POV: They Laugh at Someone Else's Joke" (2026-12-12). K5, S4 POV sketch: one party, quick cuts to each sign's reaction,
// punchline last (Libra told the joke). §4d new places only: a winter wedding marquee, a light-up dance floor, a tiered cake table,
// a photo booth, a band stage, a velvet curtain corner, a cloakroom. Y(v) = screen y -> drawing y.
// "You" = the woman; your partner = the man; the someone-else = a second man drawn as a soft grey silhouette.
var Y = v => v - LIFT;
var INK = '#24103a';
function wallJ2(c) { return `<rect x="-60" y="${Y(-200)}" width="1200" height="2600" fill="${c}"/>`; }
function floorJ2(y, c1, c2) { const id = 'jp' + Math.round(y) + c1.slice(1, 4); return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs><rect x="-60" y="${Y(y)}" width="1200" height="1400" fill="url(#${id})"/>`; }
function glowJ2(x, y, r, c, a = 1) { return `<circle cx="${x}" cy="${Y(y)}" r="${r * 3.2}" fill="${c}" opacity="${.16 * a}" filter="url(#blur20)"/><circle cx="${x}" cy="${Y(y)}" r="${r}" fill="${c}" opacity="${a}"/>`; }
function other(x, y, sc, pose, t, o = {}) { return `<g opacity=".55" filter="url(#blur8)">${man(x, Y(y), sc, pose, t, o)}</g>`; }
function haha(x, y, t, n = 3, s = 40) { let r = ''; for (let k = 0; k < n; k++) { const p = (t * .8 + k / n) % 1; r += `<text x="${x + k * 30}" y="${Y(y - p * 120)}" font-family="Jost" font-weight="700" font-size="${s}" fill="${C.gold2}" opacity="${1 - p}">ha</text>`; } return r; }
// ---------- places ----------
SETS.hall = function (t) { // a winter wedding marquee: draped white canopy, fairy-light swags, round tables, snow outside the clear wall
  let s = wallJ2('#3a2448');
  for (let k = 0; k < 6; k++) s += `<path d="M${-60 + k * 220},${Y(380)} Q${50 + k * 220},${Y(520)} ${160 + k * 220},${Y(380)}" fill="#f4ead8" opacity=".12"/>` + [...Array(5)].map((_, j) => `<circle cx="${-30 + k * 220 + j * 44}" cy="${Y(410 + Math.sin(j / 4 * Math.PI) * 100)}" r="5" fill="#ffe2a0" opacity="${.5 + .5 * Math.abs(Math.sin(t * 2 + j + k))}"/>`).join('');
  s += `<rect x="-60" y="${Y(620)}" width="1200" height="380" fill="#2a1a40" opacity=".8"/>`;
  for (let k = 0; k < 30; k++) { const x = rnd(k + 5) * 1080, y = 640 + ((rnd(k + 6) * 340 + t * 40) % 340); s += `<circle cx="${x}" cy="${Y(y)}" r="3" fill="#fff" opacity=".5"/>`; }
  s += floorJ2(1000, '#5a3a5a', C.sky0);
  [[150, 1150], [930, 1180]].forEach(([x, y]) => s += `<ellipse cx="${x}" cy="${Y(y)}" rx="130" ry="30" fill="#f4ead8"/><path d="M${x - 130},${Y(y)} L${x - 120},${Y(y + 90)} L${x + 120},${Y(y + 90)} L${x + 130},${Y(y)}" fill="#e8dcd0"/>${glowJ2(x, y - 20, 7, '#ffd28a', .9)}`);
  return s;
};
SETS.hall2 = SETS.hall; SETS.hall3 = SETS.hall; SETS.hall4 = SETS.hall;
SETS.dancefloor = function (t) { // a light-up dance floor with a mirror ball
  let s = wallJ2('#24123a') + `<line x1="540" y1="${Y(300)}" x2="540" y2="${Y(420)}" stroke="#8a7a9a" stroke-width="3"/><circle cx="540" cy="${Y(470)}" r="50" fill="#c8c4d8"/>`;
  for (let k = 0; k < 8; k++) { const a = t * .8 + k * .8; s += `<line x1="540" y1="${Y(470)}" x2="${540 + Math.cos(a) * 700}" y2="${Y(470 + Math.abs(Math.sin(a)) * 700)}" stroke="#fff" stroke-width="2" opacity=".12"/>`; }
  for (let r = 0; r < 5; r++) for (let k = 0; k < 7; k++) { const on = Math.sin(t * 3 + k * 1.7 + r * 2.3) > .2; s += `<path d="M${540 + (k - 3.5) * (110 + r * 30)},${Y(1020 + r * 70)} l${110 + r * 30},0 l${12},70 l${-(134 + r * 30)},0Z" fill="${on ? ['#e9786a', '#f6d49a', '#a0d6ff', '#c8a0ff'][(k + r) % 4] : '#3a2a4a'}" opacity="${on ? .55 : .9}"/>`; }
  return s;
};
SETS.caketable = function (t) { // a long dessert table under candlelight with a four-tier cake
  let s = wallJ2('#4a2a46') + `<rect x="-60" y="${Y(980)}" width="1200" height="40" fill="#f4ead8"/><rect x="-60" y="${Y(1020)}" width="1200" height="200" fill="#e8dcd0" opacity=".9"/>`;
  [[180, 860], [260, 880]].forEach(([x, y]) => s += `<rect x="${x - 6}" y="${Y(y)}" width="12" height="${980 - y}" fill="${C.cream}"/>${glowJ2(x, y - 12, 6, '#ffd28a', .9)}`);
  return s + floorJ2(1220, '#5a3a50', C.sky0);
};
SETS.photobooth = function (t) { // a vintage photo booth: striped curtain, flash bulb, props on a stand
  let s = wallJ2('#3e2a50') + `<rect x="300" y="${Y(500)}" width="480" height="700" rx="20" fill="#a8324a"/><rect x="340" y="${Y(560)}" width="400" height="600" fill="#2a1438"/>`;
  for (let k = 0; k < 6; k++) s += `<rect x="${340 + k * 66}" y="${Y(560)}" width="33" height="600" fill="#f4ead8" opacity=".85"/>`;
  s += `<text x="540" y="${Y(540)}" text-anchor="middle" font-family="Cinzel" font-weight="700" font-size="30" fill="${C.gold2}">PHOTOS</text>` + (Math.sin(t * 2.2) > .9 ? `<rect x="-60" y="${Y(-200)}" width="1200" height="2600" fill="#fff" opacity=".25"/>` : '');
  return s + floorJ2(1200, '#4a3a5a', C.sky0);
};
SETS.bandstage = function (t) { // a small band stage: drum kit, amps, a microphone stand in a pink spotlight
  let s = wallJ2('#2a1238') + `<rect x="-60" y="${Y(1000)}" width="1200" height="60" fill="#6a3a4a"/>`;
  s += `<circle cx="830" cy="${Y(930)}" r="70" fill="#e8dcd0"/><circle cx="830" cy="${Y(930)}" r="58" fill="#c8483e"/><rect x="740" y="${Y(820)}" width="70" height="10" fill="${C.gold}"/><rect x="120" y="${Y(820)}" width="120" height="180" fill="#1a0a1a"/><circle cx="180" cy="${Y(900)}" r="40" fill="#3a2a3a"/>`;
  s += `<path d="M540,${Y(300)} L360,${Y(1000)} L720,${Y(1000)}Z" fill="#e9a0b4" opacity=".16"/>`;
  return s + floorJ2(1060, '#4a2a40', C.sky0);
};
SETS.curtain = function (t) { // a dark corner: heavy velvet curtains beside a tall frosted window
  let s = wallJ2('#2a1430') + `<rect x="560" y="${Y(420)}" width="300" height="680" fill="#3a3a6a"/>` + [...Array(20)].map((_, k) => `<circle cx="${570 + rnd(k + 300) * 280}" cy="${Y(440 + rnd(k + 301) * 640)}" r="3" fill="#fff" opacity=".5"/>`).join('');
  s += `<path d="M420,${Y(360)} Q470,${Y(760)} 440,${Y(1180)} L600,${Y(1180)} Q560,${Y(760)} 580,${Y(360)}Z" fill="#6a1a3a"/><path d="M840,${Y(360)} Q880,${Y(760)} 860,${Y(1180)} L1000,${Y(1180)} Q960,${Y(760)} 990,${Y(360)}Z" fill="#6a1a3a"/>`;
  return s + floorJ2(1180, '#3a2038', C.sky0);
};
SETS.cloakroom = function (t) { // a cloakroom: a brass rail of coats, numbered tickets, a little counter bell
  let s = wallJ2('#4a3040') + `<rect x="60" y="${Y(560)}" width="960" height="10" fill="${C.gold}"/>`;
  for (let k = 0; k < 9; k++) { const x = 110 + k * 105, c = ['#5a3a6a', '#8a5a4a', '#3a2a4a', '#6a3a3a'][k % 4]; s += `<path d="M${x},${Y(565)} l-14,14 M${x},${Y(565)} l14,14" stroke="${C.gold}" stroke-width="3"/><path d="M${x - 40},${Y(590)} Q${x},${Y(570)} ${x + 40},${Y(590)} L${x + 44},${Y(900)} L${x - 44},${Y(900)}Z" fill="${c}"/>`; }
  s += `<rect x="-60" y="${Y(980)}" width="1200" height="200" fill="#6a4a3a"/><path d="M820,${Y(980)} q24,-40 48,0Z" fill="${C.gold}"/>`;
  return s + floorJ2(1180, '#5a3a48', C.sky0);
};
// ---------- scenes ----------
var SCENES = {
  hook(u, D, t) { // your partner laughs with a grey stranger; you watch from the left with your glass
    const z = eo(u / 1.2);
    return woman(160, Y(990), .9, { la: 10, ra: 90, look: 6 }, t) + man(620, Y(990), .9, { la: 20 + 10 * Math.sin(t * 9), ra: 30, look: 6, lean: -4 * Math.sin(t * 9) }, t) + other(820, 990, .9, { la: 60, ra: 20, look: -6 }, t, { flip: true }) + haha(640, 950, t) + `<text x="300" y="${Y(950)}" font-family="Cinzel" font-size="70" fill="${C.gold2}" opacity="${z}" filter="url(#glow)">?</text>`;
  },
  ari(u, D, t) { // you march across the dance floor and plant yourself between them
    const w = eo(u / 1.4);
    return man(560, Y(820), .82, { la: 20, ra: 30, look: 6 }, t) + other(780, 820, .82, { la: 40, ra: 20, look: -6 }, t, { flip: true }) + woman(lerp(120, 670, w), Y(818), .84, { la: 30 * Math.sin(u * 10) * (1 - w) + 120 * w, ra: -30 * Math.sin(u * 10) * (1 - w), look: -4 }, t);
  },
  tau(u, D, t) { // you stand at the cake, calm, as tier after tier disappears
    const left = 4 - Math.floor(cl(u / (D * .8)) * 4); let s = '';
    for (let k = 0; k < left; k++) s += `<rect x="${640 - (150 - k * 30)}" y="${Y(980 - (k + 1) * 80)}" width="${2 * (150 - k * 30)}" height="80" rx="6" fill="${k % 2 ? '#f4ead8' : '#f6d4dc'}"/>`;
    return s + woman(330, Y(1000), .92, { la: 20, ra: 110, look: 6 }, t) + `<text x="900" y="${Y(700)}" text-anchor="middle" font-family="Jost" font-size="30" fill="${C.cream}" opacity=".8">noted.</text>`;
  },
  gem(u, D, t) { // in the photo booth you and a grey friend pull faces; the flash pops; "haha" floats up
    return woman(470, Y(820), .82, { la: 120, ra: 120, look: 4 }, t) + other(620, 820, .82, { la: 120, ra: 40, look: -4 }, t, { flip: true }) + haha(500, 780, t, 4, 46);
  },
  leo(u, D, t) { // you grab the mic in the spotlight; little hearts and stars rise from the crowd
    let s = `<line x1="560" y1="${Y(880)}" x2="560" y2="${Y(1000)}" stroke="#c8c4d8" stroke-width="5"/>`;
    for (let k = 0; k < 6; k++) { const p = (t * .6 + k / 6) % 1; s += heart(180 + k * 150, Y(1220 - p * 260), 1.2, C.rose, 1 - p); }
    return s + woman(520, Y(760), .95, { la: 160, ra: 40, look: 0 }, t);
  },
  sco(u, D, t) { // you stand half behind the curtain; a dossier card with a name line slides into view
    const c = eo((u - .9) / .8);
    return woman(500, Y(860), .9, { la: 10, ra: 20, look: 6 }, t) + `<g transform="translate(${lerp(1100, 780, c)},${Y(720)}) rotate(4)"><rect x="-120" y="-80" width="240" height="160" fill="#f4ead8"/><text x="-100" y="-40" font-family="Space Mono" font-size="20" fill="${INK}">NAME: ██████</text><text x="-100" y="-10" font-family="Space Mono" font-size="20" fill="${INK}">JOB:  ███</text><text x="-100" y="20" font-family="Space Mono" font-size="20" fill="${INK}">EX:   ████</text></g>`;
  },
  twist(u, D, t) { // the party blurs; only you stay sharp, very still
    return `<g opacity=".4" filter="url(#blur8)">${man(700, Y(840), .85, { la: 20, ra: 30, look: 6 }, t)}${man(860, Y(840), .85, { la: 40, ra: 20, look: -6 }, t, { flip: true })}</g>` + woman(320, Y(820), .95, { la: 10, ra: 10, look: 0 }, t) + `<circle cx="372" cy="${Y(860)}" r="${20 + 8 * Math.sin(t * 4)}" fill="none" stroke="${C.rose}" stroke-width="3" opacity=".7"/>`;
  },
  can(u, D, t) { // at the cloakroom you slip your coat on and look back over your shoulder
    const c = eo(u / 1.6);
    return woman(540, Y(860), .9, { la: 20, ra: 20, look: -6 }, t) + `<path d="M${505},${Y(900)} L${575},${Y(900)} L${590},${Y(900 + 170 * c)} L${490},${Y(900 + 170 * c)}Z" fill="#8a5a4a" opacity="${c}"/>`;
  },
  punch(u, D, t) { // reveal: back in the marquee, the person telling the joke was you; everyone laughs at your line
    const r = eo(u / .8);
    return woman(540, Y(820), .92, { la: 130, ra: 40, look: 0 }, t) + man(300, Y(840), .86, { la: 30, ra: 30, look: 6, lean: -4 * Math.sin(t * 9) }, t) + other(780, 840, .86, { la: 30, ra: 30, look: -6 }, t, { flip: true }) + haha(300, 800, t) + haha(760, 800, t + .4) + `<text x="540" y="${Y(700)}" text-anchor="middle" font-family="Cinzel" font-size="64" fill="${C.gold2}" opacity="${r}" filter="url(#glow)">♎&#xFE0E;</text>`;
  },
  cta(u, D, t) { return SCENES.hook(u, D, t); },
};
