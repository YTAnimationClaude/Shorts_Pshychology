#!/usr/bin/env python3
"""Validate a video folder against the channel rules before any render.
  .venv/bin/python tools/check.py <slug> [--final]     exit 1 on errors, warnings are printed
Rules come from CLAUDE.md / docs/SCRIPT_GUIDE.md / docs/FACTCHECK.md."""
import json, re, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
WORDS_MIN, WORDS_MAX, DUR_MAX = 95, 140, 59.0
# Idea Board fast flow (owner, 2026-12-05: "remove them"): with LB_AUTOMATIC=1 the wording, DOI and citation checks are off.
AUTOMATIC = __import__("os").environ.get("LB_AUTOMATIC") == "1"
BANNED = [  # medical / clickbait / low-trust wording (research/04)
    r"\bcures?\b", r"\btreat(s|ment|ing)?\b", r"\bdiagnos\w*", r"\bheal(s|ing)?\b", r"\bdetox\w*", r"\brewire\w*", r"\bhacks?\b",
    r"\bstudies show\b", r"\bscientists? (have )?proved?\b", r"\bpsychology says\b", r"\bproven\b", r"\bproves?\b",
    r"\bdark psychology\b", r"\bmanipulat\w*", r"\bnarcissis\w*", r"\byou have (adhd|depression|anxiety|autism|ocd)\b", r"\bsigns? (you|he|she|they)\b",
    r"\b100 ?%\b", r"\bguaranteed?\b",
]
EMOJI = re.compile("[\U0001F000-\U0001FAFF\u2600-\u27BF\u2B00-\u2BFF\uFE0F\u200D\u2190-\u21FF\u2300-\u23FF]")
ABSOLUTES = [r"\beveryone\b", r"\balways\b", r"\bnever fails\b", r"\bnobody\b"]


