# L18 abundance 2027: verified sky (ephem, epoch=date). Houses = whole-sign from the Sun sign.
import ephem,math
S=['Aries','Taurus','Gemini','Cancer','Leo','Virgo','Libra','Scorpio','Sagittarius','Capricorn','Aquarius','Pisces']
def lon(B,d):B.compute(d,epoch=d);return math.degrees(ephem.Ecliptic(B,epoch=d).lon)
def si(B,d):return int(lon(B,d)//30)
def bis(f,a,b):
  fa=f(a)
  for _ in range(40):
    m=ephem.Date((a+b)/2)
    if f(m)==fa:a=m
    else:b=m
  return ephem.Date(b)
st,en=ephem.Date('2027/1/1'),ephem.Date('2028/1/1');F=lambda d:ephem.Date(d).datetime().strftime('%d %b')
P=[('Jupiter',ephem.Jupiter),('Saturn',ephem.Saturn),('Venus',ephem.Venus),('Mars',ephem.Mars),('Mercury',ephem.Mercury),('Uranus',ephem.Uranus),('Neptune',ephem.Neptune)]
for n,C in P:
  B=C();out=[f"start {S[si(B,st)]} {lon(B,st)%30:.1f}°"];d=st;s0=si(B,d);r0=None
  while d<en:
    nx=ephem.Date(d+0.25)
    if si(B,nx)!=s0:t=bis(lambda x:si(C(),x),d,nx);s0=si(B,nx);out.append(f"→{S[s0]} {F(t)}")
    a,b=lon(C(),d),lon(C(),nx);mv=((b-a+540)%360-180)<0
    if r0 is not None and mv!=r0:out.append(('Rx ' if mv else 'D ')+F(nx)+f" {S[si(C(),nx)]} {lon(C(),nx)%30:.1f}°")
    r0=mv;d=nx
  print(n,' | '.join(out))
for f,k in [(ephem.next_new_moon,'solar eclipse'),(ephem.next_full_moon,'lunar eclipse')]:
  d=st
  while True:
    d=f(d)
    if d>en:break
    m=ephem.Moon();m.compute(d,epoch=d);lat=math.degrees(ephem.Ecliptic(m,epoch=d).lat)
    if abs(lat)<1.6:print(k,F(d),S[si(ephem.Moon(),d)],f"{lon(ephem.Moon(),d)%30:.1f}°")
    d=ephem.Date(d+1)
print('\nJupiter house per sign (2nd=resources, 10th=career, 11th=gains, 6th=work, 8th=shared):')
J1,J2=4,5   # Leo until 26 Jul, Virgo after
for i,z in enumerate(S):print(f"{z:12} Jan-Jul: {(J1-i)%12+1:2}th · Jul-Dec: {(J2-i)%12+1:2}th · Saturn(Aries): {(0-i)%12+1:2}th")
