# Daily run — 2 Shorts per day (instructions for the scheduled task)

1. `cd /home/user/softly-rising` (clone `sevdeuser-cpu/softly-rising` there if missing); `git pull`; run `./setup.sh` if `models/` or `node_modules/` is missing.
1b. **Read `VIRAL.md` FIRST — the v2 rules override older length/ending rules below** (20–35 s, loop ending, no end card,
   interactivity, ≤3 s CTA). At least one of the two daily videos is a v2 interactive format (e.g. Pick a Card).
2. Read `BRIEF.md` (all decisions are final unless the user changed them in chat) and `content/published.json`.
2b. Read `FORMATS.md` and follow the FIXED ROTATION: the two daily videos take the next two formats after the last
   `format` in content/published.json. The narrator voice NEVER changes.
2c. In December 2026: one of the two daily videos is the next unproduced row of content/plan_december.md ("3 signs"),
   in its listed order; use the rotation's format for that slot.
3. Choose **2 topics** from `content/backlog.md`, following the pillar ratio (40/25/20/15) based on what was published
   recently; never repeat a published topic; the two videos must be from **different pillars**.
   Sky-calendar topics: verify dates/signs with `python3 tools/sky_events.py 75` and only cover events still ahead.
4. Every closing CTA line MUST include a subscribe call (e.g. "subscribe so you never miss your sign's forecast" /
   "subscribe for your daily sky") plus the comment/share prompt; the engine shows the 🔔 SUBSCRIBE button automatically
   during the `cta` segment. Descriptions include a 🔔 subscribe line.
5. For each video: create `videos/<NNN_slug>/script.json` (English, gender-neutral "you", hook lines, keys, items with
   title/glyph/sub), whisper voice `af_nicole:0.7,af_heart:0.3`, speed ~1.1; target length ~60 s on average; it MAY run longer when the topic needs it (12 signs with real
   explanations, a story that needs room) — hard cap 2:50 (Shorts limit is 3:00). Don't cut meaning just to hit 60 s, but
   don't pad either: every line must earn its place.
   Write a NEW scene library `engine/scenes_<slug>.js` (reuse `woman`, `man`, `planet`, `emblem`-style helpers, heart/star;
   each item gets its own acted mini-scene — no copy-paste scenes from earlier videos).
6. `./make_video.sh <id> scenes_<slug>.js <cover_t> '<cover lines>'`; then extract 6–8 stills and LOOK at them
   (overlaps, text over characters, empty frames). Fix and re-render if anything is off.
7. Write `videos/<id>/metadata.md`: title (≤70 chars, emoji at end), description (item list + CTA + "Heal. Glow. Rise." + 5 hashtags),
   tags, pinned comment.
8. Append to `content/published.json`, commit (no mp4/wav), push to `main`.
9. Before sending, make DELIVERY copies (the user can't open big files / zips): re-encode each mp4 with
   `ffmpeg -i out/<id>.mp4 -c:v libx264 -preset medium -crf 21 -maxrate 6M -bufsize 12M -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart <scratch>/<id>.mp4`
   (~10–25 MB) and copy metadata.md to `<id>_baslik_aciklama.txt`. Never send zips.
   Send with SendUserFile: both small mp4s, both covers, both .txt files. Reply in Turkish, short:
   titles, pillars, durations, and anything that needs their decision.
