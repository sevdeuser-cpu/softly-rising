# Video formats — FIXED ROTATION

Order (repeat forever): **storybook → chat → tarot → goldink → countdown → calendar → storybook → …**
Each daily run takes the NEXT TWO formats after the last one recorded in content/published.json (`format` field).
Pick the topic to fit the format (e.g. "3 signs" lists → countdown/goldink/any; texting topics → chat).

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

| 4 | Gold Ink | `engine/format_goldink.html` | `ink` (music box, pen scratching, ink drops) | dark paper star chart; rings, glyph & constellation draw live; stamped date tag; handwritten line; ink-bleed page transitions; no characters | sky events, "3 signs", myths & facts |
| 5 | Countdown | `engine/format_countdown.html` | `pulse` (ticking clock, drum roll → big hit + crash) | spinning rays; giant #N swells, white flash + camera shake on reveal; medallion burst + confetti; podium finale | "3 signs who…", rankings |

| 6 | Calendar | `engine/format_calendar.html` | `ink` + wax-seal stamp hits | a December/monthly calendar page drops in; camera pans & zooms day to day; gold circle + wax seal with the sign glyph stamps the date; seals accumulate; finale = full sealed calendar + save/send/subscribe | "your sign's day", payback/lucky days, monthly dates |

Calendar items: `sign`, `day` (date number), `title` (SIGN), `line` (the sky reason).
Calendar `layout:"split"` (use when narration is long): small full calendar on top tilting toward the day + a paper note card
below with the spoken sentence highlighted word by word (karaoke); cards slide between signs.
Script fields: Gold Ink items: `title` (SIGN), `sign`, `date`, `line`. Countdown items: `title`, `sign`, `rank` (3,2,1 in that order), `line`.
Covers for format engines = a strong frame of the video (make_video.sh does this when the engine is a .html).

Optional fields (added for 031/032):
- Chat: `hook` (title HTML), `clock`, `datestr`, `kicker` (CTA question). Items may use `from`, `av` (avatar glyph), `col`,
  `time`, `msgs` (list; "> " prefix = outgoing reply), `react`, `event` ([big date, line] → "SKY INVITE" card).
- Tarot: `hook`, `hookline` (lines typed under the fan, e.g. a calculation), `ctatitle`. Items may use `icon` (key in ICON,
  e.g. n1–n9 life-path cards), `glyph` (corner text instead of zodiac glyph), `label` (top label instead of sign name).
