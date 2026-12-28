import json,re
G='#c9f2c0'
def card(t,**k):return {'t':'card','text':t,**k}
def green(t):return card('GREEN FLAG: '+t,fill=G)
def chat(title,*m):return {'t':'chat','title':title,'msgs':[list(x) for x in m]}
def bars(title,*r):return {'t':'bars','title':title,'rows':[list(x) for x in r]}
def vs(*s):return {'t':'versus','sides':[list(x) for x in s]}
def quote(t):return {'t':'quote','text':t}
D={}
# ---- intro / twist / likes / end (no sign) ----
ALL=None
D.update({
 'in1':dict(shot='char',flash=[[0,'aries'],[.22,'taurus'],[.44,'gemini'],[.66,'cancer'],[.88,'leo'],[1.1,'virgo'],[1.32,'libra'],[1.54,'scorpio'],[1.76,'sagittarius'],[1.98,'aquarius'],[2.2,'capricorn'],[2.42,'pisces']],
   fpose={'aries':2,'taurus':3,'gemini':6,'cancer':4,'leo':2,'virgo':5,'libra':3,'scorpio':1,'sagittarius':5,'aquarius':4,'capricorn':2,'pisces':3},
   burst=[['red','RED FLAG!',1350,300]],punch=['red']),
 'in2':dict(shot='prop',flash=[[0,'aries'],['run','sagittarius'],['costs','cancer']],fpose={'aries':4,'sagittarius':5,'cancer':4},
   prop=card('not a crime.'),propTo='reason',react=[['leo','Phew.','crime'],['virgo','Noted.','costs']],cap='the one thing that costs the most',capAt='costs'),
 'in3':dict(shot='wide',prop={'t':'grid'},punch=['twelve']),
 'in4':dict(shot='prop',sign='virgo',poses=[[0,5]],prop=card('RED FLAG METER: 0 to 10',sub='more flags = it costs more'),react=['taurus','Ten?!','light']),
 'in5':dict(shot='close',sign='scorpio',poses=[[0,1]],burst=[['three','x3',1350,330]],punch=['three'],react=['gemini','Only one?','one']),
 'in6':dict(shot='prop',sign='libra',poses=[[0,3]],prop=card('Sun sign + rising sign',sub='the rising sign is the one people meet first')),
 'in7':dict(shot='prop',flash=[[0,'taurus'],['long','pisces'],['hard','capricorn']],fpose={'taurus':4,'pisces':3,'capricorn':2},
   prop=card('quiet? long? hidden?',sub='how I scored every sign')),
 'in8':dict(shot='char',sign='sagittarius',poses=[[0,5]],cap='the lightest flag first',capAt='lightest'),
 'lk1':dict(shot='wide',prop={'t':'like','text':'SOUNDED LIKE SOMEONE?'}),'lk2':dict(shot='wide',prop={'t':'like','text':'THREE FLAGS: STILL AHEAD'}),
 'tw1':dict(shot='wide',prop={'t':'grid','signs':['cancer','taurus','pisces','scorpio']}),
 'tw2':dict(shot='wide',prop={'t':'grid','signs':['cancer','taurus','pisces','scorpio'],'pose':4}),
 'tw3':dict(shot='wide',prop=card('loving too much',cx=1,sub='can be a red flag too'),punch=['much']),
 'cm1':dict(shot='wide',prop=card('is your score fair? give it your own number',cx=1)),
 'lk3':dict(shot='wide',prop={'t':'like','text':'TWO LEFT'}),'lk4':dict(shot='wide',prop={'t':'like','text':'WHO IS #1?'}),
 'en1':dict(shot='wide',prop={'t':'grid','pose':4}),'en2':dict(shot='wide',prop=card('your sign + your own number ↓',cx=1)),
 'en3':dict(shot='wide',prop={'t':'like','text':'THE SOFTLY RISING'}),'en4':dict(shot='wide',prop=card('next: who wins in love in 2027',cx=1)),
})
# ---- #12 Sagittarius (airport) ----
D.update({
 'sa1':dict(shot='char',poses=[[0,1]],prop=quote("Let's do something this weekend.")),
 'sa2':dict(shot='prop',poses=[[0,5]],cap='somewhere else',capAt='somewhere',burst=[['another','BYE!',900,300]],punch=['another']),
 'sa3':dict(shot='close',poses=[[0,3]]),
 'sa4':dict(shot='prop',poses=[[0,2]],prop=chat('Sagittarius',['<','dinner on saturday?',0],['>','yes!!','commitment'],['>','wait… i\'m in lisbon','honest']),react=['gemini','lol','joke']),
 'sa5':dict(shot='prop',poses=[[0,6]],meter=3),
 'sa6':dict(shot='close',poses=[[0,4]]),
 'sa7':dict(shot='char',poses=[[0,2]],cap='a bigger life, not a smaller one',capAt='bigger'),
 'sa8':dict(shot='prop',poses=[[0,1]],prop=green('never lies to keep you comfortable'),react=['aries','Fair.','comfortable']),
 # ---- #11 Gemini (phones) ----
 'ge1':dict(shot='char',poses=[[0,4]],act=[[0,1]],prop=card('how do they REALLY feel?')),
 'ge2':dict(shot='prop',poses=[[0,2]],act=[['tuesday',2],['thursday',3]],prop=vs(['Tuesday','warm','tuesday'],['Thursday','air','thursday'])),
 'ge3':dict(shot='char',poses=[[0,6]],burst=[['joke','HAHA',900,300]],react=['virgo','Classic.','joke']),
 'ge4':dict(shot='prop',poses=[[0,5]],prop=green('no long night feels long with them')),
 'ge5':dict(shot='close',poses=[[0,4]],cap='a mind that never sits still',capAt='mind'),
 'ge6':dict(shot='prop',poses=[[0,3]],meter=4),
 'ge7':dict(shot='char',poses=[[0,1]],prop=chat('Gemini',['<','how do you feel about us?',0],['>','haha','wait'],['>','ok. honestly? i really like you.','usually'])),
})
# ---- #10 Aries (door) ----
D.update({
 'ar1':dict(shot='char',poses=[[0,3]],door=[[0,.9]],propAt='just',prop=quote("I'm not mad. I'm just… done talking about it."),mark=['mad','>.3'],punch=['done']),
 'ar2':dict(shot='prop',poses=[[0,1],['walks',2]],door=[['walks',0]],burst=[['walks','SLAM!',900,330]],punch=['walks'],prop={'t':'match'},propTo='>1',cap='starts the fire, skips the smoke',capAt='starts'),
 'ar3':dict(shot='prop',poses=[[0,2],['lose',5]],punch=['anger'],prop=bars('Aries speed',['anger',.95,'anger'],['decide',.8,'decide'],['interest',.7,'lose']),react=[['gemini','Same.','decide'],['leo','Relatable.','chase']]),
 'ar4':dict(shot='char',poses=[[0,3],['win',4]],prop=vs(['Love','wait','love'],['Aries','win','aries']),propAt='love',cuts=[['love','prop']],react=['taurus','Patience?','wait'],burst=[['win','WIN!',1500,260]]),
 'ar5':dict(shot='prop',poses=[[0,4]],meter=5,punch=['five']),
 'ar6':dict(shot='close',poses=[[0,6]],door=[['hesitate',.25]],cap='hesitate = left behind',capAt='hesitate'),
 'ar7':dict(shot='char',poses=[[0,6],['slow',1]],door=[['slow',.95]],prop=chat('Aries',['<','can we slow down?',0],['>','…','slow'],['>','ok. slowing down.','they']),react=['cancer','aww','they']),
})
# ---- #9 Leo (stage) ----
D.update({
 'le1':dict(shot='char',poses=[[0,2]],act=[[0,1]],burst=[['impossible','✨ WOW',900,280]]),
 'le2':dict(shot='prop',poses=[[0,5]],cap='the light has to come back',capAt='light'),
 'le3':dict(shot='prop',poses=[[0,1],['pride',3]],prop=card('SORRY? never first.',propAt=0),propAt='fight',react=['libra','Oof.','sorry']),
 'le4':dict(shot='prop',poses=[[0,1]],meter=5),
 'le5':dict(shot='close',poses=[[0,4]],act=[['quietly',0]]),
 'le6':dict(shot='prop',poses=[[0,6]],act=[[0,1]],prop=green("defends you in rooms you're not in")),
})
# ---- #8 Libra (doors) ----
D.update({
 'li1':dict(shot='char',poses=[[0,1]],prop=quote('Whatever you want is fine.')),
 'li2':dict(shot='char',poses=[[0,2]],react=['scorpio','Are you sure?',0]),
 'li3':dict(shot='close',poses=[[0,6]]),
 'li4':dict(shot='char',poses=[[0,5]],burst=[['not','NOT SURE',900,300]],punch=['not']),
 'li5':dict(shot='prop',poses=[[0,3]],prop=bars('Libra says yes to',['everyone',.95,'people'],['maybe',.7,'maybe'],['themselves',.12,'decisions'])),
 'li6':dict(shot='close',poses=[[0,4]],react=['pisces','Me too.','relationship']),
 'li7':dict(shot='char',poses=[[0,6]],cap='love is their home language',capAt='love'),
 'li8':dict(shot='prop',poses=[[0,1]],meter=6),
 'li9':dict(shot='prop',poses=[[0,6]],prop=green('makes you feel chosen')),
})
# ---- #7 Capricorn (office) ----
D.update({
 'cp1':dict(shot='prop',poses=[[0,1]],prop=card('ANNIVERSARY · 15 min',sub='between two meetings')),
 'cp2':dict(shot='char',poses=[[0,3]],cap='love as a responsibility',capAt='responsibility'),
 'cp3':dict(shot='prop',poses=[[0,1]],prop=chat('Capricorn',['<','miss you',0],['>','k','short'],['>','after 9?','emotions'])),
 'cp4':dict(shot='close',poses=[[0,2]]),
 'cp5':dict(shot='prop',poses=[[0,4]],prop=bars('How Capricorn loves',['shows up',.9,'show'],['fixes',.85,'fix'],['provides',.95,'provide'],['just is there',.15,'forget'])),
 'cp6':dict(shot='prop',poses=[[0,5]],meter=6),
 'cp7':dict(shot='prop',poses=[[0,4]],prop=green('a promise is a promise'),react=['taurus','Respect.','promise']),
})
# ---- #6 Aquarius (observatory) ----
D.update({
 'aq1':dict(shot='char',poses=[[0,1]],burst=[['week','BRB',900,300]]),
 'aq2':dict(shot='prop',poses=[[0,3]],prop=vs(['Monday','close','close'],['Tuesday','gone','unreachable'])),
 'aq3':dict(shot='prop',poses=[[0,4]],prop=card('you: a feeling. them: a theory.'),react=['cancer','I asked for a hug.','theory']),
 'aq4':dict(shot='prop',poses=[[0,5]],meter=7),
 'aq5':dict(shot='close',poses=[[0,6]],cap='needing someone ≠ losing yourself',capAt='needing'),
 'aq6':dict(shot='prop',poses=[[0,2]],prop=green('never tries to change you')),
})
# ---- #5 Virgo (desk) ----
D.update({
 'vi1':dict(shot='char',poses=[[0,6]],act=[['late',.17],['forgot',.34],['voice',.5]]),
 'vi2':dict(shot='char',poses=[[0,1]],cap='love as correction',capAt='correction'),
 'vi3':dict(shot='prop',poses=[[0,2]],act=[['should',.67],['overthinking',1]],prop=chat('Virgo',['>','you should…',0],['>',"why didn't you…",'why'],['>','2:07 am: about what you said at dinner','overthinking'])),
 'vi4':dict(shot='prop',poses=[[0,3]],meter=7),
 'vi5':dict(shot='close',poses=[[0,5]],cap='care can sound like criticism',capAt='care'),
 'vi6':dict(shot='prop',poses=[[0,4]],prop=green('at your door with the right medicine')),
})
# ---- #4 Cancer (table) ----
D.update({
 'ca1':dict(shot='char',poses=[[0,3]],act=[[0,0]]),
 'ca2':dict(shot='prop',poses=[[0,4]],prop=quote("I'm fine."),act=[['except',.34]]),
 'ca3':dict(shot='prop',poses=[[0,1]],prop=bars('Cancer weather',['moods',.85,'moods'],['holding on',.95,'holding'],['quiet guilt',.8,'guilt'])),
 'ca4':dict(shot='prop',poses=[[0,6]],meter=8,act=[[0,.67]]),
 'ca5':dict(shot='close',poses=[[0,2]]),
 'ca6':dict(shot='prop',poses=[[0,4]],act=[['home',0]],prop=green('loved by Cancer = coming home'),react=['pisces','aww','staying']),
})
# ---- #3 Taurus (kitchen) ----
D.update({
 'ta1':dict(shot='char',poses=[[0,3]],prop=quote("I'm not upset.")),
 'ta2':dict(shot='prop',poses=[[0,5]],prop=card('MEMORY: 2 years',sub='word for word'),react=['gemini','Scary.','remember']),
 'ta3':dict(shot='char',poses=[[0,1]],cap='loyal, steady, unmovable',capAt='loyal'),
 'ta4':dict(shot='prop',poses=[[0,3]],prop=bars('Taurus holds on to',['people',.9,'people'],['routines',.95,'routines'],['grudges',.85,'grudges'])),
 'ta5':dict(shot='prop',poses=[[0,5]],meter=8),
 'ta6':dict(shot='close',poses=[[0,6]]),
 'ta7':dict(shot='prop',poses=[[0,4]],prop=green('chooses you on the bad days too'),react=['cancer','♥','every']),
})
# ---- #2 Pisces (rain) ----
D.update({
 'pi1':dict(shot='prop',poses=[[0,1]],prop=card('who you are ✕  who you could be ♥')),
 'pi2':dict(shot='prop',poses=[[0,6]],prop=bars('Pisces in love',['idealizing',.95,'idealizing'],['rescuing',.9,'rescuing'],['staying too long',.85,'staying'])),
 'pi3':dict(shot='char',poses=[[0,2],['disappear',5]],burst=[['disappear','POOF',900,300]],punch=['disappear']),
 'pi4':dict(shot='prop',poses=[[0,5]],meter=9),
 'pi5':dict(shot='close',poses=[[0,4]],cap='love needs a shore',capAt='shore'),
 'pi6':dict(shot='prop',poses=[[0,3]],prop=green('understands you without words'),react=['libra','Same.','words']),
})
# ---- #1 Scorpio (noir) ----
D.update({
 'sc1':dict(shot='close',poses=[[0,1]],punch=['scorpio']),
 'sc2':dict(shot='char',poses=[[0,4]],react=['aries','Obviously.',0]),
 'sc3':dict(shot='prop',poses=[[0,5]],prop=card('FLAG 1: JEALOUSY',sub='quiet, not loud'),cap='a like they noticed',capAt='like'),
 'sc4':dict(shot='prop',poses=[[0,2]],prop=card('FLAG 2: SECRECY',sub='learns everything, shows nothing')),
 'sc5':dict(shot='close',poses=[[0,2]],react=['libra','Uh oh.','stay']),
 'sc6':dict(shot='prop',poses=[[0,3]],prop=card('FLAG 3: SILENT PUNISHMENT',sub='cold, and they remember'),punch=['cold']),
 'sc7':dict(shot='prop',poses=[[0,1]],meter=10,burst=[['three','3 FLAGS',900,280]]),
 'sc8':dict(shot='prop',poses=[[0,2]],prop=vs(['Venus','uneasy','venus'],['Mars','home','mars'])),
 'sc9':dict(shot='close',poses=[[0,6]],cap='they want to trust completely',capAt='trust'),
 'sc10':dict(shot='prop',poses=[[0,4]],prop=green("the most loyal person you'll ever meet")),
})
# fix: card() accepted a stray propAt kwarg above
for v in D.values():
    if 'prop' in v and isinstance(v['prop'],dict): v['prop'].pop('propAt',None)

