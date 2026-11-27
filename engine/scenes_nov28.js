// Scenes for "November 28: the sky is on your side" — one gentle story (Venus–Jupiter day) in the original framing:
// rising palette, mountains, the girl + Mira, word-pop captions, classic transitions. No counter, no medallion.
var handR = (x, y, a, sc = SC) => [x + (-13 + 53 * Math.sin(a * Math.PI / 180)) * sc, y + (62 + 53 * Math.cos(a * Math.PI / 180)) * sc];
var handL = (x, y, a, sc = SC) => [x + (13 - 53 * Math.sin(a * Math.PI / 180)) * sc, y + (62 + 53 * Math.cos(a * Math.PI / 180)) * sc];
var glowDot = (x, y, r, col, op = 1) => `<circle cx="${x}" cy="${y}" r="${r * 3}" fill="${col}" opacity="${.18 * op}" filter="url(#blur8)"/><circle cx="${x}" cy="${y}" r="${r}" fill="${col}" opacity="${op}"/>`;
var AUID = 0;   // soft light = true radial gradient (fades to nothing), not a blurred disc
var aura = (x, y, r, col, op) => { if (r <= 0 || op <= 0) return ''; const id = 'au' + (AUID++); return `<defs><radialGradient id="${id}"><stop offset="0" stop-color="${col}" stop-opacity="${Math.min(1, op * 1.6)}"/><stop offset=".45" stop-color="${col}" stop-opacity="${op * .6}"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></radialGradient></defs><circle cx="${x}" cy="${y}" r="${r}" fill="url(#${id})"/>`; };
var horizonGlow = (col, op) => aura(540, 1420, 900, col, op);
var tint = (col, op) => `<rect x="-200" y="0" width="1500" height="2600" fill="${col}" opacity="${op}"/>`;
var heartGlow = (x, y, s, op = 1) => aura(x, y, 40 * s, C.rose, .35 * op) + heart(x, y - 14 * s, s, C.rose, op);
var chestLight = (x, y, g) => aura(x, y + 120, 70 * g, '#fff6ea', .45 * g) + glowDot(x, y + 120, 7 * g, '#fffaf0', g);
var GIRL = GX - 150, MIRA = GX + 190;

