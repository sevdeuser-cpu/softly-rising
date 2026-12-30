"""L17 direction per narration segment -> direct.js (engine/format_lovecal.html).
Dates in the narration become calendar props automatically (month + day words -> wall calendar flips, circles the day, stamps it)."""
import json,re
T=json.load(open('/home/user/softly-rising/videos/L17_love_2027/film/timeline.json'))['segments']
MON=['january','february','march','april','may','june','july','august','september','october','november','december']
ORD={'first':1,'second':2,'third':3,'fourth':4,'fifth':5,'sixth':6,'seventh':7,'eighth':8,'ninth':9,'tenth':10,'eleventh':11,'twelfth':12,'thirteenth':13,'fourteenth':14,'fifteenth':15,'sixteenth':16,'seventeenth':17,'eighteenth':18,'nineteenth':19,'twentieth':20,'thirtieth':30}
def day(words):
    w=words.lower().replace('-',' ').split()
    if not w: return None
    if w[0]=='twenty': return 20+ORD.get(w[1],0) if len(w)>1 and w[1] in ORD else 20
    if w[0]=='thirty': return 30+ORD.get(w[1],0) if len(w)>1 and w[1] in ORD else 30
    return ORD.get(w[0])
def first_date(text):
    MC='|'.join(x.capitalize() for x in MON)
    m=re.search(r'\b('+MC+r')\s+((?:twenty|thirty)[- ]\w+|\w+)',text)
    if m:
        d=day(m.group(2));mi=MON.index(m.group(1).lower())
        if d: return mi,d
        return mi,None
    m=re.search(r'\b(early|mid|late)[- ]?('+MC+r')',text) or re.search(r'\b(?:in|is) ('+MC+r')',text)
    if m: return MON.index(m.group(m.lastindex).lower()),None
    m=re.search(r'\b(?:the )?(third|twenty[- ]seventh)\b',text,re.I)
    return None
def card(t,**k):return {'t':'card','text':t,**k}
def quote(t):return {'t':'quote','text':t}
SIGN={'le':'leo','vi':'virgo','ar':'aries','ca':'cancer','ge':'gemini','cp':'capricorn','sc':'scorpio','sa':'sagittarius','li':'libra','aq':'aquarius','ta':'taurus','pi':'pisces'}
# key line for segments without a date: a quote balloon or a lower-third caption
QUOTE={
 'le1':"Who keeps the light on for you?",'le3':"Who sat next to you when the light went out?",'le8':"You choose.",'le10':"Applause isn't love.",
 'vi1':"Before you're finished. And stays.",'vi3':"The tea made just right.",'vi7':"Not the list. The heart that wrote it.",'vi10':"Some people love the unfinished version.",
 'ar2':"Too fast. Too intense. Too much.",'ar6':"Stay after the chase.",'ar9':"Exactly this much.",
 'ca1':"Everyone's home.",'ca6':"Not a burden. Real.",'ge1':"Who hears what's really inside?",'ge6':"I want to stay with you.",
 'cp2':"Quiet isn't cold.",'cp6':"Let someone carry you.",'sc2':"Chosen once. Without a test.",'sc6':"Don't test. Just stay.",
 'sa1':"Afraid love will shrink your life.",'sa6':"A second passport.",'li2':"What do I want?",'li3':"Is this real?",'li7':"This is what I want.",
 'aq2':"Friend first.",'aq7':"One notch is enough.",'ta1':"I'll know when I know.",'ta3':"Who does it back?",'ta9':"Loved with their hands.",
 'pi2':"As they could be.",'pi3':"Do I feel too much?",'pi8':"Fall slowly.",'pi9':"As who you are.",
}
RANK={'leo':6,'virgo':5,'aries':4,'aquarius':3,'taurus':2,'pisces':1,'cancer':'SLOW BURN','gemini':'SLOW BURN','capricorn':'SLOW BURN','scorpio':'SLOW BURN','sagittarius':'SLOW BURN','libra':'THE TWIST'}
SCENE={'leo':'rooftop','virgo':'bookshop','aries':'fair','aquarius':'onair','taurus':'garden','pisces':'dock','libra':'hourglass','cancer':'train','gemini':'train','capricorn':'train','scorpio':'train','sagittarius':'train'}
D={}
k=0
for g in T:
    i=g['id'];p=re.sub(r'\d+$','',i);t=g['text']
    if p in SIGN:
        z=SIGN[p];pose=[2,4,1,5,3,6][k%6];k+=1;d={'poses':[[0,pose]]}
        fd=first_date(t)
        if fd:
            mi,dd=fd;stamp=(MON[mi][:3].upper()+(' '+str(dd) if dd else ''))
            d['shot']='prop';d['prop']={'t':'cal','m':mi,'d':dd,'stamp':stamp,'from':max(0,mi-3)}
        elif i in QUOTE:
            d['shot']='prop' if len(QUOTE[i])>18 else 'char';d['prop']=quote(QUOTE[i])
        else:
            d['shot']=['char','close'][k%2]
        D[i]=d
