// Narration-format demos inspired by the user's other channel (hotline timer, "today's question" file, whispered confession).
const fs=require('fs');const F='../../../node_modules/@fontsource/';
const ff=(n,f,w=400,s='normal')=>`@font-face{font-family:'${n}';src:url('${F}${f}');font-weight:${w};font-style:${s}}`;
const FONTS=[ff('PF','playfair-display/files/playfair-display-latin-400-italic.woff2',400,'italic'),ff('PFn','playfair-display/files/playfair-display-latin-500-normal.woff2',500),
 ff('Ital','italiana/files/italiana-latin-400-normal.woff2'),ff('Jost','jost/files/jost-latin-500-normal.woff2',500),ff('Bebas','bebas-neue/files/bebas-neue-latin-400-normal.woff2'),
 ff('Syne','syne/files/syne-latin-700-normal.woff2',700)].join('');
const S=[['♈','Aries'],['♉','Taurus'],['♊','Gemini'],['♋','Cancer'],['♌','Leo'],['♍','Virgo'],['♎','Libra'],['♏','Scorpio'],['♐','Sagittarius'],['♑','Capricorn'],['♒','Aquarius'],['♓','Pisces']].map(x=>[x[0]+'\uFE0E',x[1]]);
const base=`*{margin:0;box-sizing:border-box}html,body{width:1080px;height:1920px;overflow:hidden;font-variant-emoji:text}${FONTS}
.brand{position:absolute;top:70px;width:100%;text-align:center;font:500 26px Jost;letter-spacing:.5em;color:#e7c27c}`;
const page=(css,body)=>`<!doctype html><meta charset=utf-8><style>${base}${css}</style><body>${body}</body>`;

// A — STAR LINE (neon phone call + call log)
const calls=['"we need to talk"','"you up?"','"wrong number lol"','"I made soup"','"call me back"','"…never mind"','"are we okay?"','"I know."','"guess where I am"','"tomorrow, 9am"','"random thought"','"I miss us"'];
fs.writeFileSync('hotline.html',page(`
body{background:radial-gradient(ellipse at 50% 30%,#3a1150,#14061f 65%,#08020d)}
.timer{position:absolute;top:128px;left:50%;transform:translateX(-50%);padding:14px 34px;border:2px solid rgba(255,140,220,.7);border-radius:40px;font:500 32px Jost;letter-spacing:.2em;color:#fff;white-space:nowrap;box-shadow:0 0 18px rgba(255,80,200,.6)}
.timer i{display:inline-block;width:14px;height:14px;border-radius:50%;background:#ff4f8a;margin-right:14px;box-shadow:0 0 10px #ff4f8a}
svg{position:absolute;left:0;top:220px}
.neo{fill:none;stroke:#ff8be6;stroke-width:7;stroke-linecap:round;stroke-linejoin:round;filter:drop-shadow(0 0 6px #ff4fd8) drop-shadow(0 0 22px #c21bff)}
.cap{position:absolute;top:830px;width:100%;text-align:center;font:italic 74px/1.08 PF;color:#fbeedd;text-shadow:0 0 22px rgba(255,90,210,.6)}
.cap b{font-weight:400;color:#ffd38a}
.log{position:absolute;top:1030px;left:60px;right:60px;display:grid;grid-template-columns:1fr 1fr;gap:14px 18px}
.c{border:2px solid rgba(127,243,255,.55);border-radius:22px;padding:12px 18px;box-shadow:0 0 14px rgba(45,226,255,.35),inset 0 0 14px rgba(45,226,255,.15)}
.c .a{font:700 34px Syne;color:#fff;text-shadow:0 0 10px #ff4fd8}.c .a span{color:#7ff3ff;margin-right:10px}
.c .m{font:italic 30px PF;color:#ffd9f6;white-space:nowrap}
.c.hot{border-color:#ffd38a;box-shadow:0 0 22px #ff9d2e}
.pill{position:absolute;top:1800px;left:50%;transform:translateX(-50%);padding:20px 46px;border:3px solid #7ff3ff;border-radius:60px;font:500 36px Jost;color:#fff;white-space:nowrap;box-shadow:0 0 18px #2de2ff}
`,`<div class=brand>THE SOFTLY RISING</div><div class=timer><i></i>STAR LINE 00:07</div>
<svg width=1080 height=600 viewBox="0 0 1080 600"><g class=neo>
<path d="M330 330 Q540 180 750 330 L720 380 Q690 400 660 380 L640 330 Q540 300 440 330 L420 380 Q390 400 360 380Z"/>
<path d="M400 420 L680 420 L740 560 L340 560Z"/><circle cx=540 cy=490 r=48 /><circle cx=540 cy=490 r=12 />
<path d="M760 470 q60 -10 70 40 q10 50 60 40" /></g>
<g style="filter:drop-shadow(0 0 8px #ff4fd8)"><rect x=690 y=120 width=160 height=90 rx=40 fill="none" stroke="#fff" stroke-width=5 /><circle cx=735 cy=165 r=8 fill="#fff"/><circle cx=770 cy=165 r=8 fill="#fff"/><circle cx=805 cy=165 r=8 fill="#fff"/></g></svg>
<div class=cap>12 missed calls.<br><b>Find yours.</b></div>
<div class=log>${S.map((s,i)=>`<div class="c${i==7?' hot':''}"><div class=a><span>${s[0]}</span>${s[1]}</div><div class=m>${calls[i]}</div></div>`).join('')}</div>
<div class=pill>who called you? 📞</div>`));

