#!/bin/sh
set -eu
from="${1:-../arabic-reference}"
cd "$(dirname "$0")/.."
for topic in search copy; do
  to="src/reference/$topic"
  mkdir -p "$to"
  cp "$from/$topic"/rules.json "$from/$topic"/cases.jsonl "$from/$topic"/results.json "$from/$topic"/*.md "$from/$topic"/examples/*.js "$to/"
done
