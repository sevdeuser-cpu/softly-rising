// Scenes for "The biggest full moon of 2026" — Cold Moon in Cancer, Dec 24 2026 (closest full moon of the year).
// Each element gets its own acted mini-scene of what this full moon "closes".
var EL = { fire: ["#ffd2a8", "#ff8f6a", "#c4462e"], earth: ["#fff0cc", "#e7c98e", "#9c7a44"],
           air: ["#f2f4ff", "#c4ccf4", "#7a84c4"], water: ["#e8fbff", "#9fd6e8", "#4f8fb0"] };
var MEY = 610;   // medallion height on screen

// woman's hand positions (scene coords) for arm angles — matches woman() in scene_vector.html
var handR = (x, y, a, sc = SC) => [x + (-13 + 53 * Math.sin(a * Math.PI / 180)) * sc, y + (62 + 53 * Math.cos(a * Math.PI / 180)) * sc];
var handL = (x, y, a, sc = SC) => [x + (13 - 53 * Math.sin(a * Math.PI / 180)) * sc, y + (62 + 53 * Math.cos(a * Math.PI / 180)) * sc];

// alchemical element medallion (screen coords, pops in like the planets)
function medal(el, x, y, r, op = 1) {
  y -= LIFT; const [a, b] = EL[el], s = r * .5, up = el === 'fire' || el === 'air';
  const tri = up ? `M0,${-s} L${s * .9},${s * .6} L${-s * .9},${s * .6}Z` : `M0,${s} L${s * .9},${-s * .6} L${-s * .9},${-s * .6}Z`;
  const bar = (el === 'air' || el === 'earth') ? `<line x1="${-s * .85}" y1="${up ? s * .05 : -s * .05}" x2="${s * .85}" y2="${up ? s * .05 : -s * .05}"/>` : '';
  return `<g opacity="${op}" transform="translate(${x} ${y}) scale(${POP})">
    <circle r="${r * 2}" fill="${b}" opacity=".2" filter="url(#blur20)"/>
    <circle r="${r}" fill="${C.sky1}" stroke="${C.gold}" stroke-width="${r * .06}" filter="url(#ppr)"/>
    <circle r="${r * .84}" fill="none" stroke="${b}" stroke-width="2" opacity=".6"/>
    <g fill="none" stroke="${a}" stroke-width="${r * .075}" stroke-linejoin="round" stroke-linecap="round" filter="url(#glow)"><path d="${tri}"/>${bar}</g></g>`;
}

// the big cold full moon (scene coords)
function fullMoon(x, y, r, op = 1, glow = 1) {
  const id = 'fm' + Math.round(r);
  return `<g opacity="${op}"><defs><radialGradient id="${id}" cx=".4" cy=".36" r=".78"><stop offset="0" stop-color="#fffdf6"/><stop offset=".6" stop-color="#eeeaf4"/><stop offset="1" stop-color="#bdb8d4"/></radialGradient></defs>
    <circle cx="${x}" cy="${y}" r="${r * 2.6}" fill="#f3e9ff" opacity="${.10 * glow}" filter="url(#blur20)"/>
    <circle cx="${x}" cy="${y}" r="${r * 1.55}" fill="#fff6f0" opacity="${.22 * glow}" filter="url(#blur20)"/>
    <circle cx="${x}" cy="${y}" r="${r}" fill="url(#${id})" filter="url(#ppr)"/>
    <ellipse cx="${x - r * .28}" cy="${y - r * .22}" rx="${r * .26}" ry="${r * .2}" fill="#c9c2da" opacity=".45"/>
    <ellipse cx="${x + r * .22}" cy="${y - r * .3}" rx="${r * .16}" ry="${r * .13}" fill="#c9c2da" opacity=".4"/>
    <ellipse cx="${x + r * .3}" cy="${y + r * .2}" rx="${r * .22}" ry="${r * .17}" fill="#c9c2da" opacity=".38"/>
    <circle cx="${x - r * .1}" cy="${y + r * .45}" r="${r * .07}" fill="#c9c2da" opacity=".5"/>
    <circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="2"/></g>`;
}
function snow(t, n = 46, op = 1) {
  let s = '';
  for (let i = 0; i < n; i++) { const sp = 40 + rnd(i + 3) * 50, y = 260 + ((rnd(i + 11) * 1500 + t * sp) % 1500), x = rnd(i + 7) * 1080 + Math.sin(t * .8 + i) * 18;
    s += `<circle cx="${x}" cy="${y}" r="${1.6 + rnd(i + 5) * 2.6}" fill="#fff" opacity="${(.35 + .5 * rnd(i + 2)) * op}"/>`; }
  return s;
}
var glyphTxt = (x, y, size, txt, col, op = 1) => `<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="central" font-family="DejaVu Sans" font-size="${size}" fill="${col}" opacity="${op}" filter="url(#glow)">${txt}</text>`;

