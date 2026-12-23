#!/bin/sh
set -eu
from="${1:-../arabic-reference}"
cd "$(dirname "$0")/.."
for topic in search copy join direction sort number type spell; do
  to="src/reference/$topic"
  mkdir -p "$to"
  cp "$from/$topic"/rules.json "$from/$topic"/cases.jsonl "$from/$topic"/results.json "$from/$topic"/*.md "$from/$topic"/examples/*.js "$to/"
done
cp "$from/join/letters.json" src/reference/join/
sed -i "s#'../letters.json' with { type: 'json' }#'./letters.json'#" src/reference/join/shapes.js
cp "$from/direction/bidi.json" src/reference/direction/
sed -i "s#'../bidi.json' with { type: 'json' }#'./bidi.json'#" src/reference/direction/order.js
cp "$from/sort/letters.json" src/reference/sort/
sed -i "s#'../letters.json' with { type: 'json' }#'./letters.json'#" src/reference/sort/sorting.js
cp "$from/number/countries.json" src/reference/number/
sed -i "s#'../countries.json' with { type: 'json' }#'./countries.json'#" src/reference/number/numbers.js
cp "$from/spell/known.json" "$from/spell/words.txt" src/reference/spell/
sed -i "s#'../known.json' with { type: 'json' }#'./known.json'#" src/reference/spell/spelling.js
