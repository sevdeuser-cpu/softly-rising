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
// the snowy world: white-capped peaks, a soft snow bank, a lavender plain that deepens toward the captions
SETS.snowfield = function (t) {
  const dx = Math.sin(t * .05) * 10; let s = '';
  for (let i = 0; i < 12; i++) { const x = i * 100 - 40 + rnd(i) * 40 + dx * .4, h = 120 + rnd(i + 4) * 120, b = Y(1050);
    s += `<path d="M${x - h * .8},${b} L${x},${b - h} L${x + h * .8},${b}Z" fill="${i % 2 ? C.m1 : C.m2}" filter="url(#ppr)"/><path d="M${x - h * .22},${b - h * .72} L${x},${b - h} L${x + h * .22},${b - h * .72} l-10,8 l-12,-8 l-12,10 l-10,-6Z" fill="${SNOW}" opacity=".92"/>`; }
  s += `<defs><linearGradient id="gplain" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${SNOW2}"/><stop offset=".22" stop-color="${C.m1}"/><stop offset=".6" stop-color="${C.sky1}"/><stop offset="1" stop-color="${C.sky0}"/></linearGradient></defs>`;
  let d = `M-40,${Y(1080)}`; for (let x = -40; x <= 1120; x += 40) d += ` L${x},${Y(1046 + Math.sin(x * .05) * 6 + Math.sin(x * .013) * 8)}`;
  s += `<path d="${d} L1120,${Y(1080)}Z" fill="${SNOW}" filter="url(#ppr)"/><rect x="-40" y="${Y(1076)}" width="1160" height="1200" fill="url(#gplain)"/>`;
  return s;
};
SETS.space = () => '';
function spaceBg(t) { // opaque deep sky for the planet close-ups (hides the horizon band) + a soft nebula
  let s = `<rect x="-60" y="${Y(-200)}" width="1200" height="2400" fill="${C.sky0}"/><ellipse cx="540" cy="${Y(780)}" rx="620" ry="520" fill="${C.sky2}" opacity=".35" filter="url(#blur20)"/><ellipse cx="300" cy="${Y(1350)}" rx="420" ry="200" fill="${C.sky1}" opacity=".6" filter="url(#blur20)"/>`;
  for (let k = 0; k < 60; k++) s += `<circle cx="${rnd(k + 40) * 1080}" cy="${Y(rnd(k + 80) * 1900)}" r="${1 + rnd(k) * 1.8}" fill="#fff" opacity="${.2 + .5 * Math.abs(Math.sin(t * .8 + k))}"/>`;
  return s;
} // planet close-ups: no ground at all
var SCENES = {
  hook(u, D, t) { // two travellers cross the snow toward the observatory; two planets cross the sky with trails
    let s = observatory(860, 1075, .9, .4) + pine(90, 1090, 150) + pine(170, 1080, 110) + pine(985, 1085, 120);
    const p = (u % 7) / 7;
    s += `<path d="M120,${Y(760)} Q540,${Y(690)} 980,${Y(780)}" fill="none" stroke="${C.gold}" stroke-width="2" stroke-dasharray="4 12" opacity=".35"/>`;
    s += `<circle cx="${300 + p * 140}" cy="${Y(738 - p * 20)}" r="20" fill="#8fb0ff"/><circle cx="${300 + p * 140}" cy="${Y(738 - p * 20)}" r="40" fill="#8fb0ff" opacity=".25" filter="url(#blur8)"/><line x1="${300 + p * 140}" y1="${Y(738 - p * 20)}" x2="${200 + p * 140}" y2="${Y(752 - p * 20)}" stroke="#8fb0ff" stroke-width="3" opacity=".5"/>`;
    s += `<circle cx="${780 - p * 140}" cy="${Y(790 - p * 10)}" r="24" fill="#e0a86e"/><circle cx="${780 - p * 140}" cy="${Y(790 - p * 10)}" r="48" fill="#e0a86e" opacity=".25" filter="url(#blur8)"/><line x1="${780 - p * 140}" y1="${Y(790 - p * 10)}" x2="${880 - p * 140}" y2="${Y(800 - p * 10)}" stroke="#e0a86e" stroke-width="3" opacity=".5"/>`;
    const w = eo(u / 6) * 120;
    return flakes(t, 50) + s + man(330 + w, Y(900), .8, { la: 15 + Math.sin(u * 5) * 12, ra: 15 - Math.sin(u * 5) * 12, look: 6 }, t) + woman(420 + w, Y(905), .8, { la: 15 - Math.sin(u * 5) * 12, ra: 15 + Math.sin(u * 5) * 12, look: 6 }, t);
  },
  twelve(u, D, t) { // twelve lanterns light one by one around them; the clock in the sky swings to twelve; the zodiac ring turns
    let s = observatory(120, 1060, .55, .3) + pine(980, 1080, 120) + pine(1040, 1070, 90);
    s += clockFace(540, 640, 150, 9 + 3 * eio(u / (D * .6)), 1) + zodiacRing(540, 640, 190, eo((u - .4) / .8) * .8, u * 4);
    const cx = 540, cy = 1150, lit = cl(u / (D * .75)) * 12;
    for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2 - Math.PI / 2, x = cx + Math.cos(a) * 250, y = cy + Math.sin(a) * 70; if (Math.sin(a) < 0) s += lantern(x, y, .85, cl(lit - k), t); }
    s += `<ellipse cx="${cx}" cy="${Y(cy)}" rx="270" ry="85" fill="#ffc07a" opacity="${.18 * cl(lit / 12)}" filter="url(#blur20)"/>`;
    let front = ''; for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2 - Math.PI / 2, x = cx + Math.cos(a) * 250, y = cy + Math.sin(a) * 70; if (Math.sin(a) >= 0) front += lantern(x, y, .85, cl(lit - k), t); }
    return flakes(t, 40) + s + man(490, Y(915), .8, { la: 10, ra: 25, look: 10 }, t) + woman(590, Y(918), .8, { la: 25, ra: 10, look: 10 }, t, { flip: true }) + front;
  },
  seven(u, D, t) { // she stands at a candle-lit stone wall; the date adds itself up in the sky and falls to 7
    let s = `<g filter="url(#ppr)"><rect x="-40" y="${Y(1090)}" width="1160" height="34" fill="${C.m1}"/><rect x="-40" y="${Y(1090)}" width="1160" height="10" fill="${SNOW}" opacity=".85"/></g>`;
    for (let k = 0; k < 9; k++) s += PROP.candle(60 + k * 125, Y(1090), .55, t, cl((u - k * .12) / .3));
    s += `<rect x="-40" y="${Y(1050)}" width="1160" height="60" fill="#ffc07a" opacity=".1" filter="url(#blur20)"/>`;
    const dg = '1+2+1+2+2+0+2+6'.split(''), n = cl((u - .2) / 1.6) * dg.length;
    s += `<text x="540" y="${Y(560)}" text-anchor="middle" font-family="Cormorant" font-weight="600" font-size="58" fill="${C.gold}" letter-spacing="4">${dg.map((c, i) => `<tspan opacity="${cl(n - i)}">${c}</tspan>`).join('')}<tspan opacity="${cl((u - 2) / .4)}" fill="${C.gold2}"> = 16</tspan></text>`;
    const q = eb((u - 2.7) / .6);
    s += `<g opacity="${cl((u - 2.6) / .3)}" transform="translate(540 ${Y(720)}) scale(${.6 + .4 * q}) translate(-540 ${-Y(720)})"><circle cx="540" cy="${Y(700)}" r="120" fill="${C.gold}" opacity=".16" filter="url(#blur20)"/>
      <text x="540" y="${Y(745)}" text-anchor="middle" font-family="Cinzel" font-weight="600" font-size="150" fill="${C.gold2}" filter="url(#glow)">7</text><text x="430" y="${Y(725)}" text-anchor="middle" font-family="Cormorant" font-weight="600" font-size="60" fill="${C.gold}">1+6 =</text></g>`;
    return flakes(t, 30) + s + woman(540, Y(895), .85, { la: 150, ra: 150, look: -8 }, t);
  },
  neptune(u, D, t) { // close-up: Neptune behind a veil of mist that slowly clears; its trail turns forward
    let s = spaceBg(t);
    s += `<path d="M120,${Y(800)} Q330,${Y(840)} 540,${Y(780)}" fill="none" stroke="#cfe0ff" stroke-width="3" stroke-dasharray="3 12" opacity=".55"/>`;
    s += `<path d="M640,${Y(760)} q120,-40 250,-10" fill="none" stroke="#cfe0ff" stroke-width="4" stroke-dasharray="3 12" opacity="${eo((u - 1) / .8) * .8}"/><path d="M890,${Y(750)} l-22,-18 m22,18 l-26,10" stroke="#cfe0ff" stroke-width="4" stroke-linecap="round" opacity="${eo((u - 1.4) / .4)}"/>`;
    s += neptune(560, 780, 150, t);
    const fog = 1 - eio((u - .6) / (D * .8));
    for (let k = 0; k < 6; k++) s += `<ellipse cx="${200 + k * 150 + Math.sin(t * .4 + k) * 40}" cy="${Y(700 + (k % 3) * 90)}" rx="260" ry="90" fill="#e8e0f4" opacity="${.38 * fog}" filter="url(#blur20)"/>`;
    s += `<text x="560" y="${Y(1010)}" text-anchor="middle" font-family="Jost" font-size="30" letter-spacing="12" fill="#cfe0ff" opacity="${eo((u - .5) / .5)}">NEPTUNE · DREAMS</text>`;
    return flakes(t, 25) + s;
  },
  jupiter(u, D, t) { // close-up: Jupiter's trail loops back on itself (retrograde) and its glow folds inward
    let s = spaceBg(t);
    const L = eio(u / (D * .8)); let d = '';
    for (let i = 0; i <= 60 * L; i++) { const q = i / 60, x = 140 + q * 520 - Math.sin(q * Math.PI * 2) * 0 + (q > .45 && q < .8 ? -Math.sin((q - .45) / .35 * Math.PI) * 120 : 0), y = 820 - Math.sin(Math.min(1, Math.max(0, (q - .45) / .35)) * Math.PI * 2) * 60; d += (i ? ' L' : 'M') + x + ',' + Y(y); }
    s += `<path d="${d}" fill="none" stroke="#f3c98e" stroke-width="3" stroke-dasharray="3 12" opacity=".7"/>`;
    const inward = eo((u - 1.4) / 1.2);
    s += `<circle cx="580" cy="${Y(780)}" r="${300 - 140 * inward}" fill="none" stroke="#f3c98e" stroke-width="2" opacity="${.5 * (1 - inward * .4)}"/><circle cx="580" cy="${Y(780)}" r="${260 - 100 * inward}" fill="#e0a86e" opacity="${.12 + .1 * inward}" filter="url(#blur20)"/>`;
    s += planet('jupiter', 580, 780, 145, 1, t);
    s += `<text x="580" y="${Y(1010)}" text-anchor="middle" font-family="Jost" font-size="30" letter-spacing="12" fill="#f3c98e" opacity="${eo((u - .5) / .5)}">JUPITER · GROWTH</text>`;
    return flakes(t, 25) + s;
  },
  sky(u, D, t) { // on a snowy rock: shooting stars (13th), the longest night (21st), then the supermoon climbs (24th)
    let s = rock(540, 1110, 220) + pine(110, 1090, 140) + pine(960, 1085, 130);
    for (let k = 0; k < 6; k++) s += meteor(t, k, 700 + rnd(k) * 420, 380 + rnd(k + 3) * 280, 1.3 + rnd(k + 9) * .9);
    const m = eio((u - D * .4) / (D * .55));
    s += planet('moon', 230, 1040 - m * 370, 70 + m * 55, cl((u - D * .4) / .4), t);
    s += `<circle cx="230" cy="${Y(1040 - m * 370)}" r="${200 + m * 60}" fill="#fff3dc" opacity="${.12 * m}" filter="url(#blur20)"/>`;
    return flakes(t, 20) + s + man(495, Y(865), .75, { la: 10, ra: 150, look: 16 }, t) + woman(585, Y(868), .75, { la: 150, ra: 10, look: 16 }, t, { flip: true });
  },
  ritual(u, D, t) { // her room: the alarm reads 00:12 in the dark, then 12:12 as the sun pours in; she speaks the sentence
    const day = eio((u - D * .42) / .9);
    let s = `<path d="M300,${Y(1145)} L300,${Y(665)} Q540,${Y(365)} 780,${Y(665)} L780,${Y(1145)}Z" fill="#ffe2b0" opacity="${.45 * day}"/>`;
    s += `<path d="M300,${Y(1145)} L780,${Y(1145)} L1000,${Y(1700)} L120,${Y(1700)}Z" fill="#ffe2b0" opacity="${.18 * day}" filter="url(#blur20)"/>`;
    const nx = 860, ny = Y(1240);
    s += `<g filter="url(#ppr)"><rect x="${nx - 90}" y="${ny - 110}" width="180" height="110" rx="8" fill="${C.m1}"/><rect x="${nx - 90}" y="${ny - 110}" width="180" height="14" rx="6" fill="${C.gold}" opacity=".6"/></g>`;
    const ring = (u > .5 && u < 1.6) || (u > D * .42 + .3 && u < D * .42 + 1.4), sh = ring ? Math.sin(t * 60) * 3 : 0, txt = u < D * .42 ? '00:12' : '12:12';
    s += `<g transform="translate(${nx + sh},${ny - 112})" filter="url(#ppr)"><rect x="-70" y="-74" width="140" height="74" rx="18" fill="${C.cream}"/><rect x="-56" y="-62" width="112" height="46" rx="8" fill="${C.sky0}"/>
      <text x="0" y="-30" text-anchor="middle" font-family="Jost" font-size="36" fill="${day > .5 ? C.gold : C.rose}" letter-spacing="2">${txt}</text><circle cx="-50" cy="-80" r="12" fill="${C.gold}"/><circle cx="50" cy="-80" r="12" fill="${C.gold}"/></g>`;
    if (ring) for (let k = 0; k < 3; k++) s += `<path d="M${nx - 95 - k * 16},${ny - 220 - k * 6} q-10,20 0,40" stroke="${C.gold}" stroke-width="4" fill="none" opacity=".8"/><path d="M${nx + 95 + k * 16},${ny - 220 - k * 6} q10,20 0,40" stroke="${C.gold}" stroke-width="4" fill="none" opacity=".8"/>`;
    const sp = cl((u - D * .62) / .3);
    s += `<g opacity="${sp}"><circle cx="460" cy="${Y(980)}" r="70" fill="${C.gold}" opacity=".35" filter="url(#blur20)"/>${star(460, Y(980), 12, C.gold2, 1)}</g>`;
    if (day > 0) s += planet('sun', 640, 520, 60, day * .9, t);
    return s + woman(440, Y(900), .95, { la: 40, ra: 130 * sp + 10, look: 4 }, t);
  },
  cta(u, D, t) { // purple dawn: they sit high on the rock, a little bubble says 12
    let s = `<rect x="-40" y="${Y(500)}" width="1160" height="600" fill="url(#dawnglow)"/><defs><linearGradient id="dawnglow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.hz}" stop-opacity="0"/><stop offset="1" stop-color="${C.hz}" stop-opacity=".35"/></linearGradient></defs>`;
    s += rock(540, 1110, 220) + pine(100, 1090, 140) + pine(180, 1080, 100) + pine(970, 1085, 130);
    const q = eb((u - .4) / .5), bx = 690, by = Y(820);
    s += `<g opacity="${cl((u - .4) / .2)}" transform="translate(${bx} ${by}) scale(${.4 + .6 * q}) translate(${-bx} ${-by})" filter="url(#ppr)"><rect x="${bx - 80}" y="${by - 70}" width="160" height="120" rx="40" fill="${C.cream}"/><path d="M${bx - 40},${by + 44} L${bx - 70},${by + 90} L${bx - 6},${by + 48}Z" fill="${C.cream}"/>
      <text x="${bx}" y="${by + 22}" text-anchor="middle" font-family="Cinzel" font-weight="600" font-size="78" fill="${C.sky2}">12</text></g>`;
    return flakes(t, 30) + s + man(490, Y(865), .75, { la: 10, ra: 30, look: 6 }, t) + woman(590, Y(868), .75, { la: 30, ra: 70, look: 8 }, t, { flip: true });
  },
};
