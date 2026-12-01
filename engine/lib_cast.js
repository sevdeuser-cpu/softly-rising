// Supporting cast (flat, faceless, same proportions/pose API as woman()/man()): person(x, y, sc, pose, t, {who, flip, op}) + cat().
// The blonde girl (woman) stays the main character; these give each video other faces. Content stays gender-neutral ("you").
var CAST = {
  mira: { hair: 'curly', hairCol: '#2a1a22', skin: '#8a5a44', skin2: '#74493a', top: '#9aac74', bottom: 'dress', botCol: '#9aac74' },
  nana: { hair: 'bun', hairCol: '#ece6ee', skin: '#f0cdb8', skin2: '#dcb39d', top: '#6c3c5e', bottom: 'skirt', botCol: '#4a2c45', acc: 'shawl', accCol: '#c98a95' },
  kai:  { hair: 'short', hairCol: '#6b3e2e', skin: '#c98f6a', skin2: '#b07a58', top: '#e0a86e', bottom: 'pants', botCol: '#3a2140' },
  ren:  { hair: 'bob', hairCol: '#1f1420', skin: '#e8b896', skin2: '#d6a37f', top: '#b99ad6', bottom: 'skirt', botCol: '#6c4a8e', acc: 'glasses' },
  kid:  { hair: 'short', hairCol: '#5a3424', skin: '#f0c4a4', skin2: '#dca98a', top: '#f2c14e', bottom: 'pants', botCol: '#4f8fb0' },   // draw at ~0.72 scale
  grandpa: { hair: 'short', hairCol: '#e6e2ea', skin: '#ecc8b0', skin2: '#d8b098', top: '#7f9a74', bottom: 'pants', botCol: '#3a2a40', acc: 'glasses' },
  noor: { hair: 'wrap', hairCol: '#c4462e', skin: '#a8714f', skin2: '#8f5e41', top: '#f6e3c6', bottom: 'dress', botCol: '#e9786a' },
};
function person(x, y, sc, pose, t, o = {}) {
  const P = CAST[o.who || 'mira'], op = o.op ?? 1, flip = o.flip ? -1 : 1, br = Math.sin(t * 2.1 + x) * 1.2, sway = Math.sin(t * 1.3 + x) * 2.5;
  const arm = (sx, ang, side) => `<g transform="translate(${sx},60) rotate(${ang * side})"><path d="M-4.5,0 L4.5,0 L3.6,52 L-3.6,52Z" fill="${P.top}"/><path d="M-3.6,40 L3.6,40 L3.4,52 L-3.4,52Z" fill="${P.skin}"/><circle cx="0" cy="54" r="4.2" fill="${P.skin}"/></g>`;
  let legs = '', body = '';
  if (P.bottom === 'pants') { legs = `<rect x="-12" y="128" width="10" height="122" rx="4" fill="${P.botCol}"/><rect x="2" y="128" width="10" height="122" rx="4" fill="${P.botCol}" opacity=".85"/>`;
    body = `<path d="M-16,54 L16,54 L15,134 L-15,134Z" fill="${P.top}"/><path d="M-15,126 L15,126 L15,134 L-15,134Z" fill="#000" opacity=".12"/>`; }
  else { legs = `<rect x="-5" y="186" width="4.5" height="62" rx="2" fill="${P.skin2}"/><rect x="1.5" y="186" width="4.5" height="62" rx="2" fill="${P.skin}"/>`;
    const hem = P.bottom === 'dress' ? 206 : 222, w = P.bottom === 'dress' ? 40 : 30;
    body = `<path d="M-13,54 L13,54 L15,${P.bottom === 'dress' ? 92 : 104} L${w + sway},${hem + br} C${10 + sway},${hem + 8 + br} ${-20 + sway * .6},${hem + 8 + br} ${-w + sway * .6},${hem + br} L-15,${P.bottom === 'dress' ? 92 : 104}Z" fill="${P.botCol}"/>` +
      (P.bottom === 'skirt' ? `<path d="M-14,54 L14,54 L15,106 L-15,106Z" fill="${P.top}"/>` : '') + `<path d="M2,92 L15,92 L${w + sway},${hem + br} L${12 + sway},${hem + 4 + br}Z" fill="#000" opacity=".08"/>`; }
  let hairBack = '', hairTop = '';
  const hc = P.hairCol;
  if (P.hair === 'curly') { hairBack = [[-14, 16], [14, 16], [-18, 34], [18, 34], [0, 6], [-8, 46], [8, 46]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="11" fill="${hc}"/>`).join('');
    hairTop = [[-10, 10], [10, 10], [0, 6]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="9" fill="${hc}"/>`).join(''); }
  if (P.hair === 'bun') hairTop = `<path d="M-17,30 C-19,10 -6,8 0,8 C8,8 19,12 17,30 C12,16 -10,16 -17,30Z" fill="${hc}"/><circle cx="0" cy="6" r="9" fill="${hc}"/>`;
  if (P.hair === 'short') hairTop = `<path d="M-17,28 C-19,6 -4,4 2,4 C14,4 20,12 17,26 C12,14 -2,10 -17,28Z" fill="${hc}"/><path d="M-12,10 q8,-8 18,-4" stroke="${hc}" stroke-width="6" fill="none"/>`;
  if (P.hair === 'bob') { hairBack = `<path d="M-19,20 C-22,52 -16,54 -10,52 L10,52 C16,54 22,52 19,20Z" fill="${hc}"/>`; hairTop = `<path d="M-18,30 C-20,6 -6,4 0,4 C10,4 20,8 18,30 L18,24 C10,18 -2,16 -18,24Z" fill="${hc}"/>`; }
  if (P.hair === 'wrap') hairTop = `<path d="M-19,30 C-22,2 -4,-4 2,-4 C16,-4 22,8 19,30 C14,14 -12,14 -19,30Z" fill="${hc}"/><circle cx="12" cy="0" r="8" fill="${hc}"/><path d="M-16,22 Q0,14 16,22" stroke="#fff" stroke-opacity=".25" stroke-width="3" fill="none"/>`;
  const acc = P.acc === 'shawl' ? `<path d="M-20,54 Q0,78 20,54 L24,96 Q0,110 -24,96Z" fill="${P.accCol}"/>` : '';
  const glasses = P.acc === 'glasses' ? `<g stroke="${C.sky1}" stroke-width="1.8" fill="none"><circle cx="-6" cy="28" r="5"/><circle cx="7" cy="28" r="5"/><line x1="-1" y1="28" x2="2" y2="28"/></g>` : '';
  return `<g filter="url(#ppr)"><g transform="translate(${x},${y}) scale(${sc * flip},${sc}) rotate(${pose.lean || 0} 0 250)" opacity="${op}">
    <ellipse cx="0" cy="254" rx="36" ry="6" fill="#1a0a18" opacity=".3"/>${hairBack}
    ${arm(-14, pose.ra ?? 8, -1)}${legs}${body}${acc}
    <rect x="-4.5" y="40" width="9" height="16" fill="${P.skin2}"/>
    <g transform="rotate(${-(pose.look || 0)} 0 44)"><circle cx="0" cy="28" r="16.5" fill="${P.skin}"/>${hairTop}${glasses}</g>
    ${arm(14, pose.la ?? 8, 1)}</g></g>`;
}
// sitting cat; tail wags, ears twitch, optional look direction (flip)
function cat(x, y, sc, t, o = {}) {
  const col = o.col || '#3a2a3e', flip = o.flip ? -1 : 1, wag = Math.sin(t * 3 + x) * 12, tw = Math.sin(t * 7) > .95 ? 6 : 0;
  return `<g filter="url(#ppr)"><g transform="translate(${x},${y}) scale(${sc * flip},${sc})" opacity="${o.op ?? 1}">
    <ellipse cx="0" cy="62" rx="30" ry="5" fill="#000" opacity=".25"/>
    <path d="M18,56 Q${46 + wag * .3},50 ${40 + wag},${10 - Math.abs(wag) * .3}" stroke="${col}" stroke-width="7" fill="none" stroke-linecap="round"/>
    <path d="M-20,60 C-24,30 -14,8 0,8 C14,8 24,30 20,60Z" fill="${col}"/>
    <circle cx="0" cy="0" r="15" fill="${col}"/><path d="M-13,-6 L-11,${-24 + tw} L-3,-12Z M13,-6 L11,-24 L3,-12Z" fill="${col}"/>
    <circle cx="-5" cy="0" r="2.2" fill="${C.gold}"/><circle cx="5" cy="0" r="2.2" fill="${C.gold}"/></g></g>`;
}
