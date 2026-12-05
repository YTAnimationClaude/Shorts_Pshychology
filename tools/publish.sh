#!/usr/bin/env bash
# Hand a finished, owner-approved video to the publishing hub (publish/README.md, "Day to day" step 3).
# Run ONLY after the owner said "publish" in chat for this video. The hub then uploads and schedules it.
#   tools/publish.sh <slug> --owner-approved "<the owner's words>" --publish-at "YYYY-MM-DD HH:MM" [--dry-run]
# publish_at is Central European time (publish/config.json). It comes from the owner or the idea board's
# posting slot; never guess it.
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")/.."
slug="${1:?usage: tools/publish.sh <slug> --owner-approved \"<quote>\" --publish-at \"YYYY-MM-DD HH:MM\" [--dry-run]}"; shift
quote=""; when=""; dry=0
while [ $# -gt 0 ]; do case "$1" in
  --owner-approved) quote="${2:-}"; shift 2 ;;
  --publish-at) when="${2:-}"; shift 2 ;;
  --dry-run) dry=1; shift ;;
  *) echo "unknown option $1"; exit 2 ;;
esac; done
[ -n "$quote" ] || { echo 'REFUSED: publishing needs the owner'"'"'s yes: --owner-approved "<their words>"'; exit 2; }
[[ "$when" =~ ^[0-9]{4}-[0-9]{2}-[0-9]{2}\ [0-9]{2}:[0-9]{2}$ ]] || { echo 'REFUSED: --publish-at "YYYY-MM-DD HH:MM" (Central European time) is required'; exit 2; }
PY=.venv/bin/python; d="videos/$slug"; vid="$d/out/final.mp4"
[ -f "$vid" ] || { echo "no final video for $slug (run ./short final)"; exit 1; }
"$PY" tools/check.py "$slug" --final >/dev/null || { "$PY" tools/check.py "$slug" --final; exit 1; }
"$PY" tools/kit.py "$slug" >/dev/null
[ -f "$d/published.json" ] && { echo "REFUSED: $d/published.json exists, the hub has already handled this video"; exit 1; }
if [ "$dry" = 1 ]; then
  echo "DRY RUN, nothing pushed. Would: share review/$slug, stage $vid on media/$slug, set approved=true and publish_at=\"$when\" in $d/post.json, push main."
  "$PY" - "$d/post.json" "$when" <<'PY'
import json, sys, datetime as dt
p = json.load(open(sys.argv[1])); dt.datetime.strptime(sys.argv[2], "%Y-%m-%d %H:%M")
print("title:", p["youtube"]["title"]); print("thumbnail:", p["youtube"]["thumbnail"]); print("platforms:", [k for k in ("youtube", "instagram", "tiktok") if p.get(k)])
PY
  exit 0
fi
bash tools/share.sh "$slug" || echo "note: review branch not updated (continuing)"
bash publish/stage_media.sh "$slug" "$vid"
"$PY" - "$d/post.json" "$when" <<'PY'
import json, sys
f = sys.argv[1]; p = json.load(open(f)); p["approved"] = True; p["publish_at"] = sys.argv[2]
o = {k: p[k] for k in ("approved", "publish_at", "youtube", "instagram", "tiktok", "pinned_comment") if k in p}; o.update({k: v for k, v in p.items() if k not in o})
open(f, "w").write(json.dumps(o, indent=2, ensure_ascii=False) + "\n")
PY
python3 publish/publish.py check | grep -A1 "^$slug:" | grep -q '^  !' && { echo "post.json does not pass the hub's check:"; python3 publish/publish.py check; git checkout -- "$d/post.json" 2>/dev/null || true; exit 1; }
git add "$d/post.json" "$d/thumbnail.jpg" "$d/post.md"
git -c user.name="${GIT_AUTHOR_NAME:-Claude}" -c user.email="${GIT_AUTHOR_EMAIL:-noreply@anthropic.com}" commit -q -m "Publish $slug at $when (owner: \"$quote\")"
for i in 1 2 3 4; do git push -q origin HEAD:main && break || { sleep $((i * 3)); git pull -q --rebase origin main; }; done
echo "handed to the publishing hub: $slug, publish_at $when. Watch the Actions tab; results land in $d/published.json."
echo "Still by hand: post and pin the comment in $d/out/publish-kit.md."