// B — SKY FILE: today's question, two voices answering (glass chat)
const said=[['They text first.','"Hi. Hi. Hi?"'],['They text last.','"…ok"'],['Voice note, 4 min.','"so anyway"'],['A meme. Always.','"😂"'],['Double text.','"also"'],['Proofread twice.','"Hello."']];
fs.writeFileSync('skyfile.html',page(`
body{background:#1a0a2e}
.b{position:absolute;border-radius:50%;filter:blur(80px)}
.tab{position:absolute;top:130px;left:80px;padding:10px 28px;border-radius:18px 18px 0 0;background:rgba(255,255,255,.22);backdrop-filter:blur(20px);font:500 28px Jost;letter-spacing:.3em;color:#ffe2c4}
.file{position:absolute;top:184px;left:80px;right:80px;padding:34px 40px;border-radius:0 34px 34px 34px;background:rgba(255,255,255,.14);backdrop-filter:blur(30px);border:2px solid rgba(255,255,255,.3)}
.file .k{font:500 28px Jost;letter-spacing:.34em;color:#f0a8a0}
.file .q{font:italic 70px/1.05 PF;color:#fff;margin-top:10px}.file .q b{font-weight:400;color:#ffd38a}
.row{position:absolute;left:60px;right:60px;display:flex;gap:16px;align-items:flex-end}
.row.r{flex-direction:row-reverse}
.av{width:74px;height:74px;border-radius:50%;background:rgba(255,255,255,.18);border:2px solid rgba(255,255,255,.45);display:flex;align-items:center;justify-content:center;font-size:40px;color:#fff;flex:none}
.bub{max-width:760px;padding:16px 24px;border-radius:30px;background:rgba(255,255,255,.16);backdrop-filter:blur(24px);border:2px solid rgba(255,255,255,.3);color:#fff}
.r .bub{background:rgba(255,211,138,.28)}
.bub .n{font:700 26px Syne;letter-spacing:.06em;color:#ffe2c4}.bub .t{font:500 36px Jost}.bub .t i{font:italic 34px PF;color:#ffd38a}
.emo{position:absolute;font-size:88px;font-variant-emoji:emoji;filter:drop-shadow(0 10px 20px rgba(0,0,0,.4))}
.pill{position:absolute;top:1800px;left:50%;transform:translateX(-50%);padding:20px 50px;border-radius:60px;background:rgba(255,255,255,.92);color:#3b1462;font:500 36px Jost;white-space:nowrap}
`,`<div class=b style="width:700px;height:700px;left:-220px;top:300px;background:#8c3fd8"></div><div class=b style="width:640px;height:640px;right:-240px;top:900px;background:#e9786a"></div><div class=b style="width:520px;height:520px;left:180px;top:1450px;background:#5a2a8a"></div>
<div class=brand>THE SOFTLY RISING</div><div class=tab>SKY FILE · Nº 27</div>
<div class=file><div class=k>TODAY'S QUESTION</div><div class=q>After a fight,<br><b>who texts first?</b></div></div>
${said.map((x,i)=>{const a=S[i*2],b=S[i*2+1];return `<div class="row${i%2?' r':''}" style="top:${560+i*200}px"><div class=av>${a[0]}</div><div class=bub><div class=n>${a[1].toUpperCase()} & ${b[1].toUpperCase()}</div><div class=t>${x[0]} <i>${x[1]}</i></div></div></div>`}).join('')}
<div class=emo style="left:880px;top:470px">👀</div><div class=emo style="left:60px;top:1500px;font-size:70px">🤫</div>
<div class=pill>comment your sign 💬</div>`));

