#!/usr/bin/env python3
"""List and try to resolve every DOI a video cites.
  .venv/bin/python tools/sources.py <slug>
Resolves through doi.org when the network allows it. When doi.org is blocked (it is, in the
default cloud environment), the tool says so: verify each citation with a web search instead
(PubMed or the publisher page: authors, year, journal, volume, pages, DOI) and write what you
checked in the "Checked" column of sources.md. Never leave "from memory" in that column."""
import json, re, sys, urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent


def main():
    slug = sys.argv[1]; d = ROOT / "videos" / slug
    src = (d / "sources.md").read_text(); post = (d / "post.md").read_text() if (d / "post.md").exists() else ""
    rx = r"10\.\d{4,9}/[^\s)\]>|]+"
    dois = sorted({x.rstrip(".,;") for x in re.findall(rx, src)}); cited = {x.rstrip(".,;") for x in re.findall(rx, post)}
    bad = 0
    for doi in sorted(cited - set(dois)): print(f"ERROR: post.md cites {doi} but sources.md does not list it"); bad += 1
    blocked = False
    for doi in dois:
        try:
            req = urllib.request.Request(f"https://doi.org/{doi}", headers={"Accept": "application/vnd.citationstyles.csl+json", "User-Agent": "source-check"})
            with urllib.request.urlopen(req, timeout=20) as r: j = json.load(r)
            who = ", ".join(a.get("family", "") for a in j.get("author", [])[:4])
            year = (j.get("issued", {}).get("date-parts") or [[None]])[0][0]
            print(f"OK    {doi}\n      {who} ({year}). {j.get('title')}. {j.get('container-title')} {j.get('volume')}, {j.get('page')}")
        except Exception as e:
            blocked = True; print(f"?     {doi}  (could not resolve here: {str(e)[:70]})")
    if blocked: print("\ndoi.org is not reachable from this environment. Verify each '?' with a web search (PubMed / publisher page)\nand record the result in the Checked column of sources.md.")
    if re.search(r"not re-verified|from memory|unverified", src, re.I): print("ERROR: sources.md still marks a citation as unverified"); bad += 1
    print(json.dumps({"slug": slug, "dois": len(dois), "cited_in_post": len(cited), "errors": bad}))
    sys.exit(1 if bad else 0)


if __name__ == "__main__":
    main()
