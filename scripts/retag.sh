#!/bin/sh
# Moves every lesson tag to its commit. Each lesson commit names its tag in a "Tag:" trailer.
# Run it after rewriting a lesson, then push the tags first, because CI checks them when main changes:
#   git push --force origin --tags && git push --force-with-lease origin main
set -e

git log --reverse --format='%H %(trailers:key=Tag,valueonly,separator=%x20)' main |
  while read -r commit tag; do
    [ -n "$tag" ] || continue
    git tag --force "$tag" "$commit" >/dev/null
    echo "$tag -> $(git log -1 --format='%h %s' "$commit")"
  done