# rhythm (§0b madde 2): no shot held longer than ~5 s -> in-segment cuts (seconds from segment start)
import json as _j
_S=_j.load(open('/home/user/softly-rising/videos/L16_red_flags/film/timeline.json'))['segments']
_ALT={'char':'close','close':'char','prop':'propw','wide':'zoom','center':'prop'}
_cur,_last,_k=None,0.0,0
for g in _S:
    v=D.get(g['id'])
    if v is None: continue
    base=v.get('shot','char')
    _alt=_ALT[base] if not ('prop' in v and base in ('char','close')) else 'prop'
    if v.get('cuts'):
        import re as _re
        k,sh=v['cuts'][-1]
        tw=next((w['t'] for w in g['words'] if _re.sub(r"[^a-z0-9']","",w['w'].lower()).startswith(k.lower())),g['start']) if isinstance(k,str) else g['start']+k
        _cur,_last=sh,tw; continue
    if base!=_cur: _cur,_last=base,g['start']
    step=lambda:(4.0,5.1,4.5)[_k%3]
    t=_last+step()
    while t<g['end']-1.0:
        t=max(t,g['start']+.6)
        nxt=_alt if _cur==base else base
        v.setdefault('cuts',[]).append([round(t-g['start'],2),nxt]); _cur,_last=nxt,t; _k+=1
        t=_last+step()

