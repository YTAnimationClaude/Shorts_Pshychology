#!/usr/bin/env python3
"""List and try to resolve every DOI a video cites.
  .venv/bin/python tools/sources.py <slug>
Resolves each DOI through Crossref / doi.org (both are on the cloud environment's allowed hosts
since 2026-12-05) and prints authors, year, title, journal, volume and pages to compare with
sources.md. If one cannot be resolved, verify it with a web search instead (PubMed or the
publisher page) and write what you checked in the "Checked" column. Never leave "from memory" there."""
import json, re, sys, time, urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent


def main():
    slug = sys.argv[1]; d = ROOT / "videos" / slug
    src = (d / "sources.md").read_text(); post = (d / "post.md").read_text() if (d / "post.md").exists() else ""
    rx = r"10\.\d{4,9}/[^\s)\]>|]+"
    dois = sorted({x.rstrip(".,;") for x in re.findall(rx, src)}); cited = {x.rstrip(".,;") for x in re.findall(rx, post)}
    bad = 0
    for doi in sorted(cited - set(dois)): print(f"ERROR: post.md cites {doi} but sources.md does not list it"); bad += 1
    unresolved = 0
    for doi in dois:
        j, err = None, ""
        for attempt in range(4):                      # Crossref first, then doi.org; back off on rate limits
            for url, hdr in ((f"https://api.crossref.org/works/{doi}", {}), (f"https://doi.org/{doi}", {"Accept": "application/vnd.citationstyles.csl+json"})):
                try:
                    with urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": "source-check", **hdr}), timeout=20) as r: j = json.load(r)
                    j = j.get("message", j); break
                except Exception as e:
                    err = str(e)
            if j or "429" not in err: break
            time.sleep(3 * (attempt + 1))
        if j:
            who = ", ".join(a.get("family", "") for a in j.get("author", [])[:4])
            year = (j.get("issued", {}).get("date-parts") or [[None]])[0][0]
            first = lambda v: (v[0] if isinstance(v, list) and v else v)
            print(f"OK    {doi}\n      {who} ({year}). {first(j.get('title'))}. {first(j.get('container-title'))} {j.get('volume')}, {j.get('page')}")
        else:
            unresolved += 1; print(f"?     {doi}  (could not resolve here: {err[:80]})")
    if unresolved: print("\nVerify each '?' another way (retry later, or a web search: PubMed / publisher page) and record the\nresult in the Checked column of sources.md. doi.org and api.crossref.org must be on the environment's allowed hosts.")
    if re.search(r"not re-verified|from memory|unverified", src, re.I): print("ERROR: sources.md still marks a citation as unverified"); bad += 1
    print(json.dumps({"slug": slug, "dois": len(dois), "cited_in_post": len(cited), "errors": bad}))
    sys.exit(1 if bad else 0)


if __name__ == "__main__":
    main()
