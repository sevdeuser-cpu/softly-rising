// Scenes for "Why every full moon has a name" (traditional North American names popularized by the Old Farmer's Almanac)
var MY = 600;
function bigMoon(x, y, r, tint, op = 1) { y -= LIFT;
  return `<g opacity="${op}" transform="translate(${x} ${y}) scale(${POP}) translate(${-x} ${-y})"><circle cx="${x}" cy="${y}" r="${r * 2.2}" fill="${tint}" opacity=".2" filter="url(#blur20)"/>
    <circle cx="${x}" cy="${y}" r="${r}" fill="#f5efe3" filter="url(#ppr)"/><circle cx="${x}" cy="${y}" r="${r}" fill="${tint}" opacity=".35"/>
    <circle cx="${x - r * .3}" cy="${y - r * .2}" r="${r * .17}" fill="#c4b8a3" opacity=".45"/><circle cx="${x + r * .28}" cy="${y + r * .22}" r="${r * .24}" fill="#c4b8a3" opacity=".4"/><circle cx="${x + r * .1}" cy="${y - r * .45}" r="${r * .09}" fill="#c4b8a3" opacity=".4"/></g>`; }
var G = GY + 255;  // ground line (world coords)
var flower = (x, y, s, c) => { let o = `<g transform="translate(${x},${y}) scale(${s})"><rect x="-2" y="0" width="4" height="40" fill="#7d8c5e"/>`; for (let j = 0; j < 5; j++) o += `<ellipse cx="0" cy="-12" rx="9" ry="16" transform="rotate(${j * 72})" fill="${c}"/>`; return o + `<circle r="6" fill="${C.gold}"/></g>`; };

