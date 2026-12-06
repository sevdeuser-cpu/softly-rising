// Scenes for "Mark 12.12" (045) — reference-reel adaptation (user 2026-12-06: "draw it like this, a separate drawing for each topic").
// Flat vector storybook: small figures in a wide snowy world, quiet camera, one topic prop per scene.
// Sky facts (tools/sky_events.py / ephem): Neptune stations direct 2026-12-12 21:00 UTC, Jupiter stations retrograde in Leo
// 2026-12-13 00:00 UTC, Geminids peak 13–14 Dec, solstice 21 Dec 20:49 UTC, full moon 24 Dec 01:28 UTC near perigee (supermoon).
// Screen coordinates: everything inside a scene sits under translate(0,LIFT), so Y(v) turns a screen y into a drawing y.
var Y = v => v - LIFT;
var SNOW = '#efe8f8', SNOW2 = '#cfc2e6';
function flakes(t, n = 60, top = 0) {
  let s = '';
  for (let k = 0; k < n; k++) { const sp = 30 + rnd(k) * 50, x = (rnd(k + 3) * 1100 + Math.sin(t * .7 + k) * 26) % 1100, y = top + ((rnd(k + 7) * 1900 + t * sp) % 1900);
    s += `<circle cx="${x}" cy="${Y(y)}" r="${1.6 + rnd(k + 11) * 3}" fill="#fff" opacity="${.3 + rnd(k + 5) * .5}"/>`; }
  return s;
}
function pine(x, by, h, op = 1) { // screen coords: base y
  const b = Y(by); let s = `<g opacity="${op}" filter="url(#ppr)"><rect x="${x - 4}" y="${b - h * .18}" width="8" height="${h * .18}" fill="${C.m3}"/>`;
  for (let k = 0; k < 3; k++) { const w = h * (.42 - k * .1), y0 = b - h * .15 - k * h * .26, y1 = y0 - h * .4;
    s += `<path d="M${x - w},${y0} L${x},${y1} L${x + w},${y0}Z" fill="${C.m2}"/><path d="M${x - w * .55},${y0 - h * .17} L${x},${y1} L${x + w * .55},${y0 - h * .17} q${-w * .3},-8 ${-w * .55},4 q${-w * .3},-10 ${-w * .55},-4Z" fill="${SNOW}" opacity=".9"/>`; }
  return s + `</g>`;
}
function observatory(x, by, s = 1, glow = 0) {
  const b = Y(by);
  return `<g transform="translate(${x},${b}) scale(${s})" filter="url(#ppr)"><rect x="-70" y="-90" width="140" height="90" fill="#e4dcf2"/><rect x="-70" y="-90" width="40" height="90" fill="#fff" opacity=".35"/>
    <path d="M-80,-88 A80,80 0 0,1 80,-88Z" fill="#d6cbea"/><rect x="-11" y="-166" width="22" height="78" fill="${glow ? '#ffd9a0' : C.m1}"/>
    <rect x="-46" y="-62" width="20" height="24" rx="3" fill="#ffd9a0"/><rect x="26" y="-62" width="20" height="24" rx="3" fill="#ffd9a0"/>
    <path d="M-16,0 L-16,-40 A16,16 0 0,1 16,-40 L16,0Z" fill="${glow ? '#ffe2b0' : C.m2}"/>${glow ? `<circle cy="-30" r="90" fill="#ffd9a0" opacity="${.25 * glow}" filter="url(#blur20)"/>` : ''}</g>`;
}
function telescope(x, by, s = 1, ang = -32) {
  const b = Y(by);
  return `<g transform="translate(${x},${b}) scale(${s})"><g stroke="${C.m3}" stroke-width="5"><line x1="0" y1="-120" x2="-40" y2="0"/><line x1="0" y1="-120" x2="40" y2="0"/><line x1="0" y1="-120" x2="0" y2="0"/></g>
    <g transform="translate(0,-122) rotate(${ang})" filter="url(#ppr)"><rect x="-70" y="-15" width="160" height="30" rx="8" fill="${C.gold}"/><rect x="80" y="-19" width="22" height="38" rx="5" fill="#d9a85e"/><rect x="-80" y="-9" width="16" height="18" rx="3" fill="#d9a85e"/></g></g>`;
}
function lantern(x, by, s = 1, lit = 0, t = 0) {
  const b = Y(by), f = 1 + .08 * Math.sin(t * 9 + x);
  return `<g transform="translate(${x},${b}) scale(${s})">${lit > 0 ? `<circle cy="-34" r="${70 * lit * f}" fill="#ffc07a" opacity="${.35 * lit}" filter="url(#blur20)"/>` : ''}
    <g filter="url(#ppr)"><path d="M-14,-56 L14,-56 L8,-66 L-8,-66Z" fill="${C.m3}"/><rect x="-14" y="-56" width="28" height="50" rx="3" fill="${lit > 0 ? '#ffd9a0' : '#6d5a8e'}" opacity="${lit > 0 ? .55 + .45 * lit : 1}"/>
    <rect x="-14" y="-56" width="28" height="50" rx="3" fill="none" stroke="${C.m3}" stroke-width="4"/><rect x="-17" y="-8" width="34" height="8" rx="2" fill="${C.m3}"/>
    <path d="M-8,-66 Q0,-80 8,-66" stroke="${C.m3}" stroke-width="3" fill="none"/></g>${lit > 0 ? `<path transform="translate(0,-30) scale(${lit},${lit * f})" d="M0,10 C-7,2 -5,-8 0,-16 C5,-8 7,2 0,10Z" fill="#fff3d0"/>` : ''}</g>`;
}
function neptune(x, y, r, t) { // screen coords
  y = Y(y);
  let s = `<defs><radialGradient id="npg" cx=".38" cy=".34" r=".8"><stop offset="0" stop-color="#cfe0ff"/><stop offset=".55" stop-color="#7f9ff0"/><stop offset="1" stop-color="#4a5fb8"/></radialGradient>
    <clipPath id="npc"><circle cx="${x}" cy="${y}" r="${r}"/></clipPath></defs><circle cx="${x}" cy="${y}" r="${r * 1.7}" fill="#8fb0ff" opacity=".22" filter="url(#blur20)"/><circle cx="${x}" cy="${y}" r="${r}" fill="url(#npg)"/><g clip-path="url(#npc)">`;
  [[-.5, .09, .35], [-.18, .06, .25], [.12, .1, .3], [.42, .07, .22]].forEach(([dy, h, o], i) => s += `<rect x="${x - r - 40 + Math.sin(t * .3 + i) * 20}" y="${y + dy * r}" width="${r * 2.4}" height="${h * r}" rx="${h * r / 2}" fill="#fff" opacity="${o}"/>`);
  s += `<ellipse cx="${x + r * .25 + Math.sin(t * .2) * 6}" cy="${y + r * .2}" rx="${r * .2}" ry="${r * .08}" fill="#2f3f8a" opacity=".7"/></g>`;
  return s;
}
function clockFace(x, y, r, hr, op = 1) { // hr: hour-hand angle in hours (12 = straight up)
  y = Y(y); let s = `<g opacity="${op}"><circle cx="${x}" cy="${y}" r="${r * 1.3}" fill="${C.gold}" opacity=".08" filter="url(#blur20)"/><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${C.gold}" stroke-width="3"/><circle cx="${x}" cy="${y}" r="${r * .9}" fill="none" stroke="${C.gold}" stroke-width="1" opacity=".5"/>`;
  for (let k = 1; k <= 12; k++) { const a = k / 12 * Math.PI * 2; s += `<text x="${x + Math.sin(a) * r * .76}" y="${y - Math.cos(a) * r * .76}" text-anchor="middle" dominant-baseline="central" font-family="Cormorant" font-weight="600" font-size="${r * .2}" fill="${k === 12 ? C.gold2 : C.gold}">${k}</text>`; }
  const a = hr / 12 * Math.PI * 2;
  s += `<line x1="${x}" y1="${y}" x2="${x + Math.sin(a) * r * .5}" y2="${y - Math.cos(a) * r * .5}" stroke="${C.gold2}" stroke-width="6" stroke-linecap="round"/><line x1="${x}" y1="${y}" x2="${x + Math.sin(a * 12) * r * .66}" y2="${y - Math.cos(a * 12) * r * .66}" stroke="${C.gold}" stroke-width="3" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="6" fill="${C.gold2}"/></g>`;
  return s;
}
function zodiacRing(x, y, r, op, rot) {
  y = Y(y); const G = '♈♉♊♋♌♍♎♏♐♑♒♓'; let s = `<g opacity="${op}" transform="rotate(${rot} ${x} ${y})"><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${C.gold}" stroke-width="2" opacity=".6"/>`;
  for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2; s += `<text x="${x + Math.sin(a) * (r + 30)}" y="${y - Math.cos(a) * (r + 30)}" text-anchor="middle" dominant-baseline="central" font-family="DejaVu Sans" font-size="30" fill="${C.gold}">${G[k]}&#xFE0E;</text>`; }
  return s + `</g>`;
}
function meteor(t, k, x0, y0, period) {
  const ph = ((t + k * .37) % period) / period; if (ph > .3) return '';
  const q = ph / .3, x = x0 - q * 420, y = y0 + q * 260;
  return `<line x1="${x}" y1="${Y(y)}" x2="${x + 150}" y2="${Y(y) - 92}" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity="${Math.sin(q * Math.PI) * .9}"/><circle cx="${x}" cy="${Y(y)}" r="4" fill="#fff" opacity="${Math.sin(q * Math.PI)}"/>`;
}
function rock(x, by, w) { const b = Y(by); return `<path d="M${x - w},${b} Q${x - w * .9},${b - 70} ${x - w * .4},${b - 86} Q${x + w * .3},${b - 100} ${x + w * .9},${b - 50} L${x + w},${b}Z" fill="${C.m2}" filter="url(#ppr)"/><path d="M${x - w * .7},${b - 76} Q${x},${b - 102} ${x + w * .75},${b - 62} Q${x},${b - 84} ${x - w * .7},${b - 76}Z" fill="${SNOW}" opacity=".85"/>`; }
// ---- every segment has its own place (user 2026-12-06: "no scenes used in other videos") ----
SETS.hill = function (t) { // hook: rolling snow dunes, a big observatory on its own hill, dark pines
  let s = `<path d="M-40,${Y(1010)} Q200,${Y(940)} 470,${Y(1000)} T1120,${Y(960)} L1120,${Y(1300)} L-40,${Y(1300)}Z" fill="${C.m2}" filter="url(#ppr)"/>`;
  s += `<path d="M-40,${Y(1060)} Q300,${Y(1010)} 600,${Y(1050)} T1120,${Y(1030)} L1120,${Y(1300)} L-40,${Y(1300)}Z" fill="${SNOW2}" filter="url(#ppr)"/>`;
  s += `<path d="M560,${Y(1100)} Q760,${Y(930)} 1120,${Y(950)} L1120,${Y(1300)} L560,${Y(1300)}Z" fill="${SNOW}" filter="url(#ppr)"/>`;
  s += `<defs><linearGradient id="ghill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${SNOW2}"/><stop offset=".25" stop-color="${C.m1}"/><stop offset=".65" stop-color="${C.sky1}"/><stop offset="1" stop-color="${C.sky0}"/></linearGradient></defs><rect x="-40" y="${Y(1095)}" width="1160" height="1200" fill="url(#ghill)"/>`;
  return s;
};
SETS.icelake = function (t) { // twelve: a frozen lake, dark pine shore, the sky mirrored in the ice
  let s = ''; for (let i = 0; i < 40; i++) { const x = i * 29 - 20, h = 40 + rnd(i + 2) * 70; s += `<path d="M${x - 16},${Y(1012)} L${x},${Y(1012 - h)} L${x + 16},${Y(1012)}Z" fill="${C.m3}"/>`; }
  s += `<rect x="-40" y="${Y(1006)}" width="1160" height="14" fill="${SNOW2}" opacity=".9"/>`;
  s += `<defs><linearGradient id="gice" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.sky2}"/><stop offset=".4" stop-color="${C.sky1}"/><stop offset="1" stop-color="${C.sky0}"/></linearGradient></defs><rect x="-40" y="${Y(1018)}" width="1160" height="1200" fill="url(#gice)"/>`;
  for (let k = 0; k < 14; k++) { const y = 1030 + k * k * 4.5, w = 120 + rnd(k) * 380, x = rnd(k + 5) * 900; s += `<rect x="${x}" y="${Y(y)}" width="${w}" height="3" rx="1.5" fill="#fff" opacity="${.18 - k * .008}"/>`; }
  s += `<path d="M120,${Y(1500)} l90,-60 l40,30 l110,-80 M760,${Y(1380)} l70,40 l20,-30 l120,50" stroke="#fff" stroke-width="2" fill="none" opacity=".18"/>`;
  return s;
};
SETS.bridge = function (t) { // seven: an old stone bridge over a dark winter river, round snowy hills behind
  let s = `<path d="M-40,${Y(1000)} Q180,${Y(900)} 420,${Y(990)} Q650,${Y(880)} 900,${Y(980)} Q1020,${Y(940)} 1120,${Y(970)} L1120,${Y(1200)} L-40,${Y(1200)}Z" fill="${C.m2}" opacity=".9" filter="url(#ppr)"/>`;
  s += `<path d="M-40,${Y(1000)} Q180,${Y(900)} 420,${Y(990)} Q650,${Y(880)} 900,${Y(980)} Q1020,${Y(940)} 1120,${Y(970)}" stroke="${SNOW}" stroke-width="10" fill="none" opacity=".7"/>`;
  s += `<rect x="-40" y="${Y(1160)}" width="1160" height="1000" fill="${C.sky0}"/>`;
  for (let k = 0; k < 9; k++) { const y = 1190 + k * 34; s += `<path d="M${(k * 170 + t * 25) % 1200 - 100},${Y(y)} q40,-6 80,0" stroke="${C.sky2}" stroke-width="3" fill="none" opacity=".6"/>`; }
  // arch + deck (stone blocks)
  s += `<g filter="url(#ppr)"><path d="M-40,${Y(1060)} L1120,${Y(1060)} L1120,${Y(1240)} L860,${Y(1240)} Q540,${Y(1000)} 220,${Y(1240)} L-40,${Y(1240)}Z" fill="${C.m1}"/>`;
  for (let r = 0; r < 4; r++) for (let c = 0; c < 14; c++) { const x = c * 84 - 40 + (r % 2) * 42, y = 1070 + r * 40; s += `<rect x="${x}" y="${Y(y)}" width="80" height="36" fill="none" stroke="${C.m2}" stroke-width="3" opacity=".7"/>`; }
  s += `<path d="M860,${Y(1240)} Q540,${Y(1000)} 220,${Y(1240)}" stroke="${C.m3}" stroke-width="14" fill="none"/>`;
  s += `<rect x="-40" y="${Y(1010)}" width="1160" height="50" fill="${C.m2}"/><rect x="-40" y="${Y(1002)}" width="1160" height="12" fill="${SNOW}" opacity=".85"/></g>`;
  s += `<rect x="-40" y="${Y(1240)}" width="1160" height="1000" fill="${C.sky0}" opacity=".55"/>`;
  return s;
};
SETS.cliff = function (t) { // sky: a cliff edge above a slow sea of clouds
  let s = '';
  for (let L = 0; L < 4; L++) { let d = `M-80,${Y(1300)}`; for (let x = -80; x <= 1160; x += 70) d += ` L${x},${Y(1020 + L * 60 + Math.sin(x * .012 + t * .25 + L) * 22 + Math.sin(x * .031 + L * 2) * 12)}`;
    s += `<path d="${d} L1160,${Y(1300)}Z" fill="${['#e8e0f4', SNOW2, C.m1, C.m2][L]}" opacity="${[.55, .65, .8, .95][L]}" filter="url(#ppr)"/>`; }
  s += `<rect x="-40" y="${Y(1240)}" width="1160" height="1000" fill="${C.m2}"/><rect x="-40" y="${Y(1300)}" width="1160" height="1000" fill="${C.sky1}"/><rect x="-40" y="${Y(1500)}" width="1160" height="1000" fill="${C.sky0}" opacity=".8"/>`;
  s += `<g filter="url(#ppr)"><path d="M300,${Y(1110)} Q340,${Y(1078)} 420,${Y(1072)} L1120,${Y(1060)} L1120,${Y(1920)} L380,${Y(1920)} Q320,${Y(1500)} 300,${Y(1110)}Z" fill="${C.m3}"/>
    <path d="M300,${Y(1110)} Q340,${Y(1072)} 420,${Y(1066)} L1120,${Y(1054)} L1120,${Y(1078)} L420,${Y(1090)} Q350,${Y(1094)} 300,${Y(1110)}Z" fill="${SNOW}"/></g>`;
  return s;
};
SETS.bedroom = function (t) { // ritual: her own room — round window, starry wallpaper, string lights, bed and nightstand
  let s = `<rect x="-40" y="${Y(-200)}" width="1160" height="2400" fill="${C.sky1}"/>`;
  for (let k = 0; k < 40; k++) { const x = (k % 8) * 140 + ((k >> 3) % 2) * 70 + 20, y = 300 + (k >> 3) * 170; s += star(x, Y(y), 5, C.gold, .22); }
  s += `<defs><clipPath id="rwin"><circle cx="540" cy="${Y(640)}" r="210"/></clipPath></defs><circle cx="540" cy="${Y(640)}" r="210" fill="${C.sky0}"/>`;
  return s;
};
SETS.porch = function (t) { // cta: a wooden cabin porch at dawn, snowy hills on the left
  let s = `<rect x="-40" y="${Y(700)}" width="700" height="500" fill="url(#dawnglow)"/><defs><linearGradient id="dawnglow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.hz}" stop-opacity="0"/><stop offset="1" stop-color="${C.hz}" stop-opacity=".45"/></linearGradient></defs>`;
  s += `<path d="M-40,${Y(1060)} Q150,${Y(980)} 360,${Y(1050)} L360,${Y(1300)} L-40,${Y(1300)}Z" fill="${SNOW2}" filter="url(#ppr)"/>`;
  s += `<g filter="url(#ppr)"><rect x="380" y="${Y(640)}" width="760" height="520" fill="${C.m2}"/>`;
  for (let k = 0; k < 13; k++) s += `<rect x="380" y="${Y(650 + k * 40)}" width="760" height="5" fill="${C.m3}" opacity=".7"/>`;
  s += `<rect x="760" y="${Y(780)}" width="200" height="170" rx="6" fill="#ffd9a0"/><rect x="760" y="${Y(780)}" width="200" height="170" rx="6" fill="none" stroke="${C.m3}" stroke-width="12"/><line x1="860" y1="${Y(780)}" x2="860" y2="${Y(950)}" stroke="${C.m3}" stroke-width="8"/><line x1="760" y1="${Y(865)}" x2="960" y2="${Y(865)}" stroke="${C.m3}" stroke-width="8"/>
    <path d="M340,${Y(650)} L1140,${Y(560)} L1140,${Y(610)} L340,${Y(690)}Z" fill="${C.m3}"/><path d="M340,${Y(650)} L1140,${Y(560)} L1140,${Y(580)} L340,${Y(668)}Z" fill="${SNOW}"/>
    <rect x="400" y="${Y(690)}" width="16" height="420" fill="${C.m3}"/><rect x="340" y="${Y(1100)}" width="800" height="26" fill="${C.m1}"/><rect x="340" y="${Y(1126)}" width="800" height="40" fill="${C.m3}"/></g>`;
  for (let k = 0; k < 14; k++) { const x = 360 + k * 56, h = 14 + rnd(k + 7) * 26, y = 688 - (x - 340) * .11; s += `<path d="M${x - 5},${Y(y)} L${x + 5},${Y(y)} L${x},${Y(y + h)}Z" fill="#f4f0ff" opacity=".85"/>`; }
  s += `<circle cx="860" cy="${Y(865)}" r="200" fill="#ffd9a0" opacity=".18" filter="url(#blur20)"/><rect x="-40" y="${Y(1166)}" width="1160" height="1000" fill="${C.sky0}"/>`;
  return s;
};
SETS.space = () => '';
function spaceBg(t) { // opaque deep sky for the planet close-ups (hides the horizon band) + a soft nebula
  let s = `<rect x="-60" y="${Y(-200)}" width="1200" height="2400" fill="${C.sky0}"/><ellipse cx="540" cy="${Y(780)}" rx="620" ry="520" fill="${C.sky2}" opacity=".35" filter="url(#blur20)"/><ellipse cx="300" cy="${Y(1350)}" rx="420" ry="200" fill="${C.sky1}" opacity=".6" filter="url(#blur20)"/>`;
  for (let k = 0; k < 60; k++) s += `<circle cx="${rnd(k + 40) * 1080}" cy="${Y(rnd(k + 80) * 1900)}" r="${1 + rnd(k) * 1.8}" fill="#fff" opacity="${.2 + .5 * Math.abs(Math.sin(t * .8 + k))}"/>`;
  return s;
}
// ---- extra places (one per beat; the reference changes picture every 2–3 s) ----
SETS.dome = function (t) { // close on the observatory: big dome, snowy steps
  let s = `<rect x="-40" y="${Y(1080)}" width="1160" height="1200" fill="url(#ghill2)"/><defs><linearGradient id="ghill2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${SNOW2}"/><stop offset=".3" stop-color="${C.m1}"/><stop offset="1" stop-color="${C.sky0}"/></linearGradient></defs>`;
  return s + observatory(540, 1085, 3.4, 0);
};
SETS.plain = function (t) { // the solstice: an endless flat snow plain, low horizon
  return `<defs><linearGradient id="gpl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${SNOW}"/><stop offset=".2" stop-color="${SNOW2}"/><stop offset=".55" stop-color="${C.m1}"/><stop offset="1" stop-color="${C.sky0}"/></linearGradient></defs><rect x="-40" y="${Y(1120)}" width="1160" height="1200" fill="url(#gpl)"/>`;
};
SETS.pines = function (t) { // a deep snowy pine grove
  let s = ''; for (let L = 0; L < 3; L++) for (let i = 0; i < 9; i++) { const x = i * 135 - 30 + (L % 2) * 60 + rnd(i + L * 9) * 30; s += pine(x, 1030 + L * 45, 230 + L * 70 + rnd(i) * 60, 1); }
  s += `<rect x="-40" y="${Y(1110)}" width="1160" height="1200" fill="url(#gpl2)"/><defs><linearGradient id="gpl2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${SNOW2}"/><stop offset=".3" stop-color="${C.m1}"/><stop offset="1" stop-color="${C.sky0}"/></linearGradient></defs>`;
  return s;
};
SETS.cabin = function (t) { // inside a log cabin: big window, fireplace, a small tree with lights
  let s = `<rect x="-40" y="${Y(-200)}" width="1160" height="2400" fill="${C.m3}"/>`;
  for (let k = 0; k < 30; k++) s += `<rect x="-40" y="${Y(200 + k * 44)}" width="1160" height="6" fill="${C.sky0}" opacity=".35"/>`;
  s += `<rect x="250" y="${Y(420)}" width="580" height="520" fill="${C.sky0}"/>`;
  return s;
};
function cabinFront(t, u) {
  let s = `<rect x="250" y="${Y(420)}" width="580" height="520" fill="none" stroke="${C.m1}" stroke-width="24" filter="url(#ppr)"/><line x1="540" y1="${Y(420)}" x2="540" y2="${Y(940)}" stroke="${C.m1}" stroke-width="14"/><line x1="250" y1="${Y(680)}" x2="830" y2="${Y(680)}" stroke="${C.m1}" stroke-width="14"/>`;
  s += `<rect x="230" y="${Y(940)}" width="620" height="26" fill="${C.m1}" filter="url(#ppr)"/>`;
  // fireplace left
  s += `<g filter="url(#ppr)"><rect x="-40" y="${Y(1000)}" width="230" height="260" fill="${C.m1}"/><rect x="20" y="${Y(1080)}" width="120" height="180" rx="50" fill="${C.sky0}"/></g>`;
  for (let k = 0; k < 3; k++) { const f = 1 + .14 * Math.sin(t * 13 + k * 2); s += `<path transform="translate(80,${Y(1250)}) scale(${(1 - k * .28) * f},${(1 - k * .25)})" d="M0,-90 C30,-50 42,-20 30,0 C20,14 -20,14 -30,0 C-42,-20 -30,-50 0,-90Z" fill="${['#ff8f6a', '#ffb36a', '#ffe1a0'][k]}"/>`; }
  s += `<circle cx="80" cy="${Y(1190)}" r="170" fill="#ffb36a" opacity=".2" filter="url(#blur20)"/>`;
  // tree right
  const tx = 950, tb = Y(1260);
  s += `<g filter="url(#ppr)"><rect x="${tx - 10}" y="${tb - 30}" width="20" height="30" fill="#6a3b2e"/>${[0, 1, 2].map(k => `<path d="M${tx - 110 + k * 25},${tb - 30 - k * 90} L${tx},${tb - 170 - k * 90} L${tx + 110 - k * 25},${tb - 30 - k * 90}Z" fill="#4f6b5a"/>`).join('')}</g>`;
  for (let k = 0; k < 14; k++) s += `<circle cx="${tx - 80 + rnd(k + 20) * 160 * (1 - (k % 5) * .12)}" cy="${tb - 50 - (k % 5) * 75 - rnd(k) * 20}" r="6" fill="${k % 2 ? C.gold : C.rose}" opacity="${.6 + .4 * Math.sin(t * 3 + k)}"/>`;
  s += star(tx, tb - 360, 18, C.gold, 1);
  s += `<rect x="-40" y="${Y(1260)}" width="1160" height="900" fill="${C.sky0}"/><rect x="-40" y="${Y(1260)}" width="1160" height="10" fill="${C.m1}"/>`;
  return s;
}
function inner(x, y, r, a) { return `<circle cx="${x}" cy="${y}" r="${r * 2.2}" fill="${C.gold}" opacity="${.18 * a}" filter="url(#blur20)"/><circle cx="${x}" cy="${y}" r="${r}" fill="${C.gold2}" opacity="${.75 * a}" filter="url(#blur8)"/>`; }
function arrowRing(x, y, r, dir, a, col) { y = Y(y); const e = dir > 0 ? 50 : 130, ex = x + Math.cos(e * Math.PI / 180) * r, ey = y - Math.sin(e * Math.PI / 180) * r;
  return `<g opacity="${a}"><path d="M${x + Math.cos(130 * Math.PI / 180) * r},${y - Math.sin(130 * Math.PI / 180) * r} A${r},${r} 0 0,1 ${x + Math.cos(50 * Math.PI / 180) * r},${y - Math.sin(50 * Math.PI / 180) * r}" fill="none" stroke="${col}" stroke-width="3"/><circle cx="${ex}" cy="${ey}" r="7" fill="${col}"/></g>`; }
