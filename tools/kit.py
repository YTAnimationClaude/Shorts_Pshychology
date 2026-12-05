#!/usr/bin/env python3
"""Build the publish kit: everything the owner (or a publishing worker) pastes into YouTube.
  .venv/bin/python tools/kit.py <slug>   ->  videos/<slug>/out/publish-kit.md  (also printed)
Reads videos/<slug>/post.md. Refuses if the video, thumbnail or a clean final QA report is missing."""
import json, re, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent


def section(post, name):
    m = re.search(rf"^## {re.escape(name)}\s*\n(.*?)(?=^## |\Z)", post, re.M | re.S)
    return m.group(1).strip() if m else ""


def main():
    slug = sys.argv[1]; d = ROOT / "videos" / slug; out = d / "out"
    post = (d / "post.md").read_text()
    title, desc, tags, pin = (section(post, n) for n in ("Title", "Description", "Hashtags", "Pinned comment"))
    problems = []
    if not (out / "final.mp4").exists(): problems.append("out/final.mp4 missing (run ./short final)")
    if not (out / "thumb.png").exists(): problems.append("out/thumb.png missing (run ./short thumb)")
    qa = out / "qa-final.json"
    if not qa.exists(): problems.append("out/qa-final.json missing (run ./short qa)")
    else:
        q = json.loads(qa.read_text())
        if q.get("errors"): problems.append(f"final QA has errors: {q['errors']}")
    src = (d / "sources.md").read_text().lower() if (d / "sources.md").exists() else ""
    if re.search(r"not re-verified|from memory|unverified", src): problems.append("sources.md still has unverified citations (./short sources, then record what was checked)")
    for name, val in (("Title", title), ("Description", desc), ("Pinned comment", pin)):
        if not val or "TODO" in val: problems.append(f"post.md: '{name}' is empty or still TODO")
    if problems:
        for p in problems: print("ERROR:", p)
        sys.exit(1)
    q = json.loads(qa.read_text())
    kit = f"""# Publish kit — {slug}

Files (on the media branch after `./short publish {slug}`, default `media/{slug}`):
- Video: `media/{slug}.mp4` ({q.get('duration')} s, {q.get('width')}x{q.get('height')}, {q.get('fps')} fps, {q.get('size_mb')} MB)
- Thumbnail: `media/{slug}-thumb.png` (1080x1920). If the app only lets you pick a frame, pick the first one.

## Title
```
{title}
```

## Description
```
{desc}

{tags}
```

## Pinned comment (post it, then pin it)
```
{pin}
```

## Upload settings
- Audience: No, it's not made for kids
- Altered content: No (animation with a synthetic narrator, nothing realistic)
- Category: Education
- Music: add none in the app (the video has its own; a licensed track cuts the revenue share)
- Comments: on
"""
    (out / "publish-kit.md").write_text(kit)
    print(kit)


if __name__ == "__main__":
    main()
