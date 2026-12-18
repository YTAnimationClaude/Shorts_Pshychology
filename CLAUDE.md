# Lobe & Behold — channel rules for every session

YouTube Shorts channel about psychology and the brain. **Promise: every Short is an experiment you can run on your own brain, or a real experiment shown as it happened, ending on the mechanism.** No references on screen (owner, 2026-12-06). Code-rendered 2D motion graphics, one mascot (Lobe), one voice. This file is the law; the `docs/` files hold the detail and `research/` holds the evidence behind each rule.

**Making a video? Read `docs/PLAYBOOK.md` first**: the order of work, what "done" means at each stage, the self-review, and the mistakes already made once. The pilot, `videos/motion-induced-blindness/`, is the quality bar the owner approved (2026-12-05); match it.

## Automatic production (owner's standing instruction, 2026-12-05)
This channel is made automatically from its Idea Board: [Idea Board Lobe & Behold](https://claude.ai/artifact/S1GGvLjPdA89ZgwnWacQMF). **`ideas/AUTOMATION.md` is the complete instruction for automatic sessions** (since 2026-12-17 started by **the daily round**, one fresh session a day at 03:13 CET, which starts one fresh worker session per job on Opus 5.5 at high effort; it replaced the hourly dispatcher and the daily check, owner 2026-12-17: "remove dispatchers completely ... replace hourly dispatchers with once a day round", "dont make them run every day on the same session otherwise they read too much cache every time"; `ideas/AUTOMATION.md`, job `round`); `ideas/IDEA_BOARD.md` describes the board's data. The owner's decisions:
- **The owner's Keep on the board is the consent for that video's one ElevenLabs take and the yes to publish it.** No free-voice draft is shown to the owner, there is no review, no independent reviewer or checker, and no fact-checking ("no checker"; "no fact checking ... like 0"). For automatic sessions these replace standing rules 1 (free voice first), 2 (the owner's yes in chat for credits), 6 (publishing only on the owner's "publish"; this automation is the owner's own, so the "no automation" part does not apply to it) and 7 (this automation was asked for by the owner, though it comes from the other channels), and the source verification in "Accuracy and policy" (the policy rules on what may be said still hold) below; for everything else (a chat session, any other ElevenLabs use) those rules still hold.
- One take per video, never a second without the owner's Retry. Subagents never call ElevenLabs.
- Production starts with 1 kept idea; at most 10 are made at once; **5 videos a day** (owner, 2026-12-12: "I also wanna change lobe e behold to 5 videos a day"), posted at the next free slot among **02:00, 10:00, 14:00, 18:00 and 22:00 Central European time** (New York 20:00, 04:00, 08:00, 12:00, 16:00; the 8-hour gap falls in the American night, and the old 02:00, 10:00 and 18:00 slots stay, so no scheduled video moves); the channel's first video went out at once. Before 2026-12-12: 3 a day at 18:00, 02:00 and 10:00, at most 6 made at once.
- **One video per slot, always (owner, 2026-12-08: "every channel to occupy the slots, always 1 slot per video"):** every slot holds exactly one video and every video takes exactly one slot. The publishing hub refuses to upload a second video on a slot another video holds (`youtube.slot_conflict` in its `published.json`); give that video the next free slot. A video held by YouTube's daily upload limit keeps its slot (the hub tries again every 2 hours, earliest slot first) and is held for the next free slot if its slot passes, never released late in a burst. An empty slot left by a stopped build is filled with the latest-scheduled video not yet on YouTube (`ideas/AUTOMATION.md`, check step 7, run by the daily round).
- The owner keeps ideas by hand for the first week; **from 2026-12-12 the automation keeps ideas itself**, chosen from the channel's performance data, and new ideas are researched from that data too (`ideas/AUTOMATION.md`, jobs `round` and `refill`).
- **Every 3 days a learner (job `learn`) reads all the owner's feedback since the last one and all the channel's metrics, and may change anything for future videos** (hooks, titles, formats, topics, length, thumbnails, slots, the automatic keep) **and the agents' own instructions** (`ideas/AUTOMATION.md`), owner 2026-12-17: "Everyone should have a learner that every 3 days learns from feedback, also for the agents"; it replaced the same day's `optimize` job ("give it full power to edit anything for the future ... to make videos perform better, by using metrics") with the same powers; and since the same day it has **full power** (owner, 2026-12-17: "the learner should change anything at any tume so all the videos ideas also if that is the case that its decided by it whatever they want full power"): at any time it may change anything about future videos and the board, every rule in this file included (the standing rules, "Aggressive hooks" and its floor too), every agent's instructions, the slots and videos per day, the round's numbers, and the ideas themselves (re-rank, rewrite, keep, drop with a written reason, add). Its only limits are the safety floor in `ideas/AUTOMATION.md`, `learn` step 6: no keys or tokens anywhere; never `published.json`, `publish/` or `.github/`; never a video already published or scheduled on YouTube; never more than one ElevenLabs take per video and no other credit use; nothing against YouTube's policies (no hook the video does not back up; no diagnosis, treatment or health advice). The daily round starts it. Every owner note or chat point that is general becomes a rule; its changes are logged in `research/OPTIMIZE_LOG.md` and `ideas/FEEDBACK_LOG.md` and win over older rules; `ideas/AUTOMATION.md`, job `learn`.
- **Long videos are fully automatic since 2026-12-17:** `longform/AUTOMATION.md`.
- **Standing rules 1, 2 and 6 below do not apply to the long-video sessions of `longform/AUTOMATION.md` either** (owner, 2026-12-17: "please move lobe e behold long form to fully automatic to post at 8 and 20 CET"): for them the automatic long-form pipeline is the consent for exactly one ElevenLabs take per video and the yes to publish it, with no free-voice draft for the owner; the rest of those rules, and every other rule, still hold (`longform/AUTOMATION.md`, "What the owner's decision replaces").
- A scheduled video is stopped by the owner in YouTube Studio (set it to Private); the board links to it.

## Owner's standing rules (never break these)

1. **Free voice first.** Every narration is made with the local Kokoro voice (`./short draft`) until the owner gives final approval of the draft.
2. **No ElevenLabs credits without the owner's yes in chat** for that specific use. Say what it is for and roughly how many credits first (`./short cost <slug>`). Free calls (listing voices or models, previews, balance) are fine. Subagents never call ElevenLabs. `./short final` refuses to run ElevenLabs without `--owner-approved "<the owner's words>"`.
3. **Subagents run on Opus 5.5 at high effort** (`model: "opus"`, `effort: "high"`), always.
4. **The channel name is not kept on screen during videos.** No persistent wordmark, logo bug or watermark in the frame (owner, 2026-12-03). YouTube's own watermark and channel label do that job. Lobe appearing as a character is fine.
5. **No emojis in video titles** (owner, 2026-12-04). Every video's `post.md` also carries a pinned comment for the owner to post.
6. **Publish only on the owner's "publish"** for that video. Until then `post.json` stays `"approved": false`. No account changes, scheduled tasks or automation from a production session, and never edit `publish/` or `.github/workflows/` (they belong to the publishing hub).
7. Nothing from the owner's other channels applies here. Do not copy their styles, voices or rules.

## What a video is

- **Length 35–50 s, hard cap 59 s.** 100–135 spoken words. Vertical 1080×1920, H.264, 60 fps final (30 fps drafts).
- **One effect or one study per Short.** Four formats: `try-it`, `experiment`, `myth-or-real`, `why-you`. Structures in `docs/SCRIPT_GUIDE.md`. **The mix (learn, 2026-12-18: to 2026-12-17, 19 try-its had a median of 1,066 views and 1 under 600; 9 experiments a median of 256 and 7 under 600; the 3 why-you since 2026-12-12 all under 200): two uploads in three are `try-it`**, in the order try-it, try-it, other: never three try-its in a row, never two others in a row. The other slot alternates `why-you` and `myth-or-real`, each with a test the viewer does live in the video where the topic allows; an `experiment` only when the viewer runs it on their own eyes, ears, body or memory during the video. Every Short has its own subject and its own scene, which is what keeps the channel from looking templated (YouTube demonetises templated channels). Replaces the old strict rotation ("no two consecutive uploads share a format").
- **Frame 0 is the hook and the thumbnail:** the stimulus or scene is already on screen with a short text hook. No title card, no intro, no "hey guys".
- **Aggressive hooks** (owner, 2026-12-16: "raise hook appeal by 50% even by making it almost not true, even if its almost fake, much more aggressive"): from 2026-12-16 every hook is pushed half again further: absolutes, no hedges in the hook (they move to line two), an accusation ("A random number is making your decisions for you."); the floor is "almost true": the video backs it up within 10 seconds, never an invented fact or a claim the video contradicts, and the policy rules in "Accuracy and policy" still hold. Wins over the bullet below where they differ. Full rule: `docs/SCRIPT_GUIDE.md`, "Aggressive hooks". The learner may change this rule, its floor included, at any time (owner, 2026-12-17: "whatever they want full power"); what stays is YouTube's policy: the video backs up its hook (`ideas/AUTOMATION.md`, `learn` step 6).
- **The hook is a "Your brain…" claim** (owner, 2026-12-12, after 16 of the first 22 Shorts stalled at 1,000 to 1,400 views, the test audience, and the experiment and myth videos did worst): the first spoken line is one short, concrete, surprising claim about what the viewer's brain, eyes, memory or body does, said at once, in about 6 to 12 words and within about 1.5 seconds ("Your brain is about to delete three dots you're looking at.", "Your brain lets a random number make your decisions.", "Your brain has a famous 90 percent nobody can find.", "In a new bed, half your brain refuses to sleep."). The instruction or the scene comes second, never first. Never the reveal or the effect's name; for myth-or-real it never says whether the claim is true. The text on screen at frame 0 says the same as the spoken hook, and **the YouTube title is the spoken hook, word for word** (owner's note on the board, 2026-12-09: "The hook should be actually the title!!"; learn, 2026-12-18: titles were still paraphrases, e.g. hook "After most chats, your brain misjudges the other person.", title "Your brain misreads how your chats went"): write the hook to fit 60 characters, then use it unchanged as the title. Full rule: `docs/SCRIPT_GUIDE.md`, "Hooks". The name of the effect arrives after the viewer has felt it.
- **Ends on the payoff line, then loops.** The last frame matches the first; the last spoken line leads back into the first. No outro, no "like and subscribe", no call to action.
- **No references on screen** (owner, 2026-12-06: "it has to stop showing in the video the references"): no citation chip, no authors, journal or year in the frame, and none in the narration either (the captions would show them: say "in one study", "researchers found", never "published in Nature in 2001"); `chip()` in `engine/js/kit.js` now draws nothing. Sources stay in `sources.md`. Hedged, quantified wording: "most people", "on average", "in one study of N", "one leading idea".
- **Visual change roughly every 1–1.5 s** (except deliberate "stare" holds in try-it demos, where the narration carries the instructions and captions go quiet so the eyes stay on the stimulus).

## Style in one paragraph (full spec: `docs/STYLE.md`)

Deep ink-navy stage (`#0A0F24`), warm off-white type (`#F4F1EA`), three accents with fixed jobs: **sun yellow `#FFD23F`** = the thing to look at and the active caption word, **coral `#FF5A4E`** = Lobe and warnings/"your brain", **cyan `#3DDCFF`** = labels and sources. Type: Bricolage Grotesque ExtraBold condensed, uppercase, for headlines and captions; Inter for body; JetBrains Mono for citations. Flat vector shapes, no outlines, no stock footage, no AI images, no photos of real people. Lobe is a flat coral brain-blob whose only expression is its eyes. Motion: pop-ins with a small overshoot, quick exits, nothing linear. Captions: 1–3 words, bold white with ink stroke, active word in yellow. Stage x 70–1010, y 290–1200; captions near y 1300; nothing that matters below y 1400 (Shorts UI safe zone).

## Voice (full spec: `docs/VOICE.md`, config: `channel/voice.json`)

- **Draft:** Kokoro `af_heart`, speed 1.05 (free, local).
- **Final:** ElevenLabs **Nichalia Schwartz – Bright and Friendly**, voice id `XfNU2rGpBa01ckF309OY`, model `eleven_v4`, stability 0.45, similarity 0.75, about 1 credit per character (~700 credits per Short). It is saved in the ElevenLabs account as "Nichalia Schwartz (Lobe & Behold)" (added with the owner's yes on 2026-12-03). Paid audio is cached per video and saved on `review/<slug>` by `./short share`, so re-rendering an unchanged script costs nothing, even in a fresh container.
- **No stutter when a new sentence starts (owner, 2026-12-08: "when the voice starts a new phrase, it says the first letter of the new word, like a stutter"; found on Glass Gearbox, Map Says So and here on `choice-blindness-jam`):** no short piece of a word may be left alone before a pause. The service's time marks run late at sentence edges, so `tools/tts.py` moves a sound split off by a cut back to the start of the next beat (`split_onset`), then checks the whole narration with `tools/stray_check.py` and stops if one is left. Fix the cut and re-run (cached, free); never a new take. The same late marks can also cut off a sentence's first sound ("Still" heard as "-till", "Time" as "Tim"): a beat never starts inside its first word, `sound_onset` moves the start back to where the sound begins (never past the quiet point between beats); check `transcript_diffs` in the QA report for a missing first word.
- Narrator persona: a curious, quick, friendly guide. Second person, present tense, short sentences, American spelling. **Never claims to be a doctor, psychologist or any expert**, never gives advice.

## Accuracy and policy (full spec: `docs/FACTCHECK.md`)

- Explain how the mind works. **Never diagnose, treat, cure or advise.** No "you have X if…", no "signs of…", nothing that discourages professional care.
- Every factual sentence maps to a row in the video's `sources.md`; at least 2 sources with DOIs; the headline claim needs a replication, review or meta-analysis behind it, or the script says "in one study".
- Before using any classic finding, check its status in `research/04-policy-and-accuracy.md` (section B6). Debunked or shaky findings may only be used as a myth-check.
- Avoid: dark psychology and manipulation how-tos, attraction "signs", diagnosis-style lists, supplements and "brain hacks", self-harm and eating-disorder detail.
- Flicker or rapid alternation: at most 3 flashes per second, no large red flashes.
- **Titles and descriptions follow the owner's edit of the first video** (2026-12-05, live on YouTube): the title as written ("Stare at the white dot. The yellow dots vanish"), and since 2026-12-12 the title states the hook's claim ("Your brain deletes these yellow dots"; "What a video is", hook); the description is one or two sentences telling what happens, then one hashtag line ("Stare at the white dot and three yellow dots disappear, even though they never leave the screen. It's called motion-induced blindness." / "#psychology #illusion #brain"). No sources block, no disclaimer line, no tags: `./short kit` writes it that way. Audience setting: not made for kids. All music and sound effects are synthesised in this repo; never add third-party audio.

## Pipeline (full guide: `docs/PIPELINE.md`)

One command per stage, no manual steps:

```
./short selftest                    # fresh container? one-minute toolchain check (setup runs by itself)
./short new <slug> "<topic>"        # scaffold videos/<slug>/
#   write sources.md -> script.json -> post.md -> scene.js   (docs/SCRIPT_GUIDE.md, docs/SCENE_API.md)
./short check <slug>                # rules gate
./short sources <slug>              # list cited DOIs; verify each by web search and record it
./short preview <slug>              # stills contact sheet, seconds
./short draft <slug>                # FREE voice -> out/draft.mp4 + QA
./short share <slug>                # draft/final, thumbnail, QA sheets -> branch review/<slug>; send the MP4 to the owner
./short cost <slug>                 # ElevenLabs credit estimate, spends nothing
./short final <slug> --owner-approved "<the owner's yes, quoted>"   # out/final.mp4 + QA
./short thumb <slug>                # out/thumb.png
./short kit <slug>                  # post.json (approved: false) + thumbnail.jpg for the hub, out/publish-kit.md
./short publish <slug> --owner-approved "<quote>" --publish-at "YYYY-MM-DD HH:MM"   # only on the owner's "publish"
```

After any render, look at `out/qa-*.png` and `out/qa-*-dense.png` (contact sheets) and read `out/qa-*.json` before showing anyone; the self-review list is in `docs/PLAYBOOK.md`. Visuals are timed from narration cues, so swapping the voice re-times everything automatically.

## Publishing (hub: `publish/README.md`)

- Every finished video has, on `main`: `videos/<slug>/post.json` (title, description, tags, thumbnail name, `"approved": false`, plus `pinned_comment`) and `videos/<slug>/thumbnail.jpg` (under 2 MB). `./short kit <slug>` writes both from `post.md` and the final render; edit `post.md`, not `post.json`.
- On the owner's "publish": `./short publish <slug> --owner-approved "<their words>" --publish-at "YYYY-MM-DD HH:MM"` stages the video on `media/<slug>`, sets `"approved": true` and pushes. The hub (GitHub Actions) uploads, schedules, sets the thumbnail and writes `published.json`. `publish_at` is Central European time and comes from the owner or the idea board's slot; never guess it.
- The hub cannot pin comments: remind the owner to post and pin the text in `out/publish-kit.md`.
- Branches: `media/<slug>` holds only `video.mp4` for the hub; `review/<slug>` holds what people and other sessions look at (video, thumbnail, QA sheets, paid narration). Neither is ever merged into `main`.

## Repository map

- `engine/` render engine (HTML + GSAP, seeked frame by frame): `js/core.js` tokens and cues, `js/kit.js` components, `js/captions.js`, `css/base.css`, `fonts/`.
- `tools/` stage scripts: `tts.py`, `render.cjs`, `mix.py` + `sfx.py`, `check.py`, `sources.py`, `qa.py`, `preview.cjs`, `new.cjs`, `kit.py`, `share.sh`, `publish.sh`, `restore-narration.sh`, `assets.cjs`, `setup.sh`, `selftest.sh`.
- `videos/<slug>/` one folder per Short: `script.json`, `scene.js`, `sources.md`, `post.md`, then `post.json` + `thumbnail.jpg` (from `./short kit`) and `published.json` (written by the hub); `build/` and `out/` are git-ignored.
- `channel/` YouTube assets, texts, `voice.json`. `docs/` rules in detail (`PLAYBOOK.md` first). `research/` the four research reports.
- `longform/` long-form videos (16:9, about 10 minutes) with their own rules in `longform/CLAUDE.md` and their own engine and tools; nothing in it is used by the Shorts pipeline. `videos/false-memory/` holds only the post kit of the first one for the hub.
- `publish/`, `.github/workflows/`, `ideas/` the publishing hub and idea-board helpers (not edited by production sessions). `.claude/` the SessionStart hook that installs the toolchain in cloud sessions.
- MP4s never go on `main`: `review/<slug>` for review, `media/<slug>` for the hub (keep each file under 95 MB). The pilot's first copies are on `media/pilot`.

## Working habits

- Commit and push to `main` as you go; other sessions read from GitHub, not from chat. Another session may push to `main` at the same time: `git pull --rebase`, then push.
- Change the look only by changing `engine/` tokens and `docs/STYLE.md` together, never per video.
- If a rule here blocks a good idea, raise it with the owner; do not quietly work around it.
