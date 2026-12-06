# Fact-check and policy rules

Evidence and the full tables: `research/04-policy-and-accuracy.md`. This page is the working checklist.

## What the channel is allowed to be

Explanations of how perception, attention, memory, decisions and social behaviour work, with sourced claims. It is never medical or mental-health advice.

**Never**
- Diagnose, treat, cure or advise ("you have X if…", "signs of…", "do this to fix…").
- Contradict health-authority guidance or discourage professional care or medication.
- Give the narrator credentials or a human-expert persona.
- Teach manipulation ("dark psychology"), sell supplements or "brain hacks", or run diagnosis-style quizzes.
- Show methods or detail of self-harm or eating disorders.
- Present a debunked classic as fact. Stanford Prison Experiment, ego depletion, power-pose hormones, "10 % of the brain", left/right-brain types, learning styles, 21-day habits, the goldfish attention span, the "lizard brain" and the Mozart effect are myth-check material only.

**Caution topics** (allowed, non-graphic, sourced, with a help-seeking line in the description): depression, anxiety, ADHD, autism, trauma. Do not start the channel with them.

## Sourcing standard

1. Preferred: meta-analyses, systematic reviews, registered or multi-lab replications.
2. Then: the original peer-reviewed study plus its best replication.
3. Textbooks and consensus statements for background.
4. Press releases and journalism only as pointers; Wikipedia, blogs, other videos and AI output are never the cited source.

At least **2 independent sources with DOIs** per video. The headline claim needs a replication or review behind it, otherwise the script says "in one study". Every number on screen traces to a specific paper.

## `sources.md` (one per video)

One row per factual sentence in the script:

| Claim (as worded in the script) | Source | DOI | Status | Checked |
|---|---|---|---|---|
| "first described in the journal Nature in 2001" | Bonneh, Cooperman & Sagi (2001). Motion-induced blindness in normal observers. *Nature* 411, 798–801 | 10.1038/35081073 | robust | DOI resolves, abstract read |

Status is one of: robust, mixed, overstated, one-study, debated. "Checked" records what was actually verified in this session; never copy a citation from memory or from AI output without resolving the DOI.

## Pre-publication checklist

1. Every factual sentence maps to a row in `sources.md`.
2. Every DOI resolves and the abstract supports the claim.
3. Replication status checked (B6 table in `research/04`, then a search for replications and retractions).
4. Effect sizes worded honestly: "most people", "on average", "about X %". No "always", "everyone", "proves".
5. The sample is named where it matters ("in 900 US children").
6. Visuals do not overclaim: no glowing brain regions the study did not measure.
7. Title and thumbnail promise only what the video delivers.
8. No cure, treat or diagnose language; nothing discouraging care. (The description carries no "not medical advice" line since the owner's edit of 2026-12-05.)
9. Nothing graphic; no flashing above 3 Hz.
10. No near-duplicate of an earlier upload; the format differs from the previous video.
11. Only audio synthesised in this repo; only visuals made in this repo.
12. Upload settings: not made for kids; AI disclosure is not required for animation with a generic synthetic voice, but tick it if anything realistic is ever synthesised.

`./short check <slug>` enforces the mechanical parts (banned words, source count, length; since 2026-12-06 no citation chip and no disclaimer line). `./short sources <slug>` resolves every DOI so the citation details can be compared with the real record; `./short final` and `./short kit` refuse while any row is marked unverified.
