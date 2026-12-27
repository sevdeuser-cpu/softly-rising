"""English narration of L16 -> script.json. id | pause before (s) | text"""
import json, os
S = """
in1|.6|Every sign has a red flag in love.
in2|0|Not a crime. Not a reason to run. Just the one thing that costs you the most when you love them.
in3|.3|Tonight, all twelve are in this room, and each one gets a score.
in4|0|Ten small flags. The more that light up, the more that habit hurts the person loving them.
in5|.6|And one sign didn't come with one flag. They came with three.
in6|.4|Listen for your Sun sign, and if you know it, your rising sign too. That's the one people meet first.
in7|.3|Here's how I scored it: how quietly it hurts, how long it lasts, and how hard it is for them to see it in themselves.
in8|.2|We start with the lightest flag in the room.
sa1|1.2|Let's do something this weekend.
sa2|.2|And then the weekend comes, and Sagittarius is somewhere else. Maybe another city.
sa3|.3|The red flag is the exit they keep open.
sa4|0|Plans change at the last minute. Commitment talk gets a joke. And when they're honest, they're honest enough to sting.
sa5|.5|Red flag level: three out of ten. It's loud, but it's rarely cruel.
sa6|.3|Because the wound under it is simple: Sagittarius is scared that love means a smaller life.
sa7|0|Show them it can mean a bigger one, and they stop packing.
sa8|.3|And the green flag? They'll never lie to you to keep you comfortable.
ge1|1.2|Have you ever had a whole conversation with Gemini and still not known how they feel?
ge2|.3|That's the flag. Mixed signals. Warm on Tuesday, light as air on Thursday.
ge3|0|And when the talk gets deep, they reach for a joke.
ge4|.4|The green flag first, this time: nobody makes a long night feel shorter. Nobody remembers the funny thing you said in March.
ge5|.3|Underneath, Gemini is a mind that never sits still, so being pinned to one feeling feels like losing the others.
ge6|.5|Four out of ten. Confusing, yes. Cold, almost never.
ge7|.2|Ask them a direct question, and wait. They usually answer the second time.
ar1|1.2|I'm not mad. I'm just, done talking about it.
ar2|.4|Aries is the sign that starts a fire and walks out before the smoke.
ar3|0|The red flag is speed. Speed to anger, speed to decide, and sometimes, speed to lose interest once the chase is over.
ar4|.3|Astrologers will tell you Venus, the planet of love, is uncomfortable in Aries. Love wants to wait. Aries wants to win.
ar5|.5|Five out of ten. The temper is quick, but so is the forgiveness. They don't keep a list.
ar6|.3|What's under it? Aries learned early that if you hesitate, you get left behind.
ar7|0|Slow down with them, and they'll slow down with you.
le1|1.2|Leo loves like a stage light. Warm, generous, impossible to miss.
le2|.3|And the flag is that the light has to come back.
le3|0|Leo needs to be noticed, chosen, said out loud. And when there's a fight, pride stands at the door: they will rarely be the first to say sorry.
le4|.5|Red flag level: five out of ten. Not because it's small, but because it's honest. You always know where you stand.
le5|.3|The wound is that being loved quietly has never felt like being loved at all.
le6|0|The green flag: nobody will defend you louder in a room you're not in.
lk1|1.0|If one of these already sounded like someone you know, tap like, so this finds the person who needs it.
lk2|0|And subscribe, because the sign with three flags is still waiting at the end.
li1|1.0|Whatever you want is fine.
li2|.2|Are you sure?
li3|.2|I'm sure.
li4|.4|They are not sure.
li5|.3|Libra's red flag is that they keep the peace by losing themselves. People pleasing, a yes that means maybe, decisions that drift for weeks.
li6|.2|And the hardest part: some Libras would rather be in the wrong relationship than in no relationship.
li7|.3|Venus rules Libra, so love is their home language. That's exactly why being alone feels like silence in a house they built for two.
li8|.5|Six out of ten. Sweet on the surface, heavy underneath.
li9|.3|The green flag: no one makes you feel more chosen. Ask them what they want, then let them take their time.
cp1|1.2|Capricorn will remember your anniversary. It's in the calendar, between two meetings.
cp2|.3|That's the flag: love that feels like a responsibility instead of a feeling.
cp3|0|Long hours, short texts, and emotions saved for later, which never quite comes.
cp4|.3|But Capricorn grew up believing you're only worth keeping if you're useful.
cp5|0|So they show up, they fix, they provide, and they forget to just, be there.
cp6|.5|Six out of ten. Quiet distance hurts more slowly, but it hurts.
cp7|.3|The green flag is the biggest one on this list: when Capricorn promises, it's a promise. Ten years from now, they'll still be keeping it.
aq1|1.2|Aquarius loves you. They just need a minute. Or a week.
aq2|.3|The red flag is hot and cold. Close one day, unreachable the next.
aq3|0|And when you bring them a feeling, they bring you a theory about the feeling.
aq4|.5|Seven out of ten, because the distance looks calm, and calm is hard to argue with.
aq5|.3|Underneath, Aquarius is afraid that needing someone means losing who they are. Give them room, and they come back closer than before.
aq6|.2|And the green flag: they will never try to change you. With Aquarius, you get to stay exactly yourself.
vi1|1.2|Virgo noticed. The late reply, the thing you forgot, the way your voice changed on the phone. They notice everything.
vi2|.3|And here's the flag: love that comes out as correction.
vi3|0|You should. Why didn't you. Overthinking at two in the morning about one sentence you said at dinner.
vi4|.5|Red flag level: seven. Not because Virgo is unkind, but because it lands every day, a little at a time.
vi5|.3|Traditional astrology says Venus is at its weakest in Virgo. Love here doesn't come out as poetry. It comes out as care, and care can sound like criticism.
vi6|.3|The green flag: when you're sick, Virgo is already at your door with the right medicine.
tw1|1.4|Before we go on, look at who's still left. Cancer. Taurus. Pisces. Scorpio.
tw2|.4|The gentlest signs in the zodiac are all near the top. And one of them is the sign where Venus, the planet of love itself, is at its strongest.
tw3|.5|Because sometimes the biggest red flag isn't loving too little. It's loving too much.
cm1|.8|Quick, before the top four: is your sign's score fair so far? Too high, too low? Give it your own number in the comments.
ca1|2.2|Cancer won't tell you they're hurt.
ca2|.2|They'll tell you they're fine, and then make dinner for everyone except you.
ca3|.4|That's the flag: the shell. Moods that change like tides, holding on too tight, and a quiet guilt you can feel without a single word being said.
ca4|.5|Eight out of ten. Because passive hurt is hard to answer. You can't fix what no one names.
ca5|.3|Underneath, Cancer is terrified of being left, so they hold everything, people included.
ca6|.3|The green flag: being loved by Cancer feels like coming home. Just say, I'm staying, out loud. They need to hear it more than you think.
ta1|1.2|I'm not upset.
ta2|.6|Two years later, they still remember exactly what you said.
ta3|.3|Taurus is loyal, steady, and almost impossible to move. That's the red flag.
ta4|0|Stubbornness that turns a small fight into a wall. Holding on to people, routines, and grudges long after they stopped working.
ta5|.5|Red flag level: eight. Taurus doesn't explode. They harden. And hard things take a long time to soften.
ta6|.3|The wound is that change has always meant losing something. So they hold still.
ta7|.3|And the green flag? Once Taurus chooses you, they choose you on the bad days too. Every day.
lk3|1.0|Two left. If you're still here, you probably already know who number one is.
lk4|0|Subscribe, and let's see if you're right.
pi1|1.2|Pisces doesn't fall in love with who you are. They fall in love with who you could be.
pi2|.4|That's the flag. Idealizing, rescuing, staying far too long for a person who only exists in their imagination.
pi3|.2|And when it gets real, when it gets hard, Pisces doesn't fight. They disappear.
pi4|.5|Nine out of ten. The softest heart in the zodiac, and the one that gets broken by its own hope.
pi5|.3|Venus is exalted in Pisces, the strongest it ever gets. Love without limits is beautiful. It just needs a shore.
pi6|.3|The green flag: no one will ever understand you without words the way Pisces does.
sc1|1.6|Scorpio.
sc2|.6|You knew.
sc3|.6|Flag one: jealousy. Not loud. Quiet. A name they remember, a like they noticed, a question asked a little too casually.
sc4|.5|Flag two: secrecy. Scorpio will learn everything about you and let you learn almost nothing about them.
sc5|.2|And sometimes they test you, just to see if you'll stay.
sc6|.5|Flag three: the silent punishment. If you break their trust, Scorpio doesn't shout. They go cold, and they remember.
sc7|.7|Red flag level: ten out of ten. Three flags, one sign.
sc8|.5|Astrologers say Venus is uncomfortable in Scorpio, and Mars, the planet of desire and defense, is right at home. Love here comes with armor.
sc9|.4|But under all three flags is one single wish: Scorpio wants to trust someone completely, and is terrified of what happens if they do.
sc10|.4|The green flag is the one people forget: earn Scorpio's trust, and you'll have the most loyal person you've ever met. For life.
en1|1.4|A red flag isn't a verdict. It's a map of where someone got hurt first.
en2|.5|Tell me your sign and the number you'd give it yourself, below.
en3|.2|And if this one read you a little too well, you know what to do. Subscribe to The Softly Rising.
en4|.2|Next time: the signs who finally win in love in 2027.
"""
seg = []
for l in S.strip().splitlines():
    i, p, t = l.split('|', 2); d = {'id': i, 'text': t}
    if float(p): d['pre'] = float(p)
    seg.append(d)
D = os.path.dirname(os.path.abspath(__file__))
json.dump({'voice': 'af_nicole:0.7,af_heart:0.3', 'speed': 1.0, 'style': 'ember', 'palette': 'royal', 'gap': .3, 'tail': 7, 'segments': seg}, open(D + '/script.json', 'w'), indent=1)
print(len(seg), 'segments')
