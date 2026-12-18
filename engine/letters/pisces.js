// ink sketches for "Letters You Never Got · Pisces" (880 x 700 area). ln(path, from, to) draws a line; wash() adds soft colour.
const star4 = (x, y, r, c) => `<path transform="translate(${x},${y})" d="M0,${-r * 1.5} L${r * .36},${-r * .36} L${r * 1.5},0 L${r * .36},${r * .36} L0,${r * 1.5} L${-r * .36},${r * .36} L${-r * 1.5},0 L${-r * .36},${-r * .36}Z" fill="${c}"/>`;
window.SK = {
  ripples(t) { // ripples already spreading on the pond while the stone is still in the air
    let s = wash('<ellipse cx="520" cy="560" rx="330" ry="80" fill="#8fb8c9" opacity=".45"/>', .05) + ln('M190,560 Q190,480 520,480 Q850,480 850,560 Q850,640 520,640 Q190,640 190,560Z', 0, .2, { w: 5 });
    [0, 1, 2].forEach(i => { const k = ((t * .45 + i / 3) % 1), rx = 30 + 250 * k, ry = 8 + 62 * k;
      s += wash(`<ellipse cx="560" cy="560" rx="${rx}" ry="${ry}" fill="none" stroke="#3b1462" stroke-width="4" opacity="${1 - k}"/>`, .3 + i * .06); });
    s += man(150, 600, 1.3, .3, { arms: [20, 140], long: 1, coat: '#b48be0' });
    const y = 260 + 18 * Math.sin(t * 2);
    s += ln(`M560,${y} m-22,0 q4,-22 24,-20 q22,4 20,22 q-4,18 -22,18 q-20,-2 -22,-20Z`, .55, .66, { w: 5, fill: '#9a86b0' }) + ln(`M560,${y + 40} l0,60 M548,${y + 70} l12,30 l12,-30`, .66, .78, { w: 4, c: '#e9786a' });
    return s + ln('M60,610 q60,-10 100,0', .1, .2);
  },
  umbrella(t) { // holding the umbrella over two others while the rain falls on them
    let s = '';
    for (let i = 0; i < 26; i++) { const x = 60 + (i * 37) % 780, y = 60 + ((t * 220 + i * 61) % 520); s += wash(`<line x1="${x}" y1="${y}" x2="${x - 6}" y2="${y + 26}" stroke="#5e3a8e" stroke-width="3" stroke-linecap="round" opacity=".55"/>`, .05); }
    s += wash('<path d="M230,260 Q420,130 610,260Z" fill="#e9786a" opacity=".75"/>', .2) + ln('M230,260 Q420,130 610,260 Q578,238 546,260 Q514,238 482,260 Q450,238 420,260 Q388,238 356,260 Q324,238 292,260 Q260,238 230,260Z', .1, .3, { w: 6 });
    s += ln('M420,190 L560,420', .26, .36, { w: 5 });
    s += man(340, 640, 1.2, .3, { arms: [20, 40], smile: 1, coat: '#8fb8c9' }) + man(460, 640, 1.2, .36, { arms: [40, 20], smile: 1, coat: '#f6d49a', flip: 1 });
    s += man(640, 650, 1.35, .44, { arms: [150, 20], long: 1, sad: 1, coat: '#b48be0' });
    for (let i = 0; i < 5; i++) s += ln(`M${610 + i * 18},${340 + (i % 2) * 20} l0,16`, .7 + i * .03, .76 + i * .03, { w: 4, c: '#5e3a8e' });
    return s + ln('M60,660 Q440,672 820,660', .05, .25);
  },
  paperboat(t) { // a paper boat riding a big wave, still afloat
    const b = 10 * Math.sin(t * 2.4), r = 6 * Math.sin(t * 2.4 + 1);
    let s = wash('<path d="M40,520 Q200,330 380,440 Q520,520 640,380 Q740,280 840,360 L840,700 L40,700Z" fill="#8fb8c9" opacity=".5"/>', .1);
    s += ln('M40,520 Q200,330 380,440 Q520,520 640,380 Q740,280 840,360', 0, .25, { w: 6 }) + ln('M640,380 q30,-50 80,-40 q-30,10 -30,40', .2, .3, { w: 5 });
    s += ln('M60,600 q80,-30 160,0 t160,0 t160,0 t160,0', .2, .4, { w: 4, c: '#5e3a8e' });
    s += `<g transform="translate(400,${410 + b}) rotate(${r})">` + wash('<path d="M-110,0 L110,0 L70,44 L-70,44Z M-40,0 L0,-90 L40,0Z" fill="#fff3dc"/>', .5) + ln('M-110,0 L110,0 L70,44 L-70,44Z M-40,0 L0,-90 L40,0 M-110,0 L-40,0 M40,0 L110,0', .36, .6, { w: 5 }) + '</g>';
    for (let i = 0; i < 3; i++) s += wash(star4(160 + i * 260, 120 + (i % 2) * 50, 10 + 3 * Math.sin(t * 3 + i), '#f6d49a'), .6 + i * .05);
    return s;
  },
  handback(t) { // handing a small grey cloud back to the person it belongs to
    const h = 6 * Math.sin(t * 2);
    let s = ln('M60,660 Q440,672 820,660', 0, .2);
    s += man(230, 650, 1.4, .1, { arms: [20, 80], long: 1, coat: '#b48be0' }) + man(650, 650, 1.35, .2, { arms: [80, 20], coat: '#8fb8c9', flip: 1 });
    s += wash(`<path d="M380,${400 + h} q-10,-50 40,-56 q20,-40 70,-20 q50,-10 56,40 q40,10 24,46 Z" fill="#9a86b0" opacity=".8"/>`, .45) + ln(`M380,${400 + h} q-10,-50 40,-56 q20,-40 70,-20 q50,-10 56,40 q40,10 24,46 Z`, .36, .55, { w: 5 });
    for (let i = 0; i < 3; i++) s += ln(`M${410 + i * 36},${412 + h} l-6,26`, .55 + i * .04, .62 + i * .04, { w: 4, c: '#5e3a8e' });
    s += ln('M300,320 q30,-30 60,0 M300,280 q40,-50 90,-10', .72, .9, { w: 4, c: '#d49a5a' });
    return s + wash(star4(250, 330, 12 + 3 * Math.sin(t * 3), '#f6d49a'), .85);
  },
  floating(t) { // floating on still water under the moon, two fish circling slowly beneath
    let s = wash('<rect x="40" y="330" width="800" height="340" rx="40" fill="#8fb8c9" opacity=".35"/>', 0) + ln('M40,330 L840,330', 0, .15, { w: 5 });
    s += ln('M680,180 A70,70 0 1 0 742,282 A58,58 0 1 1 680,180Z', .1, .3, { fill: '#f6d49a' });
    s += wash('<path d="M250,350 Q320,320 470,326 Q600,322 640,350 Q600,372 470,368 Q320,376 250,350Z" fill="#b48be0" opacity=".75"/><circle cx="222" cy="344" r="30" fill="#ffdcc0"/>', .35);
    s += ln('M250,350 Q320,320 470,326 Q600,322 640,350 Q600,372 470,368 Q320,376 250,350Z', .3, .5, { w: 5 }) + ln('M192,344 a30,30 0 1 1 60,0 a30,30 0 1 1 -60,0', .34, .48, { w: 5 }) + ln('M196,330 Q170,300 130,330 Q110,350 90,340', .44, .56, { w: 8, c: '#d49a5a' }) + ln('M210,346 q7,5 14,0', .55, .6, { w: 4 });
    const a = t * .7;
    [0, Math.PI].forEach((o, i) => { const x = 440 + 200 * Math.cos(a + o), y = 520 + 60 * Math.sin(a + o), d = Math.sin(a + o) > 0 ? -1 : 1;
      s += wash(`<g transform="translate(${x},${y}) scale(${d},1)"><path d="M-40,0 Q0,-28 40,0 Q0,28 -40,0Z M40,0 l26,-20 l0,40Z" fill="${i ? '#e9786a' : '#f6d49a'}"/></g>`, .6 + i * .08); });
    for (let i = 0; i < 4; i++) s += wash(star4(110 + i * 150, 110 + (i % 2) * 60, 8 + 3 * Math.sin(t * 3 + i), '#f6d49a'), .75 + i * .04);
    return s;
  }
};
