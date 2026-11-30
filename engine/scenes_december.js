// "Your sign in December 2026" — one scene library for 12 sign videos.
// Each dated beat = event icon (Venus / new moon / Sun / Cold Moon) + the life-area (house) scene it lands in for that sign.
var ELX = { fire: "#ff8f6a", earth: "#e7c98e", air: "#c4ccf4", water: "#9fd6e8" };
var ZG = {aries:"♈",taurus:"♉",gemini:"♊",cancer:"♋",leo:"♌",virgo:"♍",libra:"♎",scorpio:"♏",sagittarius:"♐",capricorn:"♑",aquarius:"♒",pisces:"♓"};
var ZE = {aries:"fire",leo:"fire",sagittarius:"fire",taurus:"earth",virgo:"earth",capricorn:"earth",gemini:"air",libra:"air",aquarius:"air",cancer:"water",scorpio:"water",pisces:"water"};
var EVY = 600;
function sigil(sign, x, y, r, op = 1) {
  y -= LIFT; const c = ELX[ZE[sign]];
  return `<g opacity="${op}" transform="translate(${x} ${y}) scale(${POP}) translate(${-x} ${-y})">
    <circle cx="${x}" cy="${y}" r="${r * 1.9}" fill="${c}" opacity=".18" filter="url(#blur20)"/>
    <circle cx="${x}" cy="${y}" r="${r}" fill="${C.sky1}" stroke="${C.gold}" stroke-width="${r * .06}" filter="url(#ppr)"/>
    <text x="${x}" y="${y + r * .06}" text-anchor="middle" dominant-baseline="central" font-family="DejaVu Sans" font-size="${r * 1.05}" fill="${c}" filter="url(#glow)">${ZG[sign]}</text></g>`;
}
function eventIcon(ev, t) {
  const x = 540, y = EVY;
  if (ev === 'venus') return planet('venus', x, y, 80, 1, t);
  if (ev === 'fullmoon') return planet('moon', x, y, 95, 1, t);
  const yy = y - LIFT;
  if (ev === 'sun') return `<g transform="translate(${x} ${yy}) scale(${POP}) translate(${-x} ${-yy})"><circle cx="${x}" cy="${yy}" r="200" fill="#ffb36a" opacity=".2" filter="url(#blur20)"/><circle cx="${x}" cy="${yy}" r="86" fill="#ffc94a"/><circle cx="${x}" cy="${yy}" r="62" fill="#ffe7a0"/></g>`;
  return `<g transform="translate(${x} ${yy}) scale(${POP}) translate(${-x} ${-yy})"><circle cx="${x}" cy="${yy}" r="170" fill="#c4ccf4" opacity=".14" filter="url(#blur20)"/><circle cx="${x}" cy="${yy}" r="86" fill="#1a1028"/><circle cx="${x}" cy="${yy}" r="86" fill="none" stroke="#fff6ea" stroke-width="5" opacity=".7"/><path d="M${x + 60},${yy - 62} A86,86 0 0 1 ${x + 60},${yy + 62}" stroke="#fff6ea" stroke-width="8" fill="none" opacity=".9"/></g>`;
}
var HS = {  // life-area scenes; all draw around the heroine at GX/GY
  1(u, t) { const sp = Math.sin(u * 3) * .5 + .5; return `<g filter="url(#ppr)"><ellipse cx="${GX + 200}" cy="${GY + 90}" rx="80" ry="120" fill="#c4ccf4" stroke="${C.gold}" stroke-width="8"/></g>` + star(GX + 230, GY + 40, 12, '#fff', .6 + .4 * sp) + woman(GX - 80, GY, SC, { la: 20, ra: 60, look: 4 }, t); },
  2(u, t) { const g = eo(u / 1); return `<circle cx="${GX + 10}" cy="${GY + 110}" r="${110 * g}" fill="${C.gold2}" opacity=".2" filter="url(#blur8)"/>` + heart(GX + 12, GY + 90, 1.5 * g, C.rose, g) + woman(GX, GY, SC, { la: 70, ra: 70, look: -6 }, t); },
  3(u, t) { const f = eio((u - .3) / 1.4), x = lerp(GX + 80, 900, f), y = lerp(GY + 80, GY - 120, f) - Math.sin(f * Math.PI) * 120; return `<path transform="translate(${x},${y}) rotate(${-15 + f * 20})" d="M-30,0 L30,-10 L-8,12Z M-8,12 L30,-10 L-2,24Z" fill="#fff6ea"/>` + man(880, GY + 30, SC * .9, { la: 10, ra: 40 * f + 10, look: 6 }, t, { flip: true }) + woman(GX - 140, GY, SC, { la: 20, ra: 140 * eo(u / .4) * (1 - f * .6), look: 6 }, t); },
  4(u, t) { return `<g filter="url(#ppr)"><path d="M620,${GY + 255} L620,${GY + 70} L790,${GY - 40} L960,${GY + 70} L960,${GY + 255}Z" fill="#5a3a62"/><rect x="660" y="${GY + 110}" width="70" height="60" fill="${C.gold2}"/><rect x="850" y="${GY + 110}" width="70" height="60" fill="${C.gold2}"/><rect x="760" y="${GY + 160}" width="60" height="95" fill="#ffd27a"/></g>` + heart(790, GY - 90 - (u * 40 % 40), 1, C.rose, .9) + woman(GX - 160 + eo(u / 2) * 60, GY, SC, { la: 30, ra: 30, look: 4 }, t); },
  5(u, t) { let s = ''; for (let k = 0; k < 6; k++) { const ph = (u * .7 + k / 6) % 1; s += heart(GX + (k - 2.5) * 50, GY + 20 - ph * 260, .9, C.rose, 1 - ph); } return s + woman(GX - 150, GY, SC, { la: 60 + Math.sin(u * 5) * 30, ra: 30, look: 6 }, t) + man(GX + 150, GY, SC, { la: 30, ra: 60 - Math.sin(u * 5) * 30, look: 6 }, t, { flip: true }); },
  6(u, t) { return `<g filter="url(#ppr)"><rect x="650" y="${GY + 190}" width="320" height="16" rx="6" fill="#7a4a5e"/><rect x="700" y="${GY + 116}" width="72" height="76" rx="12" fill="#fff6ea"/><rect x="870" y="${GY + 100}" width="40" height="92" rx="6" fill="#f5e0c8"/></g><path transform="translate(890,${GY + 96}) scale(${1 + .1 * Math.sin(u * 12)})" d="M0,-30 C9,-16 12,-5 7,4 C3,9 -3,9 -7,4 C-12,-5 -9,-16 0,-30Z" fill="#ffd27a" filter="url(#glow)"/>` + woman(GX - 120, GY, SC, { la: 115, ra: 115, look: -4 }, t); },
  7(u, t) { const h = eo(u / 1.2); return `<path d="M${GX - 120},${GY + 120} Q${GX},${GY + 60 - 30 * h} ${GX + 120},${GY + 120}" stroke="${C.gold}" stroke-width="4" fill="none" stroke-dasharray="${300 * h} 300" filter="url(#glow)"/>` + woman(GX - 150, GY, SC, { la: 10 + 60 * h, ra: 10, look: 4 }, t) + man(GX + 150, GY, SC, { la: 10, ra: 10 + 60 * h, look: 4 }, t, { flip: true }); },
  8(u, t) { const o = eb((u - .8) / .4); return `<g transform="translate(${GX + 190},${GY + 60})" filter="url(#ppr)"><path d="M-30,0 L-30,${-36 - o * 26} A30,30 0 0 1 30,${-36 - o * 26} L30,${-10 - o * 26}" fill="none" stroke="${C.gold}" stroke-width="11"/><rect x="-46" y="-4" width="92" height="78" rx="12" fill="${C.gold}"/><circle cx="0" cy="28" r="9" fill="${C.sky1}"/></g>` + (o > 0 ? `<circle cx="${GX + 190}" cy="${GY + 90}" r="${160 * cl(o)}" fill="${C.gold2}" opacity="${.25 * (1 - cl(o) * .5)}" filter="url(#blur8)"/>` : '') + woman(GX - 120, GY, SC, { la: 10, ra: 80, look: 4 }, t); },
  9(u, t) { const f = eio(u / 2.5), px = lerp(-60, 1140, f), py = lerp(980, 640, f) - LIFT; return `<path d="M-60,${980 - LIFT} Q540,${760 - LIFT} ${px},${py}" fill="none" stroke="#fff6ea" stroke-width="4" stroke-dasharray="4 14" opacity=".6"/><g transform="translate(${px},${py}) rotate(-14)"><path d="M-40,0 L36,-5 L46,0 L36,5Z M-6,-4 L-20,-30 L-9,-30 L12,-4Z M-6,4 L-20,30 L-9,30 L12,4Z" fill="#fff6ea"/></g>` + woman(GX - 40, GY, SC, { la: 25, ra: 120, look: 14 }, t); },
  10(u, t) { const n = Math.floor(cl(u / 2.2) * 5); let s = ''; for (let k = 0; k < n; k++) s += `<rect x="${280 + k * 95}" y="${GY + 255 - (k + 1) * 44}" width="96" height="${(k + 1) * 44}" fill="#4a3a5e" stroke="${C.gold}" stroke-opacity=".6" stroke-width="2" filter="url(#ppr)"/>`; const k = Math.max(0, n - 1); s += `<line x1="${280 + 4 * 95 + 80}" y1="${GY + 255 - 5 * 44}" x2="${280 + 4 * 95 + 80}" y2="${GY + 255 - 5 * 44 - 90}" stroke="#fff6ea" stroke-width="4"/><path d="M${280 + 4 * 95 + 80},${GY + 255 - 5 * 44 - 90} l46,13 l-46,13Z" fill="${C.rose}"/>`; return s + woman(280 + k * 95 + 48, GY + 255 - (n ? (k + 1) * 44 : 0) - 250 * SC * .8, SC * .8, { la: 14, ra: 120 * cl((n - 4)), look: 8 }, t); },
  11(u, t) { let s = ''; [GX - 320, GX + 160, GX + 330].forEach((x, i) => { s += (i % 2 ? woman(x, GY + 20, SC * .85, { la: 30, ra: 30 }, t + i) : man(x, GY + 20, SC * .85, { la: 30, ra: 30 }, t + i, { flip: i > 0 })); }); for (let k = 0; k < 5; k++) s += star(GX - 300 + k * 160, GY - 110 + Math.sin(u * 2 + k) * 14, 10, C.gold2, cl((u - k * .15) / .3)); return s + woman(GX - 80, GY, SC, { la: 40, ra: 40, look: 6 }, t); },
  12(u, t) { const br = .5 + .5 * Math.sin(u * 2); let s = `<g filter="url(#ppr)"><ellipse cx="${GX + 220}" cy="${GY - 40}" rx="120" ry="50" fill="#fff6ea" opacity=".85"/><ellipse cx="${GX + 300}" cy="${GY - 70}" rx="80" ry="40" fill="#fff6ea" opacity=".85"/></g>`; for (let k = 0; k < 3; k++) { const ph = (u * .5 + k / 3) % 1; s += `<text x="${GX + 40 + ph * 60}" y="${GY - 10 - ph * 140}" font-family="Cormorant" font-style="italic" font-size="${30 + k * 8}" fill="${C.gold2}" opacity="${1 - ph}">z</text>`; } return s + woman(GX - 40, GY, SC, { la: 115, ra: 115, look: -10 + br * 4 }, t); },
};
function beat(ev) { return function (u, D, t) { const sg = this; return eventIcon(ev, t) + HS[sg.house](u, t); }; }

