// Scenes for "What your birthstone says about you" (modern birthstone list; meanings are traditional lore)
var STONES = {
  jan: ["#a3152c", "#d8324a", "#5e0a18"], feb: ["#8e5ad6", "#b88ef0", "#4e2a86"], mar: ["#6fd0e0", "#b4eef6", "#2f8fa6"],
  apr: ["#eef6ff", "#ffffff", "#a8c4e0"], may: ["#169a5a", "#4fd08e", "#0a5e34"], jul: ["#c8102e", "#ff4d6a", "#6e0716"],
  aug: ["#9ccc3a", "#cfee7a", "#5a7e16"], sep: ["#1f4fb0", "#5b86e8", "#0e2a6e"], nov: ["#f2a33a", "#ffd27a", "#a8601a"], dec: ["#36c2b4", "#7fe6da", "#1a7e74"] };
var SY = 600;
function gem(id, x, y, r, t) { y -= LIFT;
  const sp = Math.sin(t * 3) * .5 + .5;
  let s = `<g transform="translate(${x} ${y}) scale(${POP}) translate(${-x} ${-y})"><circle cx="${x}" cy="${y}" r="${r * 2.1}" fill="${(STONES[id] || ['#fff6ea'])[1]}" opacity=".2" filter="url(#blur20)"/>`;
  if (id === 'jun') { // pearl
    s += `<circle cx="${x}" cy="${y}" r="${r * .8}" fill="#f6f1ea" filter="url(#ppr)"/><circle cx="${x}" cy="${y}" r="${r * .8}" fill="#e8d8f0" opacity=".35"/><circle cx="${x - r * .28}" cy="${y - r * .3}" r="${r * .2}" fill="#fff" opacity=".85" filter="url(#glow)"/>`;
  } else if (id === 'oct') { // opal: shifting colour flecks
    s += `<ellipse cx="${x}" cy="${y}" rx="${r * .9}" ry="${r * .72}" fill="#f2eef8" filter="url(#ppr)"/>`;
    ['#7fe6da', '#ff8fb8', '#ffd27a', '#8eb8ff', '#b4f07a'].forEach((c, i) => { const a = t * .8 + i * 1.26; s += `<ellipse cx="${x + Math.cos(a) * r * .35}" cy="${y + Math.sin(a * 1.3) * r * .25}" rx="${r * .32}" ry="${r * .18}" fill="${c}" opacity=".55" transform="rotate(${a * 40} ${x} ${y})"/>`; });
    s += `<ellipse cx="${x}" cy="${y}" rx="${r * .9}" ry="${r * .72}" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="3"/>`;
  } else { // faceted cut stone: table, crown and pavilion facets
    const [m, l, d] = STONES[id], w = r, h = r * .45, p = r * .95;
    s += `<g filter="url(#ppr)"><path d="M${x - w},${y - h * .2} L${x - w * .55},${y - h} L${x + w * .55},${y - h} L${x + w},${y - h * .2} L${x},${y + p}Z" fill="${m}"/></g>`;
    s += `<path d="M${x - w * .55},${y - h} L${x + w * .55},${y - h} L${x + w * .3},${y - h * .2} L${x - w * .3},${y - h * .2}Z" fill="${l}" opacity=".9"/>`;
    s += `<path d="M${x - w},${y - h * .2} L${x - w * .3},${y - h * .2} L${x},${y + p}Z" fill="${d}" opacity=".55"/><path d="M${x + w},${y - h * .2} L${x + w * .3},${y - h * .2} L${x},${y + p}Z" fill="${l}" opacity=".35"/>`;
    s += `<path d="M${x - w * .3},${y - h * .2} L${x + w * .3},${y - h * .2} L${x},${y + p}Z" fill="${m}" opacity=".6"/>`;
  }
  return s + star(x + r * .55, y - r * .5, r * .16 * (.6 + sp * .6), '#fff', .6 + .4 * sp) + `</g>`;
}
var ground = (col, op) => `<rect x="0" y="${GY + 255}" width="1080" height="1400" fill="${col}" opacity="${op}"/>`;

