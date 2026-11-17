#!/usr/bin/env bash
# One-time (idempotent) setup of the Reels studio tools on Linux or macOS.
# Installs: npm deps, numpy/scipy/piper-tts, whisper.cpp (built into whisper/),
# the ggml-small speech model and the default free Piper voice.
# Run from the repo root:  bash scripts/setup.sh
set -euo pipefail
cd "$(dirname "$0")/.."
ROOT="$PWD"
PY=$(command -v python3 || command -v python)

echo "== npm"
[ -d node_modules/remotion ] || npm install --loglevel=error

echo "== python packages"
"$PY" -m pip install -q numpy scipy piper-tts 2>/dev/null || "$PY" -m pip install -q --break-system-packages numpy scipy piper-tts

echo "== whisper.cpp"
if ! [ -x whisper/whisper-cli ] && ! command -v whisper-cli >/dev/null; then
  TMP=$(mktemp -d)
  git clone -q --depth 1 https://github.com/ggml-org/whisper.cpp.git "$TMP/whisper.cpp"
  cmake -S "$TMP/whisper.cpp" -B "$TMP/whisper.cpp/build" -DCMAKE_BUILD_TYPE=Release -DBUILD_SHARED_LIBS=OFF >/dev/null
  cmake --build "$TMP/whisper.cpp/build" -j4 --target whisper-cli >/dev/null
  cp "$TMP/whisper.cpp/build/bin/whisper-cli" whisper/whisper-cli
  rm -rf "$TMP"
fi

echo "== whisper model"
mkdir -p whisper/models
[ -s whisper/models/ggml-small.bin ] || curl -fsSL --retry 3 -o whisper/models/ggml-small.bin \
  https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-small.bin

echo "== free voice (Piper)"
mkdir -p voices
[ -s voices/en_US-ryan-high.onnx ] || "$PY" -m piper.download_voices --download-dir voices en_US-ryan-high

echo "Setup done."
