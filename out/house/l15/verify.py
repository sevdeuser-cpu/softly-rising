import ephem,math
S='Ari Tau Gem Can Leo Vir Lib Sco Sag Cap Aqu Pis'.split()
def lon(b,d):
    o=b();o.compute(ephem.Date(d),epoch=ephem.Date(d));return math.degrees(ephem.Ecliptic(o,epoch=ephem.Date(d)).lon)%360
f=lambda x:f"{S[int(x//30)]} {x%30:.1f}"
D=ephem.Date
for n in 'Jupiter Saturn Uranus Neptune Pluto'.split():
    b=getattr(ephem,n);p=lon(b,D('2026/12/20'));pd=None;print(n,'31Dec26',f(lon(b,D('2026/12/31 21:00'))),'31Dec27',f(lon(b,D('2027/12/31'))))
    for i in range(1,376):
        d=D(D('2026/12/20')+i);x=lon(b,d);v=(x-p+180)%360-180
        if int(x//30)!=int(p//30):print('   burc degisimi',d,f(x))
        if pd is not None and v*pd<0:print('   yon',"geri" if v<0 else "ileri",d,f(x))
        p,pd=x,v
for n,a,b in(('Jupiter','2015/7/1','2016/10/1'),('Jupiter','2027/7/1','2028/9/30'),('Uranus','1941/1/1','1950/1/1'),('Uranus','2025/1/1','2034/1/1'),('Pluto','2023/1/1','2045/1/1'),('Saturn','2025/1/1','2028/12/1'),('Neptune','2025/1/1','2040/1/1')):
    B=getattr(ephem,n);d=D(a);p=lon(B,d);o=[]
    while d<D(b):
        d=D(d+1);x=lon(B,d)
        if int(x//30)!=int(p//30):o.append(str(d)[:9].strip()+'>'+f(x))
        p=x
    print(n,o)
d=D('2027/1/1')
while d<D('2028/1/1'):
    for fn,k in((ephem.next_new_moon,'YENI'),(ephem.next_full_moon,'DOLUN')):
        t=fn(d);m=ephem.Moon(t);print(k,t,f(lon(ephem.Moon,t)),'enlem %.2f'%math.degrees(ephem.Ecliptic(m,epoch=t).lat))
    d=D(ephem.next_new_moon(d)+1)
for t in('2026/12/24','2026/12/31 21:00'):print(t,'ay aydinlik %',round(ephem.Moon(D(t)).phase),f(lon(ephem.Moon,D(t))))
print('son dordun',ephem.next_last_quarter_moon(D('2026/12/24 03:00')))
# Luxor
g=ephem.Observer();g.lat,g.lon,g.elevation='25.687','32.640',80;g.pressure=0
tot=0;t0=D('2027/8/2 09:30')
for i in range(3600*2):
    g.date=t0+i*ephem.second;s,m=ephem.Sun(g),ephem.Moon(g)
    if ephem.separation(s,m)<m.radius-s.radius:
        tot or print('Luxor tam baslangic UTC',g.date);tot+=1
print('Luxor tutulma sn',tot)
