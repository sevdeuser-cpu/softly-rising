// ink sketches for "Letters You Never Got · Aries" (880 x 700 area). ln(path, from, to) draws a line; wash() adds soft colour.
window.SK = {
  door(t) { // first through the door: one figure holds a heavy door open in a storm, the others walk in behind
    let s = ln('M40,640 L840,640', 0, .1, { w: 6 });
    s += wash('<rect x="430" y="200" width="200" height="440" fill="#ffc79a" opacity=".75"/>', .1) + ln('M430,640 L430,200 L630,200 L630,640', .06, .2, { w: 6 });
    s += wash('<path d="M430,200 L330,240 L330,660 L430,640Z" fill="#b48be0" opacity=".6"/>', .18) + ln('M430,200 L330,240 L330,660 L430,640', .16, .28, { w: 5 });
    s += man(320, 650, .72, .26, { arms: [150, 20], coat: '#e9786a' });
    s += man(530, 640, .58, .36, { arms: [20, 20], coat: '#8fb8c9' }) + man(600, 640, .5, .42, { arms: [20, 20], coat: '#b48be0', smile: 1 });
    for (let k = 0; k < 9; k++) { const p = (t * .9 + k / 9) % 1; s += wash(`<line x1="${60 + k * 30 - p * 60}" y1="${80 + p * 480}" x2="${48 + k * 30 - p * 60}" y2="${110 + p * 480}" stroke="#9a86b0" stroke-width="3" opacity="${1 - p}"/>`, .5); }
    return s + ln('M250,300 l-40,-20 M240,360 l-50,-6', .6, .7, { w: 4, c: '#9a86b0' });
  },
  fire(t) { // a small campfire, sparks rising; the figure sits close, hands out, as if guarding it
    let s = ln('M60,640 L820,640', 0, .1, { w: 6 });
    const f = 1 + .08 * Math.sin(t * 9) + .05 * Math.sin(t * 5.3);
    s += wash(`<circle cx="440" cy="580" r="${150 * f}" fill="#ffc79a" opacity=".35"/>`, .1);
    s += ln('M380,640 L500,600 M380,600 L500,640', .1, .2, { w: 8, c: '#8c5a34' });
    s += wash(`<path d="M400,610 Q${410 + 6 * Math.sin(t * 7)},${520 / f} 440,${470 - 20 * (f - 1)} Q${470 + 6 * Math.sin(t * 6)},530 480,610Z" fill="#e9786a"/><path d="M420,610 Q430,560 440,${530 - 30 * (f - 1)} Q452,560 462,610Z" fill="#f6d49a"/>`, .2);
    for (let k = 0; k < 10; k++) { const p = (t * .7 + k / 10) % 1; s += wash(`<circle cx="${440 + 40 * Math.sin(k * 2 + p * 6)}" cy="${460 - p * 380}" r="${4 * (1 - p) + 1}" fill="#f6d49a" opacity="${1 - p}"/>`, .3); }
    s += man(640, 640, .7, .34, { arms: [-60, -40], coat: '#e9786a', flip: 1 });
    return s + ln('M140,640 Q180,560 160,500 M180,640 Q200,580 220,560', .6, .7, { w: 4, c: '#9a86b0' });
  },
  alone(t) { // after the fight: footprints leading away in every direction, one figure left in the rain
    let s = ln('M40,620 L840,620', 0, .1, { w: 5, c: '#9a86b0' });
    [[460, 610, 120, 560], [470, 612, 780, 590], [450, 614, 150, 600], [455, 612, 640, 680]].forEach(([a, b, c, d], i) => {
      for (let k = 1; k < 7; k++) { const x = a + (c - a) * k / 7, y = b + (d - b) * k / 7; s += wash(`<ellipse cx="${x}" cy="${y}" rx="9" ry="5" fill="#9a86b0" opacity=".7"/>`, .12 + i * .04 + k * .01); }
    });
    s += man(450, 612, .74, .3, { arms: [6, 6], coat: '#e9786a', sad: 1 });
    for (let k = 0; k < 26; k++) { const p = (t * 1.2 + k / 26) % 1, x = 60 + (k * 37) % 780; s += wash(`<line x1="${x}" y1="${40 + p * 560}" x2="${x - 6}" y2="${64 + p * 560}" stroke="#8fb8c9" stroke-width="3" opacity="${.8 * (1 - p)}"/>`, .45); }
    return s + wash('<path d="M200,120 Q260,70 330,110 Q400,70 460,120 Q520,110 520,160 L180,160 Q160,130 200,120Z" fill="#cbb9d8"/>', .55) + ln('M200,120 Q260,70 330,110 Q400,70 460,120 Q520,110 520,160 L180,160 Q160,130 200,120Z', .5, .62, { w: 4, c: '#9a86b0' });
  },
  summit(t) { // twist: on a summit the flag lies on the ground; they sit and watch the sky, someone sits beside them
    let s = wash('<path d="M40,660 L330,330 Q440,250 550,330 L840,660Z" fill="#cbb9d8" opacity=".6"/>', .05) + ln('M40,660 L330,330 Q440,250 550,330 L840,660', 0, .16, { w: 6 });
    s += ln('M360,300 L470,330', .2, .28, { w: 5, c: '#8c5a34' }) + wash('<path d="M470,330 L520,300 L530,346Z" fill="#e9786a"/>', .27);
    s += man(400, 300, .56, .34, { arms: [30, 60], coat: '#e9786a', smile: 1 }) + man(470, 300, .52, .44, { arms: [-40, 20], coat: '#8fb8c9', smile: 1 });
    for (let k = 0; k < 8; k++) s += wash(`<circle cx="${100 + k * 95}" cy="${80 + (k % 3) * 40}" r="${4 + 2 * Math.abs(Math.sin(t * 1.5 + k))}" fill="#f6d49a"/>`, .55 + k * .02);
    return s;
  },
  rest(t) { // the sword leaning on a tree; they sleep in the grass while someone else keeps the lantern
    let s = ln('M40,640 L840,640', 0, .1, { w: 6 });
    s += ln('M660,640 L660,280 M660,380 Q720,330 780,350 M660,320 Q600,270 560,290', .08, .22, { w: 7, c: '#8c5a34' }) + wash('<circle cx="660" cy="240" r="120" fill="#9a86b0" opacity=".45"/><circle cx="740" cy="300" r="80" fill="#9a86b0" opacity=".4"/>', .2);
    s += ln('M600,640 L640,440 M622,520 l36,8', .26, .36, { w: 5, c: '#9a86b0' });
    // sleeping figure lying in the grass
    s += wash('<ellipse cx="300" cy="618" rx="130" ry="20" fill="#e9786a" opacity=".55"/><circle cx="160" cy="606" r="22" fill="#ffdcc0"/>', .34) + ln('M182,612 Q300,590 430,620 M160,584 q-24,6 -20,24', .32, .44, { w: 5 });
    s += ln('M150,580 l-6,-14 M164,578 l0,-16', .44, .5, { w: 3, c: '#9a86b0' });
    // the friend with the lantern
    s += man(470, 640, .7, .46, { arms: [10, 40], coat: '#8fb8c9', smile: 1 });
    const g = 1 + .1 * Math.sin(t * 3);
    return s + wash(`<circle cx="520" cy="560" r="${44 * g}" fill="#ffc79a" opacity=".5"/><rect x="508" y="544" width="24" height="32" rx="4" fill="#f6d49a"/>`, .6);
  }
};
