# Decisions and the evidence behind them

Set on 2026-12-03 from the four reports in `research/`. Change a decision only with new evidence, and record it here.

| Decision | Why | Evidence |
|---|---|---|
| Positioning: "experiments you can run on your own brain"; one effect or one study per Short, felt first, explained second, study named on screen | No psychology-native brand leads Shorts; the biggest "science of you" numbers belong to general-science channels. The rigorous, experiment-based slot is open (SciShow Psych ended 2022, BrainCraft inactive). Interactive illusions and self-tests reach 10–32 M views in the niche. | `research/02` §1, §4; `research/01` topics |
| Code-rendered flat 2D, one palette, one mascot; no stock footage or AI images | Stock + TTS "psychology facts" is the crowded, weak tier and the look YouTube's inauthentic-content policy targets. Distinctive, consistent styles scale (Kurzgesagt, The Paint Explainer). Code rendering makes exact perceptual stimuli possible. | `research/02` §2, §3 |
| 35–50 s, cap 59 s, 100–135 words, ~170 wpm | Median length of 59 high-view niche Shorts is 42 s; 73 % run 31–60 s. Measured narration pace ~175 wpm. Shorts over 60 s with any claim are blocked. | `research/01` length, pacing |
| Frame 0 is the hook; the first line is a "Your brain…" claim (owner, 2026-12-12), the instruction or scene second, never the concept name | Viewed-vs-swiped is the first gate. Until 2026-12-12 hooks opened on an instruction or scene; 16 of the first 22 Shorts stalled at 1,000 to 1,400 views and the experiment and myth videos did worst, so the surprise moved into the first line. | `research/01` hooks; `docs/SCRIPT_GUIDE.md`, "Hooks" |
| End on the payoff line, seamless loop, no call to action | Only 9 of 48 hits end with any CTA; replays count toward views; top channels cut on the payoff. | `research/01` structure |
| Captions 1–3 words, bold white, yellow active word | The common pattern across the hits and the visual leaders. | `research/01` pacing; `research/02` §2 |
| Four rotating formats, bespoke scene per video | YouTube's July 2025 "inauthentic content" rule and its 2026 follow-ups target templated, mass-produced videos; original value per video is what survives. | `research/04` A3, A4 |
| Never diagnose or advise; hedge and cite; myth-check shaky classics | Medical-misinformation and monetisation rules; AI personas posing as health experts cannot be monetised; half of the top mental-health TikToks contained misinformation. | `research/04` A1–A5, B6; `research/02` §3 |
| All audio synthesised in the repo | Any Content ID claim blocks a >60 s Short and licensed tracks cut the revenue share. | `research/04` A3; `research/03` audio |
| −14 LUFS, true peak ≤ −1.5 dBTP, music ~22 dB under the voice while it speaks (12 dB under in silences) | Common platform practice; YouTube publishes no spec. | `research/03` audio |
| Final voice: Nichalia Schwartz – Bright and Friendly on `eleven_v4`; draft voice Kokoro `af_heart` | ElevenLabs default voices retire 31 Dec 2026 and are the over-used "AI voice"; a bright conversational educator voice separates the channel from the deep dramatic male TTS of template channels; long notice period. | `research/03`; `docs/VOICE.md` |
| Name: Lobe & Behold | "Psychology/Brain/Mind + noun" names are saturated; a made-up or mascot name with a free handle was recommended. | `research/02` §5; `channel/README.md` |
| The channel name is never kept on screen in videos | Owner instruction, 2026-12-03. | — |
| No emojis in titles; a pinned comment text ships with every video | Owner instruction, 2026-12-04. (The research had noted that the biggest channel ends titles with one emoji; the owner's preference overrides it.) | — |
| Not made for kids; restrained mascot, dark adult palette | Cute cartoon styles push channels into the made-for-kids class. | `research/04` A3 |
| Safe zone: stage x 70–1010, y 290–1200; captions centred near y 1300; nothing that matters below y 1400 | No official spec; third-party guides disagree, so the conservative box holds everything that matters and the bottom 500 px is background only. | `research/02` §2 |
