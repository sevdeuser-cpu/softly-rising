import re
s=open('engine/format_dinner.html',encoding='utf8').read()
def r(a,b,n=1):
    global s; assert s.count(a)>=1,a; s=s.replace(a,b)
r('width="1920" height="1080"','width="1080" height="1920"');r('const W=1920,H=1080','const W=1080,H=1920')
s=re.sub(r'function plan\(\)\{.*?\n(?=const stt=)','',s,flags=re.S);s=re.sub(r'function overlay\(t,st\)\{.*?\n(?=// cast B)','function overlay(t,st){FM.overlay(t,st)}\n',s,flags=re.S)
r("if(!SEG.a1)return;","");r("'/film.js'","'/short.js'");r("bust,B0:()=>B0}","bust,set:o=>{B0=o.B0;B1=o.B1;REW=[1e9,1e9+1];CUE=o.cue}}")
s=re.sub(r"\n  for\(const\[z,l\]of Object\.entries\(\{capricorn.*?1060\);",'',s)
r("plan();await film(d)","await film(d)");r("ss(SEG.vote.start,SEG.vote.start+.5,t)","0");r("ss(SEG.cancer.start-.2,SEG.cancer.start,st)","1")
s=re.sub(r"\n    if\(h\.z=='libra'\).*?\}\}\);","});",s);r("SEG.cancer.start-.12,a=ss(w('cancer','table')-.75,w('cancer','table')+.1,st)","-1,a=1");r("SEG.a1.start","1e9")
r('ss(B1+.9,B1+1.4,st)','ss(B1+.1,B1+.4,st)')
s=s.replace('// "Who is lying?" dinner film:','// Vertical (1080x1920) version of format_dinner.html, made by out/house/mkshort.py; the shots live in <video>/short.js.\n// "Who is lying?" dinner film:')
open('engine/format_dinner_short.html','w',encoding='utf8').write(s);print(len(s))
