#!/bin/sh
# Stamps local .css/.js links in every page with a fresh ?v= so phones fetch
# the new files right after a deploy instead of showing a cached copy.
# Run before each commit:  sh tools/bump.sh
cd "$(dirname "$0")/.." || exit 1
v=$(date +%Y%m%d%H%M%S)
find . -name "*.html" -not -path "./private/*" -not -path "./.git/*" -print0 |
  xargs -0 perl -pi -e 's/((?:src|href)="(?!https?:|data:)[^"]+\.(?:css|js))(?:\?v=\w+)?"/$1?v='"$v"'"/g'
echo "assets stamped v=$v"
