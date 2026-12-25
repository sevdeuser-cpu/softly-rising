// Style demos (27 Dec): same ranking in 4 looks. node build.js → *.html, then shot.js
const fs=require('fs');
const F='../../../node_modules/@fontsource/';
const ff=(n,f,w=400,s='normal')=>`@font-face{font-family:'${n}';src:url('${F}${f}');font-weight:${w};font-style:${s}}`;
const FONTS=[ff('Cinzel','cinzel/files/cinzel-latin-600-normal.woff2',600),ff('Corm','cormorant-garamond/files/cormorant-garamond-latin-500-italic.woff2',500,'italic'),
 ff('Bebas','bebas-neue/files/bebas-neue-latin-400-normal.woff2'),ff('Monoton','monoton/files/monoton-latin-400-normal.woff2'),
 ff('Syne','syne/files/syne-latin-700-normal.woff2',700),ff('Syne5','syne/files/syne-latin-500-normal.woff2',500),
 ff('Caveat','caveat/files/caveat-latin-600-normal.woff2',600),ff('Shrik','shrikhand/files/shrikhand-latin-400-normal.woff2')].join('');
const ROWS=[[12,'♒','Aquarius','still choosing freedom'],[11,'♊','Gemini','almost… then distracted'],[10,'♈','Aries','rushes the best part'],
[9,'♐','Sagittarius','finds it far away'],[8,'♍','Virgo','finally lets it in'],[7,'♑','Capricorn','love that stays'],[6,'♌','Leo','seen. truly seen.'],
[5,'♓','Pisces','the dream answers back'],[4,'♏','Scorpio','trust, at last'],[3,'♋','Cancer','a home in someone'],[2,'♎','Libra','so close to #1'],[1,'♉','Taurus','the slow, real one']];
const base=`*{margin:0;box-sizing:border-box}html,body{font-variant-emoji:text;width:1080px;height:1920px;overflow:hidden}${FONTS}`;
const page=(css,body)=>`<!doctype html><meta charset=utf-8><style>${base}${css}</style><body>${body}</body>`;
ROWS.forEach(r=>r[1]+='\uFE0E');
const rows=(fn)=>ROWS.map(fn).join('');

// 1 NEON SIGN
fs.writeFileSync('neon.html',page(`
body{background:#0d0614;font-family:Syne}
.wall{position:absolute;inset:0;background:
 repeating-linear-gradient(0deg,transparent 0 58px,rgba(0,0,0,.55) 58px 62px),
 repeating-linear-gradient(90deg,transparent 0 126px,rgba(0,0,0,.5) 126px 130px),
 radial-gradient(ellipse at 50% 35%,#3a1646 0%,#1c0b26 55%,#0a0410 100%)}
.wall:after{content:'';position:absolute;inset:0;background:radial-gradient(ellipse at 50% 40%,rgba(255,60,200,.18),transparent 60%)}
.t{position:absolute;top:110px;left:0;right:0;text-align:center}
.k{font-family:Monoton;font-size:86px;color:#ffd9f6;letter-spacing:6px;text-shadow:0 0 6px #fff,0 0 18px #ff4fd8,0 0 42px #ff4fd8,0 0 90px #c21bff}
.h{margin-top:22px;font-family:Syne;font-size:60px;color:#fff;line-height:1.05;text-shadow:0 0 8px #b388ff,0 0 26px #7c3cff,0 0 60px #7c3cff}
.h b{color:#ffe7a3;text-shadow:0 0 8px #ffcf5a,0 0 30px #ff9d2e}
.frame{position:absolute;left:70px;right:70px;top:430px;height:1290px;border:5px solid #ff7be8;border-radius:40px;box-shadow:0 0 10px #ff7be8,0 0 40px #ff2fd0,inset 0 0 30px rgba(255,47,208,.5)}
.r{position:absolute;left:110px;right:110px;height:100px;display:flex;align-items:center;gap:22px}
.n{width:84px;font-family:Bebas;font-size:78px;color:transparent;-webkit-text-stroke:2.5px #7ff3ff;text-shadow:0 0 14px #2de2ff,0 0 34px #2de2ff}
.g{font-size:52px;color:#ffe7a3;text-shadow:0 0 10px #ffb84d,0 0 28px #ff8a00;width:56px;text-align:center}
.s{font-size:42px;color:#fff;text-shadow:0 0 6px #ff9cf0,0 0 22px #ff3fd5;width:290px}
.l{font-family:Syne5;font-size:32px;color:#e8d6ff;white-space:nowrap;text-shadow:0 0 12px #9d5cff}
.one .s,.one .n{color:#fff;-webkit-text-stroke:0;text-shadow:0 0 8px #fff,0 0 24px #ffcf5a,0 0 60px #ff9d2e}

.pill{white-space:nowrap;position:absolute;top:1770px;left:50%;transform:translateX(-50%);padding:22px 48px;border:4px solid #7ff3ff;border-radius:60px;font-size:40px;color:#fff;text-shadow:0 0 10px #2de2ff;box-shadow:0 0 18px #2de2ff,inset 0 0 18px rgba(45,226,255,.4)}
`,`<div class=wall></div><div class=t><div class=k>RANKED</div><div class=h>Luckiest in Love in 2027<br><b>(#1 Isn't Libra)</b></div></div><div class=frame></div>
${rows((r,i)=>`<div class="r${r[0]==1?' one':''}" style="top:${470+i*104}px"><div class=n>${r[0]}</div><div class=g>${r[1]}</div><div class=s>${r[2]}</div><div class=l>${r[3]}</div></div>`)}
<div class=pill>where's your sign? ✦</div>`));

