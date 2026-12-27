#!/usr/bin/env bash
# PC daily job (CLAUDE.md §5b): put the cloud's new Shorts into the archive. The cloud pushes each compressed mp4 to the
# `archive-media` branch; this script DOWNLOADS it from there (seconds). Rendering locally (~40 min/video) is only a fallback. Each id is rendered ONCE: out/archived_ids.txt remembers what was already archived, so videos
# the user deleted from the archive after uploading are never rendered again.
cd "$(dirname "$0")"; export PYTHONUTF8=1
# 27 Ara 2026, kullanıcı: "Asus'taki (Windows PC) tüm üretimi durdur, yalnız Mac". Windows'ta hiçbir şey yapma.
case "$(uname -s)" in MINGW*|MSYS*|CYGWIN*|Windows*) echo "Windows PC emekli (CLAUDE.md 5c): arşiv Mac'te."; exit 0;; esac
# Mac: ~/Desktop/The Softly Rising Arşiv · Windows: OneDrive/Masaüstü (override with ARC_ROOT=...)
if [ "$(uname)" = Darwin ]; then ARC_ROOT="${ARC_ROOT:-$HOME/Desktop/The Softly Rising Arşiv}"
else ARC_ROOT="${ARC_ROOT:-$HOME/OneDrive/Masaüstü/The Softly Rising Arşiv}"; fi
ARC="$ARC_ROOT/Bulut Shorts"
python() { if command -v python3 >/dev/null 2>&1; then python3 "$@"; else command python "$@"; fi; }
MEDIA="https://raw.githubusercontent.com/sevdeuser-cpu/softly-rising/archive-media"
LEDGER=out/archived_ids.txt
# New machine (no ledger yet, e.g. the Mac): start a fresh archive. Everything older than 3 days counts as done,
# so only the latest videos are downloaded instead of the whole history.
if [ ! -f "$LEDGER" ]; then mkdir -p out; python - > "$LEDGER" <<'EOF2'
import json, datetime
cut = (datetime.date.today() - datetime.timedelta(days=3)).isoformat()
for x in json.load(open('content/published.json', encoding='utf-8')):
    if x.get('source', 'cloud') == 'cloud' and str(x.get('date', '')) < cut: print(x['id'])
EOF2
  echo "fresh archive: $(wc -l < "$LEDGER") older videos skipped"; fi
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
  mkdir -p "$ARC/$ID"
  if curl -fsSL --retry 3 -o "$ARC/$ID/video.mp4.part" "$MEDIA/$ID.mp4" && [ "$(wc -c < "$ARC/$ID/video.mp4.part")" -gt 100000 ]; then
    mv -f "$ARC/$ID/video.mp4.part" "$ARC/$ID/video.mp4"; NEW=$((NEW+1))
    [ -f out/covers/${ID}_cover.png ] && cp out/covers/${ID}_cover.png "$ARC/$ID/kapak.png"
    [ -f videos/$ID/metadata.md ] && sed 's/$/\r/' videos/$ID/metadata.md > "$ARC/$ID/baslik_aciklama.txt"
    echo "$ID" >> "$LEDGER"; echo "OK $ID (downloaded)"; continue
  fi
  rm -f "$ARC/$ID/video.mp4.part"; echo "no download for $ID"
  [ "${RENDER:-0}" = 1 ] || { echo "skip $ID (not on archive-media; run with RENDER=1 to render it here)"; rmdir "$ARC/$ID" 2>/dev/null; continue; }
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