var SCENES = {
  hook(u, D, t) { // the moon rises behind the mountains, she looks up
    const rise = eio(u / 2.4), my = lerp(1460, 1085, rise);
    let s = fullMoon(560, my, 170, cl(u / .4)) + mountains(t);   // re-draw ridges in front so the moon rises from behind
    s += snow(t);
    return s + woman(GX - 170, GY, SC, { look: 10 + eo(u / 1.6) * 10, la: 14, ra: 14 }, t);
  },
  intro(u, D, t) { // a book of the year closes, its light flies up to the moon
    const mx = 540, my = 600 - LIFT;
    let s = fullMoon(mx, my, 118, 1, 1 + .2 * Math.sin(u * 2)) + glyphTxt(mx, my - 2, 92, '♋', C.sky2, .55 * eo((u - .3) / .6));
    s += snow(t, 30, .8);
    const x = GX, cl1 = eio((u - 3.4) / .6);                      // 0 = open, 1 = closed
    const [hx, hy] = handR(x, GY, 62), [lx] = handL(x, GY, 62), bx = (hx + lx) / 2, by = hy - 40, w = 70 * (1 - cl1) + 10;
    s += woman(x, GY, SC, { la: 62, ra: 62, look: 4 + 12 * cl((u - 4.0) / 1) }, t);   // book is drawn in front of her
    s += `<g filter="url(#ppr)"><path d="M${bx},${by} L${bx - w},${by - 10} L${bx - w},${by + 66} L${bx},${by + 74}Z" fill="${C.cream}"/>
      <path d="M${bx},${by} L${bx + w},${by - 10} L${bx + w},${by + 66} L${bx},${by + 74}Z" fill="#f1e2cb"/>
      <path d="M${bx - w - 4},${by - 12} L${bx - w - 4},${by + 68} L${bx},${by + 78} L${bx + w + 4},${by + 68} L${bx + w + 4},${by - 12}" fill="none" stroke="${C.sky2}" stroke-width="6" stroke-linejoin="round"/></g>`;
    for (let k = 0; k < 3; k++) s += `<line x1="${bx - w * .8}" y1="${by + 12 + k * 16}" x2="${bx - w * .15}" y2="${by + 8 + k * 16}" stroke="${C.sky2}" stroke-width="2.5" opacity="${.5 * (1 - cl1)}"/>`;
    const fly = eio((u - 4.0) / 1.5);                              // a light leaves the closed book
    if (fly > 0 && fly < 1) { const fx = lerp(bx, mx, fly), fy = lerp(by, my, fly) - Math.sin(fly * Math.PI) * 140; s += star(fx, fy, 16 + 8 * Math.sin(u * 12), C.gold2, 1 - fly * .3); }
    return s;
  },
  fire(u, D, t) { // the campfire burns down to embers; its sparks become stars; she finally stretches and rests
    let s = medal('fire', 540, MEY, 92);
    const fx = GX + 150, fy = GY + 400, k = Math.max(.22, 1 - eio((u - 2.4) / 2.2));        // dies down on "closes the rush"
    s += `<circle cx="${fx}" cy="${fy - 40}" r="${160 * k + 50}" fill="#ffb27a" opacity="${.22 * k + .05}" filter="url(#blur20)"/>`;
    s += `<g filter="url(#ppr)"><rect x="${fx - 70}" y="${fy - 10}" width="140" height="18" rx="9" fill="#6a3a3e" transform="rotate(12 ${fx} ${fy})"/><rect x="${fx - 70}" y="${fy - 10}" width="140" height="18" rx="9" fill="#7c4848" transform="rotate(-12 ${fx} ${fy})"/></g>`;
    [["#ff8f6a", 1], ["#ffc07a", .7], ["#fff1c8", .4]].forEach(([c, sz], i) => { const f = 1 + .12 * Math.sin(u * 13 + i * 2), h = 190 * k * sz * f, w = 70 * sz * (.6 + .4 * k);
      s += `<path d="M${fx - w},${fy} C${fx - w},${fy - h * .5} ${fx - w * .2},${fy - h * .6} ${fx + Math.sin(u * 7 + i) * 8},${fy - h} C${fx + w * .2},${fy - h * .6} ${fx + w},${fy - h * .5} ${fx + w},${fy} Z" fill="${c}"/>`; });
    for (let j = 0; j < 9; j++) { const ph = (u * .32 + rnd(j + 40)) % 1, sx = fx + Math.sin(ph * 6 + j) * 50 + (rnd(j) - .5) * 60, sy = fy - 60 - ph * 760;
      s += ph > .55 ? star(sx, sy, 6 + 10 * (ph - .55), C.gold2, 1 - (ph - .55) * 1.6) : `<circle cx="${sx}" cy="${sy}" r="4" fill="#ffc07a" opacity="${.9 - ph}"/>`; }
    const st = eo((u - 4.1) / .8) - eo((u - 5.5) / .6);       // stretch on "allowed to rest"      // stretch up, then let the arms fall
    return s + woman(GX - 140, GY, SC, { la: lerp(48, 165, st), ra: lerp(48, 165, st), look: 6 + st * 10, lean: -st * 3 }, t);
  },
  earth(u, D, t) { // she carries a stack of stones, sets it down, the stones dissolve into light
    let s = medal('earth', 540, MEY, 92);
    const x = GX - 120, down = eio((u - 3.9) / 1.1), dis = cl((u - 5.8) / 1.4)   /* "put down" … "never yours" */, arm = lerp(28, 10, down), bob = (1 - down) * Math.abs(Math.sin(u * 6)) * 5;
    // carried at waist height so the stack stays below her chin
    const [hx, hy] = handR(x, GY, 28), [lx] = handL(x, GY, 28), cx0 = (hx + lx) / 2, cy0 = hy - 8, gx = x + 270, gyy = GY + 380;
    const stones = [[124, 40, '#9c7a44'], [102, 34, '#b8955e'], [80, 28, '#d3b27a']];
    s += woman(x, GY - bob, SC, { la: arm, ra: arm, lean: (1 - down) * 5, look: 2 + dis * 14 }, t);   // stones in front of her
    let yy = 0;
    stones.forEach(([w, h, c], i) => { const sx = lerp(cx0, gx, down), sy = lerp(cy0 - yy - bob, gyy - yy, down) - Math.sin(down * Math.PI) * 40, o = 1 - cl(dis * 1.4 - i * .2);
      if (o > 0) s += `<ellipse cx="${sx}" cy="${sy}" rx="${w / 2 * (1 + dis * .2)}" ry="${h / 2}" fill="${c}" opacity="${o}" filter="url(#ppr)"/>`; yy += h * .85; });
    for (let j = 0; j < 14; j++) { const ph = cl(dis * 1.3 - rnd(j) * .3); if (ph <= 0) continue;
      s += `<circle cx="${gx + (rnd(j + 9) - .5) * 160 + Math.sin(u * 3 + j) * 14}" cy="${gyy - 40 - ph * 620 * (.6 + rnd(j + 2) * .6)}" r="${5 + rnd(j + 4) * 7}" fill="${C.gold2}" opacity="${(1 - ph) * .95}" filter="url(#glow)"/>`; }
    return s;
  },
  air(u, D, t) { // scraps of thought whirl around her head, then fold into birds and fly away — quiet
    let s = medal('air', 540, MEY, 92);
    const x = GX, hcx = x, hcy = GY + 20, p = eio((u - 5.4) / 1.6), calm = cl((u - 5.6) / 1);   // folds into birds on "finally goes quiet"
    for (let j = 0; j < 9; j++) {
      const a = u * (2.2 + rnd(j) * 1.8) + j * .7, rx = 150 + rnd(j + 3) * 70, ry = 70 + rnd(j + 6) * 50;
      const ox = hcx + Math.cos(a) * rx, oy = hcy + Math.sin(a) * ry - 40;
      const tx = 820 + j * 30, ty = 520 - j * 22 + Math.sin(u * 4 + j) * 10;   // where the birds fly to
      const bx = lerp(ox, tx + p * 300, p), by = lerp(oy, ty - p * 200, p);
      if (p < .35) s += `<g transform="translate(${bx},${by}) rotate(${a * 40})" opacity="${1 - p * 2}"><rect x="-18" y="-13" width="36" height="26" rx="2" fill="${C.cream}"/><line x1="-11" y1="-4" x2="11" y2="-4" stroke="${C.sky2}" stroke-width="2"/><line x1="-11" y1="4" x2="6" y2="4" stroke="${C.sky2}" stroke-width="2"/></g>`;
      else { const fl = Math.sin(u * 14 + j) * 9; s += `<path d="M${bx - 20},${by - fl} Q${bx - 8},${by - 4} ${bx},${by + 4} Q${bx + 8},${by - 4} ${bx + 20},${by - fl}" stroke="${C.cream}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="${1 - cl((p - .85) / .15)}"/>`; }
    }
    for (let k = 0; k < 4; k++) { const zx = hcx - 120 + k * 80, zy = hcy - 150 - (k % 2) * 30; s += `<path d="M${zx},${zy} l10,-14 l10,14 l10,-14 l10,14" stroke="${C.gold}" stroke-width="4" fill="none" opacity="${.8 * (1 - calm)}" transform="rotate(${Math.sin(u * 20 + k) * 8} ${zx} ${zy})"/>`; }
    const hands = lerp(150, 16, eo((u - 5.6) / .8));
    return s + woman(x, GY, SC, { la: hands, ra: hands, look: 4 + calm * 14, lean: Math.sin(u * 9) * 2 * (1 - calm) }, t);
  },
  water(u, D, t) { // at the shore under the moon: the tide pulls out and carries a little paper boat away
    let s = medal('water', 540, MEY, 92) + fullMoon(890, 560 - LIFT, 62, 1, .8);
    const out = eio((u - 3.6) / 2),wt = GY + 435 + out * 55, [a, b] = EL.water;
    s += `<defs><linearGradient id="wtr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7a5f8e"/><stop offset=".35" stop-color="#5a3f6e"/><stop offset="1" stop-color="#3b2650"/></linearGradient></defs>`;
    s += `<path d="M-20,${wt} ${Array.from({ length: 13 }, (_, i) => `Q${i * 90 + 25},${wt - 14 + Math.sin(u * 3 + i) * 6} ${i * 90 + 70},${wt}`).join(' ')} L1100,2200 L-20,2200Z" fill="url(#wtr)" opacity=".95" filter="url(#ppr)"/>`;
    for (let k = 0; k < 7; k++) { const y = wt + 30 + k * 34, w = 40 + rnd(k) * 60 + Math.sin(u * 4 + k) * 15; s += `<rect x="${890 - w / 2 + Math.sin(u * 2 + k) * 10}" y="${y}" width="${w}" height="6" rx="3" fill="#fffdf6" opacity="${.55 - k * .06}"/>`; }
    for (let k = 0; k < 3; k++) s += `<path d="M${120 + k * 300 + Math.sin(u + k) * 30},${wt + 60 + k * 40} q20,-10 40,0" stroke="${a}" stroke-width="3" fill="none" opacity=".5"/>`;
    const bp = eio((u - 3.8) / Math.max(1, D - 3.8)),bx = lerp(GX - 20, 900, bp), by = lerp(wt + 40, wt + 6, bp) + Math.sin(u * 3) * 5, bs = lerp(1.3, .35, bp);
    s += `<g transform="translate(${bx},${by}) scale(${bs}) rotate(${Math.sin(u * 3) * 6})" filter="url(#ppr)"><path d="M-46,-6 L46,-6 L30,16 L-30,16Z" fill="${C.cream}"/><path d="M-4,-6 L-4,-62 L32,-12Z" fill="#fff6ea"/><path d="M-30,-6 L-6,-46 L-6,-6Z" fill="#f1e2cb"/></g>`;
    s += heart(bx + 10 * bs, by - 74 * bs, .8 * bs, C.rose, 1 - bp * .4);
    const wave = 120 + Math.sin(u * 5) * 22 * eo((u - 6.2) / .5);
    return s + woman(GX - 190, GY, SC, { la: 12, ra: lerp(14, wave, eo((u - 5.9) / .5)), look: 4 }, t);
  },
  cta(u, D, t) { // the date under the moon, four elements around it
    const my = 700 - LIFT;
    let s = fullMoon(540, my, 135, cl(u / .3)) + snow(t, 30, .8);
    [['fire', 220, 600], ['earth', 860, 600], ['air', 220, 850], ['water', 860, 850]].forEach(([e, x, y], i) => { s += medal(e, x, y, 52, cl((u - .15 - i * .12) / .25)); });
    const dp = eb((u - .5) / .5);
    s += `<g transform="translate(540,${my + 220}) scale(${Math.max(0, dp)})"><text x="0" y="0" text-anchor="middle" font-family="Cinzel" font-weight="600" font-size="66" letter-spacing="6" fill="${C.gold}" filter="url(#glow)">DEC 24</text></g>`;
    return s + woman(GX - 170, GY, SC, { la: 12, ra: 12, look: 14 }, t) + man(GX + 170, GY, SC, { la: 8, ra: 20, look: 12 }, t, { flip: true });
  },
};
