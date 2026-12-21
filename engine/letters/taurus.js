// ink sketches for "Letters You Never Got · Taurus" (880 x 700 area). ln(path, from, to) draws a line; wash() adds soft colour.
window.SK = {
  room(t) { // someone sitting in an armchair in a room that went cold: wilted plant, stopped clock, the door still open behind them
    let s = ln('M60,640 L820,640', 0, .1, { w: 6 }) + ln('M120,640 L120,120 L760,120 L760,640', .04, .2, { w: 5, c: '#9a86b0' });
    // the open door on the right, light coming through
    s += wash('<path d="M560,640 L560,250 L700,250 L700,640Z" fill="#ffc79a" opacity=".7"/><path d="M560,640 L460,700 L700,700 L700,640Z" fill="#ffc79a" opacity=".3"/>', .18) + ln('M560,640 L560,250 L700,250 L700,640 M560,250 L600,270 L600,660 L560,640', .14, .3, { w: 5 });
    // armchair + person, facing away from the door
    s += wash('<path d="M200,640 L200,470 Q200,430 240,430 L380,430 Q420,430 420,470 L420,640Z" fill="#b48be0" opacity=".5"/>', .3) + ln('M200,640 L200,470 Q200,430 240,430 L380,430 Q420,430 420,470 L420,640 M180,540 L440,540', .28, .42, { w: 5 });
    s += man(310, 600, .62, .38, { arms: [10, 10], coat: '#e9786a', sad: 1 });
    // wilted plant
    s += ln('M480,640 L470,580 L530,580 L520,640Z M500,580 Q490,530 460,540 M500,580 Q520,520 548,548', .5, .62, { w: 4 }) + wash('<ellipse cx="458" cy="544" rx="12" ry="6" fill="#9a86b0"/><ellipse cx="550" cy="552" rx="12" ry="6" fill="#9a86b0"/>', .6);
    // clock on the wall, hands stopped
    s += wash('<circle cx="300" cy="230" r="46" fill="#fff3dc"/>', .62) + ln('M254,230 a46,46 0 1 1 92,0 a46,46 0 1 1 -92,0 M300,230 L300,198 M300,230 L322,244', .62, .74, { w: 4 });
    return s + ln('M640,330 l30,-10 M640,380 l40,-6', .78, .86, { w: 3, c: '#d49a5a' });
  },
  water(t) { // watering a pot where nothing grows, the can tilted; around them other people's gardens already bloom
    let s = ln('M40,640 L840,640', 0, .1, { w: 6 });
    s += man(360, 640, .78, .1, { arms: [20, 110], coat: '#8fb8c9' });
    const tip = 4 * Math.sin(t * 1.4);
    s += wash(`<g transform="rotate(${18 + tip} 470 430)"><rect x="430" y="400" width="90" height="70" rx="12" fill="#d49a5a"/><path d="M520,420 L590,380" stroke="#d49a5a" stroke-width="12"/></g>`, .3) + ln('M430,400 l90,0 l0,70 l-90,0Z', .28, .38, { w: 4 });
    for (let k = 0; k < 5; k++) { const p = (t * 1.3 + k / 5) % 1; s += wash(`<line x1="${598 + k * 4}" y1="${410 + p * 170}" x2="${600 + k * 4}" y2="${424 + p * 170}" stroke="#8fb8c9" stroke-width="4" opacity="${1 - p}"/>`, .42); }
    s += ln('M570,640 L560,580 L660,580 L650,640Z', .36, .46, { w: 5 }) + wash('<path d="M570,640 L560,580 L660,580 L650,640Z" fill="#c9503f" opacity=".55"/><path d="M610,580 l0,-10" stroke="#9a86b0" stroke-width="4"/>', .44);
    // flowers already blooming far away in other gardens
    [[110, 600], [170, 620], [740, 610], [800, 600]].forEach(([x, y], i) => { s += ln(`M${x},640 L${x},${y - 60}`, .55 + i * .04, .62 + i * .04, { w: 3, c: '#9a86b0' }) + wash(`<circle cx="${x}" cy="${y - 66}" r="14" fill="${i % 2 ? '#e9786a' : '#f6d49a'}"/>`, .6 + i * .04); });
    return s;
  },
  rope(t) { // holding on: a figure on a dock keeps holding the rope of a boat that drifted, the rope burns their hands
    let s = wash('<path d="M40,520 Q440,500 840,520 L840,700 L40,700Z" fill="#8fb8c9" opacity=".45"/>', .05) + ln('M40,520 Q440,500 840,520', 0, .12, { w: 4, c: '#9a86b0' });
    s += ln('M60,470 L340,470 M90,470 L90,600 M190,470 L190,600 M290,470 L290,600', .08, .22, { w: 6 }) + wash('<rect x="60" y="460" width="280" height="22" fill="#d49a5a"/>', .2);
    s += man(250, 470, .74, .24, { arms: [-10, -70], coat: '#e9786a', flip: 1 });
    // boat far right, rope pulled tight
    const b = 6 * Math.sin(t * 1.2);
    s += ln(`M590,${500 + b} L820,${500 + b} L790,${560 + b} L620,${560 + b}Z M705,${500 + b} L705,${360 + b} L780,${480 + b}`, .34, .5, { w: 5 }) + wash(`<path d="M590,${500 + b} L820,${500 + b} L790,${560 + b} L620,${560 + b}Z" fill="#b48be0" opacity=".6"/><path d="M705,${360 + b} L780,${480 + b} L705,${480 + b}Z" fill="#fff3dc"/>`, .48);
    s += ln(`M310,350 Q450,${440 + b} 600,${510 + b}`, .5, .64, { w: 4, c: '#c9503f' });
    return s + ln('M296,338 l-10,-18 M318,336 l6,-20 M306,334 l0,-22', .7, .8, { w: 3, c: '#c4473c' });
  },
  platform(t) { // twist: a station platform at night, a small suitcase, a train door open with warm light
    let s = ln('M40,600 L840,600', 0, .1, { w: 6 }) + wash('<rect x="40" y="600" width="800" height="40" fill="#9a86b0" opacity=".5"/>', .08);
    s += wash('<rect x="420" y="250" width="420" height="300" rx="30" fill="#b48be0" opacity=".55"/>', .12) + ln('M840,250 L450,250 Q420,250 420,280 L420,550 L840,550', .1, .26, { w: 6 });
    s += wash('<rect x="520" y="300" width="100" height="250" fill="#ffc79a"/><path d="M520,550 L470,600 L670,600 L620,550Z" fill="#ffc79a" opacity=".45"/>', .3) + ln('M520,550 L520,300 L620,300 L620,550', .28, .38, { w: 5 });
    for (let k = 0; k < 2; k++) s += wash(`<rect x="${660 + k * 90}" y="300" width="60" height="80" rx="8" fill="#ffc79a" opacity=".8"/>`, .36);
    s += ln('M440,580 a26,26 0 1 1 52,0 M760,580 a26,26 0 1 1 52,0', .34, .42, { w: 5 });
    // the figure with a small suitcase turns toward the door
    s += man(330, 600, .74, .44, { arms: [10, 30], coat: '#e9786a' });
    s += wash('<rect x="360" y="510" width="70" height="56" rx="8" fill="#d49a5a"/>', .6) + ln('M360,510 l70,0 l0,56 l-70,0Z M380,510 q15,-20 30,0', .58, .68, { w: 4 });
    // a lamp post and the clock
    s += ln('M130,600 L130,240 L190,240', .66, .76, { w: 5 }) + wash(`<circle cx="190" cy="262" r="${18 + 2 * Math.sin(t * 3)}" fill="#f6d49a"/>`, .74);
    return s;
  },
  field(t) { // walking away on a path toward a sunrise; flowers open behind each step
    let s = wash('<circle cx="640" cy="300" r="110" fill="#ffc79a" opacity=".8"/>', .05) + ln('M530,300 a110,110 0 0 1 220,0', 0, .1, { w: 5, c: '#d49a5a' });
    s += ln('M40,420 Q300,380 520,410 Q700,430 840,400', .06, .18, { w: 5, c: '#9a86b0' }) + wash('<path d="M40,420 Q300,380 520,410 Q700,430 840,400 L840,700 L40,700Z" fill="#cbb9d8" opacity=".5"/>', .14);
    s += ln('M120,690 Q300,560 480,470 Q560,430 620,410', .16, .3, { w: 5 }) + ln('M260,690 Q380,580 520,480 Q590,440 640,412', .18, .32, { w: 5 });
    s += man(470, 540, .62, .32, { arms: [30, 20], coat: '#b48be0' });
    s += wash('<rect x="496" y="468" width="40" height="34" rx="6" fill="#d49a5a"/>', .44);
    [[200, 640], [300, 600], [250, 560], [380, 600], [170, 590], [340, 650]].forEach(([x, y], i) => {
      const a = .5 + i * .05, g = 1 + .08 * Math.sin(t * 2 + i);
      s += ln(`M${x},${y + 30} L${x},${y}`, a, a + .06, { w: 3, c: '#9a86b0' }) + wash(`<circle cx="${x}" cy="${y - 4}" r="${12 * g}" fill="${i % 2 ? '#e9786a' : '#f6d49a'}"/>`, a + .06);
    });
    return s;
  }
};
