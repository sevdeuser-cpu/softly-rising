#!/bin/bash
# SOFTLY_ARCHIVE_V2
# Mac: The Softly Rising videolarını kendi klasörüne indirir (git / python gerekmez, yalnız curl).
# Kurulum (bir kez, Terminal):
#   curl -fsSL https://raw.githubusercontent.com/sevdeuser-cpu/softly-rising/main/tools/mac_archive.sh -o ~/.softly_archive.sh && bash ~/.softly_archive.sh --install
# Sonra her saat kendiliğinden çalışır. Klasör: ~/The Softly Rising Arşiv (Bulut Shorts / Uzun Videolar alt klasörleri).
# Kaldırmak: bash ~/.softly_archive.sh --uninstall
ARC="${SOFTLY_ARC:-$HOME/The Softly Rising Arşiv}"
RAW="${SOFTLY_RAW:-https://raw.githubusercontent.com/sevdeuser-cpu/softly-rising}"
PLIST="$HOME/Library/LaunchAgents/com.softlyrising.archive.plist"

if [ "$1" = "--uninstall" ]; then
  launchctl unload "$PLIST" 2>/dev/null; rm -f "$PLIST"; echo "Kaldırıldı."; exit 0
fi
if [ "$1" = "--install" ]; then
  mkdir -p "$HOME/Library/LaunchAgents" "$ARC"
  cat > "$PLIST" <<EOF
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0"><dict>
  <key>Label</key><string>com.softlyrising.archive</string>
  <key>ProgramArguments</key><array><string>/bin/bash</string><string>$HOME/.softly_archive.sh</string></array>
  <key>StartInterval</key><integer>3600</integer>
  <key>RunAtLoad</key><true/>
  <key>StandardOutPath</key><string>$ARC/.log.txt</string>
  <key>StandardErrorPath</key><string>$ARC/.log.txt</string>
</dict></plist>
EOF
  launchctl unload "$PLIST" 2>/dev/null; launchctl load "$PLIST"
  echo "Kuruldu. Videolar şu klasöre inecek: $ARC"
  open "$ARC" 2>/dev/null; exit 0
fi

mkdir -p "$ARC"
LEDGER="$ARC/.indirilenler.txt"
# Kendini güncelle (yeni sürüm bir sonraki çalışmada devreye girer).
if curl -fsSL -o "$ARC/.betik.tmp" "$RAW/main/tools/mac_archive.sh" && grep -q "SOFTLY_ARCHIVE_V2" "$ARC/.betik.tmp"; then
  cmp -s "$ARC/.betik.tmp" "$HOME/.softly_archive.sh" || cp "$ARC/.betik.tmp" "$HOME/.softly_archive.sh"
fi
rm -f "$ARC/.betik.tmp"
# Yeniden düzenlenen videolar: content/reissue.txt satırı "ID SÜRÜM". Sürüm değiştiyse video yeniden indirilir, eskisinin üstüne yazılır.
VERS="$ARC/.surumler.txt"; touch "$VERS" "$LEDGER"
REISSUE=$(curl -fsSL "$RAW/main/content/reissue.txt" 2>/dev/null)
while read -r RID RV; do
  [ -z "$RID" ] && continue; case "$RID" in \#*) continue;; esac
  if ! grep -qx "$RID $RV" "$VERS"; then grep -vx "$RID" "$LEDGER" > "$LEDGER.tmp"; mv "$LEDGER.tmp" "$LEDGER"; fi
done <<< "$REISSUE"
PJ=$(curl -fsSL "$RAW/main/content/published.json") || { echo "$(date) internet yok"; exit 0; }
IDS=$(printf '%s' "$PJ" | grep -oE '"id": *"[^"]+"' | sed -E 's/.*"([^"]+)"$/\1/')
# İlk çalışma: eski videolar atlanır, yalnız en yeni 4 video indirilir.
if [ ! -f "$LEDGER" ]; then
  N=$(printf '%s\n' "$IDS" | wc -l); printf '%s\n' "$IDS" | head -n $((N>4 ? N-4 : 0)) > "$LEDGER"
fi
for ID in $IDS; do
  grep -qx "$ID" "$LEDGER" && continue
  case "$ID" in L*) SUB="Uzun Videolar";; *) SUB="Bulut Shorts";; esac
  D="$ARC/$SUB/$ID"; mkdir -p "$D"
  if curl -fsL --retry 3 -o "$D/video.mp4.part" "$RAW/archive-media/$ID.mp4" && [ "$(wc -c < "$D/video.mp4.part")" -gt 100000 ]; then
    mv -f "$D/video.mp4.part" "$D/video.mp4"
    curl -fsSL -o "$D/kapak.png" "$RAW/main/out/covers/${ID}_cover.png" || rm -f "$D/kapak.png"
    curl -fsSL -o "$D/baslik_aciklama.txt" "$RAW/main/videos/$ID/metadata.md" || rm -f "$D/baslik_aciklama.txt"
    curl -fsSL -o "$D/altyazi.srt" "$RAW/main/videos/$ID/$ID.srt" 2>/dev/null || rm -f "$D/altyazi.srt"
    echo "$ID" >> "$LEDGER"; echo "$(date) indirildi: $ID"
    RV=$(printf '%s\n' "$REISSUE" | awk -v i="$ID" '$1==i{print $2}' | tail -1)
    if [ -n "$RV" ]; then grep -v "^$ID " "$VERS" > "$VERS.tmp"; echo "$ID $RV" >> "$VERS.tmp"; mv "$VERS.tmp" "$VERS"; fi
  else
    rm -f "$D/video.mp4.part"; rmdir "$D" 2>/dev/null
  fi
done