out="""// L16 direction per narration segment (pop-art comic engine engine/format_redflag.html), generated by make_direct.py.
// poses [[when, 1-6]] · shot wide|char|close|prop|center · cuts · prop {t: card|quote|chat|bars|versus|match|grid|like} propAt/propTo
// cap/capAt · react [sign,text,when] or list · meter n · act [[when,v]] scene animation · door (aries) · burst [[when,TEXT,x,y]] · punch [when] · mark [from,to]
export const RANK = { sagittarius: 12, gemini: 11, aries: 10, leo: 9, libra: 8, capricorn: 7, aquarius: 6, virgo: 5, cancer: 4, taurus: 3, pisces: 2, scorpio: 1 };
export const RAISED = {};
export const SCENE = { aries: 'door', taurus: 'kitchen', gemini: 'phones', cancer: 'table', leo: 'stage', virgo: 'desk', libra: 'doors', scorpio: 'noir', sagittarius: 'airport', capricorn: 'office', aquarius: 'observatory', pisces: 'rain' };
export const EXTRA = ['aries','taurus','gemini','cancer','leo','virgo','libra','scorpio','sagittarius','capricorn','aquarius','pisces'];
export default """+json.dumps(D,ensure_ascii=False,indent=1)+";\n"
open('/home/user/softly-rising/videos/L16_red_flags/film/direct.js','w').write(out)
print(len(D),'segments directed')