# hand-placed moments
D['pi8']={'shot':'prop','poses':[[0,6]],'prop':quote('Fall slowly.')}
D['li3']={'shot':'prop','poses':[[0,3]],'prop':{'t':'cal','m':-1,'stamp':'SATURN','note':'in your partner house'}}
D['vi6']['prop']['note']='Venus + Jupiter';D['ta7']['prop']['note']='Venus + Jupiter';D['pi7']['prop']['note']='Venus + Jupiter'
for i,r in {'le6':['gemini','Ooh.','eclipse'],'vi6':['libra','In Virgo?!','meet'],'ar4':['sagittarius','Finally.','magnetic'],'ta7':['cancer','Save the date.','sweetest'],
            'pi7':['scorpio','...Fine.','luckiest'],'aq4':['aries','Faster!','moving'],'sc5':['virgo','Noted.','week'],'ge5':['taurus','About time.','answer']}.items():
    if i in D: D[i]['react']=r
NOSIGN={'in1':dict(shot='char',flash=[[0,'libra'],[1.4,'leo'],[1.6,'virgo'],[1.8,'aries'],[2.0,'aquarius'],[2.2,'taurus'],[2.4,'pisces'],[2.6,'cancer'],[2.8,'gemini'],[3.0,'capricorn'],[3.2,'scorpio'],[3.4,'sagittarius'],['answer','libra']],
          fpose={'libra':3,'leo':2,'virgo':5,'aries':2,'aquarius':4,'taurus':3,'pisces':3,'cancer':4,'gemini':6,'capricorn':2,'scorpio':1,'sagittarius':5},cap="libra isn't #1?",capAt='why'),
 'in2':dict(shot='wide',prop={'t':'grid'}),
 'in3':dict(shot='wide',prop={'t':'grid','signs':['cancer','gemini','capricorn','scorpio','sagittarius','libra'],'pose':4}),
 'in4':dict(shot='prop',sign='libra',poses=[[0,3]],prop=card('Sun sign + rising sign',sub='the rising sign is the face people meet first')),
 'in5':dict(shot='prop',sign='pisces',poses=[[0,3]],prop={'t':'cal','m':7,'d':26,'stamp':'YOUR DATE','from':0}),
 'lk1':dict(shot='wide',plate='station',prop={'t':'grid','signs':['cancer','gemini','capricorn','scorpio','sagittarius','libra'],'pose':6}),
 'lk2':dict(shot='wide',plate='street',prop={'t':'like','text':'WAITING FOR YOUR SIGN?'}),
 'sb1':dict(shot='wide',plate=[[0,'roof'],[6.5,'restaurant'],[12.5,'bakery']],prop=card('slow burn',sub="love arrives deep, not loud")),
 'cm1':dict(shot='wide',plate='living',prop=card("what's your fated month in love?",sub='your sign + your month ↓')),
 'en1':dict(shot='wide',prop={'t':'grid','pose':4}),'en2':dict(shot='wide',prop=card('your sign + your date ↓',sub='come back when it arrives')),
 'en3':dict(shot='wide',prop={'t':'like','text':'NEXT: ABUNDANCE 2027'}),'en4':dict(shot='wide',prop={'t':'grid','pose':1})}
D.update(NOSIGN)
# rhythm: no shot held longer than ~5 s (same rule as L16)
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
out="// L17 direction (engine/format_lovecal.html), generated by make_direct.py\nexport const RANK = "+json.dumps(RANK)+";\nexport const RAISED = {};\nexport const SCENE = "+json.dumps(SCENE)+";\nexport const CAST = \"videos/L13_january_2027/lit\";\nexport const CASTN = 5;\nexport const POSEMAP = {\"aries\": [1, 5, 3, 4, 2, 5], \"taurus\": [1, 5, 3, 4, 2, 5], \"gemini\": [1, 5, 3, 4, 2, 5], \"cancer\": [1, 5, 3, 4, 2, 5], \"leo\": [1, 5, 3, 4, 1, 3], \"virgo\": [1, 5, 3, 4, 1, 3], \"libra\": [1, 5, 3, 4, 2, 5], \"scorpio\": [1, 5, 3, 4, 2, 5], \"sagittarius\": [1, 5, 3, 4, 2, 5], \"capricorn\": [1, 5, 3, 4, 1, 3], \"aquarius\": [1, 5, 3, 4, 2, 5], \"pisces\": [1, 5, 3, 4, 1, 3]};\nexport const CASTSCALE = 0.88;\nexport const PLATES = \"videos/L17_love_2027/bg\";\nexport const EXTRA = "+json.dumps(list(SIGN.values()))+";\nexport default "+json.dumps(D,ensure_ascii=False,indent=1)+";\n"
open('/home/user/softly-rising/videos/L17_love_2027/film/direct.js','w').write(out)
print(len(D),'segments;',sum(1 for v in D.values() if v.get('prop',{}).get('t')=='cal'),'calendar stamps')
for i,v in D.items():
    if v.get('prop',{}).get('t')=='cal': print(i,v['prop'].get('stamp'))
