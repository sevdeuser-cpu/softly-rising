"""L18 direction per narration segment -> direct.js (engine/format_lovecal.html).
Rule per segment: a day date -> wall calendar stamp · a 'Nth house' -> house wheel (Jupiter/Saturn) · a key emotional line -> quote balloon · else character shot.
Cast B (L14/L16). Backgrounds: real photos from assets/photos (copied into ../bg). Two halves of 2027, Scorpio revealed last."""
import json,re,os,shutil
ROOT='/home/user/softly-rising';V=ROOT+'/videos/L18_abundance_2027'
T=json.load(open(V+'/film/timeline.json'))['segments']
MON=['january','february','march','april','may','june','july','august','september','october','november','december']
ORD={'first':1,'second':2,'third':3,'fourth':4,'fifth':5,'sixth':6,'seventh':7,'eighth':8,'ninth':9,'tenth':10,'eleventh':11,'twelfth':12,'thirteenth':13,'fourteenth':14,'fifteenth':15,'sixteenth':16,'seventeenth':17,'eighteenth':18,'nineteenth':19,'twentieth':20,'thirtieth':30}
HOUSE={'second':2,'fourth':4,'fifth':5,'sixth':6,'seventh':7,'eighth':8,'ninth':9,'tenth':10,'eleventh':11,'twelfth':12}
MEAN={2:'resources · self-worth',4:'home · family · roots',5:'joy · creativity · play',6:'work · daily rhythm',7:'partners · one-on-one',8:'trust · shared resources',
      9:'travel · learning · belief',10:'career · visibility · your name',11:'friends · circle · wishes',12:'rest · endings'}
def day(w):
    w=w.lower().replace('-',' ').split()
    if not w: return None
    if w[0]=='twenty': return 20+ORD.get(w[1],0) if len(w)>1 and w[1] in ORD else 20
    return ORD.get(w[0])
def dated(text):   # only a real day date (month + ordinal) counts
    MC='|'.join(x.capitalize() for x in MON)
    for m in re.finditer(r'\b('+MC+r')\s+((?:twenty)[- ]\w+|\w+)',text):
        d=day(m.group(2))
        if d: return MON.index(m.group(1).lower()),d
    return None
def house(text):
    m=re.search(r'\b('+'|'.join(HOUSE)+r') house',text)
    if not m: return None
    pl='saturn' if 'Saturn' in text[:m.start()+40] and 'Jupiter' not in text[:m.start()] else 'jupiter'
    return HOUSE[m.group(1)],pl
def card(t,**k):return {'t':'card','text':t,**k}
def quote(t):return {'t':'quote','text':t}
SIGN={'ca':'cancer','le':'leo','li':'libra','ar':'aries','ta':'taurus','cp':'capricorn','vi':'virgo','sa':'sagittarius','ge':'gemini','aq':'aquarius','pi':'pisces','fi':'scorpio'}
QUOTE={'ca1':"What if it isn't enough?",'ca9':"This is worth something.",'le2':"Where did that spark go?",'le9':"Thank you.",'le13':"Now it comes back.",
 'li1':"When is it my turn?",'li9':"Of course.",'ar2':"Stopping felt like losing.",'ar9':"Slowly. But don't let go.",'ta2':"Let everything settle.",'ta9':"This is your comfort.",
 'cp1':"Later. Later. Later.",'cp9':"Accepting help is abundance too.",'vi2':"Something was closing.",'vi10':"The first step is enough.",'sa1':"Nobody sees any of this.",'sa9':"Being seen starts here.",
 'ge2':"This place is safe.",'ge9':"A corner that's only yours.",'aq2':"Who do I walk with?",'aq9':"I don't have to do this alone.",'pi2':"Let something stay in my hands.",'pi7':"Brick by brick.",
 'fi4':"Is it worth it?",'fi10':"No hiding. Walk in."}
# half the sign's chapter sits in (banner word)
RANK={'cancer':'FIRST HALF','leo':'TWO DOORS','libra':'FIRST HALF','aries':'FIRST HALF','taurus':'FIRST HALF','capricorn':'FIRST HALF',
      'virgo':'SECOND HALF','sagittarius':'SECOND HALF','gemini':'SECOND HALF','aquarius':'SECOND HALF','pisces':'SECOND HALF','scorpio':'TWICE'}
PH={'cancer':'l13_kitchen','leo':'rooftop_0','libra':'intro_1','aries':'fair_5','taurus':'l13_bedroom','capricorn':'l13_desk','virgo':'hourglass_3',
    'sagittarius':'train_5','gemini':'intro_4','aquarius':'rooftop_5','pisces':'intro_3','scorpio':'l13_stage','intro':'l13_roof','turn':'l13_street','close':'rooftop_3'}
os.makedirs(V+'/bg',exist_ok=True)
for k,f in PH.items(): shutil.copy(f'{ROOT}/assets/photos/{f}.jpg',f'{V}/bg/{k}.jpg')
SCENE={z:z for z in RANK}
D={};k=0
for g in T:
    i=g['id'];p=re.sub(r'\d+$','',i);t=g['text']
    if p not in SIGN: continue
    z=SIGN[p];pose=[2,4,1,5,3,6][k%6];k+=1;d={'poses':[[0,pose]]}
    dd,hh=dated(t),house(t)
    if dd:
        mi,dy=dd;d['shot']='prop';d['prop']={'t':'cal','m':mi,'d':dy,'stamp':MON[mi][:3].upper()+' '+str(dy),'from':max(0,mi-3)}
        if 'eclipse' in t: d['prop']['note']='solar eclipse'+(f' · {hh[0]}{dict([(1,"st"),(2,"nd"),(3,"rd")]).get(hh[0],"th")} house' if hh else '')
        elif 'Venus' in t: d['prop']['note']='Venus arrives'
        elif 'Mars' in t: d['prop']['note']='Mars arrives'
        elif 'Jupiter' in t: d['prop']['note']='Jupiter changes sign'
    elif hh:
        d['shot']='prop';d['prop']={'t':'house','n':hh[0],'p':hh[1],'sub':MEAN[hh[0]]}
    elif i in QUOTE:
        d['shot']='prop' if len(QUOTE[i])>18 else 'char';d['prop']=quote(QUOTE[i])
    else:
        d['shot']=['char','close'][k%2]
    D[i]=d
