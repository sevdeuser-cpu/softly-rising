#!/usr/bin/env bash
# usage: ./make_video.sh <video_id> <scenes_file.js> <cover_time_seconds> '<cover lines json>'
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
node engine/render_video.js "engine/scene_vector.html?scenes=$SCN" videos/$ID out/$ID.mp4
COVER_TOP=${COVER_TOP:-1490} node engine/cover.js "engine/scene_vector.html?scenes=$SCN" videos/$ID $CT out/covers/${ID}_cover.png "$CL"
# title/description/tags travel with the video (Windows line endings so Notepad shows them right)
[ -s videos/$ID/metadata.md ] && sed 's/$/\r/' videos/$ID/metadata.md > out/${ID}_metadata.txt
echo "OK out/$ID.mp4 out/covers/${ID}_cover.png out/${ID}_metadata.txt"
