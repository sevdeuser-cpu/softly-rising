// ink sketches for "Letters You Never Got · Gemini" (880 x 700 area)
window.SK = {
  room(t) { // the one who keeps the room alive: a figure in the middle, speech bubbles and laughter around
    let s = ln('M40,640 L840,640', 0, .1, { w: 6 });
    s += man(440, 640, .74, .14, { arms: [120, 60], coat: '#f6d49a', smile: 1 });
    [[210, 640, '#8fb8c9'], [300, 640, '#b48be0'], [590, 640, '#e9786a'], [680, 640, '#8fb8c9']].forEach(([x, y, c], i) => s += man(x, y, .56, .22 + i * .04, { arms: [20, 30], coat: c, smile: 1 }));
    [[380, 200, 110], [540, 150, 90], [250, 300, 70], [640, 290, 80]].forEach(([x, y, r], i) => {
      const b = 1 + .05 * Math.sin(t * 3 + i);
      s += wash(`<ellipse cx="${x}" cy="${y}" rx="${r * b}" ry="${r * .6 * b}" fill="#fff6e2" stroke="#3b1462" stroke-width="4"/><path d="M${x - 10},${y + r * .55} l-16,30 l34,-24" fill="#fff6e2" stroke="#3b1462" stroke-width="4"/>`, .36 + i * .08);
      s += wash(`<text x="${x}" y="${y + 12}" text-anchor="middle" font-family="Caveat" font-size="${r * .5}" fill="#3b1462">${['ha!', '?!', '…', '♥'][i]}</text>`, .42 + i * .08);
    });
    return s;
  },
  masks(t) { // two faces: one figure holding two masks, one smiling, one soft
    let s = ln('M40,640 L840,640', 0, .1, { w: 6 });
    s += man(440, 640, .8, .14, { arms: [150, 150], coat: '#b48be0' });
    const sw = 6 * Math.sin(t * 1.4);
    s += wash(`<g transform="rotate(${-10 + sw},300,300)"><ellipse cx="300" cy="300" rx="70" ry="86" fill="#f6d49a" stroke="#3b1462" stroke-width="5"/><path d="M270,280 q8,-10 16,0 M314,280 q8,-10 16,0 M272,330 q28,26 56,0" stroke="#3b1462" stroke-width="5" fill="none"/></g>`, .3);
    s += wash(`<g transform="rotate(${10 - sw},580,300)"><ellipse cx="580" cy="300" rx="70" ry="86" fill="#8fb8c9" stroke="#3b1462" stroke-width="5"/><path d="M550,284 l16,0 M594,284 l16,0 M560,340 q20,-10 40,0" stroke="#3b1462" stroke-width="5" fill="none"/><path d="M558,296 q2,14 -2,22" stroke="#3b1462" stroke-width="3" fill="none"/></g>`, .42);
    return s + ln('M400,150 Q440,100 480,150', .6, .7, { w: 4, c: '#e9786a' }) + wash('<path d="M440,138 C420,112 396,130 440,160 C484,130 460,112 440,138Z" fill="#e9786a"/>', .7);
  },
  night(t) { // 3 a.m. on a rooftop: everyone's windows dark, a phone glowing, chats unread
    let s = ln('M40,560 L840,560', 0, .08, { w: 6 });
    [[60, 300], [200, 380], [640, 340], [760, 260]].forEach(([x, y], i) => s += ln(`M${x},560 L${x},${y} L${x + 110},${y} L${x + 110},560`, .05 + i * .03, .15 + i * .03, { w: 5, c: '#9a86b0' }));
    s += wash('<circle cx="700" cy="120" r="46" fill="#f6d49a"/><circle cx="724" cy="106" r="42" fill="#fff6e2"/>', .2);
    s += wash('<text x="150" y="130" font-family="Cinzel" font-size="44" fill="#3b1462">3:07</text>', .25);
    s += man(440, 560, .72, .3, { arms: [70, 70], coat: '#f6d49a', sad: 1 });
    const g = .5 + .2 * Math.sin(t * 2);
    s += wash(`<circle cx="440" cy="470" r="70" fill="#ffc79a" opacity="${g}"/><rect x="424" y="452" width="32" height="50" rx="6" fill="#3b1462"/>`, .45);
    [0, 1, 2].forEach(i => s += wash(`<rect x="${500 + i * 10}" y="${330 - i * 60}" width="150" height="40" rx="20" fill="#fff6e2" stroke="#9a86b0" stroke-width="3" opacity=".8"/><circle cx="${520 + i * 10}" cy="${350 - i * 60}" r="8" fill="#e9786a"/>`, .55 + i * .06));
    return s + wash('<text x="540" y="140" font-family="Caveat" font-size="40" fill="#e9786a">seen</text>', .78);
  },
  quiet(t) { // twist: two figures on a bench, no bubbles at all, just two cups and snow
    let s = ln('M40,640 L840,640', 0, .1, { w: 6 });
    s += ln('M230,560 L650,560 M250,560 L250,640 M630,560 L630,640 M230,500 L650,500', .1, .24, { w: 7, c: '#8c5a34' });
    s += man(370, 560, .62, .3, { arms: [40, 70], coat: '#f6d49a', smile: 1 }) + man(510, 560, .62, .38, { arms: [70, 40], coat: '#8fb8c9', smile: 1 });
    s += wash('<rect x="420" y="520" width="18" height="26" rx="4" fill="#e9786a"/><rect x="446" y="520" width="18" height="26" rx="4" fill="#fff6e2" stroke="#3b1462" stroke-width="2"/>', .5);
    for (let k = 0; k < 24; k++) { const p = (t * .25 + rnd(k)) % 1; s += wash(`<circle cx="${60 + rnd(k + 9) * 760}" cy="${40 + p * 560}" r="${3 + rnd(k + 3) * 4}" fill="#9a86b0" opacity="${.8 * (1 - p * .6)}"/>`, .6); }
    return s;
  },
  angel(t) { // permission: lying in the snow, arms moving, a snow angel; the street lamp above
    let s = wash('<path d="M40,600 Q440,560 840,600 L840,690 L40,690Z" fill="#e8e2f6"/>', .05) + ln('M40,600 Q440,560 840,600', 0, .12, { w: 5, c: '#9a86b0' });
    const a = 26 * Math.sin(t * 2);
    s += wash(`<path d="M440,520 L${300},${470 - a} M440,520 L${580},${470 - a}" stroke="#cbb9d8" stroke-width="40" stroke-linecap="round"/><path d="M420,600 L${360 + a / 2},650 M460,600 L${520 - a / 2},650" stroke="#cbb9d8" stroke-width="40" stroke-linecap="round"/>`, .2);
    s += wash(`<circle cx="440" cy="470" r="24" fill="#ffdcc0"/><path d="M440,494 L440,600" stroke="#f6d49a" stroke-width="24" stroke-linecap="round"/><path d="M440,520 L${330},${480 - a} M440,520 L${550},${480 - a}" stroke="#f6d49a" stroke-width="10" stroke-linecap="round"/><path d="M432,470 q8,8 16,0" stroke="#3b1462" stroke-width="3" fill="none"/>`, .32);
    s += ln('M720,600 L720,200 M680,200 L760,200 L740,150 L700,150Z', .4, .55, { w: 6 }) + wash(`<circle cx="720" cy="210" r="${110 + 6 * Math.sin(t * 3)}" fill="#ffc79a" opacity=".45"/>`, .55);
    for (let k = 0; k < 20; k++) { const p = (t * .3 + rnd(k + 50)) % 1; s += wash(`<circle cx="${80 + rnd(k + 70) * 700}" cy="${30 + p * 500}" r="4" fill="#9a86b0"/>`, .65); }
    return s;
  }
};
