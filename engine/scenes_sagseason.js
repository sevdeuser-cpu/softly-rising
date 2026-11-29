// Scenes for "Sagittarius season is calling you" — an upbeat journey story: a dusty dream box on a shelf, stepping
// stones that light up under her feet, the archer's arrow across the sky.
var handR = (x, y, a, sc = SC) => [x + (-13 + 53 * Math.sin(a * Math.PI / 180)) * sc, y + (62 + 53 * Math.cos(a * Math.PI / 180)) * sc];
var AUID = 0;
var aura = (x, y, r, col, op) => { if (r <= 0 || op <= 0) return ''; const id = 'sg' + (AUID++); return `<defs><radialGradient id="${id}"><stop offset="0" stop-color="${col}" stop-opacity="${Math.min(1, op * 1.6)}"/><stop offset=".45" stop-color="${col}" stop-opacity="${op * .6}"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></radialGradient></defs><circle cx="${x}" cy="${y}" r="${r}" fill="url(#${id})"/>`; };
var glowDot = (x, y, r, col, op = 1) => aura(x, y, r * 4, col, .5 * op) + `<circle cx="${x}" cy="${y}" r="${r}" fill="${col}" opacity="${op}"/>`;
// the archer's "teapot" asterism + arrow (screen-ish placement in scene coords)
var TEA = [[760, 860], [830, 820], [900, 860], [880, 940], [790, 950], [720, 900], [850, 760]];
function archer(u, op, draw) {
  let s = ''; const E = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0], [1, 6]];
  TEA.forEach(([x, y], i) => s += glowDot(x, y, 4, C.gold2, op * cl(draw * 7 - i)));
  E.forEach(([a, b], i) => { const q = cl(draw * 7 - i); if (q > 0) s += `<line x1="${TEA[a][0]}" y1="${TEA[a][1]}" x2="${lerp(TEA[a][0], TEA[b][0], q)}" y2="${lerp(TEA[a][1], TEA[b][1], q)}" stroke="${C.gold}" stroke-width="2.5" opacity="${.8 * op}"/>`; });
  return s;
}
var arrow = (x, y, rot, s = 1, op = 1) => `<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})" opacity="${op}"><line x1="-160" y1="0" x2="-20" y2="0" stroke="${C.gold2}" stroke-width="4" opacity=".4"/><rect x="-70" y="-3" width="70" height="6" fill="${C.gold2}"/><path d="M0,-12 L24,0 L0,12Z" fill="${C.gold2}"/><path d="M-70,-10 L-58,0 L-70,10" stroke="${C.gold2}" stroke-width="4" fill="none"/></g>`;
var STONES = [[300, 1630], [470, 1600], [640, 1560], [800, 1510], [940, 1450]];
var stone = (x, y, lit) => aura(x, y - 6, 90 * lit, '#ffe2a8', .45 * lit) + `<ellipse cx="${x}" cy="${y}" rx="70" ry="20" fill="${lit > .5 ? '#f6d49a' : C.m1}" filter="url(#ppr)"/><ellipse cx="${x}" cy="${y - 5}" rx="56" ry="12" fill="#fff" opacity="${.12 + .3 * lit}"/>`;
var dreamBox = (x, y, s, dust, glow) => aura(x, y, 160 * s * glow, '#ffe2a8', .5 * glow) + `<g transform="translate(${x},${y}) scale(${s})" filter="url(#ppr)"><rect x="-60" y="-42" width="120" height="84" rx="10" fill="${C.rose}"/><rect x="-66" y="-52" width="132" height="22" rx="8" fill="${C.hz}"/><rect x="-10" y="-52" width="20" height="94" fill="${C.gold}"/>${star(0, 0, 14 + 6 * glow, '#fff6d8', .4 + .6 * glow)}<rect x="-66" y="-52" width="132" height="94" rx="10" fill="#9a8a96" opacity="${.6 * dust}"/></g>`;
var tag = (x, y, txt, rot, op) => `<g transform="translate(${x},${y}) rotate(${rot}) scale(1.6)" opacity="${op}"><line x1="0" y1="-30" x2="0" y2="-6" stroke="#b9a6b4" stroke-width="2"/><rect x="-58" y="-8" width="116" height="34" rx="6" fill="#d9cfd6"/><text y="15" text-anchor="middle" font-family="Jost" font-size="20" fill="#6a5a6e">${txt}</text></g>`;

