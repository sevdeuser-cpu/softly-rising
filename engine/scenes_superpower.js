// Scenes for "Each zodiac sign's hidden superpower" — original 001–006 framing (mountains, emblem, counter, word-pop captions,
// classic transitions); each sign gets its own rich, topic-specific illustrated mini-scene.
var EL = { fire: ["#ffd2a8", "#ff8f6a", "#c4462e"], earth: ["#fff0cc", "#e7c98e", "#9c7a44"], air: ["#f2f4ff", "#c4ccf4", "#7a84c4"], water: ["#e8fbff", "#9fd6e8", "#4f8fb0"] };
var SIGNS = ["aries","taurus","gemini","cancer","leo","virgo","libra","scorpio","sagittarius","capricorn","aquarius","pisces"];
var SG = {aries:"♈",taurus:"♉",gemini:"♊",cancer:"♋",leo:"♌",virgo:"♍",libra:"♎",scorpio:"♏",sagittarius:"♐",capricorn:"♑",aquarius:"♒",pisces:"♓"};
var ELOF = {aries:"fire",leo:"fire",sagittarius:"fire",taurus:"earth",virgo:"earth",capricorn:"earth",gemini:"air",libra:"air",aquarius:"air",cancer:"water",scorpio:"water",pisces:"water"};
var EY = 610;
var handR = (x, y, a, sc = SC) => [x + (-13 + 53 * Math.sin(a * Math.PI / 180)) * sc, y + (62 + 53 * Math.cos(a * Math.PI / 180)) * sc];
var handL = (x, y, a, sc = SC) => [x + (13 - 53 * Math.sin(a * Math.PI / 180)) * sc, y + (62 + 53 * Math.cos(a * Math.PI / 180)) * sc];
function emblem(sign, x, y, r, op = 1, pop = POP) {
  y -= LIFT; const [a, b] = EL[ELOF[sign]];
  return `<g opacity="${op}" transform="translate(${x} ${y}) scale(${pop})"><circle r="${r * 2}" fill="${b}" opacity=".2" filter="url(#blur20)"/>
    <circle r="${r}" fill="${C.sky1}" stroke="${C.gold}" stroke-width="${r * .06}" filter="url(#ppr)"/><circle r="${r * .84}" fill="none" stroke="${b}" stroke-width="2" opacity=".6"/>
    <text y="${r * .06}" text-anchor="middle" dominant-baseline="central" font-family="DejaVu Sans" font-size="${r * 1.05}" fill="${a}" filter="url(#glow)">${SG[sign]}</text></g>`;
}
var glowDot = (x, y, r, col, op = 1) => `<circle cx="${x}" cy="${y}" r="${r * 3}" fill="${col}" opacity="${.18 * op}" filter="url(#blur8)"/><circle cx="${x}" cy="${y}" r="${r}" fill="${col}" opacity="${op}"/>`;
var aura = (x, y, r, col, op) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${col}" opacity="${op}" filter="url(#blur20)"/>`;
var embers = (x, y, u, n, col, spread = 120, h = 420) => { let s = ''; for (let k = 0; k < n; k++) { const ph = (u * .45 + rnd(k + 70)) % 1; s += glowDot(x + (rnd(k) - .5) * spread + Math.sin(ph * 7 + k) * 20, y - ph * h, 2 + rnd(k + 9) * 3, col, Math.sin(ph * Math.PI)); } return s; };
var flower = (x, y, s, col) => `<g transform="translate(${x},${y}) scale(${s})">${[0, 1, 2, 3, 4].map(j => `<ellipse cx="0" cy="-10" rx="7" ry="12" transform="rotate(${j * 72})" fill="${col}"/>`).join('')}<circle r="5" fill="${C.gold}"/></g>`;
var nightTint = op => `<rect x="-200" y="0" width="1500" height="2600" fill="#1a0d22" opacity="${op}"/>`;

var SCENES = {
  hook(u, D, t) { // the twelve signs orbit her on a tilted ellipse; a soft aura blooms
    let back = '', front = ''; const g = eo(u / 1.4);
    SIGNS.forEach((k, i) => { const a = u * .6 + i / 12 * Math.PI * 2, x = GX + Math.cos(a) * 340, y = GY + 120 + Math.sin(a) * 90, depth = (Math.sin(a) + 1) / 2;
      const e = emblem(k, x, y + LIFT, 26 + 14 * depth, (.45 + .55 * depth) * cl((u - i * .05) / .3), 1);
      if (Math.sin(a) < 0) back += e; else front += e; });
    return back + aura(GX, GY + 160, 260 * g, C.hz2, .25 * g) + woman(GX, GY, SC, { la: 30, ra: 30, look: 10 }, t) + front;
  },
  aries(u, D, t) { // a spark leaps from her hand and lights a flame-heart in his chest
    let s = emblem('aries', 540, EY, 92);
    const fly = eio((u - .6) / .8), lit = eo((u - 1.4) / .6), [hx, hy] = handR(GX - 200, GY, 95), tx = GX + 200, ty = GY + 120;
    if (fly > 0 && fly < 1) s += glowDot(lerp(hx, tx, fly), lerp(hy, ty, fly) - Math.sin(fly * Math.PI) * 120, 7, '#ffc07a') + embers(lerp(hx, tx, fly), lerp(hy, ty, fly), u * 3, 5, '#ff8f6a', 40, 60);
    s += woman(GX - 200, GY, SC, { la: 12, ra: 95, look: 4, lean: 4 }, t) + man(tx, GY, SC, { la: 12, ra: 12, look: lerp(-12, 8, lit) }, t, { flip: true });
    s += aura(tx, ty, 60 + 170 * lit, '#ff8f6a', .35 * lit) + (lit > 0 ? `<g transform="translate(${tx},${ty - 10}) scale(${lit * (1 + .06 * Math.sin(u * 10))})"><path d="M0,8 C-12,-6 -26,4 -14,16 L0,28 L14,16 C26,4 12,-6 0,8Z" transform="scale(2.4)" fill="#ff8f6a"/><path d="M0,30 C-10,10 -4,-4 0,-18 C4,-4 10,10 0,30Z" fill="#ffd27a"/></g>` : '');
    return s + embers(tx, ty, u, 12 * lit | 0, '#ffc07a', 140, 380);
  },
  taurus(u, D, t) { // vines run out from her hands along the ground and burst into flowers; a sapling blooms
    let s = emblem('taurus', 540, EY, 92);
    const g = eio((u - .3) / 2.2), x = GX;
    [-1, 1].forEach(d => { const L = 460 * g, path = `M${x + d * 20},${GY + 400} q${d * L * .3},-40 ${d * L * .55},0 t${d * L * .45},-10`;
      s += `<path d="${path}" stroke="#8a9a6a" stroke-width="7" fill="none" stroke-linecap="round"/>`;
      for (let k = 0; k < 6; k++) { const f = (k + 1) / 7, b = eb((g - f) / .2); if (b > 0) s += flower(x + d * (40 + f * L * .95), GY + 392 - Math.sin(f * 6) * 14, b * 1.4, [C.rose, C.hz2, '#fff6ea', C.gold][k % 4]); } });
    const tr = eio((u - 1.2) / 1.4), h = 300 * tr;
    if (tr > 0) { s += `<path d="M${x + 150},${GY + 400} q10,${-h * .5} 0,${-h}" stroke="#8a6a4e" stroke-width="${8 + 6 * tr}" fill="none" stroke-linecap="round"/>`;
      for (let k = 0; k < 9; k++) { const a = k / 9 * Math.PI * 2, q = eb((tr - .5 - k * .03) / .3); if (q > 0) s += `<circle cx="${x + 150 + Math.cos(a) * 70}" cy="${GY + 400 - h + Math.sin(a) * 50}" r="${30 * q}" fill="${k % 2 ? '#f5c3ba' : '#fff0f0'}" opacity=".92"/>`; } }
    for (let k = 0; k < 8; k++) { const ph = (u * .3 + rnd(k + 5)) % 1; if (tr > .8) s += `<ellipse cx="${x + 100 + rnd(k) * 200 + Math.sin(ph * 6) * 30}" cy="${GY + 120 + ph * 300}" rx="6" ry="4" fill="#f5c3ba" opacity="${1 - ph}"/>`; }
    return s + aura(x, GY + 380, 200 * g, '#b5c98a', .2 * g) + woman(x - 60, GY, SC, { la: 70, ra: 70, look: -8 }, t);
  },
  gemini(u, D, t) { // the frame splits into day and night; she stands on the seam, one hand in each world
    const sp = eio((u - .2) / .8), x = GX;
    let s = `<defs><clipPath id="gday"><rect x="-200" y="0" width="${740}" height="2600"/></clipPath><clipPath id="gnig"><rect x="540" y="0" width="900" height="2600"/></clipPath></defs>`;
    s += `<g clip-path="url(#gday)"><rect x="-200" y="0" width="1500" height="2600" fill="#ffd9a8" opacity="${.16 * sp}"/>${glowDot(260, 1000, 50 * sp, '#ffe2a8', sp)}${[0, 1, 2].map(k => `<ellipse cx="${200 + k * 120}" cy="${880 + k * 30}" rx="60" ry="16" fill="#fff" opacity="${.5 * sp}"/>`).join('')}</g>`;
    s += `<g clip-path="url(#gnig)">${nightTint(.5 * sp)}${[...Array(14)].map((_, k) => glowDot(570 + rnd(k) * 460, 760 + rnd(k + 3) * 420, 2.5, '#fff', sp * (.5 + .5 * Math.sin(u * 3 + k)))).join('')}<path d="M840,${990} a46,46 0 1 0 30,80 a36,36 0 1 1 -30,-80Z" fill="#fff6ea" opacity="${sp}"/></g>`;
    s += `<line x1="540" y1="700" x2="540" y2="${GY + 420}" stroke="${C.gold}" stroke-width="${3 * sp}" opacity="${sp}" filter="url(#glow)"/>` + emblem('gemini', 540, EY, 92);
    return s + woman(x, GY, SC, { la: 90 * sp + 10, ra: 90 * sp + 10, look: 6 }, t) + glowDot(...handL(x, GY, 90 * sp + 10), 6, '#fff6ea', sp) + glowDot(...handR(x, GY, 90 * sp + 10), 6, '#ffe2a8', sp);
  },
  cancer(u, D, t) { // a gold line draws a little house around them; a warm window glows; home
    let s = emblem('cancer', 540, EY, 92);
    const L = 2200, d = eio((u - .2) / 1.3), warm = eo((u - 1.3) / .5), hx = 540, by = GY + 420;
    s += aura(hx, GY + 200, 360 * warm, '#ffd28a', .28 * warm);
    s += `<path d="M${hx - 330},${by} L${hx - 330},${GY + 20} L${hx},${GY - 230} L${hx + 330},${GY + 20} L${hx + 330},${by} M${hx + 180},${GY - 110} L${hx + 180},${GY - 200} L${hx + 240},${GY - 200} L${hx + 240},${GY - 60}" fill="none" stroke="${C.gold}" stroke-width="7" stroke-linejoin="round" stroke-dasharray="${L}" stroke-dashoffset="${L * (1 - d)}" filter="url(#glow)"/>`;
    s += `<rect x="${hx - 60}" y="${GY - 90}" width="120" height="100" rx="8" fill="#ffd28a" opacity="${.85 * warm}" filter="url(#glow)"/><line x1="${hx}" y1="${GY - 90}" x2="${hx}" y2="${GY + 10}" stroke="${C.sky1}" stroke-width="5" opacity="${warm}"/><line x1="${hx - 60}" y1="${GY - 40}" x2="${hx + 60}" y2="${GY - 40}" stroke="${C.sky1}" stroke-width="5" opacity="${warm}"/>`;
    for (let k = 0; k < 3; k++) { const ph = (u * .5 + k / 3) % 1; s += `<path d="M${hx + 210},${GY - 210 - ph * 120} q-12,-16 0,-32" stroke="#fff6ea" stroke-width="5" fill="none" opacity="${warm * (1 - ph) * .6}"/>`; }
    return s + woman(hx - 150, GY, SC, { la: 12, ra: lerp(12, 60, warm), look: 4 }, t) + man(hx + 150, GY, SC, { la: lerp(12, 60, warm), ra: 12, look: 4 }, t, { flip: true });
  },
  leo(u, D, t) { // dark scene; she walks in carrying a small sun and the darkness pulls back around her
    const walk = eio(u / 1.6), x = lerp(GX - 380, GX - 40, walk), R = 120 + 900 * eio((u - .8) / 1.6), [hx, hy] = handR(x, GY, 120);
    let s = `<defs><radialGradient id="leog"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="1"/></radialGradient><mask id="leom"><rect x="-200" y="0" width="1500" height="2600" fill="#fff"/><circle cx="${hx}" cy="${hy - 40}" r="${R}" fill="url(#leog)"/><circle cx="${hx}" cy="${hy - 40}" r="${R * .55}" fill="#000"/></mask></defs>`;
    for (let k = 0; k < 9; k++) { const b = eb((R - 200 - k * 70) / 200); if (b > 0) s += flower(160 + k * 95, GY + 400 - (k % 2) * 20, b * 1.5, [C.rose, C.gold, '#fff6ea'][k % 3]); }
    s += `<g mask="url(#leom)">${nightTint(.75)}</g>` + emblem('leo', 540, EY, 92);
    s += woman(x, GY - Math.abs(Math.sin(u * 8)) * 5 * (1 - walk), SC, { la: 20 + 25 * Math.sin(u * 8) * (1 - walk), ra: 120, look: 6 }, t);
    for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2 + u * .5; s += `<line x1="${hx + Math.cos(a) * 46}" y1="${hy - 40 + Math.sin(a) * 46}" x2="${hx + Math.cos(a) * 70}" y2="${hy - 40 + Math.sin(a) * 70}" stroke="#ffd27a" stroke-width="5" stroke-linecap="round"/>`; }
    return s + aura(hx, hy - 40, 140, '#ffd27a', .45) + glowDot(hx, hy - 40, 34, '#ffe2a8');
  },
  virgo(u, D, t) { // broken star lines are stitched back together with golden thread into a heart constellation
    let s = emblem('virgo', 540, EY, 92);
    const P = [[540, 1220], [440, 1080], [360, 1120], [380, 1220], [540, 1380], [700, 1220], [720, 1120], [640, 1080]];
    P.forEach(([x, y], i) => s += glowDot(x, y, 6 + 2 * Math.sin(u * 4 + i), '#fff6ea'));
    for (let i = 0; i < P.length; i++) { const [x1, y1] = P[i], [x2, y2] = P[(i + 1) % P.length], q = eio((u - .5 - i * .17) / .25);
      if (q <= 0) { s += `<line x1="${x1}" y1="${y1}" x2="${lerp(x1, x2, .3)}" y2="${lerp(y1, y2, .3)}" stroke="${C.gold}" stroke-width="2" opacity=".35" stroke-dasharray="4 6"/>`; continue; }
      s += `<line x1="${x1}" y1="${y1}" x2="${lerp(x1, x2, q)}" y2="${lerp(y1, y2, q)}" stroke="${C.gold}" stroke-width="4" filter="url(#glow)"/>`;
      if (q < 1) s += `<g transform="translate(${lerp(x1, x2, q)},${lerp(y1, y2, q)}) rotate(${Math.atan2(y2 - y1, x2 - x1) * 57.3})"><rect x="-18" y="-2" width="26" height="4" rx="2" fill="#e9e2f2"/><circle cx="-14" cy="0" r="3" fill="none" stroke="#e9e2f2" stroke-width="1.5"/></g>`; }
    const done = eo((u - 1.9) / .5);
    return s + aura(540, 1220, 260 * done, C.rose, .25 * done) + woman(GX - 300, GY + 30, SC * .95, { la: 12, ra: 100 + Math.sin(u * 12) * 8 * (1 - done), look: 10 }, t);
  },
  libra(u, D, t) { // a storm of rain and cloud; she lifts glowing scales; as they level, the sky clears
    const lev = eio((u - .4) / 1.1), calm = eo((u - 1.1) / .7), tilt = (1 - lev) * 16 * Math.sin(u * 5);
    let s = nightTint(.4 * (1 - calm));
    for (let i = 0; i < 60 * (1 - calm); i++) { const x = rnd(i) * 1100, y = 800 + ((rnd(i + 3) * 700 + u * 900) % 800); s += `<line x1="${x}" y1="${y}" x2="${x - 12}" y2="${y + 38}" stroke="#c4ccf4" stroke-width="3" opacity=".5"/>`; }
    [[260, 860], [760, 840], [520, 800]].forEach(([cx, cy], k) => s += `<ellipse cx="${cx + (k - 1) * 300 * calm}" cy="${cy}" rx="${220 - 40 * k}" ry="60" fill="#5e3a5c" opacity="${.85 * (1 - calm)}" filter="url(#ppr)"/>`);
    s += emblem('libra', 540, EY, 92) + aura(540, GY - 40, 400 * calm, C.hz2, .22 * calm);
    const [hx, hy] = handR(GX, GY, 165), bx = hx, by = hy - 60;
    s += woman(GX, GY, SC, { la: 20, ra: 165, look: 12 }, t);
    s += `<g transform="translate(${bx},${by})" filter="url(#glow)"><line x1="0" y1="0" x2="0" y2="60" stroke="${C.gold}" stroke-width="5"/><g transform="rotate(${tilt})"><line x1="-110" y1="0" x2="110" y2="0" stroke="${C.gold}" stroke-width="6"/>
      ${[-1, 1].map(d => `<g transform="translate(${d * 110},0) rotate(${-tilt})"><line x1="0" y1="0" x2="-26" y2="56" stroke="${C.gold}" stroke-width="2"/><line x1="0" y1="0" x2="26" y2="56" stroke="${C.gold}" stroke-width="2"/><path d="M-34,56 Q0,84 34,56Z" fill="${C.gold}"/></g>`).join('')}</g><circle r="9" fill="${C.gold2}"/></g>`;
    return s;
  },
  scorpio(u, D, t) { // in deep dark, her gaze is a soft beam; inside it a hidden path of stars and a key appear
    const x = GX - 260, sw = Math.sin(u * 1.2) * 12 - 8, beam = eo((u - .3) / .5);
    let s = `<defs><mask id="scm"><rect x="-200" y="0" width="1500" height="2600" fill="#000"/><path d="M${x + 20},${GY + 40} L${1150},${GY + 40 + Math.tan((sw - 14) * Math.PI / 180) * 900} L${1150},${GY + 40 + Math.tan((sw + 14) * Math.PI / 180) * 900}Z" fill="#fff" filter="url(#blur8)" opacity="${beam}"/></mask></defs>`;
    let hidden = ''; for (let k = 0; k < 7; k++) hidden += glowDot(x + 140 + k * 100, GY + 60 + Math.sin(k * 1.3) * 60 + k * 6, 6, C.gold2);
    hidden += `<path d="M${x + 140},${GY + 60} ${[...Array(7)].map((_, k) => `L${x + 140 + k * 100},${GY + 60 + Math.sin(k * 1.3) * 60 + k * 6}`).join(' ')}" stroke="${C.gold}" stroke-width="2" fill="none" stroke-dasharray="5 8"/>`;
    hidden += `<g transform="translate(${x + 760},${GY + 120}) rotate(-20)" filter="url(#glow)"><circle r="14" fill="none" stroke="${C.gold}" stroke-width="6"/><rect x="12" y="-3" width="46" height="6" fill="${C.gold}"/><rect x="46" y="3" width="6" height="12" fill="${C.gold}"/></g>`;
    s += nightTint(.72) + emblem('scorpio', 540, EY, 92) + `<g mask="url(#scm)"><rect x="-200" y="0" width="1500" height="2600" fill="#fff6ea" opacity=".12"/>${hidden}</g>`;
    return s + woman(x, GY, SC, { la: 12, ra: 30, look: 4 }, t);
  },
  sagittarius(u, D, t) { // a glowing arrow threads a path through forked trails to a star on the horizon; she follows
    let s = emblem('sagittarius', 540, EY, 92);
    [[0, 1], [1, -1], [2, 1]].forEach(([k, d]) => s += `<path d="M${200 + k * 230},${GY + 400 - k * 60} q${d * 80},-40 ${d * 160},-30" stroke="#fff" stroke-width="4" opacity=".18" fill="none" stroke-dasharray="8 10"/>`);
    const pts = [[160, GY + 410], [340, GY + 350], [470, GY + 300], [640, GY + 250], [820, GY + 170], [940, GY + 60]], f = eio((u - .3) / 1.6) * (pts.length - 1), i0 = Math.min(pts.length - 2, Math.floor(f)), fr = f - i0;
    let path = `M${pts[0][0]},${pts[0][1]}`; for (let k = 1; k <= i0; k++) path += ` L${pts[k][0]},${pts[k][1]}`; const ax = lerp(pts[i0][0], pts[i0 + 1][0], fr), ay = lerp(pts[i0][1], pts[i0 + 1][1], fr); path += ` L${ax},${ay}`;
    s += `<path d="${path}" stroke="${C.gold}" stroke-width="5" fill="none" filter="url(#glow)"/>` + glowDot(940, GY + 50, 12 + 6 * eo((u - 1.9) / .4), C.gold2) + aura(940, GY + 50, 120, C.gold2, .3);
    s += `<g transform="translate(${ax},${ay}) rotate(${Math.atan2(pts[i0 + 1][1] - pts[i0][1], pts[i0 + 1][0] - pts[i0][0]) * 57.3})" filter="url(#glow)"><rect x="-50" y="-3" width="50" height="6" fill="${C.gold2}"/><path d="M0,-11 L20,0 L0,11Z" fill="${C.gold2}"/></g>`;
    const w = eio((u - .9) / 1.6);
    return s + woman(lerp(GX - 400, GX - 200, w), GY, SC, { la: 20 + 20 * Math.sin(u * 8) * w, ra: 70, look: 10, lean: 4 }, t);
  },
  capricorn(u, D, t) { // a towering peak with a golden switchback path; she climbs to the top where a star waits
    let s = emblem('capricorn', 540, EY, 92);
    s += `<path d="M120,${GY + 420} L540,${GY - 190} L960,${GY + 420}Z" fill="${C.m1}" filter="url(#ppr)"/><path d="M540,${GY - 190} L480,${GY - 95} L515,${GY - 105} L540,${GY - 70} L572,${GY - 110} L602,${GY - 95}Z" fill="#fff6ea" opacity=".85"/>`;
    const P = [[260, GY + 410], [720, GY + 260], [360, GY + 120], [640, GY - 20], [480, GY - 90], [540, GY - 175]];
    const L = 2400, d = eio((u - .2) / 1.5);
    s += `<path d="M${P.map(p => p.join(',')).join(' L')}" stroke="${C.gold}" stroke-width="5" fill="none" stroke-dasharray="${L}" stroke-dashoffset="${L * (1 - d)}" filter="url(#glow)"/>`;
    const f = d * (P.length - 1), i0 = Math.min(P.length - 2, Math.floor(f)), fr = f - i0, cx = lerp(P[i0][0], P[i0 + 1][0], fr), cy = lerp(P[i0][1], P[i0 + 1][1], fr);
    s += woman(cx, cy - 150, SC * .36, { la: 40 + 30 * Math.sin(u * 10), ra: 40 - 30 * Math.sin(u * 10), look: 8 }, t);
    const top = eb((u - 1.7) / .4);
    return s + (top > 0 ? star(540, GY - 235, 26 * top, C.gold2, 1) + aura(540, GY - 235, 160 * top, C.gold2, .35) : '');
  },
  aquarius(u, D, t) { // she opens her palm and a round window shows tomorrow: a sunrise over a lit city, time rings spin
    let s = emblem('aquarius', 540, EY, 92);
    const o = eb((u - .4) / .6), cx = 600, cy = GY - 20, R = 210 * Math.max(0, o);
    if (R > 1) { s += `<defs><clipPath id="aqc"><circle cx="${cx}" cy="${cy}" r="${R}"/></clipPath></defs>`;
      let inner = `<rect x="${cx - 220}" y="${cy - 220}" width="440" height="440" fill="#ffc79a"/><circle cx="${cx}" cy="${cy + 40}" r="70" fill="#fff1d2"/>`;
      for (let k = 0; k < 8; k++) { const h = 60 + rnd(k) * 90; inner += `<rect x="${cx - 200 + k * 52}" y="${cy + 120 - h}" width="40" height="${h + 100}" fill="${C.m2}"/>`; for (let r = 0; r < 3; r++) inner += `<rect x="${cx - 190 + k * 52}" y="${cy + 132 - h + r * 26}" width="8" height="10" fill="#ffe7a8"/>`; }
      s += `<g clip-path="url(#aqc)">${inner}</g>`;
      [1.12, 1.25].forEach((f, k) => s += `<circle cx="${cx}" cy="${cy}" r="${R * f}" fill="none" stroke="#c4ccf4" stroke-width="3" stroke-dasharray="14 10" transform="rotate(${(k ? -1 : 1) * u * 60} ${cx} ${cy})" opacity=".8"/>`);
      s += `<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="${C.gold}" stroke-width="6" filter="url(#glow)"/>`; }
    return woman(GX - 230, GY, SC, { la: 12, ra: 95, look: 8 }, t) + s;
  },
  pisces(u, D, t) { // a dream portal opens on the ground; light-fish swim around her as she steps into it
    let s = emblem('pisces', 540, EY, 92);
    const op = eb((u - .2) / .6), step = eio((u - .8) / 1.1), px = 600, py = GY + 380;
    s += `<defs><radialGradient id="pg2"><stop offset="0" stop-color="#e8fbff"/><stop offset=".5" stop-color="#9fd6e8"/><stop offset="1" stop-color="${C.sky2}" stop-opacity="0"/></radialGradient></defs>`;
    s += `<ellipse cx="${px}" cy="${py}" rx="${220 * Math.max(0, op)}" ry="${60 * Math.max(0, op)}" fill="url(#pg2)" opacity=".95"/><ellipse cx="${px}" cy="${py}" rx="${220 * Math.max(0, op)}" ry="${60 * Math.max(0, op)}" fill="none" stroke="${C.gold}" stroke-width="3" filter="url(#glow)"/>`;
    for (let k = 0; k < 4; k++) { const a = u * 1.4 + k / 4 * Math.PI * 2, fx = px + Math.cos(a) * 260, fy = GY + 150 + Math.sin(a) * 140;
      s += `<g transform="translate(${fx},${fy}) rotate(${a * 57.3 + 90})" opacity="${op}"><ellipse rx="22" ry="10" fill="#9fd6e8" opacity=".85" filter="url(#glow)"/><path d="M-20,0 L-34,-10 L-34,10Z" fill="#9fd6e8"/></g>`; }
    for (let k = 0; k < 8; k++) { const ph = (u * .5 + rnd(k)) % 1; s += `<circle cx="${px - 100 + rnd(k + 2) * 200}" cy="${py - ph * 360}" r="${4 + rnd(k) * 5}" fill="none" stroke="#e8fbff" stroke-width="2" opacity="${(1 - ph) * op}"/>`; }
    const wx = lerp(GX - 160, px, step);
    return s + woman(wx, GY + 30 * step, SC, { la: 40, ra: 40, look: 6 }, t, { op: 1 - .65 * cl((step - .6) / .4) });
  },
  cta(u, D, t) { // every sign's power at once: twelve emblems in an arc, sparkles, both of them looking up
    let s = '';
    SIGNS.forEach((k, i) => { const a = Math.PI + (i + .5) / 12 * Math.PI, x = 540 + Math.cos(a) * 420, y = 880 + Math.sin(a) * 230; s += emblem(k, x, y, 36, cl((u - i * .05) / .2), eb((u - i * .05) / .4)); });
    return s + embers(540, GY + 300, u, 16, C.gold2, 700, 500) + woman(GX - 170, GY, SC, { la: 12, ra: 30, look: 12 }, t) + man(GX + 170, GY, SC, { la: 30, ra: 12, look: 12 }, t, { flip: true });
  },
};
