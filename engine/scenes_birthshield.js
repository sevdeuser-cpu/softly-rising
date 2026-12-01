// Scenes for "Your birth month has been protecting you from one feeling" — 12 months, each a character holding the
// sign's shield; the month's feeling flies in as a word and shatters on it; then a small scene acts out the second line.
// Timings come from the voice timeline (word times), so animation lands on the spoken words.
var EL = { fire: "#ff8f6a", earth: "#e7c98e", air: "#c4ccf4", water: "#9fd6e8" };
var ELOF = { m01: "earth", m02: "air", m03: "water", m04: "fire", m05: "earth", m06: "air", m07: "water", m08: "fire", m09: "earth", m10: "air", m11: "water", m12: "fire" };
var MONTHS = ["JAN","FEB","MAR","APR","MAY","JUN","JUL","AUG","SEP","OCT","NOV","DEC"], GLY = "♑♒♓♈♉♊♋♌♍♎♏♐";
var AUID = 0;
var aura = (x, y, r, col, op) => { if (r <= 0 || op <= 0) return ''; const id = 'bs' + (AUID++); return `<defs><radialGradient id="${id}"><stop offset="0" stop-color="${col}" stop-opacity="${Math.min(1, op * 1.6)}"/><stop offset=".45" stop-color="${col}" stop-opacity="${op * .6}"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></radialGradient></defs><circle cx="${x}" cy="${y}" r="${r}" fill="url(#${id})"/>`; };
var glowDot = (x, y, r, col, op = 1) => aura(x, y, r * 4, col, .5 * op) + `<circle cx="${x}" cy="${y}" r="${r}" fill="${col}" opacity="${op}"/>`;
var nightTint = op => `<rect x="-300" y="0" width="1700" height="2600" fill="#170b1f" opacity="${op}"/>`;
var hand = (x, y, a, sc) => [x + (-13 + 53 * Math.sin(a * Math.PI / 180)) * sc, y + (62 + 53 * Math.cos(a * Math.PI / 180)) * sc];

