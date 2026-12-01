# Viral v2 rules (from 2026-12-01 — user: "every Short stalls at ~250 views, they all feel the same")

## Diagnosis
- ~250 views = the Short never left YouTube's first test audience. That test is decided by *viewed vs. swiped away*
  and *average % watched*. Our videos lost on both:
  - 60–99 s lists: viewers wait for their own sign, then swipe away; most watchers drop before the end.
  - The first second was an intro (title animating in) instead of the payoff.
  - Every video ended with a 7–10 s spoken CTA + ~3.5 s end card + sting = guaranteed swipe point, and no loop.
  - Same structure every time (12 signs, one after another) → no reason to rewatch, comment or share.

## Rules for every new Short (v2)
1. **Length 20–35 s** (45 s max). Long topics become a series ("part 1/3"), never one long video.
2. **Frame 0 = the hook**: big text + the promise, already on screen and moving. Spoken hook ≤ 2 s.
3. **No end card, no sting.** Script field `"ending": "loop"`. The last line flows back into the first
   (e.g. "…or go back and" → "Pick a card."). Rewatches push average % watched over 100 %.
4. **CTA ≤ 3 s and value-framed**: "follow for tomorrow's cards", "comment your number". 🔔 FOLLOW button on screen.
5. **Interactivity in every video**: pick a card / pause on your sign / comment a number / tag someone.
   The viewer has to *do* something → comments and rewatches.
6. **A visual change every ≤ 2 s** (flip, flash, zoom, new element). Big karaoke captions (86 px) mid-screen.
7. **Series = subscribers**: recurring named series with a reason to come back tomorrow
   ("Daily pick-a-card", "Your sign tomorrow", "part 2 in my next video").
8. Titles are short questions/challenges: "Pick a Card 🔮 Your December Message", "Stop on Your Sign ⏸".
9. Narrator voice is unchanged (channel identity).

## v2 formats (rotate; the 6 classic formats stay for variety but must follow rules 1–6)
| Format | Engine | Flow |
|---|---|---|
| Pick a Card | `engine/format_pick.html` (style `pick`) | 3 face-down cards → 3-2-1 → each card flips with its message → "comment your number" → loops |
| Stop on Your Sign (todo) | spinner engine | 12 glyphs spin fast; pause to read yours (on-screen text, no 12× narration) |
| This or That (todo) | duel engine | two signs face off, viewers comment the winner |
| POV skit (todo) | storybook engine, 3 beats | "POV: you're a Scorpio when…" 20 s, heroine acting |
