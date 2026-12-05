#!/usr/bin/env bash
# Push a video's finished media to a media branch (never main), from a temporary worktree.
#   tools/publish-media.sh <slug> [branch]
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")/.."
slug="${1:?usage: tools/publish-media.sh <slug> [branch]}"; branch="${2:-media/$slug}"
out="videos/$slug/out"; vid="$out/final.mp4"; [ -f "$vid" ] || vid="$out/draft.mp4"
[ -f "$vid" ] || { echo "no rendered video in $out"; exit 1; }
size=$(stat -c %s "$vid"); [ "$size" -lt 99614720 ] || { echo "video is over 95 MB: re-encode a copy first (docs/PIPELINE.md)"; exit 1; }
wt="$(mktemp -d)"; trap 'git worktree remove --force "$wt" 2>/dev/null || true' EXIT
git fetch -q origin "$branch" 2>/dev/null || true
if git rev-parse -q --verify "origin/$branch" >/dev/null; then git worktree add -q -B "$branch" "$wt" "origin/$branch"
else git worktree add -q --detach "$wt"; (cd "$wt" && git checkout -q --orphan "$branch" && git rm -rfq . >/dev/null 2>&1 || true); fi
mkdir -p "$wt/media"
cp "$vid" "$wt/media/$slug.mp4"
[ -f "$out/thumb.png" ] && cp "$out/thumb.png" "$wt/media/$slug-thumb.png"
for q in "$out"/qa-final.png "$out"/qa-draft.png; do [ -f "$q" ] && { cp "$q" "$wt/media/$slug-contact-sheet.png"; break; }; done
[ -f "videos/$slug/post.md" ] && cp "videos/$slug/post.md" "$wt/media/$slug-post.md"
[ -f "$out/publish-kit.md" ] && cp "$out/publish-kit.md" "$wt/media/$slug-publish-kit.md"
[ -f "$out/qa-final.json" ] && cp "$out/qa-final.json" "$wt/media/$slug-qa.json"
# paid narration (ElevenLabs responses) is kept with the media so a later re-render never pays twice
if ls "videos/$slug/build/elevenlabs/"*.json >/dev/null 2>&1; then mkdir -p "$wt/media/$slug-narration"; cp "videos/$slug/build/elevenlabs/"*.json "$wt/media/$slug-narration/"; fi
printf '# Media\n\nFinished videos and thumbnails. Source and rules live on `main`.\n' > "$wt/README.md"
(cd "$wt" && git add -A && { git diff --cached --quiet && { echo "media branch already up to date"; exit 0; } || true; } && git -c user.name="${GIT_AUTHOR_NAME:-Claude}" -c user.email="${GIT_AUTHOR_EMAIL:-noreply@anthropic.com}" commit -q -m "Add $slug video and thumbnail" && for i in 1 2 3 4; do git push -q -u origin "$branch" && break || sleep $((i * 3)); done)
echo "pushed $branch: media/$slug.mp4 ($((size / 1048576)) MB)"
