# Render several already-voiced videos (voice.wav/mix.wav/timeline.json present) one after another, detached-friendly.
# usage: powershell -File render_batch.ps1 -Jobs "003_cold_moon|scenes_coldmoon.js|2.6|THE BIGGEST;~full moon of the year;DEC 24" ...
param([string[]]$Jobs)
Set-Location $PSScriptRoot
$env:Path = [Environment]::GetEnvironmentVariable('Path','Machine') + ';' + [Environment]::GetEnvironmentVariable('Path','User')
if (-not $env:COVER_TOP) { $env:COVER_TOP = '1490' }
foreach ($j in $Jobs) {
  $id, $scn, $ct, $cl = $j -split '\|', 4
  $url = "engine/scene_vector.html?scenes=$scn"
  node engine/render_video.js $url "videos/$id" "out/$id.mp4"
  node engine/cover.js $url "videos/$id" $ct "out/covers/${id}_cover.png" $cl   # cover lines as "LINE;~small;LINE" (no quotes: PS 5.1 mangles them)
  # title/description/tags travel with the video
  if (Test-Path "videos/$id/metadata.md") { Get-Content -Encoding utf8 "videos/$id/metadata.md" | Set-Content -Encoding utf8 "out/${id}_metadata.txt" }
  "DONE $id"
}
"ALL DONE"
