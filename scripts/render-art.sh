#!/usr/bin/env bash
# Renders the README images (docs/*.png) and extension icons from their HTML/SVG sources
# with headless Chrome. macOS path by default; set CHROME to override.
set -euo pipefail
cd "$(dirname "$0")/.."

CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
PROFILE="$(mktemp -d)"
trap 'rm -rf "$PROFILE"' EXIT

shot() { # <html file> <out png> <width> <height> <scale>
  "$CHROME" --headless --disable-gpu --hide-scrollbars --allow-file-access-from-files \
    --default-background-color=00000000 --user-data-dir="$PROFILE" \
    --force-device-scale-factor="$5" --window-size="$3,$4" \
    --screenshot="$PWD/$2" "file://$PWD/$1" >/dev/null 2>&1
}

shot docs/art/banner.html docs/banner.png 1280 640 1
shot docs/art/steps.html docs/steps.png 1600 560 1

for n in 16 32 48 128; do
  page="$PROFILE/icon$n.html"
  printf '<html><body style="margin:0"><img src="file://%s/extension/icons/logo.svg" width="%s" height="%s" style="display:block"></body></html>' "$PWD" "$n" "$n" > "$page"
  "$CHROME" --headless --disable-gpu --hide-scrollbars --default-background-color=00000000 \
    --user-data-dir="$PROFILE" --window-size="$n,$n" \
    --screenshot="$PWD/extension/icons/icon$n.png" "file://$page" >/dev/null 2>&1
done
echo "Rendered docs/banner.png, docs/steps.png and extension/icons/icon*.png"
