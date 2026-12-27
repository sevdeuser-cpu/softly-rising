"""English narration of L15 "The Last Train Out of 2026" -> script.json. id | pause before (s) | text ; lines starting with # are chapters"""
import json, os
S = """
# The platform
hook|.3|Five of these twelve tickets are one way.
h2|0|It's the last night of 2026, and all twelve zodiac signs are boarding the same train.
h3|0|Seven of them will have a good year, and come home more or less the same.
h4|.2|Five won't come back as the person who got on.
h5|.3|I'll take you through all five stops, and show you what's waiting at each one. Because sometimes a life opens a door you didn't even knock on.
h6|.2|And the sign at the last stop has no idea. That one bought a return ticket.
h7|.5|Look around the carriage and pick someone, quietly. We'll come back to your choice at the very end.
p1|1.2|Aries was first on, naturally, and is standing, although there are seats.
p2|0|Leo waved to the platform. Nobody on the platform knew Leo. They waved back anyway.
p3|0|Virgo is carrying three bags, and only one of them is Virgo's.
p4|0|Gemini has already changed seats twice.
p5|0|And Aquarius took the window at the very back, and said, don't mind me, I'm just here to watch.
p6|.4|One small thing. If you know your rising sign, listen for that one too. It often knows the road better than your Sun does.
p7|.3|The whistle blows. And the lights of 2026 get smaller, and smaller, until you could cover them with your thumb.
# Stop five: Virgo
v1|1.4|The first stop is a small station with one lamp, and a sign that says, Lost Property.
v2|.2|Virgo stands up. Not to leave. To help someone with a suitcase.
v3|.4|That's the whole story, really. Virgo's life has been full for years. It just hasn't been full of Virgo.
v4|.2|So the clerk at the counter opens the three bags.
v5|.2|In the first one, a friend's divorce. Every phone call, neatly folded.
v6|.1|In the second, a job that belonged to two people, and somehow became one person's.
v7|.1|In the third one there's almost nothing. A swimsuit. A language book, open at page nine. A photo of a kitchen by the sea.
v8|.5|And the clerk asks, which one is yours?
v9|.8|You know the feeling, if you're a Virgo. You can answer any question in the room, except that one.
v10|.3|In February there's an eclipse of the Moon in your sign. Think of it as the night you finally put the list down. And you notice that the world keeps turning, and that your shoulders have dropped about two inches.
v11|.2|It might surprise people a little. And then they'll get used to it, and so will you.
v12|.4|Then at the end of July, Jupiter walks into Virgo, and stays for about a year. It hasn't been there since 2016.
v13|.1|Jupiter makes things bigger. That's all it does. It doesn't check whether they're yours.
v14|.4|So come to July with your hands free. Give the other two bags back, kindly.
v15|.2|And arrive with the third one. Then page nine becomes page ninety, and that kitchen gets an address.
v16|.6|Virgo leaves two bags on the counter. Walks to the door. Comes back, and straightens them.
v17|.3|And then really goes.
# Stop four: Gemini
g1|1.4|Between stations, somebody laughs in the dining car.
g2|.1|Who are you going to be this year, asks Libra.
g3|.1|Depends who's asking, says Gemini.
g4|.4|Everyone laughs. Except Gemini, who heard it.
g5|.5|Because it's true, isn't it? There's the you that your family gets. The you from work, who is funnier. And the one that only comes out at two in the morning, with one particular person.
g6|.2|None of them is fake. But they've never all been in the same room.
g7|.4|Uranus is in Gemini for the whole of 2027. The last time it lived there was the nineteen forties.
g8|.2|It's the planet of the thing you didn't see coming. And it isn't passing by your job, or your house. It's passing through you.
g9|.4|Here's how that can look on an ordinary Thursday. You're telling your favourite story, the one that always works. And halfway through, a better one arrives. A truer one.
g10|.3|You don't know it yet, but that's the moment. You've grown, and your stories are growing with you.
g11|.2|After that, it goes quickly. A name you stop answering to. A group chat you leave without a speech. A subject you pick up for fun, that quietly turns into a door.
g12|.4|And what do you get for it? Rest. When you're one person everywhere, you never have to remember who you were last time. And somebody, somewhere, will say, you've changed.
g13|.2|Say thank you.
g14|.7|The train stops at a station that's all mirrors. A hundred Geminis look back, each with a different smile.
g15|.4|And our Gemini does something I've never seen before. Stops performing. Just stands there.
g16|.4|One by one, the mirrors catch up, until there's only one face left. And it looks relieved.
u1|.6|Well, hello, the real me. Where have you been?
# Between stations
m1|1.2|We're not even halfway, and two seats are empty.
m2|.2|If your sign is still on this train, stay close. And if you'd like someone to ride with through 2027, subscribe. I'll keep your seat warm.
m3|.4|Because the next one doesn't wait for the station.
# Stop three: Aries
a1|.9|The third of the five is Aries. And Aries has pulled the emergency brake.
a2|.6|No station. Just snow, a dark field, and one passenger climbing down, saying, I'll walk, it's faster.
a3|.5|For most of your life, Aries, that worked. You ran at the wall, and the wall got nervous.
a4|.3|But something has been different lately. You start, with all that fire, and somewhere around the ninth day, a quieter question comes along. Is this the one?
a5|.3|There are two guests in your sign this year. Saturn, who asks, what would you love to build, even on an ordinary day? And Neptune, who asks, what did you dream of, before anyone was watching?
a6|.5|They're good guests. They don't shout. They sit with you until you know the answer.
a7|.4|So picture spring. You've been carrying a lot of plans. And one morning you wake up, and only one of them is still shining.
a8|.3|Old Aries would grab all five. This time, you open your hand. And it feels wonderfully light.
a9|.4|Because now there's room. You choose one thing. Not five. One. And you do it slowly, and again, and a little better every time.
a10|.3|And here's the gift in that. The things you build slowly are the ones that stay.
a11|.4|In August, Saturn turns around, and walks you over the same ground once more. Think of a friend checking the foundations, because this time you're building something you mean to live in.
a12|.7|Out in the field, Aries has stopped running.
a13|.2|There's a small light ahead. It's a house with no roof yet. And for the first time tonight, Aries sits down. On the front step. Of something unfinished.
a14|.5|And doesn't leave.
# Stop two: Leo
l1|1.3|What does the Sun do on its day off?
l2|.6|I ask, because on the second of August it will happen. The Moon will cover the Sun completely, and over Luxor, in Egypt, the middle of the day will go dark for more than six minutes.
l3|.3|That eclipse is in Leo. In your sign. Even the Sun gets to close its eyes for a moment. And when the light comes back, everybody cheers.
l4|.6|You were sure Leo was number one, weren't you? So was Leo. There was a small speech ready.
l5|.5|Second. And watch what Leo does with it, because that's the change.
l6|.4|The start of the year is generous to you. Jupiter is in Leo until late July. Invitations. Compliments. People who remember your name.
l7|.2|And somewhere in all that warmth, a small, honest question. Who sees me when I'm not shining?
l8|.5|It's a beautiful question. And this is the year it gets an answer.
l9|.4|Think of the last party you gave. You filled every glass. You saved every silence. And then you stood in the kitchen for a minute, just you, and the sound of the water.
l10|.6|2027 walks into that kitchen, and says, sit down. It's your turn.
l11|.4|Around that eclipse, you may put down a role you've played for years. The strong one. The fun one. The one who's always fine. And underneath it, there's you. Softer, and even brighter.
l12|.3|And the people around you change too. It gets quieter, and much warmer.
l13|.5|Because somebody walks into that kitchen. Doesn't need a show. Just picks up a towel, and starts drying the plates.
l14|.7|That's your person. Maybe a partner, maybe a friend. And you'll be amazed how much love fits in one small kitchen.
l15|.6|At the second to last station, the platform is lit by a single lantern. Leo steps down without a speech. Just a smile.
l16|.3|And from the platform, somebody says, there you are.
u2|.6|You were so tired of looking strong. Be light now. Rest a little.
# Last stop: Aquarius
q1|1.5|Now it's quiet. Eight passengers. One stop.
q2|.3|The one you picked, is that seat still taken?
q3|.4|Capricorn checks a watch. Scorpio looks at Pisces. Pisces looks at the window at the very back.
q4|.5|Where Aquarius is explaining to nobody that change is a fascinating thing to observe.
q5|.6|Then the train slows down. And the ticket in Aquarius's pocket, the return ticket, is blank on one side.
q6|.7|It's you.
q7|.5|You, who saw everyone else's life coming from three stations away. You told your friend about that relationship a year early. You told your boss. And you were right. You usually are.
q8|.3|And whenever somebody asked, and how are you, you smiled, and gave them an interesting article.
q9|.5|Now look at the year. On the sixth of February, an eclipse of the Sun, in Aquarius. A ring of golden fire. Something begins, and it's so new that you don't have a word for it yet. You'll love that part.
q10|.3|In August, another eclipse in your sign, this time of the Moon. What started in your head arrives in your chest.
q11|.3|And underneath it all, Pluto, slow and patient, in Aquarius until the twenty forties. It gives you deep roots. The kind that let a tree grow as tall as it likes.
q12|.5|So what does it look like, in a real life? I think it begins with something tiny. Somebody asks how you are. And instead of, fine, busy, you tell them. The real answer.
q13|.8|And they pull their chair closer.
q14|.4|That's it. That's the whole miracle. A new city may come, or new work. But the big change is this. You are seen, exactly as you are, and it feels wonderful.
q15|.3|After that, watching isn't enough anymore. You'll want to be in the picture. In the middle of it. Laughing too loud.
q16|.3|So what do you leave on the train? A little distance. You won't need it where you're going.
q17|.4|And what do you get? You've always felt you belonged to the future, to some people you hadn't met yet. This is the year a few of them turn around, and know your name.
q18|.8|The doors open. There's no sign on this station. Just a blank board, and a piece of chalk.
q19|.4|Aquarius looks back once, at all of us. Leaves the return ticket on the seat.
q20|.3|And steps into the picture.
# The ones still on board
e1|1.3|The train goes on, with seven passengers. And if you're one of them, there's something lovely waiting for you, too.
e2|.2|Taurus, the comfort you've been building for years finally feels like yours. You'll sit down in it, and smile.
e3|.1|Cancer, this time somebody takes care of you. And it feels like coming home.
e4|.1|Libra, you'll choose with your whole heart, and the beauty you give everyone will come back to you.
e5|.1|Scorpio, your heart feels light, and trusting someone feels easy again.
e6|.1|Sagittarius, the big adventure turns out to have a front door, and a key that fits your hand.
e7|.1|Capricorn, the work you did quietly gets seen, and you'll have time to enjoy it.
e8|.1|And Pisces, your soft heart finds its strong voice, and people lean in to listen.
n1|.8|And two more trains are already on their way. The signs who win in love in 2027. And the signs 2027 fills with abundance.
n2|.3|So if tonight wasn't your stop, one of those has your name on it. Subscribe, and wait for me on the platform.
f1|.9|None of this is an order from the sky. The stars draw the railway. You're still the one who stands up when the doors open.
u3|.5|You're setting it all down now. The weight, the distance, the armour.
f2|.5|So tell me your sign, and the one bag you're leaving in 2026. Just the bag.
f3|.3|And if somebody came to mind at one of those stations, send them this. They might be looking for their platform.
f4|.8|Outside, it's almost midnight. There's a return ticket on an empty seat.
f5|.4|Leave it there.
"""
rows=[];ch=None
for l in S.strip().splitlines():
    if l.startswith('#'): ch=l[1:].strip(); continue
    i,p,t=l.split('|',2); rows.append({"id":i,"pre":float(p),"text":t,"chapter":ch})
if __name__=="__main__":
    d=os.path.dirname(os.path.abspath(__file__))
    json.dump({"voice":"af_nicole:0.7,af_heart:0.3","speed":1.0,"style":"moonlight","palette":"dusk","gap":0.3,"tail":7,"segments":rows},open(d+"/script.json","w",encoding="utf-8"),indent=1,ensure_ascii=False)
    w=0;from collections import Counter;c=Counter()
    for r in rows: c[r["chapter"]]+=len(r["text"].split())
    n=sum(c.values());print(n,"words ~",round(n/1547*748.5/60,1),"min",dict(c))
