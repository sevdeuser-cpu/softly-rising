#!/usr/bin/env bash
# usage: ./make_video.sh <video_id> <scenes_file.js | format_xxx.html> <cover_time_seconds> '<cover lines json>'
# expects videos/<id>/script.json and engine/<scenes_file.js>
set -e
cd "$(dirname "$0")"
ID=$1; SCN=$2; CT=$3; CL=$4
[ -s models/kokoro-v1.0.onnx ] || ./setup.sh
# Windows (Git Bash) has `python`, not `python3`; force UTF-8 so json/emoji I/O works there too
PY=$(command -v python3 >/dev/null 2>&1 && python3 -c 1 2>/dev/null && echo python3 || echo python)
export PYTHONUTF8=1
$PY sound/build_voice.py videos/$ID
$PY sound/design.py videos/$ID
mkdir -p out/covers
case "$SCN" in *.html) ENG="engine/$SCN";; *) ENG="engine/scene_vector.html?scenes=$SCN";; esac
node engine/render_video.js "$ENG" videos/$ID out/$ID.mp4
if [[ "$SCN" == *.html ]]; then  # format engines: cover = the strongest frame of the video itself
  node engine/render_video.js "$ENG" videos/$ID out/covers/_tmp_$ID --stills $CT && ffmpeg -y -v error -i out/covers/_tmp_${ID}_$CT.jpg out/covers/${ID}_cover.png && rm -f out/covers/_tmp_${ID}_$CT.jpg
else
  COVER_TOP=${COVER_TOP:-1490} node engine/cover.js "$ENG" videos/$ID $CT out/covers/${ID}_cover.png "$CL"
fi
# title/description/tags travel with the video (Windows line endings so Notepad shows them right)
[ -s videos/$ID/metadata.md ] && sed 's/$//' videos/$ID/metadata.md > out/${ID}_metadata.txt
echo "OK out/$ID.mp4 out/covers/${ID}_cover.png out/${ID}_metadata.txt"
