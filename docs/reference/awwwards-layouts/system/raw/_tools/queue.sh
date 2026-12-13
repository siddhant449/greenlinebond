#!/bin/bash
# sequential capture queue: lines "slug url [extra flags]"
cd /home/siddhant/Desktop/greenlinebond
R=docs/reference/awwwards-layouts/system/raw
while read -r slug url extra; do
  [ -z "$slug" ] && continue
  case "$extra" in *--mobile*) out=$R/$slug/mobile; nm=$slug-m;; *--dark*) out=$R/$slug/dark; nm=$slug-dark;; *) out=$R/$slug; nm=$slug;; esac
  if [ -f "$out/$nm-sheet.jpg" ]; then echo "skip $nm"; continue; fi
  echo "start $nm $(date +%T)"
  timeout 1500 node scripts/research/capture.mjs "$url" --out "$out" --name "$nm" --size 1840x1000 --every 0.9 --max 24 --wait 6000 $extra 2>&1 | tail -1 | cut -c1-300
done < "$1"
