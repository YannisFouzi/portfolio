#!/usr/bin/env bash
# Ré-encode les vidéos sources (media-src/) en versions web légères (public/videos/).
# H.264 720p, 30 i/s, sans piste audio, lecture progressive (faststart) + image d'attente.
# Usage : bash scripts/encode-videos.sh   (nécessite ffmpeg)
set -euo pipefail
cd "$(dirname "$0")/.."
OUT=public/videos
mkdir -p "$OUT"

encode() { # nom  filtre-échelle  crf  [options d'entrée supplémentaires]
  local name=$1 scale=$2 crf=$3; shift 3
  ffmpeg -hide_banner -loglevel error -y "$@" -i "media-src/$name.mp4" \
    -an -vf "scale=$scale:flags=lanczos,fps=30,format=yuv420p" \
    -c:v libx264 -profile:v high -level 4.0 -preset slow -crf "$crf" \
    -movflags +faststart "$OUT/$name.mp4"
  ffmpeg -hide_banner -loglevel error -y -ss 0.5 -i "$OUT/$name.mp4" -frames:v 1 -q:v 3 "$OUT/$name.jpg"
}

encode vj-1 1280:-2 25
encode vj-2 1280:-2 25
encode vj-story 720:-2 26 -t 8        # la boucle d'origine ne montrait que les 8 premières secondes
encode logo-animation 720:-2 25
encode timelapse 720:-2 27
ls -la "$OUT"
