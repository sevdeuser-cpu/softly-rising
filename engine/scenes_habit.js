// Scenes for "The habit each zodiac sign should leave in 2026" — look: dawn · sea · clean · snappy. Cast rotates per sign.
var EL = { fire: ["#ffd2a8", "#ff8f6a", "#c4462e"], earth: ["#fff0cc", "#e7c98e", "#9c7a44"], air: ["#f2f4ff", "#c4ccf4", "#7a84c4"], water: ["#e8fbff", "#9fd6e8", "#4f8fb0"] };
var SIGNS = ["aries","taurus","gemini","cancer","leo","virgo","libra","scorpio","sagittarius","capricorn","aquarius","pisces"];
var SG = {aries:"♈",taurus:"♉",gemini:"♊",cancer:"♋",leo:"♌",virgo:"♍",libra:"♎",scorpio:"♏",sagittarius:"♐",capricorn:"♑",aquarius:"♒",pisces:"♓"};
var ELOF = {aries:"fire",leo:"fire",sagittarius:"fire",taurus:"earth",virgo:"earth",capricorn:"earth",gemini:"air",libra:"air",aquarius:"air",cancer:"water",scorpio:"water",pisces:"water"};
var EY = 610;
var handR = (x, y, a, sc = SC) => [x + (-13 + 53 * Math.sin(a * Math.PI / 180)) * sc, y + (62 + 53 * Math.cos(a * Math.PI / 180)) * sc];
function emblem(sign, x, y, r, op = 1, pop = POP) {
  y -= LIFT; const [a, b] = EL[ELOF[sign]];
  return `<g opacity="${op}" transform="translate(${x} ${y}) scale(${pop})"><circle r="${r * 2}" fill="${b}" opacity=".22" filter="url(#blur20)"/>
    <circle r="${r}" fill="${C.sky0}" stroke="${C.gold}" stroke-width="${r * .06}" filter="url(#ppr)"/><circle r="${r * .84}" fill="none" stroke="${b}" stroke-width="2" opacity=".6"/>
    <text y="${r * .06}" text-anchor="middle" dominant-baseline="central" font-family="DejaVu Sans" font-size="${r * 1.05}" fill="${a}" filter="url(#glow)">${SG[sign]}</text></g>`;
}
var sun = (x, y, r, op = 1) => `<circle cx="${x}" cy="${y}" r="${r * 2.4}" fill="#fff1d2" opacity="${.3 * op}" filter="url(#blur20)"/><circle cx="${x}" cy="${y}" r="${r}" fill="#ffe2a8" opacity="${op}"/>`;
var txtC = (x, y, size, s, col, op = 1, fam = 'Syne') => `<text x="${x}" y="${y}" text-anchor="middle" font-family="${fam}" font-weight="600" font-size="${size}" fill="${col}" opacity="${op}">${s}</text>`;
var bag = (x, y, s, col, rot = 0) => `<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})" filter="url(#ppr)"><path d="M-12,-18 q12,-16 24,0" stroke="${C.sky1}" stroke-width="4" fill="none"/><rect x="-22" y="-18" width="44" height="44" rx="6" fill="${col}"/></g>`;

