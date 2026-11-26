// Scenes for "Which moon phase were you born under?" — 8 lunation phases, one acted scene each.
var MEY = 610;
var handR = (x, y, a, sc = SC) => [x + (-13 + 53 * Math.sin(a * Math.PI / 180)) * sc, y + (62 + 53 * Math.cos(a * Math.PI / 180)) * sc];
var handL = (x, y, a, sc = SC) => [x + (13 - 53 * Math.sin(a * Math.PI / 180)) * sc, y + (62 + 53 * Math.cos(a * Math.PI / 180)) * sc];
var LIT = '#fff6e6', DARK = '#3a2244';

// moon disc at phase f (0 new · .25 first quarter · .5 full · .75 last quarter), northern-hemisphere view
function moonDisc(x, y, r, f) {
  f = ((f % 1) + 1) % 1; const wax = f <= .5, g = wax ? f : 1 - f, k = Math.cos(2 * Math.PI * g), rx = Math.abs(k) * r;
  const lit = `M0,${-r} A${r},${r} 0 0 1 0,${r} A${rx},${r} 0 0 ${k > 0 ? 0 : 1} 0,${-r}Z`;
  return `<g transform="translate(${x},${y}) scale(${wax ? 1 : -1},1)"><circle r="${r}" fill="${DARK}"/>${g > .003 ? `<path d="${lit}" fill="${LIT}"/>` : ''}
    <circle cx="${-r * .3}" cy="${-r * .25}" r="${r * .16}" fill="#000" opacity=".06"/><circle cx="${r * .25}" cy="${r * .28}" r="${r * .2}" fill="#000" opacity=".06"/>
    <circle r="${r}" fill="none" stroke="${C.gold}" stroke-width="${Math.max(2, r * .05)}" opacity=".9"/></g>`;
}
function phaseMedal(f, x, y, r, op = 1, pop = POP) {   // screen coords
  y -= LIFT;
  return `<g opacity="${op}" transform="translate(${x} ${y}) scale(${pop})"><circle r="${r * 2.1}" fill="${LIT}" opacity=".14" filter="url(#blur20)"/>
    <g filter="url(#ppr)">${moonDisc(0, 0, r, f)}</g><circle r="${r * 1.14}" fill="none" stroke="${C.gold}" stroke-width="2" opacity=".5"/></g>`;
}
var night = (op) => `<rect x="0" y="0" width="1080" height="2400" fill="#1e0f26" opacity="${op}"/>`;
var txtC = (x, y, size, s, col, op = 1, fam = 'Cinzel') => `<text x="${x}" y="${y}" text-anchor="middle" font-family="${fam}" font-weight="600" font-size="${size}" fill="${col}" opacity="${op}">${s}</text>`;
var PH = k => TL.segments.find(s => s.id === k).phase;

