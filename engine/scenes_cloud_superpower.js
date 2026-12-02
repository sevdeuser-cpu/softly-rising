// Scenes for "Each zodiac sign's hidden superpower"
var ELX = { fire: "#ff8f6a", earth: "#e7c98e", air: "#c4ccf4", water: "#9fd6e8" };
var ZG = {aries:"♈",taurus:"♉",gemini:"♊",cancer:"♋",leo:"♌",virgo:"♍",libra:"♎",scorpio:"♏",sagittarius:"♐",capricorn:"♑",aquarius:"♒",pisces:"♓"};
var ZE = {aries:"fire",leo:"fire",sagittarius:"fire",taurus:"earth",virgo:"earth",capricorn:"earth",gemini:"air",libra:"air",aquarius:"air",cancer:"water",scorpio:"water",pisces:"water"};
var ZY = 610, SIGNS12 = Object.keys(ZG);
function sigil(sign, x, y, r, op = 1) {
  y -= LIFT; const c = ELX[ZE[sign]];
  return `<g opacity="${op}" transform="translate(${x} ${y}) scale(${POP}) translate(${-x} ${-y})">
    <circle cx="${x}" cy="${y}" r="${r * 1.9}" fill="${c}" opacity=".16" filter="url(#blur20)"/>
    <circle cx="${x}" cy="${y}" r="${r}" fill="${C.sky1}" stroke="${C.gold}" stroke-width="${r * .06}" filter="url(#ppr)"/>
    <text x="${x}" y="${y + r * .06}" text-anchor="middle" dominant-baseline="central" font-family="DejaVu Sans" font-size="${r * 1.05}" fill="${c}" filter="url(#glow)">${ZG[sign]}</text></g>`;
}
var aura = (x, y, r, col, op) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${col}" opacity="${op}" filter="url(#blur8)"/>`;

var SCENES = {
  hook(u, D, t) { // she lifts her hands; a ring of sigils ignites and an aura blooms around her
    let s = '';
    SIGNS12.forEach((k, i) => { const a = Math.PI * (1.08 + i / 11 * .84); s += sigil(k, 540 + Math.cos(a) * 370, 1290 + Math.sin(a) * 370, 34, cl((u - .3 - i * .08) / .2)); });
    const g = eo((u - 1.6) / .8);
    s += aura(GX, GY + 120, 220 * g, C.gold2, .25 * g);
    return s + woman(GX, GY, SC, { la: 20 + 140 * g, ra: 20 + 140 * g, look: 12 * g }, t);
  },
  aries(u, D, t) { // walks into the storm first
    let s = sigil('aries', 540, ZY, 92);
    s += `<g filter="url(#ppr)"><circle cx="820" cy="${GY - 90}" r="60" fill="#4a3a62"/><circle cx="890" cy="${GY - 110}" r="70" fill="#4a3a62"/><circle cx="960" cy="${GY - 80}" r="56" fill="#4a3a62"/></g>`;
    for (let k = 0; k < 14; k++) { const ph = (u * 2 + k / 14) % 1; s += `<line x1="${740 + (k * 37) % 300 - ph * 80}" y1="${GY - 40 + ph * 300}" x2="${730 + (k * 37) % 300 - ph * 80}" y2="${GY - 10 + ph * 300}" stroke="#9fd6e8" stroke-width="3" opacity=".7"/>`; }
    if (Math.floor(u * 3) % 2 && u > .6) s += `<path d="M880,${GY - 50} l-26,60 h24 l-20,60" stroke="#ffd27a" stroke-width="7" fill="none" filter="url(#glow)"/>`;
    const w = eo(u / D) * 230;
    return s + woman(GX - 220 + w, GY, SC, { la: 25 + Math.sin(u * 7) * 15, ra: 25 - Math.sin(u * 7) * 15, lean: 8, look: 2 }, t);
  },
  taurus(u, D, t) { // stays calm when everything shakes: the world trembles, she doesn't
    let s = sigil('taurus', 540, ZY, 92);
    const sh = Math.sin(u * 40) * 8 * cl((u - .3) / .3);
    s += `<g transform="translate(${sh},0)"><rect x="130" y="${GY + 60}" width="90" height="190" fill="#5e3a62" filter="url(#ppr)"/><rect x="850" y="${GY + 20}" width="100" height="230" fill="#5e3a62" filter="url(#ppr)"/>`;
    for (let k = 0; k < 6; k++) s += `<line x1="${150 + k * 140}" y1="${GY + 268}" x2="${170 + k * 140 + sh}" y2="${GY + 290}" stroke="${C.gold2}" stroke-width="3" opacity=".5"/>`;
    s += `</g>` + aura(GX, GY + 110, 150, '#e7c98e', .22);
    return s + woman(GX, GY, SC, { la: 25, ra: 25, look: 0 }, t);
  },
  gemini(u, D, t) { // reads any room in seconds: thought bubbles over a crowd decode into icons
    let s = sigil('gemini', 540, ZY, 92);
    const xs = [GX - 330, GX - 130, GX + 210, GX + 360], icons = ['♡', '?', '☁', '★'];
    xs.forEach((x, i) => { const p = eb((u - .4 - i * .25) / .4);
      s += (i % 2 ? man(x, GY + 40, SC * .82, { la: 10, ra: 10, look: 4 }, t + i) : woman(x, GY + 40, SC * .82, { la: 10, ra: 10, look: 4 }, t + i, { op: .9 }));
      if (p > 0) s += `<g transform="translate(${x},${GY - 70}) scale(${p})"><circle r="34" fill="#fff6ea"/><circle cx="-10" cy="44" r="8" fill="#fff6ea"/><text y="14" text-anchor="middle" font-family="DejaVu Sans" font-size="36" fill="${C.sky2}">${icons[i]}</text></g>`; });
    return s + woman(GX + 30, GY - 10, SC, { la: 20, ra: 20, look: 6 }, t);
  },
  cancer(u, D, t) { // heals with one hug: a grey figure regains color as they hug
    let s = sigil('cancer', 540, ZY, 92);
    const h = eo((u - .3) / .6), c = eo((u - .8) / .8);
    s += aura(GX, GY + 100, 200 * c, '#9fd6e8', .25 * c);
    for (let k = 0; k < 4; k++) { const ph = (u * .8 + k / 4) % 1; if (c > 0) s += heart(GX - 30 + k * 20, GY - 40 - ph * 160, .8, C.rose, (1 - ph) * c); }
    return s + `<g style="filter:grayscale(${1 - c})">${man(GX + 140 - 70 * h, GY, SC, { la: 10, ra: 15 + 70 * h, look: -8 + 10 * c }, t, { flip: true })}</g>` + woman(GX - 140 + 70 * h, GY, SC, { la: 15 + 75 * h, ra: 10, look: 4 }, t);
  },
  leo(u, D, t) { // lights up every room: a string of bulbs switches on as she walks in
    let s = sigil('leo', 540, ZY, 92);
    const w = eo(u / 1.4) * 260, on = cl((u - .2) / 1.6) * 9;
    s += `<path d="M90,${GY - 60} Q540,${GY + 40} 990,${GY - 60}" fill="none" stroke="#6a4a5e" stroke-width="3"/>`;
    for (let k = 0; k < 9; k++) { const q = k / 8, x = 90 + q * 900, y = GY - 60 + Math.sin(q * Math.PI) * 50 + 14, lit = cl(on - k);
      s += `<circle cx="${x}" cy="${y}" r="13" fill="${lit > 0 ? '#ffd27a' : '#5a4a6a'}" ${lit > 0 ? 'filter="url(#glow)"' : ''}/>`; }
    s += `<rect x="0" y="-400" width="1080" height="2800" fill="#ffd27a" opacity="${.07 * cl(on / 9)}"/>`;
    return s + woman(GX - 260 + w, GY, SC, { la: 40, ra: 40, look: 8 }, t);
  },
  virgo(u, D, t) { // remembers every tiny detail: memory cards fan out around her
    let s = sigil('virgo', 540, ZY, 92);
    const items = ['☕', '🎂', '🎵', '🌷', '📚', '★'];
    items.forEach((it, i) => { const p = eb((u - .2 - i * .2) / .4); if (p <= 0) return; const a = Math.PI * (1.15 + i / 5 * .7), x = GX + Math.cos(a) * 300, y = GY + 40 + Math.sin(a) * 210;
      s += `<g transform="translate(${x},${y}) rotate(${(i - 2.5) * 6}) scale(${p})" filter="url(#ppr)"><rect x="-44" y="-54" width="88" height="108" rx="8" fill="#fff6ea"/><text y="14" text-anchor="middle" font-family="DejaVu Sans" font-size="40">${it}</text></g>`; });
    return s + woman(GX, GY + 30, SC, { la: 60, ra: 10, look: 10 }, t);
  },
  libra(u, D, t) { // ends any fight: storm lines between two people dissolve into a heart
    let s = sigil('libra', 540, ZY, 92);
    const c = eo((u - .5) / .8);
    if (c < 1) for (let k = 0; k < 3; k++) s += `<path d="M${GX - 150},${GY + 20 + k * 30} l40,-16 l20,24 l40,-20 l20,24 l40,-16" stroke="#ff8f6a" stroke-width="5" fill="none" opacity="${1 - c}"/>`;
    s += heart(GX, GY - 40, 1.6 * c, C.rose, c);
    return s + man(GX - 250, GY, SC, { la: 10, ra: 70 * (1 - c) + 20, look: 4, lean: -6 * (1 - c) }, t) + woman(GX, GY + 20, SC * .9, { la: 90, ra: 90, look: 6 }, t) + man(GX + 250, GY, SC, { la: 70 * (1 - c) + 20, ra: 10, look: 4, lean: 6 * (1 - c) }, t, { flip: true });
  },
  scorpio(u, D, t) { // sees right through a lie: a smiling mask turns transparent, showing crossed fingers
    let s = sigil('scorpio', 540, ZY, 92);
    const x = GX + 230, c = eo((u - .6) / .7);
    s += `<g transform="translate(${x},${GY + 25})" opacity="${1 - c * .85}" filter="url(#ppr)"><ellipse rx="34" ry="42" fill="#fff6ea"/><path d="M-14,10 Q0,24 14,10" stroke="${C.sky1}" stroke-width="4" fill="none"/></g>`;
    s += `<text x="${x + 60}" y="${GY + 140}" font-family="DejaVu Sans" font-size="44" opacity="${c}">🤞</text>`;
    s += `<line x1="${GX - 90}" y1="${GY + 26}" x2="${x - 20}" y2="${GY + 26}" stroke="#9fd6e8" stroke-width="4" opacity="${c}" filter="url(#glow)"/>`;
    return s + woman(GX - 120, GY, SC, { la: 10, ra: 10, look: 0 }, t) + man(x, GY, SC, { la: 30, ra: 10, look: 4 }, t, { flip: true });
  },
  sagittarius(u, D, t) { // finds hope on the worst day: rain clears and a rainbow arcs over her
    let s = sigil('sagittarius', 540, ZY, 92);
    const r = eio((u - .5) / 1.4), rain = 1 - r;
    for (let k = 0; k < 18; k++) { const ph = (u * 2 + k / 18) % 1; s += `<line x1="${(k * 61) % 1080}" y1="${850 - LIFT + ph * 700}" x2="${(k * 61) % 1080 - 6}" y2="${870 - LIFT + ph * 700}" stroke="#9fd6e8" stroke-width="3" opacity="${.6 * rain}"/>`; }
    ['#ff8f7a', '#ffc79a', '#ffe7a0', '#a8e6b0', '#9fd6e8', '#c4b5ff'].forEach((c, i) => { s += `<path d="M${120 + i * 16},${GY + 255} A${420 - i * 16},${380 - i * 16} 0 0 1 ${960 - i * 16},${GY + 255}" fill="none" stroke="${c}" stroke-width="16" opacity=".75" stroke-dasharray="${1400 * r} 1400"/>`; });
    return s + woman(GX, GY, SC, { la: 20 + 130 * r, ra: 20 + 130 * r, look: 14 * r }, t);
  },
  capricorn(u, D, t) { // never gives up: she climbs a mountain path to a flag at the top
    let s = sigil('capricorn', 220, ZY - 30, 80);
    s += `<path d="M300,${GY + 255} L760,${GY - 260} L1060,${GY + 255}Z" fill="#5e3a62" filter="url(#ppr)"/><path d="M700,${GY - 196} L760,${GY - 260} L820,${GY - 196} L790,${GY - 210} L760,${GY - 186} L730,${GY - 210}Z" fill="#fff6ea"/>`;
    const p = eio(u / (D * .95)), x = lerp(360, 740, p), y = lerp(GY + 255, GY - 245, p);
    s += `<line x1="770" y1="${GY - 260}" x2="770" y2="${GY - 340}" stroke="#fff6ea" stroke-width="4"/><path d="M770,${GY - 340} l50,14 l-50,14Z" fill="${C.rose}" opacity="${cl((p - .85) / .15)}"/>`;
    return s + woman(x, y - 250 * SC * .55, SC * .55, { la: 40 + Math.sin(u * 8) * 20, ra: 40 - Math.sin(u * 8) * 20, lean: 18, look: 8 }, t);
  },
  aquarius(u, D, t) { // sees the future: through the telescope, a small vision appears in a bubble
    let s = sigil('aquarius', 540, ZY, 92);
    s += `<g transform="translate(${GX + 60},${GY + 40}) rotate(-30)" filter="url(#ppr)"><rect x="0" y="-16" width="170" height="32" rx="8" fill="${C.gold}"/><rect x="160" y="-22" width="30" height="44" rx="6" fill="#c99a5c"/></g><line x1="${GX + 110}" y1="${GY + 60}" x2="${GX + 80}" y2="${GY + 255}" stroke="#7a4532" stroke-width="6"/><line x1="${GX + 110}" y1="${GY + 60}" x2="${GX + 150}" y2="${GY + 255}" stroke="#7a4532" stroke-width="6"/>`;
    const v = eb((u - .8) / .6);
    if (v > 0) s += `<g transform="translate(${GX + 330},${GY - 160}) scale(${v})"><circle r="110" fill="#fff6ea" opacity=".95"/><circle r="110" fill="none" stroke="${C.gold}" stroke-width="5"/>
      <path d="M-70,40 L-30,0 L0,24 L50,-40 L70,-20" stroke="${C.sky2}" stroke-width="7" fill="none" stroke-linecap="round"/>${star(50, -40, 12, C.gold, 1)}<text y="80" text-anchor="middle" font-family="Cinzel" font-size="26" fill="${C.sky2}">2030</text></g>`;
    return s + woman(GX + 10, GY, SC, { la: 95, ra: 40, look: 18 }, t);
  },
  pisces(u, D, t) { // dreams things into reality: a dream bubble's little house becomes real
    let s = sigil('pisces', 540, ZY, 92);
    const d = eb((u - .2) / .5), r = eo((u - 1.2) / .9);
    const house = (x, y, k) => `<g transform="translate(${x},${y}) scale(${k})"><path d="M-60,40 L-60,-10 L0,-50 L60,-10 L60,40Z" fill="#c4577f"/><rect x="-14" y="6" width="28" height="34" fill="#ffd27a"/></g>`;
    if (r < 1) s += `<g transform="translate(${GX - 10},${GY - 170}) scale(${d})" opacity="${1 - r}"><ellipse rx="120" ry="80" fill="#fff6ea" opacity=".9"/>${house(0, 0, .8)}</g><circle cx="${GX - 40}" cy="${GY - 70}" r="12" fill="#fff6ea" opacity="${(1 - r) * .9}"/>`;
    if (r > 0) s += `<g filter="url(#ppr)">${house(GX + 260, GY + 205, 1.6 * r)}</g>` + aura(GX + 260, GY + 190, 120 * r, C.gold2, .2 * r);
    return s + woman(GX - 120, GY, SC, { la: 115, ra: 115, look: 10 }, t);
  },
  cta(u, D, t) {
    let s = '';
    SIGNS12.forEach((k, i) => { const a = -Math.PI / 2 + i / 12 * Math.PI * 2; s += sigil(k, 540 + Math.cos(a) * 300, 720 + Math.sin(a) * 300, 36, cl((u - i * .05) / .2)); });
    s += `<g transform="translate(540,${720 - LIFT})" opacity="${eo((u - .7) / .5)}"><rect x="-170" y="-62" width="340" height="124" rx="28" fill="#fff6ea"/><path d="M-30,60 L-58,98 L4,60Z" fill="#fff6ea"/><text x="0" y="16" text-anchor="middle" font-family="Cormorant" font-weight="600" font-size="46" fill="${C.sky2}">mine is… ✦</text></g>`;
    return s + woman(GX - 170, GY, SC, { la: 12 + 120 * eo((u - 1.2) / .6), ra: 12, look: 8 }, t) + man(GX + 170, GY, SC, { la: 8, ra: 30, look: 8 }, t, { flip: true });
  },
};
