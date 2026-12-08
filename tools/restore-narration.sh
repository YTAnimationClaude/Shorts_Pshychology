#!/usr/bin/env bash
# Bring back paid ElevenLabs narration that an earlier session saved on the review branch, so
# re-rendering an unchanged script in a fresh container spends no credits.
#   tools/restore-narration.sh <slug> [branch]       (default branch: review/<slug>, written by ./short share)
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")/.."
slug="${1:?usage: tools/restore-narration.sh <slug> [branch]}"; branch="${2:-review/$slug}"
git fetch -q origin "+refs/heads/$branch:refs/remotes/origin/$branch" || { echo "no branch $branch on origin: nothing to restore"; exit 0; }
dest="videos/$slug/build/elevenlabs"; mkdir -p "$dest"; n=0
for f in $(git ls-tree -r --name-only "origin/$branch" -- "media/$slug-narration/" 2>/dev/null); do
  git show "origin/$branch:$f" > "$dest/$(basename "$f")"; n=$((n + 1))
done
echo "restored $n cached narration file(s) into $dest (used only if the script text, voice and settings are unchanged)"
