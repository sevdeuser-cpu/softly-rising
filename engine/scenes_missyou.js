// Scenes for "How each zodiac sign says I miss you (without saying it)" — sequel to 002, every scene new.
var EL = { fire: ["#ffd2a8", "#ff8f6a", "#c4462e"], earth: ["#fff0cc", "#e7c98e", "#9c7a44"],
           air: ["#f2f4ff", "#c4ccf4", "#7a84c4"], water: ["#e8fbff", "#9fd6e8", "#4f8fb0"] };
var SIGNS = ["aries","taurus","gemini","cancer","leo","virgo","libra","scorpio","sagittarius","capricorn","aquarius","pisces"];
var SG = {aries:"♈",taurus:"♉",gemini:"♊",cancer:"♋",leo:"♌",virgo:"♍",libra:"♎",scorpio:"♏",sagittarius:"♐",capricorn:"♑",aquarius:"♒",pisces:"♓"};
var ELOF = {aries:"fire",leo:"fire",sagittarius:"fire",taurus:"earth",virgo:"earth",capricorn:"earth",gemini:"air",libra:"air",aquarius:"air",cancer:"water",scorpio:"water",pisces:"water"};
var EY = 610;
var handR = (x, y, a, sc = SC) => [x + (-13 + 53 * Math.sin(a * Math.PI / 180)) * sc, y + (62 + 53 * Math.cos(a * Math.PI / 180)) * sc];

function emblem(sign, x, y, r, op = 1, pop = POP) {   // screen coords
  y -= LIFT; const [a, b] = EL[ELOF[sign]];
  return `<g opacity="${op}" transform="translate(${x} ${y}) scale(${pop})">
    <circle r="${r * 2}" fill="${b}" opacity=".2" filter="url(#blur20)"/>
    <circle r="${r}" fill="${C.sky1}" stroke="${C.gold}" stroke-width="${r * .06}" filter="url(#ppr)"/>
    <circle r="${r * .84}" fill="none" stroke="${b}" stroke-width="2" opacity=".6"/>
    <text y="${r * .06}" text-anchor="middle" dominant-baseline="central" font-family="DejaVu Sans" font-size="${r * 1.05}" fill="${a}" filter="url(#glow)">${SG[sign]}</text></g>`;
}
// phone with arbitrary screen content (content drawn in a 120x220 local box, origin = screen centre)
var phone = (x, y, s, inner, rot = 0) => `<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})" filter="url(#ppr)">
  <rect x="-70" y="-125" width="140" height="250" rx="22" fill="#2f1d36"/><rect x="-60" y="-110" width="120" height="220" rx="12" fill="${C.cream}"/>${inner}</g>`;
var msg = (x, y, w, col, op = 1) => `<rect x="${x}" y="${y}" width="${w}" height="22" rx="11" fill="${col}" opacity="${op}"/>`;
var night = (op) => `<rect x="0" y="0" width="1080" height="2400" fill="#1e0f26" opacity="${op}"/>`;
var cup = (x, y, s) => `<g transform="translate(${x},${y}) scale(${s})" filter="url(#ppr)"><path d="M-30,-24 L30,-24 L24,22 Q0,32 -24,22Z" fill="${C.cream}"/><path d="M29,-12 q20,2 14,18 q-6,10 -18,6" stroke="${C.cream}" stroke-width="6" fill="none"/><ellipse cx="0" cy="-24" rx="30" ry="6" fill="#c98a5a"/></g>`;
var txtC = (x, y, size, s, col, op = 1, fam = 'Cinzel') => `<text x="${x}" y="${y}" text-anchor="middle" font-family="${fam}" font-weight="600" font-size="${size}" fill="${col}" opacity="${op}">${s}</text>`;

