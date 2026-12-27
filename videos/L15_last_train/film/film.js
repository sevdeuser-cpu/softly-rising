// L15 shooting script: "The last train out of 2026". Shots hang on spoken words, never on fixed seconds.
export default function (C) {
  const { THREE, tex, label, x, W, H, TAU, cl, ss, lerp, rnd, back, SEG, w, DUR, SG, GL, seat, SX, T, at, proj } = C;
  const s = k => SEG[k].start, e = k => SEG[k].end;
  const tm = v => { if (typeof v == 'number') return v; const m = v.match(/^([a-z]+\d*|hook)(?:\.([a-z]+))?([-+][.\d]+)?$/); return (m[2] ? w(m[1], m[2]) : s(m[1])) + (+m[3] || 0) };
  const shots = [], cues = [], F = {};
  const S = (at, set, a, b, o = {}) => { shots.push({ id: at, t: Math.max(0, tm(at) - (at.includes('.') ? .3 : .28)), set, a, b, ...o }) };
  const fx = (v, k, g = .7) => cues.push([tm(v), k, g]);
  // carriage close-up on one passenger
  const P = (z, d = 2.2, o = {}) => [seat(z) + (o.x || 0), 1.3 + (o.y || 0), -.62 + d, seat(z) + (o.lx || 0), 1.2 + (o.ly || 0), -.62, 34];
  const PC = (at, z, o = {}) => S(at, 'carriage', P(z, o.d0 || 2.35, { x: o.x0 ?? -.18, lx: o.lx }), P(z, o.d1 || 1.95, { x: o.x1 ?? .12, lx: o.lx }), { focus: z, ...o });
  // people in the window: standing ones are cut by the sill, seated ones rest on it
  const SIT = new Set(['virgo5', 'virgo2', 'aries1', 'taurus0', 'cancer0', 'cancer2', 'leo2', 'aquarius1', 'aquarius5', 'pisces1', 'gemini0']), sit = c => { if (c.y !== undefined) return c; const k = c.k, now = t => { if (typeof k == 'string') return k; let i = k.length - 1; while (i && k[i][0] > t - .1) i--; return k[i][1] }, f = typeof c.h == 'number' ? c.h / 1.75 : 1; return { ...c, y: (t, _, q) => SIT.has(c.z + (q || now(t))[1]) ? -.02 : -.85, h: (t, _, q) => (c.z == 'virgo' && (q || now(t)) == 'b5' ? 1.45 : SIT.has(c.z + (q || now(t))[1]) ? 1.98 : 3.0 * f) } };
  const M = (at, bg, who, o = {}) => S(at, 'memory', o.a || [-.22, 1.62, 5.1, 0, 1.55, 0, 33], o.b || [.2, 1.6, 4.55, 0, 1.55, 0, 33], { bg, tone: { desk: '#e2a2ae', street: '#d8a0b8' }[bg], who: who.map(sit).map(c => ({ Z: -1.5, tint: [1.12, 1.0, 1.02], ro: 11, nb: 1, ...c })), ...o });
  const pl = (at, dress, a, b, who, o = {}) => S(at, 'platform', a, b, { dress, who, stop: 1, ...o });
  const fd = (at, dress, a, b, who, o = {}) => S(at, 'field', a, b, { dress, who, stop: 1, ...o });
  const sk = (at, dress, o = {}) => S(at, 'sky', o.a || [-.5, .2, 9.6, .2, .1, 0, 38], o.b || [.35, .35, 8.7, .3, .15, 0, 38], { dress, ...o });
  const tb = (at, dress, a, b, o = {}) => S(at, 'table', a, b, { dress, ...o });
  const go = (t0, a, b, d) => t => lerp(a, b, cl((t - t0) / d));
  const gp = a => t => a(t);
  // ---------- the platform ----------
  tb('hook', 'tickets', [-1.6, 3.1, 2.1, -.35, 0, -.15, 40], [.15, 3.75, 2.0, 0, 0, -.05, 40], { ease: 1, lift: (t, i) => [1, 3, 6, 8, 10].includes(i) ? back((t - w('hook', 'one') + .25 - .07 * i / 3) / .5) : 0 });
  { const d = t => t - s('h2');
    pl('h2', 'depart', [-3.6, 1.9, 7.6, 0, 1.45, -1, 38], [.4, 1.7, 6.2, .5, 1.4, -1, 38], [{ z: 'sagittarius', k: 'b0', x: t => -5.4 + 1.5 * d(t), Z: -.35, step: 8 }, { z: 'capricorn', k: 'b2', x: t => -2.7 + .55 * d(t), Z: -.55, step: 6 }, { z: 'cancer', k: 'b4', x: t => 4.4 - .5 * d(t), Z: .1, step: 6, flip: 1 }, { z: 'scorpio', k: 'b1', x: t => 2.4 - .42 * d(t), Z: -.4, step: 6, flip: 1 }, { z: 'libra', k: 'b0', x: -1.5, Z: .15 }, { z: 'pisces', k: 'b2', x: 3.3, Z: .75 }]) }
  S('h3', 'carriage', [4.2, 1.75, 4.6, 6.2, 1.3, -.6, 40], [10.8, 1.6, 4.2, 10.4, 1.3, -.6, 40]);
  tb('h4', 'oneway', [-.9, 3.0, 2.6, 0, 0, .05, 40], [.3, 3.3, 2.0, 0, 0, 0, 40], { flip: t => ss(w('h4', 'come') - .3, w('h4', 'come') + .45, t) });
  tb('h5', 'map', [-1.9, 2.6, 2.4, -1.5, 0, .1, 44], [1.6, 2.6, 2.3, 1.6, 0, 0, 44], {});
  PC('h6', 'aquarius', { d0: 6.2, d1: 4.2, x0: -2.6, x1: -1.1, focus: 0, lx: -.6, dim: .62 });
  S('h7', 'carriage', [-.6, 1.42, 2.6, .5, 1.2, -.6, 40], [seat('aquarius') - 1.4, 1.42, 2.6, seat('aquarius') - .4, 1.2, -.6, 40], { ease: 1 });
  S('p1', 'carriage', [-1.1, 1.45, 4.1, .35, 1.2, 0, 36], [-.3, 1.4, 3.6, .4, 1.22, 0, 36], { hide: ['aries'], pose: { libra: [[s('p1'), 'l3'], [s('p1') + 1.8, 'l2']] }, who: [{ z: 'aries', k: [[s('p1'), 'b5'], [w('p1', 'although') - .1, 'b3']], x: -.1, y: 0, Z: .55, h: 1.72, ro: 14 }] });
  pl('p2', 'depart', [2.6, 1.5, 6.6, 1.0, 1.25, -.5, 34], [1.5, 1.5, 5.4, 1.0, 1.2, -.5, 34], [{ z: 'leo', k: [[s('p2'), 'b4'], [s('p2') + .4, 'b1']], x: 1.1, Z: .1 }]);
  pl('p3', 'depart', [-1.2, 1.45, 5.2, -.4, 1.1, -.5, 34], [-.2, 1.4, 4.6, -.1, 1.05, -.5, 34], [{ z: 'virgo', k: 'b0', x: t => -.9 + .22 * (t - s('p3')), Z: .2, step: 5 }]);
  { const a = s('p4'), q = [a + .75, a + 1.75]; const g = (X, f) => ({ z: 'gemini', x: seat(X), y: .66, Z: -.61, h: .948, ft: 1, k: f, op: X == 'libra' ? t => 1 - ss(q[0], q[0] + .18, t) : X == 'sagittarius' ? t => ss(q[0], q[0] + .18, t) * (1 - ss(q[1], q[1] + .18, t)) : t => ss(q[1], q[1] + .18, t) });
    S('p4', 'carriage', [seat('gemini') - .5, 1.4, 3.6, seat('gemini'), 1.2, -.6, 36], [seat('gemini') + .4, 1.36, 3.2, seat('gemini'), 1.2, -.6, 36], { hide: ['gemini', 'libra', 'sagittarius'], who: [g('libra', 'l1'), g('sagittarius', 'l2'), g('gemini', 'l5')] }); fx(q[0], 'pop'); fx(q[1], 'pop') }
  PC('p5', 'aquarius', { d0: 3.4, d1: 2.0, pose: { aquarius: [[s('p5'), 'l4'], [w('p5', 'dont') - .2, 'l1'], [w('p5', 'watch') + .1, 'l2']] } });
  sk('p6', 'blank', { a: [-2.5, .4, 11, .2, .2, 0, 40], b: [.4, .2, 9.4, .6, .3, 0, 40] });
  S('p7', 'run', [13.5, 1.6, 7.5, 6.5, 1.9, 0, 40], [9, 4.6, 19, -3, 2.0, 0, 38], { ease: 1, v: 5, tx: -9, tv: 1.3 });
  // ---------- stop five · Virgo ----------
  pl('v1', 'lost', [-3.2, 2.1, 8.2, 1.2, 1.4, -1, 36], [.6, 1.7, 5.6, 1.5, 1.45, -1, 36], []);
  PC('v2', 'virgo', { pose: { virgo: [[s('v2'), 'l3'], [s('v2') + 1.2, 'l5']] }, d0: 2.6 });
  M('v3', 'desk', [{ z: 'virgo', k: 'b0', x: -.2 }]);
  const op = (a, b, c) => (t, i) => ss(tm([a, b, c][i]) - .2, tm([a, b, c][i]) + .55, t);
  tb('v4', 'bags', [0, 3.4, 4.0, 0, .1, 0, 44], [0, 3.6, 3.3, 0, .1, -.1, 44], { open: op('v4.opens', 'v4.the+.9', 'v4.bags+.1') });
  tb('v5', 'bags', [-2.6, 2.3, 1.9, -2.0, .1, -.05, 38], [-1.8, 2.0, 1.55, -2.0, .1, -.05, 38]); tb('v6', 'bags', [-.5, 2.3, 1.9, 0, .1, -.05, 38], [.3, 2.0, 1.5, 0, .1, -.05, 38]); tb('v7', 'bags', [1.4, 2.4, 1.9, 2.0, .1, 0, 38], [2.3, 1.75, 1.15, 2.05, .1, 0, 36]);
  pl('v8', 'lost', [.4, 1.55, 4.6, 1.5, 1.25, -.6, 34], [.9, 1.5, 3.9, 1.5, 1.25, -.6, 34], [{ z: 'virgo', k: 'b3', x: .75, Z: .2 }]);
  M('v9', 'living', [{ z: 'virgo', k: [[s('v9'), 'l1'], [w('v9', 'except') - .2, 'l2']], y: .3, h: 1.85, x: -.1, Z: -1.1 }]);
  sk('v10', 'lunar', { k: t => ss(s('v10') - .5, e('v10') + 1, t) * .8, at: [1.4, .7, 0] });
  M('v11', 'bedroom', [{ z: 'virgo', k: 'b5', x: 0 }]);
  sk('v12', 'jupiter', { at: [1.3, .7, 0] }); sk('v13', 'jupiter', { at: [1.3, .7, 0], a: [.35, .35, 8.7, .3, .15, 0, 38], b: [1.0, .6, 5.6, 1.1, .5, 0, 38], p0: .12 });
  pl('v14', 'lost', [2.9, 1.75, 2.9, 1.9, 1.15, -.6, 36], [1.6, 1.7, 2.6, 1.75, 1.15, -.6, 36], []);
  tb('v15', 'photo', [-.5, 3.1, 2.3, 0, 0, .1, 40], [.1, 1.9, 1.1, .05, 0, 0, 40], { ease: 1 });
  { const a = s('v16'), b1 = w('v16', 'walks'), b2 = w('v16', 'comes'); pl('v16', 'lost', [-1.4, 1.6, 6.2, 1.0, 1.2, -.6, 34], [-.4, 1.55, 5.3, .8, 1.2, -.6, 34], [{ z: 'virgo', k: 'b3', flip: 0, x: t => t < b2 ? .9 : lerp(-.7, 1.0, ss(b2, b2 + 1.2, t)), Z: .25, step: 6, op: t => t < b1 ? 1 : t < b2 ? 1 - ss(b1, b1 + .2, t) : ss(b2 - .15, b2 + .05, t) }, { z: 'virgo', k: 'b3', flip: 1, x: t => lerp(.9, -.9, ss(b1, b2, t)), Z: .25, step: 6, op: t => t < b2 - .1 ? ss(b1, b1 + .2, t) : 1 - ss(b2 - .15, b2 + .05, t) }]); fx('v16.straightens', 'clink') }
  pl('v17', 'lost', [2.2, 1.6, 6, 3.4, 1.2, -.6, 34], [2.6, 1.7, 7.4, 3.6, 1.3, -.6, 34], [{ z: 'virgo', k: 'b3', x: t => 2.3 + .85 * (t - s('v17')), Z: .6, step: 6 }]);
  // ---------- stop four · Gemini ----------
  { const X = (seat('libra') + seat('gemini')) / 2;
    S('g1', 'carriage', [X - 2.2, 1.6, 4.4, X + .3, 1.2, -.6, 38], [X - .2, 1.45, 3.3, X + .1, 1.2, -.6, 38], { pose: { sagittarius: 'l1', libra: 'l5', gemini: 'l4' } }) }
  PC('g2', 'libra', { pose: { libra: 'l2' }, d0: 2.1 }); PC('g3', 'gemini', { pose: { gemini: [[s('g3'), 'l3']] }, d0: 2.1, x0: .2, x1: -.05 });
  S('g4', 'carriage', [seat('gemini') + .9, 1.45, 3.6, seat('gemini') + .4, 1.2, -.6, 38], [seat('gemini') + .1, 1.35, 1.75, seat('gemini'), 1.2, -.6, 36], { ease: 1, pose: { sagittarius: 'l1', libra: 'l2', aries: 'l2', gemini: [[s('g4'), 'l4'], [w('g4', 'except') - .1, 'l5']] } });
  M('g5', 'living', [{ z: 'gemini', k: 'b0', x: -.1, h: 1.6 }]); M('g5.work', 'desk', [{ z: 'gemini', k: 'l4', y: .3, h: 1.8, x: .1, Z: -1.1 }]); M('g5.one', 'roof', [{ z: 'gemini', k: 'b4', x: -.35 }, { z: 'libra', k: 'b3', x: .5, h: 1.66 }], { tone: '#9a80c0' });
  M('g6', 'street', [{ z: 'gemini', k: 'b0', x: -1.05, h: 1.45 }, { z: 'gemini', k: 'b5', x: .05 }, { z: 'gemini', k: 'b4', x: 1.0 }]);
  sk('g7', 'uranus', { at: [1.4, .7, 0] }); sk('g8', 'uranus', { at: [1.4, .7, 0], a: [.35, .35, 8.7, .3, .15, 0, 38], b: [.9, .5, 6.4, 1.0, .5, 0, 38], p0: .15 });
  M('g9', 'restaurant', [{ z: 'gemini', k: [[s('g9'), 'l2'], [w('g9', 'halfway') - .1, 'l3'], [w('g9', 'truer') - .2, 'l5']], y: .3, h: 1.8, x: 0, Z: -1.1 }, { z: 'sagittarius', k: 'l1', y: .15, h: 1.3, x: -1.35, Z: -1.6 }, { z: 'taurus', k: 'l5', y: .15, h: 1.3, x: 1.4, Z: -1.6, flip: 1 }]);
  PC('g10', 'gemini', { pose: { gemini: 'l5' } });
  M('g11', 'street', [{ z: 'gemini', k: 'b1', x: t => -1.5 + .3 * (t - s('g11')), step: 5 }]);
  PC('g12', 'gemini', { pose: { gemini: [[s('g12'), 'l5'], [w('g12', 'somebody'), 'l3']], libra: [[s('g12'), 'l3'], [w('g12', 'youve') - .1, 'l2']] }, d0: 3.0, d1: 2.4 }); PC('g13', 'gemini', { pose: { gemini: 'l4' }, d0: 2.0, d1: 1.8 });
  { const mir = f => Array.from({ length: 9 }, (_, i) => { const a = (i - 4) * .3; return { z: 'gemini', k: f(i), x: Math.sin(a) * 4.52, Z: 1.16 - Math.cos(a) * 4.52, y: .8 + (i % 2) * .22, h: .92, ry: -a, nb: 1, tint: [.98, .88, 1.05], flip: i % 2, ro: 9 } });
    const me = { z: 'gemini', k: 'b4', x: .0, Z: -.6, h: 1.62 }, U = w('g16', 'one');
    fd('g14', 'mirrors', [-1.6, 1.9, 5.2, .2, 1.3, -2, 42], [1.0, 1.7, 4.4, 0, 1.35, -2, 42], [...mir(i => 'l' + [1, 2, 3, 4, 5, 1, 2, 4, 3][i]), me], { notrain: 1 });
    fd('g15', 'mirrors', [.9, 1.55, 3.0, .1, 1.3, -1.5, 40], [.5, 1.5, 2.3, .05, 1.35, -1.5, 40], [...mir(i => 'l' + [1, 2, 3, 4, 5, 1, 2, 4, 3][i]), me], { notrain: 1 });
    fd('g16', 'mirrors', [1.6, 1.6, 4.4, .1, 1.35, -2, 42], [-.5, 1.6, 3.6, 0, 1.38, -2, 40], [...mir(i => [[0, 'l' + [1, 2, 3, 4, 5, 1, 2, 4, 3][i]], [U + .28 * [4, 2, 1, .4, 0, .7, 1.4, 2.4, 3.4][i], 'l5']]), me], { notrain: 1 }); for (let i = 0; i < 9; i++) fx(U + .28 * i, 'blip', .5);
    fd('u1', 'mirrors', [.25, 1.42, .2, 0, 1.36, -3.4, 34], [.05, 1.42, -.35, 0, 1.36, -3.4, 34], mir(() => 'l5'), { notrain: 1 }) }
  // ---------- on the way ----------
  S('m1', 'carriage', [seat('gemini') - .7, 1.6, 4.2, seat('gemini') + .3, 1.15, -.6, 40], [seat('virgo') - .6, 1.55, 4.0, seat('virgo') - .1, 1.15, -.6, 40], { ease: 1 });
  S('m2', 'run', [15, 2.6, 12, 4, 2, 0, 38], [6, 2.2, 10.5, -1, 2, 0, 38], { v: 6, tx: -3 }); S('m3', 'run', [15.5, 1.0, 8.2, 8.6, 1.8, 0, 38], [13.6, 1.1, 7.2, 7.8, 1.8, 0, 38], { v: 7, tx: -1 });
  // ---------- stop three · Aries ----------
  PC('a1', 'aries', { pose: { aries: [[s('a1'), 'l3'], [w('a1', 'pulled') - .25, 'l1']], libra: [[s('a1'), 'l5'], [w('a1', 'brake'), 'l3']] }, d0: 2.9, d1: 2.3, x0: .1, x1: .25, lx: .15 }); fx('a1.brake', 'hit', 1); fx('a1.pulled', 'whoosh', .9);
  fd('a2', 'none', [-2.4, 1.8, 8.5, -2, 1.5, -5, 38], [-1.2, 1.6, 7, -1.4, 1.4, -5, 38], [{ z: 'aries', k: 'b0', x: t => -3.4 + .42 * (t - s('a2')), Z: -1, step: 8 }], { tx: -1.5 });
  M('a3', 'street', [{ z: 'aries', k: 'b0', x: t => -1.1 + .2 * (t - s('a3')), step: 9 }]);
  M('a4', 'bedroom', [{ z: 'aries', k: [[s('a4'), 'b0'], [w('a4', 'ninth') - .3, 'b1']], x: 0, h: t => t < w('a4', 'ninth') - .2 ? 1.72 : 1.3 }]);
  sk('a5', 'guests', { at: [.5, .5, 0], a: [-1.6, .3, 9.4, -.9, .3, 0, 36], b: [1.5, .3, 9.0, 1.3, .3, 0, 36], p0: .1 });
  fd('a6', 'none', [-2.2, 1.45, 3.6, -1.5, 1.3, -1, 34], [-1.5, 1.4, 2.6, -1.2, 1.3, -1, 34], [{ z: 'aries', k: 'b5', x: -1.1, Z: -.8 }], { tx: -2 });
  M('a7', 'roof', [{ z: 'aries', k: 'b2', x: 0 }], { tone: '#e8b0a8' });
  M('a8', 'roof', [{ z: 'aries', k: [[s('a8'), 'b2'], [w('a8', 'open') - .15, 'b3']], x: 0 }], { tone: '#ffc8b0', a: [.2, 1.6, 4.55, 0, 1.55, 0, 33], b: [-.1, 1.6, 3.9, 0, 1.6, 0, 33] });
  fd('a9', 'house', [-3.2, 1.7, 6.6, 1.6, 1.6, -3, 38], [-1.0, 1.6, 5.2, 2.2, 1.6, -3, 38], [{ z: 'aries', k: 'b4', x: .2, Z: -.6 }]); fd('a10', 'house', [4.8, 1.2, 3.6, 2.6, 1.8, -3, 38], [3.6, 1.4, 3.0, 2.6, 2.0, -3, 38], []);
  sk('a11', 'saturn', { at: [1.3, .7, 0] }); fd('a11.friend', 'house', [6.6, 1.5, 4.6, 2.4, 1.5, -3, 38], [5.0, 1.5, 5.0, 2.2, 1.5, -3, 38], [{ z: 'aries', k: 'b4', x: .9, Z: -.7 }]);
  fd('a12', 'house', [-4.6, 1.6, 6.4, -1.2, 1.3, -2, 36], [-4.0, 1.5, 5.6, -.6, 1.3, -2, 36], [{ z: 'aries', k: 'b5', x: -2.4, Z: -.4 }]);
  fd('a13', 'house', [-2.4, 1.9, 7.6, 1.6, 1.5, -3, 38], [1.4, 1.3, 3.2, 2.5, 1.0, -2, 36], [{ z: 'aries', k: 'b4', x: t => lerp(-1.2, 1.7, ss(s('a13'), w('a13', 'sits'), t)), Z: -.7, op: t => 1 - ss(w('a13', 'sits') - .3, w('a13', 'sits') + .1, t) }, { z: 'aries', k: 'b1', x: 2.6, y: .22, Z: -1.0, h: 1.12, op: t => ss(w('a13', 'sits') - .2, w('a13', 'sits') + .25, t) }], { ease: 1 });
  fd('a14', 'house', [1.6, 1.2, 2.4, 2.5, .95, -1.6, 36], [2.2, 1.4, 6.4, 2.5, 1.6, -3, 38], [{ z: 'aries', k: 'b1', x: 2.6, y: .22, Z: -1.0, h: 1.12 }]);
  // ---------- stop two · Leo ----------
  const K = t => t < e('l2') ? .02 + .98 * ss(w('l2', 'cover') - .5, w('l2', 'dark') + .2, t) : 1;
  sk('l1', 'solar', { k: () => 0, at: [0, .5, 0], norail: 1, a: [0, .3, 10, 0, .5, 0, 36], b: [0, .3, 9.2, 0, .5, 0, 36] });
  sk('l2', 'solar', { k: K, at: [0, .5, 0], norail: 1, a: [0, .3, 9.2, 0, .5, 0, 36], b: [0, .3, 8.0, 0, .5, 0, 36] });
  sk('l3', 'solar', { k: t => 1 - .75 * ss(w('l3', 'light') - .2, e('l3') + .6, t), at: [0, .5, 0], norail: 1, a: [0, .3, 8.0, 0, .5, 0, 36], b: [0, .3, 9.4, 0, .5, 0, 36] });
  PC('l4', 'leo', { pose: { leo: [[s('l4'), 'l1'], [w('l4', 'small') - .3, 'l3']] } }); PC('l5', 'leo', { pose: { leo: [[s('l5'), 'l2'], [w('l5', 'watch') + .4, 'l5']] }, d0: 1.95, d1: 2.4, x0: .12, x1: -.1 });
  M('l6', 'restaurant', [{ z: 'leo', k: 'b1', x: 0 }, { z: 'libra', k: 'b5', x: -1.15, h: 1.6, Z: -1.8 }, { z: 'sagittarius', k: 'b3', x: 1.2, h: 1.5, Z: -1.8 }], { tone: '#ffc9a8' });
  M('l7', 'stage', [{ z: 'leo', k: 'b0', x: 0 }]); PC('l8', 'leo', { pose: { leo: 'l5' } });
  M('l9', 'living', [{ z: 'leo', k: 'b4', x: 0 }, { z: 'taurus', k: 'b0', x: -1.2, h: 1.15, Z: -1.8 }, { z: 'pisces', k: 'b4', x: 1.2, h: 1.62, Z: -1.8 }], { tone: '#ffc9a8' }); M('l9.stood', 'kitchen', [{ z: 'leo', k: 'b5', x: .1 }], { tone: '#a98ac0' });
  M('l10', 'kitchen', [{ z: 'leo', k: [[s('l10'), 'b5'], [w('l10', 'sit') + .1, 'b2']], x: 0, h: t => t < w('l10', 'sit') + .15 ? 1.75 : 1.25 }], { tone: '#d0a0b8' });
  M('l11', 'stage', [{ z: 'leo', k: 'b3', x: t => -1.4 + .22 * (t - s('l11')), step: 5 }]); PC('l12', 'leo', { pose: { leo: 'l5' }, d0: 2.0, d1: 2.7 });
  const two = o => [{ z: 'leo', k: 'b5', x: -.55, ...o }, { z: 'scorpio', k: 'b4', x: .55, h: 1.85, flip: 0, sil: .86 }];
  M('l13', 'kitchen', [{ z: 'leo', k: 'b5', x: -.55 }, { z: 'scorpio', k: 'b4', x: t => lerp(1.9, .55, ss(s('l13'), s('l13') + 1.9, t)), h: 1.85, sil: .86 }], { tone: '#c096a8' }); M('l14', 'kitchen', two({ k: [[s('l14'), 'b5'], [w('l14', 'love') - .3, 'b4']] }), { tone: '#cfa2a8', a: [.2, 1.6, 4.55, 0, 1.55, 0, 33], b: [0, 1.55, 3.8, 0, 1.5, 0, 33] });
  pl('l15', 'lantern', [-2.8, 1.7, 7.4, .9, 1.4, -1, 34], [-.6, 1.6, 5.6, 1.0, 1.3, -1, 34], [{ z: 'leo', k: [[s('l15'), 'b3'], [w('l15', 'just') - .4, 'b5']], x: t => lerp(-.1, 1.0, ss(s('l15') + .5, w('l15', 'just') - .5, t)), Z: .3 }], { dim: .7 });
  pl('l16', 'lantern', [.2, 1.55, 5.2, 1.5, 1.25, -.6, 34], [1.0, 1.5, 4.4, 1.6, 1.25, -.6, 34], [{ z: 'leo', k: 'b5', x: 1.0, Z: .3 }, { z: 'scorpio', k: 'b4', x: 2.45, Z: .3, h: 1.82, sil: .9 }], { dim: .7 });
  M('u2', 'kitchen', [{ z: 'leo', k: 'l5', y: .3, h: 1.85, x: 0, Z: -1.1 }], { tone: '#cfa2a8' });
  // ---------- last stop · Aquarius ----------
  S('q1', 'carriage', [2.2, 1.7, 4.8, 3.6, 1.2, -.6, 40], [6.6, 1.6, 4.4, 7.6, 1.2, -.6, 40], { dim: .8 }); S('q2', 'carriage', [seat('capricorn') - 1, 1.42, 3.2, seat('capricorn'), 1.2, -.6, 38], [seat('aquarius') - 1.9, 1.42, 3.0, seat('aquarius') - 1.1, 1.2, -.6, 38], { ease: 1, dim: .8 });
  PC('q3', 'capricorn', { pose: { capricorn: 'l1' } }); PC('q3.scorpio', 'scorpio', { pose: { scorpio: 'l1', pisces: 'l3' }, lx: .1, x1: .3 }); PC('q3.pisces', 'pisces', { pose: { pisces: 'l1' }, d0: 2.5 }); shots.at(-1).t = SEG.q3.words.filter(v => /pisces/i.test(v.w))[1].t - .2;
  PC('q4', 'aquarius', { pose: { aquarius: 'l2' }, d0: 3.6, d1: 2.4, x0: -.9 });
  tb('q5', 'oneway', [-.6, 3.2, 2.5, 0, 0, .05, 40], [.2, 2.7, 1.7, 0, 0, 0, 40], { flip: t => ss(w('q5', 'blank') - .6, w('q5', 'blank') + .1, t), back: 1 });
  PC('q6', 'aquarius', { pose: { aquarius: [[s('q6') - .5, 'l3'], [s('q6') + .55, 'l5']] }, d0: 2.0, d1: 1.65 });
  M('q7', 'roof', [{ z: 'aquarius', k: 'b3', x: 0 }], { tone: '#a88acb' }); M('q8', 'living', [{ z: 'aquarius', k: 'b1', x: 0, h: 1.4 }]);
  sk('q9', 'solar', { ann: 1, k: t => ss(s('q9') - .5, w('q9', 'ring') - .3, t), at: [0, .5, 0], norail: 1, a: [0, .3, 9.4, 0, .5, 0, 36], b: [0, .3, 7.8, 0, .5, 0, 36] });
  sk('q10', 'lunar', { k: t => ss(s('q10') - .5, e('q10'), t) * .6, at: [-1.2, .7, 0], p0: .2 }); sk('q11', 'pluto', { at: [1.4, .7, 0] });
  M('q12', 'bakery', [{ z: 'aquarius', k: [[s('q12'), 'l4'], [w('q12', 'somebody') - .1, 'l2'], [w('q12', 'real') - .2, 'l5']], y: .3, h: 1.75, x: -.65, Z: -1.1 }, { z: 'pisces', k: 'l1', y: .25, h: 1.6, x: 1.05, Z: -1.3, flip: 1 }], { tone: '#ffd0b0' });
  M('q13', 'bakery', [{ z: 'aquarius', k: 'l5', y: .3, h: 1.75, x: -.65, Z: -1.1 }, { z: 'pisces', k: 'l5', y: .28, h: 1.7, x: t => lerp(1.05, .62, ss(s('q13'), e('q13'), t)), Z: -1.2, flip: 1 }], { tone: '#ffd8b8', a: [.2, 1.6, 4.55, 0, 1.55, 0, 33], b: [.05, 1.6, 4.0, 0, 1.55, 0, 33] });
  M('q14', 'street', [{ z: 'aquarius', k: [[s('q14'), 'b5'], [w('q14', 'seen') - .3, 'b4']], x: 0, h: t => t < w('q14', 'seen') - .2 ? 1.25 : 1.75 }], { tone: '#ffcfb0' });
  M('q15', 'living', [{ z: 'aquarius', k: 'b0', x: 0 }, { z: 'libra', k: 'b5', x: -1.15, h: 1.62, Z: -1.8 }, { z: 'sagittarius', k: 'b3', x: 1.2, h: 1.5, Z: -1.8 }], { tone: '#ffd0a8' });
  PC('q16', 'aquarius', { pose: { aquarius: 'l5' }, d0: 2.2, d1: 2.9 });
  M('q17', 'roof', [{ z: 'aquarius', k: 'b4', x: -.75 }, { z: 'pisces', k: 'b5', x: .75, Z: -1.8 }, { z: 'cancer', k: 'b5', x: 1.4, h: 1.6, Z: -1.9 }, { z: 'taurus', k: 'b5', x: .15, h: 1.62, Z: -1.9 }], { tone: '#ffc4b4' });
  fd('q18', 'frame', [-4.6, 1.9, 4.6, -4.0, 2.0, -3, 36], [-1.6, 1.8, 6.4, 0, 1.7, -3, 38], [], { ease: 1, tx: -7, chalk: () => 0 });
  fd('q19', 'frame', [.2, 1.6, 4.6, .9, 1.5, -3, 36], [.6, 1.6, 3.8, 1.2, 1.5, -3, 36], [{ z: 'aquarius', k: 'b2', x: .9, Z: -.6 }], { tx: -7, chalk: () => 1 });
  S('q19.leaves', 'carriage', [seat('aquarius') - .5, 1.5, 1.1, seat('aquarius'), .98, -.9, 34], [seat('aquarius') - .1, 1.36, .6, seat('aquarius'), .97, -.95, 34], { left: 1, stop: 1, hide: ['aquarius'] });
  fd('q20', 'frame', [.7, 1.6, 4.4, 1.5, 1.6, -3, 36], [1.5, 1.7, 2.2, 1.6, 1.65, -3, 36], [{ z: 'aquarius', k: 'b2', x: go(s('q20') - .3, 1.0, 1.55, 2.4), y: go(s('q20') - .3, 0, .45, 2.4), Z: go(s('q20') - .3, -1.2, -2.7, 2.4), h: go(s('q20') - .3, 1.72, 1.15, 2.4), op: t => 1 - ss(s('q20') + 1.7, s('q20') + 2.5, t), step: 6, nb: 1 }], { tx: -7, chalk: () => 1, ease: 1 });
  // ---------- the ones still on board ----------
  S('e1', 'run', [2, 3.4, 15, 1, 2, 0, 38], [12, 2.0, 11, 4, 2, 0, 38], { v: 6 });
  const E = (id, z, k, x0) => PC(id, z, { pose: { [z]: k }, x0, x1: -x0 * .5, d0: 2.5, d1: 2.0 });
  E('e2', 'taurus', 'l2', -.3); E('e3', 'cancer', 'l5', .3); E('e4', 'libra', 'l5', -.3); E('e5', 'scorpio', 'l5', .3); E('e6', 'sagittarius', 'l5', -.3); E('e7', 'capricorn', 'l5', .3); E('e8', 'pisces', 'l5', -.3);
  tb('n1', 'next', [-1.7, 3.2, 2.5, -.5, 0, .1, 42], [.5, 3.5, 2.2, .1, 0, 0, 42], { ease: 1, lift: (t, i) => back((t - w('n1', ['love', 'abundance'][i]) + .3) / .5) });
  pl('n2', 'depart', [3.2, 1.7, 7.2, .6, 1.4, -1, 36], [.4, 1.6, 5.8, .5, 1.4, -1, 36], [{ z: 'taurus', k: 'b2', x: -1.5, Z: .1 }, { z: 'libra', k: 'b5', x: .9, Z: .2 }, { z: 'pisces', k: 'b5', x: 2.0, Z: .1 }]);
  sk('f1', 'blank', { a: [-1.5, .4, 11, .4, .2, 0, 40], b: [1.2, .3, 8.6, .9, .3, 0, 40], p0: .12 });
  tb('u3', 'bags', [0, 3.8, 3.6, 0, .1, -.1, 44], [-.6, 3.1, 3.6, -.3, .1, 0, 44], { open: (t, i) => 1 - ss(w('u3', ['weight', 'distance', 'armour'][i]) - .15, w('u3', ['weight', 'distance', 'armour'][i]) + .4, t) }); for (const q of ['weight', 'distance', 'armour']) fx('u3.' + q + '+.35', 'clink');
  S('f2', 'carriage', [seat('cancer') - 1.6, 1.6, 4.4, seat('cancer'), 1.2, -.6, 40], [seat('capricorn') - .2, 1.5, 4.0, seat('capricorn') - .2, 1.2, -.6, 40], { pose: { cancer: 'l5', taurus: 'l5', capricorn: 'l5', sagittarius: 'l5' } });
  pl('f3', 'depart', [-2.6, 1.7, 7, .4, 1.4, -1, 36], [.2, 1.6, 6, .6, 1.4, -1, 36], [{ z: 'cancer', k: 'b3', x: -.9, Z: .1 }, { z: 'sagittarius', k: 'b3', x: 1.0, Z: .2, h: 1.6 }]);
  S('f4', 'run', [14, 2.4, 13, 3, 2, 0, 38], [4, 3.6, 21, -4, 2.4, 0, 38], { v: 5, tv: .6 });
  S('f4.theres', 'carriage', [seat('aquarius') - 2.4, 1.6, 3.4, seat('aquarius') - .4, 1.1, -.6, 38], [seat('aquarius') - .5, 1.45, 1.6, seat('aquarius'), .98, -.9, 36], { left: 1, ease: 1 });
  S('f5', 'carriage', [seat('aquarius') - .5, 1.45, 1.6, seat('aquarius'), .98, -.9, 36], [seat('aquarius') - .05, 1.28, .3, seat('aquarius'), .97, -1, 34], { left: 1, ease: 1 });
  // ---------- extra pictures inside the longer sentences ----------
  S('p6.it-.3', 'carriage', [seat('cancer') - .9, 1.45, 3.4, seat('cancer') + .2, 1.2, -.6, 38], [seat('taurus') - .7, 1.42, 2.9, seat('taurus') - .1, 1.2, -.6, 38], { pose: { cancer: 'l5', taurus: 'l2' } });
  PC('g8.passing-.6', 'gemini', { pose: { gemini: [[s('g8'), 'l1'], [w('g8', 'through') - .2, 'l5']] } });
  M('v10.notice-.5', 'living', [{ z: 'virgo', k: 'l5', y: .3, h: 1.85, x: .1, Z: -1.1 }], { tone: '#ffd0a8' });
  M('g11.group-.3', 'living', [{ z: 'gemini', k: 'l5', y: .3, h: 1.8, x: -.2, Z: -1.1 }]); M('g11.subject-.3', 'bakery', [{ z: 'gemini', k: 'l2', y: .3, h: 1.8, x: .2, Z: -1.1 }], { tone: '#ffd0b0' });
  sk('a5.saturn-.4', 'guests', { at: [.5, .5, 0], a: [-2.6, .5, 6.4, -1.3, .6, 0, 36], b: [-1.5, .6, 5.4, -1.2, .7, 0, 36], p0: .16 }); sk('a5.neptune-.4', 'guests', { at: [.5, .5, 0], a: [1.6, .2, 6.6, 2.5, .3, 0, 36], b: [3.6, .4, 5.4, 2.9, .4, 0, 36], p0: .22 });
  M('l11.underneath-.4', 'kitchen', [{ z: 'leo', k: 'l5', y: .3, h: 1.85, x: 0, Z: -1.1 }], { tone: '#cfa2a8' });
  PC('q9.something-.2', 'aquarius', { pose: { aquarius: [[s('q9'), 'l3'], [w('q9', 'love') - .4, 'l5']] } });
  fd('q11.roots-.8', 'none', [-4.6, .7, .2, -8.4, 2.2, -7, 42], [-3.6, 1.0, 1.2, -8.6, 2.6, -7, 42], [], { notrain: 1 });
  // ---------- any shot still longer than 8 s changes its angle at a breath in the sentence ----------
  { const W_ = SEG && Object.values(SEG).flatMap(q => q.words.map((v, i) => ({ t: v.t, r: i && /[.?!]$/.test(q.words[i - 1].w) ? 2 : !i ? 2 : /,$/.test(q.words[i - 1].w) ? 1 : 0 }))).filter(v => v.r); shots.sort((a, b) => a.t - b.t); const add = [];
    shots.forEach((q, i) => { const E = shots[i + 1] ? shots[i + 1].t : DUR, L = E - q.t; if (L <= 8.2) return; const n = Math.ceil(L / 6.6), cut = []; for (let k = 1; k < n; k++) { const g = q.t + L * k / n, lo = (cut.at(-1) || q.t) + 2.4; const c = W_.filter(v => v.t > lo && v.t < E - 2.4 && Math.abs(v.t - g) < 2.6).sort((a, b) => Math.abs(a.t - g) - a.r * .7 - Math.abs(b.t - g) + b.r * .7)[0]; cut.push(c ? c.t - .25 : Math.max(lo, g)) }
      const A = q.a, Bb = q.b || q.a, at = (u, z, dx, dy) => { const m = A.map((v, j) => lerp(v, Bb[j] ?? v, u)); return [m[3] + (m[0] - m[3]) * z + dx, m[4] + (m[1] - m[4]) * z + dy, m[5] + (m[2] - m[5]) * z, m[3], m[4], m[5], m[6]] }; const near = q.set == 'platform' || q.set == 'field' || q.set == 'run' ? .72 : q.set == 'table' ? .74 : .7, sd = i % 2 ? 1 : -1, R0 = Math.hypot(A[0] - A[3], A[2] - A[5]);
      cut.forEach((t, k) => { const z = k % 2 ? 1.06 : near, o = sd * (k % 2 ? -1 : 1) * R0 * .09; add.push({ ...q, id: q.id + '~' + k, t, t0: q.t0 ?? q.t, a: at(.5, z, o, 0), b: at(.8, z * .93, -o * .4, 0) }) }); q.b = q.b && at(cut.length ? .55 : 1, 1, 0, 0) });
    shots.push(...add) }
  // ---------- who is still on board / resting faces ----------
  const OFF = [['virgo', s('v4') - .5], ['gemini', s('g14') - .5], ['aries', s('a2') - .5], ['leo', s('l15') - .5], ['aquarius', s('q18') - .5]]; F.gone = t => new Set(OFF.filter(([, a]) => t > a).map(v => v[0]));
  const RS = { aries: [3, 5, 2], taurus: [5, 2, 4], gemini: [5, 1, 4], cancer: [2, 5, 1], leo: [1, 5, 3], virgo: [1, 5, 4], libra: [5, 3, 4], scorpio: [1, 5, 3], sagittarius: [5, 2, 4], capricorn: [3, 1, 5], aquarius: [4, 2, 5], pisces: [1, 5, 4] };
  F.rest = (z, t) => 'l' + RS[z][Math.floor((t + SG.indexOf(z) * 3.7) / 17) % 3];
  // ---------- drawn papers ----------
  const tick = {}; F.ticketT = k => tick[k] || (tick[k] = tex(1060, 540, (g, W, H) => {
    g.fillStyle = '#fbe6cc'; g.fillRect(0, 0, W, H); for (let i = 0; i < 700; i++) { g.fillStyle = `rgba(150,90,80,${.03 + .05 * rnd(i)})`; g.fillRect(rnd(i + 3) * W, rnd(i + 8) * H, 3, 3) }
    g.strokeStyle = '#7a2c56'; g.lineWidth = 10; g.strokeRect(26, 26, W - 52, H - 52); g.lineWidth = 3; g.strokeRect(44, 44, W - 88, H - 88); if (k == 21) { g.fillStyle = 'rgba(122,44,86,.35)'; g.font = '46px Cav'; g.textAlign = 'center'; return }
    g.setLineDash([12, 12]); g.lineWidth = 5; g.beginPath(); g.moveTo(W * .76, 44); g.lineTo(W * .76, H - 44); g.stroke(); g.setLineDash([]);
    const c = (t, X, Y, z, f = 'Cinzel', col = '#3b1462') => { g.fillStyle = col; g.font = z + 'px ' + f; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, X, Y) };
    if (k > 29) { c('NEXT TRAIN', W * .39, 118, 66); c('2027', W * .39, 205, 60, 'Jost', '#a0304e'); c(['LOVE', 'ABUNDANCE'][k - 30], W * .39, 335, k > 30 ? 100 : 130, 'Cinzel', '#a0304e'); c('coming soon', W * .39, 448, 60, 'Cav'); c(k > 30 ? '★' : '♥', W * .87, 190, 120, '"Segoe UI Symbol"', '#a0304e'); c('No. ' + (2027000 + k * 37), W * .87, 370, 32, 'Jost'); return }
    const one = [2, 4, 7, 9, 11, 22].includes(k); c('LAST TRAIN', W * .39, 118, 66); c('2026  →  2027', W * .39, 205, 56, 'Jost', '#a0304e'); c(one ? 'ONE WAY' : 'RETURN', W * .39, 335, 112, 'Cinzel', one ? '#a0304e' : '#3b1462'); c('departs at midnight', W * .39, 448, 50, 'Cav');
    c('★', W * .87, 190, 120, '"Segoe UI Symbol"', '#a0304e'); g.save(); g.translate(W * .87, 370); c('No. ' + (2027000 + k * 37), 0, 0, 32, 'Jost'); g.restore();
  }));
  F.photoT = () => tex(1300, 1000, (g, W, H) => { g.fillStyle = '#fff4e6'; g.fillRect(0, 0, W, H); g.save(); g.beginPath(); g.rect(60, 60, W - 120, H - 230); g.clip(); let q = g.createLinearGradient(0, 60, 0, 600); q.addColorStop(0, '#f3a68a'); q.addColorStop(1, '#ffe0b0'); g.fillStyle = q; g.fillRect(0, 0, W, H);
    g.fillStyle = '#c98f9e'; g.fillRect(0, 0, W, H); const win = (X, Y, w, h) => { g.save(); g.beginPath(); g.rect(X, Y, w, h); g.clip(); let q = g.createLinearGradient(0, Y, 0, Y + h); q.addColorStop(0, '#f4a58c'); q.addColorStop(.55, '#ffe2b4'); q.addColorStop(.56, '#8a6ab0'); q.addColorStop(1, '#5a3f90'); g.fillStyle = q; g.fillRect(X, Y, w, h); g.fillStyle = '#fff2cc'; g.beginPath(); g.arc(X + w * .6, Y + h * .5, 44, 0, TAU); g.fill(); for (let i = 0; i < 26; i++) { g.fillStyle = `rgba(255,232,190,${.25 + .5 * rnd(i)})`; const yy = Y + h * (.58 + .4 * rnd(i + 3)); g.fillRect(X + w * .6 - 50 * rnd(i + 5) - 20, yy, 60 + 60 * rnd(i + 7), 5) } g.fillStyle = '#fff'; g.beginPath(); g.moveTo(X + w * .25, Y + h * .57); g.lineTo(X + w * .25, Y + h * .38); g.lineTo(X + w * .34, Y + h * .57); g.fill(); g.restore(); g.strokeStyle = '#fff1df'; g.lineWidth = 20; g.strokeRect(X, Y, w, h); g.lineWidth = 9; g.beginPath(); g.moveTo(X + w / 2, Y); g.lineTo(X + w / 2, Y + h); g.moveTo(X, Y + h * .5); g.lineTo(X + w, Y + h * .5); g.stroke() }; win(430, 120, 480, 380);
    g.fillStyle = '#7c4a6e'; g.fillRect(60, 570, W - 120, 40); g.fillStyle = '#a56a78'; g.fillRect(60, 610, W - 120, 300); g.strokeStyle = 'rgba(70,24,60,.5)'; g.lineWidth = 6; for (let i = 0; i < 5; i++) g.strokeRect(90 + i * 228, 640, 200, 230);
    g.fillStyle = '#8a4a5a'; g.fillRect(110, 170, 250, 14); g.fillRect(110, 330, 250, 14); for (let i = 0; i < 5; i++) { g.fillStyle = ['#e9786a', '#f6d49a', '#7a5aa8', '#ffc79a', '#b0567c'][i]; g.beginPath(); g.roundRect(122 + i * 46, 120, 36, 50, 8); g.fill(); g.beginPath(); g.arc(142 + i * 46, 312, 20, 0, TAU); g.fill() } g.fillStyle = '#e9786a'; g.beginPath(); g.roundRect(1010, 480, 120, 92, 30); g.fill(); g.strokeStyle = '#e9786a'; g.lineWidth = 12; g.beginPath(); g.arc(1070, 478, 42, Math.PI, 0); g.stroke(); g.fillStyle = '#7d9a6a'; for (let i = 0; i < 12; i++) { g.beginPath(); g.ellipse(250 + 44 * Math.cos(i), 500 + 34 * Math.sin(i * 1.7), 26, 12, i, 0, TAU); g.fill() } g.fillStyle = '#c8705a'; g.beginPath(); g.moveTo(205, 520); g.lineTo(300, 520); g.lineTo(284, 572); g.lineTo(220, 572); g.fill(); g.fillStyle = '#f6d49a'; for (let i = 0; i < 4; i++) { g.beginPath(); g.arc(700 + i * 34 - (i > 2 ? 68 : 0), i > 2 ? 520 : 550, 22, 0, TAU); g.fill() } g.restore(); g.fillStyle = '#3b1462'; g.font = '92px Cav'; g.textAlign = 'center'; g.fillText('one day', W / 2, H - 58) });
  F.mapT = () => tex(2048, 1152, (g, W, H) => { g.fillStyle = '#f6dcc0'; g.fillRect(0, 0, W, H); for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(150,90,80,${.03 + .05 * rnd(i)})`; g.fillRect(rnd(i + 3) * W, rnd(i + 8) * H, 4, 4) } g.strokeStyle = '#7a2c56'; g.lineWidth = 12; g.strokeRect(40, 40, W - 80, H - 80); g.lineWidth = 3; g.strokeRect(62, 62, W - 124, H - 124);
    for (let i = 0; i < 34; i++) { const X = 120 + rnd(i) * (W - 240), Y = 180 + rnd(i + 5) * (H - 320); g.strokeStyle = 'rgba(122,44,86,.28)'; g.lineWidth = 5; g.beginPath(); g.moveTo(X - 40, Y + 26); g.lineTo(X, Y - 26); g.lineTo(X + 40, Y + 26); g.stroke() }
    const p = [[190, 860], [470, 640], [800, 800], [1120, 520], [1440, 700], [1800, 380]]; const path = () => { g.beginPath(); g.moveTo(...p[0]); for (let i = 1; i < p.length; i++) { const [a, b] = p[i - 1], [c, d] = p[i]; g.bezierCurveTo((a + c) / 2, b, (a + c) / 2, d, c, d) } }; g.strokeStyle = '#3b1462'; g.lineWidth = 26; path(); g.stroke(); g.strokeStyle = '#f6dcc0'; g.lineWidth = 12; g.setLineDash([26, 26]); path(); g.stroke(); g.setLineDash([]);
    p.forEach(([X, Y], i) => { g.fillStyle = i ? '#e9786a' : '#3b1462'; g.strokeStyle = '#3b1462'; g.lineWidth = 12; g.beginPath(); g.arc(X, Y, i == 5 ? 74 : 56, 0, TAU); g.fill(); g.stroke(); g.fillStyle = '#fff4e2'; g.font = (i ? i == 5 ? 86 : 66 : 38) + 'px Cinzel'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(i ? String(6 - i) : '2026', X, Y + 4); if (i) { g.fillStyle = '#7a2c56'; g.font = '70px Cav'; g.fillText(i == 5 ? 'the last stop' : '?', X, Y + (i == 5 ? 124 : 104)) } }); g.fillStyle = '#3b1462'; g.font = '80px Cinzel'; g.fillText('FIVE STOPS TO 2027', W / 2, 160) });
  // ---------- overlays ----------
  const gold = (t, X, Y, z, a = 1, f = 'Cinzel', al = 'center') => { x.save(); x.globalAlpha = a; x.shadowColor = 'rgba(15,4,20,.95)'; x.shadowBlur = 26; x.shadowOffsetY = 4; T(t, X, Y, z, f, '#ffe0a6', al); x.shadowBlur = 8; T(t, X, Y, z, f, '#ffe0a6', al); x.restore() };
  // station card: slides in like a ticket and gets punched
  const STOP = [['v1', '5', 'VIRGO', 'v2.not'], ['g1', '4', 'GEMINI', 'g4'], ['a1', '3', 'ARIES', 'a2'], ['l5', '2', 'LEO', 'l6'], ['q6', '1', 'AQUARIUS', 'q7']].map(([a, n, z, b]) => ({ a: tm(a) + (n == '1' ? .5 : .5), b: tm(b) - .4, n, z }));
  function stops(t) { for (const q of STOP) { const u = t - q.a; if (u < 0 || t > q.b) continue; const o = back(u / .5) * (1 - ss(q.b - .35, q.b, t)), pu = ss(.75, .9, u); at(120 - (1 - o) * 60, 150, 1, 0, () => { x.globalAlpha = cl(o); x.font = '64px Cinzel'; const Wd = x.measureText(q.z).width + 250; x.shadowColor = 'rgba(10,2,16,.7)'; x.shadowBlur = 34; x.fillStyle = '#fbe6cc'; x.beginPath(); x.roundRect(0, -70, Wd, 140, 14); x.fill(); x.shadowColor = 'transparent'; x.strokeStyle = '#7a2c56'; x.lineWidth = 4; x.beginPath(); x.roundRect(10, -60, Wd - 20, 120, 9); x.stroke(); x.setLineDash([9, 9]); x.beginPath(); x.moveTo(150, -58); x.lineTo(150, 58); x.stroke(); x.setLineDash([]); T('STOP', 82, -30, 28, 'Jost', '#7a2c56'); T(q.n, 82, 16, 70, 'Cinzel', '#a0304e'); T(q.z, 178, 4, 64, 'Cinzel', '#3b1462', 'left'); if (pu > 0) { x.fillStyle = '#2a1038'; x.beginPath(); x.arc(Wd - 34, -34, 13 * pu, 0, TAU); x.fill() } }) } }
  STOP.forEach(q => { fx(q.a, 'paper', .8); fx(q.a + .78, 'clink', .8) });
  // speech bubbles: time, end, who, text, side
  const BB = [['p5.dont-.1', 'p6-.4', 'aquarius', 'just here to watch', -1], ['g2.who-.1', 'g3-.4', 'libra', 'who are you going to be?', 1], ['g3+.1', 'g4-.4', 'gemini', 'depends who’s asking', 1], ['g12.youve-.2', 'g13-.4', 'gemini', 'you’ve changed', 1], ['g13+.1', 'g14-.9', 'gemini', 'thank you!', 1], ['l5+.1', 'l5.watch', 'leo', 'second?!', 1], ['q4.change-.2', 'q5-.6', 'aquarius', 'fascinating…', -1]].map(([a, b, ...r]) => [tm(a), tm(b), ...r]);
  function bubble([a, b, z, txt, sd], t, sh) { const k = back((t - a) / .32) * (1 - ss(b - .18, b, t)); if (t < a || k < .01 || sh.set != 'carriage') return; const [hx, hy] = proj(seat(z) + .2 * sd, 1.5, -.6); x.font = '66px Cav'; const wd = x.measureText(txt).width + 80, h = 104, cx = cl(hx + sd * (wd / 2 + 60), wd / 2 + 40, W - wd / 2 - 40), cy = cl(hy - 60, 130, 700); at(cx, cy, k, 0, () => { x.shadowColor = 'rgba(10,2,16,.6)'; x.shadowBlur = 30; x.fillStyle = '#fff4e2'; x.beginPath(); x.roundRect(-wd / 2, -h / 2, wd, h, 48); x.fill(); x.shadowColor = 'transparent'; x.beginPath(); x.moveTo(-sd * (wd / 2 - 60), 30); x.lineTo(-sd * (wd / 2 + 18), 70); x.lineTo(-sd * (wd / 2 - 110), 46); x.fill(); T(txt, 0, 3, 66, 'Cav', '#2a1240') }) }
  // golden lines: time, end, text, size, y, font
  const TX = [['hook.one-.15', 'h2-.35', 'ONE WAY', 120, 900], ['h5.five-.1', 'h6-.4', 'FIVE STOPS', 84, 930], ['h7.pick-.1', 'p1-.8', 'pick someone, quietly', 82, 930, 'Cav'], ['p6.rising-.2', 'p7-.5', 'know your rising sign? listen for that one too', 66, 940, 'Cav'], ['v5.friends-.1', 'v6-.4', 'a friend’s divorce', 72, 940, 'Cav'], ['v6.two-.1', 'v7-.4', 'a job for two', 72, 940, 'Cav'], ['v7.swimsuit-.1', 'v8-.5', 'yours', 86, 940, 'Cav'], ['v8.which-.15', 'v9-.6', '“which one is yours?”', 90, 930, 'Cav'], ['v10+.2', 'v11-.4', 'FEBRUARY 20 · LUNAR ECLIPSE IN VIRGO', 46, 960], ['v12.end-.2', 'v13-.4', 'LATE JULY · JUPITER ENTERS VIRGO', 46, 960], ['v15.ninety-.4', 'v16-.6', 'page 9 → page 90', 86, 940, 'Cav'], ['g7+.2', 'g8-.4', 'URANUS IN GEMINI · ALL OF 2027', 46, 960], ['g11.name-.1', 'g11.group-.5', 'a nickname you outgrew', 72, 940, 'Cav'], ['g11.group-.2', 'g11.subject-.5', 'a chat you quietly left', 72, 940, 'Cav'], ['g11.subject-.1', 'g12-.5', 'a subject that turns into a door', 72, 940, 'Cav'], ['u1+.15', 'm1-.8', 'hello, the real me', 96, 930, 'Cav'], ['a5.saturn-.2', 'a5.neptune-.6', 'SATURN: WHAT WOULD YOU LOVE TO BUILD?', 48, 960], ['a5.neptune-.2', 'a6-.4', 'NEPTUNE: WHAT DID YOU DREAM OF?', 48, 960], ['a9.one-.1', 'a10-.4', 'one thing', 96, 930, 'Cav'], ['a11+.2', 'a11.friend-.6', 'AUGUST · SATURN TURNS', 46, 960], ['l2.second-.2', 'l2.over-.5', 'AUGUST 2 · TOTAL SOLAR ECLIPSE IN LEO', 46, 960], ['l7.who-.2', 'l8-.4', '“who sees me when I’m not shining?”', 78, 935, 'Cav'], ['l10.sit-.1', 'l11-.5', 'sit down. it’s your turn.', 86, 935, 'Cav'], ['l16.there-.15', 'u2-.6', '“there you are.”', 92, 930, 'Cav'], ['u2.be-.1', 'q1-1.2', 'be light now', 92, 930, 'Cav'], ['q9.sixth-.4', 'q9.something-.5', 'FEBRUARY 6 · SOLAR ECLIPSE IN AQUARIUS', 46, 960], ['q10+.2', 'q11-.4', 'AUGUST 17 · LUNAR ECLIPSE IN AQUARIUS', 46, 960], ['q11.pluto-.2', 'q12-.6', 'PLUTO IN AQUARIUS · UNTIL THE 2040s', 46, 960], ['q14.seen-.2', 'q15-.5', 'you are seen', 104, 930, 'Cav'], ['n2.your-.2', 'n2.subscribe-.4', 'one of those has your name on it', 74, 935, 'Cav'], ['f2.sign-.2', 'f3-.4', 'your sign + the bag you’re leaving in 2026', 74, 935, 'Cav'], ['f5+.1', DUR - 2.2, 'leave it there.', 104, 985, 'Cav']].map(([a, b, ...r]) => [tm(a), tm(b), ...r]);
  // names of the last seven
  const NM = [['e2', 'taurus'], ['e3', 'cancer'], ['e4', 'libra'], ['e5', 'scorpio'], ['e6', 'sagittarius'], ['e7', 'capricorn'], ['e8', 'pisces']];
  const name = (z, t, a, b) => { const o = ss(a, a + .3, t) * (1 - ss(b - .2, b, t)); if (o <= 0) return; x.save(); x.globalAlpha = o; const X = 110 - (1 - o) * 30, Y = 150; x.shadowColor = 'rgba(12,3,18,.95)'; x.shadowBlur = 30; T(z.toUpperCase(), X + 100, Y, 86, 'Cinzel', '#ffe0a6', 'left'); T(GL[z] + '\uFE0E', X, Y, 80, '"Segoe UI Symbol"', '#ff9f8a', 'left'); x.fillStyle = '#e9786a'; x.fillRect(X + 102, Y + 58, 240 * o, 5); x.restore() };
  const LIKES = [s('v11') + .8, s('g9') + 2, s('m2') + 2.6, s('a9') + 1.5, s('l9') + 1.5, s('q12') + 2, w('n2', 'subscribe') - .9];
  function likeCard(t) { for (const a of LIKES) { const u = t - a; if (u < 0 || u > 4.6) continue; const o = ss(0, .5, u) * (1 - ss(4.1, 4.6, u)), on = ss(1.1, 1.35, u), sub = ss(2.1, 2.35, u), pr = (c, v) => 1 + .13 * Math.exp(-Math.pow((v - c) / .11, 2)); x.save(); x.globalAlpha = o; at(W - 330, 112 - (1 - o) * 46, 1, 0, () => { x.shadowColor = 'rgba(8,2,14,.75)'; x.shadowBlur = 34; x.fillStyle = 'rgba(42,16,70,.95)'; x.strokeStyle = '#f0c988'; x.lineWidth = 3; x.beginPath(); x.roundRect(-262, -52, 524, 104, 52); x.fill(); x.shadowColor = 'transparent'; x.stroke();
        at(-196, 0, pr(1.15, u), -.12 * Math.exp(-Math.pow((u - 1.2) / .16, 2)), () => { x.beginPath(); x.arc(0, 0, 37, 0, TAU); x.fillStyle = `rgba(233,120,106,${.22 + .78 * on})`; x.fill(); x.save(); x.scale(1.75, 1.75); x.translate(-12, -12.5); x.fillStyle = '#fff4e2'; x.fill(new Path2D('M2 21h4V9H2v12zM22 10c0-1.1-.9-2-2-2h-6.3l.95-4.57.03-.32c0-.41-.17-.79-.44-1.06L13.2 1 6.6 7.6C6.2 7.95 6 8.45 6 9v10c0 1.1.9 2 2 2h9c.83 0 1.54-.5 1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73v-2z')); x.restore() });
        at(58, 0, pr(2.15, u), 0, () => { x.beginPath(); x.roundRect(-184, -36, 368, 72, 36); x.fillStyle = sub > .5 ? '#f6d49a' : '#e9786a'; x.fill(); T(sub > .5 ? 'SUBSCRIBED ✓' : 'SUBSCRIBE', 0, 3, 38, 'Jost', sub > .5 ? '#3b1462' : '#fff6ea') }) }); x.restore() } }
  LIKES.forEach(a => { fx(a + 1.1, 'pop', .35); fx(a + 2.1, 'ding', .35) });
  const V = (() => { const c = document.createElement('canvas'); c.width = 960; c.height = 540; const g = c.getContext('2d'); let q = g.createRadialGradient(480, 260, 230, 480, 270, 600); q.addColorStop(0, 'rgba(20,6,30,0)'); q.addColorStop(1, 'rgba(20,6,30,.62)'); g.fillStyle = q; g.fillRect(0, 0, 960, 540); q = g.createLinearGradient(0, 400, 0, 540); q.addColorStop(0, 'rgba(20,6,30,0)'); q.addColorStop(1, 'rgba(20,6,30,.6)'); g.fillStyle = q; g.fillRect(0, 400, 960, 140); return c })();
  F.overlay = (t, sh) => {
    x.drawImage(V, 0, 0, W, H); BB.forEach(b => bubble(b, t, sh));
    for (const [a, b, txt, z, Y, f] of TX) { if (t < a || t > b) continue; const o = ss(a, a + .35, t) * (1 - ss(b - .3, b, t)); gold(txt, W / 2, Y + (1 - ss(a, a + .5, t)) * 18, z, o, f || 'Cinzel') }
    NM.forEach(([k, z]) => name(z, t, s(k) - .1, e(k) + .1)); stops(t); likeCard(t);
    // brake: warm flash and shake lines
    { const u = t - w('a1', 'brake'); if (u > 0 && u < .8) { x.fillStyle = `rgba(233,100,80,${.32 * Math.exp(-u * 5)})`; x.fillRect(0, 0, W, H) } }
    { const f = 1 - ss(0, .3, t) + ss(DUR - 1.6, DUR - .2, t); if (f > 0) { x.fillStyle = `rgba(20,7,30,${cl(f)})`; x.fillRect(0, 0, W, H) } }
  };
  // ---------- sound cues ----------
  for (const k of ['h2', 'p7', 'v1', 'g14', 'a2', 'l15', 'q18']) fx(k, 'whoosh', .6); for (const k of ['v10', 'v12', 'g7', 'a5', 'a11', 'q9', 'q10', 'q11', 'p6', 'f1']) fx(k, 'swell', .5); fx('hook.one-.1', 'ding', .7); fx('h4.come', 'paper', .8); fx('q5.blank', 'paper', .8); fx('q6', 'sub', .7); fx('l2.dark', 'sub', .9); fx('l3.light', 'dust', .8); fx('q20', 'dust', .8); fx('n1.love', 'ding', .6); fx('n1.abundance', 'ding', .6); fx('u1', 'dust', .6); fx('q13', 'ding', .5); fx('f5', 'bowl', .8); fx('p7', 'swell', .8);
  F.shots = shots; F.cues = cues; return F;
}
