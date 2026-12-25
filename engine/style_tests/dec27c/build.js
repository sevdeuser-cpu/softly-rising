// Neon line-art "transforming symbol" demos (night → dawn), after the user's Manifestra videos. node build.js → a_0.html a_1.html ...
const fs=require('fs');const F='../../../node_modules/@fontsource/';
const ff=(n,f,w=400,s='normal')=>`@font-face{font-family:'${n}';src:url('${F}${f}');font-weight:${w};font-style:${s}}`;
const FONTS=[ff('Cin','cinzel/files/cinzel-latin-600-normal.woff2',600),ff('Jost','jost/files/jost-latin-500-normal.woff2',500),ff('Syne','syne/files/syne-latin-700-normal.woff2',700),ff('PF','playfair-display/files/playfair-display-latin-400-italic.woff2',400,'italic')].join('');
const G=['♈','♉','♊','♋','♌','♍','♎','♏','♐','♑','♒','♓'].map(x=>x+'\uFE0E');
const N=['Aries','Taurus','Gemini','Cancer','Leo','Virgo','Libra','Scorpio','Sagittarius','Capricorn','Aquarius','Pisces'];
const glow=`<defs><filter id=gl x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<filter id=gs x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>`;
const sky=(d)=>d?'linear-gradient(#2a3a6a 0%,#7a5a9a 30%,#ffb38a 58%,#ffd9a0 66%,#2a1633 67%,#1a0a2e 100%)':'linear-gradient(#0a0418 0%,#1c0b33 45%,#2d1150 64%,#120620 66%,#0b0414 100%)';
const page=(d,css,svg,html)=>`<!doctype html><meta charset=utf-8><style>*{margin:0;box-sizing:border-box}html,body{width:1080px;height:1920px;overflow:hidden;font-variant-emoji:text}${FONTS}
body{background:${sky(d)}}svg{position:absolute;inset:0}
.hd{position:absolute;top:120px;left:60px;right:60px;text-align:center}.hd .k{font:500 28px Jost;letter-spacing:.4em;color:#ffd9f6}
.hd .t{font:600 64px/1.08 Cin;color:#fff;text-shadow:0 0 18px #ff6ad5,0 0 40px #b33cff}.hd .t b{color:#ffe7a3;text-shadow:0 0 18px #ffb347}
.sub{position:absolute;top:1640px;width:100%;text-align:center;font:700 50px/1.15 Syne;color:#fff;text-shadow:0 2px 10px #000}.sub b{color:#ffd166}
.aff{position:absolute;top:1620px;width:100%;text-align:center;font:700 62px/1.12 Syne;color:#ffd166;text-shadow:0 0 20px rgba(255,180,60,.7),0 2px 8px #000}
.pill{position:absolute;top:1800px;left:50%;transform:translateX(-50%);padding:18px 44px;border-radius:60px;border:3px solid #ffd9f6;font:500 36px Jost;color:#fff;white-space:nowrap;box-shadow:0 0 18px #ff6ad5;background:rgba(20,6,30,.5)}
${css}</style><body><svg viewBox="0 0 1080 1920">${(glow+svg).replace(/([^ ])\/>/g,"$1 />")}</svg>${html}</body>`;
const stars=(n,d)=>[...Array(n)].map((_,i)=>`<circle cx=${(i*397)%1080} cy=${(i*211)%1100+20} r=${1+i%3} fill="#fff" opacity=${d?.25:.7}/>`).join('');
const grid=(y0,col)=>{let s='';for(let i=-10;i<=10;i++)s+=`<line x1=${540+i*40} y1=${y0} x2=${540+i*260} y2=1920 stroke="${col}" stroke-width=2 opacity=.35/>`;for(let k=0;k<9;k++){const y=y0+Math.pow(k/8,2)*(1920-y0);s+=`<line x1=0 y1=${y} x2=1080 y2=${y} stroke="${col}" stroke-width=2 opacity=.3/>`}return s};
const hills=(y,col)=>`<path d="M0 ${y} Q180 ${y-90} 360 ${y-20} T720 ${y-40} T1080 ${y-10}" fill="none" stroke="${col}" stroke-width=4 filter="url(#gs)"/>`;

