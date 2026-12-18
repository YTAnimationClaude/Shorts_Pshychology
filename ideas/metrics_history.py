#!/usr/bin/env python3
"""Views of every Short at the same ages, from the hub's past "uploads" runs (learn, 2026-12-18).

The hub's read-only uploads runs (ideas/youtube_uploads.sh) print UPLOAD and STATS lines; GitHub keeps
their logs for 90 days. This reads every successful one and prints, per video, the views at 3, 6, 12,
24, 48 and 72 hours after release (linear between two runs; empty when no run reached that age), the
latest views, the folder (from videos/<slug>/published.json) and its format (script.json).

  python3 ideas/metrics_history.py               # table on stdout (tab-separated)
  python3 ideas/metrics_history.py --cache DIR   # keep the fetched logs in DIR (re-runs fetch only new ones)
Read-only: it never dispatches a run and never writes outside the cache directory.
"""
import argparse, concurrent.futures as cf, datetime as dt, json, os, re, subprocess, sys, tempfile

AGES = (3, 6, 12, 24, 48, 72)


def gh(path):
    return subprocess.run(["gh", "api", path], capture_output=True, text=True).stdout


def repo():
    url = subprocess.run(["git", "remote", "get-url", "origin"], capture_output=True, text=True).stdout.strip()
    return re.sub(r"\.git$", "", re.sub(r".*github\.com[:/]", "", url))


def ts(s):
    return dt.datetime.fromisoformat(s.replace("Z", "+00:00"))


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--cache", default=os.path.join(tempfile.gettempdir(), "lb-uploads-logs"))
    a = ap.parse_args()
    r = repo()
    os.makedirs(a.cache, exist_ok=True)
    runs = []
    for page in range(1, 6):
        js = gh(f"repos/{r}/actions/workflows/publish.yml/runs?event=workflow_dispatch&status=success&per_page=100&page={page}")
        got = json.loads(js or "{}").get("workflow_runs", [])
        runs += [(x["id"], x["created_at"]) for x in got]
        if len(got) < 100:
            break

    def fetch(run):
        rid, created = run
        f = os.path.join(a.cache, created + ".txt")
        if os.path.exists(f):
            return
        jobs = json.loads(gh(f"repos/{r}/actions/runs/{rid}/jobs") or "{}").get("jobs", [])
        if not jobs:
            return
        log = gh(f"repos/{r}/actions/jobs/{jobs[0]['id']}/logs")
        lines = [re.sub(r"^[0-9TZ:.-]+ ", "", l) for l in log.splitlines() if re.search(r"\t(UPLOAD|STATS)\t|^(UPLOAD|STATS)\t", re.sub(r"^[0-9TZ:.-]+ ", "", l))]
        with open(f, "w") as out:  # an empty file marks a run that was not an uploads run
            out.write("\n".join(lines))

    with cf.ThreadPoolExecutor(8) as ex:
        list(ex.map(fetch, runs))

    series, release, title = {}, {}, {}
    for name in sorted(os.listdir(a.cache)):
        t = ts(name[:-4])
        up = {}
        for line in open(os.path.join(a.cache, name)):
            p = line.rstrip("\n").split("\t")
            if p[0] == "UPLOAD" and len(p) >= 6:
                up[p[1]] = p[2]; release[p[1]] = p[2]; title[p[1]] = p[5]
            elif p[0] == "STATS" and p[1] in up:
                age = (t - ts(up[p[1]])).total_seconds() / 3600
                if age > 0:
                    series.setdefault(p[1], []).append((age, int(p[2].split("=")[1])))

    slug_of, fmt_of = {}, {}
    for slug in os.listdir("videos"):
        try:
            y = json.load(open(f"videos/{slug}/published.json")).get("youtube", {})
            if y.get("id"):
                slug_of[y["id"]] = slug
            fmt_of[slug] = json.load(open(f"videos/{slug}/script.json")).get("format", "")
        except (OSError, ValueError):
            pass

    def at(s, h):
        prev = (0.0, 0)
        for age, v in s:
            if age >= h:
                return round(prev[1] + (v - prev[1]) * (h - prev[0]) / (age - prev[0])) if age > prev[0] else v
            prev = (age, v)
        return ""

    print("\t".join(["release_utc", "slug", "format"] + [f"{h}h" for h in AGES] + ["latest", "runs", "title"]))
    for vid in sorted(series, key=lambda v: release[v]):
        s = sorted(series[vid])
        slug = slug_of.get(vid, "?")
        print("\t".join([release[vid], slug, fmt_of.get(slug, "")] + [str(at(s, h)) for h in AGES] + [str(s[-1][1]), str(len(s)), title[vid]]))


if __name__ == "__main__":
    sys.exit(main())
