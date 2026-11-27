// Scenes for "How each zodiac sign acts when they have a crush" — original framing; each sign acts out its crush move.
var EL = { fire: ["#ffd2a8", "#ff8f6a", "#c4462e"], earth: ["#fff0cc", "#e7c98e", "#9c7a44"], air: ["#f2f4ff", "#c4ccf4", "#7a84c4"], water: ["#e8fbff", "#9fd6e8", "#4f8fb0"] };
var SIGNS = ["aries","taurus","gemini","cancer","leo","virgo","libra","scorpio","sagittarius","capricorn","aquarius","pisces"];
var SG = {aries:"♈",taurus:"♉",gemini:"♊",cancer:"♋",leo:"♌",virgo:"♍",libra:"♎",scorpio:"♏",sagittarius:"♐",capricorn:"♑",aquarius:"♒",pisces:"♓"};
var ELOF = {aries:"fire",leo:"fire",sagittarius:"fire",taurus:"earth",virgo:"earth",capricorn:"earth",gemini:"air",libra:"air",aquarius:"air",cancer:"water",scorpio:"water",pisces:"water"};
var EY = 610;
var handR = (x, y, a, sc = SC) => [x + (-13 + 53 * Math.sin(a * Math.PI / 180)) * sc, y + (62 + 53 * Math.cos(a * Math.PI / 180)) * sc];
function emblem(sign, x, y, r, op = 1, pop = POP) {
  y -= LIFT; const [a, b] = EL[ELOF[sign]];
  return `<g opacity="${op}" transform="translate(${x} ${y}) scale(${pop})"><circle r="${r * 2}" fill="${b}" opacity=".2" filter="url(#blur20)"/>
    <circle r="${r}" fill="${C.sky1}" stroke="${C.gold}" stroke-width="${r * .06}" filter="url(#ppr)"/><circle r="${r * .84}" fill="none" stroke="${b}" stroke-width="2" opacity=".6"/>
    <text y="${r * .06}" text-anchor="middle" dominant-baseline="central" font-family="DejaVu Sans" font-size="${r * 1.05}" fill="${a}" filter="url(#glow)">${SG[sign]}</text></g>`;
}
var glowDot = (x, y, r, col, op = 1) => `<circle cx="${x}" cy="${y}" r="${r * 3}" fill="${col}" opacity="${.18 * op}" filter="url(#blur8)"/><circle cx="${x}" cy="${y}" r="${r}" fill="${col}" opacity="${op}"/>`;
var aura = (x, y, r, col, op) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${col}" opacity="${op}" filter="url(#blur20)"/>`;
var txt = (x, y, size, s, col, op = 1, fam = 'Cormorant', extra = '') => `<text x="${x}" y="${y}" text-anchor="middle" font-family="${fam}" font-size="${size}" fill="${col}" opacity="${op}" ${extra}>${s}</text>`;
var bubble = (x, y, s, inner, op = 1, w = 120, tail = -1) => `<g transform="translate(${x},${y}) scale(${s})" opacity="${op}" filter="url(#ppr)"><rect x="${-w / 2}" y="-38" width="${w}" height="76" rx="24" fill="${C.cream}"/><path d="M${tail * 12},36 L${tail * 30},62 L${tail * -8},36Z" fill="${C.cream}"/>${inner}</g>`;
var phone = (x, y, s, inner, rot = 0) => `<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})" filter="url(#ppr)"><rect x="-70" y="-125" width="140" height="250" rx="22" fill="#2f1d36"/><rect x="-60" y="-110" width="120" height="220" rx="12" fill="${C.cream}"/>${inner}</g>`;
var rose = (x, y, s) => `<g transform="translate(${x},${y}) scale(${s})"><line x1="0" y1="0" x2="0" y2="60" stroke="#6e9a62" stroke-width="4"/><circle cy="-4" r="13" fill="#e9786a"/><circle cx="-5" cy="-7" r="8" fill="#f49f86"/></g>`;
var blush = (x, y, op) => `<ellipse cx="${x - 14}" cy="${y + 8}" rx="8" ry="5" fill="#ff8f7a" opacity="${op}"/><ellipse cx="${x + 14}" cy="${y + 8}" rx="8" ry="5" fill="#ff8f7a" opacity="${op}"/>`;

var SCENES = {
  hook(u, D, t) { // she peeks at him from behind a heart-shaped cloud of tiny hearts
    let s = '';
    for (let k = 0; k < 14; k++) { const ph = (u * .5 + k / 14) % 1; s += heart(GX - 60 + (rnd(k) - .5) * 300 + Math.sin(ph * 6 + k) * 20, GY + 200 - ph * 400, .6 + rnd(k + 3) * .8, k % 3 ? C.rose : '#ffb3c6', Math.sin(ph * Math.PI)); }
    const peek = eo((u - .8) / .5);
    return s + man(GX + 220, GY, SC, { la: 12, ra: 20, look: 4 }, t, { flip: true }) + woman(GX - 230 + 40 * peek, GY, SC, { la: 12, ra: 60, look: 4, lean: 6 * peek }, t) + blush(GX - 230 + 40 * peek, GY + 46, .8 * peek);
  },
  aries(u, D, t) { // walks straight up with a rose: "today?" — done in one move
    let s = emblem('aries', 540, EY, 92);
    const w = eio(u / 1.0), x = lerp(GX - 420, GX - 90, w), [hx, hy] = handR(x, GY, 90), b = eb((u - 2.0) / .4);
    s += man(GX + 190, GY, SC, { la: 12, ra: 12, look: 4 + 8 * b }, t, { flip: true }) + woman(x, GY - Math.abs(Math.sin(u * 10)) * 6 * (1 - w), SC, { la: 20, ra: lerp(30, 90, w), lean: 6 * (1 - w) }, t);
    return s + rose(hx + 8, hy - 30, 1.4) + (b > 0 ? bubble(GX - 120, GY - 150, b, txt(0, 12, 38, 'today?', C.sky2, 1, 'Cormorant', 'font-style="italic" font-weight="600"'), 1, 150, 1) : '');
  },
  taurus(u, D, t) { // she keeps handing him snacks: a growing stack in his arms
    let s = emblem('taurus', 540, EY, 92);
    const n = Math.min(5, Math.floor(u / .45)), give = (u % .45) / .45;
    s += woman(GX - 180, GY, SC, { la: 12, ra: 60 + 30 * Math.sin(give * Math.PI) }, t) + man(GX + 170, GY, SC, { la: 70, ra: 70, look: -6 }, t, { flip: true });
    const items = [(x, y) => `<rect x="${x - 34}" y="${y - 22}" width="68" height="44" rx="10" fill="#e7c98e"/><rect x="${x - 34}" y="${y - 22}" width="68" height="14" rx="7" fill="#c98a5a"/>`, (x, y) => `<circle cx="${x}" cy="${y}" r="26" fill="#d98a5a"/><circle cx="${x - 8}" cy="${y - 6}" r="4" fill="#5e3550"/><circle cx="${x + 8}" cy="${y + 4}" r="4" fill="#5e3550"/>`,
      (x, y) => `<path d="M${x - 30},${y + 20} L${x},${y - 30} L${x + 30},${y + 20}Z" fill="#ffe0a8"/><path d="M${x - 30},${y + 20} L${x + 30},${y + 20}" stroke="#c98a5a" stroke-width="6"/>`, (x, y) => `<rect x="${x - 20}" y="${y - 30}" width="40" height="60" rx="8" fill="${C.rose}"/><rect x="${x - 20}" y="${y - 14}" width="40" height="16" fill="#fff6ea"/>`, (x, y) => `<ellipse cx="${x}" cy="${y}" rx="34" ry="20" fill="#f6e3c6"/><ellipse cx="${x}" cy="${y - 6}" rx="26" ry="10" fill="#ff8f6a"/>`];
    for (let k = 0; k < n; k++) s += `<g filter="url(#ppr)">${items[k](GX + 170, GY + 130 - k * 46)}</g>`;
    return s + blush(GX + 170, GY + 46, .3 + .1 * n);
  },
  gemini(u, D, t) { // his phone buzzes non-stop; the unread counter races into the hundreds
    let s = emblem('gemini', 540, EY, 92);
    const cnt = Math.floor(Math.pow(cl(u / 2.4), 1.6) * 104), sh = Math.sin(u * 60) * 3;
    s += woman(GX - 230, GY, SC, { la: 12, ra: 80 + Math.sin(u * 20) * 10, look: -4 }, t) + man(GX + 220, GY, SC, { la: 12, ra: 70, look: -8 }, t, { flip: true });
    let inner = ''; for (let k = 0; k < 5; k++) inner += `<rect x="${k % 2 ? -50 : -10}" y="${-90 + k * 36}" width="${k % 2 ? 80 : 60}" height="24" rx="12" fill="${k % 2 ? '#e4dcef' : C.hz2}"/>`;
    inner += `<circle cx="50" cy="-104" r="30" fill="${C.rose}"/>` + txt(50, -94, 28, cnt, '#fff', 1, 'Jost');
    s += phone(GX + 150 + sh, GY + 30, .7, inner, sh);
    for (let k = 0; k < 6; k++) { const ph = (u * 1.6 + k / 6) % 1; s += `<path d="M${GX + 100 - ph * 80},${GY - 60 - ph * 60} l-12,-6 M${GX + 210 + ph * 80},${GY - 60 - ph * 60} l12,-6" stroke="${C.gold2}" stroke-width="4" opacity="${1 - ph}"/>`; }
    return s;
  },
  cancer(u, D, t) { // she hands him exactly the coffee he likes, his name written on the cup with a heart
    let s = emblem('cancer', 540, EY, 92);
    const slide = eio((u - .4) / .8), wow = eb((u - 1.4) / .4), cx = lerp(GX - 120, GX + 80, slide);
    s += woman(GX - 220, GY, SC, { la: 12, ra: lerp(70, 85, slide) }, t) + man(GX + 210, GY, SC, { la: lerp(12, 70, wow), ra: 12, look: 6 }, t, { flip: true });
    s += `<g transform="translate(${cx},${GY + 140})" filter="url(#ppr)"><path d="M-30,-44 L30,-44 L24,40 L-24,40Z" fill="#fff6ea"/><rect x="-34" y="-56" width="68" height="14" rx="6" fill="${C.rose}"/><rect x="-28" y="-10" width="56" height="26" fill="#c98a5a"/></g>` +
      `<g transform="translate(${cx},${GY + 140})">${heart(0, -34, .9, C.rose)}</g>`;
    if (wow > 0) for (let k = 0; k < 5; k++) { const a = -Math.PI / 2 + (k - 2) * .4; s += `<line x1="${GX + 210 + Math.cos(a) * 60}" y1="${GY + 40 + Math.sin(a) * 60}" x2="${GX + 210 + Math.cos(a) * (60 + 30 * wow)}" y2="${GY + 40 + Math.sin(a) * (60 + 30 * wow)}" stroke="${C.gold2}" stroke-width="4" stroke-linecap="round"/>`; }
    return s;
  },
  leo(u, D, t) { // the moment the crush looks over: spotlight on, hair flip, sparkles, slow-mo strut
    let s = emblem('leo', 540, EY, 92);
    const on = eo((u - .4) / .4), x = lerp(GX - 220, GX - 60, eio((u - .5) / 1.8));
    s += `<path d="M${x},500 L${x - 200},${GY + 440} L${x + 200},${GY + 440}Z" fill="#fff6d8" opacity="${.22 * on}" filter="url(#blur8)"/>` + aura(x, GY + 200, 200 * on, '#f6d49a', .3 * on);
    for (let k = 0; k < 10; k++) { const a = k / 10 * Math.PI * 2 + u * 2; s += star(x + Math.cos(a) * 150, GY + 170 + Math.sin(a) * 210, 7 * on, C.gold2, on); }
    return s + woman(x, GY, SC, { la: 12 + 20 * Math.sin(u * 3), ra: lerp(12, 160, eb((u - .7) / .4)) * (1 - eo((u - 1.4) / .4)) + 12, look: 12 * on, lean: -3 * on }, t) + man(GX + 250, GY, SC, { la: 12, ra: 12, look: 6 }, t, { flip: true });
  },
  virgo(u, D, t) { // typing… delete… typing… the clock spins; finally just "hey"
    let s = emblem('virgo', 540, EY, 92);
    const cyc = Math.floor(u / .55), ph = (u % .55) / .55, final = u > 2.0;
    const drafts = ['Hey! I was just thinking', 'Hi, so I saw this', 'Hello :) hope your day', 'hey'];
    const d = final ? 'hey' : drafts[cyc % 3], shown = final ? 'hey' : d.slice(0, Math.floor(d.length * (ph < .7 ? ph / .7 : 1 - (ph - .7) / .3)));
    let inner = `<rect x="-54" y="40" width="108" height="40" rx="12" fill="#efe6f6"/>` + `<text x="-48" y="66" font-family="Jost" font-size="14" fill="${C.sky1}">${shown}${Math.floor(u * 4) % 2 ? '|' : ''}</text>`;
    if (final) inner += `<rect x="-6" y="-20" width="52" height="30" rx="12" fill="${C.hz2}"/>` + txt(20, 0, 16, 'hey', C.sky1, 1, 'Jost');
    s += woman(GX - 120, GY, SC, { la: 70, ra: 70, look: -10 }, t) + phone(GX - 30, GY + 80, .9, inner);
    s += `<g transform="translate(${GX + 230},${GY - 90})" filter="url(#ppr)"><circle r="54" fill="${C.cream}"/><line x1="0" y1="0" x2="0" y2="-38" stroke="${C.sky2}" stroke-width="5" stroke-linecap="round" transform="rotate(${u * 720})"/><line x1="0" y1="0" x2="26" y2="0" stroke="${C.sky2}" stroke-width="5" stroke-linecap="round" transform="rotate(${u * 60})"/></g>`;
    return s;
  },
  libra(u, D, t) { // she charms a crowd of friends with hearts flying everywhere… and walks right past the crush
    let s = emblem('libra', 540, EY, 92);
    const pass = eio((u - .9) / 1.2), x = lerp(GX - 200, GX + 40, pass);
    s += person(GX - 330, GY + 20, SC * .9, { la: 12, ra: 60, look: 4 }, t, { who: 'mira' }) + person(GX - 40, GY + 30, SC * .88, { la: 50, ra: 12, look: 4 }, t, { who: 'kai', flip: true });
    for (let k = 0; k < 8; k++) { const ph = (u * .8 + k / 8) % 1; s += heart(x + (rnd(k) - .5) * 260, GY + 100 - ph * 260, .7, C.rose, Math.sin(ph * Math.PI)); }
    s += woman(x, GY, SC, { la: 40 + 20 * Math.sin(u * 4), ra: 40 + 20 * Math.cos(u * 4), look: 4 }, t);
    const shy = eo((u - 1.9) / .4);
    return s + man(GX + 280, GY, SC, { la: 12, ra: 12, look: -6 * shy }, t, { flip: true }) + blush(GX + 280, GY + 46, .6 * shy);
  },
  scorpio(u, D, t) { // she stares… he looks up… instant head-turn, pretending to read a book
    let s = emblem('scorpio', 540, EY, 92);
    const caught = u > 1.4, look = caught ? lerp(12, -20, eo((u - 1.4) / .2)) : 6, [hx, hy] = handR(GX - 220, GY, 75);
    if (!caught) for (let k = 0; k < 3; k++) { const ph = (u * 1.5 + k / 3) % 1; s += `<line x1="${GX - 180 + ph * 300}" y1="${GY + 46}" x2="${GX - 160 + ph * 300}" y2="${GY + 46}" stroke="${C.gold2}" stroke-width="3" opacity="${.7 * Math.sin(ph * Math.PI)}"/>`; }
    s += woman(GX - 220, GY, SC, { la: 75, ra: 75, look }, t, { flip: caught });
    s += `<g filter="url(#ppr)"><path d="M${hx - 70},${hy - 30} L${hx},${hy - 20} L${hx},${hy + 40} L${hx - 70},${hy + 30}Z" fill="#f1e2cb"/><path d="M${hx},${hy - 20} L${hx + 70},${hy - 30} L${hx + 70},${hy + 30} L${hx},${hy + 40}Z" fill="${C.cream}"/></g>`;
    return s + man(GX + 230, GY, SC, { la: 12, ra: 12, look: caught ? 10 : -4 }, t, { flip: true }) + (caught ? txt(GX - 220, GY - 120, 60, '!', C.gold2, eb((u - 1.4) / .3), 'Cinzel') : '');
  },
  sagittarius(u, D, t) { // a joke lands: he folds over laughing, little "ha"s and tears of laughter fly
    let s = emblem('sagittarius', 540, EY, 92);
    const laugh = eo((u - 1.5) / .4), bob = Math.abs(Math.sin(u * 14)) * 6 * laugh;
    s += woman(GX - 210, GY, SC, { la: 60 + 30 * Math.sin(u * 8), ra: 50, look: 6 }, t) + man(GX + 200, GY + bob, SC, { la: 50 * laugh + 12, ra: 50 * laugh + 12, lean: 12 * laugh, look: -10 * laugh }, t, { flip: true });
    for (let k = 0; k < 5; k++) { const q = cl((u - 1.6 - k * .22) / .9); if (q > 0 && q < 1) s += txt(GX + 160 + k * 30, GY - 20 - q * 160, 40 + k * 6, 'ha', C.gold2, 1 - q, 'Cormorant', 'font-style="italic" font-weight="600"'); }
    for (let k = 0; k < 2; k++) { const q = cl((u - 2.0 - k * .3) / .5); if (q > 0 && q < 1) s += `<path transform="translate(${GX + 200 + (k ? 18 : -18) + (k ? 1 : -1) * q * 50},${GY + 40 + q * 30})" d="M0,-8 C5,0 6,4 0,9 C-6,4 -5,0 0,-8Z" fill="#9fd6e8"/>`; }
    return s;
  },
  capricorn(u, D, t) { // quietly drawing a five-year plan: a timeline with a home, a dog, a ring
    let s = emblem('capricorn', 540, EY, 92);
    const L = 700, d = eio((u - .3) / 1.6), x0 = 200, y0 = GY + 60;
    s += `<g filter="url(#ppr)"><rect x="${x0 - 30}" y="${y0 - 120}" width="${L + 60}" height="220" rx="16" fill="${C.cream}"/></g><line x1="${x0}" y1="${y0}" x2="${x0 + L * d}" y2="${y0}" stroke="${C.sky2}" stroke-width="5"/>`;
    ['2027', '2028', '2029', '2030', '2031'].forEach((yr, i) => { const q = eb((d - i * .2) / .2); if (q <= 0) return; const x = x0 + i * L / 4;
      s += `<circle cx="${x}" cy="${y0}" r="${10 * q}" fill="${C.rose}"/>` + txt(x, y0 + 50, 24, yr, C.sky2, q, 'Jost');
      const ic = [heart(x, y0 - 70, 1.1 * q, C.rose), `<path transform="translate(${x},${y0 - 70}) scale(${q})" d="M-22,10 L-22,-8 L0,-26 L22,-8 L22,10Z" fill="${C.sky2}"/>`, `<g transform="translate(${x},${y0 - 66}) scale(${q})"><ellipse rx="22" ry="14" fill="#c98a5a"/><circle cx="18" cy="-12" r="11" fill="#c98a5a"/></g>`, `<circle cx="${x}" cy="${y0 - 66}" r="${18 * q}" fill="none" stroke="${C.gold}" stroke-width="5"/><path transform="translate(${x},${y0 - 88}) scale(${q})" d="M-6,0 L0,-10 L6,0Z" fill="#cfe0ff"/>`, star(x, y0 - 70, 18 * q, C.gold, 1)][i];
      s += ic; });
    return s + woman(GX - 330, GY + 40, SC * .88, { la: 12, ra: 95, look: 6 }, t);
  },
  aquarius(u, D, t) { // instead of words, she sends a song: a music card flies to his phone, notes swirl
    let s = emblem('aquarius', 540, EY, 92);
    const f = eio((u - .5) / .9), cx = lerp(GX - 140, GX + 170, f), cy = GY + 60 - Math.sin(f * Math.PI) * 180;
    s += woman(GX - 220, GY, SC, { la: 12, ra: lerp(70, 20, f), look: 4 }, t) + man(GX + 220, GY, SC, { la: 12, ra: 70, look: -6 + 10 * f }, t, { flip: true });
    s += `<g transform="translate(${cx},${cy}) rotate(${(1 - f) * -20})" filter="url(#ppr)"><rect x="-70" y="-30" width="140" height="60" rx="14" fill="${C.cream}"/><rect x="-60" y="-20" width="40" height="40" rx="6" fill="${C.sky2}"/><path d="M-46,-8 L-46,10 M-46,-8 L-34,-12 L-34,6" stroke="${C.gold}" stroke-width="3" fill="none"/><rect x="-12" y="-10" width="68" height="6" rx="3" fill="${C.sky2}"/><rect x="-12" y="4" width="44" height="6" rx="3" fill="#c9b6c8"/></g>`;
    for (let k = 0; k < 6; k++) { const ph = (u * .7 + k / 6) % 1, a = ph * 6 + k; if (f > .9) s += txt(GX + 220 + Math.cos(a) * 90, GY + 40 - ph * 200, 34, k % 2 ? '♪' : '♫', C.gold2, 1 - ph, 'DejaVu Sans'); }
    return s;
  },
  pisces(u, D, t) { // a daydream cloud: a little house, a dog, two kids with name tags — she's already there
    let s = emblem('pisces', 540, EY, 92);
    const c = eb((u - .2) / .5), cx = GX + 60, cy = GY - 110;
    s += woman(GX - 200, GY, SC, { la: 12, ra: 30, look: 14, lean: -2 }, t) + blush(GX - 200, GY + 46, .7);
    if (c > 0) { s += `<g transform="translate(${cx},${cy}) scale(${c})" filter="url(#ppr)"><ellipse rx="230" ry="130" fill="#fff6ea" opacity=".96"/><circle cx="-190" cy="60" r="56" fill="#fff6ea"/><circle cx="190" cy="50" r="62" fill="#fff6ea"/><circle cx="-250" cy="170" r="18" fill="#fff6ea"/><circle cx="-270" cy="210" r="10" fill="#fff6ea"/>
      <path d="M-150,40 L-150,-10 L-110,-46 L-70,-10 L-70,40Z" fill="${C.rose}"/><rect x="-122" y="8" width="22" height="32" fill="${C.sky1}"/>
      ${person(-10, -40, .32, { la: 12, ra: 12, look: 4 }, t, { who: 'kai' })}${person(40, -30, .28, { la: 12, ra: 12, look: 4 }, t, { who: 'ren' })}
      <g transform="translate(120,30)"><ellipse rx="26" ry="16" fill="#c98a5a"/><circle cx="22" cy="-14" r="12" fill="#c98a5a"/><path d="M-24,-4 q-12,-10 -6,-20" stroke="#c98a5a" stroke-width="5" fill="none" transform="rotate(${Math.sin(u * 12) * 20} -24 -4)"/></g>
      ${[['Luna', -6, 70], ['Leo', 44, 76]].map(([n, x, y], i) => `<g opacity="${cl((u - 1.0 - i * .4) / .3)}"><rect x="${x - 34}" y="${y - 16}" width="68" height="28" rx="8" fill="${C.hz2}"/>${txt(x, y + 4, 20, n, C.sky1, 1, 'Jost')}</g>`).join('')}</g>`; }
    return s;
  },
  cta(u, D, t) { // both of them, hearts popping between, the twelve signs in an arc
    let s = '';
    SIGNS.forEach((k, i) => { const a = Math.PI + (i + .5) / 12 * Math.PI, x = 540 + Math.cos(a) * 420, y = 880 + Math.sin(a) * 230; s += emblem(k, x, y, 34, cl((u - i * .05) / .2), eb((u - i * .05) / .4)); });
    for (let k = 0; k < 6; k++) { const q = eb((u - .6 - k * .2) / .4); if (q > 0) s += heart(GX - 40 + (k - 2.5) * 34, GY - 40 - Math.sin(k) * 40, q, C.rose, 1); }
    return s + woman(GX - 160, GY, SC, { la: 12, ra: 40, look: 6 }, t) + blush(GX - 160, GY + 46, .6) + man(GX + 160, GY, SC, { la: 40, ra: 12, look: 6 }, t, { flip: true }) + blush(GX + 160, GY + 46, .6);
  },
};
