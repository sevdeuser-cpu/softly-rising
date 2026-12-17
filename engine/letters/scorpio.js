// ink sketches for "Letters You Never Got · Scorpio" (880 x 700 area). ln(path, from, to) draws a line; wash() adds soft colour.
window.SK = {
  keys(t) { // a door with three locks and a boot print on it; a ring of keys in a hand
    let s = wash('<rect x="300" y="90" width="300" height="560" rx="6" fill="#b48be0" opacity=".45"/>', .2);
    s += ln('M300,650 L300,90 L600,90 L600,650', 0, .2, { w: 8 }) + ln('M330,120 L570,120 L570,350 L330,350Z M330,380 L570,380 L570,620 L330,620Z', .1, .3, { w: 4 });
    [210, 300, 420].forEach((y, i) => { s += wash(`<rect x="520" y="${y}" width="44" height="54" rx="8" fill="#d49a5a"/>`, .3 + i * .08) + ln(`M520,${y} l44,0 l0,54 l-44,0Z M542,${y + 18} l0,16`, .26 + i * .08, .36 + i * .08, { w: 5 }); });
    // a faded old boot print, the kick that started it
    s += wash('<path d="M380,440 q-6,-60 30,-66 q34,4 28,60 q-4,40 -30,46 q-26,-2 -28,-40Z M386,530 q0,-26 22,-28 q22,2 20,28 q-2,22 -22,22 q-20,0 -20,-22Z" fill="#e9786a" opacity=".35"/>', .5);
    s += ln('M60,650 L840,650', .05, .25);
    // a key ring hanging from a nail on the wall, gently swaying
    const sw = Math.sin(t * 2.2) * 5;
    s += wash('<circle cx="160" cy="250" r="9" fill="#3b1462"/>', .5) + ln(`M160,250 L${160 + sw},300`, .52, .58, { w: 4 });
    s += ln(`M${160 + sw},346 a46,46 0 1 1 .1,0`, .55, .68, { w: 6, c: '#d49a5a' });
    [[-34, -14], [0, 0], [34, 14]].forEach(([dx, r], i) => { const x = 160 + sw + dx, y = 384;
      s += ln(`M${x},${y} a14,14 0 1 1 .1,0 M${x},${y + 28} l${r * .4},90 m${-4},-26 l14,0 m-12,14 l14,0`, .64 + i * .06, .76 + i * .06, { w: 5 }); });
    return s;
  },
  notebook(t) { // an open notebook full of tiny notes: hearts in one column, a crossed-out date in the other
    let s = wash('<path d="M110,170 L430,200 L430,620 L110,590Z M450,200 L770,170 L770,590 L450,620Z" fill="#fff3dc"/>', 0);
    s += ln('M110,170 L430,200 L430,620 L110,590Z', 0, .18, { w: 5 }) + ln('M450,200 L770,170 L770,590 L450,620Z', .08, .26, { w: 5 }) + ln('M430,200 Q440,190 450,200 M430,620 Q440,630 450,620', .2, .28, { w: 5 });
    for (let i = 0; i < 7; i++) { const y = 250 + i * 48; s += ln(`M150,${y + i * 3} l${120 + 60 * Math.sin(i * 2.1)},${4}`, .26 + i * .04, .32 + i * .04, { w: 3, c: '#9a86b0' }) + ln(`M${330},${y + 10} m-14,0 a8,8 0 0 1 14,-6 a8,8 0 0 1 14,6 l-14,16 l-14,-16Z`, .28 + i * .04, .34 + i * .04, { w: 3, c: '#e9786a', fill: '#e9786a' }); }
    for (let i = 0; i < 6; i++) { const y = 240 + i * 50; s += ln(`M490,${y - i * 3} l${150 + 50 * Math.sin(i * 1.3)},-4`, .4 + i * .04, .46 + i * .04, { w: 3, c: '#9a86b0' }); }
    s += wash('<ellipse cx="610" cy="540" rx="110" ry="40" fill="#e9786a" opacity=".3"/>', .7) + ln('M540,540 l140,-10 M520,520 q90,-30 180,10 q-20,40 -170,20', .68, .86, { w: 5, c: '#c4473c' });
    // the pen, resting, a little ink still dripping
    const d = (t * 40) % 40;
    return s + ln('M640,640 L800,470 L818,488 L660,656Z', .78, .92, { w: 5, fill: '#3b1462' }) + wash(`<circle cx="636" cy="${650 + d}" r="${6 - d / 10}" fill="#3b1462"/>`, .92);
  },
  lighthouse(t) { // a lighthouse watching the dark sea; the lamp turns, but no light ever comes back to it
    const a = (t * 40) % 360, rad = a * Math.PI / 180, bx = 640 + 520 * Math.cos(rad), by = 210 + 120 * Math.sin(rad);
    let s = wash(`<path d="M640,210 L${bx - 60},${by - 70} L${bx + 60},${by + 70}Z" fill="#ffc79a" opacity="${.35 + .2 * Math.cos(rad)}"/>`, .5);
    s += wash('<path d="M590,620 L612,250 L668,250 L690,620Z" fill="#fff3dc"/><path d="M600,470 L680,470 L684,530 L596,530Z M606,350 L674,350 L677,400 L603,400Z" fill="#e9786a" opacity=".7"/>', .2);
    s += ln('M590,620 L612,250 L668,250 L690,620', 0, .22, { w: 7 }) + ln('M600,190 L680,190 L680,250 L600,250Z M592,190 L640,150 L688,190', .2, .34, { w: 6 }) + wash('<rect x="606" y="196" width="68" height="50" fill="#f6b25a"/>', .34);
    s += ln('M440,640 Q560,600 640,620 Q760,600 840,650', .3, .45, { w: 6 });
    // waves and one small boat far away
    for (let i = 0; i < 4; i++) { const y = 470 + i * 50, w = Math.sin(t * 2 + i) * 10; s += ln(`M40,${y} q40,${-16 + w} 80,0 t80,0 t80,0 t80,0 t80,0`, .4 + i * .06, .55 + i * .06, { w: 4, c: '#5e3a8e' }); }
    s += ln('M150,430 l80,0 l-14,18 l-52,0Z M190,430 l0,-56 l34,44', .7, .84, { w: 5, fill: '#b48be0' });
    // the keeper, tiny at the top, looking out
    return s + ln('M640,170 a10,10 0 1 1 .1,0', .82, .9, { w: 4, fill: '#3b1462' });
  },
  stones(t) { // a heavy sack of stones by the road; one stone, set down, starts to glow
    let s = ln('M40,640 Q440,600 840,640', 0, .2);
    // a heavy cloth sack, tied at the neck, stones pushing at the seams
    s += wash('<path d="M140,640 Q100,520 190,450 L215,420 L285,420 L310,450 Q400,520 360,640Z" fill="#5e3a8e" opacity=".55"/>', .2);
    s += ln('M140,640 Q100,520 190,450 L215,420 L285,420 L310,450 Q400,520 360,640Z', .1, .3, { w: 6 }) + ln('M200,440 q50,18 100,0 M240,438 q-30,-30 -50,-14 M262,438 q30,-30 50,-14', .28, .38, { w: 5, c: '#d49a5a' });
    [[190, 560], [255, 520], [315, 575], [245, 610]].forEach(([x, y], i) => s += ln(`M${x - 22},${y} q12,-16 44,0`, .34 + i * .04, .4 + i * .04, { w: 3, c: '#3b1462' }));
    [[215, 412], [270, 405]].forEach(([x, y], i) => s += wash(`<ellipse cx="${x}" cy="${y}" rx="22" ry="15" fill="#9a86b0"/>`, .36 + i * .04));
    s += man(560, 640, 1.4, .4, { arms: [62, 25], long: 1, coat: '#b48be0', sad: 0 });
    const g = .6 + .4 * Math.sin(t * 3);
    s += wash(`<circle cx="470" cy="600" r="${58 * g}" fill="#f6d49a" opacity=".55"/><path d="M444,612 q4,-26 26,-24 q24,4 22,26 q-4,16 -24,16 q-22,-2 -24,-18Z" fill="#f6b25a"/>`, .66) + ln('M444,612 q4,-26 26,-24 q24,4 22,26 q-4,16 -24,16 q-22,-2 -24,-18Z', .62, .72, { w: 5 });
    // light hands, empty
    return s + ln('M700,330 l20,-26 M740,350 l28,-14 M720,290 l6,-30', .82, .95, { w: 4, c: '#d49a5a' });
  },
  doorajar(t) { // a door left open a crack at night; warm light spills onto the steps; someone small coming up the path
    const o = .5 + .5 * Math.sin(t * 1.2);
    let s = wash(`<path d="M430,120 L470,120 L470,600 L430,600Z" fill="#ffc79a"/><path d="M430,600 L470,600 L700,690 L300,690Z" fill="#ffc79a" opacity="${.35 + .1 * o}"/>`, .2);
    s += ln('M300,600 L300,100 L600,100 L600,600', 0, .2, { w: 8 }) + ln('M470,120 L590,110 L590,610 L470,600', .14, .32, { w: 6, fill: '#b48be0' }) + ln('M310,120 L430,120 L430,600 L310,600', .1, .3, { w: 5 });
    s += ln('M260,600 L640,600 M240,640 L660,640 M220,690 L680,690', .26, .4, { w: 5 });
    s += ln('M500,360 a8,8 0 1 1 .1,0', .34, .4, { w: 5 });
    // a lamp-lit path winding up to the door, and a tiny figure on it
    s += ln('M450,690 Q340,700 260,640 Q150,560 90,600', .4, .6, { w: 4, c: '#9a86b0' });
    s += man(160, 590, .7, .6, { arms: [10, 40], coat: '#8fb8c9' });
    [[760, 150], [700, 240], [800, 300], [120, 180], [200, 110]].forEach(([x, y], i) => { const r = 9 + 3 * Math.sin(t * 3 + i); s += wash(`<path transform="translate(${x},${y})" d="M0,${-r * 1.5} L${r * .36},${-r * .36} L${r * 1.5},0 L${r * .36},${r * .36} L0,${r * 1.5} L${-r * .36},${r * .36} L${-r * 1.5},0 L${-r * .36},${-r * .36}Z" fill="#f6d49a"/>`, .7 + i * .04); });
    return s;
  }
};
