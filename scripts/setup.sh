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

echo "== voice engines (Chatterbox = your cloned voice, Kokoro = British stock voices) in .venv-tts"
export HF_HUB_DISABLE_XET=1
if ! [ -x .venv-tts/bin/python ]; then
  if command -v uv >/dev/null; then uv venv -q --python 3.11 .venv-tts; else python3.11 -m venv .venv-tts; fi
fi
if ! .venv-tts/bin/python -c "import chatterbox, kokoro_onnx" 2>/dev/null; then
  if command -v uv >/dev/null; then VIRTUAL_ENV=.venv-tts uv pip install -q chatterbox-tts "setuptools<81" kokoro-onnx==0.6.1 soundfile
  else .venv-tts/bin/pip install -q chatterbox-tts "setuptools<81" kokoro-onnx==0.6.1 soundfile; fi
fi
# photo background removal for Vox cutouts (u2net model: open licence; NOT rembg's default bria model, non-commercial)
.venv-tts/bin/python -c "import rembg" 2>/dev/null || { if command -v uv >/dev/null; then VIRTUAL_ENV=.venv-tts uv pip install -q "rembg[cpu]"; else .venv-tts/bin/pip install -q "rembg[cpu]"; fi; }
[ -s "$HOME/.u2net/u2net.onnx" ] || [ -s "$HOME/.rembg/models/u2net/u2net.onnx" ] || .venv-tts/bin/python -c "from rembg import new_session; new_session('u2net')" >/dev/null 2>&1 || true
mkdir -p voices/kokoro
for f in kokoro-v1.0.onnx voices-v1.0.bin; do
  [ -s voices/kokoro/$f ] || curl -fsSL --retry 3 -o voices/kokoro/$f https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.1/$f
done
# pre-download the Chatterbox model weights
.venv-tts/bin/python -c "from chatterbox.tts import ChatterboxTTS; ChatterboxTTS.from_pretrained(device='cpu')" >/dev/null 2>&1 || echo "  (Chatterbox weights will download on first use)"

echo "== free voice (Piper, last-resort fallback)"
mkdir -p voices
[ -s voices/en_US-ryan-high.onnx ] || "$PY" -m piper.download_voices --download-dir voices en_US-ryan-high

echo "== the main voice (Black British, the creator's Voice Design voice)"
[ -s voices/black-british.wav ] || ffmpeg -loglevel error -y -i RAW/mascot-voice/voice-5.7.mp3 -ac 1 -ar 24000 voices/black-british.wav

echo "Setup done."
