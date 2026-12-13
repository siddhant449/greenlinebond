#!/usr/bin/env bash
# Copies the browsable research pages (colour comparison, type specimens, palette proposals) into
# public/research so the dev server can show them at /research/... Paths inside the pages stay relative.
set -euo pipefail
cd "$(dirname "$0")/.."
R=public/research
rm -rf "$R"
mkdir -p "$R/reference/colour/proposals" "$R/reference/type" "$R/live-audit"
cp docs/reference/colour/compare.html "$R/reference/colour/"
cp docs/reference/colour/proposals/*.html "$R/reference/colour/proposals/" 2>/dev/null || true
cp -r docs/reference/type/specimens docs/reference/type/build "$R/reference/type/"
cp -r docs/live-audit/assets "$R/live-audit/"
mkdir -p "$R/direction" && cp -r docs/design/board/. "$R/direction/"
mkdir -p "$R/webgl" && cp docs/reference/webgl/shots/v2-before-after.jpg docs/reference/webgl/shots/v2-compare-photo.jpg "$R/webgl/" 2>/dev/null || true
echo "synced to $R"