// C — WHISPER: a character (seen from behind) facing a hologram sky of 12 confessions
const conf=['I wasn\'t fine.','I reread it all.','I let you win.','I kept your hoodie.','I practiced goodbye.','I noticed. Always.','I almost called.','I forgave quietly.','I ran from soft.','I miss who I was.','I cared too much.','I wrote you back.'];
fs.writeFileSync('whisper.html',page(`
body{background:radial-gradient(ellipse at 50% 20%,#4a2070,#1a0a2e 55%,#0c0416)}
.holo{background:conic-gradient(from 210deg at 30% 40%,#ffd6f5,#c9b6ff,#a8f0ff,#d6ffe9,#fff1b8,#ffc7d9,#ffd6f5)}
.k{position:absolute;top:130px;width:100%;text-align:center;font:500 28px Jost;letter-spacing:.34em;color:#d7c8ff}
.h{position:absolute;top:180px;left:80px;right:80px;text-align:center;font:italic 70px/1.05 PF;color:#fff}
.h b{font-weight:400;background:linear-gradient(100deg,#ffd6f5,#a8f0ff,#fff1b8);-webkit-background-clip:text;color:transparent}
.grid{position:absolute;top:400px;left:70px;right:70px;display:grid;grid-template-columns:1fr 1fr 1fr;gap:16px}
.c{height:182px;border-radius:24px;padding:14px 16px;background:rgba(255,255,255,.07);box-shadow:inset 0 0 0 2px rgba(214,200,255,.35)}
.c .g{font:700 26px Syne;color:#e9dcff}.c .t{font:italic 34px/1.12 PF;color:#fff;margin-top:8px}
.c.one.holo{background:conic-gradient(from 210deg at 30% 40%,#ffd6f5,#c9b6ff,#a8f0ff,#d6ffe9,#fff1b8,#ffc7d9,#ffd6f5);box-shadow:0 0 30px rgba(255,214,245,.7)}.c.one .g,.c.one .t{color:#2d1150}
svg{position:absolute;left:0;top:1180px}
.bub{position:absolute;top:1300px;left:600px;padding:16px 26px;border-radius:30px 30px 30px 6px;font:italic 36px PF;color:#2d1150;white-space:nowrap}
.pill{position:absolute;top:1800px;left:50%;transform:translateX(-50%);padding:20px 50px;border-radius:60px;font:500 36px Jost;color:#2d1150;white-space:nowrap}
`,`<div class=brand>THE SOFTLY RISING</div><div class=k>I'LL SAY WHAT THEY NEVER SAY</div>
<div class=h>What each sign <b>never told you</b></div>
<div class=grid>${S.map((s,i)=>`<div class="c${i==3?' one holo':''}"><div class=g>${s[0]} ${s[1]}</div><div class=t>${conf[i]}</div></div>`).join('')}</div>
<svg width=1080 height=740 viewBox="0 0 1080 740"><defs><linearGradient id=rim x1=0 x2=1><stop offset=0 stop-color="#a8f0ff"/><stop offset=.5 stop-color="#ffd6f5"/><stop offset=1 stop-color="#fff1b8"/></linearGradient></defs>
<path d="M180 740 C200 610 290 560 380 545 C350 500 330 450 340 390 C330 320 360 250 420 215 C480 180 580 180 640 220 C700 260 720 330 710 400 C720 460 700 510 670 545 C770 565 860 620 890 740Z" fill="#0c0416" stroke="url(#rim)" stroke-width="5" style="filter:drop-shadow(0 0 14px rgba(200,180,255,.8))"/>
<path d="M420 230 C380 300 370 380 390 470 C395 500 380 530 360 550 M640 230 C690 300 700 380 680 460 C672 500 690 530 700 550 M520 200 C470 280 460 380 470 470 M560 200 C600 280 610 380 600 470" fill="none" stroke="url(#rim)" stroke-width="3" opacity=".6"/>
<path d="M455 470 C470 520 470 545 455 560 M585 470 C570 520 570 545 585 560" fill="none" stroke="url(#rim)" stroke-width="2" opacity=".4"/></svg>
<div class="bub holo">psst… find yours.</div>
<div class="pill holo">which one hurt? ✦</div>`));
