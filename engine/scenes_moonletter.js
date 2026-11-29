// Scenes for "A Letter from the Moon" — first-person letter, tender and slow. The girl reads by her window; the moon in the
// window wanes as the letter says; memories appear in soft round vignettes; worries float out to the moon.
var handR = (x, y, a, sc = SC) => [x + (-13 + 53 * Math.sin(a * Math.PI / 180)) * sc, y + (62 + 53 * Math.cos(a * Math.PI / 180)) * sc];
var AUID = 0;
var aura = (x, y, r, col, op) => { if (r <= 0 || op <= 0) return ''; const id = 'ml' + (AUID++); return `<defs><radialGradient id="${id}"><stop offset="0" stop-color="${col}" stop-opacity="${Math.min(1, op * 1.6)}"/><stop offset=".45" stop-color="${col}" stop-opacity="${op * .6}"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></radialGradient></defs><circle cx="${x}" cy="${y}" r="${r}" fill="url(#${id})"/>`; };
var glowDot = (x, y, r, col, op = 1) => aura(x, y, r * 4, col, .5 * op) + `<circle cx="${x}" cy="${y}" r="${r}" fill="${col}" opacity="${op}"/>`;
var WX = 540, WY = 990;   // moon in the window (scene coords)
// waning/waxing disc (f: .5 full → .75 last quarter); lit on the left when waning
function moonDisc(x, y, r, f) {
  const wax = f <= .5, g = wax ? f : 1 - f, k = Math.cos(2 * Math.PI * g), rx = Math.abs(k) * r;
  return aura(x, y, r * 2.6, '#fff4e0', .35) + `<g transform="translate(${x},${y}) scale(${wax ? 1 : -1},1)"><circle r="${r}" fill="#3a2244" opacity=".55"/><path d="M0,${-r} A${r},${r} 0 0 1 0,${r} A${rx},${r} 0 0 ${k > 0 ? 0 : 1} 0,${-r}Z" fill="#fffaf0"/>
    <circle cx="${-r * .3}" cy="${-r * .25}" r="${r * .16}" fill="#e9e0ee" opacity=".5"/><circle cx="${r * .25}" cy="${r * .28}" r="${r * .2}" fill="#e9e0ee" opacity=".5"/></g>`;
}
// the letter in her hands (scene coords); lines = handwritten text revealed by w (0..1)
function letter(x, y, s, lines, w, rot = -3) {
  let out = `<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})" filter="url(#ppr)"><rect x="-120" y="-90" width="240" height="180" rx="4" fill="#fff8ec"/><rect x="-120" y="-90" width="240" height="180" rx="4" fill="none" stroke="#efe2cc" stroke-width="3"/>`;
  lines.forEach((ln, i) => { const q = cl(w * lines.length - i); if (q <= 0) return;
    out += `<text x="-100" y="${-50 + i * 38}" font-family="Instrument" font-style="italic" font-size="28" fill="${C.sky1}" opacity="${q}">${ln.slice(0, Math.ceil(ln.length * q))}</text>`; });
  return out + `</g>`;
}
var vignette = (x, y, r, inner, op) => { const id = 'vg' + (AUID++); return `<defs><clipPath id="${id}"><circle cx="${x}" cy="${y}" r="${r}"/></clipPath></defs>` + aura(x, y, r * 1.5, '#ffe7c4', .3 * op) +
  `<g opacity="${op}"><circle cx="${x}" cy="${y}" r="${r}" fill="${C.sky2}"/><g clip-path="url(#${id})">${inner}</g><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${C.gold}" stroke-width="4"/></g>`; };
var GIRL = GX - 120;

