#!/bin/bash
# Sequential captures for the products lane: queue.sh <list.txt>  (lines: slug url [extra flags])
cd /home/siddhant/Desktop/greenlinebond
OUT=docs/reference/awwwards-layouts/products/raw
LOG=docs/reference/awwwards-layouts/products/_tools/queue.log
while read -r slug url extra; do
  [ -z "$slug" ] && continue
  [[ "$slug" == \#* ]] && continue
  if [ -f "$OUT/$slug/$slug-sheet.jpg" ]; then echo "skip $slug" >> $LOG; continue; fi
  echo "$(date +%T) start $slug $url" >> $LOG
  timeout 1500 node scripts/research/capture.mjs "$url" --out "$OUT/$slug" --name "$slug" --size 1840x1000 --every 0.9 --max 30 $extra >> $LOG 2>&1
  echo "$(date +%T) done $slug exit=$?" >> $LOG
done < "$1"
echo "QUEUE FINISHED" >> $LOG