var SCENES = {
  hook(u, D, t) { // the twelve signs pop up, each sends a little heart to her phone
    let s = ''; const x = GX - 40, [px, py] = handR(x, GY, 70);
    SIGNS.forEach((k, i) => { const an = Math.PI - i / 11 * Math.PI, ex = 540 + Math.cos(an) * 430, ey = 950 - Math.sin(an) * 150, a = eb((u - .1 - i * .06) / .4);   // arc under the hook title
      s += emblem(k, ex, ey, 40, cl((u - .1 - i * .06) / .15), Math.max(0, a));
      const f = eio((u - 1.4 - i * .1) / .8); if (f > 0 && f < 1) s += heart(lerp(ex, px, f), lerp(ey - LIFT, py - 40, f) - Math.sin(f * Math.PI) * 60, 1.1, C.rose, 1 - f * .3); });
    const glow = cl((u - 1.6) / 1.2);
    s += `<circle cx="${px}" cy="${py - 20}" r="${50 + 60 * glow}" fill="${C.rose}" opacity="${.25 * glow}" filter="url(#blur20)"/>`;
    return s + woman(x, GY, SC, { la: 12, ra: 70, look: 4 + glow * 6 }, t) + phone(px, py - 30, .42, heart(0, -20, 2.2 * glow, C.rose));
  },
  aries(u, D, t) { // the door swings open — there they are
    let s = emblem('aries', 540, EY, 92);
    const dx = GX + 140, dy = GY + 70, op = eio((u - .8) / .5), knock = u < .8 ? Math.abs(Math.sin(u * 18)) * 4 : 0;
    s += `<g filter="url(#ppr)"><rect x="${dx - 10}" y="${dy - 20}" width="220" height="370" rx="8" fill="#5e3550"/><rect x="${dx}" y="${dy - 10}" width="200" height="355" fill="#ffd9a8" opacity="${.85 * op}"/></g>`;
    s += man(dx + 100, GY + 10, SC * .95, { la: 10, ra: lerp(110, 140, Math.sin(u * 6) * .5 + .5) * op + 10 * (1 - op), look: 4 }, t, { op: cl(op * 2) });
    s += `<g transform="translate(${dx + knock},${dy - 10}) scale(${1 - op * .85},1)" filter="url(#ppr)"><rect x="0" y="0" width="200" height="355" fill="#8c3f5e"/><rect x="24" y="24" width="152" height="130" rx="6" fill="none" stroke="${C.gold}" stroke-width="4"/><rect x="24" y="180" width="152" height="150" rx="6" fill="none" stroke="${C.gold}" stroke-width="4"/><circle cx="170" cy="190" r="8" fill="${C.gold}"/></g>`;
    for (let k = 0; k < 6; k++) { const q = eo((u - 1.6 - k * .08) / .7); if (q > 0) s += heart(GX - 120 + Math.cos(k) * 120 * q, GY - 20 - q * 140 - k * 10, .9, C.rose, 1 - q * .6); }
    return s + woman(GX - 200, GY, SC, { la: lerp(12, 120, eb((u - 1.5) / .4)), ra: lerp(12, 120, eb((u - 1.5) / .4)), look: 6, lean: 4 }, t);
  },
  taurus(u, D, t) { // a photo of your favourite food lands on your phone
    let s = emblem('taurus', 540, EY, 92);
    const fly = eio((u - .5) / .9), sx = lerp(GX - 220, GX + 20, fly), sy = GY + 60 - Math.sin(fly * Math.PI) * 220;
    const cake = `<rect x="-46" y="-70" width="92" height="96" rx="8" fill="#ffe4cf"/><path d="M-34,10 L34,10 L28,-20 L-28,-20Z" fill="${C.rose}"/><rect x="-28" y="-30" width="56" height="12" rx="6" fill="${C.cream}"/><circle cx="0" cy="-40" r="9" fill="#c4462e"/>` +
      [0, 1, 2].map(k => `<path d="M${-14 + k * 14},${-56 - ((u * 30 + k * 8) % 22)} q-5,-7 0,-14" stroke="#c98a5a" stroke-width="3" fill="none" opacity=".7"/>`).join('');
    s += phone(sx, sy, .9 + fly * .25, cake + (fly > .95 ? heart(30, 54, 1.2 * eb((u - 1.4) / .3), C.rose) : ''), (1 - fly) * -14);
    return woman(GX - 230, GY, SC, { la: 12, ra: lerp(70, 20, fly), look: 4 }, t) + man(GX + 230, GY, SC, { la: 70 * eo((u - 1.2) / .4), ra: 10, look: 4 + 8 * cl((u - 1.6) / .5) }, t, { flip: true }) + s;
  },
  gemini(u, D, t) { // messages pile up faster and faster on his phone
    let s = emblem('gemini', 540, EY, 92);
    const n = Math.min(20, Math.floor(Math.pow(cl((u - .3) / 2.2), 1.4) * 20)), px = GX + 40, py = GY - 40;
    for (let k = 0; k < Math.min(n, 5); k++) { const j = n - 1 - k, y = py + 20 - k * 54, w = 120 + rnd(j) * 90, side = j % 2 ? 1 : -1;
      s += `<g transform="translate(${px + side * 30},${y})" filter="url(#ppr)"><rect x="${-w / 2}" y="-22" width="${w}" height="44" rx="22" fill="${j % 3 ? C.cream : C.hz2}" opacity="${1 - k * .15}"/><circle cx="${-w / 2 + 24}" cy="0" r="12" fill="#ffd27a"/><circle cx="${-w / 2 + 20}" cy="-3" r="2" fill="${C.sky1}"/><circle cx="${-w / 2 + 28}" cy="-3" r="2" fill="${C.sky1}"/><path d="M${-w / 2 + 17},3 q7,6 14,0" stroke="${C.sky1}" stroke-width="2" fill="none"/></g>`; }
    const badge = n > 0 ? `<circle cx="52" cy="-104" r="26" fill="${C.rose}"/>${txtC(52, -95, 26, n, '#fff', 1, 'Jost')}` : '';
    s += phone(px, py + 150, .55, `<rect x="-50" y="-90" width="100" height="16" rx="8" fill="${C.hz2}"/><rect x="-50" y="-64" width="70" height="16" rx="8" fill="${C.cream}" stroke="#ddd"/>${badge}`, Math.sin(u * 20) * (n > 12 ? 3 : 0));
    return s + woman(GX - 230, GY, SC, { la: 12, ra: 60 + Math.sin(u * 12) * 12, look: 4 }, t) + man(GX + 250, GY, SC, { la: 12, ra: 12, look: 8 }, t, { flip: true });
  },
  cancer(u, D, t) { // alone at night, scrolling back through old messages, phone glow on her face
    let s = night(.45) + emblem('cancer', 540, EY, 92);
    s += `<circle cx="880" cy="${560 - LIFT}" r="56" fill="#fff6ea" filter="url(#glow)"/><circle cx="904" cy="${548 - LIFT}" r="52" fill="#2a1633"/>`;
    const x = GX - 60, [px, py] = handR(x, GY, 95);   // phone held at chest, below her face
    s += `<circle cx="${px}" cy="${py}" r="160" fill="#cfe4ff" opacity=".22" filter="url(#blur20)"/>`;
    let inner = ''; for (let k = 0; k < 7; k++) { const y = 90 - ((u * 70 + k * 34) % 238); inner += msg(k % 2 ? -48 : -10, y, k % 2 ? 70 : 56, k % 2 ? C.hz2 : '#d8d0e8', y < -100 ? 0 : 1); }
    s += woman(x, GY, SC, { la: 12, ra: 95, look: -6 }, t) + phone(px + 40, py - 40, .62, inner);
    return s;
  },
  leo(u, D, t) { // a polaroid of the two of them goes up, likes flood in
    let s = emblem('leo', 540, EY, 92);
    const p = eb((u - .4) / .5), fx = 540, fy = GY - 70;
    s += `<g transform="translate(${fx},${fy}) rotate(${-4 + (1 - p) * 20}) scale(${Math.max(0, p)})" filter="url(#ppr)"><rect x="-150" y="-150" width="300" height="330" rx="6" fill="#fffaf2"/><rect x="-128" y="-128" width="256" height="240" fill="${C.sky2}"/><circle cx="0" cy="-30" r="70" fill="${C.hz2}" opacity=".8"/>
      <circle cx="-34" cy="30" r="20" fill="${C.skin}"/><path d="M-54,30 Q-34,0 -14,30 L-10,112 L-58,112Z" fill="${C.dress}"/><path d="M-52,26 C-56,6 -40,4 -34,4 C-26,4 -16,10 -18,30 C-22,14 -44,14 -52,26Z" fill="${C.hair}"/>
      <circle cx="40" cy="26" r="20" fill="${C.skin}"/><rect x="20" y="48" width="40" height="64" fill="${C.shirt}"/><path d="M20,24 C20,6 34,4 40,4 C50,4 60,10 60,22 C52,14 34,14 20,24Z" fill="${C.hair2}"/></g>`;
    for (let k = 0; k < 9; k++) { const q = cl((u - 1.2 - k * .12) / 1.1); if (q > 0 && q < 1) s += heart(fx + 120 + Math.sin(k * 2) * 60, fy + 120 - q * 300, .9 + rnd(k) * .5, C.rose, 1 - q); }
    const cnt = Math.floor(999 * eio((u - 1.2) / 1.6)); if (cnt > 0) s += `<g transform="translate(${fx + 170},${fy - 170})">${heart(-40, -24, 1, C.rose)}${txtC(20, 10, 34, cnt, C.gold2, 1, 'Jost')}</g>`;
    return woman(GX - 290, GY, SC, { la: 12, ra: 150 * eo((u - .1) / .4), look: 8 }, t) + s;
  },
  virgo(u, D, t) { // two sugar cubes, a splash of milk, exactly how you like it — slid over to you
    let s = emblem('virgo', 540, EY, 92);
    s += `<g filter="url(#ppr)"><rect x="300" y="${GY + 250}" width="480" height="20" rx="6" fill="#7a4a5e"/><rect x="330" y="${GY + 270}" width="14" height="140" fill="#5e3550"/><rect x="736" y="${GY + 270}" width="14" height="140" fill="#5e3550"/></g>`;
    const slide = eio((u - 1.9) / .6), cx = lerp(470, 640, slide), cy = GY + 222;
    for (let k = 0; k < 2; k++) { const q = cl((u - .5 - k * .35) / .35); if (q < 1) s += `<rect x="${cx - 10 + k * 8}" y="${lerp(GY + 40, cy - 30, q)}" width="20" height="20" rx="3" fill="#fff" opacity="${q > 0 ? 1 : 0}" filter="url(#ppr)"/>`; }
    const milk = cl((u - 1.2) / .5); if (milk > 0 && milk < 1) s += `<path d="M${cx + 4},${GY + 60} Q${cx + 2},${GY + 140} ${cx},${cy - 26}" stroke="#fff6ea" stroke-width="${8 * (1 - milk) + 2}" fill="none"/>`;
    for (let k = 0; k < 3; k++) { const ph = (u * .9 + k * .33) % 1; s += `<path d="M${cx - 14 + k * 14},${cy - 34 - ph * 80} q-8,-12 0,-24" stroke="#fff6ea" stroke-width="4" fill="none" stroke-linecap="round" opacity="${(1 - ph) * .7}"/>`; }
    s += cup(cx, cy, 1.4) + (slide > .9 ? heart(cx, cy - 120, 1.2 * eb((u - 2.4) / .3), C.rose) : '');
    return woman(GX - 250, GY, SC, { la: 12, ra: lerp(40, 80, slide), look: 6 }, t) + man(GX + 260, GY, SC, { la: 12, ra: 12, look: 4 }, t, { flip: true }) + s;
  },
  libra(u, D, t) { // a spinning record, notes floating, the repeat arrows loop around it
    let s = emblem('libra', 540, EY, 92);
    const rx = GX + 150, ry = GY + 150, sp = u * 300;
    s += `<g filter="url(#ppr)"><rect x="${rx - 150}" y="${ry + 110}" width="300" height="60" rx="12" fill="#7a4a5e"/></g>`;
    s += `<g transform="translate(${rx},${ry}) rotate(${sp})" filter="url(#ppr)"><circle r="120" fill="#2f1d36"/>${[100, 80, 60].map(r => `<circle r="${r}" fill="none" stroke="#4a3050" stroke-width="2"/>`).join('')}<circle r="38" fill="${C.rose}"/><circle r="6" fill="${C.gold}"/><rect x="-6" y="-36" width="12" height="20" fill="${C.cream}" opacity=".6"/></g>`;
    const ar = eo((u - .8) / .6) * 330, a0 = sp * .02;
    if (ar > 0) { const R = 160, x1 = rx + R * Math.cos(a0), y1 = ry + R * Math.sin(a0), a1 = a0 + ar * Math.PI / 180, x2 = rx + R * Math.cos(a1), y2 = ry + R * Math.sin(a1);
      s += `<path d="M${x1},${y1} A${R},${R} 0 ${ar > 180 ? 1 : 0} 1 ${x2},${y2}" stroke="${C.gold}" stroke-width="7" fill="none" stroke-linecap="round" filter="url(#glow)"/><circle cx="${x2}" cy="${y2}" r="11" fill="${C.gold}"/>`; }
    for (let k = 0; k < 6; k++) { const ph = (u * .6 + k / 6) % 1, nx = rx - 80 - ph * 360 + Math.sin(ph * 8 + k) * 30, ny = ry - 60 - ph * 300;
      s += `<g transform="translate(${nx},${ny})" opacity="${Math.sin(ph * Math.PI)}"><ellipse cx="0" cy="14" rx="11" ry="8" fill="${C.gold2}"/><rect x="8" y="-22" width="4" height="36" fill="${C.gold2}"/>${k % 2 ? `<path d="M12,-22 q14,6 12,18" stroke="${C.gold2}" stroke-width="4" fill="none"/>` : ''}</g>`; }
    return s + woman(GX - 220, GY, SC, { la: 30 + Math.sin(u * 6) * 20, ra: 30 + Math.cos(u * 6) * 20, look: 6, lean: Math.sin(u * 3) * 4 }, t);
  },
  scorpio(u, D, t) { // the green "online" dot, the typing dots… that keep disappearing
    let s = emblem('scorpio', 540, EY, 92);
    const typing = Math.floor(u / .7) % 2 === 1, on = eb((u - .7) / .3);
    let inner = `<circle cx="0" cy="-60" r="30" fill="${C.sky2}"/><circle cx="0" cy="-70" r="11" fill="${C.skin}"/><path d="M-18,-44 Q0,-62 18,-44Z" fill="${C.shirt}"/>`;
    inner += `<circle cx="22" cy="-38" r="${9 * Math.max(0, on)}" fill="#6fd08c" stroke="${C.cream}" stroke-width="3"/>` + txtC(0, -8, 16, 'online', '#6fae7c', on > 0 ? 1 : 0, 'Jost');
    if (typing && u > 1) inner += `<rect x="-34" y="30" width="68" height="34" rx="17" fill="#e4dcef"/>` + [0, 1, 2].map(k => `<circle cx="${-16 + k * 16}" cy="${47 - Math.max(0, Math.sin(u * 12 - k)) * 5}" r="5" fill="${C.sky2}"/>`).join('');
    s += phone(GX + 40, GY + 20, 1.25, inner);
    s += `<g transform="translate(${GX + 280},${GY - 150})" opacity="${cl((u - 1.6) / .3)}" filter="url(#ppr)"><circle r="44" fill="${C.cream}"/><line x1="0" y1="0" x2="0" y2="-30" stroke="${C.sky2}" stroke-width="5" stroke-linecap="round" transform="rotate(${u * 300})"/><line x1="0" y1="0" x2="20" y2="0" stroke="${C.sky2}" stroke-width="5" stroke-linecap="round" transform="rotate(${u * 25})"/></g>`;
    return woman(GX - 250, GY, SC, { la: 12, ra: 60, look: 2 + Math.sin(u * 2) * 3 }, t) + s;
  },
  sagittarius(u, D, t) { // a ticket sails across to you: JUST COME
    let s = emblem('sagittarius', 540, EY, 92);
    const f = eio((u - .5) / 1.3), tx = lerp(GX + 230, GX - 60, f), ty = GY + 40 - Math.sin(f * Math.PI) * 260, sp = 1 + .5 * eb((u - 1.9) / .4);
    s += `<path d="M${GX + 230},${GY + 40} Q${GX + 85},${GY - 330} ${tx},${ty}" stroke="${C.gold2}" stroke-width="3" fill="none" stroke-dasharray="6 12" opacity=".6"/>`;
    s += `<g transform="translate(${tx},${ty}) rotate(${(1 - f) * 25 - 6}) scale(${sp})" filter="url(#ppr)"><path d="M-110,-50 L110,-50 L110,-14 A14,14 0 0 0 110,14 L110,50 L-110,50 L-110,14 A14,14 0 0 0 -110,-14Z" fill="${C.gold2}"/>
      <line x1="56" y1="-44" x2="56" y2="44" stroke="${C.sky2}" stroke-width="3" stroke-dasharray="5 6"/>${txtC(-26, -6, 26, 'JUST COME', C.sky2)}${txtC(-26, 26, 16, 'ONE WAY · TO ME', C.rose, 1, 'Jost')}
      <text x="84" y="10" text-anchor="middle" font-family="DejaVu Sans" font-size="34" fill="${C.sky2}">✈</text></g>`;
    return woman(GX - 250, GY, SC, { la: 12, ra: lerp(12, 100, eo((u - 1.6) / .4)), look: 6 + f * 6 }, t) + man(GX + 270, GY, SC, { la: 12, ra: lerp(110, 20, f), look: 4 }, t, { flip: true }) + s;
  },
  capricorn(u, D, t) { // a busy calendar: the weekend gets wiped clean, and a heart takes it
    let s = emblem('capricorn', 540, EY, 92);
    const cx = 610, cy = GY - 40, W = 76, days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'], pp = eb((u - .1) / .4);
    s += `<g transform="translate(${cx},${cy}) scale(${Math.max(0, pp)})" filter="url(#ppr)"><rect x="${-3.5 * W - 16}" y="-120" width="${7 * W + 32}" height="250" rx="16" fill="${C.cream}"/><rect x="${-3.5 * W - 16}" y="-120" width="${7 * W + 32}" height="46" rx="16" fill="${C.rose}"/>`;
    days.forEach((d, i) => { const x = -3.5 * W + i * W + W / 2, we = i >= 5, wipe = we ? eio((u - 1.0 - (i - 5) * .15) / .4) : 0;
      s += txtC(x, -88, 26, d, C.cream, 1, 'Jost') + `<rect x="${x - W / 2 + 4}" y="-66" width="${W - 8}" height="180" rx="8" fill="${we ? '#fff1dc' : '#f6ece0'}"/>`;
      for (let k = 0; k < 4; k++) s += `<rect x="${x - W / 2 + 12}" y="${-54 + k * 40}" width="${(W - 24) * (we ? 1 - wipe : 1)}" height="24" rx="6" fill="${[C.sky2, '#b99ab0', C.m1, '#c98a95'][(i + k) % 4]}" opacity=".8"/>`; });
    s += heart(-3.5 * W + 6 * W, 10, 2.6 * Math.max(0, eb((u - 1.7) / .4)), C.rose) + `</g>`;
    return woman(GX - 340, GY + 40, SC * .9, { la: 12, ra: 90 * eo((u - .9) / .3) * (1 - eo((u - 1.6) / .3)) + 10, look: 6 }, t) + s;
  },
  aquarius(u, D, t) { // 3:00 AM — "look at the moon" — he looks up, and there it is
    let s = night(.5) + emblem('aquarius', 540, EY, 92);
    const up = eo((u - 2.5) / .6);
    s += `<circle cx="860" cy="${640 - LIFT}" r="${80 + 10 * up}" fill="#fffaf0" opacity="${.5 + .5 * up}" filter="url(#glow)"/><circle cx="860" cy="${640 - LIFT}" r="${190 * up}" fill="#fff6ea" opacity="${.15 * up}" filter="url(#blur20)"/>`;
    const b = eb((u - 1.0) / .4);
    const inner = txtC(0, -66, 30, '3:00', C.sky2, 1, 'Jost') + txtC(0, -42, 13, 'AM', C.sky2, 1, 'Jost') +
      `<g transform="translate(0,20) scale(${Math.max(0, b)})"><rect x="-54" y="-24" width="108" height="48" rx="16" fill="${C.hz2}"/>${txtC(0, -3, 13, 'look at', C.sky2, 1, 'Jost')}${txtC(0, 14, 13, 'the moon', C.sky2, 1, 'Jost')}</g>`;
    const mx = GX + 40, [px, py] = handR(mx, GY, 80, SC);
    s += man(mx, GY, SC, { la: 12, ra: lerp(80, 20, up), look: lerp(-2, 22, up) }, t, { flip: false });
    s += `<circle cx="${px}" cy="${py - 30}" r="${120 * (1 - up)}" fill="#cfe4ff" opacity=".2" filter="url(#blur20)"/>` + phone(px + 10, py - 60 + up * 60, .7 * (1 - up * .5), inner, up * 20);
    return s;
  },
  pisces(u, D, t) { // she dreams of you (dream cloud), the sun comes up, and she tells you
    let s = emblem('pisces', 540, EY, 92);
    const morning = eo((u - 1.9) / .6), ok = eb((u - .3) / .5);
    s += night(.45 * (1 - morning)) + `<rect x="0" y="0" width="1080" height="2400" fill="#ffc79a" opacity="${.14 * morning}"/><circle cx="880" cy="${1250 - morning * 120}" r="70" fill="#ffd27a" opacity="${morning}" filter="url(#glow)"/>`;
    const dx = GX - 60, dy = GY - 150;
    if (ok > 0 && morning < 1) s += `<g transform="translate(${dx},${dy}) scale(${Math.max(0, ok) * (1 - morning * .7)})" opacity="${1 - morning}" filter="url(#ppr)"><ellipse cx="0" cy="0" rx="150" ry="90" fill="${C.cream}" opacity=".95"/><circle cx="-110" cy="40" r="44" fill="${C.cream}"/><circle cx="110" cy="30" r="50" fill="${C.cream}"/><circle cx="-160" cy="140" r="14" fill="${C.cream}"/><circle cx="-180" cy="175" r="8" fill="${C.cream}"/>
      <circle cx="-30" cy="-10" r="16" fill="${C.skin}"/><path d="M-46,-12 C-48,-30 -36,-32 -30,-32 C-22,-32 -14,-26 -14,-14 C-20,-22 -40,-22 -46,-12Z" fill="${C.hair2}"/><rect x="-46" y="8" width="32" height="46" fill="${C.shirt}"/>${heart(40, -10, 1.6 + .2 * Math.sin(u * 6), C.rose)}</g>`;
    for (let k = 0; k < 3; k++) s += `<text x="${dx + 120 + k * 30}" y="${dy + 160 - k * 34 - (u * 20 % 20)}" font-family="Cormorant" font-style="italic" font-size="${34 + k * 8}" fill="${C.gold2}" opacity="${(1 - morning) * .8}">z</text>`;
    if (morning > .5) s += `<g transform="translate(${GX + 30},${GY - 110}) scale(${eb((u - 2.4) / .4)})" filter="url(#ppr)"><rect x="-70" y="-40" width="140" height="80" rx="24" fill="${C.cream}"/><path d="M-20,38 L-40,66 L6,38Z" fill="${C.cream}"/>${heart(-18, -14, 1.2, C.rose)}<text x="26" y="12" text-anchor="middle" font-family="DejaVu Sans" font-size="40" fill="${C.sky2}">☁</text></g>`;
    return s + woman(GX - 140, GY, SC, { la: 12, ra: lerp(12, 40, morning), look: lerp(-8, 6, morning), lean: lerp(-4, 0, morning) }, t) + man(GX + 230, GY, SC, { la: 12, ra: 12, look: 4 }, t, { flip: true, op: morning });
  },
  cta(u, D, t) { // all twelve signs, a phone bubble: "miss you"
    let s = '';
    SIGNS.forEach((k, i) => { const a = -Math.PI / 2 + i / 12 * Math.PI * 2; s += emblem(k, 540 + Math.cos(a) * 290, 730 + Math.sin(a) * 200, 36, cl((u - i * .05) / .2), eb((u - i * .05) / .4)); });
    const b = eb((u - .7) / .5);
    s += `<g transform="translate(540,${730 - LIFT}) scale(${Math.max(0, b)})" filter="url(#ppr)"><rect x="-150" y="-50" width="300" height="100" rx="30" fill="${C.cream}"/><path d="M-30,48 L-58,84 L4,48Z" fill="${C.cream}"/>${txtC(0, 14, 44, 'miss you', C.sky2, 1, 'Cormorant')}</g>`;
    return s + woman(GX - 170, GY, SC, { la: 12, ra: 12, look: 10 }, t) + man(GX + 170, GY, SC, { la: 8, ra: 30, look: 8 }, t, { flip: true });
  },
};