var SCENES = {
  hook(u, D, t) { // twelve small moons rise one after another in an arc
    let s = '';
    for (let k = 0; k < 12; k++) { const a = Math.PI * (1.08 + k / 11 * .84); s += bigMoon(540 + Math.cos(a) * 360, 1280 + Math.sin(a) * 360, 26, ['#c4ccf4', '#ffc79a', '#f5c3ba'][k % 3], cl((u - .3 - k * .1) / .2)); }
    return s + woman(GX, GY, SC, { look: 14, la: 20, ra: 20 }, t);
  },
  jan(u, D, t) { // wolf howling on a ridge
    let s = bigMoon(540, MY, 130, '#c4ccf4');
    const h = eo((u - .3) / .5);
    s += `<g transform="translate(760,${G - 10}) scale(1.3)" filter="url(#ppr)"><path d="M-70,0 L-60,-50 Q-40,-70 0,-62 L30,-${80 + 20 * h} L42,-${96 + 26 * h} L48,-${80 + 20 * h} L60,-${70 + 18 * h} L44,-46 L40,0 L28,0 L26,-30 L-40,-30 L-44,0Z" fill="#2a1d30"/><path d="M-60,-46 Q-100,-60 -110,-20" stroke="#2a1d30" stroke-width="12" fill="none" stroke-linecap="round"/></g>`;
    for (let k = 0; k < 3; k++) { const ph = (u * .8 + k / 3) % 1; s += `<path d="M${830 + ph * 60},${G - 170 - ph * 80} q20,-10 10,-30" stroke="#c4ccf4" stroke-width="4" fill="none" opacity="${(1 - ph) * h}"/>`; }
    return s + woman(GX - 220, GY, SC * .9, { la: 20, ra: 20, look: 10 }, t);
  },
  feb(u, D, t) { // heaviest snows
    let s = bigMoon(540, MY, 130, '#e8fbff');
    for (let k = 0; k < 120; k++) { const sp = 80 + rnd(k) * 120, x = (rnd(k + 3) * 1100 + Math.sin(t + k) * 25) % 1100, y = ((rnd(k + 7) * 2000 + t * sp) % 2000) - 100 - LIFT; s += `<circle cx="${x}" cy="${y}" r="${3 + rnd(k + 11) * 4}" fill="#fff" opacity=".8"/>`; }
    s += `<path d="M0,${G - 10} Q300,${G - 50} 540,${G - 20} T1080,${G - 30} L1080,${G + 1400} L0,${G + 1400}Z" fill="#cfc8e8" opacity="${.18 + .27 * cl(u / 2.5)}" filter="url(#ppr)"/>`;
    return s + woman(GX, GY, SC, { la: 110, ra: 110, look: 6 }, t);
  },
  mar(u, D, t) { // the ground softens: a cross-section of soil, a worm wriggles up, sprouts appear
    let s = bigMoon(540, MY, 120, '#ffd9b8');
    s += `<rect x="0" y="${G}" width="1080" height="1400" fill="#4a2c38"/>`;
    const p = eio((u - .2) / 1.8), y = lerp(G + 260, G + 20, p);
    s += `<path d="M560,${y + 60} q-18,-15 0,-30 q18,-15 0,-30" stroke="#f5a3a0" stroke-width="16" fill="none" stroke-linecap="round" transform="rotate(${Math.sin(u * 6) * 8} 560 ${y})"/>`;
    for (let k = 0; k < 5; k++) { const g = eo((u - .5 - k * .2) / .6); s += `<path d="M${200 + k * 170},${G} q-6,${-30 * g} 0,${-50 * g}" stroke="#8a9a6a" stroke-width="5" fill="none"/><ellipse cx="${200 + k * 170 + 10 * g}" cy="${G - 46 * g}" rx="${10 * g}" ry="${5 * g}" fill="#a8c46a"/>`; }
    return s + woman(GX - 240, GY, SC * .9, { la: 20, ra: 40, look: -6 }, t);
  },
  apr(u, D, t) { // pink wildflowers (moss phlox) spread across the hill
    let s = bigMoon(540, MY, 130, '#f5c3ba');
    for (let k = 0; k < 16; k++) { const p = eb((u - .1 - k * .08) / .4); if (p > 0) s += flower(80 + (k * 67) % 960, G - 10 + (k % 3) * 18, .8 * p, ['#f5a3c0', '#ffc3d6', '#e889ad'][k % 3]); }
    return s + woman(GX, GY, SC, { la: 40, ra: 40, look: 8 }, t);
  },
  may(u, D, t) { // everything blooms: tall flowers grow around her
    let s = bigMoon(540, MY, 130, '#ffe7c4');
    for (let k = 0; k < 9; k++) { const p = eb((u - .1 - k * .12) / .5); if (p > 0) s += flower(120 + k * 105, G - 20 - (k % 2) * 40, 1.5 * p, ['#fff6ea', C.rose, C.gold, '#c4b5ff'][k % 4]); }
    return s + woman(GX, GY, SC, { la: 130, ra: 130, look: 12 }, t);
  },
  jun(u, D, t) { // strawberry harvest: a basket fills
    let s = bigMoon(540, MY, 130, '#ffb3b3');
    const berry = (x, y, k) => `<g transform="translate(${x},${y}) scale(${k})"><path d="M0,18 C-16,8 -16,-10 0,-12 C16,-10 16,8 0,18Z" fill="#e8475a"/><path d="M-8,-12 L0,-18 L8,-12 L0,-8Z" fill="#7d8c5e"/></g>`;
    s += `<path d="M${GX + 60},${G - 70} Q${GX + 150},${G - 160} ${GX + 240},${G - 70}" fill="none" stroke="#b08a5e" stroke-width="7"/><path d="M${GX + 50},${G - 70} L${GX + 250},${G - 70} L${GX + 220},${G}L${GX + 80},${G}Z" fill="#b08a5e" filter="url(#ppr)"/>`;
    const n = Math.floor(cl(u / 2.2) * 7);
    for (let k = 0; k < n; k++) s += berry(GX + 90 + (k % 4) * 38, G - 84 - Math.floor(k / 4) * 22, 1.3);
    return s + woman(GX - 120, GY, SC, { la: 70, ra: 20, look: -6 }, t);
  },
  jul(u, D, t) { // a buck with new antlers
    let s = bigMoon(540, MY, 130, '#ffe7c4');
    const g = eo((u - .3) / .8);
    s += `<g transform="translate(760,${G}) scale(1.4)" filter="url(#ppr)"><ellipse cx="0" cy="-70" rx="60" ry="30" fill="#8a5a3e"/><rect x="-46" y="-50" width="10" height="50" fill="#7a4a2e"/><rect x="36" y="-50" width="10" height="50" fill="#7a4a2e"/><rect x="-26" y="-50" width="10" height="50" fill="#7a4a2e"/><rect x="18" y="-50" width="10" height="50" fill="#7a4a2e"/>
      <path d="M44,-86 L66,-120 L84,-114 L70,-84Z" fill="#8a5a3e"/><g stroke="#e8d8b8" stroke-width="5" fill="none" stroke-linecap="round" stroke-dasharray="${80 * g} 80"><path d="M68,-118 l-10,-40 M62,-140 l-14,-6 M76,-118 l14,-38 M86,-142 l12,-4"/></g></g>`;
    return s + woman(GX - 230, GY, SC * .9, { la: 20, ra: 70, look: 4 }, t);
  },
  aug(u, D, t) { // a great-lake fish leaps
    let s = bigMoon(540, MY, 130, '#c4e4f4');
    s += `<rect x="0" y="${G - 30}" width="1080" height="1400" fill="#3f4f7a" opacity=".9"/>`;
    for (let k = 0; k < 5; k++) s += `<rect x="${540 - (110 - k * 20)}" y="${G - 14 + k * 18}" width="${(110 - k * 20) * 2}" height="4" rx="2" fill="#fff6ea" opacity="${.5 - k * .08}"/>`;
    const j = cl((u - .4) / 1.4), fx = lerp(420, 700, j), fy = G - 30 - Math.sin(j * Math.PI) * 220;
    if (j > 0 && j < 1) s += `<g transform="translate(${fx},${fy}) rotate(${-40 + j * 80})"><path d="M-50,0 Q0,-26 50,0 Q0,26 -50,0Z" fill="#9aa8b8"/><path d="M-50,0 L-74,-18 L-74,18Z" fill="#9aa8b8"/></g>`;
    if (j > .95) s += `<ellipse cx="700" cy="${G - 26}" rx="${80 * cl((u - 1.8) / .6) + 10}" ry="12" fill="none" stroke="#fff6ea" stroke-width="3" opacity="${1 - cl((u - 1.8) / .8)}"/>`;
    return s;
  },
  sep(u, D, t) { // the harvest moon glows orange over sheaves of grain
    let s = bigMoon(540, MY + 80, 160, '#ffb36a');
    for (let k = 0; k < 6; k++) { const x = 120 + k * 170, sw = Math.sin(u * 2 + k) * 6; s += `<g transform="translate(${x},${G}) rotate(${sw})" filter="url(#ppr)"><path d="M-30,0 L0,-140 L30,0Z" fill="#e7c98e"/><rect x="-30" y="-70" width="60" height="10" fill="#c99a5c"/></g>`; }
    return s + woman(GX + 30, GY, SC * .9, { la: 30, ra: 30, look: 12 }, t);
  },
  oct(u, D, t) { // before winter comes: autumn trees, leaves blow across the moon
    let s = bigMoon(540, MY, 130, '#ffc79a');
    s += `<g filter="url(#ppr)"><rect x="150" y="${G - 220}" width="26" height="220" fill="#4a2c38"/><circle cx="163" cy="${G - 250}" r="90" fill="#c4577f"/><rect x="880" y="${G - 200}" width="24" height="200" fill="#4a2c38"/><circle cx="892" cy="${G - 230}" r="80" fill="#e8794f"/></g>`;
    for (let k = 0; k < 12; k++) { const ph = (u * .5 + k / 12) % 1, x = ph * 1180 - 50, y = 700 - LIFT + Math.sin(ph * 8 + k) * 80 + k * 30; s += `<ellipse cx="${x}" cy="${y}" rx="12" ry="6" transform="rotate(${ph * 600} ${x} ${y})" fill="${['#e8794f', '#c4577f', '#e7c98e'][k % 3]}"/>`; }
    return s + woman(GX, GY, SC, { la: 20, ra: 50, look: 6 }, t);
  },
  nov(u, D, t) { // beavers build: logs stack into a dam across the stream
    let s = bigMoon(540, MY, 130, '#e7c98e');
    s += `<rect x="0" y="${G - 20}" width="1080" height="1400" fill="#3f4f7a" opacity=".85"/>`;
    const n = Math.floor(cl(u / 2.3) * 8);
    for (let k = 0; k < n; k++) s += `<rect x="${330 + (k % 4) * 100}" y="${G - 40 - Math.floor(k / 4) * 30}" width="110" height="26" rx="13" fill="#7a4a2e" stroke="#5e3420" stroke-width="3" filter="url(#ppr)"/>`;
    s += `<g transform="translate(${760 + Math.sin(u * 3) * 10},${G - 60})" filter="url(#ppr)"><ellipse rx="56" ry="36" fill="#8a5a3e"/><circle cx="48" cy="-22" r="22" fill="#8a5a3e"/><ellipse cx="-66" cy="14" rx="34" ry="12" fill="#5e3420"/><circle cx="56" cy="-28" r="3" fill="#1a0a18"/></g>`;
    return s;
  },
  dec(u, D, t) { // cold moon on the longest nights: frost crystals and her breath in the air
    let s = `<rect x="0" y="-400" width="1080" height="2800" fill="#0c0618" opacity=".25"/>` + bigMoon(540, MY, 140, '#e8fbff');
    for (let k = 0; k < 6; k++) { const x = 160 + k * 150, y = 900 - LIFT + (k % 2) * 80, sz = 30 * eb((u - .2 - k * .15) / .5); if (sz <= 0) continue; let g = ''; for (let j = 0; j < 3; j++) g += `<line x1="${-sz}" y1="0" x2="${sz}" y2="0" transform="rotate(${j * 60})" stroke="#e8fbff" stroke-width="4" stroke-linecap="round"/>`; s += `<g transform="translate(${x},${y}) rotate(${u * 15})" filter="url(#glow)">${g}</g>`; }
    const ph = (u * .7) % 1;
    s += `<circle cx="${GX + 40 + ph * 50}" cy="${GY + 20 - ph * 40}" r="${10 + ph * 26}" fill="#fff" opacity="${.4 * (1 - ph)}" filter="url(#blur8)"/>`;
    return s + woman(GX, GY, SC, { la: 115, ra: 115, look: 8 }, t);
  },
  cta(u, D, t) {
    let s = '';
    const M = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
    M.forEach((m, i) => { const a = -Math.PI / 2 + i / 12 * Math.PI * 2, x = 540 + Math.cos(a) * 300, y = 720 + Math.sin(a) * 300;
      s += bigMoon(x, y, 30, ['#c4ccf4', '#ffc79a', '#f5c3ba'][i % 3], cl((u - i * .05) / .2)) + `<text x="${x}" y="${y - LIFT + 52}" text-anchor="middle" font-family="Jost" font-size="20" letter-spacing="3" fill="${C.gold2}" opacity="${cl((u - i * .05) / .2)}">${m}</text>`; });
    s += `<g transform="translate(540,${720 - LIFT})" opacity="${eo((u - .7) / .5)}"><rect x="-160" y="-62" width="320" height="124" rx="28" fill="#fff6ea"/><path d="M-30,60 L-58,98 L4,60Z" fill="#fff6ea"/><text x="0" y="16" text-anchor="middle" font-family="Cormorant" font-weight="600" font-size="46" fill="${C.sky2}">Flower Moon ✿</text></g>`;
    return s + woman(GX - 170, GY, SC, { la: 12, ra: 12, look: 10 }, t) + man(GX + 170, GY, SC, { la: 8, ra: 30, look: 8 }, t, { flip: true });
  },
};
