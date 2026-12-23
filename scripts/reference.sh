#!/bin/sh
set -eu
from="${1:-../arabic-reference}"
cd "$(dirname "$0")/.."
for topic in search; do
  to="src/reference/$topic"
  mkdir -p "$to"
  cp "$from/$topic/rules.json" "$from/$topic/cases.jsonl" "$from/$topic/results.json" "$from/$topic/problem.md" "$from/$topic/use.md" "$from/$topic/choices.md" "$from/$topic"/*.en.md "$from/$topic/examples/search.js" "$to/"
done
