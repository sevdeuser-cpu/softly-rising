// Scenes for "The gift hidden in the day you were born" — birth-day number 1–9 (sum the digits of the day).
// Each number gets its own acted mini-scene.
var MEY = 610;   // medallion height on screen
var handR = (x, y, a, sc = SC) => [x + (-13 + 53 * Math.sin(a * Math.PI / 180)) * sc, y + (62 + 53 * Math.cos(a * Math.PI / 180)) * sc];
var handL = (x, y, a, sc = SC) => [x + (13 - 53 * Math.sin(a * Math.PI / 180)) * sc, y + (62 + 53 * Math.cos(a * Math.PI / 180)) * sc];
var TT = 0;      // scene time for orbiting dots

// number medallion: big gold numeral, n little dots orbiting the ring (screen coords)
function numMedal(n, x, y, r, op = 1, pop = POP) {
  y -= LIFT; let dots = '';
  for (let k = 0; k < n; k++) { const a = TT * .6 + k / n * Math.PI * 2; dots += `<circle cx="${Math.cos(a) * r * 1.16}" cy="${Math.sin(a) * r * 1.16}" r="${r * .055}" fill="${C.gold2}"/>`; }
  return `<g opacity="${op}" transform="translate(${x} ${y}) scale(${pop})">
    <circle r="${r * 2}" fill="${C.hz2}" opacity=".18" filter="url(#blur20)"/>
    <circle r="${r}" fill="${C.sky1}" stroke="${C.gold}" stroke-width="${r * .06}" filter="url(#ppr)"/>
    <circle r="${r * .84}" fill="none" stroke="${C.hz2}" stroke-width="2" opacity=".5"/>
    <g filter="url(#glow)">${dots}</g>
    <text y="${r * .36}" text-anchor="middle" font-family="Cinzel" font-weight="600" font-size="${r * 1.05}" fill="${C.gold}" filter="url(#glow)">${n}</text></g>`;
}
var txt = (x, y, size, s, col, op = 1, extra = '') => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Cinzel" font-weight="600" font-size="${size}" fill="${col}" opacity="${op}" ${extra}>${s}</text>`;
var lantern = (x, y, glow) => `<circle cx="${x}" cy="${y + 40}" r="${70 + 40 * glow}" fill="#ffc07a" opacity="${.25 * glow}" filter="url(#blur20)"/>
  <g filter="url(#ppr)"><line x1="${x}" y1="${y}" x2="${x}" y2="${y + 14}" stroke="${C.gold}" stroke-width="3"/><rect x="${x - 16}" y="${y + 14}" width="32" height="44" rx="6" fill="#ffe1a8"/><rect x="${x - 19}" y="${y + 10}" width="38" height="7" rx="3" fill="${C.gold}"/><rect x="${x - 19}" y="${y + 55}" width="38" height="7" rx="3" fill="${C.gold}"/></g>
  <circle cx="${x}" cy="${y + 36}" r="10" fill="#fff6d8" filter="url(#glow)"/>`;

