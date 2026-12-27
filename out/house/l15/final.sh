export PYTHONUTF8=1; T=$1; F=$T/f15; V=videos/L15_last_train/film; O=out/L15_last_train.mp4; NR=$(grep -o - $T/ranges.txt | wc -l)
until [ "$(ls $T/fix/ok_* 2>/dev/null | wc -l)" -ge $NR ]; do sleep 10; done
python out/house/l15/splice.py "$T" || exit 1
until [ -f $V/mix_raw.wav ] && [ ! -f $V/_mix.npy ]; do sleep 10; done; sleep 2
for f in $F/part_*.mp4; do n=$T/new/$(basename $f); [ -f $n ] && f=$n; echo "file '$f'"; done > $T/list.txt
ffmpeg -nostdin -v error -y -f concat -safe 0 -i $T/list.txt -c copy $T/video.mp4 && ffmpeg -nostdin -v error -y -i $T/video.mp4 -i $V/mix_raw.wav -map 0:v -map 1:a -c:v copy -af "volume=6dB,aresample=192000,alimiter=limit=0.85:level=false:attack=3:release=80,aresample=48000" -c:a aac -b:a 256k -movflags +faststart $O
ffprobe -v error -show_entries stream=nb_frames,duration -of csv=p=0 $O; ffmpeg -nostdin -hide_banner -nostats -i $O -af loudnorm=print_format=summary -vn -f null - 2>&1 | grep Input; python tools/video_check.py L15_last_train $O; echo "ALL $(date +%T)"