// a heater shield with a golden rim and the sign glyph (or a heart); glow = element colour halo
function shield(x, y, s, glyph, col, glow = 0, op = 1, flash = 0) {
  const P = 'M0,-70 C24,-62 46,-62 62,-70 C64,-10 50,40 0,78 C-50,40 -64,-10 -62,-70 C-46,-62 -24,-62 0,-70Z';
  return `<g opacity="${op}">` + aura(x, y, 130 * s * (glow + .2), col, .45 * (glow + .2)) + `<g transform="translate(${x},${y}) scale(${s})" filter="url(#ppr)"><path d="${P}" fill="#6a4a5e"/><path d="${P}" fill="${col}" opacity=".18"/><path d="${P}" fill="none" stroke="${C.gold}" stroke-width="6"/>
    <path d="M0,-58 C20,-52 38,-52 50,-58 C51,-12 40,30 0,62" fill="none" stroke="#fff" stroke-opacity=".18" stroke-width="3"/>
    ${glyph === 'heart' ? `<path transform="translate(0,-14) scale(1.7)" d="M0,8 C-12,-6 -26,4 -14,16 L0,28 L14,16 C26,4 12,-6 0,8Z" fill="${C.rose}"/>` : `<text y="6" text-anchor="middle" dominant-baseline="central" font-family="DejaVu Sans" font-size="58" fill="${C.gold2}" filter="url(#glow)">${glyph}</text>`}
    <path d="${P}" fill="#fff" opacity="${.7 * flash}"/></g></g>`;
}
// the four characters; kid is smaller (feet stay on the ground)
function actor(who, x, pose, t, o = {}) {
  if (who === 'girl') return woman(x, GY, SC, pose, t, o);
  if (who === 'man') return man(x, GY, SC, pose, t, o);
  const sc = who === 'kid' ? SC * .72 : SC * .98; return person(x, GY + 250 * (SC - sc), sc, pose, t, Object.assign({ who }, o));
}
var actorScale = who => who === 'kid' ? SC * .72 : who === 'grandpa' ? SC * .98 : SC;
var actorY = who => GY + 250 * (SC - actorScale(who));
// word times from the voice timeline → scene time u
function wordU(id, re, nth = 0) { const sg = TL.segments.find(s => s.id === id); let n = 0; for (const w of sg.words) if (re.test(w.w)) { if (n++ === nth) return w.t - sg.start + .37; } return 1.5; }
function secondSentenceU(id) { const sg = TL.segments.find(s => s.id === id); const ws = sg.words; for (let i = 1; i < ws.length; i++) if (/[.:]$/.test(ws[i - 1].w) && i > 3) return ws[i].t - sg.start + .37; return 3; }
// the feeling word flies in from the right and shatters on the shield at uHit
function feelingWord(txt, sx, sy, u, uHit) {
  const f = eio((u - (uHit - 1.1)) / 1.1); let s = '';
  if (f > 0 && f < 1) { const x = lerp(1180, sx + 70, f), y = sy - 40 + Math.sin(f * 7) * 30;
    s += aura(x + 60, y - 10, 120, '#3a2a44', .5) + `<text x="${x}" y="${y}" font-family="Instrument" font-style="italic" font-size="54" fill="#cdbfd8" opacity="${.4 + .6 * f}">${txt}</text>`; }
  const b = cl((u - uHit) / .8);
  if (b > 0 && b < 1) for (let k = 0; k < 14; k++) { const a = -Math.PI / 2 + (k / 13 - .5) * 2.6; s += glowDot(sx + 60 + Math.cos(a) * 220 * eo(b), sy - 10 + Math.sin(a) * 160 * eo(b) + 60 * b * b, 3 + 3 * (1 - b), k % 3 ? C.gold2 : '#fff', 1 - b); }
  return s;
}
// one month: actor + shield + flying feeling word + the scene-specific "after" layer
function month(id, u, D, t, after) {
  const sg = TL.segments.find(s => s.id === id), who = sg.who, col = EL[ELOF[id]], sc = actorScale(who), ay = actorY(who);
  const ax = GX - 170, raise = eb((u - .15) / .5), uHit = wordU(id, new RegExp('^' + sg.feel.split(' ').pop().replace(/[^a-z]/g, ''), 'i')) + .25, hit = cl((u - uHit) / .12) * (1 - cl((u - uHit - .12) / .5));
  const ra = 80 * raise + 10, [hx, hy] = hand(ax, ay, ra, sc), sx = hx + 55 * (sc / SC), sy = hy - 20, uA = secondSentenceU(id);
  const back = after ? after(u, uA, { ax, ay, sx, sy, sc, col, who, t }) : { under: '', over: '' };
  return (back.under || '') + actor(who, ax, { la: 14, ra, look: 4, lean: -6 * hit }, t) + shield(sx, sy, .95 * (sc / SC) * (.6 + .4 * raise), GLY[+id.slice(1) - 1], col, cl((u - uHit) / .4) * .8, cl(raise * 2), hit) +
    feelingWord(sg.feel, sx, sy, u, uHit) + (back.over || '');
}

