// Scenes for "How each zodiac sign acts when they have a crush"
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
var bub = (x, y, w, txt, s = 1, fs = 34) => `<g transform="translate(${x},${y}) scale(${s})"><rect x="${-w / 2}" y="-40" width="${w}" height="80" rx="24" fill="#fff6ea"/><path d="M-10,38 L-26,64 L12,38Z" fill="#fff6ea"/><text y="12" text-anchor="middle" font-family="Cormorant" font-weight="600" font-size="${fs}" fill="${C.sky2}">${txt}</text></g>`;
var crushMan = (u, t, o = {}) => man(GX + (o.x ?? 240), GY, SC, { la: 10, ra: o.ra ?? 15, look: o.look ?? 4 }, t, { flip: true });

var SCENES = {
  hook(u, D, t) { // she peeks out from behind a column, a heart pounding
    let s = '';
    SIGNS12.forEach((k, i) => { const a = Math.PI * (1.08 + i / 11 * .84); s += sigil(k, 540 + Math.cos(a) * 370, 1290 + Math.sin(a) * 370, 34, cl((u - .3 - i * .08) / .2)); });
    const b = 1 + .15 * Math.abs(Math.sin(u * 7));
    s += `<g transform="translate(${GX - 40},${GY - 60}) scale(${b})">${heart(0, 0, 1.6, C.rose, cl((u - .6) / .3))}</g>`;
    return s + woman(GX, GY, SC, { la: 70, ra: 70, look: 4, lean: Math.sin(u * 2) * 4 }, t);
  },
  aries(u, D, t) { // walks right up and asks you out
    let s = sigil('aries', 540, ZY, 92);
    const w = eo(u / .9) * 300;
    s += bub(GX - 60 + w * .7, GY - 80, 260, 'dinner? ✦', eb((u - .9) / .4));
    return s + woman(GX - 320 + w, GY, SC, { la: 25, ra: 25 + 60 * eo((u - .8) / .3), look: 4, lean: 6 }, t) + crushMan(u, t, { x: 260, look: 4 + 6 * cl((u - 1.2) / .3) });
  },
  taurus(u, D, t) { // stares for months, says nothing: calendar pages flip behind
    let s = sigil('taurus', 540, ZY, 92);
    const pg = Math.floor(u * 4) % 6, m = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN'][pg];
    s += `<g transform="translate(830,${780 - LIFT})" filter="url(#ppr)"><rect x="-80" y="-60" width="160" height="140" rx="10" fill="#fff6ea"/><rect x="-80" y="-60" width="160" height="40" rx="10" fill="${C.rose}"/></g><text x="830" y="${838 - LIFT}" text-anchor="middle" font-family="Cinzel" font-weight="600" font-size="44" fill="${C.sky2}">${m}</text>`;
    s += `<g filter="url(#ppr)"><rect x="${GX - 330}" y="${GY - 60}" width="30" height="320" fill="#4a2c44"/><circle cx="${GX - 315}" cy="${GY - 90}" r="90" fill="#3c2a50"/></g>`;
    return s + woman(GX - 250, GY, SC, { la: 20, ra: 20, look: 2 }, t) + crushMan(u, t, { x: 200 });
  },
  gemini(u, D, t) { // talks to everyone except you
    let s = sigil('gemini', 540, ZY, 92);
    const sw = Math.floor(u / .5) % 3, xs = [GX - 330, GX - 130, GX + 70];
    s += bub(xs[sw] + 40, GY - 90, 120, '•••', 1);
    s += woman(GX - 330, GY, SC * .9, { la: 10, ra: 30, look: 4 }, t + 1) + man(GX + 70, GY, SC * .9, { la: 30, ra: 10, look: 4 }, t + 2);
    s += `<text x="${GX + 300}" y="${GY - 70}" text-anchor="middle" font-family="Cormorant" font-style="italic" font-size="40" fill="${C.gold2}" opacity="${cl((u - 1) / .4)}">…hi?</text>`;
    return s + woman(GX - 130, GY, SC, { la: 60 + Math.sin(u * 8) * 20, ra: 20, look: 4 }, t) + crushMan(u, t, { x: 300 });
  },
  cancer(u, D, t) { // already named your future kids: a dream bubble with a little family
    let s = sigil('cancer', 540, ZY, 92);
    const d = eb((u - .3) / .5);
    s += `<g transform="translate(${GX - 20},${GY - 190}) scale(${d})"><ellipse rx="190" ry="110" fill="#fff6ea" opacity=".95"/>`;
    s += `<g transform="translate(-90,-20) scale(.35)">${woman(0, 0, 1, { la: 30, ra: 10 }, t)}</g><g transform="translate(-20,-20) scale(.35)">${man(0, 0, 1, { la: 10, ra: 30 }, t)}</g>`;
    s += `<g transform="translate(50,30) scale(.22)">${woman(0, 0, 1, { la: 60, ra: 60 }, t)}</g><g transform="translate(100,30) scale(.22)">${man(0, 0, 1, { la: 60, ra: 60 }, t)}</g>`;
    s += `<text x="74" y="-30" text-anchor="middle" font-family="Cormorant" font-style="italic" font-size="30" fill="${C.sky2}">Luna &amp; Leo</text></g><circle cx="${GX - 60}" cy="${GY - 60}" r="14" fill="#fff6ea" opacity="${d}"/>`;
    return s + woman(GX - 120, GY, SC, { la: 110, ra: 110, look: 12 }, t) + crushMan(u, t, { x: 260 });
  },
  leo(u, D, t) { // shows off every time you walk by: a spotlight twirl
    let s = sigil('leo', 540, ZY, 92);
    const p = cl(u / (D * .9));
    s += `<path d="M${GX - 60},${300 - LIFT} L${GX - 240},${GY + 270} L${GX + 120},${GY + 270}Z" fill="${C.gold2}" opacity=".2" filter="url(#blur8)"/>`;
    for (let k = 0; k < 8; k++) s += star(GX - 60 + Math.cos(u * 4 + k) * 120, GY + 60 + Math.sin(u * 4 + k) * 70, 8, C.gold2, .9);
    return s + woman(GX - 60, GY, SC, { la: 150, ra: 150, lean: Math.sin(u * 10) * 8, look: 10 }, t, { flip: Math.sin(u * 10) > 0 }) + man(lerp(1180, GX + 260, eo(p * 1.6)), GY, SC, { la: 25, ra: 25, look: 4 }, t, { flip: true });
  },
  virgo(u, D, t) { // quiet research: a corkboard with pinned notes and red string
    let s = sigil('virgo', 540, ZY - 30, 84);
    const x0 = 560, y0 = 820 - LIFT, n = Math.floor(cl(u / (D * .8)) * 5);
    s += `<rect x="${x0}" y="${y0}" width="400" height="280" rx="10" fill="#b08a5e" filter="url(#ppr)"/>`;
    const pts = [[x0 + 70, y0 + 60], [x0 + 320, y0 + 70], [x0 + 200, y0 + 150], [x0 + 90, y0 + 220], [x0 + 320, y0 + 220]], lab = ['♡', '☕ oat', '♫', '9pm', '♊?'];
    for (let k = 0; k < n; k++) { const [x, y] = pts[k]; if (k > 0) s += `<line x1="${pts[k - 1][0]}" y1="${pts[k - 1][1]}" x2="${x}" y2="${y}" stroke="#e8475a" stroke-width="3"/>`; s += `<rect x="${x - 40}" y="${y - 26}" width="80" height="52" fill="#fff6ea" transform="rotate(${(k % 3 - 1) * 6} ${x} ${y})"/><text x="${x}" y="${y + 8}" text-anchor="middle" font-family="DejaVu Sans" font-size="20" fill="${C.sky2}">${lab[k]}</text><circle cx="${x}" cy="${y - 22}" r="6" fill="#e8475a"/>`; }
    return s + woman(GX - 230, GY, SC, { la: 95, ra: 15, look: 4 }, t);
  },
  libra(u, D, t) { // flirts with everyone, but means it with you
    let s = sigil('libra', 540, ZY, 92);
    [GX - 360, GX - 220, GX + 340].forEach((x, i) => { s += (i % 2 ? man(x, GY + 20, SC * .8, { la: 10, ra: 10 }, t + i) : woman(x, GY + 20, SC * .8, { la: 10, ra: 10 }, t + i)); s += heart(x, GY - 60 - ((u * 60 + i * 30) % 60), .7, C.rose, cl((u - .2 - i * .2) / .3)); });
    s += heart(GX + 120, GY - 110, 2.2 * eb((u - 1.2) / .5), C.gold, cl((u - 1.2) / .2));
    return s + woman(GX - 30, GY, SC, { la: 20, ra: 50, look: 6 }, t) + man(GX + 200, GY, SC, { la: 10, ra: 20, look: 6 }, t, { flip: true });
  },
  scorpio(u, D, t) { // acts cold, but knows your schedule
    let s = sigil('scorpio', 540, ZY, 92) + `<rect x="0" y="-400" width="1080" height="2800" fill="#9fd6e8" opacity=".08"/>`;
    const x0 = 600, y0 = 840 - LIFT, rows = ['8:10 coffee', '12:30 gym', '6:00 home', '9:45 online'];
    s += `<rect x="${x0}" y="${y0}" width="340" height="250" rx="12" fill="#fff6ea" filter="url(#ppr)"/>`;
    rows.forEach((r, k) => { const o = cl((u - .3 - k * .3) / .2); s += `<text x="${x0 + 30}" y="${y0 + 60 + k * 52}" font-family="Jost" font-size="30" fill="${C.sky2}" opacity="${o}">${r}</text><path d="M${x0 + 290},${y0 + 50 + k * 52} l8,10 l18,-20" stroke="#3aa37a" stroke-width="5" fill="none" opacity="${o}"/>`; });
    return s + woman(GX - 240, GY, SC, { la: 115, ra: 115, look: -4 }, t);
  },
  sagittarius(u, D, t) { // makes you laugh until you notice
    let s = sigil('sagittarius', 540, ZY, 92);
    for (let k = 0; k < 6; k++) { const ph = (u * .9 + k / 6) % 1; s += `<text x="${GX + 150 + (k % 2) * 50}" y="${GY - 20 - ph * 200}" font-family="Cormorant" font-style="italic" font-size="40" fill="${C.gold2}" opacity="${1 - ph}">ha</text>`; }
    const n = eb((u - 1.8) / .4);
    s += heart(GX + 240, GY - 60, 1.3 * n, C.rose, cl((u - 1.8) / .2));
    const b = Math.abs(Math.sin(u * 8));
    return s + woman(GX - 160, GY, SC, { la: 90 + b * 40, ra: 30, look: 6 }, t) + man(GX + 200, GY - b * 6, SC, { la: 10, ra: 70 + b * 30, look: 10, lean: b * 4 }, t, { flip: true });
  },
  capricorn(u, D, t) { // makes a five-year plan: a timeline fills year by year
    let s = sigil('capricorn', 200, ZY - 40, 76);
    const y = 860 - LIFT, x0 = 330;
    s += `<line x1="${x0}" y1="${y}" x2="${x0 + 680}" y2="${y}" stroke="${C.gold}" stroke-width="5"/>`;
    const lab = ['coffee', 'date', 'trip', 'home', 'ring'];
    for (let k = 0; k < 5; k++) { const o = eb((u - .2 - k * .32) / .35); if (o <= 0) continue; const x = x0 + k * 170;
      s += `<circle cx="${x}" cy="${y}" r="${18 * o}" fill="${C.sky1}" stroke="${C.gold}" stroke-width="4"/><text x="${x}" y="${y - 34}" text-anchor="middle" font-family="Jost" font-size="24" fill="${C.gold2}" opacity="${o}">Y${k + 1}</text><text x="${x}" y="${y + 52}" text-anchor="middle" font-family="Cormorant" font-style="italic" font-size="30" fill="#fff6ea" opacity="${o}">${lab[k]}</text>`; }
    return s + woman(GX - 50, GY + 30, SC * .9, { la: 95, ra: 15, look: 0 }, t);
  },
  aquarius(u, D, t) { // strange facts at midnight
    let s = sigil('aquarius', 540, ZY, 92) + planet('moon', 900, 460, 40, 1, t);
    s += `<g transform="translate(${GX - 110},${GY + 70})" filter="url(#ppr)"><rect x="-26" y="-46" width="52" height="92" rx="10" fill="#2a1f3a"/><rect x="-20" y="-38" width="40" height="72" rx="4" fill="#c4ccf4"/></g>`;
    s += bub(GX + 170, GY - 120, 420, 'octopuses have 3 hearts 🐙', eb((u - .5) / .4), 32);
    s += `<text x="${GX + 300}" y="${GY - 200}" font-family="Jost" font-size="24" fill="${C.gold2}" opacity="${cl((u - .5) / .3)}">12:03 AM</text>`;
    return s + woman(GX - 150, GY, SC, { la: 90, ra: 10, look: -6 }, t);
  },
  pisces(u, D, t) { // writes poems about you: a quill writes, hearts float off the page
    let s = sigil('pisces', 540, ZY, 92);
    s += `<g transform="translate(${GX + 170},${GY + 130})" filter="url(#ppr)"><rect x="-90" y="-60" width="180" height="120" rx="6" fill="#fff6ea"/></g>`;
    const n = Math.floor(cl(u / 1.4) * 4);
    for (let k = 0; k < n; k++) s += `<path d="M${GX + 100},${GY + 100 + k * 22} q20,-8 40,0 t40,0 t40,0" stroke="${C.sky2}" stroke-width="3" fill="none"/>`;
    s += `<g transform="translate(${GX + 240 + Math.sin(u * 8) * 10},${GY + 70 + n * 22}) rotate(-30)"><path d="M0,0 L10,-70 Q30,-80 14,-20Z" fill="#fff"/></g>`;
    for (let k = 0; k < 3; k++) { const ph = (u * .7 + k / 3) % 1; s += heart(GX + 170 + (k - 1) * 40, GY + 40 - ph * 180, .7, C.rose, 1 - ph); }
    return s + woman(GX - 60, GY, SC, { la: 85, ra: 20, look: -8 }, t);
  },
  cta(u, D, t) {
    let s = '';
    SIGNS12.forEach((k, i) => { const a = -Math.PI / 2 + i / 12 * Math.PI * 2; s += sigil(k, 540 + Math.cos(a) * 300, 720 + Math.sin(a) * 300, 36, cl((u - i * .05) / .2)); });
    s += `<g transform="translate(540,${720 - LIFT})" opacity="${eo((u - .7) / .5)}"><rect x="-150" y="-62" width="300" height="124" rx="28" fill="#fff6ea"/><path d="M-30,60 L-58,98 L4,60Z" fill="#fff6ea"/><text x="0" y="22" text-anchor="middle" font-family="DejaVu Sans" font-size="54">🙈💌</text></g>`;
    const h = eo((u - 1.2) / .8);
    return s + woman(GX - 170 + 40 * h, GY, SC, { la: 12 + 50 * h, ra: 12, look: 8 }, t) + man(GX + 170 - 40 * h, GY, SC, { la: 8, ra: 30 + 30 * h, look: 8 }, t, { flip: true });
  },
};
