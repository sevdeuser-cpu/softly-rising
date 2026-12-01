// Style demo scenes (2026-12-01): one short story beat set that works in every style, so the demos compare
// colour, particles, captions, transitions and sound — not content. Segments: hook, a, b.
var dHand = (x, y, a, sc = SC) => [x + (-13 + 53 * Math.sin(a * Math.PI / 180)) * sc, y + (62 + 53 * Math.cos(a * Math.PI / 180)) * sc];
var DAU = 0;
var dGlow = (x, y, r, col, op) => { const id = 'dg' + (DAU++); return `<defs><radialGradient id="${id}"><stop offset="0" stop-color="${col}" stop-opacity="${Math.min(1, op)}"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></radialGradient></defs><circle cx="${x}" cy="${y}" r="${r}" fill="url(#${id})"/>`; };
var SCENES = {
  hook(u, D, t) { // the moon rises behind her; she looks up; small hearts drift from her chest
    const r = eo(u / 1.4), gx = GX - 70;
    let s = dGlow(540, lerp(1180, 880, r), 260, PAL.hz2, .45) + planet('moon', 540, lerp(1180, 880, r), 74, 1, t);
    s += woman(gx, GY, SC, { la: 10, ra: 10, look: 20 * r }, t);
    for (let i = 0; i < 4; i++) { const ph = ((u * .7 + i * .25) % 1); s += heart(gx + 10 + Math.sin(ph * 6 + i) * 30, GY + 40 - ph * 260, .9 + ph * .6, PAL.rose, .8 * Math.sin(ph * Math.PI)); }
    return s;
  },
  a(u, D, t) { // she lifts a glowing star in her hand; he notices it from across the field
    const q = eo((u - .2) / 1.1), ang = lerp(8, 140, q), gx = GX - 150, [hx, hy] = dHand(gx, GY, ang);
    let s = planet('moon', 820, 860, 52, 1, t) + woman(gx, GY, SC, { la: 8, ra: ang, look: 10 * q }, t);
    s += man(GX + 170, GY, SC, { la: 6, ra: lerp(6, 40, eo((u - 1.6) / .8)), look: 6 }, t, { flip: 1 });
    s += dGlow(hx, hy - 10, 120 * q, PAL.key || PAL.gold, .7) + star(hx, hy - 10, 26 * q * (1 + .08 * Math.sin(t * 5)), PAL.gold2, q);
    return s;
  },
  b(u, D, t) { // they walk closer; a heart of light forms between them and stars circle it
    const q = eo(u / 1.6), gx = lerp(GX - 170, GX - 85, q), mx = lerp(GX + 190, GX + 85, q), hy = GY + 20 - 30 * Math.sin(t * 1.4);
    let s = planet('moon', 540, 800, 60, 1, t) + woman(gx, GY, SC, { la: lerp(8, 50, q), ra: 8, look: 8 }, t) + man(mx, GY, SC, { la: 6, ra: lerp(6, 50, q), look: 8 }, t, { flip: 1 });
    const hq = eo((u - .9) / 1);
    s += dGlow(540, hy, 200 * hq, PAL.rose, .55) + heart(540, hy - 40, 2.6 * hq, PAL.rose, hq);
    for (let i = 0; i < 8; i++) { const an = i / 8 * Math.PI * 2 + t * .8; s += star(540 + Math.cos(an) * 150 * hq, hy - 10 + Math.sin(an) * 90 * hq, 7, PAL.gold2, hq * (.5 + .5 * Math.sin(t * 3 + i))); }
    return s;
  },
};
