// ink sketches for "Letters You Never Got · Capricorn" (880 x 700 area). ln(path, from, to) draws a line; wash() adds soft colour.
window.SK = {
  climb(t) { // a small child climbing a steep mountain path with a backpack far too big; the others play at the foot of the hill
    let s = ln('M40,660 L300,640 Q520,460 640,300 Q700,210 760,140', 0, .22, { w: 6 });
    s += wash('<path d="M40,660 L300,640 Q520,460 640,300 Q700,210 760,140 L840,140 L840,660Z" fill="#cbb9d8" opacity=".55"/>', .15);
    s += ln('M730,150 L760,96 L790,150', .2, .28, { w: 5 }) + wash('<path d="M760,96 L790,150 L730,150Z" fill="#fff3dc"/>', .26);
    // two kids playing ball at the bottom
    s += man(110, 655, .62, .3, { arms: [140, 30], smile: 1, coat: '#8fb8c9' }) + man(230, 645, .62, .36, { arms: [30, 140], smile: 1, coat: '#e9786a', flip: 1 });
    const bo = Math.abs(Math.sin(t * 2.4)) * 40; s += wash(`<circle cx="170" cy="${520 - bo}" r="14" fill="#f6d49a"/>`, .42);
    // the climber, bent forward, huge backpack
    const k = 2 * Math.sin(t * 1.6);
    s += man(520, 470, .7, .44, { arms: [10, 50], coat: '#b48be0' });
    s += wash(`<rect x="${452 + k}" y="336" width="62" height="86" rx="16" fill="#d49a5a"/>`, .6) + ln(`M${452 + k},352 q0,-16 16,-16 l30,0 q16,0 16,16 l0,70 l-62,0Z M${460 + k},380 l46,0`, .58, .7, { w: 5 });
    return s + ln('M600,220 l18,-6 M630,180 l16,-8', .72, .8, { w: 3, c: '#9a86b0' });
  },
  office(t) { // the last light on in a dark office building; one person still working, a clock past midnight
    let s = wash('<rect x="180" y="90" width="520" height="560" fill="#44266e" opacity=".55"/>', .05) + ln('M180,650 L180,90 L700,90 L700,650', 0, .18, { w: 6 });
    for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) { const x = 214 + c * 122, y = 120 + r * 128, lit = r === 2 && c === 1;
      s += lit ? wash(`<rect x="${x}" y="${y}" width="90" height="92" fill="#f6b25a" opacity="${.8 + .2 * Math.sin(t * 2)}"/>`, .22) : '';
      s += ln(`M${x},${y} l90,0 l0,92 l-90,0Z`, .12 + (r * 4 + c) * .008, .26 + (r * 4 + c) * .008, { w: 3 }); }
    // the person in the lit window, head bowed over a desk
    s += wash('<circle cx="376" cy="404" r="13" fill="#ffdcc0"/><path d="M358,448 Q358,420 376,418 Q394,420 394,448Z" fill="#b48be0"/>', .4) + ln('M342,448 L410,448', .4, .46, { w: 4 });
    // clock on the side: 12:40
    s += wash('<circle cx="790" cy="190" r="56" fill="#fff3dc"/>', .5) + ln('M734,190 a56,56 0 1 1 112,0 a56,56 0 1 1 -112,0 M790,190 L790,146 M790,190 L760,214', .5, .66, { w: 5 });
    return s + ln('M40,650 Q440,660 840,650', .02, .16) + ln('M640,40 A40,40 0 1 0 676,102 A32,32 0 1 1 640,40Z', .7, .8, { fill: '#f6d49a' });
  },
  wall(t) { // a stone wall built all the way round; outside, someone holding out flowers; on the other side, a small figure sitting alone
    let s = '';
    for (let r = 0; r < 6; r++) for (let c = 0; c < 5; c++) { const x = 300 + c * 64 + (r % 2) * 32, y = 640 - (r + 1) * 52;
      s += ln(`M${x},${y} l60,0 l0,48 l-60,0Z`, .04 + (r * 5 + c) * .01, .12 + (r * 5 + c) * .01, { w: 4 }); }
    s += wash('<rect x="300" y="328" width="352" height="312" fill="#9a86b0" opacity=".4"/>', .3);
    s += man(150, 650, 1.1, .42, { arms: [70, 40], smile: 1, coat: '#8fb8c9' });
    s += wash('<circle cx="240" cy="430" r="14" fill="#e9786a"/><circle cx="258" cy="418" r="12" fill="#f6d49a"/><circle cx="252" cy="440" r="11" fill="#ffc79a"/>', .62) + ln('M246,446 L226,486', .6, .66, { w: 4, c: '#6b8f5a' });
    // the small one, sitting alone on the other side of the wall, knees up
    const b = 3 * Math.sin(t * 1.4);
    s += wash(`<circle cx="760" cy="${582 + b}" r="18" fill="#ffdcc0"/><path d="M744,640 Q742,606 760,604 Q778,606 776,640Z" fill="#b48be0"/>`, .7) + ln(`M742,${582 + b} a18,18 0 1 1 36,0 a18,18 0 1 1 -36,0 M744,640 L790,628 L800,648`, .68, .8, { w: 4 });
    return s + ln('M40,652 Q440,662 840,652', .0, .14);
  },
  younger(t) { // the grown-up kneels and gives a kite to the small child they used to be
    let s = ln('M40,650 Q440,660 840,650', 0, .16);
    s += man(330, 650, 1.35, .1, { arms: [30, 100], smile: 1, coat: '#b48be0' });
    s += man(560, 650, .72, .26, { arms: [150, 30], smile: 1, coat: '#f6d49a', flip: 1 });
    // the kite, rising from the child's hand into the wind
    const w = 10 * Math.sin(t * 1.8);
    s += wash(`<path d="M${640 + w},150 L${700 + w},230 L${640 + w},330 L${580 + w},230Z" fill="#e9786a"/>`, .5) + ln(`M${640 + w},150 L${700 + w},230 L${640 + w},330 L${580 + w},230Z M${640 + w},150 L${640 + w},330 M${580 + w},230 L${700 + w},230`, .46, .6, { w: 4 });
    s += ln(`M${640 + w},330 Q${600 + w / 2},420 590,490`, .6, .7, { w: 3 }) + ln(`M${640 + w},330 q-20,24 0,44 q20,20 -6,44`, .64, .74, { w: 3, c: '#e9786a' });
    return s + wash('<path d="M440,180 c-6,-12 -24,-6 -14,8 l14,14 l14,-14 c10,-14 -8,-20 -14,-8Z" fill="#e9786a"/>', .82);
  },
  setdown(t) { // on the mountain top, the backpack set down; they lie in the grass under the first stars
    let s = ln('M40,620 Q300,520 440,520 Q600,520 840,620', 0, .18, { w: 6 });
    s += wash('<path d="M40,620 Q300,520 440,520 Q600,520 840,620 L840,680 L40,680Z" fill="#9fbf8e" opacity=".55"/>', .1);
    // backpack sitting on its own
    s += wash('<rect x="620" y="470" width="70" height="90" rx="16" fill="#d49a5a"/>', .3) + ln('M620,488 q0,-18 18,-18 l34,0 q18,0 18,18 l0,72 l-70,0Z M630,510 l50,0', .26, .4, { w: 5 });
    // lying down, hands behind head
    s += wash('<circle cx="250" cy="520" r="24" fill="#ffdcc0"/><path d="M276,512 L440,516 L440,540 L278,540Z" fill="#b48be0"/>', .44);
    s += ln('M226,520 a24,24 0 1 1 48,0 a24,24 0 1 1 -48,0 M276,512 L440,516 M278,540 L440,540 M440,516 L520,524 M440,540 L520,546 M236,500 Q220,476 252,470 Q280,476 270,498', .4, .6, { w: 5 });
    for (let i = 0; i < 9; i++) { const x = 90 + i * 86, y = 110 + ((i * 53) % 160), g = .5 + .5 * Math.sin(t * 2 + i);
      s += wash(`<path d="M${x},${y - 12} L${x + 4},${y - 3} L${x + 12},${y} L${x + 4},${y + 3} L${x},${y + 12} L${x - 4},${y + 3} L${x - 12},${y} L${x - 4},${y - 3}Z" fill="#f6d49a" opacity="${g}"/>`, .6 + i * .03); }
    return s + ln('M700,120 A40,40 0 1 0 736,182 A32,32 0 1 1 700,120Z', .82, .92, { fill: '#f6d49a' });
  }
};