var SCENES = {
  hook(u, D, t) { // a big moon above her races through its phases and stops
    const f = .5 + eio(cl(u / 2.6)) * 1.25, mx = 560, my = 1140;
    let s = `<circle cx="${mx}" cy="${my}" r="300" fill="${LIT}" opacity=".12" filter="url(#blur20)"/><g filter="url(#ppr)">${moonDisc(mx, my, 150, f)}</g>`;
    return s + woman(GX - 160, GY, SC, { la: 12, ra: 12, look: 14 }, t);
  },
  how(u, D, t) { // search bar types "my birth date + moon phase" → a result card with a moon
    let s = ''; const q = 'my birth date + moon phase', n = Math.floor(cl((u - .3) / 1.8) * q.length), bx = 540, by = 1000;
    s += `<g transform="translate(${bx},${by}) scale(${eb((u - .05) / .4)})" filter="url(#ppr)"><rect x="-380" y="-50" width="760" height="100" rx="50" fill="${C.cream}"/><circle cx="-318" cy="-6" r="20" fill="none" stroke="${C.sky2}" stroke-width="6"/><line x1="-304" y1="8" x2="-290" y2="22" stroke="${C.sky2}" stroke-width="6" stroke-linecap="round"/>
      <text x="-270" y="13" font-family="Jost" font-size="40" fill="${C.sky2}">${q.slice(0, n)}${Math.floor(u * 3) % 2 && n < q.length ? '|' : ''}</text></g>`;
    const r = eb((u - 2.4) / .5);
    if (r > 0) s += `<g transform="translate(${bx},${by + 190}) scale(${r})" filter="url(#ppr)"><rect x="-300" y="-90" width="600" height="180" rx="24" fill="#fff9f0"/>${moonDisc(-200, 0, 62, .375)}${txtC(70, -10, 36, 'YOUR MOON', C.sky2)}${txtC(70, 36, 28, 'phase at birth', C.rose, 1, 'Cormorant')}</g>`;
    return woman(GX + 310, GY + 40, SC * .95, { la: lerp(12, 80, eo((u - .2) / .5)), ra: 12, look: 4 }, t, { flip: true }) + s;
  },
  p0(u, D, t) { // new moon — she plants a seed; it bursts into a glowing sapling
    let s = phaseMedal(PH('p0'), 540, MEY, 92) + night(.3);
    const x = GX - 120, bend = eo(u / .4) * (1 - eo((u - 1.1) / .4)), gx = x + 150, gy = GY + 410, g = eio((u - 1.0) / 1.5);
    s += `<ellipse cx="${gx}" cy="${gy + 6}" rx="60" ry="12" fill="#5e3550"/>`;
    if (u < 1.1) s += `<circle cx="${gx}" cy="${lerp(GY + 220, gy - 4, cl(u / .9))}" r="7" fill="${C.gold}"/>`;
    if (g > 0) { const h = g * 300; s += `<path d="M${gx},${gy} Q${gx + 20},${gy - h * .5} ${gx},${gy - h}" stroke="#9aac74" stroke-width="${6 + g * 6}" fill="none" stroke-linecap="round"/>`;
      [[.45, -1], [.65, 1], [.8, -1]].forEach(([p, sd]) => { if (g > p) { const ly = gy - h * p, q = cl((g - p) / .2); s += `<ellipse cx="${gx + sd * 30 * q}" cy="${ly}" rx="${30 * q}" ry="${11 * q}" transform="rotate(${sd * -25} ${gx} ${ly})" fill="#b5c98a"/>`; } });
      s += star(gx, gy - h - 16, 10 + 18 * eb((u - 2.2) / .4), C.gold2, cl((u - 2.0) / .3)) + `<circle cx="${gx}" cy="${gy - h}" r="${90 * cl((u - 2.1) / .5)}" fill="${C.gold2}" opacity=".25" filter="url(#blur20)"/>`; }
    return s + woman(x, GY, SC, { la: 12, ra: lerp(12, 60, bend), look: -10 * bend, lean: 10 * bend }, t);
  },
  p1(u, D, t) { // crescent — in the dark wind a small flame keeps burning; stars answer it
    const x = GX - 40;
    let s = phaseMedal(PH('p1'), 540, MEY, 92) + night(.5);
    const _w = woman(x, GY, SC, { la: 70, ra: 70, look: 2, lean: -3 * (Math.sin(u * 7) * .5 + .5) }, t);   // drawn after the night tint
    s += _w; const [hx, hy] = handR(x, GY, 70), gust = Math.sin(u * 7) * .5 + .5;
    for (let k = 0; k < 7; k++) { const ph = (u * .8 + k / 7) % 1, wy = GY - 60 + k * 50; s += `<path d="M${1100 - ph * 1300},${wy} q60,-14 120,0" stroke="${C.cream}" stroke-width="3" fill="none" opacity="${.35 * Math.sin(ph * Math.PI)}"/>`; }
    for (let k = 0; k < 9; k++) s += star(150 + rnd(k) * 780, 800 + rnd(k + 3) * 360, 6 + rnd(k + 5) * 6, C.gold2, cl((u - .9 - k * .22) / .3));
    s += `<circle cx="${hx + 10}" cy="${hy - 30}" r="${60 + 20 * (1 - gust)}" fill="#ffc07a" opacity=".3" filter="url(#blur20)"/>`;
    s += `<g transform="translate(${hx + 10},${hy})"><rect x="-10" y="-30" width="20" height="40" rx="4" fill="${C.cream}"/><path transform="skewX(${-gust * 25})" d="M0,-34 C-10,-46 -6,-60 0,-72 C6,-60 10,-46 0,-34Z" fill="#ffc07a"/><circle cx="0" cy="-44" r="4" fill="#fff6d8"/></g>`;
    return s;
  },
  p2(u, D, t) { // first quarter — a boulder blocks the path; she pushes it and it rolls away
    let s = phaseMedal(PH('p2'), 540, MEY, 92);
    const push = eio((u - .9) / 2.0), x = GX - 200 + push * 120, bx = x + 178 + push * 160,   /* boulder touches her hands */ roll = (bx - GX) / 110 * 57.3;   // stays on screen
    s += `<g transform="translate(${bx},${GY + 300}) rotate(${roll})" filter="url(#ppr)"><circle r="110" fill="#7a5a6e"/><path d="M-60,-40 q30,-20 60,0 M10,40 q30,-10 50,10 M-70,30 q14,10 30,4" stroke="#5e3a52" stroke-width="7" fill="none" stroke-linecap="round"/></g>`;
    for (let k = 0; k < 6; k++) { const q = cl((u - 1.0 - k * .1) / .7); if (q > 0 && q < 1) s += `<circle cx="${bx - 110 - q * 90}" cy="${GY + 400 - q * 40}" r="${12 * (1 - q)}" fill="#b99ab0" opacity="${1 - q}"/>`; }
    return s + woman(x, GY, SC, { la: 85, ra: 85, lean: 14 * (u > .5 ? 1 : u / .5), look: -4 }, t, { flip: true });
  },
  p3(u, D, t) { // waxing gibbous — she polishes a star until it blazes
    let s = phaseMedal(PH('p3'), 540, MEY, 92);
    const x = GX - 80, [hx, hy] = handR(x, GY, 150), sh = cl((u - .6) / 2.4), sx = hx + 60, sy = hy - 70;
    s += `<circle cx="${sx}" cy="${sy}" r="${40 + 140 * sh}" fill="${C.gold2}" opacity="${.15 + .25 * sh}" filter="url(#blur20)"/>` + star(sx, sy, 34 + 16 * sh, sh > .95 ? '#fffdf2' : C.gold, .6 + .4 * sh);
    const wipe = Math.sin(u * 14) * 18; s += `<ellipse cx="${sx - 8 + wipe}" cy="${sy + 30}" rx="26" ry="14" fill="${C.rose}" opacity="${1 - cl((u - 3.1) / .3)}"/>`;
    for (let k = 0; k < 8; k++) { const q = cl((u - 3.1 - k * .03) / .6); if (q > 0 && q < 1) { const a = k / 8 * Math.PI * 2; s += star(sx + Math.cos(a) * 160 * q, sy + Math.sin(a) * 160 * q, 10 * (1 - q) + 4, C.gold2, 1 - q); } }
    return woman(x, GY, SC, { la: 120 + Math.sin(u * 14) * 18 * (1 - cl((u - 3.1) / .3)), ra: 150, look: 12 }, t) + s;
  },
  p4(u, D, t) { // full moon — she walks in and the whole place lights up; he turns to look
    let s = phaseMedal(PH('p4'), 540, MEY, 92) + night(.4 * (1 - eo((u - 1.4) / .8)));
    const walk = eio(u / 1.4), x = lerp(GX - 420, GX - 60, walk), bob = (1 - walk) * Math.abs(Math.sin(u * 9)) * 6, lit = eo((u - 1.4) / .9);
    s += `<circle cx="${x}" cy="${GY + 200}" r="${380 * lit}" fill="${LIT}" opacity="${.18 * lit}" filter="url(#blur20)"/>`;
    for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2 + u * .6, R = 120 + 200 * lit, px = x + Math.cos(a) * R, py = GY + 230 + Math.sin(a) * R * .35;
      s += `<circle cx="${px}" cy="${py}" r="${5 + 3 * Math.sin(u * 5 + k)}" fill="${C.gold2}" opacity="${lit}" filter="url(#glow)"/>`; }
    return s + woman(x, GY - bob, SC, { la: 20 + (1 - walk) * Math.sin(u * 9) * 25, ra: 20 - (1 - walk) * Math.sin(u * 9) * 25, look: 6 }, t) + man(GX + 250, GY, SC, { la: 12, ra: 12 + 30 * lit, look: 4 }, t, { flip: lit < .5 });
  },
  p5(u, D, t) { // waning gibbous — glowing letters float from her open book to him, a light turns on above his head
    let s = phaseMedal(PH('p5'), 540, MEY, 92);
    const x = GX - 210, [hx, hy] = handR(x, GY, 75), bx = hx + 20, by = hy - 10;
    s += woman(x, GY, SC, { la: 75, ra: 75, look: 4 }, t);
    s += `<g filter="url(#ppr)"><path d="M${bx},${by} L${bx - 60},${by - 12} L${bx - 60},${by + 50} L${bx},${by + 60}Z" fill="${C.cream}"/><path d="M${bx},${by} L${bx + 60},${by - 12} L${bx + 60},${by + 50} L${bx},${by + 60}Z" fill="#f1e2cb"/></g>`;
    const L = 'ABCDEFG'; for (let k = 0; k < 7; k++) { const q = cl((u - .5 - k * .22) / 1.1); if (q > 0 && q < 1) { const tx = lerp(bx, GX + 230, q), ty = lerp(by - 20, GY + 20, q) - Math.sin(q * Math.PI) * 160; s += txtC(tx, ty, 40, L[k], C.gold2, Math.sin(q * Math.PI), 'Cinzel'); } }
    const bulb = eb((u - 2.2) / .4);
    if (bulb > 0) s += `<g transform="translate(${GX + 250},${GY - 70}) scale(${bulb})"><circle r="70" fill="#ffe7a8" opacity=".35" filter="url(#blur20)"/><circle cy="-6" r="26" fill="#ffe7a8"/><rect x="-11" y="16" width="22" height="16" rx="3" fill="${C.gold}"/></g>`;
    return s + man(GX + 250, GY, SC, { la: 12, ra: 12, look: 4 + bulb * 6 }, t, { flip: true });
  },
  p6(u, D, t) { // last quarter — she opens the cage and lets the bird fly
    let s = phaseMedal(PH('p6'), 540, MEY, 92);
    const cx = GX + 130, cy = GY + 140, open = eo((u - 1.0) / .4), fly = eio((u - 1.5) / 1.6);
    s += `<g filter="url(#ppr)"><rect x="${cx - 6}" y="${cy + 100}" width="12" height="170" fill="#7a4a5e"/><path d="M${cx - 80},${cy + 100} L${cx - 80},${cy - 40} Q${cx},${cy - 130} ${cx + 80},${cy - 40} L${cx + 80},${cy + 100}Z" fill="none" stroke="${C.gold}" stroke-width="5"/>`;
    for (let k = -2; k <= 2; k++) s += `<line x1="${cx + k * 32}" y1="${cy - 70 + Math.abs(k) * 10}" x2="${cx + k * 32}" y2="${cy + 100}" stroke="${C.gold}" stroke-width="3"/>`;
    s += `<line x1="${cx - 84}" y1="${cy + 100}" x2="${cx + 84}" y2="${cy + 100}" stroke="${C.gold}" stroke-width="7"/><rect x="${cx + 80}" y="${cy - 10}" width="${-60 * (1 - open) + 4}" height="70" fill="none" stroke="${C.gold}" stroke-width="4"/></g>`;
    const bxx = lerp(cx, 960, fly), byy = lerp(cy + 40, 700, fly) - Math.sin(fly * Math.PI) * 60, fl = Math.sin(u * 16) * (fly > 0 ? 14 : 3);
    s += `<g transform="translate(${bxx},${byy})"><ellipse rx="22" ry="15" fill="${C.cream}"/><circle cx="18" cy="-10" r="10" fill="${C.cream}"/><path d="M26,-10 l10,3 l-10,3Z" fill="${C.gold}"/><path d="M-6,-6 Q-20,${-26 - fl} -36,${-10 - fl}" stroke="${C.cream}" stroke-width="8" fill="none" stroke-linecap="round"/></g>`;
    return woman(GX - 120, GY, SC, { la: 12, ra: lerp(20, 85, eo((u - .5) / .5)) - 50 * fly, look: 4 + fly * 14 }, t) + s;
  },
  p7(u, D, t) { // waning crescent — eyes closed, she senses it… and the shooting star crosses where her hand points
    let s = phaseMedal(PH('p7'), 540, MEY, 92) + night(.45);
    const x = GX - 120, aura = cl((u - .3) / .8), point = eo((u - 1.2) / .5);
    for (let k = 0; k < 3; k++) { const r = ((u * 90 + k * 70) % 210) + 60; s += `<ellipse cx="${x}" cy="${GY + 140}" rx="${r}" ry="${r * 1.2}" fill="none" stroke="${C.hz2}" stroke-width="3" opacity="${aura * (1 - (r - 60) / 210) * .6}"/>`; }
    const sp = eio((u - 2.1) / .7), sx = lerp(1000, 520, sp), sy = lerp(830, 1040, sp);
    if (sp > 0 && sp < 1) s += `<line x1="${sx}" y1="${sy}" x2="${sx + 220}" y2="${sy - 96}" stroke="${C.gold2}" stroke-width="5" stroke-linecap="round" opacity=".7"/>` + star(sx, sy, 16, '#fffdf2', 1);
    if (sp >= 1) s += star(520, 1040, 14 + 4 * Math.sin(u * 8), C.gold2, 1 - cl((u - 2.9) / .5));
    return s + woman(x, GY, SC, { la: 12, ra: lerp(12, 150, point), look: lerp(-6, 16, point) }, t);
  },
  cta(u, D, t) { // all eight phases in an arc
    let s = '';
    for (let i = 0; i < 8; i++) { const a = Math.PI + (i + .5) / 8 * Math.PI, x = 540 + Math.cos(a) * 400, y = 900 + Math.sin(a) * 260; s += phaseMedal(i / 8, x, y, 50, cl((u - i * .07) / .2), eb((u - i * .07) / .4)); }
    s += `<g transform="translate(540,${830 - LIFT}) scale(${Math.max(0, eb((u - .9) / .5))})">${txtC(0, 0, 60, '?', C.gold2, 1, 'Cinzel')}</g>`;
    return s + woman(GX - 170, GY, SC, { la: 12, ra: 12, look: 12 }, t) + man(GX + 170, GY, SC, { la: 8, ra: 30, look: 10 }, t, { flip: true });
  },
};