var SCENES = {
  hook(u, D, t) { // digits drift in the sky, then rush into one glowing coin in her hand
    TT = t; let s = '';
    const g = eio((u - 1.2) / .9), [hx, hy] = handR(GX - 60, GY, 120);
    for (let i = 1; i <= 9; i++) {
      const x0 = 110 + ((i - 1) % 5) * 215 + rnd(i) * 60, y0 = 1170 + Math.floor((i - 1) / 5) * 170 + rnd(i + 20) * 60 + Math.sin(u * 1.5 + i) * 18, sz = 70 + rnd(i + 5) * 50;   // below the hook title
      const x = lerp(x0, hx, g), y = lerp(y0, hy - 80, g) - Math.sin(g * Math.PI) * 80;
      s += txt(x, y, sz * (1 - g * .6), i, C.gold, cl((u - i * .08) / .3) * (1 - cl((g - .85) / .15)), 'filter="url(#glow)"');
    }
    const c = eb((u - 2.0) / .5);
    if (c > 0) s += `<circle cx="${hx}" cy="${hy - 80}" r="${130 * c}" fill="${C.gold2}" opacity=".25" filter="url(#blur20)"/>` + numMedal('?', hx, hy - 80 + LIFT, 62, 1, c);
    return woman(GX - 60, GY, SC, { la: 12, ra: lerp(12, 120, eo((u - .9) / .5)), look: 10 }, t) + s;
  },
  how(u, D, t) { // a calendar page "28" → 2+8=10 → 1+0=1
    TT = t; let s = '';
    const cx = 400, cy = 960, pp = eb((u - .1) / .5);
    s += `<g transform="translate(${cx},${cy}) scale(${pp})" filter="url(#ppr)"><rect x="-130" y="-150" width="260" height="290" rx="18" fill="${C.cream}"/><rect x="-130" y="-150" width="260" height="70" rx="18" fill="${C.rose}"/><rect x="-130" y="-100" width="260" height="20" fill="${C.rose}"/>
      <circle cx="-70" cy="-150" r="10" fill="${C.sky1}"/><circle cx="70" cy="-150" r="10" fill="${C.sky1}"/>
      <text y="-104" text-anchor="middle" font-family="Jost" font-size="28" letter-spacing="8" fill="${C.cream}">DAY</text>
      <text y="90" text-anchor="middle" font-family="Cinzel" font-weight="600" font-size="150" fill="${C.sky2}">28</text></g>`;
    const e1 = eb((u - 2.0) / .4), e2 = eb((u - 4.0) / .4), one = eb((u - 5.2) / .5);
    s += `<g transform="translate(${cx},1215) scale(${Math.max(0, e1)})">${txt(0, 0, 76, '2 + 8 = 10', C.gold2, 1 - cl((u - 4) / .3) * .5)}</g>`;
    s += `<g transform="translate(${cx},1320) scale(${Math.max(0, e2)})">${txt(0, 0, 76, '1 + 0 = 1', C.gold2)}</g>`;
    if (one > 0) s += numMedal(1, 790, 700, 80, 1, one);
    return s + woman(GX + 270, GY, SC, { la: lerp(10, 70, eo((u - .4) / .5)), ra: 10, look: 4 }, t, { flip: true });
  },
  n1(u, D, t) { // the spark: she lifts a lantern in the dark, and lights answer one by one along the horizon
    TT = t; let s = numMedal(1, 540, MEY, 92);
    const x = GX - 140, up = eo((u - .3) / .6), [hx, hy] = handR(x, GY, lerp(20, 155, up));
    s += `<rect x="0" y="0" width="1080" height="2400" fill="${C.sky0}" opacity="${.35 * (1 - cl((u - 1.2) / 2))}"/>`;
    for (let k = 0; k < 7; k++) { const q = eb((u - 1.6 - k * .3) / .35); if (q <= 0) continue;
      const lx = 380 + k * 100 + (k % 2) * 20, ly = 1440 - (k % 3) * 28;
      s += `<circle cx="${lx}" cy="${ly}" r="${36 * q}" fill="#ffc07a" opacity=".3" filter="url(#blur8)"/><circle cx="${lx}" cy="${ly}" r="${7 * q}" fill="#fff1c8" filter="url(#glow)"/>`; }
    return s + woman(x, GY, SC, { la: 12, ra: lerp(20, 155, up), look: 6 + up * 8 }, t) + lantern(hx, hy - 4, .6 + .4 * up + .1 * Math.sin(u * 9));
  },
  n2(u, D, t) { // the bridge: she holds up a golden arc; two hearts cross it and meet above her
    TT = t; let s = numMedal(2, 540, MEY, 92);
    const L = 1200, dr = eio((u - .2) / 1.1), ax = GX - 330, bx = GX + 330, by = GY + 400, top = GY - 20;
    const arc = `M${ax},${by} Q${GX},${top - 230} ${bx},${by}`;
    s += `<path d="${arc}" stroke="${C.gold}" stroke-width="16" fill="none" stroke-linecap="round" stroke-dasharray="${L}" stroke-dashoffset="${L * (1 - dr)}" filter="url(#glow)"/>`;
    s += `<path d="${arc}" stroke="${C.gold2}" stroke-width="4" fill="none" stroke-dasharray="4 18" opacity="${dr}"/>`;
    const q = eio((u - 1.2) / 1.4), pt = (f) => { const a = 1 - f; return [a * a * ax + 2 * a * f * GX + f * f * bx, a * a * by + 2 * a * f * (top - 230) + f * f * by]; };
    const [l1, l2] = pt(q * .5), [r1, r2] = pt(1 - q * .5), merged = eb((u - 2.6) / .4);
    if (merged <= 0) s += heart(l1, l2 - 40, 1.4, C.rose) + heart(r1, r2 - 40, 1.4, C.rose);
    else { s += `<circle cx="${GX}" cy="${top - 155}" r="${90 * merged}" fill="${C.rose}" opacity=".25" filter="url(#blur20)"/>` + heart(GX, top - 165 - 20 * merged, 1.4 + 1.2 * merged, C.rose); }
    return woman(GX, GY, SC, { la: 160 * eo(u / .6), ra: 160 * eo(u / .6), look: 12 }, t) + s;
  },
  n3(u, D, t) { // the voice: little stars stream from her words and a string of lights switches on
    TT = t; let s = numMedal(3, 540, MEY, 92);
    const wy = 1000, bulbs = 11;
    s += `<path d="M40,${wy} Q540,${wy + 120} 1040,${wy}" stroke="#5e3550" stroke-width="4" fill="none"/>`;
    for (let k = 0; k < bulbs; k++) { const f = k / (bulbs - 1), x = 40 + f * 1000, y = wy + 120 * 2 * f * (1 - f) + 10, on = cl((u - 1.4 - Math.abs(f - .5) * 1.6) / .2);   // "light up a room"
      s += `<circle cx="${x}" cy="${y + 12}" r="${34 * on}" fill="#ffd28a" opacity=".35" filter="url(#blur8)"/><circle cx="${x}" cy="${y + 12}" r="11" fill="${on > .5 ? '#fff1c8' : '#7a5a6e'}"/>`; }
    s += `<rect x="0" y="0" width="1080" height="2400" fill="#ffc79a" opacity="${.12 * cl((u - 1.6) / 1)}"/>`;
    const mx = GX + 10, my = GY + 48;
    for (let j = 0; j < 10; j++) { const ph = (u * .55 + j / 10) % 1, side = j % 2 ? 1 : -1, x = mx + side * ph * (260 + j * 18), y = my - ph * 300 - Math.sin(ph * Math.PI) * 120;
      if (u > .3) s += star(x, y, 7 + ph * 14, j % 3 ? C.gold2 : C.hz2, Math.sin(ph * Math.PI)); }
    return s + woman(GX, GY, SC, { la: 40 + Math.sin(u * 5) * 14, ra: 40 + Math.cos(u * 5) * 14, look: 10 }, t);
  },
  n4(u, D, t) { // the anchor: rain and wind, and she holds the umbrella over him
    TT = t; let s = numMedal(4, 540, MEY, 92);
    const wx = GX + 70, mxx = GX - 110, [hx, hy] = handR(wx, GY, 158), cw = 230, cyy = hy - 30, open = eb((u - 2.2) / .5);   // opens on "the storm comes"
    s += `<g filter="url(#ppr)" opacity=".9"><ellipse cx="300" cy="1010" rx="260" ry="70" fill="#5e3a5c"/><ellipse cx="760" cy="1000" rx="300" ry="80" fill="#5e3a5c"/><ellipse cx="520" cy="980" rx="220" ry="80" fill="#6c4468"/></g>`;
    for (let i = 0; i < 70; i++) { const x0 = rnd(i) * 1180 - 50, y = 1060 + ((rnd(i + 3) * 700 + u * 900) % 700), x = x0 - (y - 1060) * .25;
      if (open > .5 && Math.abs(x - hx) < cw * open && y > cyy - 20) continue;
      s += `<line x1="${x}" y1="${y}" x2="${x - 10}" y2="${y + 40}" stroke="#c4ccf4" stroke-width="3" opacity=".55" stroke-linecap="round"/>`; }
    s += man(mxx, GY, SC * .97, { la: 10, ra: 10, look: 4, lean: -3 + Math.sin(u * 3) }, t);
    s += woman(wx, GY, SC, { la: 14, ra: 158, look: 4, lean: -2 }, t, { flip: true });
    s += `<g transform="translate(${hx},${cyy}) scale(${open},1) rotate(${Math.sin(u * 3) * 3})" filter="url(#ppr)"><path d="M${-cw},0 Q0,-150 ${cw},0 Q${cw * .5},-24 0,0 Q${-cw * .5},-24 ${-cw},0Z" fill="${C.rose}"/><path d="M0,0 Q0,-150 0,-150" stroke="${C.gold}" stroke-width="5"/><line x1="0" y1="-150" x2="0" y2="40" stroke="${C.gold}" stroke-width="6"/></g>`;
    return s;
  },
  n5(u, D, t) { // the wind: she runs with a kite, petals stream past
    TT = t; let s = numMedal(5, 540, MEY, 92);
    const run = eio(u / D), x = GX - 260 + run * 170, bob = Math.abs(Math.sin(u * 9)) * 8, [hx, hy] = handR(x, GY - bob, 140);
    const kx = 820 + Math.sin(u * 1.7) * 90, ky = 1010 + Math.sin(u * 3.4) * 45;
    s += `<path d="M${hx},${hy} Q${(hx + kx) / 2 + 60},${(hy + ky) / 2 + 120} ${kx},${ky}" stroke="${C.cream}" stroke-width="2.5" fill="none" opacity=".8"/>`;
    s += `<g transform="translate(${kx},${ky}) rotate(${Math.sin(u * 2.5) * 14})" filter="url(#ppr)"><path d="M0,-70 L48,0 L0,80 L-48,0Z" fill="${C.rose}"/><path d="M0,-70 L0,80 M-48,0 L48,0" stroke="${C.gold}" stroke-width="4"/></g>`;
    for (let k = 0; k < 4; k++) { const tx = kx + Math.sin(u * 3 + k) * 12, ty = ky + 90 + k * 34; s += `<path transform="translate(${tx},${ty}) rotate(${Math.sin(u * 4 + k) * 30})" d="M-9,0 L0,-7 L9,0 L0,7Z" fill="${[C.gold, C.hz2, C.cream, C.gold][k]}"/>`; }
    for (let j = 0; j < 22; j++) { const ph = (u * .5 + rnd(j)) % 1, px = -40 + ph * 1200, py = 900 + rnd(j + 7) * 560 + Math.sin(ph * 9 + j) * 30;
      s += `<ellipse cx="${px}" cy="${py}" rx="10" ry="5" transform="rotate(${ph * 500 + j * 40} ${px} ${py})" fill="${[C.rose, C.cream, C.hz2][j % 3]}" opacity=".85"/>`; }
    return s + woman(x, GY - bob, SC, { la: 60 + Math.sin(u * 9) * 30, ra: 140, look: 12, lean: 6 }, t);
  },
  n6(u, D, t) { // the heart: she waters a row of sprouts, they bloom, a heart rises
    TT = t; let s = numMedal(6, 540, MEY, 92);
    const x = GX - 230, tilt = eo((u - .3) / .5), [hx, hy] = handR(x, GY, 75);
    for (let k = 0; k < 5; k++) { const px = GX - 70 + k * 85, gy = GY + 405, g = eio((u - .3 - k * .2) / .8), h = 30 + g * 90;
      s += `<path d="M${px},${gy} Q${px + 8},${gy - h * .5} ${px},${gy - h}" stroke="#8a9a6a" stroke-width="6" fill="none"/><ellipse cx="${px - 14}" cy="${gy - h * .45}" rx="14" ry="6" transform="rotate(-30 ${px - 14} ${gy - h * .45})" fill="#9aac74"/>`;
      const b = eb((u - 1.1 - k * .2) / .4); if (b > 0) for (let j = 0; j < 5; j++) s += `<ellipse cx="${px}" cy="${gy - h - 12 * b}" rx="${10 * b}" ry="${20 * b}" transform="rotate(${j * 72} ${px} ${gy - h})" fill="${[C.rose, C.cream, C.gold, C.hz2, C.rose][k]}"/>`;
      if (b > 0) s += `<circle cx="${px}" cy="${gy - h}" r="${8 * b}" fill="${C.gold}"/>`; }
    for (let j = 0; j < 8; j++) { const ph = (u * 1.6 + j / 8) % 1; s += `<circle cx="${hx + 95 + ph * 60}" cy="${hy + 10 + ph * 190}" r="4" fill="#c4e4f0" opacity="${tilt * (1 - ph)}"/>`; }
    const can = `<g transform="translate(${hx},${hy}) rotate(${20 * tilt})" filter="url(#ppr)"><path d="M-10,-20 L46,-20 L40,34 L-4,34Z" fill="${C.rose}"/><path d="M44,-6 L100,-30" stroke="${C.rose}" stroke-width="9" stroke-linecap="round"/><path d="M0,-22 Q18,-52 36,-22" stroke="${C.gold}" stroke-width="5" fill="none"/></g>`;
    const hr = cl((u - D * .7) / 1.2);
    if (hr > 0) s += heart(GX + 100, GY + 200 - hr * 420, 2.2, C.rose, 1 - cl((hr - .8) / .2));
    return s + woman(x, GY, SC, { la: 12, ra: 75, look: -2 }, t) + can;
  },
  n7(u, D, t) { // the seeker: through a telescope, hidden stars join into a constellation
    TT = t; let s = numMedal(7, 540, MEY, 92);
    const tx = GX + 60, ty = GY + 230;
    s += `<g filter="url(#ppr)"><line x1="${tx}" y1="${ty}" x2="${tx - 60}" y2="${GY + 410}" stroke="#7a4a5e" stroke-width="7"/><line x1="${tx}" y1="${ty}" x2="${tx + 60}" y2="${GY + 410}" stroke="#7a4a5e" stroke-width="7"/><line x1="${tx}" y1="${ty}" x2="${tx}" y2="${GY + 410}" stroke="#5e3550" stroke-width="7"/>
      <g transform="translate(${tx},${ty}) rotate(-38)"><rect x="-70" y="-17" width="190" height="34" rx="8" fill="${C.gold}"/><rect x="110" y="-24" width="34" height="48" rx="6" fill="${C.dress2}"/><rect x="-90" y="-11" width="24" height="22" rx="4" fill="${C.dress2}"/></g></g>`;
    const P = [[700, 960], [790, 900], [880, 930], [960, 860], [840, 1010], [760, 1090], [930, 1080]], E = [[0, 1], [1, 2], [2, 3], [2, 4], [4, 5], [4, 6]];
    P.forEach(([x, y], i) => { s += star(x, y, 10 + 6 * Math.sin(u * 4 + i), C.gold2, cl((u - .4 - i * .15) / .3)); });
    E.forEach(([a, b], i) => { const q = eio((u - 1.5 - i * .22) / .3); if (q > 0) s += `<line x1="${P[a][0]}" y1="${P[a][1]}" x2="${lerp(P[a][0], P[b][0], q)}" y2="${lerp(P[a][1], P[b][1], q)}" stroke="${C.gold}" stroke-width="3" opacity=".8"/>`; });
    return woman(GX - 70, GY, SC, { la: 12, ra: 70, look: 14, lean: 3 }, t) + s;
  },
  n8(u, D, t) { // the climber: she hops up floating steps toward a star
    TT = t; let s = numMedal(8, 540, MEY, 92);
    const N = 5, x0 = GX - 320, dx = 115, dy = 50;
    for (let i = 0; i < N; i++) { const sx = x0 + i * dx, sy = GY + 412 - i * dy + Math.sin(u * 2 + i) * 3, a = eb((u - i * .12) / .4);
      s += `<g transform="translate(${sx},${sy}) scale(${Math.max(0, a)})" filter="url(#ppr)"><rect x="-55" y="0" width="110" height="34" rx="10" fill="${C.m1}"/><rect x="-55" y="0" width="110" height="7" rx="3" fill="${C.gold}"/></g>`; }
    const sx = x0 + (N - 1) * dx + 90, sy = GY + 412 - (N - 1) * dy - 300;
    s += `<circle cx="${sx}" cy="${sy}" r="${60 + 20 * Math.sin(u * 3)}" fill="${C.gold2}" opacity=".3" filter="url(#blur20)"/>` + star(sx, sy, 34 + 6 * Math.sin(u * 3), C.gold2, 1);
    const f = cl((u - .5) / (D * .7)) * (N - 1), i0 = Math.floor(f), fr = f - i0, h = eio(fr), hop = Math.sin(fr * Math.PI) * 50;
    const wx = x0 + (i0 + h) * dx, wy = GY - (i0 + h) * dy - hop;
    return s + woman(wx, wy, SC, { la: 30 + hop, ra: 30 + hop, look: 8 + f * 2, lean: 4 }, t);
  },
  n9(u, D, t) { // the old soul: faint echoes of past selves stand behind her, then rise as stardust
    TT = t; let s = numMedal(9, 540, MEY, 92);
    [[-270, .9], [270, .9], [-150, .95], [150, .95]].forEach(([dx, sc], i) => { const fade = cl((u - 1.6 - i * .35) / .9), op = .3 * cl((u - .2 - i * .2) / .5) * (1 - fade);
      if (op > 0) s += woman(GX + dx, GY + 12, SC * sc, { la: 12, ra: 12, look: 6 }, t + i, { flip: dx > 0, op });
      for (let j = 0; j < 7; j++) { const ph = cl(fade - rnd(j + i * 9) * .3); if (ph > 0 && ph < 1) s += `<circle cx="${GX + dx + (rnd(j + i) - .5) * 80}" cy="${GY + 220 - ph * 600}" r="${3 + rnd(j) * 4}" fill="${C.gold2}" opacity="${1 - ph}" filter="url(#glow)"/>`; } });
    const hg = eo((u - 2.4) / .8);
    s += woman(GX, GY, SC, { la: 12, ra: 12, look: 4 + hg * 10 }, t);
    s += `<circle cx="${GX}" cy="${GY + 150}" r="${70 * hg}" fill="${C.rose}" opacity=".3" filter="url(#blur20)"/>` + heart(GX, GY + 128, 1.2 * hg, C.rose, hg);
    return s;
  },
  cta(u, D, t) { // all nine numbers, which one is yours?
    TT = t; let s = '';
    for (let i = 0; i < 9; i++) { const x = 300 + (i % 3) * 240, y = 560 + Math.floor(i / 3) * 175; s += numMedal(i + 1, x, y, 58, cl((u - i * .07) / .2), eb((u - i * .07) / .4)); }
    return s + woman(GX - 170, GY, SC, { la: 12, ra: 12, look: 10 }, t) + man(GX + 170, GY, SC, { la: 8, ra: 30, look: 8 }, t, { flip: true });
  },
};