var SCENES = {
  hook(u, D, t) { // the archer draws itself in the sky; an arrow of light shoots across; she looks up
    const d = eio((u - .3) / 2.0), shot = eio((u - 2.4) / 1.0);
    return archer(u, 1, d) + (shot > 0 && shot < 1 ? arrow(lerp(700, 1250, shot), lerp(900, 700, shot), -20, 1.2) : '') + woman(GX - 160, GY, SC, { la: 14, ra: 40, look: 14 }, t);
  },
  ask(u, D, t) { // a winding road vanishes into the far mountains; she hesitates, leaning back
    const L = 1600, d = eio((u - .2) / 2.0);
    let s = archer(u, .6, 1) + `<path d="M${GX},${GY + 420} C${GX + 260},${GY + 300} ${GX - 60},${GY + 180} ${GX + 200},${GY + 80} S${GX + 260},${GY - 40} ${GX + 330},${GY - 70}" stroke="#f6d49a" stroke-width="10" fill="none" stroke-linecap="round" opacity=".55" stroke-dasharray="${L}" stroke-dashoffset="${L * (1 - d)}"/>`;
    s += aura(GX + 330, GY - 70, 200, '#ffe7c4', .3 * d);
    const q = eo((u - 4.0) / .5);
    return s + woman(GX - 160, GY, SC, { la: 14, ra: lerp(14, 60, q), look: 6, lean: -5 * q }, t) + (q > 0 ? `<text x="${GX - 160}" y="${GY - 80}" text-anchor="middle" font-family="Cinzel" font-size="90" fill="${C.gold2}" opacity="${q}" filter="url(#glow)">?</text>` : '');
  },
  shelf(u, D, t) { // a dusty dream box sits high on a shelf with three grey tags: too far, too late, too much
    let s = `<rect x="40" y="1170" width="460" height="16" rx="4" fill="${C.m1}" filter="url(#ppr)"/>` + dreamBox(270, 1124, 1.2, 1, 0);
    ['too far', 'too late', 'too much'].forEach((w, i) => s += tag(110 + i * 170, 1240 + (i % 2) * 26, w, Math.sin(u * 1.5 + i) * 6 - 4 + i * 4, cl((u - 2.8 - i * .75) / .3)));
    return s + woman(GX + 140, GY, SC, { la: 14, ra: 14, look: 10, flip: false }, t, { flip: true });
  },
  down(u, D, t) { // she lifts it down, blows the dust away; the tags fall, the box starts to glow
    const take = eio((u - 1.2) / .9), blow = cl((u - 2.5) / .9), x = GX - 40, [hx, hy] = handR(x, GY, lerp(150, 80, take));
    let s = `<rect x="40" y="1170" width="460" height="16" rx="4" fill="${C.m1}" filter="url(#ppr)"/>`;
    s += dreamBox(lerp(270, hx + 30, take), lerp(1124, hy - 30, take), lerp(1.2, 1, take), 1 - blow, blow);
    for (let k = 0; k < 14; k++) { const q = cl(blow * 1.4 - rnd(k) * .4); if (q > 0 && q < 1) s += `<circle cx="${hx + 60 + q * (120 + rnd(k + 3) * 160)}" cy="${hy - 40 + (rnd(k + 7) - .5) * 80 - q * 40}" r="${3 + rnd(k) * 4}" fill="#c9bcc6" opacity="${1 - q}"/>`; }
    ['too far', 'too late', 'too much'].forEach((w, i) => { const f = eio((u - 1.6 - i * .2) / .9); s += tag(lerp(110 + i * 170, 150 + i * 180, f), lerp(1240, GY + 400, f), w, f * (i - 1) * 60, 1 - cl((f - .6) / .4)); });
    return woman(x, GY, SC, { la: 14, ra: lerp(150, 80, take), look: lerp(14, -4, take) }, t) + s;
  },
  first(u, D, t) { // stepping stones toward the horizon; the first one lights up under her foot
    let s = archer(u, .5, 1) + aura(960, 1380, 360, '#ffb37a', .25);
    const step = eio((u - 2.8) / .7), x = lerp(STONES[0][0] - 120, STONES[0][0], step);
    STONES.forEach(([sx, sy], i) => s += stone(sx, sy, i === 0 ? eo((u - 3.4) / .4) : 0));
    return s + woman(x, STONES[0][1] - 412 - 10 * Math.sin(step * Math.PI), SC * .95, { la: 14 + 30 * Math.sin(step * Math.PI), ra: 40, look: 6, lean: 4 * step }, t) + dreamBox(x + 60, STONES[0][1] - 260, .5, 0, 1);
  },
  fly(u, D, t) { // second step, third step — she leaps, the stones blaze, the arrow flies with her
    let s = archer(u, .5, 1) + aura(960, 1380, 380, '#ffb37a', .3);
    const f = cl((u - .3) / 3.6) * 3, i0 = Math.min(2, Math.floor(f)), fr = f - i0, h = eio(fr);
    STONES.forEach(([sx, sy], i) => s += stone(sx, sy, cl(f + 1 - i)));
    const ax = lerp(STONES[i0][0], STONES[i0 + 1][0], h), ay = lerp(STONES[i0][1], STONES[i0 + 1][1], h) - Math.sin(fr * Math.PI) * (i0 === 2 ? 200 : 70);
    if (i0 === 2) s += arrow(ax + 140, ay - 480, -18, .9, Math.sin(fr * Math.PI));
    for (let k = 0; k < 8; k++) { if (i0 === 2) s += glowDot(ax - 40 - k * 24, ay - 300 + Math.sin(k + u * 6) * 10, 3, C.gold2, (1 - k / 8) * Math.sin(fr * Math.PI)); }
    return s + woman(ax, ay - 412, SC * .95, { la: 60 + 60 * Math.sin(fr * Math.PI) * (i0 === 2 ? 1.5 : 1), ra: 60 + 60 * Math.sin(fr * Math.PI), look: 10, lean: 8 }, t) + dreamBox(ax + 60, ay - 260, .5, 0, 1);
  },
  brave(u, D, t) { // a ten-second ring fills around her, then she runs toward the sunrise
    const ring = eio((u - 2.6) / 1.6), run = eio((u - 4.6) / 1.0), x = lerp(GX - 140, GX + 360, run), bob = Math.abs(Math.sin(u * 12)) * 8 * run;
    let s = aura(900, 1380, 500, '#ffc79a', .35) + archer(u, .4, 1);
    const R = 230, A = ring * 2 * Math.PI, ex = GX - 140 + Math.sin(A) * R, ey = GY + 150 - Math.cos(A) * R;
    if (run < .3) s += `<circle cx="${GX - 140}" cy="${GY + 150}" r="${R}" fill="none" stroke="#fff" stroke-opacity=".15" stroke-width="10"/><path d="M${GX - 140},${GY + 150 - R} A${R},${R} 0 ${ring > .5 ? 1 : 0} 1 ${ex},${ey}" stroke="${C.gold}" stroke-width="10" fill="none" stroke-linecap="round" opacity="${1 - run * 3}" filter="url(#glow)"/>` +
      `<text x="${GX - 140}" y="${GY - 120}" text-anchor="middle" font-family="Cinzel" font-size="64" fill="${C.gold2}" opacity="${1 - run * 3}">${Math.max(1, 10 - Math.floor(ring * 10))}</text>`;
    return s + woman(x, GY - bob, SC, { la: 20 + 50 * Math.sin(u * 12) * run, ra: 20 - 50 * Math.sin(u * 12) * run + 40 * (1 - run), lean: 8 * run, look: 8 }, t, { flip: false });
  },
  cta(u, D, t) { // hilltop at sunrise: the man waves her on toward the next step
    return aura(900, 1360, 520, '#ffc79a', .4) + archer(u, .5, 1) + arrow(780, 720, -15, .9, .9) + STONES.slice(3).map(([sx, sy]) => stone(sx, sy, 1)).join('') +
      woman(GX - 120, GY, SC, { la: 14, ra: 40, look: 10 }, t) + man(GX + 170, GY, SC, { la: 14, ra: 140 + Math.sin(u * 6) * 20, look: 8 }, t, { flip: true });
  },
};