var SCENES = {
  hook(u, D, t) { // she sets down a suitcase marked 2026 and walks toward the sunrise
    const set = eio((u - 2.9) / .5), walk = eio((u - 3.4) / 2.0), x = lerp(GX - 140, GX + 60, walk);
    let s = sun(540, 1400 - eo(u / 3) * 60, 90);
    s += `<g transform="translate(${lerp(x + 70, GX - 70, 0) * (1 - set) + (GX - 70) * set},${lerp(GY + 250, GY + 360, set)})" filter="url(#ppr)"><rect x="-56" y="-40" width="112" height="80" rx="10" fill="${C.sky2}"/><path d="M-20,-40 q20,-24 40,0" stroke="${C.sky1}" stroke-width="6" fill="none"/>${txtC(0, 12, 30, '2026', C.cream)}</g>`;
    return s + woman(x, GY - Math.abs(Math.sin(u * 8)) * 4 * walk * (1 - walk), SC, { la: 12, ra: lerp(40, 12, set), look: 8, lean: 3 * walk }, t, { flip: true });
  },
  aries(u, D, t) { // Kai sprints with speed lines… then slows to a stroll
    let s = emblem('aries', 540, EY, 92);
    const slow = eo((u - 2.0) / .6), f = 14 * (1 - slow) + 4 * slow, x = GX - 40 + Math.sin(u * 1.5) * 20 * slow, bob = Math.abs(Math.sin(u * f)) * (10 * (1 - slow) + 3);
    for (let k = 0; k < 6; k++) s += `<line x1="${x - 140 - ((u * 900 + k * 70) % 300)}" y1="${GY + 120 + k * 40}" x2="${x - 60 - ((u * 900 + k * 70) % 300)}" y2="${GY + 120 + k * 40}" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity="${.6 * (1 - slow)}"/>`;
    return s + person(x, GY - bob, SC, { la: 70 + Math.sin(u * f) * 40 * (1 - slow) + 10 * slow, ra: 70 - Math.sin(u * f) * 40 * (1 - slow) + 10 * slow, lean: 10 * (1 - slow), look: 6 * slow }, t, { who: 'kai' });
  },
  taurus(u, D, t) { // a tight glowing bubble she has outgrown pops, she stretches out
    let s = emblem('taurus', 540, EY, 92);
    const pop = cl((u - 2.0) / .25), sq = 1 - .12 * (1 - pop), r = 190;
    if (pop < 1) s += `<ellipse cx="${GX}" cy="${GY + 220}" rx="${r * .78 * (1 + pop * .6)}" ry="${r * 1.2 * (1 + pop * .6)}" fill="#fff1d2" opacity="${.35 * (1 - pop)}" stroke="#fff" stroke-width="4"/>`;
    else for (let k = 0; k < 10; k++) { const a = k / 10 * Math.PI * 2, q = cl((u - 2.25) / .6); s += `<circle cx="${GX + Math.cos(a) * (180 + q * 120)}" cy="${GY + 220 + Math.sin(a) * (220 + q * 120)}" r="${8 * (1 - q)}" fill="#fff"/>`; }
    const st = eo((u - 2.1) / .5);
    return s + `<g transform="translate(${GX},${GY + 400}) scale(${sq + .12 * st},${sq + .12 * st}) translate(${-GX},${-GY - 400})">` + woman(GX, GY, SC, { la: lerp(20, 140, st), ra: lerp(20, 140, st), look: 10 * st }, t) + `</g>`;
  },
  gemini(u, D, t) { // ideas float around Ren; she picks one, it grows, the rest fade
    let s = emblem('gemini', 540, EY, 92);
    const pick = eio((u - 2.9) / .5), x = GX - 120;
    for (let k = 0; k < 7; k++) { const a = u * .9 + k / 7 * Math.PI * 2, bx = GX + 120 + Math.cos(a) * 230, by = GY + 120 + Math.sin(a) * 130, chosen = k === 2;
      const px = chosen ? lerp(bx, GX + 60, pick) : bx, py = chosen ? lerp(by, GY - 20, pick) : by, sc = chosen ? 1 + pick * .8 : 1;
      s += `<g transform="translate(${px},${py}) scale(${sc})" opacity="${chosen ? 1 : 1 - pick * .85}"><circle r="22" fill="${chosen ? '#ffe7a8' : '#fff6ea'}" opacity=".95"/><rect x="-8" y="18" width="16" height="10" rx="2" fill="${C.gold}"/>${chosen && pick > .5 ? `<circle r="${40 * pick}" fill="#ffe7a8" opacity=".35" filter="url(#blur8)"/>` : ''}</g>`; }
    return s + person(x, GY, SC, { la: 12, ra: lerp(20, 110, pick), look: 8 }, t, { who: 'ren' });
  },
  cancer(u, D, t) { // she's carrying five bags; they drop one by one and she straightens
    let s = emblem('cancer', 540, EY, 92);
    const x = GX - 40, cols = [C.rose, C.sky2, C.hz, '#9aac74', C.gold], drop = k => eio((u - .9 - k * .25) / .4);
    const left = cols.filter((_, k) => drop(k) < .5).length, bend = left / 5;
    s += woman(x, GY + bend * 10, SC, { la: 40, ra: 40, lean: 8 * bend, look: -8 * bend + 6 * (1 - bend) }, t);
    cols.forEach((c, k) => { const d = drop(k), side = k % 2 ? 1 : -1, hx = x + side * (70 + k * 6), hy = GY + 130 + k * 18;
      s += bag(lerp(hx, hx + side * 60, d), lerp(hy, GY + 390, d), 1.7, c, side * 10 * (1 - d)); });
    return s;
  },
  leo(u, D, t) { // empty seats, no applause — and Noor glows anyway
    let s = emblem('leo', 540, EY, 92);
    s += `<path d="M540,500 L${GX + 140},${GY + 420} L${GX - 140},${GY + 420}Z" fill="#fff6d8" opacity=".18" filter="url(#blur8)"/>`;
    for (let k = 0; k < 6; k++) s += `<g transform="translate(${140 + k * 160},${GY + 470})" filter="url(#ppr)"><rect x="-40" y="-60" width="80" height="60" rx="10" fill="${C.m1}"/><rect x="-44" y="-4" width="88" height="20" rx="6" fill="${C.m2}"/></g>`;
    const glow = eo((u - 2.3) / .7);
    s += `<circle cx="${GX}" cy="${GY + 150}" r="${220 * glow}" fill="#ffe2a8" opacity="${.35 * glow}" filter="url(#blur20)"/>`;
    for (let k = 0; k < 10; k++) { const a = k / 10 * Math.PI * 2 + u, R = 130 + 40 * Math.sin(u * 2 + k); s += star(GX + Math.cos(a) * R, GY + 160 + Math.sin(a) * R * 1.4, 7, C.gold2, glow); }
    return s + person(GX, GY, SC, { la: lerp(12, 150, glow), ra: lerp(12, 150, glow), look: 10 * glow }, t, { who: 'noor' });
  },
  virgo(u, D, t) { // a to-do list unrolls to the floor… rolls up and vanishes; she stretches toward the sun
    let s = emblem('virgo', 540, EY, 92) + sun(860, 1280, 60);
    const unroll = eio(u / 1.0) * (1 - eio((u - 2.2) / .4)), x = GX - 140, [hx, hy] = handR(x, GY, 80), L = 340 * unroll;
    if (unroll > .02) { s += `<g filter="url(#ppr)"><rect x="${hx - 6}" y="${hy}" width="96" height="${L}" fill="#fff8ec"/><rect x="${hx - 10}" y="${hy - 10}" width="104" height="18" rx="9" fill="#efe2cc"/></g>`;
      for (let k = 0; k < Math.floor(L / 30); k++) s += `<rect x="${hx + 4}" y="${hy + 16 + k * 30}" width="14" height="14" rx="3" fill="none" stroke="${C.sky2}" stroke-width="2"/><line x1="${hx + 26}" y1="${hy + 23 + k * 30}" x2="${hx + 78}" y2="${hy + 23 + k * 30}" stroke="${C.sky2}" stroke-width="3"/>`; }
    const st = eo((u - 2.6) / .5);
    return s + woman(x, GY, SC, { la: lerp(12, 160, st), ra: lerp(80, 160, st), look: lerp(-6, 12, st) }, t) + `<g opacity="${st}">${PROP.plant(GX + 200, GY + 410, 1.1, st, t)}</g>`;
  },
  libra(u, D, t) { // two big buttons: YES / NO — Mira presses NO, calmly
    let s = emblem('libra', 540, EY, 92);
    const press = eb((u - 2.3) / .3), dn = cl((u - 2.3) / .15) * (1 - cl((u - 2.55) / .2));
    [['YES', 430, C.cream, C.sky1, 0], ['NO', 680, C.rose, '#fff', 1]].forEach(([lab, bx, col, tc, isNo]) => {
      const off = isNo ? dn * 10 : 0;
      s += `<g filter="url(#ppr)"><rect x="${bx - 90}" y="${GY + 40 + 14}" width="180" height="70" rx="20" fill="#000" opacity=".2"/><rect x="${bx - 90}" y="${GY + 40 + off}" width="180" height="70" rx="20" fill="${col}"/></g>` + txtC(bx, GY + 88 + off, 40, lab, tc); });
    if (press > 0) s += `<path d="M${650},${GY - 20} l20,20 l40,-44" stroke="${C.gold}" stroke-width="10" fill="none" stroke-linecap="round" opacity="${cl(press)}" transform="translate(0,${-20 * press})"/>`;
    return s + person(GX - 300, GY, SC, { la: 12, ra: lerp(20, 95, eo((u - 1.8) / .5)), look: 4, lean: 3 }, t, { who: 'mira' });
  },
  scorpio(u, D, t) { // Kai drags a heavy stone on a chain; the chain breaks; he walks on lighter
    let s = emblem('scorpio', 540, EY, 92);
    const brk = cl((u - 1.1) / .2), walk = eio((u - 1.3) / 1.4), x = GX - 60 + walk * 200, sx = GX - 300, sy = GY + 380;
    s += `<g filter="url(#ppr)"><ellipse cx="${sx}" cy="${sy}" rx="80" ry="56" fill="#6a5a72"/><path d="M${sx - 40},${sy - 20} q20,-12 40,0" stroke="#4a3e52" stroke-width="6" fill="none"/></g>`;
    const ax = x - 10, ay = GY + 400, links = brk > 0 ? 3 : 6;
    for (let k = 0; k < links; k++) { const f = k / 6; s += `<ellipse cx="${lerp(sx + 70, ax, f)}" cy="${lerp(sy - 10, ay, f) + Math.sin(f * Math.PI) * 14}" rx="12" ry="7" fill="none" stroke="#b9a6c4" stroke-width="5"/>`; }
    if (brk > 0) for (let k = 0; k < 6; k++) { const q = cl((u - 1.1) / .5); s += star(GX - 120 + Math.cos(k) * 60 * q, GY + 380 + Math.sin(k * 2) * 40 * q, 8 * (1 - q) + 2, C.gold2, 1 - q); }
    return s + person(x, GY - (1 - brk) * 6, SC, { la: 30, ra: 30, lean: brk ? 0 : 14, look: brk ? 10 : -6 }, t, { who: 'kai', flip: true });
  },
  sagittarius(u, D, t) { // she runs past a door… stops, turns back, and opens it — light pours out
    let s = emblem('sagittarius', 540, EY, 92);
    const run = eio(u / 1.1), back = eio((u - 1.9) / .5), open = eo((u - 2.4) / .5), x = lerp(GX - 100, GX + 220, run) - back * 120, dx = GX - 200, dy = GY + 30;
    s += `<g filter="url(#ppr)"><rect x="${dx - 10}" y="${dy - 10}" width="200" height="390" rx="8" fill="${C.m2}"/><rect x="${dx}" y="${dy}" width="180" height="370" fill="#fff1d2" opacity="${open}"/></g>`;
    s += `<path d="M${dx + 180},${dy} L${dx + 180 + 260 * open},${dy - 60 * open} L${dx + 180 + 260 * open},${dy + 430} L${dx + 180},${dy + 370}Z" fill="#fff1d2" opacity="${.35 * open}"/>`;
    s += `<g transform="translate(${dx},${dy}) scale(${1 - open * .85},1)" filter="url(#ppr)"><rect width="180" height="370" fill="${C.sky2}"/><circle cx="156" cy="190" r="9" fill="${C.gold}"/></g>`;
    return s + woman(x, GY, SC, { la: 70 * (1 - back) + 12, ra: lerp(70 * (1 - back) + 12, 90, open), lean: 8 * (1 - back), look: 4 }, t, { flip: back > .5 });
  },
  capricorn(u, D, t) { // Ren works at a laptop as the sun sets; she closes it and turns to watch
    let s = emblem('capricorn', 540, EY, 92) + sun(820, 1350 + u * 18, 70);
    const close = eio((u - 2.4) / .4), x = GX - 140, lx = GX + 20, ly = GY + 270;
    s += `<g filter="url(#ppr)"><rect x="${lx - 110}" y="${ly}" width="220" height="16" rx="6" fill="${C.m1}"/><rect x="${lx - 96}" y="${ly + 16}" width="12" height="130" fill="${C.m2}"/><rect x="${lx + 84}" y="${ly + 16}" width="12" height="130" fill="${C.m2}"/>
      <rect x="${lx - 60}" y="${ly - 8}" width="120" height="8" rx="3" fill="#d9d2e2"/><g transform="translate(${lx - 56},${ly - 8}) scale(1,${Math.cos(close * Math.PI / 2)})"><rect x="0" y="-80" width="112" height="80" rx="6" fill="#d9d2e2"/><rect x="8" y="-72" width="96" height="64" rx="3" fill="#b9e0f0" opacity="${1 - close}"/></g></g>`;
    const turn = eo((u - 2.8) / .5);
    return s + person(x, GY, SC, { la: 12, ra: lerp(80, 12, turn), look: lerp(-8, 10, turn) }, t, { who: 'ren', flip: turn < .5 });
  },
  aquarius(u, D, t) { // Noor lowers a smiling mask; under it, a real feeling — sparkles
    let s = emblem('aquarius', 540, EY, 92);
    const x = GX, low = eio((u - 2.0) / .6), [hx, hy] = handR(x, GY, lerp(150, 70, low));
    s += person(x, GY, SC, { la: 12, ra: lerp(150, 70, low), look: 6 }, t, { who: 'noor' });
    const mx = lerp(GX + 4, hx + 30, low), my = lerp(GY + 46, hy - 10, low);
    s += `<g transform="translate(${mx},${my}) rotate(${low * 20})" filter="url(#ppr)"><ellipse rx="36" ry="42" fill="#fff6ea"/><circle cx="-12" cy="-8" r="5" fill="${C.sky1}"/><circle cx="12" cy="-8" r="5" fill="${C.sky1}"/><path d="M-16,12 q16,16 32,0" stroke="${C.sky1}" stroke-width="4" fill="none"/></g>`;
    for (let k = 0; k < 5; k++) { const q = cl((u - 2.5 - k * .1) / .8); if (q > 0 && q < 1) s += heart(GX - 60 + k * 30, GY + 20 - q * 160, .8, C.rose, 1 - q); }
    return s;
  },
  pisces(u, D, t) { // a dream cloud shows a painting… then a real easel appears and she paints
    let s = emblem('pisces', 540, EY, 92);
    const real = eo((u - 2.1) / .5), x = GX - 160, ex = GX + 120, ey = GY + 130;
    s += `<g transform="translate(${GX - 60},${GY - 80}) scale(${1 - real})" opacity="${1 - real}" filter="url(#ppr)"><ellipse rx="130" ry="80" fill="#fff6ea" opacity=".9"/><circle cx="-100" cy="30" r="40" fill="#fff6ea"/><circle cx="100" cy="24" r="44" fill="#fff6ea"/><rect x="-50" y="-40" width="100" height="70" fill="${C.sky2}"/><circle cx="-14" cy="-12" r="14" fill="#ffe2a8"/><path d="M-50,30 l30,-30 l30,30Z" fill="${C.m1}"/></g>`;
    if (real > 0) { const paint = cl((u - 2.4) / 1.1);
      s += `<g opacity="${real}" filter="url(#ppr)"><line x1="${ex - 60}" y1="${ey + 260}" x2="${ex}" y2="${ey - 40}" stroke="#a87a54" stroke-width="8"/><line x1="${ex + 60}" y1="${ey + 260}" x2="${ex}" y2="${ey - 40}" stroke="#a87a54" stroke-width="8"/>
        <rect x="${ex - 80}" y="${ey - 30}" width="160" height="120" fill="#fff8ec"/><rect x="${ex - 70}" y="${ey - 20}" width="${140 * paint}" height="100" fill="${C.sky2}" opacity=".8"/><circle cx="${ex - 24}" cy="${ey + 10}" r="${16 * paint}" fill="#ffe2a8"/></g>`; }
    return s + woman(x, GY, SC, { la: 12, ra: lerp(30, 90 + Math.sin(u * 9) * 10 * real, real), look: 4 }, t);
  },
  cta(u, D, t) { // sunrise, all twelve signs in an arc, the cast together
    let s = sun(540, 1390, 80);
    SIGNS.forEach((k, i) => { const a = Math.PI + (i + .5) / 12 * Math.PI, x = 540 + Math.cos(a) * 430, y = 860 + Math.sin(a) * 230; s += emblem(k, x, y, 34, cl((u - i * .05) / .2), eb((u - i * .05) / .4)); });
    return s + person(GX - 300, GY + 30, SC * .9, { la: 12, ra: 30, look: 8 }, t, { who: 'kai' }) + woman(GX - 90, GY, SC, { la: 12, ra: 20, look: 10 }, t) + person(GX + 120, GY + 20, SC * .92, { la: 30, ra: 12, look: 8 }, t, { who: 'noor', flip: true }) + person(GX + 320, GY + 30, SC * .9, { la: 12, ra: 12, look: 6 }, t, { who: 'ren', flip: true });
  },
};
