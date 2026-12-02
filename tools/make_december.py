"""Generate the 12 'Your sign in December 2026' scripts + metadata from real sky events.
Events (verified with ephem, see tools/sky_events.py):
  Venus enters Scorpio 2026-12-04 · New Moon Sagittarius 17° 2026-12-09 00:51 UTC
  Solstice / Sun enters Capricorn 2026-12-21 20:49 UTC · Full (Cold) Moon Cancer 2° 2026-12-24 01:28 UTC
Whole-sign houses from the Sun sign. Gentle, non-predictive language (no money/health promises)."""
import json, os
SIGNS = ["aries", "taurus", "gemini", "cancer", "leo", "virgo", "libra", "scorpio", "sagittarius", "capricorn", "aquarius", "pisces"]
GLYPH = dict(zip(SIGNS, "♈♉♊♋♌♍♎♏♐♑♒♓"))
EL = dict(zip(SIGNS, ["fire", "earth", "air", "water"] * 3))
EV = {"venus": 7, "newmoon": 8, "sun": 9, "fullmoon": 3}  # sign index of each event
H = {  # house: (short name, venus, new moon, sun, full moon, word)
 1: ("you", "Venus softens how you see yourself. Let yourself be adored.", "a new moon starts a new chapter of you.", "the spotlight turns to you. Step into it.", "the full moon closes an old version of you. Let it go.", "renewal"),
 2: ("what you value", "Venus brings sweetness to your comforts. Be gentle with yourself.", "a new moon resets what you truly value.", "the Sun asks what you're worth to yourself.", "the full moon releases a habit that costs you peace.", "worth"),
 3: ("your words", "Venus sweetens your words. One message could change everything.", "a new moon opens a new conversation.", "your mind fills with ideas. Write them down.", "the full moon turns a feeling into words. Say it softly.", "voice"),
 4: ("home", "Venus makes home feel like a hug again.", "a new moon plants a seed at home.", "the Sun pulls you back to your roots.", "the full moon shines on home. Heal an old family story.", "roots"),
 5: ("joy and romance", "Venus brings romance and play. Flirt a little.", "a new moon sparks fresh joy. Make something just for fun.", "the Sun lights up your heart and your creativity.", "the full moon asks what truly makes you happy. Choose it.", "joy"),
 6: ("your daily rhythm", "Venus makes your days gentler. Small rituals, big comfort.", "a new moon resets your daily rhythm.", "the Sun turns your focus to routines that hold you up.", "the full moon lets you drop a routine that drains you.", "rhythm"),
 7: ("your relationships", "Venus blesses your closest relationships.", "a new moon brings a new connection, or a fresh start with someone.", "the Sun shines on your partnerships. Meet them halfway.", "the full moon shows where a bond needs balance.", "together"),
 8: ("deep bonds", "Venus deepens your bonds. Trust someone with the real you.", "a new moon invites a deeper kind of trust.", "something hidden comes gently to light.", "the full moon helps you release what you've been carrying.", "trust"),
 9: ("adventure", "Venus makes you curious. Plan an adventure.", "a new moon opens a door to somewhere new.", "the Sun widens your world. Learn something bold.", "the full moon shifts a belief you've outgrown.", "horizon"),
 10: ("your goals", "Venus brings charm to your work. People notice you.", "a new moon plants a seed for your goals.", "your effort finally shows.", "the full moon crowns something you've worked for.", "rise"),
 11: ("your people", "Venus warms your friendships. Someone's been thinking of you.", "a new moon brings new people into your circle.", "the Sun shines on your hopes and your people.", "the full moon shows who's truly in your corner.", "circle"),
 12: ("rest", "Venus whispers that rest is a kind of love.", "a new moon asks you to rest and dream.", "the Sun moves into your quiet place. Slow down.", "the full moon closes a chapter, softly.", "rest"),
}
HOOKS = ["{S}, December has a message for you.", "{S}, here's what December is bringing you.", "{S}, this is your December."]
CTAS = ["{S}, subscribe so you never miss your sign's forecast. And comment a heart if you felt it.",
        "{S}, subscribe for your reading every month, and send this to another {S}.",
        "{S}, subscribe so next month's forecast finds you first. Which date are you waiting for?"]