var SCENES = {
  hook(u, D, t) { // a letter drifts down from the moon, through the window, into her hands
    const f = eio((u - .1) / 1.5), [hx, hy] = handR(GIRL, GY, lerp(14, 75, eo((u - 1.2) / .4)));
    const lx = lerp(WX + 20, hx + 40, f) + Math.sin(f * 9) * 40 * (1 - f), ly = lerp(WY, hy - 40, f);
    return moonDisc(WX, WY, 90, .58) + woman(GIRL, GY, SC, { la: 14, ra: lerp(14, 75, eo((u - 1.2) / .4)), look: 14 * (1 - f) }, t) +
      `<g transform="translate(${lx},${ly}) rotate(${Math.sin(f * 12) * 25 * (1 - f)}) scale(${lerp(.25, .55, f)})" filter="url(#ppr)"><rect x="-80" y="-56" width="160" height="112" rx="4" fill="#fff8ec"/><path d="M-80,-56 L0,4 L80,-56" fill="none" stroke="#efe2cc" stroke-width="5"/></g>`;
  },
  watched(u, D, t) { // reading by the window; the first lines appear
    const [hx, hy] = handR(GIRL, GY, 75);
    return moonDisc(WX, WY, 90, .6) + woman(GIRL, GY, SC, { la: 75, ra: 75, look: -10 }, t) + letter(hx + 30, hy + 40, .9, ['Dear you,', "it's me, the Moon.", "I've watched you", 'every night...'], cl(u / (D * .85)));
  },
  saw(u, D, t) { // two memories in soft round frames: a quiet smile; tears, then standing up again
    const a = eo((u - .2) / .6), b = eo((u - 3.3) / .6), up = eo((u - 4.8) / .7);
    const smile = woman(380, 1110, .8, { la: 14, ra: 14, look: 10 }, t) + [0, 1, 2, 3].map(k => glowDot(330 + k * 40, 1080 - Math.abs(Math.sin(u * 2 + k)) * 40, 3, '#fff6ea', .9)).join('');
    const cry = woman(720, 1110 + 60 * (1 - up), .8, { la: lerp(120, 14, up), ra: lerp(120, 14, up), look: lerp(-18, 10, up), lean: lerp(10, 0, up) }, t) + (up < .5 ? `<path transform="translate(735,${1150 + (u * 60) % 60})" d="M0,-7 C4,0 5,4 0,8 C-5,4 -4,0 0,-7Z" fill="#9fd6e8"/>` : aura(720, 1230, 120 * up, '#ffe7c4', .4 * up));
    return vignette(360, 1180, 190, smile, a) + vignette(720, 1180, 190, cry, b);
  },
  smaller(u, D, t) { // the moon in the window wanes, slowly, on purpose
    const f = lerp(.6, .76, eio((u - .3) / (D - .6)));
    let s = moonDisc(WX, WY, 100, f);
    for (let k = 0; k < 6; k++) { const q = cl((u - 2.2 - k * .3) / 1.4); if (q > 0 && q < 1) s += glowDot(WX - 70 + (rnd(k) - .5) * 30, WY - 20 + k * 14 - q * 160, 3, '#fff6ea', 1 - q); }
    return s + woman(GIRL, GY, SC, { la: 75, ra: 75, look: 12 }, t);
  },
  you(u, D, t) { // she opens her hand: a little grey worry cloud and a rolled-up old story float out to the moon and turn to light
    const open = eo((u - 1.6) / .5), [hx, hy] = handR(GIRL, GY, lerp(75, 110, open)), f1 = eio((u - 2.0) / 2.0), f2 = eio((u - 3.2) / 2.0);
    let s = moonDisc(WX, WY, 90, .76) + woman(GIRL, GY, SC, { la: 14, ra: lerp(75, 110, open), look: 6 + 10 * f1 }, t);
    const cx = lerp(hx + 10, WX - 30, f1), cy = lerp(hy - 40, WY + 20, f1) - Math.sin(f1 * Math.PI) * 80;
    if (f1 < 1) s += `<g transform="translate(${cx},${cy}) scale(${1 - .5 * f1})" opacity="${1 - cl((f1 - .7) / .3)}"><ellipse rx="44" ry="24" fill="#8a7a8e"/><circle cx="-20" cy="-12" r="18" fill="#8a7a8e"/><circle cx="16" cy="-14" r="22" fill="#8a7a8e"/></g>`;
    const sx = lerp(hx + 40, WX + 30, f2), sy = lerp(hy - 20, WY + 30, f2) - Math.sin(f2 * Math.PI) * 60;
    if (f2 > 0 && f2 < 1) s += `<g transform="translate(${sx},${sy}) rotate(${f2 * 90})" opacity="${1 - cl((f2 - .7) / .3)}"><rect x="-30" y="-12" width="60" height="24" rx="8" fill="#efe2cc"/><circle cx="-30" cy="0" r="12" fill="#e7d6bc"/><circle cx="30" cy="0" r="12" fill="#e7d6bc"/></g>`;
    [f1, f2].forEach((f, i) => { if (f > .7) s += glowDot(WX + (i ? 30 : -30), WY + 20, 6 * (f - .7) / .3 * (1.2 - f), '#fff6ea', 1); });
    return s;
  },
  lighter(u, D, t) { // outside: a full moon rises over the mountains; she stands lighter, a soft glow around her
    const r = eio((u - .2) / 1.8), lift = eo((u - 2.4) / .7);
    return moonDisc(780, lerp(1250, 900, r), 110, .5) + aura(GX, GY + 200, 260 * lift, '#ffe7c4', .3 * lift) +
      woman(GX, GY - 20 * lift + Math.sin(u * 3) * 4 * lift, SC, { la: lerp(14, 50, lift), ra: lerp(14, 50, lift), look: 12 }, t);
  },
  love(u, D, t) { // close on the end of the letter: "Love, the Moon" and a little crescent; she holds it to her heart
    const [hx, hy] = handR(GIRL, GY, 75), hug = eo((u - .6) / .5);
    let s = moonDisc(WX, WY, 90, .76) + woman(GIRL, GY, SC, { la: lerp(75, 105, hug), ra: lerp(75, 105, hug), look: lerp(-10, 6, hug) }, t);
    s += letter(lerp(hx + 30, GIRL + 10, hug), lerp(hy + 40, GY + 130, hug), lerp(.9, .7, hug), ['...I\'ll find you lighter.', '', 'Love,', '   the Moon ☾'], cl(u / .9) * .999 + .001, lerp(-3, 0, hug));
    return s + aura(GIRL, GY + 130, 120 * hug, C.rose, .3 * hug);
  },
  cta(u, D, t) { // the letter rests on the windowsill under the moon; she looks up
    return moonDisc(WX, WY, 90, .76) + letter(640, 1360, .45, ['Dear you,', '', '', ''], 1, 4) + woman(GIRL, GY, SC, { la: 14, ra: 30, look: 14 }, t);
  },
};
