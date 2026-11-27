// Scenes for "Your zodiac crystal and what it means" — original framing; every sign's stone grows beside her,
// drawn in its real colour/texture, with a small scene showing its traditional meaning.
var EL = { fire: ["#ffd2a8", "#ff8f6a", "#c4462e"], earth: ["#fff0cc", "#e7c98e", "#9c7a44"], air: ["#f2f4ff", "#c4ccf4", "#7a84c4"], water: ["#e8fbff", "#9fd6e8", "#4f8fb0"] };
var SIGNS = ["aries","taurus","gemini","cancer","leo","virgo","libra","scorpio","sagittarius","capricorn","aquarius","pisces"];
var SG = {aries:"♈",taurus:"♉",gemini:"♊",cancer:"♋",leo:"♌",virgo:"♍",libra:"♎",scorpio:"♏",sagittarius:"♐",capricorn:"♑",aquarius:"♒",pisces:"♓"};
var ELOF = {aries:"fire",leo:"fire",sagittarius:"fire",taurus:"earth",virgo:"earth",capricorn:"earth",gemini:"air",libra:"air",aquarius:"air",cancer:"water",scorpio:"water",pisces:"water"};
var EY = 610, GEM_X = GX + 160, GEM_Y = GY + 405, GIRL_X = GX - 190;
// [main, light facet, dark facet, glow]
var STONE = { aries: ["#d9603e", "#ff9a6a", "#9a3220", "#ff8f6a"], taurus: ["#f5b8c4", "#ffe0e6", "#d98a9c", "#ffc2cf"], gemini: ["#f2c14e", "#ffe7a0", "#c8902a", "#ffe08a"],
  cancer: ["#e6ecf6", "#ffffff", "#b8c4dc", "#cfe0ff"], leo: ["#b8782e", "#f2c26e", "#6e4218", "#f6d49a"], virgo: ["#cfe3d0", "#f2fbf2", "#7fa07c", "#b5e0b0"],
  libra: ["#2c4a9a", "#5a78c8", "#1a2c66", "#6d8ce0"], scorpio: ["#1c1420", "#4a3c52", "#08050a", "#8a7aa0"], sagittarius: ["#46c0b8", "#9ae8e0", "#2a8a84", "#7ad8d0"],
  capricorn: ["#8e1c2c", "#d0485a", "#5a0c18", "#e05a6a"], aquarius: ["#8a5ac8", "#c9a6f0", "#5a3490", "#b48ae8"], pisces: ["#9fd8e8", "#e2f7fc", "#5fa8c4", "#b6ecf8"] };