// A — LANTERN LAKE: "What each sign lets go before 2027" (lanterns rise at dawn)
const A=['the old apology','being the strong one','who they were','the closed door','needing applause','the perfect plan','the waiting','the grudge','running away','doing it alone','the distance','the maybe'];
for(const d of [0,1]){let s=stars(70,d)+hills(1060,d?'#ffc79a':'#c87cff')+grid(1070,d?'#ffb38a':'#9d5cff');
 // ripples
 s+=`<g stroke="${d?'#ffd38a':'#ff8be6'}" fill=none stroke-width=3 filter="url(#gs)" opacity=.8>${[1,2,3,4].map(r=>`<ellipse cx=540 cy=1480 rx=${r*120} ry=${r*26}/>`).join('')}</g>`;
 let h='';
 A.forEach((t,i)=>{const c=i%3,r=Math.floor(i/3);const x=170+c*370,y=(d?470-r*20-(i%3)*30:560)+r*250;const col=d?'#ffd38a':['#ff8be6','#7ff3ff','#ffd38a'][c];
  s+=`<g filter="url(#gl)" stroke="${col}" stroke-width=4 fill="rgba(20,6,30,.55)"><path d="M${x-58} ${y} Q${x-70} ${y+70} ${x-50} ${y+130} L${x+50} ${y+130} Q${x+70} ${y+70} ${x+58} ${y}Z"/><line x1=${x-30} y1=${y-10} x2=${x+30} y2=${y-10}/><line x1=${x} y1=${y-10} x2=${x} y2=${y-34}/>${d?`<line x1=${x} y1=${y+135} x2=${x} y2=${y+165} stroke-dasharray="4 8"/>`:''}</g>`;
  h+=`<div class=lb style="left:${x-170}px;top:${y+22}px"><div class=g style="color:${col}">${G[i]}</div><div class=n>${N[i]}</div></div><div class=lw style="left:${x-175}px;top:${y+(d?175:142)}px">${t}</div>`;});
 s+=`<g filter="url(#gl)" stroke="${d?'#fff1b8':'#ffd9f6'}" fill=none stroke-width=5><circle cx=${d?540:965} cy=${d?1265:330} r=${d?120:34}/></g>`;
 fs.writeFileSync(`a_${d}.html`,page(d,`.lb{position:absolute;width:340px;text-align:center}.lb .g{font-size:42px;text-shadow:0 0 12px currentColor}.lb .n{font:700 28px Syne;color:#fff;margin-top:2px}.lb .n{font-size:24px}.lw{position:absolute;width:350px;text-align:center;font:italic 34px/1.05 PF;color:#ffe9fb;text-shadow:0 2px 8px #000}`,s,
 `<div class=hd><div class=k>LET IT RISE</div><div class=t>What your sign lets go<br><b>before 2027</b></div></div>`+h+(d?`<div class=aff>I don't have to carry<br>it into the new year.</div>`:`<div class=sub>Find your lantern.<br>Now <b>breathe out.</b></div>`)+`<div class=pill>what are you letting go? 🏮</div>`));}

// B — DOOR: "Born on…" 9 keys → the 2027 door opens
const B=[['1 10 19 28','courage'],['2 11 20 29','someone stays'],['3 12 21 30','your voice'],['4 13 22 31','a safe place'],['5 14 23','freedom'],['6 15 24','easy love'],['7 16 25','the answer'],['8 17 26','being seen'],['9 18 27','peace']];
for(const d of [0,1]){let s=stars(60,d)+grid(1200,d?'#ffb38a':'#2de2ff');
 const dc=d?'#ffd38a':'#7ff3ff';
 s+=`<g filter="url(#gl)" stroke="${dc}" stroke-width=5 fill=none><rect x=360 y=520 width=360 height=640 rx=10/>${d?`<path d="M720 520 L860 470 L860 1210 L720 1160Z" fill="rgba(40,10,30,.6)"/>`:`<circle cx=680 cy=860 r=12/>`}</g>`;
 if(d) s+=`<rect x=366 y=526 width=348 height=628 fill="url(#sun)"/><defs><linearGradient id=sun x1=0 y1=0 x2=0 y2=1><stop offset=0 stop-color="#7a5a9a"/><stop offset=.6 stop-color="#ffb38a"/><stop offset=1 stop-color="#fff1b8"/></linearGradient></defs><g filter="url(#gl)" stroke="#fff6d0" fill=none stroke-width=4><circle cx=540 cy=900 r=80/><path d="M380 1000 Q540 940 700 1000"/><path d="M540 1150 L500 1000 M540 1150 L580 1000"/></g>`;
 s+=`<g filter="url(#gl)"><text x=540 y=480 text-anchor=middle font-family="Cin" font-size=90 fill="${d?'#fff1b8':'#ffd9f6'}">2027</text></g>`;
 let h='';B.forEach((b,i)=>{const side=i<5?0:1,k=i<5?i:i-5;const x=side?790:-10,y=560+k*120+(side?60:0);const col=['#ff8be6','#7ff3ff','#ffd38a'][i%3];
  s+=`<g filter="url(#gs)" stroke="${d&&i==3?'#ffd38a':col}" stroke-width=4 fill=none><circle cx=${side?x+30:x+210} cy=${y+40} r=16/><line x1=${side?x+46:x+194} y1=${y+40} x2=${side?x+90:x+150} y2=${y+40}/></g>`;
  h+=`<div class=key style="left:${side?x+100:x}px;top:${y}px;text-align:${side?'left':'right'};width:200px"><div class=n>${b[0]}</div><div class=l>${b[1]}</div></div>`});
 fs.writeFileSync(`b_${d}.html`,page(d,`.key{position:absolute}.key{white-space:nowrap}.key .n{font:700 32px Syne;color:#fff;text-shadow:0 0 10px #2de2ff}.key .l{font:italic 36px PF;color:#ffe7a3}`,s,
 `<div class=hd><div class=k>BORN ON THE…</div><div class=t>Find your key.<br><b>2027 opens this door.</b></div></div>`+h+(d?`<div class=aff>I can begin<br>on any ordinary day.</div>`:`<div class=sub>Find the day you were born.<br><b>Take your key.</b></div>`)+`<div class=pill>comment your birth day 🗝</div>`));}

