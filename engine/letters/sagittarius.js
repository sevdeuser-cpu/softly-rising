// ink sketches for "Letters You Never Got · Sagittarius" (880 x 700 area). ln(path, from, to) draws a line; wash() adds soft colour.
window.SK = {
  party(t) { // a string of bulbs, friends laughing, one in the middle with a raised glass
    let s = ln('M60,110 Q250,210 440,130 T820,110', 0, .25, { w: 5 });
    [[120, 138], [235, 162], [350, 152], [470, 124], [600, 112], [720, 126]].forEach(([x, y], i) => { const g = .6 + .4 * Math.sin(t * 3 + i);
      s += wash(`<circle cx="${x}" cy="${y + 26}" r="${44}" fill="#ffc79a" opacity="${.45 * g}"/><circle cx="${x}" cy="${y + 26}" r="17" fill="#f6b25a"/>`, .15 + i * .03); });
    s += man(160, 640, 1.25, .18, { arms: [30, 70], smile: 1, coat: '#e9786a' }) + man(305, 650, 1.15, .24, { arms: [25, 50], smile: 1, coat: '#b48be0', flip: 1 });
    s += man(450, 660, 1.5, .3, { arms: [35, 150 + 5 * Math.sin(t * 4)], long: 1, smile: 1, coat: '#f6d49a' });
    s += man(610, 650, 1.15, .36, { arms: [50, 25], smile: 1, coat: '#8fb8c9' }) + man(745, 640, 1.25, .42, { arms: [70, 30], smile: 1, coat: '#b48be0' });
    s += ln('M150,262 l-16,-26 M190,252 l0,-28 M706,258 l-10,-28 M752,250 l10,-28 M612,292 l12,-26', .7, .8, { c: '#e9786a' });
    return s + ln('M60,664 q380,16 760,0', .1, .4);
  },
  door(t) { // an open door, a suitcase, and someone already outside
    let s = wash('<path d="M470,130 L700,130 L700,640 L470,640Z" fill="#ffc79a" opacity=".75"/><path d="M470,640 L700,640 L800,690 L360,690Z" fill="#ffc79a" opacity=".4"/>', .3);
    s += ln('M470,640 L470,130 L700,130 L700,640', 0, .25, { w: 8 }) + ln('M470,130 L350,190 L350,690 L470,640', .12, .36, { w: 7 }) + ln('M372,430 a9,9 0 1 1 .1,0', .34, .4);
    s += ln('M60,690 L820,690', .05, .3);
    s += man(590, 668, 1.45, .36, { arms: [12, 18], long: 1, coat: '#b48be0' });
    s += wash('<rect x="618" y="592" width="104" height="80" rx="10" fill="#e9786a" opacity=".8"/>', .68) + ln('M618,602 q0,-10 10,-10 l84,0 q10,0 10,10 l0,60 q0,10 -10,10 l-84,0 q-10,0 -10,-10Z M650,592 l0,-20 l40,0 l0,20', .56, .74);
    const w = Math.sin(t * 2) * 8; return s + ln(`M110,300 q60,${-30 + w} 120,0 t110,0 M90,390 q50,${-26 - w} 100,0 t90,0`, .6, .9, { w: 4, c: '#b48be0' });
  },
  lanterns(t) { // everyone else holds a light; hers is out
    const L = (x, y, on, a) => wash(`${on ? `<circle cx="${x}" cy="${y}" r="${70 + 6 * Math.sin(t * 4 + x)}" fill="#ffc79a" opacity=".5"/><rect x="${x - 20}" y="${y - 26}" width="40" height="52" rx="8" fill="#f6b25a"/>` : `<rect x="${x - 20}" y="${y - 26}" width="40" height="52" rx="8" fill="#cbb9d8"/>`}`, a + .1) + ln(`M${x - 20},${y - 26} l40,0 l0,52 l-40,0Z M${x - 12},${y - 26} q12,-26 24,0`, a, a + .12, { w: 5 });
    let s = ln('M40,650 q400,14 800,0', 0, .25);
    [[90, '#e9786a'], [262, '#8fb8c9'], [434, '#b48be0']].forEach(([x, c], i) => { s += man(x, 640, 1.2, .06 + i * .08, { arms: [20, 62], smile: 1, coat: c }) + L(x + 92, 478 + 10, 1, .24 + i * .08); });
    s += man(700, 646, 1.4, .4, { arms: [38, 24], long: 1, sad: 1, coat: '#f6d49a' }) + L(700 + 72, 520, 0, .58);
    s += ln('M772,480 q-14,-30 4,-54 q16,-24 0,-50', .74, .95, { w: 4, c: '#9a86b0' });
    return s + ln('M560,170 A66,66 0 1 0 620,262 A54,54 0 1 1 560,170Z', .5, .72, { fill: '#f6d49a' });
  },
  chair(t) { // a table of friends, one empty chair in the lamplight
    let s = wash(`<path d="M440,170 L250,640 L690,640Z" fill="#ffc79a" opacity="${.36 + .04 * Math.sin(t * 2)}"/>`, .25);
    s += ln('M440,30 L440,110 M380,170 Q390,108 440,108 Q490,108 500,170Z', 0, .18, { w: 7, fill: '#e9786a' });
    s += man(150, 650, 1.3, .16, { arms: [20, 56], sad: 1, coat: '#8fb8c9' }) + man(735, 650, 1.3, .24, { arms: [56, 20], sad: 1, coat: '#b48be0' });
    s += wash('<rect x="226" y="520" width="150" height="20" fill="#d49a5a"/><rect x="520" y="520" width="140" height="20" fill="#d49a5a"/>', .5) + ln('M222,520 L380,520 L380,540 L222,540Z M250,540 L250,650 M350,540 L350,650 M516,520 L664,520 L664,540 L516,540Z M540,540 L540,650 M640,540 L640,650', .3, .56);
    s += wash('<path d="M398,380 L490,380 L494,560 L394,560Z" fill="#e9786a" opacity=".55"/>', .72) + ln('M398,560 L398,372 Q444,348 490,372 L490,560 M388,560 L500,560 M398,560 L392,656 M490,560 L498,656 M398,430 L490,430 M398,490 L490,490', .5, .78, { w: 7 });
    s += ln('M300,516 l0,-36 l28,0 l0,36 M576,516 l0,-36 l28,0 l0,36', .6, .78, { w: 5 });
    return s + ln('M70,658 q380,12 740,0', .1, .35);
  },
  stars(t) { // lying under the Sagittarius "teapot" stars, finally resting
    const K = [[300, 300], [390, 220], [500, 250], [470, 350], [360, 390], [590, 190], [610, 330], [230, 220]], E = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 0], [2, 5], [2, 6], [3, 6], [0, 7]];
    let s = wash('<rect x="60" y="60" width="760" height="450" rx="220" fill="#b48be0" opacity=".28"/>', 0);
    E.forEach(([a, b], i) => s += ln(`M${K[a]} L${K[b]}`, .08 + i * .05, .16 + i * .05, { w: 4, c: '#d49a5a' }));
    K.forEach(([x, y], i) => { const r = 13 + 4 * Math.sin(t * 3 + i * 1.7); s += wash(`<path transform="translate(${x},${y})" d="M0,${-r * 1.5} L${r * .36},${-r * .36} L${r * 1.5},0 L${r * .36},${r * .36} L0,${r * 1.5} L${-r * .36},${r * .36} L${-r * 1.5},0 L${-r * .36},${-r * .36}Z" fill="#e9786a"/>`, .04 + i * .05); });
    s += wash('<path d="M330,640 Q360,566 470,574 Q620,566 690,640Z" fill="#b48be0" opacity=".7"/><circle cx="286" cy="610" r="36" fill="#ffdcc0"/><path d="M180,648 Q176,602 240,612 L330,648Z" fill="#fff" opacity=".8"/>', .62);
    s += ln('M60,650 q380,12 760,0', .3, .5) + ln('M330,640 Q360,566 470,574 Q620,566 690,640', .4, .66) + ln('M250,610 a36,36 0 1 1 72,0 a36,36 0 1 1 -72,0', .42, .6, { w: 5 }) + ln('M250,604 Q262,564 300,574 M252,612 Q226,630 206,640', .5, .66, { w: 8, c: '#d49a5a' }) + ln('M272,612 q8,7 16,0 M296,612 q8,7 16,0', .66, .72, { w: 4 });
    return s;
  }
};
