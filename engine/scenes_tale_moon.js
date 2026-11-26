// Star Tales #1 — "The Girl Who Borrowed the Moon" (story mode: no counter/medallion; each segment has its own set + camera).
var handR = (x, y, a, sc = SC) => [x + (-13 + 53 * Math.sin(a * Math.PI / 180)) * sc, y + (62 + 53 * Math.cos(a * Math.PI / 180)) * sc];
var SKY_MOON = [790, 830];           // the moon's home in the sky (scene coords)
var night = (op) => `<rect x="-300" y="-300" width="1700" height="2800" fill="#140a1c" opacity="${op}"/>`;
// the moon as a character: a soft orb that breathes; talk 0..1 makes it pulse
function orb(x, y, r, glow = 1, talk = 0, t = 0) {
  const p = 1 + .05 * Math.sin(t * 2) + .08 * talk * Math.abs(Math.sin(t * 9));
  return `<g transform="translate(${x},${y}) scale(${p})"><circle r="${r * 3}" fill="#fff4e0" opacity="${.12 * glow}" filter="url(#blur20)"/><circle r="${r * 1.7}" fill="#fff6ea" opacity="${.22 * glow}" filter="url(#blur20)"/>
    <circle r="${r}" fill="#fffaf0"/><circle cx="${-r * .3}" cy="${-r * .25}" r="${r * .2}" fill="#e9e0ee" opacity=".7"/><circle cx="${r * .28}" cy="${r * .2}" r="${r * .26}" fill="#e9e0ee" opacity=".6"/><circle cx="${-r * .1}" cy="${r * .45}" r="${r * .1}" fill="#e9e0ee" opacity=".7"/>
    <circle r="${r}" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2"/></g>`;
}
var girlAtRail = (x, t, o = {}) => woman(x, GY, SC, { la: o.la ?? 55, ra: o.ra ?? 55, look: o.look ?? 12, lean: o.lean ?? 0 }, t, { flip: o.flip });

