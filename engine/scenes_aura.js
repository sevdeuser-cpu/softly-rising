// Scenes for "What your aura color says (and what it hides)" — storybook format, aura rings around the heroine.
var AC = { gold: "#f6c85a", blue: "#7fb4ff", green: "#6fe0a8", purple: "#c49aff", indigo: "#6a6aff" };
var AK = ["gold", "blue", "green", "purple", "indigo"];
function aura(col, k, t, x = GX, y = GY + 110) { // concentric glowing rings pulsing outward
  let s = `<ellipse cx="${x}" cy="${y}" rx="${150 * k}" ry="${200 * k}" fill="${col}" opacity="${.18 * k}" filter="url(#blur20)"/>`;
  for (let i = 0; i < 4; i++) { const ph = (t * .35 + i / 4) % 1; s += `<ellipse cx="${x}" cy="${y}" rx="${(120 + ph * 260) * k}" ry="${(170 + ph * 300) * k}" fill="none" stroke="${col}" stroke-width="${4 - ph * 3}" opacity="${(1 - ph) * .8 * k}"/>`; }
  return s;
}
function colorRow(active, t) { // the 5-colour selector under the title
  let s = ''; const y = 470 - LIFT;
  AK.forEach((c, i) => { const x = 300 + i * 120, on = c === active, unlocked = c !== 'indigo' || active === 'indigo' || active === 'all';
    s += `<circle cx="${x}" cy="${y}" r="${on ? 30 : 20}" fill="${unlocked ? AC[c] : '#3a2a50'}" opacity="${on || active === 'all' ? 1 : .45}" ${on ? 'filter="url(#glow)"' : ''}/>`;
    if (!unlocked) s += `<text x="${x}" y="${y + 10}" text-anchor="middle" font-family="Jost" font-size="28" fill="#fff6ea">?</text>`; });
  return s;
}
function retention(t) { // "stay for the rarest aura" progress pill
  const ind = TL.segments.find(x => x.id === 'indigo'); const p = cl(t / ind.start); if (t > ind.start + .3) return '';
  const y = 1620 - LIFT;
  return `<rect x="290" y="${y - 26}" width="500" height="52" rx="26" fill="#1a0a1e" opacity=".8" stroke="${C.gold}" stroke-width="2"/><rect x="290" y="${y - 26}" width="${500 * p}" height="52" rx="26" fill="${C.gold}" opacity=".35"/>
    <text x="540" y="${y + 9}" text-anchor="middle" font-family="Jost" font-size="24" letter-spacing="3" fill="#fff6ea">STAY FOR THE RAREST AURA ✦</text>`;
}
var SCENES = {
  hook(u, D, t) { // she walks in; her aura reaches the room first; someone warms to her
    const w = eo(u / 1.6);
    let s = aura('#f6c85a', .5 + .5 * w, t, GX - 260 + 260 * w) + aura('#7fb4ff', .35 * w, t + 1, GX - 260 + 260 * w);
    s += heart(GX + 230, GY - 30 - eo((u - 2.5) / .8) * 60, 1.2, C.rose, cl((u - 2.5) / .3));
    return s + retention(t) + woman(GX - 260 + 260 * w, GY, SC, { la: 20, ra: 20, look: 6 }, t) + man(GX + 240, GY, SC, { la: 10, ra: 20 + 40 * eo((u - 2.4) / .5), look: 4 }, t, { flip: true });
  },
  why(u, D, t) { // someone else keeps their distance and walks away
    const w = eo(u / 2.4);
    let s = aura('#f6c85a', .7 + .1 * Math.sin(u * 6), t);
    return s + colorRow('none', t) + retention(t) + woman(GX, GY, SC, { la: 15, ra: 15, look: -4 }, t) + man(GX + 200 + 300 * w, GY, SC, { la: 10, ra: 10, look: 2 }, t, { op: 1 - w * .7 });
  },
  gold(u, D, t) { // warms every room — but hides how tired she is
    const tired = cl((u - 3) / .6);
    let s = aura(AC.gold, 1 - .35 * tired, t);
    for (let k = 0; k < 10; k++) { const a = k / 10 * 6.283 + t * .2; s += `<line x1="${GX + Math.cos(a) * 170}" y1="${GY + 110 + Math.sin(a) * 220}" x2="${GX + Math.cos(a) * 240}" y2="${GY + 110 + Math.sin(a) * 300}" stroke="${AC.gold}" stroke-width="4" opacity="${.6 * (1 - tired)}"/>`; }
    s += heart(GX - 270, GY - 30, .9, C.rose, 1 - tired) + heart(GX + 270, GY - 40, .9, C.rose, 1 - tired);
    if (tired > 0) s += `<path transform="translate(${GX + 34},${GY + 10})" d="M0,-10 C6,0 8,6 0,12 C-8,6 -6,0 0,-10Z" fill="#9fd6e8" opacity="${tired}"/>`;
    return s + colorRow('gold', t) + retention(t) + woman(GX - 290, GY + 20, SC * .85, { la: 30, ra: 30 }, t + 1) + man(GX + 290, GY + 20, SC * .85, { la: 30, ra: 30 }, t + 2, { flip: true }) + woman(GX, GY, SC, { la: 40 + 110 * tired, ra: 40, look: -8 * tired }, t);
  },
  blue(u, D, t) { // carries everyone's secrets — no one to tell her own
    let s = aura(AC.blue, 1, t);
    const xs = [GX - 320, GX + 320, GX - 280];
    xs.forEach((x, i) => { const f = cl((u - .3 - i * .5) / 1), lx = x + (GX - x) * eo(f), ly = GY + 40 - Math.sin(f * Math.PI) * 120;
      if (f > 0 && f < 1) s += `<g transform="translate(${lx},${ly})"><rect x="-16" y="-6" width="32" height="26" rx="5" fill="${AC.blue}"/><path d="M-10,-6 v-8 a10,10 0 0 1 20,0 v8" stroke="${AC.blue}" stroke-width="5" fill="none"/></g>`; });
    const alone = cl((u - 3.2) / .6);
    s += `<g transform="translate(${GX + 10},${GY + 90})" opacity="${alone}"><rect x="-22" y="-8" width="44" height="36" rx="6" fill="#fff6ea"/><path d="M-14,-8 v-10 a14,14 0 0 1 28,0 v10" stroke="#fff6ea" stroke-width="6" fill="none"/></g>`;
    return s + colorRow('blue', t) + retention(t) + man(GX - 320, GY + 20, SC * .85, { la: 10, ra: 60 }, t + 1, { op: 1 - alone }) + woman(GX + 320, GY + 20, SC * .85, { la: 60, ra: 10 }, t + 2, { op: 1 - alone, flip: true }) + woman(GX, GY, SC, { la: 70, ra: 70, look: -4 }, t);
  },
  green(u, D, t) { // heals everyone around her — even while she's breaking
    let s = aura(AC.green, 1, t);
    for (let k = 0; k < 12; k++) { const ph = (u * .7 + k / 12) % 1, side = k % 2 ? 1 : -1, x = GX + side * ph * 280, y = GY + 80 - Math.sin(ph * Math.PI) * 90;
      s += `<ellipse cx="${x}" cy="${y}" rx="10" ry="5" transform="rotate(${ph * 300} ${x} ${y})" fill="${AC.green}" opacity="${1 - ph}"/>`; }
    const c = eo((u - 2.3) / .6);
    s += `<g transform="translate(${GX},${GY + 60}) scale(1.4)">${heart(0, 0, 1, C.rose, .9)}<path d="M0,8 L-4,14 L3,18 L-2,26" stroke="#2a1633" stroke-width="${2.4 * c}" fill="none"/></g>`;
    return s + colorRow('green', t) + retention(t) + woman(GX - 300, GY + 20, SC * .85, { la: 30 + 40 * cl(u), ra: 20 }, t + 1) + man(GX + 300, GY + 20, SC * .85, { la: 20, ra: 30 + 40 * cl(u) }, t + 2, { flip: true }) + woman(GX, GY, SC, { la: 90, ra: 90, look: 4 }, t);
  },
  purple(u, D, t) { // knows things before they happen: third eye + a vision bubble
    let s = aura(AC.purple, 1, t);
    s += star(GX, GY + 8, 12, AC.purple, cl(u / .4));
    const v = eb((u - .5) / .5);
    if (v > 0) s += `<g transform="translate(${GX + 250},${GY - 180}) scale(${v})"><ellipse rx="150" ry="100" fill="#fff6ea" opacity=".95"/><circle cx="-40" cy="-10" r="34" fill="${AC.purple}" opacity=".6"/><path d="M-10,20 l30,-50 l30,50Z" fill="none" stroke="#5a2346" stroke-width="5"/><text x="20" y="10" text-anchor="middle" font-family="Cinzel" font-size="36" fill="#5a2346">!</text></g><circle cx="${GX + 110}" cy="${GY - 70}" r="14" fill="#fff6ea" opacity="${cl(v)}"/>`;
    return s + colorRow('purple', t) + retention(t) + woman(GX - 40, GY, SC, { la: 20, ra: 20, look: 10 }, t);
  },
  indigo(u, D, t) { // the rarest: old souls who see straight through people (masks fall)
    let s = `<rect x="0" y="-400" width="1080" height="2800" fill="#1a1440" opacity="${.35 * eo(u / .6)}"/>` + aura(AC.indigo, 1.15, t);
    const g = eo((u - 1) / .8);
    s += `<path d="M${GX},${GY + 26} L${GX + 280},${GY + 30}" stroke="${AC.indigo}" stroke-width="5" opacity="${g}" filter="url(#glow)"/>`;
    [GX + 300].forEach(x => { s += `<g transform="translate(${x},${GY + 28 + g * 140}) rotate(${g * 60})" opacity="${1 - g * .8}"><ellipse rx="26" ry="32" fill="#fff6ea"/><path d="M-12,8 Q0,18 12,8" stroke="#2a1633" stroke-width="4" fill="none"/></g>`; });
    return s + colorRow('indigo', t) + woman(GX - 60, GY, SC, { la: 15, ra: 15, look: 0 }, t) + man(GX + 300, GY, SC, { la: 10, ra: 10, look: 2 }, t, { flip: true });
  },
  cta(u, D, t) { // all five colours, a comment bubble "AURA"
    let s = ''; AK.forEach((c, i) => s += aura(AC[c], .55 + i * .12, t + i * .4, GX - 160));
    s += `<g transform="translate(540,${720 - LIFT})" opacity="${eo((u - .5) / .5)}"><rect x="-140" y="-60" width="280" height="120" rx="28" fill="#fff6ea"/><path d="M-30,58 L-58,96 L4,58Z" fill="#fff6ea"/><text x="0" y="20" text-anchor="middle" font-family="Cinzel" font-weight="600" font-size="58" fill="${C.sky2}">AURA ✦</text></g>`;
    return s + colorRow('all', t) + woman(GX - 160, GY, SC, { la: 12, ra: 12, look: 8 }, t) + man(GX + 170, GY, SC, { la: 8, ra: 30, look: 8 }, t, { flip: true });
  },
};