// 2 FROSTED GLASS
fs.writeFileSync('glass.html',page(`
body{background:#1a0a2e;font-family:Syne}
.b{position:absolute;border-radius:50%;filter:blur(70px)}
.t{position:absolute;top:110px;left:80px;right:80px;padding:40px 44px;border-radius:44px;background:rgba(255,255,255,.14);backdrop-filter:blur(30px);border:2px solid rgba(255,255,255,.35);box-shadow:0 30px 60px rgba(20,0,40,.35)}
.k{font-family:Syne5;font-size:30px;letter-spacing:10px;color:#ffe2c4}
.h{margin-top:12px;font-size:64px;line-height:1.02;color:#fff}
.h i{font-family:Corm;font-weight:500;color:#ffd38a;font-size:66px}
.grid{position:absolute;top:470px;left:70px;right:70px;display:grid;grid-template-columns:1fr 1fr;gap:22px}
.c{height:190px;border-radius:34px;background:rgba(255,255,255,.12);backdrop-filter:blur(26px);border:2px solid rgba(255,255,255,.28);padding:22px 26px;position:relative;box-shadow:0 18px 40px rgba(20,0,40,.25);color:#fff}
.c .n{position:absolute;right:24px;top:14px;font-family:Bebas;font-size:64px;color:rgba(255,255,255,.55)}
.c .g{font-size:46px}
.c .s{font-size:38px;margin-top:4px}
.c .l{font-family:Syne5;font-size:28px;color:#f3e6ff;margin-top:4px}
.c.one{background:linear-gradient(135deg,rgba(255,211,138,.55),rgba(233,120,106,.35));border-color:rgba(255,236,190,.8)}

.pill{white-space:nowrap;position:absolute;top:1790px;left:50%;transform:translateX(-50%);padding:22px 50px;border-radius:60px;background:rgba(255,255,255,.9);color:#3b1462;font-size:38px}
`,`<div class=b style="width:700px;height:700px;left:-200px;top:200px;background:#8c3fd8"></div><div class=b style="width:650px;height:650px;right:-220px;top:700px;background:#e9786a"></div>
<div class=b style="width:600px;height:600px;left:120px;top:1300px;background:#5a2a8a"></div><div class=b style="width:420px;height:420px;right:60px;top:60px;background:#ffc79a;opacity:.7"></div>
<div class=t><div class=k>ZODIAC SIGNS RANKED</div><div class=h>Luckiest in Love in 2027 <i>(#1 isn't Libra)</i></div></div>
<div class=grid>${rows(r=>`<div class="c${r[0]==1?' one':''}"><div class=n>${r[0]}</div><div class=g>${r[1]}</div><div class=s>${r[2]}</div><div class=l>${r[3]}</div></div>`)}</div>
<div class=pill>find yours · was I right?</div>`));

