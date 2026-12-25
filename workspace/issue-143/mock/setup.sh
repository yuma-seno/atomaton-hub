#!/bin/sh
# Rebuild render tools outside the workspace (/tmp is wiped between runs; the workspace keeps only these scripts).
set -e
mkdir -p /tmp/fontwork /tmp/mock/pw
cd /tmp/mock/pw
[ -d node_modules/playwright-core ] || npm install --no-audit --no-fund playwright-core @fontsource/noto-sans-jp >/dev/null 2>&1
F=node_modules/@fontsource/noto-sans-jp/files
cp $F/noto-sans-jp-japanese-400-normal.woff2 /tmp/fontwork/nsjp400.woff2
cp $F/noto-sans-jp-japanese-700-normal.woff2 /tmp/fontwork/nsjp700.woff2
cp /tmp/atomaton-workspace/mock/shot.mjs /tmp/atomaton-workspace/mock/gen5.mjs /tmp/mock/
echo setup-ok
