#!/bin/sh
set -eu
cd "$(dirname "$0")"
video='Ray_Gunn_V3_Completa_1080p60.mp4'
checksum() {
  if command -v sha256sum >/dev/null 2>&1; then sha256sum "$1" | cut -c1-64; else shasum -a 256 "$1" | cut -c1-64; fi
}
verify() {
  if [ "$(checksum "$1")" != "355e8e9f916ad0de4e14a07e256891f8ee634c6a69b40076c33f5b163522d0d3" ]; then echo "O arquivo difere do original. Confira o ZIP e eventuais arquivos existentes." >&2; exit 1; fi
}
if [ -e "$video" ]; then
  verify "$video"
else
  part=$(mktemp "./video.XXXXXX")
  trap 'rm -f "$part"' EXIT
  cat Video_01.bin Video_02.bin Video_03.bin Video_04.bin Video_05.bin Video_06.bin Video_07.bin Video_08.bin Video_09.bin Video_10.bin Video_11.bin Video_12.bin Video_13.bin Video_14.bin Video_15.bin > "$part"
  verify "$part"
  mv -n "$part" "$video"
fi
echo "MP4 verificado. Abra $video nesta pasta."
