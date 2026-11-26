// Shared prop library (scene coords, flat style). Namespaced as PROP.* so scene files can keep their own helpers.
// Grouped by topic: spiritual (candle, crystal, incense, crystalBall, dreamcatcher, tarot), growth (journal, plant, hourglass,
// note, mirror, key), astrology (tarot, crystalBall), everyday (envelope, tea).
var PROP = {
  candle(x, y, s = 1, t = 0, lit = 1) {
    const f = 1 + .12 * Math.sin(t * 13 + x);
    return `<g transform="translate(${x},${y}) scale(${s})"><circle cy="-62" r="${50 * lit}" fill="#ffc07a" opacity=".3" filter="url(#blur20)"/>
      <g filter="url(#ppr)"><rect x="-14" y="-40" width="28" height="44" rx="4" fill="${C.cream}"/><path d="M-14,-36 q7,8 14,0 q7,-8 14,0" fill="#efe2cc"/></g>
      <line x1="0" y1="-40" x2="0" y2="-46" stroke="#3a2230" stroke-width="2"/>
      <path transform="scale(${lit},${lit * f})" d="M0,-46 C-8,-56 -5,-70 0,-82 C5,-70 8,-56 0,-46Z" fill="#ffc07a"/><circle cy="-56" r="${3 * lit}" fill="#fff6d8"/></g>`;
  },
  crystal(x, y, s = 1, col = '#c9b6f0', t = 0) {
    const g = .5 + .5 * Math.sin(t * 2 + x);
    return `<g transform="translate(${x},${y}) scale(${s})"><circle cy="-34" r="44" fill="${col}" opacity="${.18 + .12 * g}" filter="url(#blur20)"/>
      <g filter="url(#ppr)"><path d="M-18,0 L-22,-40 L-8,-70 L4,-44 Z" fill="${col}"/><path d="M-8,-70 L4,-44 L-4,0 L-18,0 L-22,-40Z" fill="#fff" opacity=".18"/>
      <path d="M2,0 L6,-56 L18,-84 L28,-54 L22,0Z" fill="${col}"/><path d="M18,-84 L28,-54 L22,0 L14,0Z" fill="#000" opacity=".12"/></g></g>`;
  },
  incense(x, y, s = 1, t = 0) {
    let smoke = ''; for (let k = 0; k < 3; k++) { const ph = (t * .4 + k / 3) % 1; smoke += `<path d="M${Math.sin(ph * 6 + k) * 8},${-60 - ph * 120} q-10,-16 0,-32 q10,-16 0,-32" stroke="#efe6f6" stroke-width="3" fill="none" opacity="${(1 - ph) * .55}"/>`; }
    return `<g transform="translate(${x},${y}) scale(${s})"><ellipse cy="0" rx="34" ry="9" fill="${C.m1}" filter="url(#ppr)"/><line x1="0" y1="-4" x2="10" y2="-62" stroke="#7a4a3e" stroke-width="3"/><circle cx="10" cy="-62" r="3" fill="#ff8f6a"/>${smoke}</g>`;
  },
  crystalBall(x, y, s = 1, t = 0) {
    return `<g transform="translate(${x},${y}) scale(${s})"><circle cy="-56" r="80" fill="#c9b6f0" opacity=".2" filter="url(#blur20)"/>
      <g filter="url(#ppr)"><path d="M-36,0 L36,0 L26,-18 L-26,-18Z" fill="${C.gold}"/></g>
      <circle cy="-60" r="44" fill="#b9a6d6" opacity=".85"/><circle cx="${Math.sin(t) * 12}" cy="${-60 + Math.cos(t * 1.3) * 10}" r="16" fill="#fff6ea" opacity=".35" filter="url(#blur8)"/>
      <circle cx="-14" cy="-76" r="9" fill="#fff" opacity=".55"/><circle cy="-60" r="44" fill="none" stroke="#fff" stroke-opacity=".4" stroke-width="2"/></g>`;
  },
  dreamcatcher(x, y, s = 1, t = 0) {
    const sw = Math.sin(t * 1.4) * 5; let web = ''; for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI * 2; web += `<line x1="0" y1="0" x2="${Math.cos(a) * 46}" y2="${Math.sin(a) * 46}"/>`; }
    const feather = (fx, len) => `<g transform="translate(${fx},48) rotate(${sw})"><line x1="0" y1="0" x2="0" y2="${len}" stroke="${C.cream}" stroke-width="2"/><ellipse cx="0" cy="${len + 16}" rx="7" ry="18" fill="${C.cream}"/><circle cx="0" cy="${len - 4}" r="4" fill="${C.rose}"/></g>`;
    return `<g transform="translate(${x},${y}) scale(${s}) rotate(${sw * .4})"><line x1="0" y1="-120" x2="0" y2="-50" stroke="${C.cream}" stroke-width="2"/>
      <g stroke="${C.gold2}" stroke-width="1.6" opacity=".8">${web}</g><circle r="22" fill="none" stroke="${C.gold2}" stroke-width="1.6"/><circle r="50" fill="none" stroke="${C.gold}" stroke-width="6"/>
      ${feather(-30, 24)}${feather(0, 40)}${feather(30, 24)}</g>`;
  },
  tarot(x, y, s = 1, flip = 1, face = '☾', t = 0) {   // flip: 0 = back, 1 = face (animate 0→1 for a card turn)
    const sx = Math.abs(Math.cos(flip * Math.PI)), front = flip > .5;
    return `<g transform="translate(${x},${y}) scale(${s * Math.max(.04, sx)},${s})" filter="url(#ppr)"><rect x="-60" y="-100" width="120" height="200" rx="10" fill="${front ? C.cream : C.sky2}"/>
      <rect x="-50" y="-90" width="100" height="180" rx="6" fill="none" stroke="${C.gold}" stroke-width="3"/>
      ${front ? `<circle cy="-14" r="34" fill="${C.hz2}" opacity=".6"/><text y="2" text-anchor="middle" dominant-baseline="central" font-family="DejaVu Sans" font-size="54" fill="${C.sky2}">${face}</text>${[-1, 1].map(d => `<path transform="translate(${d * 32},64)" d="M0,-8 L4,0 L0,8 L-4,0Z" fill="${C.gold}"/>`).join('')}`
        : `<path d="M0,-50 L14,0 L0,50 L-14,0Z" fill="${C.gold}" opacity=".8"/><circle r="20" fill="none" stroke="${C.gold}" stroke-width="2"/>`}</g>`;
  },
  journal(x, y, s = 1, open = 1, write = 0) {   // write 0..1 = lines appear
    let lines = ''; for (let k = 0; k < 4; k++) lines += `<line x1="8" y1="${-30 + k * 16}" x2="${8 + 46 * cl(write * 4 - k)}" y2="${-30 + k * 16}" stroke="${C.sky2}" stroke-width="3" stroke-linecap="round"/>`;
    const w = 70 * open;
    return `<g transform="translate(${x},${y}) scale(${s})" filter="url(#ppr)"><path d="M0,-50 L${-w},-56 L${-w},40 L0,46Z" fill="#f1e2cb"/><path d="M0,-50 L70,-56 L70,40 L0,46Z" fill="${C.cream}"/>${lines}
      <rect x="-3" y="-52" width="6" height="98" fill="${C.rose}"/></g>`;
  },
  plant(x, y, s = 1, grow = 1, t = 0) {
    let leaves = ''; for (let k = 0; k < 5; k++) { const q = cl(grow * 5 - k), a = -60 + k * 30 + Math.sin(t * 1.5 + k) * 4, L = 46 + (k % 2) * 16;
      leaves += `<g transform="translate(0,-34) rotate(${a})"><ellipse cx="0" cy="${-L / 2 * q}" rx="${11 * q}" ry="${L / 2 * q}" fill="${k % 2 ? '#9aac74' : '#b5c98a'}"/></g>`; }
    return `<g transform="translate(${x},${y}) scale(${s})">${leaves}<g filter="url(#ppr)"><path d="M-30,-36 L30,-36 L22,0 L-22,0Z" fill="${C.rose}"/><rect x="-34" y="-42" width="68" height="10" rx="4" fill="${C.hz}"/></g></g>`;
  },
  hourglass(x, y, s = 1, p = 0, t = 0) {   // p 0..1 sand fallen
    return `<g transform="translate(${x},${y}) scale(${s})" filter="url(#ppr)"><rect x="-40" y="-104" width="80" height="12" rx="4" fill="${C.gold}"/><rect x="-40" y="0" width="80" height="12" rx="4" fill="${C.gold}"/>
      <path d="M-30,-92 L30,-92 L4,-46 L30,0 L-30,0 L-4,-46Z" fill="#fff6ea" opacity=".55"/>
      <path d="M${-24 * (1 - p)},-86 L${24 * (1 - p)},-86 L0,${-50}Z" fill="#e7c98e"/><path d="M-26,0 L26,0 L0,${-4 - 34 * p}Z" fill="#e7c98e"/>
      ${p < 1 ? `<line x1="0" y1="-48" x2="0" y2="-4" stroke="#e7c98e" stroke-width="2" stroke-dasharray="3 4" stroke-dashoffset="${-t * 30}"/>` : ''}</g>`;
  },
  note(x, y, s = 1, txt = 'I am enough', rot = -4, col = '#ffe6a8') {   // affirmation sticky note
    return `<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})" filter="url(#ppr)"><rect x="-80" y="-60" width="160" height="120" rx="4" fill="${col}"/><rect x="-80" y="-60" width="160" height="16" fill="#000" opacity=".06"/>
      <text y="10" text-anchor="middle" font-family="Cormorant" font-style="italic" font-size="30" fill="${C.sky1}">${txt}</text></g>`;
  },
  mirror(x, y, s = 1, glow = 0) {
    return `<g transform="translate(${x},${y}) scale(${s})"><ellipse cy="-110" rx="${90 + 40 * glow}" ry="${130 + 40 * glow}" fill="${C.gold2}" opacity="${.25 * glow}" filter="url(#blur20)"/>
      <g filter="url(#ppr)"><rect x="-6" y="-20" width="12" height="40" fill="${C.gold}"/><ellipse cy="-110" rx="70" ry="100" fill="${C.gold}"/><ellipse cy="-110" rx="58" ry="88" fill="#e9e2f2"/></g>
      <path d="M-30,-170 q-10,30 0,60" stroke="#fff" stroke-width="6" opacity=".6" fill="none"/></g>`;
  },
  key(x, y, s = 1, rot = 0) {
    return `<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})" filter="url(#glow)"><circle r="16" fill="none" stroke="${C.gold}" stroke-width="7"/><rect x="14" y="-4" width="56" height="8" fill="${C.gold}"/><rect x="54" y="4" width="7" height="14" fill="${C.gold}"/><rect x="40" y="4" width="7" height="10" fill="${C.gold}"/></g>`;
  },
  envelope(x, y, s = 1, open = 0) {
    return `<g transform="translate(${x},${y}) scale(${s})" filter="url(#ppr)"><rect x="-60" y="-38" width="120" height="76" rx="6" fill="${C.cream}"/>
      <path d="M-60,-38 L0,${-38 + 44 * (1 - 2 * open)} L60,-38" fill="#f1e2cb"/>${heart(0, -4, 1, C.rose)}</g>`;
  },
};