// C — HAND ON CHEST: 12 stars around a neon hand → they connect into a heart at dawn
const C=['brave, not loud','steady love','a softer mind','home in you','seen, finally','enough as is','your own side','trust again','free and held','allowed to rest','close, not far','the dream is real'];
for(const d of [0,1]){let s=stars(80,d)+hills(1300,d?'#ffc79a':'#c87cff');
 const cx=540,cy=900,R=360;const pts=[...Array(12)].map((_,i)=>{const a=-Math.PI/2+i*Math.PI/6;return [cx+R*Math.cos(a),cy+R*1.05*Math.sin(a)]});
 // heart path points for dawn
 const ht=t=>[cx+16*Math.pow(Math.sin(t),3)*15,cy-20-(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t))*15];
 const P=d?[...Array(12)].map((_,i)=>ht(i/12*2*Math.PI)):pts;
 if(d) s+=`<path d="M${P.map(p=>p.join(' ')).join(' L')}Z" fill="rgba(255,180,120,.12)" stroke="#ffd38a" stroke-width=4 filter="url(#gl)"/>`;
 // hand outline (palm on chest)
 s+=`<g filter="url(#gl)" stroke="${d?'#fff1b8':'#ff8be6'}" stroke-width=5 fill=none transform="translate(${cx-120} ${cy-60})"><path d="M40 260 L40 150 Q40 120 60 120 L60 40 Q60 15 82 15 Q104 15 104 40 L104 110 L104 20 Q104 -5 128 -5 Q152 -5 152 20 L152 110 L152 30 Q152 5 176 5 Q200 5 200 30 L200 120 L200 60 Q200 38 222 38 Q244 38 244 60 L244 200 Q244 270 190 300 L80 300 Q50 290 40 260Z"/></g>`;
 let h='';P.forEach((p,i)=>{const col=['#ff8be6','#7ff3ff','#ffd38a'][i%3];s+=`<g filter="url(#gl)"><circle cx=${p[0]} cy=${p[1]} r=12 fill="${d?'#ffd38a':col}"/></g>`;
  const q=pts[i];const lx=q[0]+(q[0]<cx-5?-235:q[0]>cx+5?14:-115),ly=q[1]+(q[1]<cy?-90:20);
  h+=`<div class=st style="left:${Math.max(20,Math.min(840,lx))}px;top:${ly}px"><div class=n>${G[i]} ${N[i]}</div><div class=l>${C[i]}</div></div>`});
 fs.writeFileSync(`c_${d}.html`,page(d,`.st{position:absolute;width:230px}.st .n{font:700 30px Syne;color:#fff;text-shadow:0 0 10px #ff6ad5}.st .l{font:italic 33px/1.05 PF;color:#ffe7a3}`,s,
 `<div class=hd style="top:100px"><div class=k>PUT ONE HAND ON YOUR CHEST</div><div class=t>What your sign<br><b>needs to feel in 2027</b></div></div>`+h+(d?`<div class=aff>I am allowed<br>to feel this.</div>`:`<div class=sub>Feel that? Now<br><b>find your star.</b></div>`)+`<div class=pill>which star is yours? ✦</div>`));}