// 3 PAPER DIORAMA
const hill=(y,amp,col,seed)=>{let d=`M0 1920 L0 ${y}`;for(let x=0;x<=1080;x+=60){d+=` L${x} ${y+Math.sin(x/140+seed)*amp+Math.sin(x/37+seed*3)*amp*.25}`}return `<path d="${d} L1080 1920Z" fill="${col}" filter="url(#sh)"/>`};
fs.writeFileSync('paper.html',page(`
body{background:#2d1150;font-family:Cinzel}
svg{position:absolute;inset:0}
.tag{position:absolute;background:#f6ead4;color:#3b1462;box-shadow:0 8px 0 rgba(0,0,0,.18),0 14px 26px rgba(20,0,40,.45);
 background-image:repeating-linear-gradient(0deg,rgba(120,80,40,.05) 0 2px,transparent 2px 5px)}
.t{top:120px;left:90px;right:90px;padding:34px 40px 38px;text-align:center;transform:rotate(-1.2deg);clip-path:polygon(0 4%,3% 0,30% 3%,60% 0,97% 2%,100% 6%,99% 40%,100% 96%,96% 100%,50% 97%,4% 100%,0 95%,1% 50%)}
.t .k{font-family:Caveat;font-size:46px;color:#a2394f}
.t .h{font-size:56px;line-height:1.1;font-weight:600}
.r{height:92px;left:120px;right:120px;display:flex;align-items:center;gap:18px;padding:0 26px;font-size:36px}
.r .n{font-family:Bebas;font-size:58px;color:#e9786a;width:60px}
.r .g{font-size:40px;width:44px}
.r .s{width:290px}
.r .l{font-family:Caveat;font-size:40px;color:#5a2a8a;white-space:nowrap}
.r.one{background:#ffd38a}

.pill{white-space:nowrap;top:1795px;left:50%;padding:18px 44px;font-family:Caveat;font-size:50px;border-radius:12px}
`,`<svg viewBox="0 0 1080 1920"><defs><filter id=sh x="-10%" y="-10%" width="120%" height="130%"><feDropShadow dx="0" dy="-10" stdDeviation="10" flood-color="#0a0214" flood-opacity=".55"/></filter>
<radialGradient id=sky cx=".5" cy=".25"><stop offset="0" stop-color="#5a2a8a"/><stop offset="1" stop-color="#1a0a2e"/></radialGradient></defs>
<rect width="1080" height="1920" fill="url(#sky)"/><circle cx="830" cy="470" r="120" fill="#ffe7b8" filter="url(#sh)"/><circle cx="790" cy="440" r="120" fill="#4a2070"/>
${[...Array(40)].map((_,i)=>`<path d="M0-9L2.5-2.5 9 0 2.5 2.5 0 9-2.5 2.5-9 0-2.5-2.5Z" fill="#f6d49a" transform="translate(${(i*277)%1080} ${(i*193)%900+60}) scale(${.6+(i%3)*.3})"/>`).join('')}
${hill(1180,40,'#5e3a8e',1)}${hill(1360,50,'#44266e',2.3)}${hill(1540,46,'#321a55',4)}${hill(1700,38,'#e9786a',5.2)}${hill(1790,30,'#1a0a2e',6)}</svg>
<div class="tag t"><div class=k>zodiac signs ranked</div><div class=h>Luckiest in Love in 2027<br>(#1 Isn't Libra)</div></div>
${rows((r,i)=>`<div class="tag r${r[0]==1?' one':''}" style="top:${440+i*106}px;transform:rotate(${((i*37)%5-2)*.6}deg)"><div class=n>${r[0]}</div><div class=g>${r[1]}</div><div class=s>${r[2]}</div><div class=l>${r[3]}</div></div>`)}
<div class="tag pill" style="transform:translateX(-50%) rotate(1deg)">where's your sign? ✂</div>`));

// 4 HOLOGRAM / PEARL
fs.writeFileSync('holo.html',page(`
body{background:radial-gradient(ellipse at 50% 30%,#3b1462,#12061f 70%);font-family:Syne}
.holo{background:conic-gradient(from 210deg at 30% 40%,#ffd6f5,#c9b6ff,#a8f0ff,#d6ffe9,#fff1b8,#ffc7d9,#ffd6f5)}
.sp{position:absolute;color:#fff;text-shadow:0 0 10px #fff}
.t{position:absolute;top:120px;left:80px;right:80px;padding:38px 40px;border-radius:30px;text-align:center;box-shadow:0 0 0 3px rgba(255,255,255,.6),0 20px 60px rgba(160,120,255,.45)}
.t .k{font-size:30px;letter-spacing:10px;color:#4a2070}
.t .h{font-family:Shrik;font-size:62px;line-height:1.08;color:#2d1150}
.r{position:absolute;left:80px;right:80px;height:96px;border-radius:24px;display:flex;align-items:center;gap:20px;padding:0 28px;background:rgba(255,255,255,.06);border:2px solid transparent;
 background-clip:padding-box;box-shadow:inset 0 0 0 2px rgba(214,200,255,.35)}
.r .n{font-family:Bebas;font-size:62px;width:70px;background:linear-gradient(120deg,#ffd6f5,#a8f0ff,#fff1b8);-webkit-background-clip:text;color:transparent}
.r .g{font-size:44px;color:#e9dcff;width:50px}
.r .s{font-size:40px;color:#fff;width:300px}
.r .l{font-family:Syne5;font-size:32px;color:#d7c8ff}
.r.one.holo{background:conic-gradient(from 210deg at 30% 40%,#ffd6f5,#c9b6ff,#a8f0ff,#d6ffe9,#fff1b8,#ffc7d9,#ffd6f5);box-shadow:0 0 30px rgba(255,214,245,.7)}.r.one .n{color:#2d1150;background:none}
.r.one .s,.r.one .l,.r.one .g{color:#2d1150}

.pill{white-space:nowrap;position:absolute;top:1790px;left:50%;transform:translateX(-50%);padding:22px 50px;border-radius:60px;font-size:38px;color:#2d1150;box-shadow:0 0 30px rgba(200,180,255,.6)}
`,`${[...Array(30)].map((_,i)=>`<div class=sp style="left:${(i*311)%1040}px;top:${(i*173)%1900}px;font-size:${14+(i%4)*10}px;opacity:${.3+(i%3)*.25}">✦</div>`).join('')}
<div class="t holo"><div class=k>ZODIAC SIGNS RANKED</div><div class=h>Luckiest in Love in 2027 (#1 Isn't Libra)</div></div>
${rows((r,i)=>`<div class="r${r[0]==1?' one holo':''}" style="top:${470+i*106}px"><div class=n>${r[0]}</div><div class=g>${r[1]}</div><div class=s>${r[2]}</div><div class=l>${r[3]}</div></div>`)}
<div class="pill holo">where's your sign? ✦</div>`));
