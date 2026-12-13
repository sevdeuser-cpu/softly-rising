// Gold-line tarot cards, sign figures, candles: copied from format_element.html so the vertical Shorts show the SAME cards as the long readings.
const VDIR=new URLSearchParams(location.search).get('v');
const SC0=(()=>{try{const x=new XMLHttpRequest();x.open('GET','/'+VDIR+'/script.json',false);x.send();return JSON.parse(x.responseText)}catch(e){return {}}})();
const ELS={
 fire:{acc:'#ff9a55',cloth:['#46176a','#2d0e48','#13051f'],cardbg:['#2a0f48','#160628'],ink:'#1f0a38',warm:'#ff8a3d',title:'ARIES · LEO · SAGITTARIUS',sub:'a timeless reading for the fire signs',group:'THE FIRE SIGNS',
  ex:['sealed, Leo 🔥','sealed, Aries 🔥','sealed, Sagittarius 🔥'],parts:'embers',sealIcon:'flame',
  gold:'seen|soft|softly|strength|home|yes|light|answer|yours|sealed|calm|trust|celebrate|stay|chose',coral:'tired|fight|prove|wall|afraid|alone|burn|burns'},
 earth:{acc:'#ffc79a',cloth:['#552a50','#341737','#150a17'],cardbg:['#331737','#1a0b1d'],ink:'#24102a',warm:'#ffc79a',title:'TAURUS · VIRGO · CAPRICORN',sub:'a timeless reading for the earth signs',group:'THE EARTH SIGNS',
  ex:['sealed, Virgo 🌿','sealed, Taurus 🌿','sealed, Capricorn 🌿'],parts:'leaves',sealIcon:'leaf',
  gold:'held|hold|holds|holding|rest|seed|plant|enough|receive|allowed|lightness|yours|sealed|heart|choose|safe|ripening|walk|middle',coral:'carry|carrying|heavy|grip|perfect|checking|digging|break|collapse|tired'},
 air:{acc:'#d8bfff',cloth:['#4d2d8c','#2c165c','#120627'],cardbg:['#2b1458','#150830'],ink:'#1d0c3c',warm:'#c9a8ff',title:'GEMINI · LIBRA · AQUARIUS',sub:'a timeless reading for the air signs',group:'THE AIR SIGNS',
  ex:['sealed, Libra 🕊️','sealed, Gemini 🕊️','sealed, Aquarius 🕊️'],parts:'feathers',sealIcon:'feather',
  gold:'words|truth|clarity|met|real|silence|quiet|light|hope|star|breathe|breath|answer|try|step|yours|sealed|fair|understand|heard|stay|stays',coral:'hurt|sword|deeper|frozen|noise|scattered|alone|hide|performing|tired|busy|heavy|distance'}};
const EL=ELS[SC0.element]||ELS.fire;
const G='#f6d49a', G2='#c9a35f', E=EL.acc;
function frame(inner){return `<svg viewBox="0 0 300 500"><defs><linearGradient id="cb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${EL.cardbg[0]}"/><stop offset="1" stop-color="${EL.cardbg[1]}"/></linearGradient></defs>
<rect width="300" height="500" rx="16" fill="url(#cb)"/><rect x="10" y="10" width="280" height="480" rx="10" fill="none" stroke="${G}" stroke-width="2.4"/>
<rect x="18" y="18" width="264" height="464" rx="6" fill="none" stroke="${G2}" stroke-width="1"/>
${[[18,18,1,1],[282,18,-1,1],[18,482,1,-1],[282,482,-1,-1]].map(([x,y,a,b])=>`<path d="M${x} ${y+b*34} L${x+a*14} ${y+b*14} L${x+a*34} ${y}" fill="none" stroke="${G}" stroke-width="1.6"/>`).join('')}
${inner}</svg>`}
function back(){let r='';for(let i=0;i<17;i++){const a=Math.PI*(i/16);r+=`<line x1="150" y1="250" x2="${150+Math.cos(a)*120}" y2="${250-Math.sin(a)*120}" stroke="${G2}" stroke-width="1.2"/>`;}
 let m='';[-2,-1,0,1,2].forEach(k=>{const x=150+k*40;m+=k==0?`<circle cx="${x}" cy="400" r="12" fill="${G}"/>`:`<circle cx="${x}" cy="400" r="12" fill="none" stroke="${G}" stroke-width="1.5"/><circle cx="${x+(k<0?-1:1)*(10-Math.abs(k)*3)}" cy="400" r="12" fill="${EL.ink}"/>`});
 return frame(`<path d="M30 250 A120 120 0 0 1 270 250" fill="none" stroke="${G}" stroke-width="2"/>${r}<path d="M60 250 A90 90 0 0 1 240 250" fill="none" stroke="${G}" stroke-width="1.4"/>
 <line x1="30" y1="250" x2="270" y2="250" stroke="${G}" stroke-width="2"/><circle cx="150" cy="250" r="26" fill="${EL.ink}" stroke="${G}" stroke-width="2"/><path d="M150 232 L155 245 L168 250 L155 255 L150 268 L145 255 L132 250 L145 245Z" fill="${G}"/>
 <path d="M150 70 L158 92 L150 114 L142 92Z" fill="none" stroke="${G}" stroke-width="1.6"/>${m}<path d="M150 300 L150 360 M120 330 L180 330" stroke="${G2}" stroke-width="1"/>`)}