var SCENES = {
  hook(u, D, t) { // dynamic open: twelve shields slam in around her one after another (fast), month names flash, then a heart-shield rises
    let s = ''; const shake = u < 1.1 ? Math.sin(u * 70) * 6 * (1 - u / 1.1) : 0;
    for (let i = 0; i < 12; i++) { const ti = .06 + i * .075, p = eb((u - ti) / .18), a = -Math.PI / 2 + i / 12 * Math.PI * 2, x = GX + Math.cos(a) * 360, y = GY + 160 + Math.sin(a) * 250;
      if (p > 0) s += shield(x, y, .45 * p, GLY[i], EL[ELOF['m' + String(i + 1).padStart(2, '0')]], .5 * (1 - cl((u - ti - .2) / .5)), 1 - .4 * cl((u - 1.6) / .8), cl(1 - (u - ti) / .12));
      if (u > ti && u < ti + .075) s += `<text x="${GX}" y="${GY + 600}" text-anchor="middle" font-family="Cinzel" font-weight="600" font-size="80" fill="${C.gold2}" opacity=".85">${MONTHS[i]}</text>`; }
    const big = eb((u - 1.1) / .5), [hx, hy] = hand(GX, GY, 80 * big + 10, SC);
    if (u > 1.0 && u < 1.25) s += `<rect x="-300" y="0" width="1700" height="2600" fill="#fff6ea" opacity="${.28 * (1 - (u - 1.0) / .25)}"/>`;
    return `<g transform="translate(${shake},${-shake * .6})">` + s + woman(GX, GY, SC, { la: 14, ra: 80 * big + 10, look: 6 }, t) + shield(hx + 60, hy - 20, .95 * big, 'heart', C.rose, .7, cl(big * 2)) + `</g>`;
  },
  intro(u, D, t) { // a wheel of the twelve months; the Sun travels round it; shields appear on "shield"
    const cx = 540, cy = 1000, R = 300, uSh = wordU('intro', /^shield/i), sa = -Math.PI / 2 + eio((u - .3) / Math.max(1, uSh - .5)) * Math.PI * 2;
    let s = `<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="${C.gold}" stroke-width="3" opacity=".6"/><circle cx="${cx}" cy="${cy}" r="${R - 60}" fill="none" stroke="${C.gold}" stroke-width="1.5" opacity=".35"/>`;
    for (let i = 0; i < 12; i++) { const a = -Math.PI / 2 + (i + .5) / 12 * Math.PI * 2, lx = cx + Math.cos(a) * (R + 46), ly = cy + Math.sin(a) * (R + 46), on = Math.abs(((sa - a + 3 * Math.PI) % (2 * Math.PI)) - Math.PI) < .3;
      s += `<line x1="${cx + Math.cos(a - .26) * (R - 60)}" y1="${cy + Math.sin(a - .26) * (R - 60)}" x2="${cx + Math.cos(a - .26) * R}" y2="${cy + Math.sin(a - .26) * R}" stroke="${C.gold}" stroke-width="1.5" opacity=".4"/>`;
      s += `<text x="${lx}" y="${ly + 10}" text-anchor="middle" font-family="Jost" font-size="26" letter-spacing="3" fill="${on ? C.gold2 : '#d9c6d8'}" opacity="${on ? 1 : .55}">${MONTHS[i]}</text>`;
      s += `<text x="${cx + Math.cos(a) * (R - 30)}" y="${cy + Math.sin(a) * (R - 30) + 2}" text-anchor="middle" dominant-baseline="central" font-family="DejaVu Sans" font-size="30" fill="${C.gold2}" opacity="${on ? 1 : .45}">${GLY[i]}</text>`;
      const sp = eb((u - uSh - i * .05) / .3); if (sp > 0) s += shield(cx + Math.cos(a) * (R - 130), cy + Math.sin(a) * (R - 130), .32 * sp, GLY[i], EL[ELOF['m' + String(i + 1).padStart(2, '0')]], .3); }
    s += glowDot(cx + Math.cos(sa) * R, cy + Math.sin(sa) * R, 16, '#ffe2a8') + aura(cx + Math.cos(sa) * R, cy + Math.sin(sa) * R, 110, '#ffc07a', .5);
    return s + woman(GX - 330, GY + 40, SC * .92, { la: 14, ra: 150, look: 14 }, t);
  },
  m01(u, D, t) { return month('m01', u, D, t, (u, uA, o) => { // a golden path zig-zags up a peak; a small light keeps climbing
    const d = eio((u - uA) / 2.4), P = [[760, 1660], [930, 1520], [790, 1400], [940, 1280], [850, 1170]], L = 900;
    return { under: `<path d="M680,1660 L860,1110 L1060,1660Z" fill="${C.m1}" opacity=".9" filter="url(#ppr)"/><path d="M${P.map(p => p.join(',')).join(' L')}" stroke="${C.gold}" stroke-width="5" fill="none" stroke-dasharray="${L}" stroke-dashoffset="${L * (1 - d)}" filter="url(#glow)"/>` +
      (d > 0 ? glowDot(...(() => { const f = d * (P.length - 1), i = Math.min(P.length - 2, Math.floor(f)), r = f - i; return [lerp(P[i][0], P[i + 1][0], r), lerp(P[i][1], P[i + 1][1], r)]; })(), 7, '#fff6d8') : '') };
  }); },
  m02(u, D, t) { return month('m02', u, D, t, (u, uA) => { // a row of identical grey stones; one becomes a star and flies free
    const f = eio((u - uA) / 2.2); let s = '';
    for (let k = 0; k < 6; k++) { const x = 640 + k * 70, y = 1500; if (k === 3) { const fx = lerp(x, 900, f), fy = lerp(y, 900, f) - Math.sin(f * Math.PI) * 120; s += star(fx, fy, 14 + 18 * f, f > .2 ? C.gold2 : '#8a7a8e', 1) + (f > .3 ? aura(fx, fy, 90 * f, C.gold2, .3) : ''); } else s += `<circle cx="${x}" cy="${y}" r="20" fill="#7a6a80" opacity=".8"/>`; }
    for (let k = 0; k < 3; k++) { const q = cl(f * 1.4 - .3 - k * .1); if (q > 0) { const bx = 820 + k * 50 + q * 120, by = 1050 - k * 30 - q * 80, fl = Math.sin(t * 12 + k) * 8; s += `<path d="M${bx - 16},${by - fl} Q${bx - 6},${by - 3} ${bx},${by + 3} Q${bx + 6},${by - 3} ${bx + 16},${by - fl}" stroke="${C.cream}" stroke-width="4" fill="none" opacity="${1 - q * .5}"/>`; } }
    return { under: s };
  }); },
  m03(u, D, t) { return month('m03', u, D, t, (u, uA) => { // a heart cracks — and the crack fills with gold, glowing (it never turns to stone)
    const crack = cl((u - uA) / .4), gold = eio((u - uA - 1.0) / 1.0), hx = 860, hy = 1180;
    return { under: aura(hx, hy, 170 * gold, '#ffd28a', .4 * gold) + heart(hx, hy - 60, 4.2, C.rose, 1) +
      `<path d="M${hx},${hy - 30} l-14,30 l20,24 l-16,30 l10,34" stroke="${gold > .1 ? C.gold : '#3a2244'}" stroke-width="${5 + 4 * gold}" fill="none" stroke-dasharray="200" stroke-dashoffset="${200 * (1 - crack)}" filter="${gold > .1 ? 'url(#glow)' : ''}"/>` };
  }); },
  m04(u, D, t) { return month('m04', u, D, t, (u, uA, o) => { // dark ground ahead; one footprint glows, then another: going first
    let s = nightTint(.25 * (1 - cl((u - uA - 1.4) / 1))); for (let k = 0; k < 4; k++) { const q = eb((u - uA - .3 - k * .45) / .35); if (q > 0) s += `<ellipse cx="${640 + k * 120}" cy="${1630 - k * 30 + (k % 2) * 16}" rx="${26 * q}" ry="${12 * q}" fill="#ffe2a8"/>` + aura(640 + k * 120, 1630 - k * 30, 70 * q, '#ffe2a8', .4); }
    return { under: s };
  }); },
  m05(u, D, t) { return month('m05', u, D, t, (u, uA, o) => { // a storm blows; glowing roots spread from her feet, she doesn't move
    const st = cl((u - uA + .6) / .6), root = eio((u - uA - .4) / 1.4); let s = '';
    for (let i = 0; i < 40 * st; i++) { const x = rnd(i) * 1150, y = 900 + ((rnd(i + 3) * 760 + u * 900) % 760); s += `<line x1="${x}" y1="${y}" x2="${x - 22}" y2="${y + 36}" stroke="#c4ccf4" stroke-width="3" opacity=".45"/>`; }
    for (let k = 0; k < 5; k++) { const a = Math.PI * (.15 + k * .175), L = 220 * root; s += `<path d="M${o.ax},${GY + 410} q${Math.cos(a) * L * .5},${30} ${Math.cos(a) * L},${Math.sin(a) * L * .35 + 20}" stroke="${C.gold}" stroke-width="4" fill="none" opacity="${root}" filter="url(#glow)"/>`; }
    return { under: s };
  }); },
  m06(u, D, t) { return month('m06', u, D, t, (u, uA) => { // a locked door; its upper panel swings open like a window onto the stars
    const op = eio((u - uA - .3) / 1.2), dx = 790, dy = 1130;
    return { under: `<g filter="url(#ppr)"><rect x="${dx}" y="${dy}" width="200" height="380" rx="6" fill="${C.m2}"/><rect x="${dx + 20}" y="${dy + 20}" width="160" height="150" fill="#1e1230"/></g>` +
      [...Array(6)].map((_, k) => glowDot(dx + 40 + rnd(k) * 120, dy + 40 + rnd(k + 5) * 110, 2.5, '#fff', op)).join('') + aura(dx + 100, dy + 95, 140 * op, '#ffe7c4', .3 * op) +
      `<g transform="translate(${dx + 20},${dy + 20}) scale(${1 - .9 * op},1)" filter="url(#ppr)"><rect width="160" height="150" fill="${C.sky2}"/><rect x="10" y="10" width="140" height="130" fill="none" stroke="${C.gold}" stroke-width="3"/></g>` +
      `<g transform="translate(${dx + 150},${dy + 260})"><rect x="-14" y="-6" width="28" height="24" rx="4" fill="${C.gold}"/><path d="M-9,-6 a9,9 0 0 1 18,0" stroke="${C.gold}" stroke-width="4" fill="none"/></g>` };
  }); },
  m07(u, D, t) { return month('m07', u, D, t, (u, uA, o) => { // a heart leaves her shield and flies to him — he lights up
    const f = eio((u - uA - .2) / 1.4), lit = eo((u - uA - 1.6) / .5), mx = 900;
    return { under: man(mx, GY, SC, { la: 14, ra: lerp(14, 60, lit), look: 4 }, t, { flip: true }) + aura(mx, GY + 140, 150 * lit, C.rose, .35 * lit),
      over: f > 0 && f < 1 ? heart(lerp(o.sx, mx - 10, f), lerp(o.sy - 30, GY + 100, f) - Math.sin(f * Math.PI) * 140, 1.6, C.rose) : '' };
  }); },
  m08(u, D, t) { return month('m08', u, D, t, (u, uA, o) => { // a dark room; a beam of light finds the little one
    const l = eio((u - uA) / 1.2), id = 'm8' + (AUID++);
    return { over: `<defs><radialGradient id="${id}"><stop offset=".35" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="1"/></radialGradient><mask id="${id}m"><rect x="-300" y="0" width="1700" height="2600" fill="#fff"/><circle cx="${o.ax + 40}" cy="${GY + 230}" r="${120 + 700 * l}" fill="url(#${id})"/></mask></defs>` +
      `<g mask="url(#${id}m)">${nightTint(.75 * cl((u - uA + .8) / .6))}</g>` + `<path d="M${o.ax + 40 + 260},${700} L${o.ax - 120},${GY + 430} L${o.ax + 200},${GY + 430}Z" fill="#fff6d8" opacity="${.18 * l}"/>` };
  }); },
  m09(u, D, t) { return month('m09', u, D, t, (u, uA) => { // scattered pieces whirl, then click back into a neat little house
    const f = eio((u - uA) / 1.8); let s = ''; const T = [[820, 1440], [880, 1440], [940, 1440], [820, 1380], [880, 1380], [940, 1380], [850, 1320], [910, 1320], [880, 1260]];
    T.forEach(([x, y], i) => { const sx = 640 + rnd(i) * 420, sy = 920 + rnd(i + 9) * 520, a = (1 - f) * (u * 3 + i) * 60; s += `<rect x="${lerp(sx, x, f) - 26}" y="${lerp(sy, y, f) - 26}" width="52" height="52" rx="6" fill="${[C.hz2, C.rose, C.gold, '#b5c98a'][i % 4]}" transform="rotate(${a} ${lerp(sx, x, f)} ${lerp(sy, y, f)})" filter="url(#ppr)"/>`; });
    return { under: s + (f > .95 ? aura(880, 1360, 160, C.gold2, .3) : '') };
  }); },
  m10(u, D, t) { return month('m10', u, D, t, (u, uA) => { // night; someone comes to stand beside her; one star above them both
    const w = eio((u - uA - .2) / 1.4), nx = lerp(1150, 860, w);
    return { under: nightTint(.3) + man(nx, GY, SC, { la: 14, ra: 14, look: 10 }, t, { flip: true }) + (w > .9 ? star(700, 1050, 22, C.gold2, 1) + aura(700, 1050, 120, C.gold2, .3) : '') };
  }); },
  m11(u, D, t) { return month('m11', u, D, t, (u, uA) => { // a smiling mask hangs in the air; it cracks and falls, a clear light shines behind it
    const cr = cl((u - uA) / .4), fall = eio((u - uA - .5) / 1.0), mx = 880, my = 1160 + 500 * fall * fall;
    return { under: aura(mx, 1160, 160 * cr, '#e8fbff', .5 * cr) + star(mx, 1160, 26 * cr, '#fff', cr) +
      `<g transform="translate(${mx},${my}) rotate(${fall * 40})" opacity="${1 - fall}" filter="url(#ppr)"><ellipse rx="70" ry="86" fill="#fff6ea"/><circle cx="-24" cy="-14" r="9" fill="${C.sky1}"/><circle cx="24" cy="-14" r="9" fill="${C.sky1}"/><path d="M-28,24 q28,26 56,0" stroke="${C.sky1}" stroke-width="5" fill="none"/>` +
      `<path d="M0,-86 l-10,40 l16,30 l-12,40" stroke="#3a2244" stroke-width="4" fill="none" stroke-dasharray="200" stroke-dashoffset="${200 * (1 - cr)}"/></g>` };
  }); },
  m12(u, D, t) { return month('m12', u, D, t, (u, uA) => { // the longest night — then a sunrise starts to climb over the mountains
    const n = cl((u - uA + .6) / .6), sun = eio((u - uA - 1.4) / 2.2);
    return { under: nightTint(.55 * n * (1 - sun * .8)) + aura(860, 1440 - 160 * sun, 420 * sun, '#ffc07a', .55 * sun) + `<circle cx="860" cy="${1480 - 180 * sun}" r="${70}" fill="#ffe2a8" opacity="${sun}"/>` };
  }); },
  twist(u, D, t) { // one big shield; on "know best" the twelve feeling words show faintly inside it like a reflection
    const words = ['giving up', 'not belonging', 'bitterness', 'fear', 'panic', 'stuck', 'unloved', 'invisible', 'chaos', 'loneliness', 'lies', 'hopelessness'];
    const g = eb((u - .2) / .5), ref = cl((u - wordU('twist', /^know/i)) / .8), id = 'tw' + (AUID++);
    let s = shield(540, 1180, 3.2 * g, 'heart', C.rose, .5, cl(g * 2));
    s += `<defs><clipPath id="${id}"><path transform="translate(540,1180) scale(${3.2 * g})" d="M0,-70 C24,-62 46,-62 62,-70 C64,-10 50,40 0,78 C-50,40 -64,-10 -62,-70 C-46,-62 -24,-62 0,-70Z"/></clipPath></defs><g clip-path="url(#${id})" opacity="${.55 * ref}">` +
      words.map((w, i) => `<text x="${380 + (i % 3) * 160}" y="${1000 + Math.floor(i / 3) * 70 + Math.sin(u + i) * 6}" text-anchor="middle" font-family="Instrument" font-style="italic" font-size="34" fill="#e9dff0">${w}</text>`).join('') + `</g>`;
    return s;
  },
  show(u, D, t) { // the little April one and the July girl, both behind their shields — trembling, hoping, not showing it
    const tr = Math.sin(u * 30) * 3;
    const kidX = GX - 250, girlX = GX + 180, [kx, ky] = hand(kidX, actorY('kid'), 90, actorScale('kid')), [gx, gy] = hand(girlX, GY, 90, SC);
    return actor('kid', kidX + tr * cl((u - .3) / .3), { la: 30, ra: 90, look: -6 }, t) + shield(kx + 40, ky - 14, .7, '♈', EL.fire, .3) +
      woman(girlX, GY, SC, { la: 30, ra: 90, look: -4 }, t) + shield(gx + 55, gy - 20, .95, '♋', EL.water, .3) + aura(girlX, GY + 120, 90, C.rose, .25 + .1 * Math.sin(u * 3));
  },
  lower(u, D, t) { // she lowers her shield, and the heart behind it glows
    const low = eio((u - wordU('lower', /^lower/i) + .3) / .9), ra = lerp(90, 10, low), [hx, hy] = hand(GX, GY, ra, SC);
    return aura(GX, GY + 120, 240 * low, C.rose, .4 * low) + woman(GX, GY, SC, { la: 14, ra, look: lerp(-4, 12, low) }, t) + shield(hx + 50, hy - 20 + 60 * low, .95, 'heart', C.rose, .3, 1 - .6 * low) +
      (low > .3 ? heart(GX, GY + 100, 1.3 * low, C.rose, low) + glowDot(GX, GY + 115, 6 * low, '#fff6ea', low) : '');
  },
  cta(u, D, t) { // all four, side by side with their shields; month names arc above; a letter flies on "send this"
    let s = ''; const C2 = [['grandpa', GX - 360], ['girl', GX - 120], ['kid', GX + 110], ['man', GX + 330]];
    for (let i = 0; i < 12; i++) { const a = Math.PI + (i + .5) / 12 * Math.PI, x = 540 + Math.cos(a) * 430, y = 920 + Math.sin(a) * 230; s += `<text x="${x}" y="${y}" text-anchor="middle" font-family="Jost" font-size="26" letter-spacing="3" fill="${C.gold2}" opacity="${cl((u - i * .06) / .3)}">${MONTHS[i]}</text>`; }
    C2.forEach(([w, x], i) => { s += actor(w, x, { la: 14, ra: 14, look: 8 }, t, { flip: i > 1 }); s += shield(x, GY + 380, .5, GLY[[0, 6, 3, 10][i]], EL[['earth', 'water', 'fire', 'water'][i]], .3); });
    const f = eio((u - wordU('cta', /^send/i)) / 1.2);
    if (f > 0 && f < 1) s += `<g transform="translate(${lerp(GX - 120, GX + 330, f)},${GY + 80 - Math.sin(f * Math.PI) * 160}) scale(.6)" filter="url(#ppr)"><rect x="-60" y="-38" width="120" height="76" rx="6" fill="${C.cream}"/><path d="M-60,-38 L0,4 L60,-38" fill="none" stroke="#efe2cc" stroke-width="5"/>${heart(0, -6, 1, C.rose)}</g>`;
    return s;
  },
};