var SCENES = {
  hook(u, D, t) { // twelve gems appear one by one in an arc above her
    let s = '';
    ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'].forEach((id, i) => { const a = Math.PI * (1.08 + i / 11 * .84), x = 540 + Math.cos(a) * 370, y = 1290 + Math.sin(a) * 370, o = cl((u - .3 - i * .12) / .2);
      if (o > 0) s += `<g opacity="${o}">${gem(id, x, y, 30, t + i)}</g>`; });
    return s + woman(GX, GY, SC, { la: 70, ra: 70, look: 12 }, t);
  },
  jan(u, D, t) { // protection & loyalty: a glowing shield forms in front of her
    const p = eb((u - .5) / .6);
    let s = gem('jan', 540, SY, 110, t);
    s += `<g transform="translate(${GX + 160},${GY + 120}) scale(${p})" filter="url(#ppr)"><path d="M0,-80 L70,-56 Q70,40 0,86 Q-70,40 -70,-56Z" fill="#a3152c"/><path d="M0,-60 L50,-42 Q50,30 0,64 Q-50,30 -50,-42Z" fill="none" stroke="${C.gold}" stroke-width="5"/></g>`;
    return s + woman(GX - 60, GY, SC, { la: 10, ra: 70, look: 4 }, t);
  },
  feb(u, D, t) { // calm, clear mind: slow ripples, everything quiets
    let s = gem('feb', 540, SY, 110, t);
    for (let k = 0; k < 4; k++) { const r = ((u * 90 + k * 90) % 360); s += `<circle cx="${GX}" cy="${GY + 40}" r="${r}" fill="none" stroke="#b88ef0" stroke-width="3" opacity="${(1 - r / 360) * .6}"/>`; }
    return s + woman(GX, GY, SC, { la: 115, ra: 115, look: -6 }, t);
  },
  mar(u, D, t) { // sailors' courage: waves and a little ship
    let s = gem('mar', 540, SY, 110, t) + ground('#2f6f8a', .85);
    for (let k = 0; k < 3; k++) s += `<path d="M0,${GY + 270 + k * 40} ${Array.from({ length: 12 }, (_, i) => `q45,${-18 + (i % 2) * 0} 90,0`).join(' ')}" transform="translate(${-((u * 60 + k * 30) % 90)},0)" stroke="#b4eef6" stroke-width="4" fill="none" opacity="${.6 - k * .15}"/>`;
    const bx = 760 + Math.sin(u) * 20, by = GY + 230 + Math.sin(u * 2.5) * 8;
    s += `<g transform="translate(${bx},${by}) rotate(${Math.sin(u * 2.5) * 5})" filter="url(#ppr)"><path d="M-70,0 L70,0 L50,30 L-50,30Z" fill="#7a4a2e"/><rect x="-3" y="-110" width="6" height="110" fill="#5e3420"/><path d="M4,-104 L60,-20 L4,-20Z" fill="#fff6ea"/></g>`;
    return s + woman(GX - 140, GY, SC, { la: 20, ra: 60, look: 6 }, t);
  },
  apr(u, D, t) { // strong, almost unbreakable: a hammer bounces off with sparks
    let s = gem('apr', 540, SY, 110, t);
    const h = cl((u - .4) / .5), hit = u > .9 && u < 1.3;
    s += `<g transform="translate(${720},${GY - 20}) rotate(${-50 + 60 * eo(h) - (u > .9 ? 30 * eo((u - .9) / .5) : 0)})" filter="url(#ppr)"><rect x="-6" y="0" width="12" height="150" rx="5" fill="#b08a5e"/><rect x="-40" y="-26" width="80" height="34" rx="6" fill="#8a94a8"/></g>`;
    if (hit) for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI * 2; s += `<line x1="${GX + 90 + Math.cos(a) * 20}" y1="${GY + 100 + Math.sin(a) * 20}" x2="${GX + 90 + Math.cos(a) * 60}" y2="${GY + 100 + Math.sin(a) * 60}" stroke="#fff" stroke-width="4" stroke-linecap="round" filter="url(#glow)"/>`; }
    return s + woman(GX - 40, GY, SC, { la: 60, ra: 20, look: 4 }, t);
  },
  may(u, D, t) { // love and new beginnings: green shoots and a heart sprout
    let s = gem('may', 540, SY, 110, t);
    for (let k = 0; k < 7; k++) { const g = eo((u - .2 - k * .15) / .7), x = 170 + k * 120; s += `<path d="M${x},${GY + 255} q-8,${-40 * g} 0,${-80 * g}" stroke="#4fd08e" stroke-width="5" fill="none"/><ellipse cx="${x - 12 * g}" cy="${GY + 215 - 40 * g}" rx="${14 * g}" ry="${7 * g}" fill="#4fd08e"/><ellipse cx="${x + 12 * g}" cy="${GY + 225 - 40 * g}" rx="${14 * g}" ry="${7 * g}" fill="#169a5a"/>`; }
    s += heart(GX + 150, GY + 60 - eo((u - 1.4) / .8) * 60, 1.4, C.rose, cl((u - 1.4) / .3));
    return s + woman(GX - 40, GY, SC, { la: 30, ra: 30, look: 6 }, t);
  },
  jun(u, D, t) { // wisdom born from the sea: a shell opens to reveal the pearl
    let s = gem('jun', 540, SY, 110, t) + ground('#2f6f8a', .8);
    const o = eo((u - .4) / .7), x = GX + 170, y = GY + 225;
    s += `<g filter="url(#ppr)"><path d="M${x - 70},${y} Q${x},${y + 40} ${x + 70},${y}Z" fill="#f5c3ba"/><g transform="rotate(${-40 * o} ${x - 70} ${y})"><path d="M${x - 70},${y} Q${x},${y - 60} ${x + 70},${y}Z" fill="#f5c3ba"/></g></g>`;
    s += `<circle cx="${x}" cy="${y - 10}" r="${16 * o}" fill="#fff" filter="url(#glow)"/>`;
    return s + woman(GX - 120, GY, SC, { la: 20, ra: 60, look: -4 }, t);
  },
  jul(u, D, t) { // passion: a flame-heart burns brighter
    let s = gem('jul', 540, SY, 110, t);
    const f = 1 + .1 * Math.sin(u * 12);
    s += `<g transform="translate(${GX + 150},${GY + 120}) scale(${f * eb((u - .3) / .5)})"><path d="M0,-80 C40,-40 50,-10 34,16 C24,32 -24,32 -34,16 C-50,-10 -40,-40 0,-80Z" fill="#ff4d6a" filter="url(#glow)"/>${heart(0, -8, 1.2, '#ffd27a', 1)}</g>`;
    return s + woman(GX - 60, GY, SC, { la: 20, ra: 85, look: 4 }, t);
  },
  aug(u, D, t) { // chases away the dark: a dark cloud recoils from a beam of light
    let s = gem('aug', 540, SY, 110, t);
    const b = eo((u - .3) / .8);
    s += `<g opacity="${1 - b}" transform="translate(${b * 300},${-b * 100})" filter="url(#ppr)"><circle cx="760" cy="${GY - 60}" r="70" fill="#2a1d30"/><circle cx="830" cy="${GY - 80}" r="80" fill="#2a1d30"/><circle cx="900" cy="${GY - 50}" r="60" fill="#2a1d30"/></g>`;
    s += `<path d="M${GX + 30},${GY + 70} L${1080},${GY - 300} L${1080},${GY - 40}Z" fill="#cfee7a" opacity="${.3 * b}" filter="url(#blur8)"/>`;
    return s + woman(GX - 40, GY, SC, { la: 10, ra: 100, look: 10 }, t);
  },
  sep(u, D, t) { // wisdom and truth: an open book's pages turn, stars rise
    let s = gem('sep', 540, SY, 110, t);
    const pg = (u * 2) % 1;
    s += `<g transform="translate(${GX + 160},${GY + 140})" filter="url(#ppr)"><path d="M-80,-40 L0,-30 L0,40 L-80,30Z" fill="#fff6ea"/><path d="M80,-40 L0,-30 L0,40 L80,30Z" fill="#f2e6d8"/></g><path d="M${GX + 160},${GY + 110} L${GX + 160 + 80 * Math.cos(pg * Math.PI)},${GY + 100} L${GX + 160 + 80 * Math.cos(pg * Math.PI)},${GY + 170} L${GX + 160},${GY + 180}Z" fill="#fff" opacity=".9"/>`;
    for (let k = 0; k < 5; k++) { const ph = (u * .7 + k / 5) % 1; s += star(GX + 140 + k * 12, GY + 80 - ph * 220, 8, '#5b86e8', 1 - ph); }
    return s + woman(GX - 80, GY, SC, { la: 80, ra: 20, look: -6 }, t);
  },
  oct(u, D, t) { // hope and imagination: colorful dream shapes float upward
    let s = gem('oct', 540, SY, 110, t);
    const cols = ['#7fe6da', '#ff8fb8', '#ffd27a', '#8eb8ff', '#b4f07a'];
    for (let k = 0; k < 10; k++) { const ph = (u * .5 + k / 10) % 1, x = GX - 200 + (k * 97) % 440; s += `<circle cx="${x + Math.sin(ph * 6 + k) * 30}" cy="${GY + 200 - ph * 520}" r="${10 + (k % 3) * 6}" fill="${cols[k % 5]}" opacity="${(1 - ph) * .8}"/>`; }
    return s + woman(GX, GY, SC, { la: 140, ra: 140, look: 14 }, t);
  },
  nov(u, D, t) { // warmth and strength: a warm sun rises behind her and wraps the scene in gold
    const r = eio(u / 2);
    let s = `<circle cx="${GX}" cy="${GY + 280 - r * 200}" r="${140}" fill="#ffd27a" opacity=".85" filter="url(#glow)"/><rect x="0" y="-400" width="1080" height="2800" fill="#f2a33a" opacity="${.1 * r}"/>`;
    s += gem('nov', 540, SY, 110, t);
    return s + woman(GX, GY, SC, { la: 25 + 40 * r, ra: 25 + 40 * r, look: 8 }, t);
  },
  dec(u, D, t) { // traveler's protection: a compass and a dotted path to the horizon
    let s = gem('dec', 540, SY, 110, t);
    s += `<path d="M${GX},${GY + 255} Q${GX + 200},${GY + 150} 980,${GY + 70}" stroke="#7fe6da" stroke-width="5" fill="none" stroke-dasharray="${12} 16" stroke-dashoffset="${-u * 40}" opacity=".8"/>`;
    s += `<g transform="translate(${GX - 220},${GY + 130})" filter="url(#ppr)"><circle r="50" fill="#fff6ea"/><circle r="42" fill="none" stroke="${C.gold}" stroke-width="4"/><g transform="rotate(${20 + Math.sin(u * 3) * 25})"><path d="M0,-34 L8,0 L-8,0Z" fill="#c8102e"/><path d="M0,34 L8,0 L-8,0Z" fill="#36c2b4"/></g></g>`;
    const w = eo(u / D) * 120;
    return s + woman(GX + w * .6, GY - w * .25, SC * (1 - w / 900), { la: 25 + Math.sin(u * 6) * 15, ra: 25 - Math.sin(u * 6) * 15, look: 6 }, t);
  },
  cta(u, D, t) {
    let s = '';
    ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'].forEach((id, i) => { const a = -Math.PI / 2 + i / 12 * Math.PI * 2, o = cl((u - i * .05) / .2); if (o > 0) s += `<g opacity="${o}">${gem(id, 540 + Math.cos(a) * 300, 720 + Math.sin(a) * 300, 30, t + i)}</g>`; });
    s += `<g transform="translate(540,${720 - LIFT})" opacity="${eo((u - .6) / .5)}"><rect x="-180" y="-62" width="360" height="124" rx="28" fill="#fff6ea"/><path d="M-30,60 L-58,98 L4,60Z" fill="#fff6ea"/><text x="0" y="16" text-anchor="middle" font-family="Cormorant" font-weight="600" font-size="46" fill="${C.sky2}">mine is opal ✦</text></g>`;
    return s + woman(GX - 170, GY, SC, { la: 12, ra: 12, look: 10 }, t) + man(GX + 170, GY, SC, { la: 8, ra: 30, look: 8 }, t, { flip: true });
  },
};
