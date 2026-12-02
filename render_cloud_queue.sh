#!/usr/bin/env bash
# Renders cloud-made Shorts on the PC (their mp4s never reach this machine) and files each one in the archive
# with cover + title/description (CLAUDE.md §5b). Skips videos already archived. Usage: ./render_cloud_queue.sh id1 id2 ...
cd "$(dirname "$0")"; export PYTHONUTF8=1
ARC="$HOME/OneDrive/Masaüstü/The Softly Rising Arşiv/Bulut Shorts"
declare -A SCN=( [001_weekday_planets]=scenes_weekday.js [002_zodiac_love]=scenes_zodiac.js [003_birth_number]=scenes_birth_number.js
 [004_cold_moon_cancer]=scenes_cold_moon.js [005_secretly_hurt]=scenes_secretly_hurt.js [006_angel_numbers]=scenes_angel_numbers.js
 [007_apologize]=scenes_apologize.js [008_winter_solstice]=scenes_solstice.js [009_superpower]=scenes_cloud_superpower.js
 [010_moon_names]=scenes_moon_names.js [011_birthstones]=scenes_birthstones.js [012_crush]=scenes_cloud_crush.js [030_aura_colors]=scenes_aura.js )
for ID in "$@"; do
  [ -s "$ARC/$ID/video.mp4" ] && { echo "skip $ID (archived)"; continue; }
  FMT=$(python -c "import json;print(json.load(open('videos/$ID/script.json')).get('format') or 'storybook')")
  if [ "$FMT" = storybook ]; then ENG="engine/scene_vector.html?scenes=${SCN[$ID]}"; else ENG="engine/format_$FMT.html"; fi
  echo "== $ID ($ENG) $(date +%H:%M)"
  python sound/build_voice.py videos/$ID > /dev/null && python sound/design.py videos/$ID > /dev/null || { echo "FAIL sound $ID"; continue; }
  node engine/render_video.js "$ENG" videos/$ID out/$ID.mp4 > out/${ID}_render.log 2>&1 || { echo "FAIL render $ID"; tail -3 out/${ID}_render.log; continue; }
  mkdir -p "$ARC/$ID"; cp out/$ID.mp4 "$ARC/$ID/video.mp4"
  [ -f out/covers/${ID}_cover.png ] && cp out/covers/${ID}_cover.png "$ARC/$ID/kapak.png"
  [ -f videos/$ID/metadata.md ] && sed 's/$/\r/' videos/$ID/metadata.md > "$ARC/$ID/baslik_aciklama.txt"
  echo "OK $ID $(date +%H:%M)"
done
