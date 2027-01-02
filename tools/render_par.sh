#!/bin/bash
# Parallel render: splits the frames into K parts (one browser each), joins them, adds the sound once.
# usage: VW=1920 VH=1080 FPS=24 tools/render_par.sh <engine.html> <videoDir> <out.mp4> [K=3]
set -e
ENG=$1; DIR=$2; OUT=$3; K=${4:-3}; FPS=${FPS:-30}
N=$(python3 -c "import json;print(round(json.load(open('$DIR/timeline.json'))['duration']*$FPS))")
TMP=$(mktemp -d); STEP=$(( (N + K - 1) / K ))
for ((k=0; k<K; k++)); do
  F0=$((k*STEP)); F1=$(( (k+1)*STEP < N ? (k+1)*STEP : N ))
  F0=$F0 F1=$F1 node engine/render_video.js "$ENG" "$DIR" "$TMP/p$k.mp4" > "$TMP/log$k.txt" 2>&1 &
done
wait
for ((k=0; k<K; k++)); do echo "file '$TMP/p$k.mp4'" >> "$TMP/list.txt"; done
ffmpeg -y -v error -f concat -safe 0 -i "$TMP/list.txt" -i "$DIR/mix.wav" -map 0:v -map 1:a -c:v copy \
  -af loudnorm=I=-14:TP=-1.5:LRA=11 -c:a aac -b:a 256k -ar 48000 -shortest -movflags +faststart "$OUT"
rm -rf "$TMP"; echo "wrote $OUT"