var SCENES = {
  hook(u, D, t) { // on the balcony she looks up at the moon
    return orb(820, 1010, 80, 1, 0, t) + girlAtRail(GX - 120, t, { look: 10 + eo(u / 2) * 8 }) + cat(GX + 120, GY + 470, 1.1, t);   // lower than SKY_MOON: clears the hook title
  },
  window(u, D, t) { // in her room, whispering to the moon framed by the window; it pulses when it listens
    let s = orb(540, 1000, 70, 1, 0, t);
    const x = GX - 120;
    for (let k = 0; k < 6; k++) { const ph = cl((u - .9 - k * .35) / 1.6); if (ph > 0 && ph < 1) { const sx = lerp(x + 30, 540, ph), sy = lerp(GY + 30, 1000, ph) - Math.sin(ph * Math.PI) * 80; s += star(sx, sy, 6 + 4 * Math.sin(u * 6 + k), C.gold2, Math.sin(ph * Math.PI)); } }
    const heard = eo((u - 4.8) / .4) * (1 - eo((u - 5.4) / .4));
    s += `<circle cx="540" cy="1000" r="${70 + 160 * heard}" fill="#fff6ea" opacity="${.35 * heard}" filter="url(#blur20)"/>`;
    return s + woman(x, GY, SC, { la: 12, ra: 40, look: 16, lean: -3 }, t);
  },
  descend(u, D, t) { // the moon leaves the sky and settles on the railing beside her; the sky darkens behind it
    const q = eio((u - 1.6) / 1.8), mx = lerp(SKY_MOON[0], GX + 150, q), my = lerp(SKY_MOON[1], 1290, q) - Math.sin(q * Math.PI) * 60;
    return night(.55 * q) + orb(mx, my, lerp(80, 62, q), 1, 0, t) + girlAtRail(GX - 120, t, { look: lerp(14, 2, q), la: 55, ra: lerp(55, 30, q) });
  },
  offer(u, D, t) { // two-shot at the rail: it speaks (pulses), and on "dark" the night closes in
    const talk = cl((u - .3) / .2) * (1 - cl((u - 1.8) / .3)) + cl((u - 2.0) / .2) * (1 - cl((u - 5.0) / .3)), dark = eo((u - 3.4) / .9);
    return night(.55 + .25 * dark) + orb(GX + 150, 1290, 62, 1, talk, t) + girlAtRail(GX - 120, t, { look: 2, la: 55, ra: 30, flip: false });
  },
  town(u, D, t) { // the sleeping town in the dark; the camera pans to one window — a child, afraid
    let s = night(.6);
    const wx = 760, wy = 1170, glow = eo((u - 3.3) / .6);
    s += `<g filter="url(#ppr)"><path d="M${wx - 170},${wy - 170} L${wx},${wy - 300} L${wx + 170},${wy - 170}Z" fill="${C.m1}"/><rect x="${wx - 150}" y="${wy - 170}" width="300" height="520" fill="${C.m2}"/><rect x="${wx - 30}" y="${wy + 170}" width="60" height="180" rx="30" fill="#2a2140"/><rect x="${wx - 70}" y="${wy - 90}" width="140" height="170" rx="6" fill="#2a2140"/></g>`;
    s += `<rect x="${wx - 70}" y="${wy - 90}" width="140" height="170" rx="6" fill="#9fb3e8" opacity="${.18 + .25 * glow}"/>`;
    s += `<g clip-path="inset(0)"><svg x="${wx - 70}" y="${wy - 90}" width="140" height="170" overflow="hidden">${person(70, 22, .95, { la: 150, ra: 150, look: 18 }, t, { who: 'kai' })}</svg></g>`;
    s += `<rect x="${wx - 76}" y="${wy - 96}" width="152" height="182" rx="8" fill="none" stroke="${C.m1}" stroke-width="10"/>`;
    return s;
  },
  sailor(u, D, t) { // far away, a tiny boat on a dark sea, its lantern too weak
    let s = night(.6);
    const bx = 600 + Math.sin(u * .8) * 30, by = 1440 + Math.sin(u * 2.2) * 8, rock = Math.sin(u * 2.2) * 6;
    s += `<g transform="translate(${bx},${by}) rotate(${rock})"><g filter="url(#ppr)"><path d="M-80,0 L80,0 L56,30 L-56,30Z" fill="#5e3a52"/><line x1="0" y1="0" x2="0" y2="-150" stroke="#7a5a6e" stroke-width="5"/><path d="M4,-146 L4,-20 L70,-20Z" fill="#d9cfe4" opacity=".85"/></g>`;
    s += `${person(-36, -170, .62, { la: 12, ra: 120, look: 10 }, t, { who: 'nana' })}<circle cx="-56" cy="-36" r="${22 + 6 * Math.sin(u * 7)}" fill="#ffc07a" opacity=".25" filter="url(#blur8)"/><circle cx="-56" cy="-36" r="5" fill="#ffc07a"/></g>`;
    for (let k = 0; k < 4; k++) s += `<ellipse cx="${300 + k * 160}" cy="${1240 + k * 30}" rx="260" ry="50" fill="#d9cfe4" opacity=".08" filter="url(#blur20)"/>`;
    return s;
  },
  letgo(u, D, t) { // close: the moon in her hands, she opens her arms and lets it go
    const open = eo((u - .6) / .6), [hx, hy] = handR(GX - 60, GY, lerp(70, 150, open));
    return night(.7 * (1 - open * .2)) + woman(GX - 60, GY, SC, { la: lerp(70, 150, open), ra: lerp(70, 150, open), look: 4 + open * 14 }, t) + orb(lerp(GX - 40, hx - 20, open), lerp(GY + 120, hy - 70, open) - open * 40, 52, 1, 0, t);
  },
  rise(u, D, t) { // it rises back to the sky; the night lifts; a little light floats down into her heart
    const r = eio((u - .3) / 2.0), mx = lerp(GX - 50, SKY_MOON[0], r), my = lerp(GY - 40, SKY_MOON[1], r);
    let s = night(.6 * (1 - r)) + orb(mx, my, lerp(52, 80, r), 1, 0, t);
    const f = eio((u - 3.6) / 1.8), lx = lerp(SKY_MOON[0], GX - 120, f), ly = lerp(SKY_MOON[1] + 40, GY + 110, f) - Math.sin(f * Math.PI) * 60;
    if (f > 0 && f < 1) s += star(lx, ly, 14, '#fffaf0', 1);
    const heart = cl((u - 5.3) / .5);
    s += girlAtRail(GX - 120, t, { look: 16 * (1 - heart) + 4, la: 55, ra: lerp(55, 110, heart) });
    if (heart > 0) s += `<circle cx="${GX - 120}" cy="${GY + 120}" r="${30 + 50 * heart}" fill="#fff6ea" opacity="${.45 * heart}" filter="url(#blur8)"/><circle cx="${GX - 120}" cy="${GY + 120}" r="${7 * heart}" fill="#fffaf0"/>`;
    return s;
  },
  cancer(u, D, t) { // wide: the Cancer stars draw themselves beside the moon; she still glows softly
    let s = orb(...SKY_MOON, 80, 1, 0, t);
    const P = [[520, 690], [540, 770], [470, 860], [610, 880], [545, 820]], E = [[0, 1], [1, 4], [4, 2], [4, 3]];
    P.forEach(([x, y], i) => s += star(x, y, 9 + 3 * Math.sin(u * 4 + i), C.gold2, cl((u - 1.6 - i * .12) / .3)));
    E.forEach(([a, b], i) => { const q = eio((u - 2.2 - i * .2) / .3); if (q > 0) s += `<line x1="${P[a][0]}" y1="${P[a][1]}" x2="${lerp(P[a][0], P[b][0], q)}" y2="${lerp(P[a][1], P[b][1], q)}" stroke="${C.gold}" stroke-width="3" opacity=".8"/>`; });
    const g = eo((u - 2.4) / .6);
    s += `<text x="545" y="980" text-anchor="middle" dominant-baseline="central" font-family="DejaVu Sans" font-size="90" fill="${C.gold2}" opacity="${.85 * g}" filter="url(#glow)">♋</text>`;
    return s + girlAtRail(GX - 120, t, { look: 14, la: 55, ra: 55 }) + `<circle cx="${GX - 120}" cy="${GY + 120}" r="40" fill="#fff6ea" opacity=".3" filter="url(#blur8)"/>` + cat(GX + 120, GY + 470, 1.1, t);
  },
  cta(u, D, t) { // the moon back home, she and the cat, a question bubble
    const b = eb((u - .5) / .5);
    return orb(...SKY_MOON, 80, 1, 0, t) + girlAtRail(GX - 120, t, { look: 6, flip: false }) + cat(GX + 120, GY + 470, 1.1, t, { flip: true }) +
      `<g transform="translate(${GX + 40},${GY - 120}) scale(${Math.max(0, b)})" filter="url(#ppr)"><rect x="-150" y="-50" width="300" height="100" rx="30" fill="${C.cream}"/><path d="M-60,48 L-90,84 L-30,48Z" fill="${C.cream}"/><text y="14" text-anchor="middle" font-family="Fraunces" font-style="italic" font-weight="600" font-size="40" fill="${C.sky1}">keep it or let go?</text></g>`;
  },
};