var SCENES = {
  hook(u, D, t) { // night: two soft lights appear (Venus rose-white, Jupiter gold); she looks up
    const a = eo((u - .2) / 1.0), b = eo((u - .7) / 1.0);
    return planet('venus', 380, 840, 46, a, t) + planet('jupiter', 720, 800, 58, b, t) + woman(GX, GY, SC, { la: 14, ra: 14, look: 14 }, t);
  },
  meet(u, D, t) { // the two lights drift together and shine as one; a small light wakes in her chest
    const m = eio((u - .3) / 2.4), vx = lerp(320, 470, m), jx = lerp(780, 620, m), glow = eo((u - 5.0) / .8);
    let s = aura(545, 770 - LIFT, 230 * m, '#ffe7c4', .3 * m) + planet('venus', vx, 780, 46, 1, t) + planet('jupiter', jx, 760, 58, 1, t);
    s += `<line x1="${vx}" y1="${780 - LIFT}" x2="${jx}" y2="${760 - LIFT}" stroke="${C.gold}" stroke-width="3" opacity="${.6 * m}" filter="url(#glow)"/>`;
    return s + woman(GX, GY, SC, { la: 14, ra: lerp(14, 60, glow), look: 14 - 8 * glow }, t) + chestLight(GX, GY, glow);
  },
  lighter(u, D, t) { // morning: a grey stone on her shoulder shrinks away; she stretches into the light
    const morning = eo(u / .8), gone = eio((u - 3.5) / 1.4), st = eo((u - 4.7) / .7), [hx, hy] = handR(GIRL + 60, GY, 20);
    let s = horizonGlow('#ffd9a8', .28 * morning);
    s += woman(GIRL + 60, GY, SC, { la: lerp(14, 160, st), ra: lerp(20, 160, st), look: lerp(-8, 12, st), lean: 4 * (1 - gone) }, t);
    const sz = 1 - gone; if (sz > .02) s += `<g transform="translate(${GIRL + 60 - 26},${GY + 70 - 30 * sz}) scale(${sz})" filter="url(#ppr)"><ellipse rx="34" ry="26" fill="#8a7a8e"/><path d="M-16,-8 q14,-10 26,2" stroke="#6a5a6e" stroke-width="4" fill="none"/></g>`;
    for (let k = 0; k < 6; k++) { const q = cl((gone - .4 - k * .08) / .5); if (q > 0 && q < 1) s += glowDot(GIRL + 34 + (rnd(k) - .5) * 60, GY + 70 - q * 220, 3, '#fff6ea', 1 - q); }
    return s;
  },
  kind(u, D, t) { // she turns to Mira and says the kind thing; a heart of light floats between them
    const turn = eo((u - .2) / .5), f = eio((u - 1.6) / 1.4);
    let s = woman(GIRL, GY, SC, { la: 14, ra: lerp(14, 60, turn), look: 4 }, t) + person(MIRA, GY, SC, { la: 14, ra: 14, look: lerp(0, 10, f) }, t, { who: 'mira', flip: true });
    if (f > 0) s += heartGlow(lerp(GIRL + 70, MIRA - 50, f), GY + 40 - Math.sin(f * Math.PI) * 110, 1.4 + .4 * Math.sin(u * 6));
    if (f >= .98) s += aura(MIRA, GY + 160, 150, C.rose, .25);
    return s;
  },
  send(u, D, t) { // she taps send — the message becomes a light that flies off; then Mira offers a coffee, she nods yes
    const [hx, hy] = handR(GIRL, GY, 80), tap = eb((u - .5) / .3), fly = eio((u - .8) / 1.0), offer = eio((u - 1.5) / .6), yes = Math.sin(cl((u - 2.0) / .6) * Math.PI * 2) * 6;
    let s = person(MIRA, GY, SC, { la: 14, ra: lerp(14, 80, offer), look: 4 }, t, { who: 'mira', flip: true }) + woman(GIRL, GY, SC, { la: 14, ra: 80, look: -6 * (1 - offer) + yes }, t);
    s += `<g transform="translate(${hx + 20},${hy - 40}) scale(.55)" filter="url(#ppr)"><rect x="-70" y="-125" width="140" height="250" rx="22" fill="#2f1d36"/><rect x="-60" y="-110" width="120" height="220" rx="12" fill="${C.cream}"/>
      <rect x="-50" y="${20 - 60 * cl(fly * 2)}" width="100" height="40" rx="14" fill="${C.hz2}" opacity="${1 - fly}"/><circle cx="34" cy="80" r="${16 + 6 * tap}" fill="${C.rose}"/><path d="M28,80 l12,-6 l-4,12Z" fill="#fff"/></g>`;
    if (fly > 0 && fly < 1) s += heartGlow(lerp(hx + 20, 980, fly), lerp(hy - 60, 760, fly), .9, 1 - fly * .3);
    const [mx, my] = handR(MIRA, GY, lerp(14, 80, offer), SC); const cx = MIRA - (mx - MIRA);
    if (offer > 0) s += `<g transform="translate(${cx},${my - 10}) scale(${offer})" filter="url(#ppr)"><path d="M-20,-30 L20,-30 L16,26 L-16,26Z" fill="#fff6ea"/><rect x="-23" y="-38" width="46" height="10" rx="4" fill="${C.rose}"/>${[0, 1].map(k => `<path d="M${-6 + k * 12},${-44 - ((u * 30 + k * 10) % 20)} q-5,-8 0,-16" stroke="#fff6ea" stroke-width="3" fill="none" opacity=".6"/>`).join('')}</g>`;
    return s;
  },
  help(u, D, t) { // a heavy box; Mira takes the other end; they walk off together, laughing
    const take = eo((u - .6) / .5), walk = eio((u - 1.4) / 2.0), dx = walk * 220, bob = Math.abs(Math.sin(u * 8)) * 5 * walk;
    const gx = GIRL + dx - 20, mx = lerp(MIRA + 60, GIRL + 210, take) + dx;
    let s = woman(gx, GY - bob, SC, { la: 70, ra: 70, look: 4, lean: 6 * (1 - take) }, t) + person(mx, GY - bob, SC, { la: lerp(14, 70, take), ra: lerp(14, 70, take), look: 4 }, t, { who: 'mira', flip: true });
    const bx = (gx + Math.min(mx, gx + 230)) / 2 + 10, by = GY + 150 - 20 * take - bob;
    s += `<g filter="url(#ppr)"><rect x="${bx - 70}" y="${by - 50}" width="140" height="100" rx="8" fill="#c98a5a"/><rect x="${bx - 70}" y="${by - 50}" width="140" height="18" rx="6" fill="#a87048"/><rect x="${bx - 10}" y="${by - 50}" width="20" height="100" fill="#e7c98e"/></g>`;
    for (let k = 0; k < 4; k++) { const q = cl((u - 2.2 - k * .3) / .9); if (q > 0 && q < 1) s += `<text x="${bx - 60 + k * 40}" y="${by - 90 - q * 120}" font-family="Cormorant" font-style="italic" font-size="${36 + k * 4}" fill="${C.gold2}" opacity="${1 - q}">ha</text>`; }
    return s;
  },
  seen(u, D, t) { // sunset: a golden ring of light opens around her and she lifts her head
    const ring = eio((u - .8) / 1.6), lift = eo((u - 3.2) / .8);
    let s = horizonGlow('#ffb37a', .5);
    s += `<ellipse cx="${GX}" cy="${GY + 410}" rx="${60 + 200 * ring}" ry="${14 + 40 * ring}" fill="none" stroke="${C.gold}" stroke-width="5" opacity="${ring}" filter="url(#glow)"/>`;
    for (let k = 0; k < 14; k++) { const a = k / 14 * Math.PI * 2 + u * .5; s += glowDot(GX + Math.cos(a) * (60 + 200 * ring), GY + 410 + Math.sin(a) * (14 + 40 * ring) - 120 * ring * (k % 2), 3, C.gold2, ring); }
    return s + aura(GX, GY + 160, 220 * lift, '#ffe2a8', .3 * lift) + woman(GX, GY, SC, { la: lerp(14, 40, lift), ra: lerp(14, 40, lift), look: lerp(-12, 14, lift) }, t);
  },
  door(u, D, t) { // a door stands ajar in the open air, warm light spilling out; small lights drift to her
    const open = eio((u - 1.7) / 1.5), dx = GX + 120, dy = GY + 30;
    let s = `<path d="M${dx + 180},${dy} L${dx + 180 + 300 * open},${dy - 80 * open} L${dx + 180 + 300 * open},${dy + 470} L${dx + 180},${dy + 380}Z" fill="#fff1d2" opacity="${.25 * open}"/>`;
    s += `<path d="M${dx},${dy + 380} L${dx - 240 * open},${dy + 460} L${dx + 180 + 120 * open},${dy + 460} L${dx + 180},${dy + 380}Z" fill="#fff1d2" opacity="${.2 * open}"/>`;
    s += `<g filter="url(#ppr)"><rect x="${dx - 12}" y="${dy - 12}" width="204" height="394" rx="8" fill="${C.m2}"/><rect x="${dx}" y="${dy}" width="180" height="370" fill="#fff1d2" opacity="${.3 + .6 * open}"/></g>`;
    s += `<g transform="translate(${dx},${dy}) scale(${1 - .75 * open},1)" filter="url(#ppr)"><rect width="180" height="370" fill="${C.sky2}"/><rect x="20" y="22" width="140" height="140" rx="6" fill="none" stroke="${C.gold}" stroke-width="3"/><rect x="20" y="190" width="140" height="150" rx="6" fill="none" stroke="${C.gold}" stroke-width="3"/><circle cx="160" cy="190" r="8" fill="${C.gold}"/></g>`;
    for (let k = 0; k < 9; k++) { const ph = cl((u - 2.2 - k * .15) / 1.4); if (ph > 0 && ph < 1) s += glowDot(lerp(dx + 90, GIRL + 10, ph), lerp(dy + 150 + (rnd(k) - .5) * 160, GY + 140, ph) - Math.sin(ph * Math.PI) * 80, 5, k % 2 ? C.gold2 : '#fff6ea', Math.sin(ph * Math.PI)); }
    return s + woman(GIRL - 40, GY, SC, { la: 14, ra: lerp(14, 70, open), look: 6 }, t);
  },
  cta(u, D, t) { // Venus and Jupiter side by side above; she and Mira look up together
    return aura(545, 770 - LIFT, 220, '#ffe7c4', .28) + planet('venus', 470, 780, 46, 1, t) + planet('jupiter', 620, 760, 58, 1, t) +
      woman(GX - 120, GY, SC, { la: 14, ra: 30, look: 14 }, t) + person(GX + 120, GY, SC, { la: 30, ra: 14, look: 14 }, t, { who: 'mira', flip: true });
  },
};
