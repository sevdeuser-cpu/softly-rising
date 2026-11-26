// Pro motion-design transitions. Each TRX.type(a, b, p, t) returns the frame SVG while cutting from segment a to b
// (p: 0 → 1 across the transition window). Built on strong ease curves, soft-edged masks, staggered layers and
// velocity-based motion blur instead of hard clips and white flashes.
var eQuint = x => { x = cl(x); return x < .5 ? 16 * x ** 5 : 1 - Math.pow(-2 * x + 2, 5) / 2; };
var eExpo = x => { x = cl(x); return x === 0 ? 0 : x === 1 ? 1 : x < .5 ? Math.pow(2, 20 * x - 10) / 2 : (2 - Math.pow(2, -20 * x + 10)) / 2; };
var vel = (f, p) => Math.abs(f(p + .01) - f(p - .01)) / .02;            // ease speed → motion-blur amount
var full = (k, t) => sky(t) + sceneSVG(k, t);                             // a scene layer that owns its sky
var TRSEED = i => { const x = Math.sin(i * 91.7 + 13.1) * 43758.5; return x - Math.floor(x); };

var TRX = {
  // three palette bands sweep across on a diagonal, staggered; they peel away in reverse to reveal the next scene
  shapes(a, b, p, t) {   // three gradient bands sweep across on a diagonal; the next scene is revealed right behind the last one
    const cols = [PAL.gold, PAL.hz, PAL.sky2], w = [240, 300, 380], X = i => lerp(-1300, 2400, eio((p - i * .08) / .76));
    const rot = 'translate(540 960) rotate(-18)', trail = X(2) - w[2];
    let s = `<defs>${cols.map((c, i) => `<linearGradient id="shg${i}" x1="0" x2="1"><stop offset="0" stop-color="${c}" stop-opacity=".85"/><stop offset="1" stop-color="${c}"/></linearGradient>`).join('')}` +
      `<clipPath id="shc"><rect transform="${rot}" x="-3200" y="-2200" width="${Math.max(0, 3200 + trail)}" height="4400"/></clipPath></defs>`;
    s += full(a, t) + `<g clip-path="url(#shc)">${full(b, t)}</g>`;
    cols.forEach((c, i) => { const x = X(i) - w[i];
      s += `<g transform="${rot}"><rect x="${x}" y="-2200" width="${w[i]}" height="4400" fill="url(#shg${i})"/><rect x="${x + w[i] - 10}" y="-2200" width="10" height="4400" fill="#fff" opacity=".45"/>` +
        `<rect x="${x + w[i]}" y="-2200" width="70" height="4400" fill="#000" opacity=".14" filter="url(#blur8)"/></g>`; });
    return s;
  },
  // directional push with eased overlap, a slight dip in scale and velocity-driven motion blur
  push(a, b, p, t, dx = -1, dy = 0) {
    const q = eQuint(p), sd = Math.min(70, vel(eQuint, p) * 22), sc = 1 - .05 * Math.sin(p * Math.PI);
    const f = `<defs><filter id="pmb" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="${dx ? sd : 0} ${dy ? sd : 0}"/></filter></defs>`;
    const tr = (o) => `translate(540 960) scale(${sc}) translate(-540 -960) translate(${dx * 1080 * o} ${dy * 1920 * o})`;
    return f + `<g filter="url(#pmb)"><g transform="${tr(q)}">${full(a, t)}</g><g transform="${tr(q - 1)}">${full(b, t)}</g></g>`;
  },
  pushR(a, b, p, t) { return TRX.push(a, b, p, t, 1, 0); },
  pushV(a, b, p, t) { return TRX.push(a, b, p, t, 0, -1); },
  // light bloom: the old scene drifts forward and burns out, the new one settles in, with an anamorphic streak
  bloom(a, b, p, t) {
    const pk = Math.pow(Math.sin(p * Math.PI), 1.4), ia = 1 - cl((p - .38) / .24), sa = 1 + .07 * eQuint(p), sb = 1.07 - .07 * eQuint(p);
    return `<defs><radialGradient id="blm" cx=".5" cy=".45" r=".7"><stop offset="0" stop-color="#fffaf0"/><stop offset=".35" stop-color="${PAL.hz2}" stop-opacity=".75"/><stop offset="1" stop-color="${PAL.hz}" stop-opacity="0"/></radialGradient></defs>` +
      `<g transform="translate(540 900) scale(${sb}) translate(-540 -900)">${full(b, t)}</g>` +
      `<g opacity="${ia}" transform="translate(540 900) scale(${sa}) translate(-540 -900)">${full(a, t)}</g>` +
      `<rect width="1080" height="1920" fill="url(#blm)" opacity="${pk}" style="mix-blend-mode:screen"/>` +
      `<ellipse cx="540" cy="880" rx="${700 + 400 * pk}" ry="7" fill="${PAL.gold2}" opacity="${.9 * pk}" filter="url(#blur8)" style="mix-blend-mode:screen"/>` +
      `<rect width="1080" height="1920" fill="#fff6ea" opacity="${.18 * pk}" style="mix-blend-mode:screen"/>`;
  },
  // stardust: particles spiral into a vortex, then burst outward as a soft-edged circle reveals the next scene
  stardust(a, b, p, t) {
    const R = 1650 * eQuint((p - .42) / .58), cx = 540, cy = 900;
    let s = `<defs><radialGradient id="sdg"><stop offset=".8" stop-color="#fff"/><stop offset="1" stop-color="#000"/></radialGradient><mask id="sdm"><rect width="1080" height="1920" fill="#000"/><circle cx="${cx}" cy="${cy}" r="${R}" fill="url(#sdg)"/></mask></defs>`;
    s += `<g opacity="${1 - .35 * cl(p / .45)}">${full(a, t)}</g>` + (R > 1 ? `<g mask="url(#sdm)">${full(b, t)}</g>` : '');
    for (let i = 0; i < 150; i++) {
      const r0 = 300 + TRSEED(i) * 900, a0 = TRSEED(i + 300) * Math.PI * 2, sz = 2 + TRSEED(i + 600) * 5;
      const inq = eQuint(cl(p / .48)), outq = eQuint(cl((p - .45) / .55));
      const r = p < .48 ? r0 * (1 - inq) + 40 * inq : 40 + (r0 + 900) * outq, ang = a0 + 4 * inq + 1.5 * outq;
      const op = p < .48 ? cl(p / .15) : 1 - outq;
      s += `<circle cx="${cx + Math.cos(ang) * r}" cy="${cy + Math.sin(ang) * r * .85}" r="${sz * (1 + inq * .6)}" fill="${i % 4 ? PAL.gold2 : '#fffaf0'}" opacity="${op}" filter="url(#glow)"/>`;
    }
    return s + `<circle cx="${cx}" cy="${cy}" r="${80 * Math.sin(cl(p / .9) * Math.PI)}" fill="#fffaf0" opacity=".5" filter="url(#blur20)"/>`;
  },
  // soft circular reveal from the medallion point, chased by two thin gold rings
  rings(a, b, p, t) {
    const q = eExpo(p), R = 1700 * q, cx = 540, cy = 610;
    let s = `<defs><radialGradient id="rgg"><stop offset=".86" stop-color="#fff"/><stop offset="1" stop-color="#000"/></radialGradient><mask id="rgm"><rect width="1080" height="1920" fill="#000"/><circle cx="${cx}" cy="${cy}" r="${R}" fill="url(#rgg)"/></mask></defs>`;
    s += `<g transform="translate(540 960) scale(${1 + .04 * q}) translate(-540 -960)">${full(a, t)}</g><g mask="url(#rgm)" transform="translate(540 960) scale(${1.05 - .05 * q}) translate(-540 -960)">${full(b, t)}</g>`;
    [[.97, 5], [.84, 2.5]].forEach(([f, w]) => { if (q > .02 && q < .98) s += `<circle cx="${cx}" cy="${cy}" r="${R * f}" fill="none" stroke="${PAL.gold}" stroke-width="${w}" opacity="${1 - q}" filter="url(#glow)"/>`; });
    return s;
  },
  // ink bloom: organic blobs spread from several seeds (turbulence-displaced edges) until the new scene covers all
  ink(a, b, p, t) {
    const seeds = [[180, 1500, 0], [880, 1300, .08], [520, 700, .16], [200, 500, .22], [900, 300, .26], [560, 1800, .1]];
    let m = '';
    seeds.forEach(([x, y, d]) => { const r = 1250 * eQuint((p - d) / (1 - d * .8)); if (r > 0) m += `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff"/>`; });
    return `<defs><filter id="inkf" x="-20%" y="-20%" width="140%" height="140%"><feTurbulence type="fractalNoise" baseFrequency=".012" numOctaves="3" seed="4"/><feDisplacementMap in="SourceGraphic" scale="${120 * Math.sin(p * Math.PI) + 10}" xChannelSelector="R" yChannelSelector="G"/><feGaussianBlur stdDeviation="3"/></filter>` +
      `<mask id="inkm"><rect width="1080" height="1920" fill="#000"/><g filter="url(#inkf)">${m}</g></mask></defs>` + full(a, t) + `<g mask="url(#inkm)">${full(b, t)}</g>`;
  },
};
