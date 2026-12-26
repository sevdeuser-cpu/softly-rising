"""English narration of L14 -> script.json. id | pause before (s) | text"""
import json, os
S = """
hook|.3|Someone at this table is lying.
twelve|0|Twelve zodiac signs, one dinner, and one missing letter.
promise|0|By the end, you'll know who took it. And I'll rank the five signs who catch a lie before you finish the sentence.
cancer|.25|It started with Cancer, who put a sealed letter on the table and said, please, not tonight.
dark|.1|Then the lights went out.
gone|1.5|And when they came back, the letter was gone.
aries|.3|Aries was already pointing at Scorpio.
leo|0|Leo was offended before anyone said Leo.
virgo|0|Virgo started a list.
gemini|0|Gemini asked the same question twice, in a different order.
scorpio|0|Scorpio asked nothing at all.
fell|.3|Libra said, maybe it just fell.
fine|.2|Cancer said, it's okay, really, I'm fine.
taurus|.5|And Taurus just said, okay.
remember|.7|Remember that okay. It's the most honest clue you'll get tonight.
vote|.2|So, before anyone leaves this room, who has the letter? One sign. One guess. Write it down, and don't change it.
a1|1.6|Gemini went first.
a2|0|Gemini never looks for the lie in your answer. Gemini waits for your second answer.
a3|0|The same question, ten minutes later, dressed up as a joke. And if your story has changed, Gemini smiles. Be afraid of that smile.
a4|.3|So, Sagittarius. Where were you when the lights went out?
a5|.1|In my chair, said Sagittarius.
a6|.1|Gemini nodded. Took a sip of water. And when you stood up, what did you see?
a7|.1|The bread basket.
a8|1.2|The whole table went quiet.
a9|.1|Sagittarius lasted exactly one second. Fine! I took bread. I took bread in the dark.
a10|.3|Sagittarius cannot lie. The face confesses first, and the mouth just follows.
a11|0|One name off the list.
b1|.7|Then came Virgo. To Virgo, a lie isn't something big. It's something small, in the wrong place.
b2|0|A napkin folded backwards. A glass two inches to the right.
b3|0|You say, sorry I'm late, it was pouring outside. And Virgo has already noticed that your shoes are dry.
b4|.3|Virgo leaned over the table and found a tiny red crumb. Not candle wax. Sealing wax.
b5|.2|So the seal had cracked. Someone had grabbed that letter in a hurry, and maybe it left a mark on their hands.
b6|.4|And right then, three people quietly moved their hands under the table. Leo. Pisces. And Libra.
b7|.5|Leo's hands came straight back up. I was admiring my ring.
b8|.1|Which was true. A little sad, but true.
b9|.2|Leo doesn't listen to the words. Leo watches the performance. A good actor always spots a bad one.
b10|0|Leo looked slowly around the room and said, someone here is playing it far too calm.
b11|.2|Then Leo came off the list. And was offended by that, too.
s1|.8|And then, there was Scorpio, who still hadn't said a word.
s2|.1|Most people rush to fill a silence. Liars rush the most. Scorpio knows that. So Scorpio puts the silence on the table, and waits.
s3|1.6|Seven seconds.
s4|1.2|Ten seconds.
s5|1.4|Why is everyone looking at me? said Gemini.
s6|.5|Nobody was looking at Gemini.
u1|.6|For me, it's always the eyes. They slip away from you. The whole body changes. And suddenly, someone is defending themselves, when nobody accused them of anything.
u1b|.2|What gives a liar away for you? Tell me in one word.
w1|1.1|Aries couldn't take it anymore.
w2|0|Aries doesn't catch a lie. Aries crashes into it. Says it straight to your face, and watches what happens.
w3|.2|It was Scorpio, said Aries. Because Scorpio didn't look surprised.
w4|.3|And honestly? Good point. The whole table turned. Be honest. You suspected Scorpio, too.
w5|.4|Slowly, Scorpio emptied one pocket. A key. A button. And a small piece of paper, folded twice.
w6|.2|Sagittarius stood up. Leo stopped breathing. I knew it! said Aries.
w7|.5|There was one line on that paper.
w8|.3|Aries's birthday. It's a surprise. Do not tell.
w9|1.5|Aries sat down. Looked at a fork for a very long time. And then, very quietly, asked, is there cake?
w10|.6|That's what everyone gets wrong about Scorpio. Scorpio looks guilty because Scorpio knows things. But most of the time, that secret is yours, and Scorpio is keeping it so you don't have to feel ashamed.
w11|.2|Scorpio, off the list. Aries too, because nobody investigates their own crime that loudly.
w12|.3|That leaves seven. You can change your guess now, but write both. Your first feeling, and your second. We'll see which one was right.
u2|.6|You know what I do when I catch a lie? Nothing. I don't say a word. I look them right in the eyes, and I let my eyes say, I know. And then I wait for the right moment to say it.
u2b|.3|Somebody else at this table does exactly the same thing. You've already met them.
q1|1.1|Pisces wasn't listening to the questions. Pisces was listening to the air.
q2|0|Pisces doesn't hear a lie. Pisces feels it, like someone opened a window in the middle of winter. And then says, it's probably just me.
q3|.2|Pisces, it's not just you. Most of the time, you knew first.
q4|.3|Whoever did this isn't happy, said Pisces. It doesn't feel like stealing. It feels like protecting.
q5|.5|Aquarius held up a notebook. Aquarius had a theory. Aquarius always has a theory.
q6|.1|We're asking the wrong question. We keep asking, who wants the letter? The real question is, who's afraid of it being read?
q7|.9|Everyone looked at Aquarius for a moment.
q8|.1|That's what you said about the pigeons, said Sagittarius.
q9|.4|Aquarius just shrugged. People usually understand Aquarius about one day late. Tonight, it took ten minutes.
q10|.5|Capricorn checked the time.
q11|0|Capricorn never chases a lie. A lie is heavy, and holding it up is work. Capricorn knows exactly how long people can work without a break.
q12|.3|So Capricorn put an empty plate in the middle of the table. I'll turn off the lights for ten seconds. If you have it, leave it here. I won't ask a single question.
q13|.5|Nobody breathed.
q14|.3|And the lights went out.
q15|1.6|A chair creaked.
q16|1.1|Something soft brushed against the table.
q17|1.1|And someone, very quietly, sighed.
q18|1.6|The letter was on the plate.
q19|.4|The seal was cracked, but the letter had never been opened. And caught in the wax, there was one single thread. A rose-colored thread.
q20|.5|Pause here. Look at the table. Who is wearing rose?
t1|2.4|Libra didn't stand up. Libra just said, I took it.
t2|.7|Libra hates fighting. But what Libra hates even more, is the silence after a fight. So sometimes, Libra folds the truth very neatly, and hides it in an inside pocket.
t3|.3|You wrote a letter like that last year, Libra told Cancer. We read it. Everyone cried. And then we didn't speak for three months. I just wanted one good night.
t4|.6|Now, go back to the beginning.
t5|.2|Maybe it just fell. Nobody had said anything about falling. Everyone else said, it's gone.
t6|.3|And when the lightning struck, one chair was empty. The one right next to Cancer.
t7|.5|Here's the strange part. Libra notices a lie faster than almost anyone. Libra just doesn't say it. Libra smiles, changes the subject, and carries it alone for the rest of the night.
u3|.5|So, a white lie. Told to protect someone. I think maybe, sometimes, depending on the moment, it can be forgiven. What do you say? Forgive Libra, or not?
r1|1.2|The story could have ended there. But then, Taurus put down the cup.
r2|.3|I knew about the letter, said Taurus. That's not what I was waiting for.
r3|.5|And Taurus turned to Cancer. You said, I'm fine.
r4|1.3|At the start, I told you someone at this table was lying. It was never just one. One of them hid a letter. The other one hid themselves.
r5|.6|Cancer opened it. There was no goodbye inside. No blame. Just one line.
r6|.6|I told you all I was okay this year. I wasn't. Tonight, I want to say it out loud.
r7|1.5|Nobody tried to find the perfect answer.
r8|.2|Sagittarius passed the bread. Aries got up, and sat down closer. Libra said, I'm sorry.
r9|.5|And that okay, from Taurus? It was never about the letter. It meant, I see you. And I'll be here when you're ready.
k0|1.2|So, as promised. The five human lie detectors at this table.
k5|.4|Number five. Capricorn. Doesn't catch you. Just waits, until you walk into your own confession.
k4|.4|Number four. Virgo. Doesn't say a word. Just raises one eyebrow, and you know you're caught.
k3|.4|Number three. Pisces. Has no proof at all. Is right.
k2|.4|Number two. Scorpio. Yes, number two. I know. Scorpio always finds the lie, but sometimes, finds a few extra ones, too.
k1|.6|And number one. Taurus. Because Taurus heard what was said, heard what was hidden, and waited, without embarrassing anyone.
m0|.5|Not on the list? Don't worry. You have your own way.
m1|.1|Gemini, you hear the second answer.
m2|0|Leo, you see the acting.
m3|0|Aries, you scare the truth out of its chair.
m4|0|Aquarius, you find the right question.
m5|0|Cancer, you hear it in every voice, except your own.
m6|0|Sagittarius, you hear the lie, and unfortunately, you say it out loud.
m7|.1|And Libra, you always know. You're allowed to say it now.
z1|.8|So, who was your first guess? If you said Libra, I'm never playing cards with you. And if you said Taurus, you already knew.
z2|.4|If you'd like a chair at the next dinner, subscribe. Next time, it won't be a letter that goes missing.
z3|.6|And if someone tells you tonight, I'm fine, just say, okay. But don't leave the table.
"""
seg = []
for l in S.strip().splitlines():
    i, p, t = l.split('|', 2); seg.append({'id': i, 'text': t, **({'pre': float(p)} if float(p) else {})})
json.dump({"voice": "af_nicole:0.7,af_heart:0.3", "speed": 1.0, "style": "moonlight", "palette": "royal", "gap": .3, "tail": 7, "segments": seg}, open(os.path.dirname(os.path.abspath(__file__)) + '/script.json', 'w'), indent=1)
print(len(seg), 'segments', sum(len(s['text'].split()) for s in seg), 'words')
