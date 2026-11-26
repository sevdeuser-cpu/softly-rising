// Showcase of the cast, props and new sets (used only for review stills; videos/_demo).
var SCENES = {
  cast(u, D, t) {   // the whole cast side by side
    const who = ['nana', 'kai', 'mira', 'ren', 'noor'];
    let s = '';
    who.forEach((w, i) => { s += person(110 + i * 215, GY + 40, SC * .82, { la: 12 + (i % 2) * 30, ra: 14, look: 4 }, t, { who: w, flip: i > 2 }); });
    return s + woman(GX, GY + 130, SC * .82, { la: 14, ra: 14, look: 6 }, t) + cat(GX + 150, GY + 470, 1.3, t);
  },
  props(u, D, t) {  // the prop shelf
    let s = '', row = (y, arr) => arr.forEach((f, i) => s += f(140 + i * 200, y));
    row(1040, [x => PROP.candle(x, 1040, 1.3, t), x => PROP.crystal(x, 1040, 1.2, '#c9b6f0', t), x => PROP.crystalBall(x, 1040, 1, t), x => PROP.incense(x, 1040, 1.2, t), x => PROP.hourglass(x, 1040, 1, .4, t)]);
    row(1330, [x => PROP.tarot(x, 1300, .9, 1, '☉', t), x => PROP.journal(x, 1300, 1, 1, .7), x => PROP.plant(x, 1330, 1.2, 1, t), x => PROP.note(x, 1290, .8), x => PROP.mirror(x, 1360, .7, .5)]);
    row(1580, [x => PROP.dreamcatcher(x, 1540, 1, t), x => PROP.key(x - 40, 1560, 1.2, -20), x => PROP.envelope(x, 1560, 1.2, .3), x => '', x => '']);
    return s;
  },
  room(u, D, t) {   // cozy room set with two characters journaling
    return person(GX + 210, GY, SC, { la: 12, ra: 60, look: 4 }, t, { who: 'ren', flip: true }) + woman(GX - 200, GY, SC, { la: 12, ra: 70, look: -6 }, t) + PROP.journal(GX - 110, GY + 160, 1.1, 1, cl(u / 2)) + cat(GX + 40, GY + 470, 1.2, t);
  },
  forest(u, D, t) { // forest set with a ritual circle
    let s = ''; for (let k = 0; k < 6; k++) { const a = k / 6 * Math.PI * 2; s += PROP.candle(GX + Math.cos(a) * 260, GY + 470 + Math.sin(a) * 60, .9, t + k); }
    return s + person(GX + 220, GY, SC, { la: 30, ra: 30, look: 10 }, t, { who: 'noor', flip: true }) + woman(GX - 120, GY, SC, { la: 40, ra: 40, look: 12 }, t) + PROP.crystalBall(GX + 40, GY + 440, .9, t);
  },
};