def main():
    slug = sys.argv[1]; d = ROOT / "videos" / slug
    if slug.startswith("_"): sys.exit(f"{slug} is a test card, not a video")
    final = "--final" in sys.argv                      # stricter gate before credits are spent
    errors, warns = [], []
    E, Wn = errors.append, warns.append
    try: script = json.loads((d / "script.json").read_text())
    except Exception as e: sys.exit(f"script.json unreadable: {e}")
    beats = script.get("beats", [])
    ids = [b.get("id") for b in beats]
    if len(ids) != len(set(ids)) or not all(re.fullmatch(r"[A-Za-z0-9_]+", i or "") for i in ids): E("beat ids must be unique and match [A-Za-z0-9_]+")
    said = " ".join(b["say"] for b in beats if b.get("say"))
    n = len(said.split()); holds = sum(float(b.get("hold", 0)) + float(b.get("pause", 0)) for b in beats)
    est = n / 2.9 + holds + 0.16 * len(beats)
    lo, hi = (70, 90) if script.get("length_test") == "short" else (WORDS_MIN, WORDS_MAX)  # length test (learn, 2026-12-20)
    if n < lo or n > hi: Wn(f"script has {n} spoken words (target {lo}-{hi})")
    if script.get("length_test") == "short" and est > 37: Wn(f"length_test short: estimated {est:.0f}s, aim for 28-36s (docs/SCRIPT_GUIDE.md, Targets)")
    if est > DUR_MAX: E(f"estimated duration {est:.0f}s exceeds {DUR_MAX:.0f}s (Shorts over 60s lose the loop and risk claim blocks)")
    if script.get("format") not in ("try-it", "experiment", "myth-or-real", "why-you"): E("script.format must be one of: try-it, experiment, myth-or-real, why-you")
    first = next((b["say"] for b in beats if b.get("say")), "")
    if len(first.split()) > 12: Wn(f"hook line is {len(first.split())} words; keep the first line to 6-12 words")
    if re.match(r"(stare|look|count|close|hold|watch|read|say|try|find|listen|sit|keep|cross|press|cover|follow|touch|circle|pick|meet|remember|imagine|here)\b", first.strip(), re.I) or re.match(r"(a|an|the|they)\s", first.strip(), re.I):
        Wn("hook opens on an instruction or a scene; open on a 'Your brain...' claim and put the instruction or scene second (docs/SCRIPT_GUIDE.md, Hooks)")
    post = (d / "post.md").read_text() if (d / "post.md").exists() else ""
    if not post: E("post.md missing (title, description, hashtags)")
    for label, text in (("script", said + " " + script.get("title", "")), ("post.md", post)):
        for pat in ([] if AUTOMATIC else BANNED):
            for m in re.finditer(pat, text, re.I): E(f"{label}: banned wording '{m.group(0)}' (see docs/FACTCHECK.md)")
    # Owner, 2026-12-06: no references in the video, on screen or spoken (the captions show every spoken word).
    # Always on, also in the automatic flow.
    # Videos made before the rule (already on YouTube) are exempt, so the self-test can still check the pilot.
    legacy = slug == "motion-induced-blindness" or (d / "published.json").exists()
    REF = re.compile(r"(?i:\bet al\b|\bpublished in\b|\bjournal\b|\bdoi\b)|10\.\d{4,9}/|\b(?:Nature|Science|Psychological Science|PNAS|Lancet|Cognition|Perception)\b(?= in \d{4}|,? \d{4}| ?·)|\bin (?:the journal )?(?:Nature|Science|PNAS|Lancet)\b")
    for b in ([] if legacy else beats):
        for m in REF.finditer(b.get("say") or ""): E(f"script beat '{b.get('id')}': '{m.group(0)}' names a reference; say 'in one study' or 'researchers found' (owner, 2026-12-06: no references in the video)")
    for pat in ABSOLUTES:
        for m in re.finditer(pat, said, re.I): Wn(f"script: absolute '{m.group(0)}' — prefer 'most people', 'on average', 'often'")
    src = (d / "sources.md").read_text() if (d / "sources.md").exists() else ""
    dois = set(re.findall(r"10\.\d{4,9}/[^\s)\]>]+", src))
    if len(dois) < 2 and not AUTOMATIC: E(f"sources.md needs at least 2 sources with DOIs (found {len(dois)})")
    if "TODO" in src or "TODO" in post: E("TODO left in sources.md / post.md")
    if re.search(r"not re-verified|from memory|unverified", src, re.I) and not AUTOMATIC:
        (E if final else Wn)("sources.md marks a citation as unverified: verify it (./short sources) before the final render")
    if post:
        m = re.search(r"^## Title\s*\n+(.+)$", post, re.M)
        title = m.group(1).strip() if m else ""
        if not title: E("post.md: '## Title' section missing")
        elif len(title) > 60: Wn(f"post title is {len(title)} chars; hits average ~40, keep under 60")
        if EMOJI.search(title): E("post.md: no emojis in titles (owner rule)")
        if not re.search(r"^## Pinned comment\s*\n+\S", post, re.M): E("post.md: '## Pinned comment' section missing")
        if len(re.findall(r"(?<!\w)#\w+", post.split("## Hashtags")[-1])) > 3: Wn("more than 3 hashtags; 0-3 is plenty")
    scene = (d / "scene.js").read_text() if (d / "scene.js").exists() else ""
    if not scene: E("scene.js missing")
    else:
        if not legacy and re.search(r"(?<![\w.])chip\(", scene.split("import", 1)[-1].split("\n", 1)[-1]): E("scene.js calls chip(): no references on screen (owner, 2026-12-06); remove it")
        for m in ([] if legacy else re.finditer(r"(?:headline|label|kicker|bigNumber|stamp|el)\([^)]*?(et al|Nature ?·|Psychological Science|PNAS|Lancet|doi\b|10\.\d{4,9}/)", scene)):
            E(f"scene.js shows a reference on screen ('{m.group(1)}'); no references in the video (owner, 2026-12-06)")
        if re.search(r"Math\.random|Date\.now|setTimeout|setInterval|requestAnimationFrame", scene): E("scene.js must be deterministic: no Math.random/Date/timers (use ctx.rng, ctx.onFrame, the timeline)")
        if re.search(r"wordmark\(", scene): E("scene.js: the channel name must not be shown in videos (owner rule)")
        if "thumbAt" not in scene: Wn("scene.js should export thumbAt (time of the thumbnail frame)")
    for w in warns: print("warn :", w)
    for e in errors: print("ERROR:", e)
    if AUTOMATIC: print("note : LB_AUTOMATIC=1, wording, DOI and citation checks are off (owner, 2026-12-05)")
    print(json.dumps({"slug": slug, "words": n, "estimated_seconds": round(est, 1), "sources_with_doi": len(dois), "errors": len(errors), "warnings": len(warns)}))
    sys.exit(1 if errors else 0)


if __name__ == "__main__":
    main()