def house(sign_i, ev):
    return (EV[ev] - sign_i) % 12 + 1

def build(i, sign, out_root="videos"):
    S = sign.capitalize()
    hv, hn, hs, hf = (house(i, e) for e in ("venus", "newmoon", "sun", "fullmoon"))
    word = H[hn][5]
    segs = [
        {"id": "hook", "sign": sign, "text": HOOKS[i % 3].format(S=S)},
        {"id": "venus", "sign": sign, "house": hv, "title": "DEC 4", "glyph": "♀", "sub": f"venus · {H[hv][0]}", "text": f"From December fourth, {H[hv][1]}"},
        {"id": "newmoon", "sign": sign, "house": hn, "title": "DEC 9", "glyph": "●", "sub": f"new moon · {H[hn][0]}", "text": f"On the ninth, {H[hn][2]}"},
        {"id": "sun", "sign": sign, "house": hs, "title": "DEC 21", "glyph": "☉", "sub": f"solstice · {H[hs][0]}", "text": f"On the twenty-first, {H[hs][3]}"},
        {"id": "fullmoon", "sign": sign, "house": hf, "title": "DEC 24", "glyph": "○", "sub": f"cold moon · {H[hf][0]}", "text": f"And around Christmas, {H[hf][4]}"},
        {"id": "word", "sign": sign, "word": word, "text": f"Your word for December: {word}."},
        {"id": "cta", "sign": sign, "text": CTAS[i % 3].format(S=S)},
    ]
    vid = f"{13 + i:03d}_dec_{sign}"
    d = os.path.join(out_root, vid); os.makedirs(d, exist_ok=True)
    keys = ["venus", "moon", "sun", "christmas", "december", sign, word, "fourth", "ninth", "twenty-first"]
    json.dump({"title": f"{S} in December 2026", "voice": "af_nicole:0.7,af_heart:0.3", "speed": 1.08,
               "hook": [S.upper(), "in", "DECEMBER"], "keys": keys, "segments": segs}, open(f"{d}/script.json", "w"), indent=1)
    md = f"""# {vid} — {S} in December 2026
Pillar 3 (sky calendar) · December series {i + 1}/12 · houses: Venus→{hv}, New Moon→{hn}, Sun→{hs}, Full Moon→{hf}

## Title
{S} in December 2026 {GLYPH[sign]} Your Month Ahead

## Description
{S}, here's what the December 2026 sky is bringing you. {GLYPH[sign]}✨

💗 Dec 4 — Venus enters Scorpio: {H[hv][1]}
🌑 Dec 9 — New Moon in Sagittarius: {H[hn][2][0].upper() + H[hn][2][1:]}
☀️ Dec 21 — Solstice, Sun enters Capricorn: {H[hs][3][0].upper() + H[hs][3][1:]}
🌕 Dec 24 — Cold Moon in Cancer: {H[hf][4][0].upper() + H[hf][4][1:]}

✨ Your word for December: {word.upper()}

Exact times (UTC): New Moon Dec 9 00:51 · Solstice Dec 21 20:49 · Full Moon Dec 24 01:28 (Dec 23 evening in the Americas).
Whole-sign houses from your Sun sign — check your rising sign's video too!

💬 {S}, which date are you waiting for? Comment below.
🔔 Subscribe so you never miss your sign's forecast — all 12 signs, every month.

Heal. Glow. Rise.

#{sign} #{sign}horoscope #december #astrology #shorts

## Tags
{sign} december 2026, {sign} horoscope december, {sign} monthly horoscope, december 2026 astrology, full moon in cancer, new moon in sagittarius, {sign}, astrology, the softly rising

## Pinned comment
{S} gang 🌙 Which date are you waiting for — the 9th, the 21st or the 24th? 👇
"""
    open(f"{d}/metadata.md", "w").write(md)
    return vid

if __name__ == "__main__":
    for i, s in enumerate(SIGNS): print(build(i, s))