const L=(d,w,c)=>`<path d="${d}" fill="none" stroke="${c||G}" stroke-width="${w||1.8}" stroke-linecap="round" stroke-linejoin="round"/>`;
function staff(x1,y1,x2,y2,w){const a=Math.atan2(y2-y1,x2-x1),lx=x1+(x2-x1)*.82,ly=y1+(y2-y1)*.82,n=x=>x.toFixed(1);
 const leaf=(s)=>{const px=lx+Math.cos(a+s*1.2)*16,py=ly+Math.sin(a+s*1.2)*16;return L(`M${n(lx)} ${n(ly)} Q${n((lx+px)/2+Math.cos(a)*6)} ${n((ly+py)/2+Math.sin(a)*6)} ${n(px)} ${n(py)}`,1.4,E)};
 return L(`M${x1} ${y1} L${x2} ${y2}`,w||3)+leaf(1)+leaf(-1)}
function star8(cx,cy,R,r,fill){let p='';for(let i=0;i<16;i++){const a=i*Math.PI/8-Math.PI/2,rr=i%2?r:R;p+=(i?'L':'M')+(cx+Math.cos(a)*rr).toFixed(1)+' '+(cy+Math.sin(a)*rr).toFixed(1)}return `<path d="${p}Z" fill="${fill||'none'}" stroke="${G}" stroke-width="1.6"/>`}
function cup(x,y,s){s=s||1;return L(`M${x-34*s} ${y} Q${x-34*s} ${y+58*s} ${x} ${y+66*s} Q${x+34*s} ${y+58*s} ${x+34*s} ${y}Z`,2)+`<ellipse cx="${x}" cy="${y}" rx="${34*s}" ry="${8*s}" fill="none" stroke="${G}" stroke-width="1.6"/>`+L(`M${x} ${y+66*s} L${x} ${y+110*s} M${x-24*s} ${y+116*s} Q${x} ${y+104*s} ${x+24*s} ${y+116*s}Z`,2)}
function cloud(x,y,w){return L(`M${x-w/2} ${y} q10 -26 32 -14 q10 -26 38 -16 q16 -20 40 -4 q24 -10 30 12 q16 6 6 22 Z`.replace(/q/g,'q'),1.6)}
function coin(x,y,r){let p='';for(let i=0;i<5;i++){const a=-Math.PI/2+i*4*Math.PI/5;p+=(i?'L':'M')+(x+Math.cos(a)*r*.72).toFixed(1)+' '+(y+Math.sin(a)*r*.72).toFixed(1)}
 return `<circle cx="${x}" cy="${y}" r="${r}" fill="rgba(246,212,154,.14)" stroke="${G}" stroke-width="1.8"/><circle cx="${x}" cy="${y}" r="${r*.84}" fill="none" stroke="${G2}" stroke-width="1"/><path d="${p}Z" fill="none" stroke="${E}" stroke-width="1.3"/>`}
