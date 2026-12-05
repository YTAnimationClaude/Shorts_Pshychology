#!/usr/bin/env python3
"""Build the publish kit for a finished video, in the shape the publishing hub reads (publish/README.md).

  .venv/bin/python tools/kit.py <slug>

Writes, from videos/<slug>/post.md and the final render:
  videos/<slug>/post.json       the hub's input. "approved" stays false and "publish_at" stays as it is:
                                this tool never approves and never invents a posting time.
  videos/<slug>/thumbnail.jpg   the custom thumbnail the hub uploads (must be under 2 MB), from out/thumb.png
  videos/<slug>/out/publish-kit.md   the same texts for a person, including the pinned comment
                                     (the hub cannot pin comments; that is done by hand in YouTube Studio)
Refuses if the final video, the thumbnail or a clean final QA report is missing, or a citation is unverified."""
import os, json, re, subprocess, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CONFIG = json.loads((ROOT / "publish" / "config.json").read_text()) if (ROOT / "publish" / "config.json").exists() else {}


def section(post, name):
    m = re.search(rf"^## {re.escape(name)}\s*\n(.*?)(?=^## |\Z)", post, re.M | re.S)
    return m.group(1).strip() if m else ""


AUTOMATIC = os.environ.get("LB_AUTOMATIC") == "1"   # Idea Board fast flow: no source checks (owner, 2026-12-05)


def main():
    slug = sys.argv[1]; d = ROOT / "videos" / slug; out = d / "out"
    post = (d / "post.md").read_text()
    title, desc, hashtags, tags_raw, pin = (section(post, n) for n in ("Title", "Description", "Hashtags", "Tags", "Pinned comment"))
    problems = []
    if not (out / "final.mp4").exists(): problems.append("out/final.mp4 missing (run ./short final)")
    if not (out / "thumb.png").exists(): problems.append("out/thumb.png missing (run ./short thumb)")
    qa = out / "qa-final.json"
    if not qa.exists(): problems.append("out/qa-final.json missing (run ./short qa)")
    elif json.loads(qa.read_text()).get("errors"): problems.append(f"final QA has errors: {json.loads(qa.read_text())['errors']}")
    src = (d / "sources.md").read_text().lower() if (d / "sources.md").exists() else ""
    if not AUTOMATIC and re.search(r"not re-verified|from memory|unverified", src): problems.append("sources.md still has unverified citations (./short sources, then record what was checked)")
    for name, val in (("Title", title), ("Description", desc), ("Pinned comment", pin)):
        if not val or "TODO" in val: problems.append(f"post.md: '{name}' is empty or still TODO")
    if problems:
        for p in problems: print("ERROR:", p)
        sys.exit(1)

    # thumbnail next to post.json, under the hub's 2 MB limit
    thumb = d / "thumbnail.jpg"
    for q in ("2", "4", "7"):
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(out / "thumb.png"), "-q:v", q, "-update", "1", str(thumb)], check=True)
        if thumb.stat().st_size < 1_900_000: break
    assert thumb.stat().st_size < 2_000_000, "thumbnail.jpg is over 2 MB"

    # Owner's edit of the first video (2026-12-05): the description is the short story text and one hashtag line,
    # nothing else (no "Sources:" block, no disclaimer line), and no tags.
    story = re.split(r"^\s*Sources?:", desc, flags=re.M | re.I)[0]
    story = "\n".join(l for l in story.splitlines() if "not medical advice" not in l.lower()).strip()
    tags = []
    full_desc = f"{story}\n\n{hashtags}".strip()
    pj = d / "post.json"
    data = json.loads(pj.read_text()) if pj.exists() else {}
    data.setdefault("approved", False)                         # only the owner's "publish" flips this (./short publish)
    data["youtube"] = {"title": title, "description": full_desc, "tags": tags,
                       "category_id": str((CONFIG.get("youtube") or {}).get("category_id", "27")),
                       "made_for_kids": False, "synthetic_media": False, "thumbnail": "thumbnail.jpg"}
    caption = f"{desc.split(chr(10))[0]}\n\n{hashtags}".strip()
    ig, tt = CONFIG.get("instagram") or {}, CONFIG.get("tiktok") or {}
    if ig.get("user_id"): data["instagram"] = {"caption": section(post, "Instagram caption") or caption, "thumb_offset_ms": 0}
    if tt.get("open_id"): data["tiktok"] = {"caption": section(post, "TikTok caption") or caption}
    data["pinned_comment"] = pin                               # not posted by the hub: pin it by hand
    ordered = {k: data[k] for k in ("approved", "publish_at", "youtube", "instagram", "tiktok", "pinned_comment") if k in data}
    ordered.update({k: v for k, v in data.items() if k not in ordered})
    pj.write_text(json.dumps(ordered, indent=2, ensure_ascii=False) + "\n")

    q = json.loads(qa.read_text())
    kit = f"""# Publish kit — {slug}

Video: `out/final.mp4` ({q.get('duration')} s, {q.get('width')}x{q.get('height')}, {q.get('fps')} fps, {q.get('size_mb')} MB). Thumbnail: `thumbnail.jpg`.
The publishing hub posts the video, texts and thumbnail from `post.json` once the owner says "publish".
By hand afterwards: post the pinned comment below and pin it (YouTube Studio).

## Title
```
{title}
```

## Description
```
{full_desc}
```

## Pinned comment (post it, then pin it)
```
{pin}
```

## Upload settings (already in post.json)
- Audience: not made for kids
- Altered content: No (animation with a synthetic narrator, nothing realistic)
- Category: Education (27)
- Music: add none in the app (the video has its own; a licensed track cuts the revenue share)
"""
    (out / "publish-kit.md").write_text(kit)
    print(kit)
    print(json.dumps({"post_json": str(pj.relative_to(ROOT)), "approved": ordered["approved"], "publish_at": ordered.get("publish_at"),
                      "thumbnail_kb": thumb.stat().st_size // 1024, "platforms": [p for p in ("youtube", "instagram", "tiktok") if p in ordered]}))


if __name__ == "__main__":
    main()