var SCENES = {
  hook(u, D, t) { // big sign emblem + a December calendar page flips in
    const sg = TL.segments[0].sign, p = eb((u - .2) / .5);
    let s = sigil(sg, 540, 1120, 80, cl(u / .3));
    s += `<g transform="translate(860,${980 - LIFT}) rotate(8) scale(${p})" filter="url(#ppr)"><rect x="-80" y="-70" width="160" height="150" rx="10" fill="#fff6ea"/><rect x="-80" y="-70" width="160" height="44" rx="10" fill="${C.rose}"/><text y="-38" text-anchor="middle" font-family="Jost" font-size="22" letter-spacing="4" fill="#fff6ea">DEC</text><text y="50" text-anchor="middle" font-family="Cinzel" font-weight="600" font-size="60" fill="${C.sky2}">2026</text></g>`;
    return s + woman(GX - 230, GY, SC, { la: 20, ra: 20, look: 10 }, t);
  },
  word(u, D, t) { // the word for the month glows in the sky, she raises her arms
    const sg = TL.segments.find(x => x.id === 'word'), p = eb((u - .1) / .5);
    let s = `<g transform="translate(540,${820 - LIFT}) scale(${.6 + .4 * p})" opacity="${cl(u / .2)}"><text text-anchor="middle" font-family="Cinzel" font-weight="600" font-size="120" fill="${C.gold2}" filter="url(#glow)">${sg.word.toUpperCase()}</text></g>`;
    for (let k = 0; k < 10; k++) { const a = k / 10 * Math.PI * 2 + u; s += star(540 + Math.cos(a) * 330, 780 - LIFT + Math.sin(a) * 120, 8, C.gold2, .8); }
    return s + woman(GX, GY, SC, { la: 150, ra: 150, look: 14 }, t);
  },
  cta(u, D, t) {
    const sg = TL.segments[0].sign;
    let s = sigil(sg, 540, 640, 92, 1);
    s += `<g transform="translate(540,${900 - LIFT})" opacity="${eo((u - .5) / .5)}"><rect x="-120" y="-56" width="240" height="112" rx="28" fill="#fff6ea"/><path d="M-30,54 L-58,92 L4,54Z" fill="#fff6ea"/><text x="0" y="20" text-anchor="middle" font-family="DejaVu Sans" font-size="56" fill="${C.rose}">♡ 🌙</text></g>`;
    return s + woman(GX - 170, GY, SC, { la: 12, ra: 12, look: 8 }, t) + man(GX + 170, GY, SC, { la: 8, ra: 30, look: 8 }, t, { flip: true });
  },
};
['venus', 'newmoon', 'sun', 'fullmoon'].forEach(ev => { SCENES[ev] = function (u, D, t) { const sg = TL.segments.find(x => x.id === ev); return eventIcon(ev, t) + HS[sg.house](u, t); }; });
