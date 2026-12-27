#!/bin/bash
# Mac: The Softly Rising videolarını kendi klasörüne indirir (git / python gerekmez, yalnız curl).
# Kurulum (bir kez, Terminal):
#   curl -fsSL https://raw.githubusercontent.com/sevdeuser-cpu/softly-rising/main/tools/mac_archive.sh -o ~/.softly_archive.sh && bash ~/.softly_archive.sh --install
# Sonra her saat kendiliğinden çalışır. Klasör: ~/The Softly Rising Arşiv (Bulut Shorts / Uzun Videolar alt klasörleri).
# Kaldırmak: bash ~/.softly_archive.sh --uninstall
ARC="${SOFTLY_ARC:-$HOME/The Softly Rising Arşiv}"
RAW="https://raw.githubusercontent.com/sevdeuser-cpu/softly-rising"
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
  else
    rm -f "$D/video.mp4.part"; rmdir "$D" 2>/dev/null
  fi
done
