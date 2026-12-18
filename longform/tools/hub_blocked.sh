#!/usr/bin/env bash
# Is the publishing hub (GitHub Actions, workflow "Publish videos") refused by GitHub for billing?
# (learn, 2026-12-18: from 2026-12-17 20:17 UTC every hub run failed in seconds with "recent account payments
# have failed or your spending limit needs to be increased"; nothing could be uploaded.)
#   bash longform/tools/hub_blocked.sh      (from the repository root; read-only, starts no run)
# Exit 0 and print "BLOCKED: <GitHub's words>" when the latest finished run was refused for billing or the
# spending limit; exit 1 ("OK ...") otherwise, also when the check itself cannot be made (never blocks on a guess).
set -uo pipefail
repo=$(git remote get-url origin | sed -E 's#.*github.com[:/]##; s#\.git$##')
run=$(gh api "repos/$repo/actions/workflows/publish.yml/runs?status=completed&per_page=1" --jq '.workflow_runs[0] | "\(.id) \(.conclusion) \(.updated_at)"' 2>/dev/null) || { echo "OK (could not read the hub's runs)"; exit 1; }
read -r id concl at <<<"$run"
[ -n "${id:-}" ] || { echo "OK (no finished run)"; exit 1; }
[ "$concl" = success ] && { echo "OK (latest run $id succeeded at $at)"; exit 1; }
job=$(gh api "repos/$repo/actions/runs/$id/jobs" --jq '.jobs[0].id' 2>/dev/null) || { echo "OK (run $id $concl; no job to read)"; exit 1; }
msg=$(gh api "repos/$repo/check-runs/$job/annotations" --jq '.[].message' 2>/dev/null | grep -i -E 'payment|spending limit|billing' | head -1)
if [ -n "$msg" ]; then echo "BLOCKED: $msg (run $id, $at)"; exit 0; fi
echo "OK (latest run $id $concl at $at, not for billing)"; exit 1
