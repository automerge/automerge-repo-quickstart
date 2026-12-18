#!/usr/bin/env bash
# Checks the tutorial branch:
# - every tutorial/* tag is on the tutorial branch
# - every tagged step installs, lints and builds
# - if a main ref is given, the tutorial ends with exactly the files on main
#
# Usage: scripts/check-tutorial.sh [tutorial-ref] [main-ref]
# e.g.   scripts/check-tutorial.sh origin/tutorial HEAD
set -euo pipefail

tutorial=${1:-origin/tutorial}
main=${2:-}

if [ -n "$main" ] && ! git diff --quiet "$tutorial" "$main"; then
  echo "The tutorial doesn't end with the files on $main. Files that differ:"
  git diff --stat "$tutorial" "$main"
  exit 1
fi

tags=$(git tag --list 'tutorial/*' | sort)
if [ -z "$tags" ]; then
  echo "No tutorial/* tags found"
  exit 1
fi

for tag in $tags; do
  if ! git merge-base --is-ancestor "$tag" "$tutorial"; then
    echo "$tag isn't on $tutorial"
    exit 1
  fi
done

# Build each step in a temporary worktree
dir=$(mktemp -d)
git worktree add --quiet --detach "$dir" "$tutorial"
trap 'git worktree remove --force "$dir"' EXIT

for tag in $tags; do
  echo "== $tag"
  git -C "$dir" checkout --quiet "$tag"
  (cd "$dir" && pnpm install --frozen-lockfile && pnpm lint && pnpm build)
done

echo "All tutorial steps pass"
