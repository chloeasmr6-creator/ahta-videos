#!/bin/bash
# Prepara o estúdio numa sessão nova. Rodar de dentro do clone do repositório: bash estudio/setup.sh
set -e
mkdir -p /home/claude/estudio /home/claude/voz
cp -r "$(dirname "$0")"/* /home/claude/estudio/
pip install --break-system-packages -q cairocffi sherpa-onnx numpy opencv-python-headless || true
cd /home/claude/voz && [ -d sherpa-onnx-whisper-small ] || curl -sL https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/sherpa-onnx-whisper-small.tar.bz2 | tar xj
fc-list | grep -q "Archivo Black" || echo "AVISO: fonte Archivo Black ausente"
which ffmpeg && echo pronto
