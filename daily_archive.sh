#!/usr/bin/env bash
# PC daily job (CLAUDE.md §5b): pull the cloud's new Shorts and render them into the archive, because the cloud's mp4s
# never reach this computer. Each id is rendered ONCE: out/archived_ids.txt remembers what was already archived, so videos
# the user deleted from the archive after uploading are never rendered again.
cd "$(dirname "$0")"; export PYTHONUTF8=1
ARC="$HOME/OneDrive/Masaüstü/The Softly Rising Arşiv/Bulut Shorts"
LEDGER=out/archived_ids.txt; touch "$LEDGER"
git pull -q origin main || echo "WARN git pull failed"
IDS=$(python - <<'EOF'
import json
for x in json.load(open('content/published.json', encoding='utf-8')):
    if x.get('source', 'cloud') == 'cloud': print(x['id'])
EOF
) ; IDS=$(printf "%s" "$IDS" | tr -d '\r')
NEW=0
for ID in $IDS; do
  tr -d '\r' < "$LEDGER" | grep -qx "$ID" && continue
  [ -f "videos/$ID/script.json" ] || { echo "skip $ID (no script)"; continue; }
  FMT=$(python -c "import json;print(json.load(open('videos/$ID/script.json')).get('format') or 'storybook')")
  if [ "$FMT" = storybook ]; then SC=$(python -c "import json;print(json.load(open('videos/$ID/script.json')).get('scenes',''))")
    [ -n "$SC" ] && [ -f "engine/$SC" ] || { echo "skip $ID (storybook: no \"scenes\" in script.json, render by hand)"; continue; }
    ENG="engine/scene_vector.html?scenes=$SC"
  else ENG="engine/format_$FMT.html"; [ -f "$ENG" ] || { echo "FAIL $ID (no engine $ENG)"; continue; }; fi
  echo "== $ID ($ENG) $(date +%H:%M)"; NEW=$((NEW+1))
  python sound/build_voice.py videos/$ID > /dev/null && python sound/design.py videos/$ID > /dev/null || { echo "FAIL sound $ID"; continue; }
  node engine/render_video.js "$ENG" videos/$ID out/$ID.mp4 > out/${ID}_render.log 2>&1 || { echo "FAIL render $ID"; tail -3 out/${ID}_render.log; continue; }
  mkdir -p "$ARC/$ID"; cp out/$ID.mp4 "$ARC/$ID/video.mp4"
  [ -f out/covers/${ID}_cover.png ] && cp out/covers/${ID}_cover.png "$ARC/$ID/kapak.png"
  [ -f videos/$ID/metadata.md ] && sed 's/$/\r/' videos/$ID/metadata.md > "$ARC/$ID/baslik_aciklama.txt"
  echo "$ID" >> "$LEDGER"; echo "OK $ID $(date +%H:%M) $(ffprobe -v error -show_entries format=duration -of csv=p=0 out/$ID.mp4)s"
done
echo "done: $NEW new"
