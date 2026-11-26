// Scenes for "A new moon ritual in 60 seconds" — look: moonlit · room · italic · dreamy. Cast: the girl, Nana (guide), the cat.
var MEY = 610;
var handR = (x, y, a, sc = SC) => [x + (-13 + 53 * Math.sin(a * Math.PI / 180)) * sc, y + (62 + 53 * Math.cos(a * Math.PI / 180)) * sc];
var handL = (x, y, a, sc = SC) => [x + (13 - 53 * Math.sin(a * Math.PI / 180)) * sc, y + (62 + 53 * Math.cos(a * Math.PI / 180)) * sc];
var ROMAN = { s1: 'I', s2: 'II', s3: 'III', s4: 'IV', s5: 'V' };
// step medallion: a thin new-moon ring with the step numeral (screen coords)
function stepMedal(id, x, y, r, op = 1) {
  y -= LIFT;
  return `<g opacity="${op}" transform="translate(${x} ${y}) scale(${POP})"><circle r="${r * 2}" fill="${C.hz2}" opacity=".14" filter="url(#blur20)"/>
    <circle r="${r}" fill="${C.sky0}" stroke="${C.gold}" stroke-width="${r * .06}" filter="url(#ppr)"/><path d="M${r * .55},${-r * .62} A${r * .83},${r * .83} 0 1 1 ${r * .55},${r * .62} A${r * .66},${r * .83} 0 1 0 ${r * .55},${-r * .62}Z" fill="${C.hz2}" opacity=".22"/>
    <text y="${r * .32}" text-anchor="middle" font-family="Cinzel" font-weight="600" font-size="${r * .9}" fill="${C.gold}" filter="url(#glow)">${ROMAN[id]}</text></g>`;
}
var newMoon = (x, y, r, glow) => `<circle cx="${x}" cy="${y}" r="${r * 2.2}" fill="${C.hz2}" opacity="${.12 * glow}" filter="url(#blur20)"/><circle cx="${x}" cy="${y}" r="${r}" fill="${C.sky0}"/><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${C.hz2}" stroke-width="3" opacity="${.5 + .4 * glow}" filter="url(#glow)"/>`;
var paper = (x, y, s, inner, rot = 0, fold = 0) => `<g transform="translate(${x},${y}) rotate(${rot}) scale(${s},${s * (1 - fold * .82)})" filter="url(#ppr)"><rect x="-90" y="-60" width="180" height="120" rx="4" fill="#fff8ec"/>${inner}</g>`;
var hand = (txt, size, op = 1, deco = '') => `<text y="8" text-anchor="middle" font-family="Instrument" font-style="italic" font-size="${size}" fill="${C.sky1}" opacity="${op}" ${deco}>${txt}</text>`;