# hand-placed moments
D['le3']={'shot':'prop','poses':[[0,2]],'prop':{'t':'house','n':1,'p':'jupiter','sub':'in your own sign · once in 12 years'}}
D['vi4']={'shot':'prop','poses':[[0,5]],'prop':card('a new 12-year cycle',sub='the seeds of your next years')}
D['le7']['prop']=card('to be continued…',sub="Leo returns in the second half");D['le7']['shot']='prop'
D['le15']={'shot':'char','poses':[[0,3]],'cap':'almost…'}
NOSIGN={
 'in1':dict(shot='wide',plate=[[0,'intro'],[6.5,'turn']],prop={'t':'grid','pose':1}),
 'in2':dict(shot='wide',plate='living',prop=card('abundance',sub='sometimes it just means: enough',cx=1)),
 'in3':dict(shot='prop',sign='leo',poses=[[0,1]],plate='intro',prop={'t':'cal','m':6,'d':26,'stamp':'JUL 26','from':0,'note':'Jupiter: Leo → Virgo'}),
 'in4':dict(shot='wide',plate='station',prop=card('two halves',sub="whose door opens when",cx=1)),
 'in5':dict(shot='wide',plate='bakery',prop=card('Sun sign + rising sign',sub="listen for both",cx=1)),
 'a0':dict(shot='prop',sign='leo',poses=[[0,3]],plate='intro',prop={'t':'cal','m':3,'d':13,'stamp':'APR 13','from':0,'note':'Jupiter turns forward'}),
 'mid1':dict(shot='prop',sign='virgo',poses=[[0,5]],plate='turn',prop={'t':'cal','m':6,'d':26,'stamp':'JUL 26','from':3,'note':'the year turns'}),
 'mid2':dict(shot='wide',plate='turn',prop=card('loud → quiet',sub='Jupiter in Leo gives out loud · in Virgo, quietly',cx=1)),
 'mid3':dict(shot='wide',plate='turn',prop={'t':'like','text':'YOUR DOOR IS COMING'}),
 'fi1':dict(shot='wide',plate='close',prop={'t':'grid','pose':4}),
 'en1':dict(shot='wide',plate='close',prop=card('a door · a person · enough',cx=1)),
 'en2':dict(shot='wide',plate='close',prop=card('your sign + your month ↓',sub='come back when it arrives',cx=1)),
 'en3':dict(shot='wide',plate='close',prop={'t':'like','text':'NEXT: GROWING IN 2027'}),
 'en4':dict(shot='wide',plate='close',prop={'t':'grid','pose':5})}
D.update(NOSIGN)
D['fi2']={'shot':'char','poses':[[0,5]],'cap':'two doors'}
# variety: every prop gets its own entrance, and calendars / wheels / balloons rotate their inner animation (user: "animations all the same")
import random
rng=random.Random(18);last=-1;cnt={'cal':0,'house':0,'quote':0}
for g in T:
    v=D.get(g['id']);pr=v and v.get('prop')
    if not pr: continue
    e=rng.randrange(8)
    while e==last: e=rng.randrange(8)
    pr['enter']=last=e
    ty=pr['t']
    if ty=='cal': pr['cv']=[1,0,2,1,2,0][cnt['cal']%6];cnt['cal']+=1
    if ty=='house': pr['hv']=[1,2,0,2,1,0][cnt['house']%6];cnt['house']+=1
    if ty=='quote': pr['qv']=[1,2,0,2,0,1][cnt['quote']%6];cnt['quote']+=1
# rhythm: no shot held longer than ~5 s
_ALT={'char':'close','close':'char','prop':'propw','wide':'zoom','center':'prop'};_cur,_last,_k=None,0.0,0
for g in T:
    v=D.get(g['id'])
    if v is None: continue
    base=v.get('shot','char');alt=_ALT[base] if not ('prop' in v and base in ('char','close')) else 'prop'
    if base!=_cur:_cur,_last=base,g['start']
    step=lambda:(4.0,5.1,4.5)[_k%3];tt=_last+step()
    while tt<g['end']-1.0:
        tt=max(tt,g['start']+.6);nxt=alt if _cur==base else base
        v.setdefault('cuts',[]).append([round(tt-g['start'],2),nxt]);_cur,_last=nxt,tt;_k+=1;tt=_last+step()
miss=[g['id'] for g in T if g['id'] not in D]
out=("// L18 direction (engine/format_lovecal.html), generated by make_direct.py\nexport const RANK = "+json.dumps(RANK)+";\nexport const RAISED = {};\nexport const SCENE = "+json.dumps(SCENE)+
     ";\nexport const PRE = {\"fi\": \"scorpio\"};\nexport const PLATES = \"videos/L18_abundance_2027/bg\";\nexport const EXTRA = "+json.dumps(list(SIGN.values()))+";\nexport default "+json.dumps(D,ensure_ascii=False,indent=1)+";\n")
open(V+'/film/direct.js','w').write(out)
print(len(D),'segments; missing',miss)
for i,v in D.items():
    pr=v.get('prop',{})
    if pr.get('t') in('cal','house'): print(i,pr['t'],pr.get('stamp') or pr.get('n'),pr.get('note',''),pr.get('p',''))
