import ephem,math
S=['Aries','Taurus','Gemini','Cancer','Leo','Virgo','Libra','Scorpio','Sagittarius','Capricorn','Aquarius','Pisces']
def lon(B,d):B.compute(d,epoch=d);return math.degrees(ephem.Ecliptic(B,epoch=d).lon)
def si(B,d):return int(lon(B,d)//30)
def ingress(B,a,b):
  sa=si(B,a)
  for _ in range(40):
    m=ephem.Date((a+b)/2)
    if si(B,m)==sa:a=m
    else:b=m
  return ephem.Date(b)
start,end=ephem.Date('2027/1/1'),ephem.Date('2028/1/1')
ev={}
for name,B in [('Venus',ephem.Venus()),('Mars',ephem.Mars()),('Jupiter',ephem.Jupiter()),('Saturn',ephem.Saturn())]:
  d=start;segs=[];cur=si(B,d);t0=start
  while d<end:
    n=ephem.Date(d+0.5)
    if si(B,n)!=cur:t=ingress(B,d,n);segs.append((cur,t0,t));cur=si(B,n);t0=t
    d=n
  segs.append((cur,t0,end));ev[name]=segs
  print(name,'; '.join(f"{S[s]} {ephem.Date(a).datetime():%d %b %H:%M}" for s,a,b in segs))
V,J=ephem.Venus(),ephem.Jupiter();d=start;pd=None
while d<end:
  x=(lon(V,d)-lon(J,d)+540)%360-180
  if pd is not None and pd<0<=x and abs(x)<5:print('Venus-Jupiter conj',ephem.Date(d).datetime().strftime('%d %b %H:%M UTC'),S[si(V,d)],f"{lon(V,d)%30:.1f}°")
  pd=x;d=ephem.Date(d+1/24)
for f,k in [(ephem.next_new_moon,'solar'),(ephem.next_full_moon,'lunar')]:
  d=start
  while True:
    d=f(d)
    if d>end:break
    m=ephem.Moon();m.compute(d,epoch=d);lat=math.degrees(ephem.Ecliptic(m,epoch=d).lat)
    if abs(lat)<1.6:print(k,ephem.Date(d).datetime().strftime('%d %b %H:%M'),S[si(ephem.Moon(),d)],f"{lon(ephem.Moon(),d)%30:.1f}°",f"lat {lat:.2f}")
    d=ephem.Date(d+1)
print()
for i,z in enumerate(S):
  hits=[]
  for name in ev:
    for s,a,b in ev[name]:
      h=(s-i)%12+1
      if h in (1,5,7) and not (name in('Mars','Saturn') and h==1):
        hits.append(f"{name[:3]} {h}. {ephem.Date(a).datetime():%d %b}–{ephem.Date(b).datetime():%d %b}")
  print(f"{z:12}",' | '.join(hits))
