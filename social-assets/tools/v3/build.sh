#!/bin/sh
# build.sh name : bundles tools/v3/<name>.js -> <name>.bundle.js (three.js etc. installed once in ~/three)
set -e; D=$(cd "$(dirname "$0")" && pwd); mkdir -p ~/three; cd ~/three
[ -d node_modules/three ] && [ -d node_modules/qrcode-generator ] || { [ -f package.json ] || npm init -y >/dev/null; npm i three world-atlas topojson-client qrcode-generator esbuild >/dev/null; }
NODE_PATH=~/three/node_modules ~/three/node_modules/.bin/esbuild "$D/$1.js" --bundle --minify --loader:.json=json --outfile="$D/$1.bundle.js" --log-level=warning