function man(x,y,s,arms){s=s||1;const h=`<circle cx="${x}" cy="${y}" r="${11*s}" fill="none" stroke="${G}" stroke-width="1.8"/>`;return h+L(`M${x} ${y+11*s} L${x} ${y+70*s} M${x} ${y+70*s} L${x-16*s} ${y+112*s} M${x} ${y+70*s} L${x+16*s} ${y+112*s}`+(arms||` M${x} ${y+28*s} L${x-24*s} ${y+56*s} M${x} ${y+28*s} L${x+24*s} ${y+56*s}`),1.8)}
function wing(x,y,d,s){s=s||1;return [0,1,2].map(k=>L(`M${x} ${y} Q${x+d*(50+k*16)*s} ${y-(70-k*14)*s} ${x+d*(84+k*10)*s} ${y-(10-k*26)*s}`,1.4,k==1?E:G)).join('')}
const sunR=(x,y,r,n)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="rgba(255,199,154,.18)" stroke="${G}" stroke-width="1.8"/>`+[...Array(n)].map((_,i)=>{const a=i/n*Math.PI*2;return L(`M${(x+Math.cos(a)*(r+6)).toFixed(1)} ${(y+Math.sin(a)*(r+6)).toFixed(1)} L${(x+Math.cos(a)*(r+(i%2?14:22))).toFixed(1)} ${(y+Math.sin(a)*(r+(i%2?14:22))).toFixed(1)}`,1.3,i%2?E:G)}).join('');
const wheat=(x,y,h)=>L(`M${x} ${y} L${x} ${y-h}`,1.3,G2)+[0,1,2,3].map(k=>L(`M${x} ${y-h+k*10} q-8 -6 -6 -14 M${x} ${y-h+k*10} q8 -6 6 -14`,1.2,E)).join('');
// a sword: hilt at (x1,y1), point at (x2,y2)
function sword(x1,y1,x2,y2,w){w=w||5;const a=Math.atan2(y2-y1,x2-x1),c=Math.cos(a),q=Math.sin(a),D=Math.hypot(x2-x1,y2-y1),P=(u,v)=>(x1+c*u-q*v).toFixed(1)+' '+(y1+q*u+c*v).toFixed(1),h=D*.17;
 return `<path d="M${P(h,-w)} L${P(D-w*2.6,-w*.8)} L${P(D,0)} L${P(D-w*2.6,w*.8)} L${P(h,w)}Z" fill="${EL.ink}" stroke="${G}" stroke-width="1.6" stroke-linejoin="round"/>`+L(`M${P(h,0)} L${P(D-w*2.6,0)}`,.9,G2)+L(`M${P(h,-w*3.6)} L${P(h,w*3.6)}`,3)+L(`M${P(6,0)} L${P(h,0)}`,3,G2)+`<circle cx="${P(2,0).split(' ')[0]}" cy="${P(2,0).split(' ')[1]}" r="${w*.9}" fill="${E}" stroke="${G}" stroke-width="1.2"/>`}
const heart=(x,y,s,f)=>`<path d="M${x} ${y+62*s} C${x-92*s} ${y-4*s} ${x-58*s} ${y-74*s} ${x} ${y-30*s} C${x+58*s} ${y-74*s} ${x+92*s} ${y-4*s} ${x} ${y+62*s}Z" fill="${f||'rgba(216,191,255,.16)'}" stroke="${G}" stroke-width="2.2"/>`;
const hills=(y)=>L(`M24 ${y} L70 ${y-44} L96 ${y-18} L136 ${y-58} L176 ${y-16} L214 ${y-48} L276 ${y}`,1.3,G2);
const AIR={
 three_swords:['III · THREE OF SWORDS',`${cloud(90,98,120)}${cloud(160,82,100)}${[...Array(18)].map((_,i)=>{const x=40+(i*47)%222,y=118+(i*71)%270;return L(`M${x} ${y} l-6 18`,1.1,E)}).join('')}
  ${heart(150,250,1.25,EL.ink)}${heart(150,250,1.25)}${sword(150,96,150,396,5)}${sword(58,132,236,366,5)}${sword(242,132,64,366,5)}`],
 ace_swords:['ACE OF SWORDS',`${hills(414)}${L('M150 118 L150 60 M96 78 L104 92 M204 78 L196 92 M74 120 L90 126 M226 120 L210 126',1.2,E)}${sword(150,352,150,70,8)}
  ${[...Array(18)].map((_,i)=>{const a=Math.PI*(1.0+i/17),x=150+Math.cos(a)*50,y=138-Math.sin(a)*26;return `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="8" ry="3.4" transform="rotate(${(90-a*57.3+25).toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})" fill="rgba(246,212,154,.28)" stroke="${G}" stroke-width="1"/>`}).join('')}
  ${L('M132 322 Q124 336 136 346 L164 346 Q176 336 168 322 M134 330 L166 330 M134 338 L166 338',1.6)}${cloud(150,372,150)}`],
 two_cups:['II · TWO OF CUPS',`${sunR(150,96,15,12)}${L('M118 136 Q134 122 150 142 Q166 122 182 136',1.5,E)}${man(76,212,1.25,' M76 247 L112 226 M76 247 L58 284')}${man(224,212,1.25,' M224 247 L188 226 M224 247 L242 284')}
  ${cup(120,186,.46)}${cup(180,186,.46)}${L('M120 182 Q150 152 180 182',1.4,E)}${heart(150,292,.34,'rgba(216,191,255,.3)')}${L('M36 372 Q150 342 264 372 M50 392 Q150 366 250 392',1.2,G2)}`],
 two_swords:['II · TWO OF SWORDS',`<path d="M222 70 A24 24 0 1 0 244 108 A18 18 0 1 1 222 70Z" fill="rgba(246,212,154,.3)" stroke="${G}" stroke-width="1.4"/>${L('M30 296 Q60 286 90 296 T150 296 T210 296 T270 296 M30 314 Q60 304 90 314 T150 314 T210 314 T270 314',1.2,G2)}
  <path d="M112 396 Q108 300 132 236 Q150 222 168 236 Q192 300 188 396Z" fill="${EL.ink}" stroke="${G}" stroke-width="1.8"/>${sword(188,322,56,124,4.6)}${sword(112,322,244,124,4.6)}${L('M134 244 Q116 276 122 292 L178 308 M166 244 Q184 276 178 292 L122 308',1.8)}
  <circle cx="150" cy="196" r="21" fill="${EL.ink}" stroke="${G}" stroke-width="2"/><rect x="128.5" y="188" width="43" height="11" rx="3" fill="${E}" opacity=".85"/>${L('M171 192 l16 -5 M171 195 l14 7',1.6,E)}${L('M86 398 L214 398 L214 412 L86 412Z',1.5,G2)}`],
 four_swords:['IV · FOUR OF SWORDS',`${L('M44 270 L44 150 Q44 60 150 52 Q256 60 256 150 L256 270',1.6,G2)}${L('M56 270 L56 154 Q56 72 150 64 Q244 72 244 154 L244 270',1,G2)}${sword(98,92,98,250,4.4)}${sword(150,82,150,250,4.4)}${sword(202,92,202,250,4.4)}
  <path d="M52 340 L248 340 L238 406 L62 406Z" fill="${EL.ink}" stroke="${G}" stroke-width="1.8"/><circle cx="82" cy="314" r="13" fill="${EL.ink}" stroke="${G}" stroke-width="1.8"/>${L('M58 330 Q82 322 98 330',1.4,E)}${L('M96 320 Q150 304 200 322 L238 322 M96 332 L240 332 M240 332 L238 312',1.8)}${L('M132 314 L146 296 L160 314',1.7)}${sword(74,374,228,374,4)}`],
 magician:['I · THE MAGICIAN',`${L('M150 84 C136 68 116 68 116 84 C116 100 136 100 150 84 C164 68 184 68 184 84 C184 100 164 100 150 84Z',1.9)}<circle cx="150" cy="130" r="17" fill="none" stroke="${G}" stroke-width="2"/>
  ${L('M150 147 L150 168 M150 168 Q126 172 112 290 M150 168 Q174 172 188 290',1.9)}${L('M146 176 L204 116 M152 178 L104 238 L96 262',2)}${L('M198 124 L222 84',3)}${star8(226,76,11,4,'rgba(216,191,255,.5)')}${L('M128 214 Q150 224 172 214',1.5,E)}
  ${L('M40 300 L260 300 L260 312 L40 312Z M56 312 L50 412 M244 312 L250 412',1.8)}${cup(74,252,.38)}${coin(222,280,17)}${sword(116,292,196,286,3)}${L('M44 340 Q150 372 256 340',1.2,E)}`],
 justice:['XI · JUSTICE',`${[52,224].map(x=>L(`M${x} 96 L${x} 396 M${x+24} 96 L${x+24} 396 M${x-6} 96 L${x+30} 96 L${x+26} 82 L${x-2} 82Z M${x-6} 396 L${x+30} 396 L${x+30} 408 L${x-6} 408Z M${x+12} 104 L${x+12} 388`,1.3,G2)).join('')}${L('M82 120 Q150 160 218 120',1.3,E)}
  <circle cx="150" cy="176" r="18" fill="none" stroke="${G}" stroke-width="2"/>${L('M130 162 L132 146 L142 154 L150 142 L158 154 L168 146 L170 162Z',1.6)}${L('M150 194 Q120 214 112 396 M150 194 Q180 214 188 396 M112 396 L188 396 M124 300 Q150 312 176 300',1.8)}
  ${L('M140 216 L112 246 M160 216 L194 250',2)}${sword(194,268,194,108,4.4)}${L('M112 232 L112 252 M84 252 L140 252',1.8)}${[84,140].map((x,i)=>L(`M${x} 252 L${x-13} ${290} M${x} 252 L${x+13} 290 M${x-15} 290 Q${x} 308 ${x+15} 290Z`,1.5,i?E:G)).join('')}`],
 star:['XVII · THE STAR',`${star8(150,108,44,15,'rgba(246,212,154,.28)')}${[[66,82],[234,82],[58,158],[242,158],[96,196],[204,196],[150,186]].map(([x,y],i)=>star8(x,y,i%2?10:12,4,'rgba(216,191,255,.4)')).join('')}
  <circle cx="136" cy="252" r="13" fill="none" stroke="${G}" stroke-width="1.9"/>${L('M138 265 Q146 292 134 322 M134 322 L176 326 L170 362 M134 322 L120 358 L96 358 M141 278 L184 286 M140 278 L98 290',1.9)}
  ${L('M184 278 L202 280 L206 298 L188 300Z M98 282 L82 286 L80 302 L96 304Z',1.5)}${L('M206 298 Q218 330 214 372 M202 300 Q212 334 208 372 M80 302 Q66 326 68 352 M84 304 Q74 328 76 352',1.3,E)}
  ${L('M30 362 Q90 350 160 366',1.3,G2)}${L('M150 384 Q190 366 272 378 M160 398 Q200 382 272 394 M176 412 Q220 398 272 408',1.3,G2)}<ellipse cx="212" cy="380" rx="26" ry="6" fill="none" stroke="${E}" stroke-width="1.2"/>`],
 fool:['0 · THE FOOL',`${sunR(232,88,20,14)}${L('M24 356 L150 350 L186 358 L196 384 L188 398 L200 418',2)}${L('M24 372 L140 366 M60 390 L170 384',1,G2)}${L('M206 412 L232 370 L246 388 L276 350',1.3,G2)}
  <circle cx="132" cy="162" r="16" fill="none" stroke="${G}" stroke-width="2"/>${L('M120 152 Q132 136 150 148 M146 144 q10 -14 18 -10',1.6,E)}${L('M132 178 Q128 216 130 262 M130 262 L104 304 L98 350 M130 262 L162 300 L172 346 M98 350 l14 0 M172 346 l14 -2',2)}${L('M131 200 L96 206 L92 176 M131 200 L176 214',1.9)}
  ${L('M104 206 L56 122',2.4)}<path d="M56 122 Q34 124 36 146 Q50 160 66 146 Q70 130 56 122Z" fill="rgba(216,191,255,.25)" stroke="${G}" stroke-width="1.6"/>
  ${L('M176 214 L190 188',1.5,G2)}${[0,1,2,3,4].map(i=>{const a=i*1.2566-1.57;return `<circle cx="${(191+Math.cos(a)*7).toFixed(1)}" cy="${(182+Math.sin(a)*7).toFixed(1)}" r="5" fill="rgba(255,243,226,.75)" stroke="${G}" stroke-width=".8"/>`}).join('')}
  ${L('M34 350 L38 330 L62 328 L66 350 M62 328 L70 314 L80 318 L72 326 M38 330 L28 318',1.6)}`]};
const EARTH={
 four_pentacles:['IV · FOUR OF PENTACLES',`${L('M30 300 L80 300 L80 250 L95 250 L95 300 M205 300 L205 240 L222 240 L222 300 L270 300',1.1,G2)}${L('M96 395 L96 250 Q150 226 204 250 L204 395',2.2,G2)}
  ${man(150,140,1.15,' M150 168 L128 205 L150 214 M150 168 L172 205 L150 214')}${coin(150,92,26)}${coin(150,222,26)}${coin(104,388,22)}${coin(196,388,22)}`],
 ace_pentacles:['ACE OF PENTACLES',`${cloud(150,90,160)}${L('M122 112 Q118 150 128 172 L172 172 Q182 150 178 112',1.6)}${L('M128 172 Q150 184 172 172',1.4)}${coin(150,210,58)}
  ${L('M70 410 L70 336 Q150 270 230 336 L230 410',2)}${L('M84 410 L84 342 Q150 290 216 342 L216 410',1.1,G2)}${L('M30 410 L70 410 M230 410 L270 410 M40 396 q8 -14 16 0 q8 -14 16 0 M232 396 q8 -14 16 0 q8 -14 16 0',1.3,E)}${L('M120 410 Q150 380 180 410',1.2,G2)}`],
 lovers:['VI · THE LOVERS',`${sunR(150,82,26,16)}${wing(150,168,-1)}${wing(150,168,1)}<circle cx="150" cy="160" r="12" fill="none" stroke="${G}" stroke-width="1.6"/>${L('M150 172 L150 220',1.6)}
  ${man(88,282,1)}${man(212,282,1)}${L('M60 410 Q150 380 240 410',1.2,G2)}${L('M40 300 L40 400 M26 320 Q40 296 54 320 M28 346 Q40 324 52 346',1.2,E)}${L('M260 300 L260 400 M248 316 Q260 292 272 316',1.2,E)}`],
 seven_pentacles:['VII · SEVEN OF PENTACLES',`${L('M200 410 Q196 300 210 150 M204 300 Q240 270 256 230 M202 250 Q170 220 160 180 M206 200 Q236 180 250 140',1.8,G2)}
  ${[[210,150,17],[160,186,17],[252,142,15],[256,232,16],[170,262,15],[232,300,16]].map(c=>coin(...c)).join('')}${coin(150,392,16)}
  ${man(78,232,1.05,' M78 262 L112 300 M78 262 L104 236')}${L('M118 210 L100 400',2.4)}${L('M30 410 L270 410',1,G2)}`],
 temperance:['XIV · TEMPERANCE',`${sunR(232,86,14,10)}${wing(150,160,-1,.9)}${wing(150,160,1,.9)}<circle cx="150" cy="140" r="14" fill="none" stroke="${G}" stroke-width="1.8"/>
  ${L('M150 154 L150 290 M136 200 L150 176 L164 200Z',1.6)}${cup(104,214,.42)}${cup(196,190,.42)}${L('M110 214 Q150 150 188 196',1.6,E)}
  ${L('M30 360 Q60 348 90 360 T150 360 M30 380 Q60 368 90 380 T150 380',1.3,G2)}${L('M150 362 L270 362',1.4,G2)}${L('M150 290 L120 360 M150 290 L190 362',1.6)}${L('M190 362 Q220 300 232 112',1,G2)}`],
 wheel_fortune:['X · WHEEL OF FORTUNE',`<circle cx="150" cy="245" r="92" fill="rgba(246,212,154,.08)" stroke="${G}" stroke-width="2.2"/><circle cx="150" cy="245" r="74" fill="none" stroke="${G2}" stroke-width="1.2"/><circle cx="150" cy="245" r="26" fill="none" stroke="${G}" stroke-width="1.8"/>
  ${[...Array(8)].map((_,i)=>{const a=i*Math.PI/4;return L(`M${(150+Math.cos(a)*26).toFixed(1)} ${(245+Math.sin(a)*26).toFixed(1)} L${(150+Math.cos(a)*92).toFixed(1)} ${(245+Math.sin(a)*92).toFixed(1)}`,1.4,i%2?G2:G)}).join('')}
  ${[0,1,2,3].map(i=>{const a=i*Math.PI/2+Math.PI/4;return `<circle cx="${(150+Math.cos(a)*83).toFixed(1)}" cy="${(245+Math.sin(a)*83).toFixed(1)}" r="4" fill="${E}"/>`}).join('')}
  ${[[56,78],[244,78],[56,410],[244,410]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="13" fill="none" stroke="${G}" stroke-width="1.4"/>`+L(`M${x-13} ${y} q-14 -12 -6 -24 M${x+13} ${y} q14 -12 6 -24`,1.2,E)).join('')}${cloud(150,380,120)}`],
 empress:['III · THE EMPRESS',`${[...Array(12)].map((_,i)=>{const a=Math.PI*(1.12+.76*i/11);return `<path d="M${(150+Math.cos(a)*60).toFixed(1)} ${(150+Math.sin(a)*60).toFixed(1)} l2.4 5 5.4 .8 -4 3.8 1 5.4 -4.8 -2.6 -4.8 2.6 1 -5.4 -4 -3.8 5.4 -.8Z" fill="${G}"/>`}).join('')}
  <circle cx="150" cy="128" r="15" fill="none" stroke="${G}" stroke-width="1.8"/>${L('M150 143 L150 170 M150 160 L118 200 M150 160 L182 200 M112 300 Q118 210 150 170 Q182 210 188 300',1.8)}${L('M96 300 Q150 280 204 300 Q214 316 196 324 L104 324 Q86 316 96 300Z',1.6,G2)}
  <circle cx="214" cy="248" r="18" fill="none" stroke="${E}" stroke-width="1.6"/>${L('M214 266 L214 288 M204 278 L224 278',1.6,E)}${[56,74,226,244].map(x=>wheat(x,410,70)).join('')}${L('M30 396 Q90 384 150 396 T270 396',1.2,G2)}`],
 ten_wands:['X · TEN OF WANDS',`${L('M218 120 L218 92 L226 84 L234 92 L234 120 M234 104 L250 104 L250 120 M206 120 L262 120',1.3,G2)}
  ${[...Array(10)].map((_,i)=>staff(70+i*9,400-i*2,150+i*10,140+i*4,1.6)).join('')}${man(126,250,1.05,' M126 278 L160 262 M126 278 L166 290')}${L('M30 410 L270 410 M150 410 Q200 300 230 122',1,G2)}`],
 world:['XXI · THE WORLD',`<ellipse cx="150" cy="248" rx="88" ry="150" fill="none" stroke="${G2}" stroke-width="1.2"/>
  ${[...Array(30)].map((_,i)=>{const a=i/30*Math.PI*2,x=150+Math.cos(a)*88,y=248+Math.sin(a)*150,d=a+Math.PI/2;return `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="9" ry="4" transform="rotate(${(d*57.3+30).toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})" fill="rgba(246,212,154,.22)" stroke="${G}" stroke-width="1"/>`}).join('')}
  ${L('M138 96 L162 104 M138 104 L162 96 M138 392 L162 400 M138 400 L162 392',1.6,E)}<circle cx="150" cy="170" r="13" fill="none" stroke="${G}" stroke-width="1.8"/>
  ${L('M150 183 L150 262 M150 205 L114 176 M150 205 L188 230 M150 262 L126 330 M150 262 L176 300 L156 330',1.8)}${L('M118 182 Q150 240 186 228',1.2,E)}
  ${[[44,74],[256,74],[44,420],[256,420]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="10" fill="none" stroke="${G}" stroke-width="1.3"/><circle cx="${x}" cy="${y}" r="4" fill="${E}"/>`).join('')}`]};
const FACE={
 five_wands:['V · FIVE OF WANDS',`${star8(150,215,34,10,'rgba(255,154,85,.25)')}${staff(50,390,235,70)}${staff(250,395,75,80)}${staff(150,415,150,55)}${staff(35,265,272,170)}${staff(55,120,262,330)}`+L('M40 420 L260 420',1,G2)],
 six_wands:['VI · SIX OF WANDS',`${[70,110,190,230].map(x=>staff(x,410,x,150,2.4)).join('')}${staff(150,420,150,72,3.2)}
  <circle cx="150" cy="92" r="30" fill="none" stroke="${G}" stroke-width="2"/>${[...Array(14)].map((_,i)=>{const a=i/14*Math.PI*2;return L(`M${(150+Math.cos(a)*30).toFixed(1)} ${(92+Math.sin(a)*30).toFixed(1)} l${(Math.cos(a+.7)*11).toFixed(1)} ${(Math.sin(a+.7)*11).toFixed(1)}`,1.4,E)}).join('')}
  ${L('M118 168 Q150 182 182 168 M118 186 Q150 200 182 186',1.4,E)}${L('M30 392 Q90 360 150 380 T270 372',1.2,G2)}`],
 knight_cups:['KNIGHT OF CUPS',`${cup(150,150,1.05)}${[-1,1].map(d=>L(`M${150+d*40} 160 Q${150+d*100} 110 ${150+d*118} 60 M${150+d*44} 178 Q${150+d*96} 150 ${150+d*124} 104 M${150+d*46} 196 Q${150+d*88} 186 ${150+d*118} 150`,1.6)).join('')}
  ${L('M30 340 Q75 326 120 340 T210 340 T300 340 M30 366 Q75 352 120 366 T210 366 T300 366',1.4,G2)}${L('M60 410 Q150 380 250 300',1.4,E)}${star8(232,268,8,3,G)}`],
 nine_wands:['IX · NINE OF WANDS',`${[44,72,100,128,172,200,228,256].map(x=>staff(x,400,x,170,1.8)).join('')}${staff(120,425,186,82,3.6)}
  ${L('M150 250 l26 8 M148 262 l28 8',2,E)}<path d="M64 76 A26 26 0 1 0 90 116 A20 20 0 1 1 64 76Z" fill="rgba(246,212,154,.3)" stroke="${G}" stroke-width="1.4"/>`],
 strength:['VIII · STRENGTH',`${L('M150 82 C130 58 100 58 100 82 C100 106 130 106 150 82 C170 58 200 58 200 82 C200 106 170 106 150 82Z',2)}
  ${[...Array(22)].map((_,i)=>{const a=i/22*Math.PI*2,r1=60,r2=i%2?84:92;return L(`M${(150+Math.cos(a)*r1).toFixed(1)} ${(240+Math.sin(a)*r1).toFixed(1)} Q${(150+Math.cos(a+.18)*(r1+14)).toFixed(1)} ${(240+Math.sin(a+.18)*(r1+14)).toFixed(1)} ${(150+Math.cos(a)*r2).toFixed(1)} ${(240+Math.sin(a)*r2).toFixed(1)}`,1.5,i%2?E:G)}).join('')}
  <circle cx="150" cy="240" r="58" fill="rgba(255,154,85,.12)" stroke="${G}" stroke-width="2"/>${L('M126 226 q8 -7 16 0 M158 226 q8 -7 16 0 M140 250 L150 262 L160 250 M150 262 L150 272 M134 280 Q150 292 166 280',1.8)}
  ${[...Array(7)].map((_,i)=>`<circle cx="${60+i*30}" cy="${370+Math.sin(i)*6}" r="7" fill="none" stroke="${E}" stroke-width="1.4"/>`).join('')}${L('M50 372 Q150 352 250 372',1,G2)}`],
 four_wands:['IV · FOUR OF WANDS',`${[56,104,196,244].map(x=>staff(x,410,x,120,2.6)).join('')}
  ${L('M56 132 Q80 170 104 132 M104 132 Q150 186 196 132 M196 132 Q220 170 244 132',1.8,E)}${[80,128,150,172,220].map((x,i)=>`<circle cx="${x}" cy="${[160,166,172,166,160][i]}" r="6" fill="rgba(255,154,85,.4)" stroke="${G}" stroke-width="1"/>`).join('')}
  ${L('M118 330 L118 270 L130 258 L142 270 L142 330 M142 300 L160 300 L160 250 L172 238 L184 250 L184 330 M110 330 L192 330',1.6,G2)}${L('M40 400 Q150 370 260 400',1.2,G2)}`],
 hanged_man:['XII · THE HANGED MAN',`${L('M70 70 L230 70 M82 70 L82 410 M218 70 L218 410',3)}${[100,130,170,200].map(x=>L(`M${x} 70 q-6 -14 6 -22`,1.4,E)).join('')}
  ${L('M150 70 L150 190 M150 124 L184 150 L150 176',2.2)}${L('M150 190 L150 290 M150 214 L120 262 L150 290 M150 214 L180 262 L150 290',2)}
  <circle cx="150" cy="312" r="18" fill="none" stroke="${G}" stroke-width="2"/><circle cx="150" cy="312" r="34" fill="rgba(246,212,154,.16)" stroke="${E}" stroke-width="1.2"/>
  ${[...Array(12)].map((_,i)=>{const a=i/12*Math.PI*2;return L(`M${(150+Math.cos(a)*40).toFixed(1)} ${(312+Math.sin(a)*40).toFixed(1)} L${(150+Math.cos(a)*52).toFixed(1)} ${(312+Math.sin(a)*52).toFixed(1)}`,1.2,G2)}).join('')}`],
 ace_cups:['ACE OF CUPS',`${cloud(150,96,160)}${cup(150,150,1.1)}${[-2,-1,0,1,2].map(k=>L(`M${150+k*14} 150 Q${150+k*40} 250 ${150+k*52} 360`,1.3,E)).join('')}
  ${L('M126 70 L150 86 L174 70 M150 86 L150 104',1.6)}<circle cx="150" cy="122" r="9" fill="none" stroke="${G}"/>${L('M146 122 L154 122 M150 118 L150 126',1)}
  ${L('M30 372 Q75 358 120 372 T210 372 T300 372',1.4,G2)}${[70,150,230].map(x=>L(`M${x-16} 392 Q${x} 370 ${x+16} 392 M${x-8} 392 Q${x} 378 ${x+8} 392`,1.4,E)).join('')}`],
 ...EARTH, ...AIR,
 judgement:['XX · JUDGEMENT',`${[...Array(13)].map((_,i)=>{const a=Math.PI*(.15+.7*i/12);return L(`M150 60 L${(150-Math.cos(a)*170).toFixed(1)} ${(60+Math.sin(a)*170).toFixed(1)}`,1,G2)}).join('')}${cloud(150,80,170)}
  ${L('M92 92 L196 214 M196 214 l14 -6 l-6 18 Z',3)}<rect x="132" y="128" width="38" height="30" fill="rgba(255,154,85,.25)" stroke="${G}" stroke-width="1.4" transform="rotate(40 151 143)"/>${L('M140 136 l22 18 M160 132 l-12 26',1.2,E)}
  ${[70,150,230].map(x=>L(`M${x-30} 400 L${x-30} 372 L${x+30} 372 L${x+30} 400 M${x} 372 L${x} 336 M${x} 352 L${x-20} 322 M${x} 352 L${x+20} 322`,1.6)+`<circle cx="${x}" cy="326" r="9" fill="none" stroke="${G}" stroke-width="1.6"/>`).join('')}`]};
function face(k){const f=FACE[k];return frame(f[1]+`<line x1="40" y1="428" x2="260" y2="428" stroke="${G2}"/><text x="150" y="458" text-anchor="middle" fill="${G}" font-family="Cinzel" font-size="${f[0].length>18?15:17}" letter-spacing="2">${f[0]}</text>`)}
const CONST={ // gold star figures, 520x420 box
 aries:{s:[[90,250],[250,170],[330,180],[400,215]],l:[[0,1],[1,2],[2,3]]},
 leo:{s:[[120,300],[130,220],[180,160],[250,150],[300,180],[290,240],[220,250],[400,260],[430,330],[320,320]],l:[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,1],[5,7],[7,8],[8,9],[9,6]]},
 taurus:{s:[[70,100],[220,190],[260,220],[310,250],[285,205],[250,172],[450,110],[380,330],[190,335]],l:[[0,1],[1,2],[2,3],[1,5],[5,4],[4,3],[5,6],[3,7],[2,8]]},
 virgo:{s:[[70,120],[150,170],[215,160],[265,205],[335,195],[410,150],[300,265],[225,305],[365,335],[450,305]],l:[[0,1],[1,2],[2,3],[3,4],[4,5],[3,6],[6,7],[6,8],[8,9]]},
 capricorn:{s:[[70,130],[150,165],[265,230],[385,250],[450,170],[405,120],[305,175],[180,285],[305,315]],l:[[0,1],[1,2],[2,7],[7,8],[8,3],[3,4],[4,5],[5,6],[6,2]]},
 gemini:{s:[[195,70],[320,90],[185,160],[170,245],[115,335],[205,345],[310,180],[300,260],[275,350],[365,335],[100,150],[410,175]],l:[[0,2],[2,3],[3,4],[3,5],[1,6],[6,7],[7,8],[7,9],[2,6],[2,10],[6,11]]},
 libra:{s:[[130,180],[250,80],[370,165],[395,250],[380,330],[150,290],[165,350]],l:[[0,1],[1,2],[0,2],[2,3],[3,4],[0,5],[5,6]]},
 aquarius:{s:[[50,215],[130,160],[215,150],[265,120],[300,150],[275,185],[345,150],[400,215],[370,285],[425,335],[330,370],[200,245],[180,325]],l:[[0,1],[1,2],[2,3],[3,4],[4,5],[5,2],[4,6],[6,7],[7,8],[8,9],[9,10],[2,11],[11,12]]},
 sagittarius:{s:[[110,250],[170,200],[200,280],[260,170],[290,230],[330,270],[350,160],[400,200],[420,260],[250,330],[200,350]],l:[[0,1],[1,2],[1,3],[3,4],[2,4],[4,5],[3,6],[6,7],[7,8],[5,8],[2,9],[9,10],[4,7]]}};
const SNAME={aries:'ARIES',leo:'LEO',sagittarius:'SAGITTARIUS',taurus:'TAURUS',virgo:'VIRGO',capricorn:'CAPRICORN',gemini:'GEMINI',libra:'LIBRA',aquarius:'AQUARIUS'};
function candle(id,x,y,h,s){return `<div id="g${id}" class="glow" style="left:${x-300*s}px;top:${y-330*s}px;width:${600*s}px;height:${600*s}px;background:radial-gradient(circle,rgba(255,180,100,.5),rgba(255,130,70,.14) 40%,transparent 70%)"></div>
 <div style="position:absolute;left:${x-70*s}px;top:${y+h*s-14*s}px;width:${140*s}px;height:${34*s}px;border-radius:50%;background:radial-gradient(ellipse at 50% 30%,#f3d28f,#a9783a 60%,#4a2d12);box-shadow:0 18px 26px rgba(0,0,0,.7)"></div>
 <div style="position:absolute;left:${x-28*s}px;top:${y}px;width:${56*s}px;height:${h*s}px;border-radius:${10*s}px ${10*s}px 4px 4px;background:linear-gradient(90deg,#b99c7c,#fff1da 38%,#f4e1c3 60%,#a98a69)"></div>
 <div style="position:absolute;left:${x-28*s}px;top:${y-4*s}px;width:${56*s}px;height:${16*s}px;border-radius:50%;background:radial-gradient(ellipse,#ffe9c4,#e8cfa8)"></div>
 <div style="position:absolute;left:${x+10*s}px;top:${y+4*s}px;width:${9*s}px;height:${46*s}px;border-radius:0 0 ${6*s}px ${6*s}px;background:#fbead0"></div>
 <div style="position:absolute;left:${x-1.5*s}px;top:${y-12*s}px;width:${3*s}px;height:${12*s}px;background:#2a1a10"></div>
 <div id="f${id}" style="position:absolute;left:${x-13*s}px;top:${y-62*s}px;width:${26*s}px;height:${54*s}px;transform-origin:50% 100%;border-radius:50% 50% 50% 50%/65% 65% 35% 35%;background:radial-gradient(ellipse at 50% 78%,#fff 0,#ffe7a8 28%,#ff9d3d 65%,transparent 72%);filter:blur(.7px)"></div>`}
function sprout(x,y,s){return `<svg style="position:absolute;left:${x-90*s}px;top:${y-200*s}px;filter:drop-shadow(0 18px 16px rgba(0,0,0,.6))" width="${180*s}" height="${230*s}" viewBox="0 0 180 230">
 <defs><linearGradient id="pot" x1="0" x2="1"><stop offset="0" stop-color="#6b3a2a"/><stop offset=".45" stop-color="#b9714f"/><stop offset="1" stop-color="#5a2e22"/></linearGradient></defs>
 <path d="M40 150 L140 150 L128 222 L52 222Z" fill="url(#pot)"/><rect x="34" y="140" width="112" height="18" rx="4" fill="#c98560"/><ellipse cx="90" cy="142" rx="50" ry="6" fill="#3a2016"/>
 <path d="M90 142 C90 110 86 80 92 40" stroke="#8fae6a" stroke-width="5" fill="none"/><path d="M91 96 C60 92 44 70 46 52 C70 54 88 70 91 96Z" fill="#9dbd74"/><path d="M92 70 C116 64 132 42 130 24 C108 28 94 44 92 70Z" fill="#b4cf88"/>
 <path d="M91 96 C72 86 60 74 52 60 M92 70 C108 58 118 46 124 34" stroke="#6e8f4e" stroke-width="1.5" fill="none"/></svg>`}
// air: a quill standing in an ink bottle beside an unsent letter
function quill(x,y,s){return `<svg style="position:absolute;left:${x-130*s}px;top:${y-230*s}px;filter:drop-shadow(0 18px 16px rgba(0,0,0,.6))" width="${300*s}" height="${270*s}" viewBox="0 0 300 270">
 <defs><linearGradient id="inkb" x1="0" x2="1"><stop offset="0" stop-color="#2a1550"/><stop offset=".4" stop-color="#7a55b8"/><stop offset="1" stop-color="#1c0c38"/></linearGradient><linearGradient id="fth" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#cdb7e8"/><stop offset="1" stop-color="#fff6ea"/></linearGradient></defs>
 <path d="M118 214 L252 200 L286 246 L140 262Z" fill="#f0dcc0"/><path d="M118 214 L210 230 L252 200" fill="none" stroke="#c9a884" stroke-width="2"/><circle cx="208" cy="231" r="9" fill="#9b1f35"/>
 <path d="M94 176 Q110 96 190 18 Q214 4 210 34 Q196 110 106 168Z" fill="url(#fth)"/><path d="M84 196 Q112 112 200 22" fill="none" stroke="#a98fc9" stroke-width="2.5"/><path d="M128 124 l-8 -14 M150 94 l-7 -16 M140 110 l18 4 M164 78 l18 4" stroke="#b7a0d4" stroke-width="2"/>
 <path d="M52 200 Q52 188 66 186 L66 172 L102 172 L102 186 Q116 188 116 200 L116 244 Q116 252 106 252 L62 252 Q52 252 52 244Z" fill="url(#inkb)"/><rect x="62" y="166" width="44" height="10" rx="4" fill="#d9b36c"/><path d="M62 204 L62 240" stroke="#cdb0ff" stroke-width="4" opacity=".5" stroke-linecap="round"/></svg>`}