var handR = (x, y, a, sc = SC) => [x + (-13 + 53 * Math.sin(a * Math.PI / 180)) * sc, y + (62 + 53 * Math.cos(a * Math.PI / 180)) * sc];
function emblem(sign, x, y, r, op = 1, pop = POP) {
  y -= LIFT; const [a, b] = EL[ELOF[sign]];
  return `<g opacity="${op}" transform="translate(${x} ${y}) scale(${pop})"><circle r="${r * 2}" fill="${b}" opacity=".2" filter="url(#blur20)"/>
    <circle r="${r}" fill="${C.sky1}" stroke="${C.gold}" stroke-width="${r * .06}" filter="url(#ppr)"/><circle r="${r * .84}" fill="none" stroke="${b}" stroke-width="2" opacity=".6"/>
    <text y="${r * .06}" text-anchor="middle" dominant-baseline="central" font-family="DejaVu Sans" font-size="${r * 1.05}" fill="${a}" filter="url(#glow)">${SG[sign]}</text></g>`;
}
var glowDot = (x, y, r, col, op = 1) => `<circle cx="${x}" cy="${y}" r="${r * 3}" fill="${col}" opacity="${.18 * op}" filter="url(#blur8)"/><circle cx="${x}" cy="${y}" r="${r}" fill="${col}" opacity="${op}"/>`;
var aura = (x, y, r, col, op) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${col}" opacity="${op}" filter="url(#blur20)"/>`;
var nightTint = op => `<rect x="-200" y="0" width="1500" height="2600" fill="#1a0d22" opacity="${op}"/>`;
// a faceted crystal cluster that grows out of the ground (g 0..1)
function cluster(sign, x, y, s, g, t) {
  const [m, l, d, gl] = STONE[sign]; let out = aura(x, y - 120 * s, 190 * s * g, gl, .35 * g);
  [[-62, 150, -14], [56, 130, 16], [-20, 240, -4], [26, 200, 8], [-90, 90, -26]].forEach(([dx, h, rot], i) => {
    const q = eb((g - i * .08) / .5); if (q <= 0) return; const H = h * q * s, W = 34 * s;
    out += `<g transform="translate(${x + dx * s},${y}) rotate(${rot})" filter="url(#ppr)"><path d="M${-W},0 L${-W},${-H * .78} L0,${-H} L${W},${-H * .78} L${W},0Z" fill="${m}"/><path d="M${-W},0 L${-W},${-H * .78} L0,${-H} L0,0Z" fill="${l}" opacity=".55"/><path d="M${W * .35},0 L${W * .35},${-H * .86} L${W},${-H * .78} L${W},0Z" fill="${d}" opacity=".5"/></g>`;
  });
  for (let k = 0; k < 4; k++) { const ph = (t * .7 + k / 4) % 1; out += star(x + (rnd(k + 3) - .5) * 140 * s, y - (60 + rnd(k) * 170) * s, 9 * Math.sin(ph * Math.PI) * g, '#fff', .9); }
  return out;
}
var heroGirl = (t, o = {}) => woman(GIRL_X, GY, SC, { la: o.la ?? 14, ra: o.ra ?? 40, look: o.look ?? 6, lean: o.lean ?? 0 }, t);

var SCENES = {
  hook(u, D, t) { // twelve small crystals rise in an arc around her
    let s = '';
    SIGNS.forEach((k, i) => { const a = Math.PI + (i + .5) / 12 * Math.PI, x = GX + Math.cos(a) * 400, y = GY + 420 + Math.sin(a) * 90; s += cluster(k, x, y, .32, eio((u - .2 - i * .08) / .7), t + i); });
    return s + woman(GX, GY, SC, { la: 30, ra: 30, look: 10 }, t);
  },
  aries(u, D, t) { // carnelian: a ring of flame rises around her; she stands tall
    const g = eio((u - .1) / .9), brave = eo((u - 1.4) / .6);
    let s = emblem('aries', 540, EY, 92) + cluster('aries', GEM_X, GEM_Y, 1, g, t);
    for (let k = 0; k < 9; k++) { const a = k / 9 * Math.PI * 2 + u, r = 140, f = 1 + .2 * Math.sin(u * 10 + k), fx = GIRL_X + Math.cos(a) * r, fy = GY + 405 + Math.sin(a) * 26;
      s += `<path transform="translate(${fx},${fy}) scale(${brave * f})" d="M0,0 C-14,-20 -6,-44 0,-64 C6,-44 14,-20 0,0Z" fill="${k % 2 ? '#ff8f6a' : '#ffc07a'}" opacity=".9"/>`; }
    return s + aura(GIRL_X, GY + 200, 220 * brave, '#ff8f6a', .25 * brave) + heroGirl(t, { la: lerp(14, 150, brave), ra: 40, look: 6 + 10 * brave, lean: -3 * brave });
  },
  taurus(u, D, t) { // rose quartz: soft pink light and hearts drifting up; she holds her own heart
    const g = eio((u - .1) / .9), soft = eo((u - 1.2) / .7);
    let s = emblem('taurus', 540, EY, 92) + cluster('taurus', GEM_X, GEM_Y, 1, g, t) + aura(540, GY + 200, 420 * soft, '#ffc2cf', .22 * soft);
    for (let k = 0; k < 7; k++) { const ph = (u * .4 + k / 7) % 1; s += heart(GEM_X - 60 + rnd(k) * 120 + Math.sin(ph * 6 + k) * 20, GY + 260 - ph * 360, .7 + rnd(k + 2) * .6, '#ffb3c6', Math.sin(ph * Math.PI) * soft); }
    return s + heroGirl(t, { la: lerp(14, 105, soft), ra: lerp(40, 105, soft), look: 2 });
  },
  gemini(u, D, t) { // citrine: a clear morning — rays fan out, the clouds slide away
    const g = eio((u - .1) / .9), m = eo((u - .9) / 1.0);
    let s = `<rect x="-200" y="0" width="1500" height="2600" fill="#ffe2a8" opacity="${.12 * m}"/>`;
    for (let k = 0; k < 9; k++) { const a = -Math.PI / 2 + (k - 4) * .22; s += `<path d="M${GEM_X},${GEM_Y - 200} L${GEM_X + Math.cos(a - .05) * 900 * m},${GEM_Y - 200 + Math.sin(a - .05) * 900 * m} L${GEM_X + Math.cos(a + .05) * 900 * m},${GEM_Y - 200 + Math.sin(a + .05) * 900 * m}Z" fill="#ffe7a0" opacity=".16"/>`; }
    [[300, 860], [760, 900]].forEach(([cx, cy], k) => s += `<g transform="translate(${(k ? 1 : -1) * 420 * m},0)" opacity="${1 - m * .8}"><ellipse cx="${cx}" cy="${cy}" rx="150" ry="44" fill="#c9b6c8"/><ellipse cx="${cx + 60}" cy="${cy - 26}" rx="80" ry="40" fill="#c9b6c8"/></g>`);
    return s + emblem('gemini', 540, EY, 92) + cluster('gemini', GEM_X, GEM_Y, 1, g, t) + heroGirl(t, { la: 14, ra: lerp(40, 120, m), look: 4 + 12 * m });
  },
  cancer(u, D, t) { // moonstone: a pearly orb with moving sheen; water ripples spread calm under her feet
    const g = eb((u - .2) / .7), sh = Math.sin(u * 2) * 30;
    let s = emblem('cancer', 540, EY, 92);
    for (let k = 0; k < 4; k++) { const r = ((u * 120 + k * 110) % 440); s += `<ellipse cx="${GX}" cy="${GY + 410}" rx="${r}" ry="${r * .16}" fill="none" stroke="#cfe0ff" stroke-width="3" opacity="${(1 - r / 440) * .7}"/>`; }
    s += `<defs><radialGradient id="mst" cx=".4" cy=".35"><stop offset="0" stop-color="#ffffff"/><stop offset=".6" stop-color="#e6ecf6"/><stop offset="1" stop-color="#b8c4dc"/></radialGradient><linearGradient id="mss" x1="0" x2="1"><stop offset="0" stop-color="#9fd6ff" stop-opacity="0"/><stop offset=".5" stop-color="#9fd6ff" stop-opacity=".75"/><stop offset="1" stop-color="#9fd6ff" stop-opacity="0"/></linearGradient><clipPath id="msc"><ellipse cx="${GEM_X}" cy="${GY + 230}" rx="${90 * g}" ry="${110 * g}"/></clipPath></defs>`;
    s += aura(GEM_X, GY + 230, 200 * g, '#cfe0ff', .35) + `<ellipse cx="${GEM_X}" cy="${GY + 230}" rx="${90 * g}" ry="${110 * g}" fill="url(#mst)" filter="url(#ppr)"/><g clip-path="url(#msc)"><rect x="${GEM_X - 90 + sh}" y="${GY + 100}" width="80" height="260" fill="url(#mss)" transform="rotate(-20 ${GEM_X} ${GY + 230})"/></g>`;
    return s + heroGirl(t, { la: 14, ra: 30, look: 4 });
  },
  leo(u, D, t) { // tiger's eye: a polished oval with a golden band that glides across; a sun-crown of rays on her
    const g = eb((u - .2) / .6), band = Math.sin(u * 2.4) * 50, crown = eo((u - 1.2) / .6);
    let s = emblem('leo', 540, EY, 92) + aura(GEM_X, GY + 240, 220 * g, '#f6d49a', .35);
    s += `<defs><linearGradient id="tge" x1="0" x2="0" y1="0" y2="1">${[0, .2, .4, .6, .8, 1].map((o, i) => `<stop offset="${o}" stop-color="${i % 2 ? '#6e4218' : '#b8782e'}"/>`).join('')}</linearGradient><clipPath id="tgc"><ellipse cx="${GEM_X}" cy="${GY + 240}" rx="${100 * g}" ry="${130 * g}"/></clipPath></defs>`;
    s += `<ellipse cx="${GEM_X}" cy="${GY + 240}" rx="${100 * g}" ry="${130 * g}" fill="url(#tge)" filter="url(#ppr)"/><g clip-path="url(#tgc)"><rect x="${GEM_X - 120}" y="${GY + 225 + band}" width="240" height="30" fill="#ffe2a0" opacity=".75" filter="url(#blur8)"/></g>`;
    const hx = GIRL_X, hy = GY + 46;
    for (let k = 0; k < 9; k++) { const a = -Math.PI + k / 8 * Math.PI; s += `<line x1="${hx + Math.cos(a) * 46}" y1="${hy + Math.sin(a) * 46}" x2="${hx + Math.cos(a) * (46 + 50 * crown)}" y2="${hy + Math.sin(a) * (46 + 50 * crown)}" stroke="#f6d49a" stroke-width="5" stroke-linecap="round" opacity="${crown}"/>`; }
    return heroGirl(t, { la: 14, ra: 20, look: 10 * crown, lean: -2 * crown }) + s;
  },
  virgo(u, D, t) { // moss agate: a translucent stone with green moss inside; little plants sprout all around
    const g = eio((u - .1) / .9), grow = eio((u - 1.0) / 1.2);
    let s = emblem('virgo', 540, EY, 92) + cluster('virgo', GEM_X, GEM_Y, 1, g, t);
    for (let k = 0; k < 5; k++) s += `<path d="M${GEM_X - 40 + k * 20},${GY + 330 - k * 12} q${8 - k * 4},-20 ${-4 + k * 3},-${36 * g}" stroke="#6e9a62" stroke-width="5" fill="none" opacity="${.8 * g}"/>`;
    for (let k = 0; k < 10; k++) { const px = 120 + k * 90 + (k > 4 ? 120 : 0), h = 50 * eb((grow - k * .05) / .4); if (h <= 0) continue;
      s += `<path d="M${px},${GY + 410} q6,${-h / 2} 0,${-h}" stroke="#7fa07c" stroke-width="4" fill="none"/><ellipse cx="${px - 8}" cy="${GY + 410 - h * .7}" rx="10" ry="5" transform="rotate(-30 ${px - 8} ${GY + 410 - h * .7})" fill="#9cc490"/><ellipse cx="${px + 8}" cy="${GY + 410 - h * .9}" rx="10" ry="5" transform="rotate(30 ${px + 8} ${GY + 410 - h * .9})" fill="#b5e0b0"/>`; }
    return s + heroGirl(t, { la: 14, ra: lerp(40, 70, grow), look: -6 });
  },
  libra(u, D, t) { // lapis: deep blue with gold flecks — the flecks float up and become a sky full of stars
    const g = eio((u - .1) / .8), up = eio((u - .9) / 1.4);
    let s = nightTint(.25 * up) + emblem('libra', 540, EY, 92) + cluster('libra', GEM_X, GEM_Y, 1, g, t);
    for (let k = 0; k < 18; k++) { const sx = GEM_X + (rnd(k) - .5) * 120, sy = GY + 260 + rnd(k + 4) * 120, tx = 120 + rnd(k + 9) * 840, ty = 760 + rnd(k + 13) * 380;
      s += star(lerp(sx, tx, up), lerp(sy, ty, up), 4 + 6 * up, '#f2d07a', g); }
    return s + heroGirl(t, { la: 14, ra: 30, look: 6 + 12 * up });
  },
  scorpio(u, D, t) { // obsidian: a black mirror; a protective shimmer-dome closes around her, her reflection glows in the stone
    const g = eb((u - .2) / .6), dome = eio((u - 1.0) / .9);
    let s = emblem('scorpio', 540, EY, 92) + aura(GEM_X, GY + 230, 180 * g, '#8a7aa0', .3);
    s += `<g transform="translate(${GEM_X},${GY + 230}) scale(${g})" filter="url(#ppr)"><path d="M0,-150 L90,-40 L60,110 L-60,110 L-90,-40Z" fill="#1c1420"/><path d="M0,-150 L90,-40 L20,-20Z" fill="#4a3c52"/><path d="M-90,-40 L-60,110 L-20,-10Z" fill="#08050a"/>
      <ellipse cx="0" cy="10" rx="34" ry="60" fill="#c9b6e8" opacity="${.35 * dome}" filter="url(#blur8)"/><path d="M-50,-100 L-20,-130" stroke="#fff" stroke-width="4" opacity=".5"/></g>`;
    s += `<path d="M${GIRL_X - 240},${GY + 412} A240,${300 * dome} 0 0 1 ${GIRL_X + 240},${GY + 412}" fill="#c9b6e8" opacity="${.12 * dome}" stroke="#c9b6e8" stroke-width="3" stroke-opacity="${.6 * dome}" filter="url(#glow)"/>`;
    return heroGirl(t, { la: 14, ra: 20, look: 2 }) + s;
  },
  sagittarius(u, D, t) { // turquoise: a dotted road unrolls to the horizon, a little compass needle settles
    const g = eio((u - .1) / .8), road = eio((u - .7) / 1.2);
    let s = emblem('sagittarius', 540, EY, 92) + cluster('sagittarius', GEM_X, GEM_Y, 1, g, t);
    s += `<path d="M${GIRL_X},${GY + 420} Q${540},${GY + 300} ${960},${GY + 80}" stroke="#7ad8d0" stroke-width="6" fill="none" stroke-dasharray="14 14" stroke-dashoffset="${-u * 40}" opacity="${road}" pathLength="1000" style="stroke-dasharray:${1000 * road} 1000"/>`;
    const nd = Math.sin(u * 7) * 40 * (1 - road) - 30;
    s += `<g transform="translate(${GIRL_X + 120},${GY + 150})" opacity="${road}" filter="url(#ppr)"><circle r="48" fill="#fff6ea"/><circle r="40" fill="none" stroke="${C.gold}" stroke-width="4"/><g transform="rotate(${nd})"><path d="M0,-34 L8,0 L-8,0Z" fill="#c4462e"/><path d="M0,34 L8,0 L-8,0Z" fill="${C.sky2}"/></g></g>`;
    return heroGirl(t, { la: 14, ra: 70, look: 8 }) + s;
  },
  capricorn(u, D, t) { // garnet: a cut gem lands with a heavy, sure glow; stone steps build under her, she stands firm
    const g = eb((u - .2) / .5), steps = eio((u - .8) / 1.0);
    let s = emblem('capricorn', 540, EY, 92) + aura(GEM_X, GY + 260, 200 * g, '#e05a6a', .35);
    s += `<g transform="translate(${GEM_X},${GY + 250}) scale(${g})" filter="url(#ppr)"><path d="M-80,-30 L-40,-80 L40,-80 L80,-30 L0,80Z" fill="#8e1c2c"/><path d="M-80,-30 L-40,-80 L-10,-30Z" fill="#d0485a"/><path d="M-10,-30 L40,-80 L80,-30Z" fill="#b02a3c"/><path d="M-80,-30 L80,-30 L0,80Z" fill="#5a0c18" opacity=".5"/><path d="M-30,-70 L-10,-74" stroke="#fff" stroke-width="4" opacity=".7"/></g>`;
    for (let k = 0; k < 3; k++) { const q = cl(steps * 3 - k); s += `<rect x="${GIRL_X - 110 + k * 16}" y="${GY + 412 - (k + 1) * 26 * q}" width="${220 - k * 32}" height="${26 * q}" rx="4" fill="${[C.m1, C.m2, '#8e6a7e'][k]}" filter="url(#ppr)"/>`; }
    return s + woman(GIRL_X, GY - 78 * steps, SC, { la: 14, ra: 14, look: 6 }, t);
  },
  aquarius(u, D, t) { // amethyst: a purple geode opens; busy scribbles above her head untangle into calm stars
    const g = eio((u - .1) / .8), calm = eio((u - .8) / 1.1);
    let s = nightTint(.2 * calm) + emblem('aquarius', 540, EY, 92) + cluster('aquarius', GEM_X, GEM_Y, 1, g, t);
    for (let k = 0; k < 5; k++) { const cx = GIRL_X - 80 + k * 40, cy = GY - 40 - (k % 2) * 30;
      s += `<path d="M${cx},${cy} q10,-20 20,0 t20,0 t20,0" stroke="#c9a6f0" stroke-width="3" fill="none" opacity="${1 - calm}" transform="rotate(${Math.sin(u * 9 + k) * 20 * (1 - calm)} ${cx} ${cy})"/>` + star(cx + 20, cy - 60 * calm, 8 * calm, '#e9e2f2', calm); }
    return s + heroGirl(t, { la: lerp(140, 14, calm), ra: lerp(140, 30, calm), look: 4 + 10 * calm });
  },
  pisces(u, D, t) { // aquamarine: soft waves rise around her feet; light-fish circle the stone
    const g = eio((u - .1) / .8), sea = eio((u - .6) / 1.0);
    let s = emblem('pisces', 540, EY, 92);
    for (let k = 0; k < 3; k++) s += `<path d="M-20,${GY + 420 - k * 26 * sea} ${[...Array(12)].map((_, i) => `Q${i * 95 + 30},${GY + 405 - k * 26 * sea + Math.sin(u * 3 + i + k) * 10} ${i * 95 + 75},${GY + 420 - k * 26 * sea}`).join(' ')} L1100,${GY + 600} L-20,${GY + 600}Z" fill="#9fd8e8" opacity="${.18 * sea}"/>`;
    s += cluster('pisces', GEM_X, GEM_Y, 1, g, t);
    for (let k = 0; k < 3; k++) { const a = u * 1.5 + k / 3 * Math.PI * 2, fx = GEM_X + Math.cos(a) * 150, fy = GY + 230 + Math.sin(a) * 60;
      s += `<g transform="translate(${fx},${fy}) rotate(${a * 57.3 + 90})" opacity="${sea}"><ellipse rx="20" ry="9" fill="#e2f7fc" filter="url(#glow)"/><path d="M-18,0 L-30,-9 L-30,9Z" fill="#e2f7fc"/></g>`; }
    return s + heroGirl(t, { la: 30, ra: 40, look: 2 });
  },
  cta(u, D, t) { // all twelve stones in an arc; she holds a small glowing one
    let s = '';
    SIGNS.forEach((k, i) => { const a = Math.PI + (i + .5) / 12 * Math.PI, x = 540 + Math.cos(a) * 420, y = 1100 + Math.sin(a) * 220; s += cluster(k, x, y, .28, eio((u - i * .05) / .5), t + i); });
    const [hx, hy] = handR(GX, GY, 80);
    return s + woman(GX, GY, SC, { la: 14, ra: 80, look: 4 }, t) + aura(hx + 10, hy - 30, 60, '#c9a6f0', .5) + `<g transform="translate(${hx + 10},${hy - 10}) scale(.5)">${cluster('aquarius', 0, 0, 1, 1, t).replace(/<circle[^>]*blur20[^>]*\/>/, '')}</g>`;
  },
};