var MONTHS = 'JFMAMJJASOND';
function bedroom(u, D, t, mode) { // mode: set | night | day | close
  const day = mode === 'day' || mode === 'close' ? 1 : 0;
  let s = `<g clip-path="url(#rwin)"><rect x="300" y="${Y(400)}" width="480" height="480" fill="${C.hz2}" opacity="${day * .85}"/><rect x="300" y="${Y(700)}" width="480" height="200" fill="${C.hz}" opacity="${day * .6}"/>${day ? planet('sun', 470, 700, 55, 1, t) : planet('moon', 610, 560, 40, 1, t)}
    <path d="M320,${Y(800)} Q440,${Y(740)} 560,${Y(790)} T780,${Y(770)} L780,${Y(900)} L320,${Y(900)}Z" fill="${SNOW2}" opacity=".9"/></g>`;
  s += `<circle cx="540" cy="${Y(640)}" r="210" fill="none" stroke="${C.gold}" stroke-width="16" filter="url(#ppr)"/><line x1="540" y1="${Y(430)}" x2="540" y2="${Y(850)}" stroke="${C.gold}" stroke-width="7"/><line x1="330" y1="${Y(640)}" x2="750" y2="${Y(640)}" stroke="${C.gold}" stroke-width="7"/>`;
  if (day) s += `<path d="M380,${Y(800)} L700,${Y(800)} L900,${Y(1500)} L180,${Y(1500)}Z" fill="#ffe2b0" opacity=".16" filter="url(#blur20)"/>`;
  for (let k = 0; k < 14; k++) { const q = k / 13, x = -20 + q * 1120, y = 330 + Math.sin(q * Math.PI * 2) * 40; s += `<circle cx="${x}" cy="${Y(y + 8)}" r="8" fill="#ffd9a0" opacity="${.6 + .4 * Math.sin(t * 3 + k)}"/><circle cx="${x}" cy="${Y(y + 8)}" r="20" fill="#ffd9a0" opacity=".2" filter="url(#blur8)"/>`; }
  s += `<rect x="-40" y="${Y(1130)}" width="1160" height="1000" fill="${C.m3}"/>`;
  for (let k = 0; k < 10; k++) s += `<line x1="-40" y1="${Y(1150 + k * k * 9)}" x2="1120" y2="${Y(1150 + k * k * 9)}" stroke="${C.sky0}" stroke-width="3" opacity=".5"/>`;
  s += `<g filter="url(#ppr)"><rect x="-20" y="${Y(950)}" width="260" height="140" rx="20" fill="${C.m1}"/><rect x="-20" y="${Y(1050)}" width="300" height="110" rx="14" fill="${C.cream}"/><rect x="-20" y="${Y(1075)}" width="300" height="85" rx="10" fill="${C.sky2}"/>`;
  for (let k = 0; k < 5; k++) s += `<path d="M${10 + k * 55},${Y(1080)} l27,38 l-27,38 l-27,-38Z" fill="${C.rose}" opacity=".5"/>`;
  s += `<ellipse cx="80" cy="${Y(1045)}" rx="70" ry="22" fill="#fff"/></g>`;
  const nx = 860, ny = Y(1160);
  s += `<g filter="url(#ppr)"><rect x="${nx - 80}" y="${ny - 120}" width="160" height="120" rx="8" fill="${C.m1}"/><rect x="${nx - 60}" y="${ny - 70}" width="120" height="14" rx="7" fill="${C.gold}" opacity=".6"/></g>`;
  const ring = mode === 'night' || mode === 'day', sh = ring && u > .3 ? Math.sin(t * 60) * 3 : 0, txt = mode === 'set' ? (u < D * .5 ? '00:12' : '12:12') : mode === 'night' ? '00:12' : '12:12';
  s += `<g transform="translate(${nx + sh},${ny - 122})" filter="url(#ppr)"><rect x="-70" y="-74" width="140" height="74" rx="18" fill="${C.cream}"/><rect x="-56" y="-62" width="112" height="46" rx="8" fill="${C.sky0}"/>
    <text x="0" y="-30" text-anchor="middle" font-family="Jost" font-size="36" fill="${day ? C.gold : C.rose}" letter-spacing="2">${txt}</text><circle cx="-50" cy="-80" r="12" fill="${C.gold}"/><circle cx="50" cy="-80" r="12" fill="${C.gold}"/></g>`;
  if (ring && u > .3) for (let k = 0; k < 3; k++) s += `<path d="M${nx - 85 - k * 16},${ny - 230 - k * 6} q-10,20 0,40" stroke="${C.gold}" stroke-width="4" fill="none" opacity=".8"/><path d="M${nx + 85 + k * 16},${ny - 230 - k * 6} q10,20 0,40" stroke="${C.gold}" stroke-width="4" fill="none" opacity=".8"/>`;
  if (mode === 'set') [0, 1].forEach(i => { const a = cl((u - .4 - i * .9) / .3); s += `<g opacity="${a}" transform="translate(${760 + i * 100},${Y(860)})"><path d="M-22,10 Q-22,-26 0,-28 Q22,-26 22,10 L28,18 L-28,18Z" fill="${C.gold}"/><circle cy="24" r="6" fill="${C.gold}"/></g>`; });
  return s;
}
function planetPair(u, t, flip) { // the two planets with their direction rings
  const p = cl(u / 4);
  let s = `<circle cx="${330 + p * 60}" cy="${Y(640)}" r="34" fill="#8fb0ff"/><circle cx="${330 + p * 60}" cy="${Y(640)}" r="70" fill="#8fb0ff" opacity=".2" filter="url(#blur8)"/><line x1="${330 + p * 60}" y1="${Y(640)}" x2="${180 + p * 60}" y2="${Y(660)}" stroke="#8fb0ff" stroke-width="4" opacity=".5"/>`;
  s += `<circle cx="${760 - p * 60}" cy="${Y(700)}" r="42" fill="#e0a86e"/><circle cx="${760 - p * 60}" cy="${Y(700)}" r="84" fill="#e0a86e" opacity=".2" filter="url(#blur8)"/><line x1="${760 - p * 60}" y1="${Y(700)}" x2="${910 - p * 60}" y2="${Y(712)}" stroke="#e0a86e" stroke-width="4" opacity=".5"/>`;
  s += arrowRing(330 + p * 60, 640, 70, 1, flip, '#cfe0ff') + arrowRing(760 - p * 60, 700, 80, -1, flip, '#f3c98e');
  return s;
}
var SCENES = {
  h1(u, D, t) { // two travellers cross the snow toward the observatory; twelve stars draw a circle in the sky
    let s = observatory(880, 1010, 1.25, .6) + pine(70, 1060, 170) + pine(150, 1050, 120);
    const n = cl(u / 2.4) * 12; let d = '';
    for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 1.7 - Math.PI * .9, x = 640 + Math.cos(a) * 170, y = 700 + Math.sin(a) * 170; if (k < n) { s += star(x, Y(y), 8, C.gold2, 1); d += (d ? ' L' : 'M') + x + ',' + Y(y); } }
    s += `<path d="${d}" fill="none" stroke="${C.gold}" stroke-width="2" opacity=".6"/>`;
    const w = eo(u / D) * 130;
    return flakes(t, 45) + s + man(200 + w, Y(890), .8, { la: 15 + Math.sin(u * 5) * 12, ra: 15 - Math.sin(u * 5) * 12, look: 6 }, t) + woman(300 + w, Y(893), .8, { la: 15 - Math.sin(u * 5) * 12, ra: 15 + Math.sin(u * 5) * 12, look: 6 }, t);
  },
  h2(u, D, t) { // the telescope; two planets cross the sky, their direction rings flip
    let s = planetPair(u, t, eo((u - 1) / .6)) + telescope(560, 1085, .95, -38) + pine(1000, 1050, 160);
    return flakes(t, 45) + s + man(330, Y(890), .8, { la: 20, ra: 140, look: 14 }, t) + woman(430, Y(893), .8, { la: 15, ra: 15, look: 10 }, t);
  },
  h3(u, D, t) { // and the days after: a rush of streaks across the sky, they look up
    let s = ''; for (let k = 0; k < 9; k++) s += meteor(t * 1.6, k, 500 + rnd(k) * 600, 380 + rnd(k + 3) * 380, .9 + rnd(k + 9) * .6);
    s += observatory(900, 1010, 1.1, .4) + pine(90, 1060, 150);
    return flakes(t, 45) + s + man(450, Y(890), .8, { la: 10, ra: 10, look: 18 }, t) + woman(550, Y(893), .8, { la: 10, ra: 10, look: 18 }, t, { flip: true });
  },
  h4(u, D, t) { // close on the observatory door: it opens, warm light falls on the snow
    const o = eio((u - .3) / 1.2), dx = 540, db = Y(1085);
    let s = `<path d="M${dx - 54},${db} L${dx - 54},${db - 136} A54,54 0 0,1 ${dx + 54},${db - 136} L${dx + 54},${db}Z" fill="#ffe2b0" opacity="${o}"/><path d="M${dx - 54},${db} L${dx + 54},${db} L${dx + 180},${db + 300} L${dx - 180},${db + 300}Z" fill="#ffe2b0" opacity="${.3 * o}" filter="url(#blur20)"/>`;
    s += `<rect x="${dx - 54}" y="${db - 190}" width="${108 * (1 - o * .85)}" height="190" fill="${C.m2}"/>` + lantern(700, 1090, 1, 1, t);
    return flakes(t, 40) + s + man(380, Y(910), .85, { la: 10, ra: 20, look: -4 }, t) + woman(470, Y(912), .85, { la: 40, ra: 15, look: -4 }, t);
  },
  t1(u, D, t) { // twelve months: twelve little calendar pages light up in an arc over the frozen lake
    let s = ''; const n = cl(u / (D * .8)) * 12;
    for (let k = 0; k < 12; k++) { const a = Math.PI * (1.08 + k / 11 * .84), x = 540 + Math.cos(a) * 400, y = 830 + Math.sin(a) * 330, on = cl(n - k);
      s += `<g opacity="${.3 + .7 * on}" transform="translate(${x},${Y(y)}) scale(${.8 + .2 * eb(n - k)})"><rect x="-30" y="-38" width="60" height="76" rx="6" fill="${on > .5 ? C.cream : C.m1}"/><rect x="-30" y="-38" width="60" height="18" rx="6" fill="${C.rose}"/><text y="18" text-anchor="middle" font-family="Cinzel" font-weight="600" font-size="34" fill="${C.sky2}">${MONTHS[k]}</text></g>`; }
    return flakes(t, 35) + s + man(490, Y(955), .8, { la: 10, ra: 25, look: 14 }, t) + woman(590, Y(958), .8, { la: 25, ra: 10, look: 14 }, t, { flip: true });
  },
  t2(u, D, t) { // twelve signs: the zodiac wheel turns above the ice, mirrored below
    let s = zodiacRing(540, 660, 230, eo(u / .6), u * 8) + `<circle cx="540" cy="${Y(660)}" r="150" fill="${C.gold}" opacity=".08" filter="url(#blur20)"/>`;
    s += `<g opacity=".15" transform="translate(0 ${2 * Y(1018)}) scale(1 -1)">${zodiacRing(540, 1018 + 358 + 0, 230, 1, u * 8).replace(/<text[^>]*>[^<]*<\/text>/g, '')}</g>`;
    return flakes(t, 35) + s + woman(540, Y(960), .8, { la: 20, ra: 20, look: 16 }, t);
  },
  t3(u, D, t) { // twelve on the clock: the hands swing up to twelve
    let s = clockFace(540, 680, 210, 9 + 3 * eio(u / (D * .8)), 1);
    return flakes(t, 35) + s + man(490, Y(955), .8, { la: 10, ra: 25, look: 14 }, t) + woman(590, Y(958), .8, { la: 25, ra: 10, look: 14 }, t, { flip: true });
  },
  t4(u, D, t) { // a circle closing — twice: the lantern ring lights all the way round, a second ring of light follows
    const cx = 540, cy = 1190, lit = cl(u / (D * .5)) * 12;
    const L = (front) => { let o = ''; for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2 - Math.PI / 2, x = cx + Math.cos(a) * 280, y = cy + Math.sin(a) * 80; if ((Math.sin(a) >= 0) === front)
      o += `<ellipse cx="${x}" cy="${Y(y + 26)}" rx="10" ry="40" fill="#ffc07a" opacity="${.35 * cl(lit - k)}" filter="url(#blur8)"/>` + lantern(x, y, .85, cl(lit - k), t); } return o; };
    const r2 = eo((u - D * .55) / (D * .4));
    let s = L(false) + `<ellipse cx="${cx}" cy="${Y(cy)}" rx="300" ry="95" fill="#ffc07a" opacity="${.16 * cl(lit / 12)}" filter="url(#blur20)"/>`;
    s += `<ellipse cx="${cx}" cy="${Y(cy)}" rx="${300 + 120 * r2}" ry="${95 + 36 * r2}" fill="none" stroke="${C.gold}" stroke-width="4" opacity="${r2 * (1.2 - r2)}"/>`;
    s += `<circle cx="540" cy="${Y(640)}" r="150" fill="none" stroke="${C.gold}" stroke-width="3" stroke-dasharray="${940 * cl(u / (D * .5))} 2000" opacity=".7"/><circle cx="540" cy="${Y(640)}" r="120" fill="none" stroke="${C.gold2}" stroke-width="3" stroke-dasharray="${754 * r2} 2000" opacity=".8"/>`;
    return flakes(t, 35) + s + man(490, Y(955), .8, { la: 10, ra: 25, look: 10 }, t) + woman(590, Y(958), .8, { la: 25, ra: 10, look: 10 }, t, { flip: true }) + L(true);
  },
  s1(u, D, t) { // on the old bridge: the date adds itself up, digit by digit
    let s = ''; for (let k = 0; k < 9; k++) s += PROP.candle(60 + k * 125, Y(1004), .55, t, cl((u - k * .15) / .3));
    const dg = '1+2+1+2+2+0+2+6'.split(''), n = cl((u - .2) / (D * .7)) * dg.length;
    s += `<text x="540" y="${Y(640)}" text-anchor="middle" font-family="Cormorant" font-weight="600" font-size="70" fill="${C.gold}" letter-spacing="4">${dg.map((c, i) => `<tspan opacity="${cl(n - i)}">${c}</tspan>`).join('')}<tspan opacity="${cl((u - D * .8) / .3)}" fill="${C.gold2}"> = 16</tspan></text>`;
    return flakes(t, 30) + s + woman(540, Y(795), .85, { la: 20, ra: 20, look: 14 }, t);
  },
  s2(u, D, t) { // it falls to 7; a quiet light opens in her chest
    let s = ''; for (let k = 0; k < 9; k++) s += PROP.candle(60 + k * 125, Y(1004), .55, t, 1);
    const q = eb((u - .2) / .6);
    s += `<g opacity="${cl(u / .3)}" transform="translate(540 ${Y(560)}) scale(${.6 + .4 * q}) translate(-540 ${-Y(560)})"><circle cx="540" cy="${Y(540)}" r="130" fill="${C.gold}" opacity=".16" filter="url(#blur20)"/><text x="540" y="${Y(600)}" text-anchor="middle" font-family="Cinzel" font-weight="600" font-size="180" fill="${C.gold2}" filter="url(#glow)">7</text><text x="400" y="${Y(570)}" text-anchor="middle" font-family="Cormorant" font-weight="600" font-size="64" fill="${C.gold}">1+6 =</text></g>`;
    return flakes(t, 30) + s + woman(540, Y(795), .85, { la: 150, ra: 150, look: -8 }, t) + inner(540, Y(865), 14, eo((u - 1) / 1));
  },
  n1(u, D, t) { // Neptune in its veil of mist; its path turns forward
    let s = spaceBg(t);
    s += `<path d="M120,${Y(800)} Q330,${Y(840)} 540,${Y(780)}" fill="none" stroke="#cfe0ff" stroke-width="3" stroke-dasharray="3 12" opacity=".55"/>`;
    s += `<path d="M640,${Y(760)} q120,-40 250,-10" fill="none" stroke="#cfe0ff" stroke-width="4" stroke-dasharray="3 12" opacity="${eo((u - 1) / .8) * .8}"/><path d="M890,${Y(750)} l-22,-18 m22,18 l-26,10" stroke="#cfe0ff" stroke-width="4" stroke-linecap="round" opacity="${eo((u - 1.4) / .4)}"/>`;
    s += neptune(560, 780, 150, t);
    for (let k = 0; k < 6; k++) s += `<ellipse cx="${200 + k * 150 + Math.sin(t * .4 + k) * 40}" cy="${Y(700 + (k % 3) * 90)}" rx="260" ry="90" fill="#e8e0f4" opacity=".32" filter="url(#blur20)"/>`;
    s += `<text x="560" y="${Y(1010)}" text-anchor="middle" font-family="Jost" font-size="30" letter-spacing="12" fill="#cfe0ff" opacity="${eo((u - .5) / .5)}">NEPTUNE · DREAMS</text>`;
    return flakes(t, 25) + s;
  },
  n2(u, D, t) { // the fog they walk through lifts; the stars come back, a lit path appears
    const fog = 1 - eio((u - .3) / (D * .8));
    let s = observatory(900, 1110, .8, .5);
    s += `<path d="M540,${Y(1130)} L620,${Y(1130)} L800,${Y(1920)} L300,${Y(1920)}Z" fill="#ffe2b0" opacity="${.15 * (1 - fog)}"/>`;
    let f = ''; for (let k = 0; k < 9; k++) f += `<ellipse cx="${(k * 160 + t * 18 * (k % 2 ? 1 : -1)) % 1300 - 100}" cy="${Y(650 + (k % 4) * 170)}" rx="320" ry="140" fill="#e8e0f4" opacity="${.55 * fog}" filter="url(#blur20)"/>`;
    return s + man(480, Y(915), .8, { la: 10, ra: 20, look: 8 + 10 * (1 - fog) }, t) + woman(580, Y(918), .8, { la: 20, ra: 10, look: 8 + 10 * (1 - fog) }, t, { flip: true }) + f;
  },
  j1(u, D, t) { // through the eyepiece: Jupiter's path loops back (retrograde)
    let s = spaceBg(t) + `<defs><clipPath id="eyep"><circle cx="540" cy="${Y(800)}" r="360"/></clipPath><radialGradient id="eyeg" cx=".5" cy=".5" r=".5"><stop offset=".75" stop-color="${C.sky1}"/><stop offset="1" stop-color="${C.sky0}"/></radialGradient></defs>`;
    s += `<circle cx="540" cy="${Y(800)}" r="372" fill="none" stroke="${C.gold}" stroke-width="10" opacity=".8"/><circle cx="540" cy="${Y(800)}" r="360" fill="url(#eyeg)"/><g clip-path="url(#eyep)">`;
    s += `<line x1="540" y1="${Y(430)}" x2="540" y2="${Y(1170)}" stroke="${C.gold}" stroke-width="1.5" opacity=".35"/><line x1="170" y1="${Y(800)}" x2="910" y2="${Y(800)}" stroke="${C.gold}" stroke-width="1.5" opacity=".35"/>`;
    for (let k = 0; k < 30; k++) s += `<circle cx="${200 + rnd(k + 300) * 680}" cy="${Y(460 + rnd(k + 330) * 680)}" r="${1 + rnd(k) * 2}" fill="#fff" opacity=".6"/>`;
    const L = eio(u / (D * .85)); let d = '';
    for (let i = 0; i <= 60 * L; i++) { const q = i / 60, lp = cl((q - .45) / .35), x = 200 + q * 380 - Math.sin(lp * Math.PI) * 130, y = 860 - Math.sin(lp * Math.PI * 2) * 60; d += (i ? ' L' : 'M') + x + ',' + Y(y); }
    s += `<path d="${d}" fill="none" stroke="#f3c98e" stroke-width="3" stroke-dasharray="3 12" opacity=".75"/>` + planet('jupiter', 600, 760, 120, 1, t) + `</g>`;
    s += `<text x="540" y="${Y(1240)}" text-anchor="middle" font-family="Jost" font-size="30" letter-spacing="12" fill="#f3c98e" opacity="${eo((u - .5) / .5)}">JUPITER · GROWTH</text>`;
    return s;
  },
  j2(u, D, t) { // in the pine grove: a seedling of light grows in her hands, where no one can see
    const g = eio((u - .4) / (D * .8)), hx = 610, hy = Y(1100);
    let s = `<circle cx="${hx}" cy="${hy}" r="${80 + 140 * g}" fill="${C.gold}" opacity="${.12 + .1 * g}" filter="url(#blur20)"/>`;
    s += `<path d="M${hx},${hy} q${-6},${-60 * g} 0,${-120 * g}" stroke="#a8d6a0" stroke-width="5" fill="none"/>`;
    [[-1, .35], [1, .55], [-1, .8]].forEach(([d, at]) => { const q = cl((g - at + .2) / .25); s += `<ellipse cx="${hx + d * 22 * q}" cy="${hy - 120 * g * at}" rx="${22 * q}" ry="${9 * q}" fill="#a8d6a0" transform="rotate(${-d * 30} ${hx + d * 22 * q} ${hy - 120 * g * at})"/>`; });
    s += star(hx, hy - 125 * g, 10 * g, C.gold2, g);
    return flakes(t, 40) + woman(520, Y(905), .95, { la: 20, ra: 60, look: -12 }, t) + s;
  },
  k1(u, D, t) { // in the cabin: the Geminids stream past the window, the fire crackles
    let w = `<defs><clipPath id="cwin"><rect x="250" y="${Y(420)}" width="580" height="520"/></clipPath></defs><g clip-path="url(#cwin)">`;
    for (let k = 0; k < 12; k++) w += meteor(t * 1.4, k, 600 + rnd(k) * 400, 260 + rnd(k + 3) * 360, .8 + rnd(k + 9) * .7);
    for (let k = 0; k < 30; k++) w += `<circle cx="${260 + rnd(k + 60) * 560}" cy="${Y(430 + rnd(k + 90) * 500)}" r="${1 + rnd(k) * 2}" fill="#fff" opacity=".6"/>`;
    w += `<path d="M250,${Y(900)} Q450,${Y(860)} 830,${Y(890)} L830,${Y(940)} L250,${Y(940)}Z" fill="${SNOW2}"/></g>`;
    return w + cabinFront(t, u) + man(460, Y(1010), .9, { la: 10, ra: 150, look: 14 }, t, { op: .95 }) + woman(570, Y(1013), .9, { la: 20, ra: 10, look: 14 }, t, { flip: true });
  },
  k2(u, D, t) { // the solstice: the sun sinks into the endless plain, long shadows, then the night's star trails wheel
    const sd = eio(u / (D * .6)), n = cl((u - D * .4) / (D * .5));
    let s = `<rect x="-40" y="${Y(500)}" width="1160" height="620" fill="${C.hz}" opacity="${.35 * (1 - sd)}" filter="url(#blur20)"/>` + planet('sun', 780, 1000 + sd * 160, 70, 1 - sd * .7, t);
    for (let k = 1; k < 9; k++) s += `<circle cx="540" cy="${Y(420)}" r="${k * 70}" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="${k * 70 * 6.283 * .15 * n} 4000" transform="rotate(${k * 37} 540 ${Y(420)})" opacity=".35"/>`;
    s += `<path d="M450,${Y(1150)} L60,${Y(1250)} L40,${Y(1225)}Z" fill="${C.m2}" opacity="${.4 * (1 - sd)}"/><path d="M560,${Y(1150)} L180,${Y(1260)} L160,${Y(1235)}Z" fill="${C.m2}" opacity="${.4 * (1 - sd)}"/>`;
    return flakes(t, 20) + s + SETS.plain(t) + man(450, Y(950), .78, { la: 10, ra: 10, look: 4 }, t) + woman(550, Y(952), .78, { la: 10, ra: 10, look: 4 }, t, { flip: true });
  },
  k3(u, D, t) { // above the sea of clouds the supermoon climbs, huge and close
    const m = eio(u / (D * .8));
    let s = `<circle cx="300" cy="${Y(1090 - m * 420)}" r="${260 + m * 80}" fill="#fff3dc" opacity="${.14 * m + .04}" filter="url(#blur20)"/>` + planet('moon', 300, 1090 - m * 420, 90 + m * 70, 1, t);
    s += `<path d="M-80,${Y(1110)} Q200,${Y(1080)} 420,${Y(1120)} L420,${Y(1200)} L-80,${Y(1200)}Z" fill="#e8e0f4" opacity=".5" filter="url(#blur8)"/>`;
    for (let k = 0; k < 20; k++) s += star(rnd(k + 7) * 1080, Y(380 + rnd(k + 70) * 500), 4 + rnd(k) * 3, C.gold2, .3 + .6 * Math.abs(Math.sin(t * 1.4 + k)));
    return flakes(t, 20) + s + man(600, Y(840), .78, { la: 10, ra: 150, look: 16 }, t) + woman(690, Y(840), .78, { la: 150, ra: 10, look: 16 }, t, { flip: true });
  },
  r1(u, D, t) { return bedroom(u, D, t, 'set') + woman(600, Y(900), .95, { la: 20, ra: 100, look: 2 }, t); },
  r2(u, D, t) { return bedroom(u, D, t, 'night') + woman(600, Y(900), .95, { la: 20, ra: 30, look: -4 }, t); },
  r3(u, D, t) { return bedroom(u, D, t, 'day') + woman(600, Y(900), .95, { la: 20, ra: 30, look: 6 }, t); },
  r4(u, D, t) { // close: sunlight, hand on heart; a page of light turns beside her
    let s = `<rect x="-40" y="${Y(-200)}" width="1160" height="2400" fill="${C.sky1}"/><path d="M700,${Y(300)} L1100,${Y(300)} L700,${Y(1500)} L200,${Y(1500)}Z" fill="#ffe2b0" opacity=".14" filter="url(#blur20)"/>`;
    for (let k = 0; k < 16; k++) s += `<circle cx="${300 + rnd(k) * 700 + Math.sin(t * .6 + k) * 30}" cy="${Y(500 + rnd(k + 20) * 700 + Math.cos(t * .5 + k) * 30)}" r="${2 + rnd(k + 4) * 3}" fill="${C.gold2}" opacity="${.3 + .5 * Math.abs(Math.sin(t + k))}"/>`;
    const bx = 790, by = Y(700), pf = cl((u - D * .55) / 1.1), ang = Math.cos(pf * Math.PI);
    s += `<g filter="url(#ppr)"><path d="M${bx},${by} L${bx - 150},${by - 18} L${bx - 150},${by + 170} L${bx},${by + 188}Z" fill="${C.cream}"/><path d="M${bx},${by} L${bx + 150},${by - 18} L${bx + 150},${by + 170} L${bx},${by + 188}Z" fill="${C.cream}"/>
      <path d="M${bx},${by} L${bx + 150 * ang},${by - 18 - 30 * Math.sin(pf * Math.PI)} L${bx + 150 * ang},${by + 170 - 30 * Math.sin(pf * Math.PI)} L${bx},${by + 188}Z" fill="#fffaf0" stroke="${C.gold}" stroke-width="2"/></g>`;
    s += `<circle cx="${bx}" cy="${by + 90}" r="200" fill="${C.gold}" opacity="${.12 + .15 * Math.sin(pf * Math.PI)}" filter="url(#blur20)"/>`;
    const hp = cl((u - .3) / .5);
    return s + woman(400, Y(560), 1.9, { la: 20, ra: 10 + 140 * hp, look: 6 }, t) + inner(400, Y(560 + 150), 18, hp);
  },
  cta(u, D, t) { // dawn on the cabin porch: a little bubble says 12
    const q = eb((u - .4) / .5), bx = 690, by = Y(780);
    let s = PROP.candle(980, Y(1100), .6, t) + lantern(560, 785, .8, 1, t);
    s += `<g opacity="${cl((u - .4) / .2)}" transform="translate(${bx} ${by}) scale(${.4 + .6 * q}) translate(${-bx} ${-by})" filter="url(#ppr)"><rect x="${bx - 80}" y="${by - 70}" width="160" height="120" rx="40" fill="${C.cream}"/><path d="M${bx - 40},${by + 44} L${bx - 70},${by + 90} L${bx - 6},${by + 48}Z" fill="${C.cream}"/>
      <text x="${bx}" y="${by + 22}" text-anchor="middle" font-family="Cinzel" font-weight="600" font-size="78" fill="${C.sky2}">12</text></g>`;
    return flakes(t, 30) + s + man(500, Y(895), .8, { la: 10, ra: 30, look: 6 }, t) + woman(600, Y(898), .8, { la: 30, ra: 70, look: 8 }, t, { flip: true });
  },
};
