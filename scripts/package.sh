#!/usr/bin/env bash
# Builds dist/garmin-course-to-strava.zip with the extension files at the zip root,
# so unzipping gives one folder that can be picked directly in "Load unpacked".
set -euo pipefail
cd "$(dirname "$0")/.."

rm -rf dist && mkdir dist
(cd extension && zip -qr ../dist/garmin-course-to-strava.zip . -x '.*' -x 'icons/logo.svg')
echo "dist/garmin-course-to-strava.zip ($(grep '"version"' extension/manifest.json | tr -dc '0-9.'))"
