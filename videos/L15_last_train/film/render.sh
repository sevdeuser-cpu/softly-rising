# render.sh OUT [from] [to] : film in 30 s pieces (720 frames); finished pieces are skipped, so it can be stopped and started again
O=$1; mkdir -p "$O"; N=$(python -c "import json;print(round(json.load(open('videos/L15_last_train/film/timeline.json'))['duration']*24))")
for ((a=${2:-0}; a<${3:-$N}; a+=720)); do b=$((a+720)); ((b>N)) && b=$N; f="$O/ok_$(printf %05d $a)"
  [ -f "$f" ] && continue
  for try in 1 2 3 4 5 6; do MOTOR=format_night_train node out/house/dinner.js videos/L15_last_train/film "$O" $a-$b | tail -1 | grep -o 'dur.*' && touch "$f" && break; done
  [ -f "$f" ] || { echo "FAILED $a"; exit 1; }; echo "done $a-$b $(date +%T)"
done; echo ALL
