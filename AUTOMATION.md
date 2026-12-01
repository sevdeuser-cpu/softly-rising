# Daily run — 2 Shorts per day (instructions for the scheduled task)

1. `cd` to the repo root (cloud: `/home/user/softly-rising`; user's Windows PC: `~/OneDrive/Masaüstü/softly-rising`, run the
   `.sh` scripts with Git Bash) — clone `sevdeuser-cpu/softly-rising` there if missing; `git pull`; run `./setup.sh` if `models/`
   or `node_modules/` is missing. On Windows use `python` (there is no `python3`) and set `PYTHONUTF8=1`.
2. Read `BRIEF.md` (all decisions are final unless the user changed them in chat) and `content/published.json`.
3. Choose **2 topics** from `content/backlog.md`, following the pillar ratio in BRIEF.md (6 pillars) based on what was published
   recently; never repeat a published topic; the two videos must be from **different pillars**.
   Sky-calendar topics: verify dates/signs with `python3 tools/sky_events.py 75` and only cover events still ahead.
4. For each video: create `videos/<NNN_slug>/script.json` (English, gender-neutral "you", hook lines, keys, items with
   title/glyph/sub), whisper voice `af_nicole:0.7,af_heart:0.3`, speed ~1.1; total ≤ 58 s (check build_voice output; trim text if longer).
   Write a NEW scene library `engine/scenes_<slug>.js` (reuse `woman`, `man`, `person` (cast), `cat`, `PROP.*`, `emblem`-style
   helpers, heart/star; each item gets its own acted mini-scene — no copy-paste scenes from earlier videos).
   FIRST read BRIEF "EN SON KARARLAR" (2026-12-01 + 2026-11-27): soft transitions only, girl + man as main cast,
   one story per topic (not sign-by-sign lists), script approved by the user first; talk to the user in Turkish only.
   STYLE + FORMAT (2026-12-01, overrides the old "keep rising" rule): every Short picks ONE narrative format from
   `content/anlatim_tarzlari.md` (A–I) and its matching style: `"look": {"style": "<rising|moonlight|cosmic|ember|healing|dawn|frost>"}`.
   The style sets palette, set, caption font, soft transition, particles AND the sound profile (sound/design.py PROFILES):
   no two consecutive Shorts share a format or a style (check content/published.json "style"/"format").
   Sentences follow `content/duygu_kaliplari.md`: hook touches a wound or an identity (never a fact), each item = gift + shadow
   (or a concrete behaviour), sky facts only as half a sentence, end with one small action or a permission line, then a useful
   CTA (save / comment-a-keyword / send to a specific person / subscribe). Extra cast (kid, grandpa) only when needed; no second
   young woman. Each video gets its own
   topic-specific illustrated scenes (see 010/013), and a few sample frames go to the user before the full render.
5. `./make_video.sh <id> scenes_<slug>.js <cover_t> '<cover lines>'` (on the Windows PC a 50 s video renders in ~25 min:
   run `sound/build_voice.py` + `sound/design.py` first, then `render_batch.ps1` as a detached process, and don't render
   stills while it runs); then extract 6–8 stills and LOOK at them
   (overlaps, text over characters, empty frames). Fix and re-render if anything is off.
6. Write `videos/<id>/metadata.md`: title (≤70 chars, emoji at end), description (item list + CTA + "Heal. Glow. Rise." + 5 hashtags),
   tags, pinned comment. Always also save it next to the video as `out/<id>_metadata.txt` (CRLF); the user uploads
   from the `out` folder and needs the title/description there.
7. Append to `content/published.json`, commit (no mp4/wav), push to `main`.
8. Send to the user with SendUserFile: both mp4s, both covers, both metadata.md. Reply in Turkish, short:
   titles, pillars, durations, and anything that needs their decision.
