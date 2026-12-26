// L14 teaser, 9:16: suspect wall -> the letter -> blackout -> three suspicious faces -> the wall again (loops into the first frame)
export default function (C) {
  const { x, W, H, SEG, KEY, POSE, TX, th, ID, SG, GL, T, at, gold, ss, back, cl, w, bust, set } = C, TAU = Math.PI * 2, s = k => SEG[k].start, e = k => SEG[k].end;
  const B0 = w('dark', 'out') + .16, B1 = B0 + .8, G0 = s('dark') - .3, G1 = s('vote') - .25, DUR = e('vote') + 1.2;
  const k = (t, a, d, o = {}) => KEY.push({ t, a: typeof a == 'string' ? th(ID[a]) : a, d, h: 1.42, ty: 1.2, o: 0, z: 1, g: .7, ...o });
  k(-1, 0, 6.5, { h: 2.2, ty: 1.2, cut: 1 }); k(G0 - .1, 0, 2.25, { h: 2.15, ty: .8, tz: .86, cut: 1 }); k(G0 + .1, 0, 1.95, { h: 2.0, ty: .8, tz: .9, g: 2.4 }); k(B1 - .1, 0, 1.95, { h: 2.0, ty: .8, tz: .9, cut: 1 });
  k(s('sc') - .28, 'scorpio', 2.5, { cut: 1, o: -.03 }); k(s('ge') - .22, 'gemini', 2.4, { g: .5, o: .03 }); k(s('pi') - .12, 'pisces', 2.45, { cut: 1, o: -.03 }); k(G1 + .35, 0, 6.5, { h: 2.2, ty: 1.2, cut: 1 });
  for (const z of SG) POSE[z] = [[-1, 13]];
  Object.assign(POSE, { libra: [[-1, 11]], cancer: [[-1, 15]], scorpio: [[-1, 11], [s('sc') + .55, 12]], gemini: [[-1, 14], [w('ge', 'many') - .1, 13]], pisces: [[-1, 11], [w('pi', 'feels'), 12]] });
  const cue = [[.05, 'swell', .5], [G0, 'paper', .8], [w('dark', 'lights') - .1, 'swell', .5], [B0, 'hit', 1.1], [B0 + .35, 'paper', .9], [B1, 'dust', .7], [B1 + .15, 'sub', .7], [s('sc') - .28, 'whoosh', .5], [s('sc') + .6, 'heart', .9], [s('ge') + .3, 'pop', .7], [s('ge') + .55, 'pop', .7], [s('ge') + .8, 'pop', .7], [w('pi', 'feels'), 'clink', .6], [G1, 'whoosh', .6]];
  for (let i = 0; i < 12; i++) cue.push([G1 + .05 + i * .05, 'key', .6]);
  set({ B0, B1, cue });
  const cap = (a, z, t, l1, l2, z1 = 96, z2 = 78) => { const o = ss(a, a + .22, t) * (1 - ss(z - .15, z, t)); if (o <= 0) return; gold(l1, W / 2, 185, z1, o); if (l2) { x.save(); x.globalAlpha = o; x.shadowColor = 'rgba(15,4,20,.95)'; x.shadowBlur = 24; T(l2, W / 2, 296, z2, 'Cav', '#ffb9a2'); x.fillStyle = '#e9786a'; x.fillRect(W / 2 - 130 * o, 243, 260 * o, 5); x.restore(); } };
  function wall(t, back2) {
    const q = back2 ? ss(G1, G1 + .3, t) : 1 - ss(G0 - .15, G0 + .3, t); if (q <= 0) return;
    x.fillStyle = `rgba(22,7,34,${.86 * q})`; x.fillRect(0, 0, W, H);
    x.save(); x.globalAlpha = q; x.shadowColor = 'rgba(255,120,90,.55)'; x.shadowBlur = 40; x.fillStyle = '#34104f'; x.strokeStyle = '#e9786a'; x.lineWidth = 5; x.beginPath(); x.roundRect(120, 112, W - 240, 196, 22); x.fill(); x.shadowColor = 'transparent'; x.stroke(); T('WHO TOOK', W / 2, 168, 66, 'Cinzel', '#ffe0a6'); T('THE LETTER?', W / 2, 248, 86, 'Cinzel', '#ffb09c'); x.restore();
    const ORD = ['aries', 'taurus', 'gemini', 'cancer', 'leo', 'virgo', 'libra', 'scorpio', 'sagittarius', 'capricorn', 'aquarius', 'pisces'], t0 = back2 ? t : t + 100, end = DUR - .45;
    const step = back2 ? (t < end ? Math.floor((t - G1 - .7) * 4.5) : -1) : (t > .35 ? Math.floor((t - .35) * 4.5) : -1), hot = step < 0 ? -1 : [7, 2, 9, 4, 11, 0, 8, 5, 10, 1, 3, 6][step % 12];
    for (let i = 0; i < 12; i++) {
      const u = back2 ? back((t - G1 - .05 - i * .05) / .35) : 1, d = back2 ? 0 : ss(G0 - .2 + (i % 4) * .04, G0 + .3, t), X = W / 2 + (i % 3 - 1) * 326, Y = 462 + (i / 3 | 0) * 268, on = i == hot; if (u <= .01) continue;
      at(X, Y + 160 * d * d, u * (on ? 1.045 : 1), 0, () => {
        x.globalAlpha = q; x.shadowColor = on ? 'rgba(255,190,100,.95)' : 'rgba(0,0,0,.6)'; x.shadowBlur = on ? 46 : 20; let c = x.createLinearGradient(0, -128, 0, 128); c.addColorStop(0, on ? '#8a4a9a' : '#4a2470'); c.addColorStop(1, '#26103e'); x.fillStyle = c; x.beginPath(); x.roundRect(-154, -126, 308, 252, 18); x.fill(); x.shadowColor = 'transparent';
        x.save(); x.clip(); const m = bust[ORD[i]], bw = 400; x.drawImage(m, -bw / 2, -118, bw, bw * m.height / m.width); c = x.createLinearGradient(0, 30, 0, 126); c.addColorStop(0, 'rgba(24,8,40,0)'); c.addColorStop(.55, 'rgba(24,8,40,.94)'); x.fillStyle = c; x.fillRect(-154, 30, 308, 96); x.restore();
        x.strokeStyle = on ? '#ffe0a6' : '#c99a5a'; x.lineWidth = on ? 6 : 3; x.beginPath(); x.roundRect(-154, -126, 308, 252, 18); x.stroke(); T(ORD[i].toUpperCase(), 0, 97, ORD[i].length > 9 ? 33 : 37, 'Cinzel', '#ffe0a6');
      });
    }
    x.save(); x.globalAlpha = q; x.fillStyle = '#f6d49a'; x.beginPath(); x.roundRect(W / 2 - 330, 1432, 660, 96, 48); x.fill(); T('your guess? comment one sign', W / 2, 1482, 56, 'Cav', '#2a1240'); x.restore();
  }
  const HT = [];
  return {
    DARK: [1e9, 1e9 + 1], bounds: [], story: t => t, letter: () => 0, plate: () => 0,
    overlay(t) {
      let g = x.createLinearGradient(0, 0, 0, 520); g.addColorStop(0, 'rgba(16,4,22,.82)'); g.addColorStop(1, 'rgba(16,4,22,0)'); x.fillStyle = g; x.fillRect(0, 0, W, 520); g = x.createLinearGradient(0, 1300, 0, H); g.addColorStop(0, 'rgba(16,4,22,0)'); g.addColorStop(1, 'rgba(16,4,22,.8)'); x.fillStyle = g; x.fillRect(0, 1300, W, 620);
      cap(G0 + .3, B0, t, 'IT WAS RIGHT HERE', '', 78); 
      const K = cl((t - B0) / .06) * (1 - cl((t - B1) / .14)); if (K > 0) { x.fillStyle = `rgba(0,0,0,${K})`; x.fillRect(0, 0, W, H); }
      if (t > B0 + .3 && t < B1) { x.save(); x.globalAlpha = ss(B0 + .3, B0 + .42, t); T('rustle…', W / 2, 900, 84, 'Cav', '#c9b4e6'); x.restore(); }
      cap(B1 + .1, s('sc') - .28, t, 'GONE.', '', 128);
      cap(s('sc') - .15, s('ge') - .12, t, 'SCORPIO', 'way too quiet'); cap(s('ge') + .02, s('pi') - .1, t, 'GEMINI', 'too many questions'); cap(s('pi') - .02, G1 + .1, t, 'PISCES', 'already feels guilty');
      if (t > s('ge') && t < s('pi')) for (let i = 0; i < 7; i++) { const u = t - s('ge') - .25 - i * .16; if (u < 0) continue; at([210, 880, 330, 800, 150, 930, 560][i], [720, 640, 540, 820, 900, 960, 500][i] - u * 26, back(u / .3), (i % 2 ? .16 : -.14), () => { x.globalAlpha = 1 - ss(s('pi') - .25, s('pi') - .1, t); x.shadowColor = 'rgba(20,4,30,.9)'; x.shadowBlur = 18; T('?', 0, 0, 110 + 14 * (i % 3), 'Cinzel', i % 2 ? '#ffb09c' : '#ffe0a6'); }); }
      if (t < G0 + .4) wall(t, 0); if (t > G1) wall(t, 1);
    }
  };
}
