// ink sketches for "Letters You Never Got · Cancer" (880 x 700 area). ln(path, from, to) draws a line; wash() adds soft colour.
window.SK = {
  house(t) { // a small house with lit windows on a hill; tiny people walking toward it from every side
    let s = ln('M40,640 Q440,560 840,640', 0, .2);
    s += wash('<path d="M340,470 L540,470 L540,600 L340,600Z" fill="#fff3dc"/><path d="M320,476 L440,380 L560,476Z" fill="#e9786a" opacity=".85"/>', .2);
    s += ln('M340,600 L340,470 L540,470 L540,600 M320,476 L440,380 L560,476 M500,420 L500,380 L520,380 L520,436', .1, .32, { w: 6 });
    const g = .7 + .3 * Math.sin(t * 3);
    s += wash(`<rect x="364" y="500" width="50" height="44" fill="#f6b25a" opacity="${g}"/><rect x="466" y="500" width="50" height="44" fill="#f6b25a" opacity="${g}"/><circle cx="440" cy="530" r="160" fill="#ffc79a" opacity=".25"/>`, .3);
    s += ln('M424,600 L424,550 L456,550 L456,600', .3, .38, { w: 5 });
    s += man(120, 650, .9, .4, { arms: [20, 40], coat: '#8fb8c9' }) + man(220, 626, .8, .46, { arms: [30, 30], coat: '#b48be0' });
    s += man(680, 628, .8, .52, { arms: [30, 20], coat: '#e9786a', flip: 1 }) + man(770, 650, .9, .58, { arms: [40, 20], long: 1, coat: '#f6d49a', flip: 1 });
    return s + ln('M690,150 A60,60 0 1 0 744,236 A48,48 0 1 1 690,150Z', .66, .82, { fill: '#f6d49a' });
  },
  bowls(t) { // serving soup to three people; their own bowl stays empty at the end of the table
    let s = '';
    s += man(200, 640, 1, 0, { arms: [30, 60], smile: 1, coat: '#8fb8c9' }) + man(330, 640, 1, .06, { arms: [60, 30], smile: 1, coat: '#e9786a' }) + man(460, 640, 1, .12, { arms: [30, 60], smile: 1, coat: '#b48be0' });
    s += wash('<rect x="90" y="470" width="700" height="22" fill="#d49a5a"/><rect x="90" y="492" width="700" height="148" fill="#fff3dc"/>', .2) + ln('M90,470 L790,470 L790,492 L90,492Z M120,492 L120,640 M760,492 L760,640', .16, .34, { w: 6 });
    [200, 330, 460].forEach((x, i) => { s += wash(`<path d="M${x - 34},456 Q${x},500 ${x + 34},456Z" fill="#fff3dc"/>`, .4 + i * .04) + ln(`M${x - 34},456 Q${x},500 ${x + 34},456Z`, .36 + i * .04, .44 + i * .04, { w: 4 });
      const p = (t * .5 + i / 3) % 1; s += wash(`<path d="M${x - 8},${440 - p * 60} q10,-14 0,-28" stroke="#9a86b0" stroke-width="4" fill="none" opacity="${1 - p}"/>`, .5); });
    s += man(660, 640, 1.35, .44, { arms: [100, 30], long: 1, coat: '#f6d49a' });
    s += wash('<path d="M680,456 Q720,500 760,456Z" fill="#cbb9d8"/>', .7) + ln('M680,456 Q720,500 760,456Z', .66, .74, { w: 4 });
    return s + ln('M40,650 Q440,660 840,650', .05, .2);
  },
  shell(t) { // a big spiral shell; a small figure sitting inside it, knees up
    const b = 4 * Math.sin(t * 1.5);
    let s = wash('<path d="M160,620 Q120,380 340,280 Q600,190 720,380 Q790,520 700,620Z" fill="#f3dfbd"/>', .2);
    s += ln('M160,620 Q120,380 340,280 Q600,190 720,380 Q790,520 700,620', 0, .3, { w: 7 });
    s += ln('M700,620 Q740,470 640,400 Q560,350 500,420 Q460,480 520,520 Q570,540 580,490', .22, .45, { w: 5, c: '#d49a5a' });
    s += wash('<path d="M220,620 Q260,420 420,400 Q480,420 470,620Z" fill="#44266e" opacity=".75"/>', .4);
    // her, sitting, arms round her knees
    s += wash(`<circle cx="340" cy="${508 + b}" r="26" fill="#ffdcc0"/><path d="M316,610 Q300,540 340,530 Q380,540 372,610Z" fill="#b48be0"/>`, .55);
    s += ln(`M314,${506 + b} a26,26 0 1 1 52,0 a26,26 0 1 1 -52,0`, .52, .62, { w: 4 }) + ln(`M318,${500 + b} Q326,${470 + b} 356,${478 + b} Q380,${488 + b} 376,${520 + b}`, .58, .66, { w: 7, c: '#d49a5a' });
    s += ln('M316,610 Q300,540 340,530 Q380,540 372,610 M330,560 L382,580 L394,610', .6, .74, { w: 4 });
    return s + ln('M60,630 Q440,640 820,630', .1, .25) + ln('M354,520 q4,4 8,0', .74, .78, { w: 3 });
  },
  hand(t) { // one hand reaching out to another, a lantern glowing between them
    let s = ln('M60,650 Q440,660 820,650', 0, .2);
    s += man(220, 650, 1.4, .12, { arms: [20, 80], long: 1, sad: 1, coat: '#b48be0' }) + man(660, 650, 1.4, .24, { arms: [80, 20], smile: 1, coat: '#8fb8c9', flip: 1 });
    const g = .7 + .3 * Math.sin(t * 3);
    s += wash(`<circle cx="440" cy="560" r="${90 * g}" fill="#ffc79a" opacity=".55"/><rect x="420" y="530" width="40" height="56" rx="8" fill="#f6b25a"/>`, .5) + ln('M420,530 l40,0 l0,56 l-40,0Z M428,530 q12,-28 24,0', .44, .56, { w: 5 });
    s += ln('M330,430 q50,-24 90,0', .62, .74, { w: 4, c: '#e9786a' }) + ln('M548,430 q-46,-24 -88,0', .66, .78, { w: 4, c: '#e9786a' });
    return s + wash('<path d="M440,380 c-6,-12 -24,-6 -14,8 l14,14 l14,-14 c10,-14 -8,-20 -14,-8Z" fill="#e9786a"/>', .82);
  },
  blanket(t) { // wrapped in a blanket on the sofa; someone else brings the cup this time; the moon in the window
    let s = wash('<rect x="560" y="80" width="230" height="230" rx="10" fill="#5e3a8e" opacity=".55"/>', .05) + ln('M560,80 L790,80 L790,310 L560,310Z M675,80 L675,310 M560,195 L790,195', 0, .18, { w: 5 });
    s += ln('M720,130 A34,34 0 1 0 748,176 A27,27 0 1 1 720,130Z', .14, .26, { fill: '#f6d49a' });
    s += wash('<path d="M110,620 L110,480 Q110,440 150,440 L520,440 Q560,440 560,480 L560,620Z" fill="#e9786a" opacity=".7"/>', .2) + ln('M110,620 L110,480 Q110,440 150,440 L520,440 Q560,440 560,480 L560,620 M90,520 L580,520 M130,620 l0,30 M540,620 l0,30', .14, .36, { w: 6 });
    s += wash('<path d="M240,520 Q230,400 300,380 Q370,380 380,440 L400,520Z" fill="#f6d49a"/><circle cx="302" cy="360" r="30" fill="#ffdcc0"/>', .4);
    s += ln('M240,520 Q230,400 300,380 Q370,380 380,440 L400,520 M272,360 a30,30 0 1 1 60,0 a30,30 0 1 1 -60,0 M274,352 Q290,320 320,330', .36, .56, { w: 5 }) + ln('M292,366 q8,6 16,0', .56, .6, { w: 3 });
    s += man(700, 650, 1.35, .5, { arms: [80, 20], smile: 1, coat: '#8fb8c9', flip: 1 });
    s += wash('<path d="M570,450 L610,450 L606,490 L574,490Z" fill="#fff3dc"/>', .74) + ln('M570,450 L610,450 L606,490 L574,490Z', .7, .78, { w: 4 });
    for (let k = 0; k < 2; k++) { const p = (t * .5 + k / 2) % 1; s += wash(`<path d="M${582 + k * 12},${440 - p * 50} q8,-12 0,-24" stroke="#9a86b0" stroke-width="3" fill="none" opacity="${1 - p}"/>`, .8); }
    return s + ln('M40,660 Q440,670 840,660', .05, .2);
  }
};
