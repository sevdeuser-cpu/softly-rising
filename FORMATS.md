# Video formats (rotate! never the same format twice in a row; the 2 daily videos use 2 different formats)

The NARRATOR VOICE NEVER CHANGES — it is the channel identity: `af_nicole:0.7,af_heart:0.3` (whisper storyteller), speed ~1.1.
What changes per format: storytelling flow, layout, transitions, effects, music & SFX.

| # | Format | Engine | Sound style | Flow / effects | Best for |
|---|---|---|---|---|---|
| 1 | Storybook | `engine/scene_vector.html?scenes=<file>.js` | `ambient` (pad, rising bells, risers/impacts) | heroine acts each item; whip / zoom-through / iris transitions; word-pop captions; progress bar | lists of 7–12 with emotional mini-stories |
| 2 | Chat / POV | `engine/format_chat.html` | `beat` (lo-fi drums, msg pops, typing ticks, notification pings) | lock-screen notifications hook; one chat screen per item; typing… → bubble pop; swipe transitions; 3D phone tilt; no captions (the bubble is the text) | "the text each sign sends…", "what each sign says when…" |
| 3 | Tarot | `engine/format_tarot.html` | `mystic` (drone, low bells, card flips) | velvet table, candle flicker, deck fan hook; card rises & flips in 3D; typewriter meaning; previous card slides off; fan of all cards at the end | sign ↔ card / symbol / myth topics |

Script fields per format:
- Storybook: `title`, `glyph`, `sub` per item; scene library file.
- Chat: `format:"chat"`, `style:"beat"`, items have `sign` + `msg` (short, lowercase, emoji ok) + `text` (spoken).
- Tarot: `format:"tarot"`, `style:"mystic"`, items have `sign`, `title` (CARD NAME), `num` (roman), `line`, `text`.

Next formats to build (ideas): Gold-ink star chart (live line drawing, no characters), Countdown ranking (12→1 podium, fast cuts), Pick-a-card quiz (pause & choose 1/2/3).
