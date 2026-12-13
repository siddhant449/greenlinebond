#!/bin/bash
cd /home/siddhant/Desktop/greenlinebond/docs/reference/awwwards-layouts/system/raw
while read -r slug url extra; do
  [ -z "$slug" ] && continue
  sfx=""; [ "$extra" = "--dark" ] && sfx="-dark"
  [ -f "_measure/$slug$sfx-measure.json" ] && { echo "skip $slug$sfx"; continue; }
  timeout 200 node _tools/measure.mjs "$url" --out _measure --name "$slug" --shot $extra --wait 8000 2>&1 | tail -1 | cut -c1-160
done < "$1"
