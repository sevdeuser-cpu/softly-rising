#!/usr/bin/env bash
# One-shot setup for a fresh machine: node deps, python deps, local TTS model (temporary until Google TTS).
set -e
cd "$(dirname "$0")"
npm install --no-audit --no-fund
npx playwright install chromium
PY=$(command -v python3 >/dev/null 2>&1 && python3 -c 1 2>/dev/null && echo python3 || echo python)
$PY -m pip install -q scipy soundfile kokoro-onnx numpy ephem
mkdir -p models
for f in kokoro-v1.0.onnx voices-v1.0.bin; do
  [ -s "models/$f" ] || curl -sSL -o "models/$f" "https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/$f"
done
echo "setup ok"