var SCENES = {
  hook(u, D, t) { // a new moon in the arched window; she looks up; the cat stretches
    const g = eo(u / 1.5);
    return newMoon(540, 1150, 90, g) + woman(GX - 140, GY, SC, { la: 12, ra: 12, look: 10 + g * 6 }, t) + person(GX + 230, GY, SC, { la: 12, ra: 20, look: 6 }, t, { who: 'nana', flip: true }) + cat(GX + 60, GY + 470, 1.2, t);
  },
  s1(u, D, t) { // she lights a candle; Nana sweeps the clutter away
    let s = stepMedal('s1', 540, MEY, 92);
    const lit = cl((u - 1.0) / .4), sw = eio((u - 1.6) / 1.2), [mx, my] = handR(GX - 150, GY, 70);
    for (let k = 0; k < 5; k++) { const bx = GX + 120 + k * 40 + sw * 420, by = GY + 400 - Math.abs(Math.sin(sw * 9 + k)) * 18 * (1 - sw); s += `<circle cx="${bx}" cy="${by}" r="${12 + (k % 2) * 5}" fill="#efe6d8" opacity="${1 - sw * .9}" filter="url(#ppr)"/>`; }
    s += person(GX + 200, GY, SC, { la: 40 + Math.sin(u * 8) * 25, ra: 40 + Math.sin(u * 8) * 25, lean: 8, look: -6 }, t, { who: 'nana', flip: true });
    s += `<line x1="${GX + 150 + Math.sin(u * 8) * 30}" y1="${GY + 160}" x2="${GX + 120 + Math.sin(u * 8) * 50}" y2="${GY + 400}" stroke="#a87a54" stroke-width="7"/><path d="M${GX + 96 + Math.sin(u * 8) * 50},${GY + 400} l50,0 l-10,26 l-30,0Z" fill="#e7c98e"/>`;
    s += woman(GX - 150, GY, SC, { la: 12, ra: 70, look: -4, lean: 4 }, t) + PROP.candle(mx + 50, GY + 330, 1.6, t, lit);
    if (lit < 1) s += `<g transform="translate(${mx + 10},${my - 4}) rotate(30)"><rect x="-2" y="0" width="4" height="40" fill="#e7c98e"/><circle cx="0" cy="0" r="6" fill="#ff8f6a"/><path d="M0,-4 C-5,-12 -2,-20 0,-26 C2,-20 5,-12 0,-4Z" fill="#ffc07a"/></g>`;
    return s;
  },
  s2(u, D, t) { // she writes one line in her journal, the candle beside her
    let s = stepMedal('s2', 540, MEY, 92);
    const x = GX - 60, [hx, hy] = handR(x, GY, 70), w = cl((u - .6) / 1.6);
    s += PROP.candle(GX + 230, GY + 330, 1.4, t) + woman(x, GY, SC, { la: 70, ra: 70, look: -10 }, t);
    s += PROP.journal(hx - 30, hy + 40, 1.35, 1, w);
    const px = hx + 10 + 46 * cl(w * 4 % 1) * 1.35, py = hy + Math.floor(w * 4) * 22;
    if (w < 1) s += `<line x1="${px}" y1="${py}" x2="${px + 24}" y2="${py - 46}" stroke="${C.gold}" stroke-width="5" stroke-linecap="round"/>`;
    return s + cat(GX + 140, GY + 470, 1.1, t, { flip: true });
  },
  s3(u, D, t) { // "I want" crossed out → "I am"
    let s = stepMedal('s3', 540, MEY, 92);
    const cross = cl((u - 3.8) / .4), am = eb((u - 3.2) / .4);
    s += paper(540, GY + 20, 2.1, hand('I want to be brave', 26, 1 - am * .4) +
      `<line x1="-70" y1="0" x2="${-70 + 140 * cross}" y2="0" stroke="${C.rose}" stroke-width="3"/>` + (am > 0 ? `<g transform="translate(0,34) scale(${am})">${hand('I am brave.', 32, 1, 'font-weight="700"')}</g>` : ''), -3);
    if (am > 0) for (let k = 0; k < 6; k++) { const q = cl((u - 3.2 - k * .05) / .7); s += star(540 + Math.cos(k) * 200 * q, GY + 40 + Math.sin(k * 2) * 120 * q, 10 * (1 - q) + 3, C.gold2, 1 - q); }
    return s + woman(GX - 280, GY + 40, SC * .9, { la: 12, ra: 50, look: 4 }, t) + person(GX + 290, GY + 40, SC * .9, { la: 12, ra: 12, look: 4 }, t, { who: 'nana', flip: true });
  },
  s4(u, D, t) { // she reads it aloud: three slow breath rings, the window moon brightens
    let s = stepMedal('s4', 540, MEY, 92);
    const x = GX - 40, [hx, hy] = handR(x, GY, 95);
    for (let k = 0; k < 3; k++) { const ph = cl((u - 1.6 - k * .5) / 1.2); if (ph > 0 && ph < 1) s += `<circle cx="${x}" cy="${GY + 70}" r="${60 + ph * 330}" fill="none" stroke="${C.hz2}" stroke-width="${6 * (1 - ph) + 1}" opacity="${(1 - ph) * .7}"/>`; }
    const br = Math.sin(u * 2.2) * .5 + .5;
    s += woman(x, GY - br * 4, SC, { la: 12, ra: 95, look: 6 + br * 4 }, t) + paper(hx + 40, hy - 40, .55, hand('I am brave.', 30), 8);
    return s + cat(GX + 220, GY + 470, 1.1, t) + person(GX + 290, GY, SC * .95, { la: 12, ra: 12, look: 4 + br * 3 }, t, { who: 'nana', flip: true, op: .9 });
  },
  s5(u, D, t) { // she folds the paper, tucks it under a crystal on the sill; the window moon fills toward full
    let s = stepMedal('s5', 540, MEY, 92);
    const fold = eio((u - .7) / .7), move = eio((u - 1.6) / 1.0), x = GX - 120, [hx, hy] = handR(x, GY, lerp(80, 120, move));
    const px = lerp(hx + 40, 560, move), py = lerp(hy - 20, 1365, move);
    const f = eio((u - 2.6) / 1.2) * .5;   // 0 → .5: new → full in the window
    const lit = f > .01 ? `<path d="M540,${1150 - 90} A90,90 0 0 1 540,${1150 + 90} A${90 * Math.abs(Math.cos(2 * Math.PI * f))},90 0 0 ${Math.cos(2 * Math.PI * f) > 0 ? 0 : 1} 540,${1150 - 90}Z" fill="#fff6e6"/>` : '';
    s = newMoon(540, 1150, 90, .6 + f) + lit + s;
    s += woman(x, GY, SC, { la: 12, ra: lerp(80, 120, move), look: 6 + move * 8 }, t) + paper(px, py, .5 * (1 - move * .5), '', 0, fold) + PROP.crystal(600, 1376, .7, '#c9b6f0', t);
    return s + cat(GX + 200, GY + 470, 1.1, t, { flip: true });
  },
  cta(u, D, t) { // all together under the window: candle, journal, a speech bubble with "one word"
    const b = eb((u - .6) / .5);
    let s = newMoon(540, 960, 100, 1) + PROP.candle(GX - 20, GY + 420, 1.3, t);
    s += woman(GX - 200, GY, SC, { la: 12, ra: 30, look: 8 }, t) + person(GX + 200, GY, SC, { la: 12, ra: 12, look: 8 }, t, { who: 'nana', flip: true }) + cat(GX + 40, GY + 470, 1.1, t);
    s += `<g transform="translate(540,${GY - 30}) scale(${Math.max(0, b)})" filter="url(#ppr)"><rect x="-160" y="-50" width="320" height="100" rx="30" fill="${C.cream}"/><path d="M-30,48 L-58,84 L4,48Z" fill="${C.cream}"/><text y="14" text-anchor="middle" font-family="Instrument" font-style="italic" font-size="44" fill="${C.sky1}">one word…</text></g>`;
    return s;
  },
};
