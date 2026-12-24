#!/usr/bin/env bash
set -euo pipefail
registry=https://registry.npmjs.org
out=$(mktemp -d)
trap 'rm -rf "$out"' EXIT
case "${1:-}" in
  --publish) options=(--access public) ;;
  --dry-run) options=(--access public --dry-run) ;;
  *) echo "Use --dry-run or --publish" >&2; exit 2 ;;
esac

# Pack both before publishing either. pnpm rewrites workspace dependencies
# and replaces Design's source exports with compiled entry points.
for dir in icons web; do
  pnpm --filter "./packages/$dir" pack --pack-destination "$out" > "$out/$dir.log" || {
    cat "$out/$dir.log" >&2
    exit 1
  }
done
for dir in icons web; do
  name=$(node -p "require('./packages/$dir/package.json').name")
  version=$(node -p "require('./packages/$dir/package.json').version")
  archive="$out/${name#@}"
  archive="${archive%/*}-${name#*/}-$version.tgz"
  test -s "$archive"
  if [[ "$1" == --publish ]]; then
    status=$(curl -sS -o /dev/null -w '%{http_code}' "$registry/${name/\//%2f}/$version")
    case "$status" in
      200) echo "Already published $name@$version"; continue ;;
      404) ;;
      *) echo "Registry returned $status for $name@$version" >&2; exit 1 ;;
    esac
  fi
  npm publish "$archive" --registry="$registry/" --tag latest "${options[@]}"
  if [[ "$1" == --publish ]]; then
    node scripts/verify-release.mjs "$name" "$version" "$archive"
  fi
done
