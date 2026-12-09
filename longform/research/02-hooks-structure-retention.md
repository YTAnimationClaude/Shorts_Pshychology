# 02 — Hooks, structure and retention for a 10-minute interactive video

Research for the first long-form Lobe & Behold video: about 10 minutes, 16:9, faceless, code-rendered, TTS narration (~150 wpm), US audience. Working format: the viewer runs 6–8 perception/attention/memory experiments on their own brain, tied together by one thesis ("you see your brain's best guess, not reality"), with a mechanism payoff after each and a final reveal.

Researched 2026-12-08. Web articles, newsletters, edited interview transcripts, YouTube Help pages and papers; no YouTube video was downloaded.

**How to read the evidence tags**
- **[YT]**: YouTube's own documentation or executives (most reliable on what the platform measures).
- **[paper]**: peer-reviewed research.
- **[creator]**: a named creator or strategist, quoted from an edited transcript, an interview write-up or a leaked document. This is practitioner knowledge, not controlled evidence.
- **[vendor]**: analytics-tool or agency blogs. Useful for rough benchmarks; methods are often undisclosed.
- **[unverified]**: I could not confirm it from a primary or near-primary source, or it is my own inference. Treat as a hypothesis to test on our own analytics.

---

## 0. The short version

1. **Confirm the click within ~7 seconds and deliver a first tiny payoff within ~15.** For us that means frame 0 is the first experiment already on screen (the thumbnail's stimulus), and the first illusion lands by 0:15. Then raise a *bigger* question than the thumbnail did. [creator: Galloway, DiGiovanni, Lawrence, Alter]
2. **Tell viewers the finish line and plant one loop that pays off at the very end** ("seven experiments; the last one has already started"). [creator: DiGiovanni/Max Joseph, MrBeast memo]
3. **Each experiment is a mini-video: setup, run, reveal, mechanism, bridge**, written with "but/therefore", never "and then". Each ends on a payoff and opens the next question in the same breath. [creator: Blackman, Colin & Samir/South Park]
4. **Re-engage at roughly 3:00 and 6:00 and turn the thesis at the midpoint.** [creator: MrBeast memo]
5. **The best reliable experiment goes first and the biggest reveal goes last.** The weakest goes just after the midpoint re-hook, never at slot 2. [creator: Galloway, MrBeast memo; ordering rule is my synthesis]
6. **Never signal the end.** Land the reveal, deliver one last callback line that echoes the opening, and cut. The end screen sits over the final 15–20 s of live visuals, not over a "thanks for watching" card. [creator: MrBeast memo; YT end-screen rules]
7. **Benchmarks to beat:** about 60%+ still watching at 0:30 (YouTube flags 50%+ as an above-typical intro), about 35–40% still there at 1:00 on a decent video, and an average view duration of about 3:00 (median) to 4:00+ (top quarter) for a 10-minute video. [YT, vendor]

The beat template is in section 6, the checklist in section 7.

---

## 1. The first 5, 15, 30 and 60 seconds

### 1.1 What YouTube measures

- **"Intro" = the percentage of your audience still watching after the first 30 seconds.** YouTube Studio's *key moments for audience retention* report shows it next to *top moments*, *spikes* (rewatched or shared moments) and *dips* (skipped or abandoned moments). For a weak intro, YouTube's own fix list is to change the thumbnail and title "to better reflect your video content" or to rework the first 30 seconds. [YT: support.google.com/youtube/answer/9314415]
- **Watch time is weighted by satisfaction.** YouTube says it counts "valued watchtime" using surveys where viewers rate a video 1–5 stars; only 4–5 star watches count as valued. Practical meaning: retention bought with bait that leaves people feeling tricked is discounted. [YT: blog.youtube "On YouTube's recommendation system"]
- **TV is now the main screen in the US.** In his 2025 annual letter, YouTube CEO Neal Mohan said TV had overtaken mobile as the primary device for YouTube viewing in the US by watch time, at over a billion hours of YouTube watched on TVs per day. Nielsen's Gauge puts YouTube at about 11.6–13.4% of all US TV-screen time during 2025; a later report put it at 15.8%. [YT exec via Hollywood Reporter, TV Technology; Nielsen] This matters for sections 3 and 4.

### 1.2 Benchmarks

| Metric | Figure | Source and reliability |
|---|---|---|
| YouTube "above typical intro" | ≥50% still watching at 0:30 | Reported by AIR Media-Tech from the Studio report [vendor, citing YT; exact YT threshold unverified] |
| Commonly quoted target at 0:30 | 60–70% "good", 80%+ "exceptional" | vidIQ, 1of10, others [vendor, unsourced] |
| Typical loss in the first 30 s | 20–40% of viewers | vidIQ, 1of10 [vendor, inconsistent] |
| Loss in the first 60 s | "55% of viewers drop off within the first 60 seconds" (10,000+ videos) | Retention Rabbit 2025, quoted by Stripo [vendor, report not seen: unverified] |
| MrBeast first minute | Losing 21M of 60M clickers in minute one is called "a reasonably good result" (i.e., ~65% still there at 1:00) | Leaked "How to Succeed in MrBeast Production" [creator, leaked; confirmed by employees to Rosanna Pansino, not by the company] |
| Average % viewed, 5–15 min videos | Median 30%, top quarter 41% | AIR Media-Tech, 21,755 long-form videos on 302 channels, 2025 [vendor, method partly described] |
| Average % viewed, 6–9 min videos | ~30% "realistic target"; platform average "low-to-mid 20s" | vidIQ [vendor] |
| What predicts better APV | Channel audits: videos that made their point in the first 5–15 s averaged >38% APV; videos spending 1–2 min on context fell below 30% | AIR Media-Tech audits [vendor, small sample] |

**Targets for our 10-minute video** [my synthesis from the table; unverified for this niche]:
- 0:30: ≥65% (floor 55%).
- 1:00: ≥50%.
- APV ≥40% (≈4:00 AVD). 35% (≈3:30) is acceptable for a first long-form from a Shorts channel, whose subscribers are not used to our long-form.
- Judge against YouTube's "typical retention" comparison with similar-length videos, not these numbers. YouTube itself recommends comparing with your 10 latest videos of similar length. [YT] Our first video has no long-form baseline, so these benchmarks are the only yardstick until about the third video.

Interactive videos should beat average APV because every segment is a new "do this now" task, but expect **visible dips at every long hold** (viewers scrub past "stare for 20 seconds"). A dip that recovers immediately after the hold is fine; a dip that never recovers is the warning sign. [unverified: inference]

### 1.3 What the best videos do, second by second

**0–5 s: confirm the click.**
- "The first seven seconds of a video is about confirming the click" (Nick DiGiovanni); "The first seven seconds establish context and lay the foundation … my formula is to immediately deliver on the promise" (Paddy Galloway). [creator]
- Aprilynne Alter: an intro must meet a **plot promise** (what it's about) and a **format promise** (what kind of video it is). "If there's too much of a difference between what your title and thumbnail promise versus what the first five seconds" are, people get confused and leave. [creator, via Net Influencer]
- MrBeast memo: "The title and thumbnail … set the expectations for the viewer." If the video doesn't match, viewers feel misled and leave. [creator, leaked]
- **For us:** the stimulus from the thumbnail is on screen at frame 0, and the first spoken line is an instruction, not a greeting. This is the same rule as our Shorts, so the engine already supports it. Format promise = "you are going to *do* something": the very first sentence must be an imperative.

**5–15 s: first micro-payoff.**
- Galloway: viewers should feel the click "was the right decision"; Ed Lawrence: intros should be "never over three short lines long", must deliver what the title implies, then move on immediately. [creator]
- **For us:** the first illusion should *work* by about 0:12–0:15. Choose a stimulus that works in under 10 seconds on a phone (a fast lightness or contrast illusion, or a 6–8 s fading demo), not the 20-second afterimage. The viewer's first experience of the channel's long-form is "it worked on me".

**15–30 s: the bigger question + the finish line + proof it's worth it.**
- Galloway: by ~30 s, "introduce a new hook" that is unexpected relative to the thumbnail, and promise a payoff for staying; "the necessary context—not too much." DiGiovanni: a new hook by roughly 15–30 s. [creator]
- Ed Lawrence: the intro must "spike curiosity even higher than the thumbnail and title did"; his three hook types are the **cognitive-dissonance hook** (what you believe is wrong), the **question hook** (something viewers already wonder about) and the **fact hook** (a surprising number). [creator]
- Max Joseph via DiGiovanni: "every great story needs an A to Z"; tell the audience the end condition, e.g., "once he does these three, that's when the video is over." [creator]
- Alter: show a "Unique Service Proposition" early: "What can you do to show viewers that this is the video worth watching?" (expertise, effort or proof). She also uses a numbered formula ("4 steps") to create a desire to stay to the end. Intros 40 seconds or less, with only enough context "to make viewers care." [creator]
- **For us:** the thesis is the cognitive-dissonance hook ("you think you're seeing the world. You're seeing a guess."), the count is the finish line ("seven experiments"), and the proof it's worth it is the micro-payoff that just happened. Don't claim credentials (channel rule).

**30–60 s: plant the loop and start the first experiment.**
- Loewenstein's information-gap theory: curiosity is the feeling of deprivation when attention is drawn to a *specific* gap in what you know; people need some prior knowledge to feel it, and small, well-defined gaps produce more curiosity than vague huge ones. [paper: Loewenstein 1994, Psychological Bulletin; via Golman & Loewenstein]
- Curiosity also improves memory for the answer and for incidental material learned while curious, via the dopaminergic circuit. [paper: Gruber, Gelman & Ranganath 2014, Neuron, doi:10.1016/j.neuron.2014.08.060] Good for a channel whose payoff is a mechanism.
- **For us:** at ~0:30 plant a *specific* loop that can only close at ~9:00: e.g., a short word list "remember these, I'll test you at the end" (a false-memory list), and/or a slowly changing detail in Lobe's "home" scene revealed at the end. Then start experiment 1 by ~0:50, no later than 1:00. Galloway notes that for a 10-minute video the first minute might get 20–30% of the creative effort, "since frontloading the video with the best value is key." [creator]

### 1.4 Worded examples (ours, for the format)

Each is a draft to show the shape; none is checked against `sources.md` yet.

| Time | Weak | Strong |
|---|---|---|
| 0:00 | "Hey everyone, welcome back to Lobe & Behold! Today we're looking at optical illusions." | "Look at the black dot. Don't move your eyes." (stimulus already on screen) |
| 0:08 | "Optical illusions are images that trick the brain." | "Keep looking… the grey patches just faded. They never left the screen." |
| 0:18 | "In this video I'll show you seven illusions." | "That wasn't a trick of the screen. That was your brain deciding what you'd see. It does it all day. In the next ten minutes you'll catch it seven times." |
| 0:28 | "Let's get started!" | "And the seventh one has already started. You just won't notice it until the end." |
| 0:35 | (long history of visual science) | "First, read these words once. Just once. I'm going to test you on them later." |
| 0:50 | "So, what is the blind spot?" | "Cover your left eye. Look at the cross…" |

### 1.5 What to avoid in the first minute

- Greetings, channel name, logo sting, "in this video", "before we start, subscribe", sponsor reads. [creator, consensus]
- Mismatch between packaging and opening (YouTube's own first fix for low intro retention). [YT]
- Explaining the concept before the viewer feels it (our Shorts rule; Veritasium's "questions before explanations" approach points the same way [low-reliability summary]).
- Over-explaining or repeating the premise; jargon; "credibility-building" monologues. Ed Lawrence: "speak at a level a 10-year-old can understand to play it safe." [creator]
- A long stare hold in the first minute. The viewer hasn't bought in yet. [unverified: inference]
- Vague promises ("you won't believe what happens"). The information gap has to be specific. [paper: Loewenstein]

---

## 2. Structure for a 10-minute video

### 2.1 Act structure

The leaked MrBeast production guide is the most explicit public description of time-slot structure for long videos [creator, leaked]:
- **Minute 0–1:** "the most important minute of each video", where most viewers leave.
- **Minutes 1–3:** move from hype to execution; "show, don't tell".
- **Minutes 3–6:** "plan out all the most exciting and interesting content that is also very simple"; quick scene changes; "if viewers make it through the first half, they're likely to finish." A **re-engagement** around minute 3 ("they could get bored of the story and click off") and another around minute 6.
- **Minute 6–end:** "typically the not as good content would be in the back half", because viewers who got there are committed, but it must still be good.
- "Don't ever signal the end of the video unless it's to build hype for the prize or payoff at the end," and "the video endings must always be abrupt to protect retention."

Other practitioners [creator, Colin & Samir compilation]:
- **MrBeast:** a single storyline can't carry a long video; add a side story and re-engagement points (his example: a bear appears at ~3 min, a lake jump at ~6 min).
- **The Try Guys:** most of their best videos are three-act; the second-act break is a low point before success; "once they see the big reveal at the end, the video is over … you got 30 seconds."
- **Linus Sebastian:** "Plan for flow" (order physically, temporally or conceptually) and "plan for the payoff" before shooting.
- **Nick DiGiovanni:** signpost progress (a map that zooms out to show how many challenges remain).

**Recommended for us: three acts with a thesis turn at the midpoint** [synthesis]:
- **Act 1 (0:00–~3:00): "Your brain fills in."** Hook + 2 fast, reliable experiments (vision gaps: blind spot, fading).
- **Re-engagement ~3:00**, then **Act 2 (~3:00–~6:00): "Your brain chooses."** Attention experiments: a counting task with a surprise, change blindness, the one long afterimage hold.
- **Midpoint turn ~5:45–6:00:** "So far your brain filled in gaps. Now watch it invent something that was never there." (the thesis escalates; MrBeast's minute-6 re-engagement).
- **Act 3 (~6:00–10:00): "Your brain invents."** Memory and expectation experiments, then the planted payoffs (false-memory word test, slow-change reveal) and the final line.

### 2.2 Payoffs, re-hooks and open loops

- **George Blackman's setup → tension → payoff** is a *per-segment* loop: give the next 30–60 seconds stakes ("don't assume they'll naturally want to know — tell them why it matters"); reveal what's needed gradually; the payoff is "a moment of clarity" where the viewer's understanding moves forward; then go straight into the next setup. Use it diagnostically: a retention dip usually means a weak setup, a missing reason to care about the next section, or a flat payoff. [creator, Vidpros interview]
- Blackman: "it's not necessarily about like pace of editing, it's pace of new problems"; "you can't leave the audience in between setting up the next solution for too long." [creator]
- **Number of payoffs:** a 10-minute interactive video has a natural payoff every 60–80 s (each experiment's reveal + mechanism). Add 2–3 larger ones: the midpoint turn, the planted memory test and the final reveal. [synthesis]
- **Open loops, layered** [synthesis, consistent with Loewenstein]:
  - *Video-length loop* (opened 0:20–0:35, closed 9:00–9:45): "the seventh experiment has already started" / the word list.
  - *Act loops* (opened at each act start): "by the end of this part you'll see something that isn't on the screen."
  - *Segment loops* (opened in the bridge line of each experiment): the next experiment's question.
  - **Always close a loop before (or in the same breath as) opening the next.** Unclosed loops piled on top of each other read as bait and hurt satisfaction surveys. [YT: valued watch time; inference]
- **Planted payoffs ("Chekhov" plants):** the plant must be *noticeable but unexplained* (viewers must remember it at 9:00). Remind once in the middle ("hold on to those words") at ~4:30, then cash in. A plant reminded zero times is forgotten; one reminded three times feels nagging. [unverified: inference]

### 2.3 Escalation order for list-style videos

Evidence points two ways: Galloway says "frontloading the video with the best value is key" [creator]; the MrBeast memo puts the most exciting simple content in minutes 3–6 and the weaker content in the back half [creator, leaked]; story structure and the Try Guys say the biggest reveal ends the video. These reconcile into one order [synthesis]:

| Slot | What goes there | Why |
|---|---|---|
| 1 (~0:50) | The **most reliable** experiment: works on nearly everyone, on a phone, in ≤10 s of looking | Confirms the format promise; the viewer learns "this works on me" |
| 2 (~2:00) | Second-strongest, different sense or task | Highest drop-off zone after minute 1; never park a weak item here |
| 3–4 (~3:15–5:40) | The most *surprising* simple ones, including the single long stare hold | MrBeast's minutes 3–6 |
| 5 (~6:00) | The weakest or most explanation-heavy one, opened by the midpoint re-hook | Back half, viewers committed |
| 6 (~7:00) | A strong one with a twist (e.g., works even when warned) | Lifts energy before the finale |
| 7 (~8:30–9:45) | The planted payoff(s) and the final reveal | The ending is what viewers rate (satisfaction) and remember |

Galloway on lists: "under ten, a listicle can start to feel less like just a listicle and more like a puzzle"; "you want each item to be unique"; "I really like how the format builds a story out of a list." [creator] Our thesis is what turns the list into a story: each experiment should *escalate* the claim (fill in → choose → invent), not just be "another illusion".

### 2.4 "But / therefore" writing

The South Park rule (Trey Parker and Matt Stone): beats connected by "and then" are boring; connect them by "but" (complication) or "therefore" (consequence). Colin & Samir summarize it as "this happened, but then that happened, therefore this happened." Jenny Hoyos uses "but" and "so" for the same effect in Shorts. [creator]

Applied to a mechanism payoff (draft):
> "Your eye has a hole in it: no light sensors where the nerve leaves. **But** you've never seen a hole. **So** something is filling it in. **But** it isn't your eye, it's your brain, guessing from the pattern around it. **Therefore** what you 'saw' a second ago was partly made up."

Veritasium's Derek Muller found in his PhD work that physics videos which first voiced the common misconception and then corrected it roughly doubled test scores compared with clear expository videos (about 6/26 vs. nearly 12/26), even though viewers rated the misconception videos as more confusing. [paper: Muller & Sharma; small study, see caveats in sources] → **State the intuitive wrong explanation, then knock it down**, inside each mechanism payoff ("You'd think your eyes just got tired. But…").

Prediction prompts help too: asking learners to predict before seeing an outcome increased curiosity and memory for the answer, especially when the prediction was wrong. [paper: Brod, Hasselhorn & Bunge 2018; Brod & Breitwieser 2019; small lab studies] → "Before you look: which square is darker? Pick one."

### 2.5 How to end

- **Don't signal the end.** No "to wrap up", "that's all for today", "before you go". Endings "must always be abrupt to protect retention" (MrBeast memo); "you got 30 seconds, video's over" after the reveal (Try Guys). [creator]
- **End on the biggest payoff, then a single callback line that echoes the opening**, Shorts-loop style: if the opening line was "Look at the black dot", the last line can return to the dot. This rewards finishers and frames the thesis. [synthesis]
- **End screen:** up to 4 elements in the last 5–20 s of a 16:9 video (video must be ≥25 s); leave "enough space and time at the end." [YT: answer/6388789] Recommended: the final reveal's visual keeps running under the elements for ~15 s while the last line plays; one element = a single best-next video (or playlist of our best Shorts), one = subscribe. The spoken pointer, if any, is a *payoff-style tease* ("there's one your brain fails even harder; it's right there") rather than a CTA [unverified: inference; our Shorts ban CTAs, the owner should decide for long-form]. Whether Shorts can be end-screen targets on all devices is **unverified**; a playlist is the safe target.

---

## 3. Pacing

### 3.1 Words per minute and sentences

- Our brief says ~150 wpm. Our voice's natural pace is faster (`docs/VOICE.md`: Nichalia's preview ~187 wpm, the Shorts narrator ~170 wpm). With holds and reveals, a 10-minute video lands at roughly **1,250–1,350 spoken words**; measure by TTS duration, not by word count. [repo + synthesis]
- Listening comprehension holds up to roughly 270–275 wpm and drops steeply above ~300 [paper, via search summaries], so our speed is not the risk; **density** is. Slow down for instructions (target ~120–135 wpm, short clauses, pauses after each action) and speed up for connective tissue (~170). [synthesis]
- Sentence length: average 8–14 words, none over ~25, at least one sentence of 1–4 words per 20 seconds for rhythm. Instructions: one action per sentence. [unverified: practitioner consensus]

### 3.2 How often visuals should change

- Our Shorts rule is a visual change every 1–1.5 s. For a 16:9 10-minute explainer, a different cadence fits [unverified: practitioner consensus; no public Kurzgesagt or Vox figure found]:
  - a **meaningful visual event** (new element, highlight, camera push, Lobe reaction, diagram step) every **2–4 s** while narration explains;
  - a **scene change** (new layout, new setting, or a jump to Lobe's home scene) every **10–20 s**;
  - a **pattern interrupt** every **30–60 s**: a change of scale, color field, sound, a direct question, a joke beat, a silence.
- Context: average shot length in Hollywood films fell from roughly 10 s in the early sound era to about 4 s by the 2000s (Cutting et al.); later estimates go to about 2.5 s. This is film, not animated explainers, and the link to attention is the authors' hypothesis, disputed. [paper]
- MrBeast memo: "lots of quick scene changes and highly stimulating simple content." Galloway's counterpoint: better ideas and a quick story start beat fast cuts. Blackman: pace = new problems, not edits. [creator] → Pace the **questions**, then the edits.
- **Exception:** during a stimulus the visual *must not change* (see 3.4). The pace there comes from the narration and the countdown.

### 3.3 Pattern interrupts available to us (code-rendered, no faces)

- Lobe's eyes reacting (shock, side-eye, squint) to the viewer's presumed result.
- Hard cut to a full-bleed colour field with a single word (STOP / LOOK / WAIT).
- Zoom from the stimulus out to a diagram of the eye or brain, and back.
- A rhetorical question with a 0.8–1.2 s silence after it.
- A short synthesised sound sting; music drops out for one beat.
- A "scoreboard": "3 of 7: your brain 3, you 0" (DiGiovanni's progress map). Doubles as the finish-line signpost. [creator, adapted]

### 3.4 Deliberate slow sections ("stare at this for 20 seconds")

Nothing in the sources measures this directly; these rules come from the principles above. [unverified]
1. **Say the duration and the reward before starting:** "This takes twenty seconds. It's worth it: something will appear that isn't there."
2. **Show a countdown that doesn't pull the eyes:** a thin progress ring at the edge or a small number in a corner, outside the fixation area. Never a big number flipping next to the dot.
3. **Narrate sparsely and on a schedule:** one short line every 4–6 s ("Keep your eyes on the dot." … "Ten more." … "Don't blink if you can." … "Almost."). Silence longer than ~6 s on a TV reads as "the video froze". Captions go quiet, as in the Shorts rule.
4. **A soft synthesised bed** (drone or slow pulse) so the room is never silent; no rhythmic ticking faster than 1/s (it pulls attention).
5. **At most one hold ≥15 s per act, none in the first 60 s; total held time ≤ ~90 s in the video.** Short holds of 5–10 s are fine anywhere.
6. **Reveal instantly at zero**, give the effect 2–4 s to be seen *before* speaking, then the first word is the payoff.
7. **Expect a dip** on the retention graph at each hold (people scrubbing ahead). What matters is that viewers who scrub land right on the reveal, so place the reveal exactly where scrubbing ends: the countdown end.

### 3.5 Chapter markers: yes, with spoiler-free names

- Requirements: the first timestamp is 00:00, at least 3 chapters, each ≥10 s; manual timestamps override automatic chapters. [YT: answer/9884579]
- Evidence on retention is thin and mixed: chapters let viewers skip (dips at the skipped part, spikes where they land), which can lower AVD on narrative videos; they help navigation-heavy educational videos and are visible in search "key moments". No controlled study found. [vendor; one small paper on learning videos]
- **Recommendation for us:** use chapters (TV viewers navigate by them, and people come back to show a friend one experiment), but **name each chapter by the instruction, not the answer** ("Stare at the cross", "Count the passes", "Remember these words"), and keep the planted loop and the final reveal out of the chapter titles. Leave the end unlabelled or neutral ("The last one"). [synthesis] Check the "dips" view after a week; if one chapter is skipped heavily, it is the weak slot.

---

## 4. Interactive / participatory videos

### 4.1 Phrasing instructions

- **Do-before-explain.** Imperative, present tense, one action per sentence, the action word first: "Cover your left eye." "Look at the cross." "Now move closer to the screen. Slowly."
- **Say what to do, not what will happen** (expectation changes perception; telling the result in advance spoils it). Exception: the one-line reward promise for long holds (3.4), which hints at *that* something happens, not *what*.
- **Give the viewer a task with a number or a choice** when possible: "Count the passes the white team makes." "Which square is darker: A or B? Pick one." That is the prediction effect (2.4) and makes the reveal personal.
- **Repeat the critical instruction once in different words** just before the moment it matters ("Eyes on the dot. Only the dot."). TV viewers miss the first instruction while settling in. [unverified]
- **Do the setup visually as well as verbally:** an on-screen icon (eye covered, finger on the dot) for viewers watching muted on a phone or not listening closely.

### 4.2 Countdowns and "pause if you need"

- Visible countdowns for anything ≥5 s (see 3.4). Say "three, two, one" aloud only for the *switch* moment (e.g., "when I say now, look at the white wall… three, two, one, now").
- **Don't rely on "pause the video"**: on a TV, pausing means finding the remote; on phones it hides the stimulus behind controls. Build in the time the task needs instead. Offer "pause here" only for an optional *extra* challenge ("pause if you want to count again"). [unverified: inference]
- "Rewind and try again" is only for viewers it didn't work for, and only once in the video.

### 4.3 The reveal

1. Switch the stimulus at an exact cue word ("…now.").
2. 2–4 s of silence while the effect happens (the viewer's experience *is* the content).
3. Name what most people experience, hedged: "Most people see…" / "In one study, about half of the people…" (channel rule: no references on screen; hedged, quantified wording).
4. **Then** the mechanism, with the misconception first (2.4), then one sentence back to the thesis ("Your brain's guess beat the actual screen. Again.").

### 4.4 Viewers for whom it doesn't work, or who already know it

- **Normalise and use it:** variation between people supports the thesis ("your brain's guess isn't my brain's guess"). Scripted line: "If you didn't see it, nothing's wrong. Some brains guess differently, and that's the whole point. Try it again in a moment and watch the edges." [synthesis]
- Give **one quick troubleshooting tip** that is genuinely the common cause (sitting too far away, moving the eyes, screen too small or too dim), then move on; never more than ~5 s.
- **For famous experiments, add a second twist for people who know the first one.** Simons's 2010 "Monkey Business Illusion" did exactly that for the gorilla video: viewers who knew to watch for the gorilla saw it, but were no better at noticing the *other* unexpected changes. [paper: Simons 2010, i-Perception, doi:10.1068/i0386] Pattern: "If you've seen this one before, good — that's the trap." Then the second change.
- **Never claim universality** ("this works on everyone"). Use "most people"; nothing in the script should make a viewer feel something is wrong with them (policy rule: no diagnosis-style language).
- **Colour-vision differences:** about 8% of men (of Northern European ancestry) and 0.5% of women have red-green colour vision deficiency [established; verify in sources.md before quoting]. Prefer luminance-contrast stimuli; if an experiment depends on hue, say so and give those viewers a version that works on brightness.
- **Photosensitivity:** max 3 flashes per second and no large saturated-red flashes (channel rule; matches WCAG 2.3.1). Motion illusions with rotating or high-contrast patterns get one sentence of warning ("If moving patterns bother you, look away for the next ten seconds"), which also builds anticipation.

### 4.5 Device differences

- **US long-form is watched mostly on TVs** (by watch time, since late 2024) [YT exec]; phones and computers make up the rest. No public split was found for 8–12-minute educational videos specifically, or for how many phone viewers watch 16:9 videos holding the phone upright. [unverified]
- **Visual angle is surprisingly similar across typical setups** [my calculation; unverified viewing distances]: a 55" TV (≈122 cm wide) at 2.5 m ≈ 27° wide; a laptop (≈30 cm) at 60 cm ≈ 28°; a phone held sideways (≈14 cm) at 30 cm ≈ 26°. **A phone held upright** shows the 16:9 frame only ≈7 cm wide ≈ 13°, half the size. So:
  - design every stimulus to work at **half size** (test renders at 50% scale);
  - for peripheral illusions (fading, motion-induced blindness), put targets at a moderate distance from fixation and make them large enough to survive the upright-phone case;
  - say once, early and lightly: "These work best full screen." (A sideways-phone instruction is acceptable in an interactive video because it is part of the experience.)
- **TVs:** motion smoothing (frame interpolation) and aggressive sharpening are on by default on many sets and can weaken or alter motion and flicker-based illusions [unverified]; avoid illusions that depend on exact frame timing. TV brightness and colour vary; prefer high-contrast, colour-robust stimuli. Several people watch together → "ask the person next to you what they saw" is a natural, non-CTA interaction. Comments and descriptions are barely visible on TV, so **nothing essential goes in the description**.
- **Phones:** player controls, captions and the progress bar cover the bottom of the frame when touched; keep stimuli in the central ~70% and nothing important in the bottom ~15% (our Shorts safe-zone habit, loosened for 16:9). [unverified: no current YouTube 16:9 safe-zone spec found]
- **Desktop:** the most precise device; also where viewers are likeliest to have another tab open, so the voice must carry the instructions for listeners who aren't looking. Instruct "look at the screen now" before each stimulus.

---

## 5. Scriptwriting for a TTS narrator

### 5.1 What makes a synthetic narrator feel human

- **Contractions everywhere** ("you're", "it's", "doesn't"). Full forms only for emphasis ("it does *not* move").
- **Rhythm through varied sentence length:** a long sentence, then a short one. Then a fragment. (Long, evenly flowing sentences sound stiff when synthesised. [vendor: Artlist guide; consistent with ElevenLabs docs])
- **Direct address and present tense:** "you", "right now", "look".
- **Real questions with real pauses:** a question, then a beat for the viewer to answer in their head. With `eleven_v4` there are no SSML `<break>` tags; pauses come from **ellipses, punctuation, text structure and audio tags**; capital letters and ?/! add emphasis. [ElevenLabs v4 docs] In our pipeline the better pause is a **silent hold between beats** (a separate request; `docs/VOICE.md`), which is exact and costs nothing.
- **Light, dry humour aimed at the brain, never at the viewer:** "Your brain just made that up. Confidently." / "Rude." Lobe's eyes carry the visual punchline. One small joke per 60–90 s keeps the narrator a character.
- **Reactions that assume the viewer's experience:** "Wait. Did that just move?" The narrator is on the viewer's side, discovering with them.
- **Consistent persona** (channel rule): curious, quick, friendly guide; never an expert, never advice.

### 5.2 What to avoid

- AI-script tells: "In this video…", "Let's dive in", "buckle up", "fascinating", "mind-blowing", "delve", "Did you know…?", "Imagine…" as a default opener, triplets in every sentence, every segment ending with the same formula (templated repetition is also a monetisation risk on YouTube).
- Parentheses, semicolons, slashes, abbreviations ("e.g.", "vs."), symbols ("%", "&"): write them as speech ("percent", "and").
- Numbers as digits, years and big numbers (also against our no-citations rule): write "about half", "one in four".
- **Homographs and traps:** read/read, lead/lead, live/live, wind, close, tear, minute (time vs tiny). Rephrase.
- Lists longer than three items in one sentence; noun stacks ("visual cortex feature detection mechanism").
- Exclamation marks on every line (the voice gets shouty); ALL CAPS more than once per paragraph.
- Audio tags beyond what's needed (`docs/VOICE.md`: at most one tag per two sentences); they can be misread as sound cues. [ElevenLabs docs]
- **Our known artefacts:** late time marks at sentence edges cause stutters and clipped first sounds (`CLAUDE.md`, Voice). Long-form will have many more beat boundaries (every hold), so the first word after each hold should have a clear onset (avoid starting beats with "S-", "St-" or single-syllable fillers like "So."), and every final narration must pass `stray_check.py` and the `transcript_diffs` check. [repo]
- Holding a sentence across a stimulus switch: a sentence must end before the visual change it describes, or the voice and picture drift apart if the take is re-timed.

---

## 6. Recommended beat-by-beat template (10:00, 7 experiments)

Assumptions: 600 s total, about 1,250–1,350 spoken words, ≤90 s of held stimulus in total, ~165 wpm while speaking (slower on instructions). E1–E7 are slots, not a topic choice; the column "suits" gives examples whose status must still be checked in `research/04-policy-and-accuracy.md` B6 and recorded in `sources.md`.

| # | Time | Beat | Purpose | Words | Notes / suits |
|---|---|---|---|---|---|
| 0 | 0:00–0:05 | **Cold open** | Confirm the click; format promise "you'll do something" | 10–15 | Thumbnail stimulus on screen at frame 0; first line is an imperative |
| 1 | 0:05–0:15 | **Micro-payoff** | It works on *me*; proof it's worth it | 20–30 | Fast effect (≤8 s of looking), works on an upright phone |
| 2 | 0:15–0:30 | **Thesis + finish line** | Bigger question than the thumbnail; "seven experiments"; cognitive-dissonance hook | 35–45 | "You're not seeing the world. You're seeing your brain's best guess." |
| 3 | 0:30–0:50 | **Plant** | Video-length open loop | 35–50 | Word list to remember *and/or* Lobe's home scene starts changing very slowly. "The seventh experiment has already started." |
| 4 | 0:50–1:55 | **E1: most reliable** | First full loop: setup → run → reveal → mechanism → bridge | 120–140 | Vision gap (e.g., blind spot). Hold ≤10 s. |
| 5 | 1:55–2:05 | **Re-hook** | New problem; scoreboard "1 of 7" | 20–30 | "That was your eye. The next one fools you even when you know." |
| 6 | 2:05–3:05 | **E2: strong, different task** | Keep the highest-loss zone busy | 120–140 | Fading/filling in (e.g., Troxler). Hold ≤12 s. |
| 7 | 3:05–3:15 | **Re-engagement 1 (MrBeast min. 3)** | Remind the plant; raise stakes | 20–30 | "Still remember the words? Keep them." Act 2 title: "Your brain chooses." |
| 8 | 3:15–4:30 | **E3: surprising attention task** | Prediction/counting task with a twist | 130–150 | Counting task with an unexpected event; second twist for those who know it |
| 9 | 4:30–5:45 | **E4: the long hold** | The one ≥15 s stare, fully scaffolded | 100–120 | Afterimage (~20 s hold, countdown ring, line every 4–6 s) |
| 10 | 5:45–6:00 | **Midpoint turn (re-engagement 2)** | Thesis escalates: fill in → choose → **invent** | 35–45 | "So far your brain filled gaps. Now it's going to make something up." Scoreboard "4 of 7". |
| 11 | 6:00–7:05 | **E5: weakest / most explanatory** | Back half; carried by the turn | 120–140 | Expectation or context (e.g., lightness/shadow illusion) with a prediction prompt |
| 12 | 7:05–8:15 | **E6: strong with a twist** | Energy lift before the finale | 120–140 | Works even after it's explained (e.g., a motion aftereffect or a size illusion) |
| 13 | 8:15–8:30 | **Callback** | Start cashing the plant | 25–35 | "Remember the words from the start? Don't scroll back." |
| 14 | 8:30–9:15 | **E7a: planted memory test** | Pay off the 0:30 loop | 80–100 | False-memory test: "Was 'sleep' on the list?" Reveal; mechanism (memory rebuilds, it doesn't replay) |
| 15 | 9:15–9:45 | **E7b: final reveal** | Biggest payoff; thesis lands | 50–70 | Side-by-side of Lobe's home scene at 0:30 vs now: it has been changing all along |
| 16 | 9:45–10:00 | **Last line + end screen** | Echo the opening; abrupt end | 25–35 | Last line returns to the first image; end-screen elements over live visuals; no "thanks for watching" |

**Inside every experiment (≈60–75 s, 110–150 words)**:

| Sub-beat | Seconds | Words | Content |
|---|---|---|---|
| Setup | 5–10 | 20–30 | What to do (imperative), how long it takes, optional prediction prompt |
| Run | 5–25 | 5–25 | Stimulus fixed; sparse instructions; countdown |
| Reveal | 3–6 | 5–15 | Switch on the cue word; 2–4 s silence; "Most people see…" + one line for non-responders |
| Mechanism | 20–30 | 50–70 | Misconception → "but" → real mechanism → "therefore" |
| Bridge | 4–8 | 10–20 | Thesis callback + the next question (opens the next loop); scoreboard |

---

## 7. Retention checklist: 15 rules to verify the script against

1. **Frame 0 is the thumbnail's stimulus**, and the first spoken sentence is an instruction (no greeting, no channel name, no "in this video").
2. **The first effect lands by 0:15** and works on an upright phone.
3. **By 0:30 the script has said the thesis, the finish line ("seven") and opened a specific loop** that only closes after 8:30.
4. **Experiment 1 starts by 0:50** (hard limit 1:00); no context lecture before it.
5. **Every experiment has all five sub-beats** (setup, run, reveal, mechanism, bridge), and the bridge opens the next question before the current segment ends.
6. **Mechanisms use but/therefore** and state the intuitive wrong explanation before the right one; no "and then" chains.
7. **A new problem or question at least every 30–60 s**; a visible pattern interrupt at least every 60 s.
8. **Re-engagement beats at ~3:00 and ~6:00**, the second also turning the thesis (fill in → choose → invent).
9. **Order: most reliable first, strong second, weakest just after the midpoint, biggest reveal last.** No weak item at slot 2.
10. **Long holds:** at most one ≥15 s hold per act, none before 1:00, total held time ≤90 s; each announced with its length and reward, a non-central countdown, a line every 4–6 s, reveal at zero.
11. **Each reveal names the common experience with hedged wording and gives one line to viewers it didn't work for** (and, for famous effects, a second twist for those who know it).
12. **The plant is reminded exactly once mid-video and paid off explicitly**; every loop opened is closed.
13. **No end signal anywhere** ("to wrap up", "finally", "that's it", "thanks for watching"); the final line echoes the first and the video cuts within ~15 s of the last payoff, with end-screen elements over live visuals.
14. **TTS hygiene:** contractions, average sentence ≤14 words, none >25, no digits/symbols/abbreviations/homographs, no AI clichés, a clean onset on the first word after every hold; final narration passes `stray_check.py` and `transcript_diffs`.
15. **Device and safety check:** each stimulus tested at 50% scale, nothing essential in the bottom 15% or in the description, luminance-based where possible, ≤3 flashes/s, no large red flashes; channel policy (no references on screen, hedged quantities, no diagnosis or advice) holds.

---

## 8. What to measure after publishing

- Intro % at 0:30 vs 65% target; retention at 1:00 vs 50%.
- APV vs 35–40% (AVD ~3:30–4:00); YouTube's "typical retention" comparison once we have similar-length videos.
- The **dips** list: a dip at a hold that recovers = fine; a dip that doesn't recover = slot or mechanism problem (Blackman's diagnostic: weak setup, no reason to care, flat payoff).
- The **spikes** list: rewatches mark the best experiment, the candidate for the next video's opening and for a Short.
- Devices (Studio → Audience → device type): if TV share is high, enlarge stimuli and check motion illusions on a real TV.

---

## Sources

**YouTube (platform documentation and executives)**
- YouTube Help, "Measure key moments for audience retention": https://support.google.com/youtube/answer/9314415?hl=en
- YouTube Help, "Add end screens to videos": https://support.google.com/youtube/answer/6388789?hl=en
- YouTube Help, "Video chapters": https://support.google.com/youtube/answer/9884579?hl=en
- YouTube Official Blog, "On YouTube's recommendation system" (valued watch time, surveys): https://blog.youtube/inside-youtube/on-youtubes-recommendation-system/
- Neal Mohan 2025 letter, TV overtakes mobile in the US: https://www.hollywoodreporter.com/business/business-news/youtube-tv-viewing-overtakes-mobile-ceo-neal-mohan-1236132074/ ; https://www.tvtechnology.com/news/youtube-ceo-tv-overtakes-mobile-as-primary-device-for-viewing-in-the-u-s
- Nielsen Media Distributor Gauge (YouTube share of US TV time): https://www.nielsen.com/news-center/2025/youtube-achieves-best-monthly-performance-to-date-and-pulls-ahead-in-nielsens-february-media-distributor-gauge/ ; https://techcrunch.com/2025/05/27/youtube-tops-disney-and-netflix-in-tv-viewing-nielsen-finds ; https://www.tubefilter.com/2026/10/22/nielsen-the-gauge-youtube-record-watch-time-share-us-tv/amp/

**Creators and strategists**
- "How to Succeed in MrBeast Production" (leaked, 2024), text and analysis: https://www.alexanderjarvis.com/memo-how-to-succeed-in-mrbeast-production/ ; coverage: https://www.tubefilter.com/2024/09/17/mrbeast-internal-production-guide-leaked-key-points/ ; provenance (Rosanna Pansino): https://passionfru.it/?p=81151
- Paddy Galloway, "The New Rules of YouTube (2025)", edited transcript of a Colin & Samir interview: https://thetranscriptdesk.substack.com/p/the-new-rules-of-youtube-2025-edited
- Colin & Samir, "The YouTube Playbook in 37 Minutes" (MrBeast, George Blackman, Nick DiGiovanni, Ali Abdaal, Linus Sebastian, The Try Guys), edited transcript: https://thetranscriptdesk.substack.com/p/the-youtube-playbook-in-37-minutes
- George Blackman, setup–tension–payoff (Vidpros interview): https://vidpros.com/insiders/george-blackman-youtube-scriptwriting/
- Ed Lawrence (Film Booth), intro system, quote compilation: https://rosetta.to/u/ed-lawrence/youtube-s-hard-until-businesses-write-intros-like-this
- Aprilynne Alter, intros (Net Influencer write-up): https://www.netinfluencer.com/aprilynne-alter-reveals-how-to-make-a-killer-youtube-intro/ ; podcast: https://podcast.creatorscience.com/aprilynne-alter/
- Jenny Hoyos, hooks and "but/so" (Creator Science; vidIQ summary): https://podcast.creatorscience.com/jenny-hoyos/ ; https://rosetta.to/u/vidiq/how-jenny-hoyos-actually-makes-viral-shorts
- Kurzgesagt, "Our video process" (research, expert review, source sheets): https://kurzgesagt.org/youtube/
- Veritasium, "We Need To Talk About Clickbait" (2021; title/thumbnail experiments): https://www.veritasium.com/videos/2021/8/17/we-need-to-talk-about-clickbait
- Johnny Harris on David Perell's *How I Write* (process; transcript not read): https://podwise.ai/episodes/3299864 ; Vox explainer lineage: https://thelongstory.substack.com/p/why-the-best-journalists-on-youtube

**Benchmarks (vendors)**
- AIR Media-Tech, retention graphs and APV by length (21,755 videos, 2025): https://air.io/en/youtube-hacks/how-to-read-youtube-retention-graph
- vidIQ, audience retention benchmarks: https://vidiq.com/blog/post/increase-audience-retention-youtube/
- Stripo, YouTube benchmarks (quotes the Retention Rabbit 2025 report): https://research.stripo.email/youtube-benchmarks
- 1of10, first 30 seconds: https://1of10.com/blog/how-to-hook-viewers-in-the-first-30-seconds-of-a-youtube-video
- Chapters and retention (commentary): https://influencermarketinghub.com/youtube-chapters-key-moments/ ; https://air.io/en/youtube-hacks/youtube-chapters-as-an-seo-tool-when-they-help-when-they-hurt

**Research**
- Loewenstein, G. (1994). The psychology of curiosity: A review and reinterpretation. *Psychological Bulletin*, 116(1), 75–98. Summaries: https://www.cmu.edu/dietrich/sds/docs/golman/golman_loewenstein_curiosity.pdf ; https://www.pbs.org/wgbh/nova/article/how-to-stimulate-curiosity/
- Gruber, M. J., Gelman, B. D., & Ranganath, C. (2014). States of curiosity modulate hippocampus-dependent learning via the dopaminergic circuit. *Neuron*, 84(2), 486–496. doi:10.1016/j.neuron.2014.08.060 — https://pmc.ncbi.nlm.nih.gov/articles/PMC4252494
- Brod, G., Hasselhorn, M., & Bunge, S. A. (2018). When generating a prediction boosts learning: The element of surprise. *Learning and Instruction*, 55, 22–31. Follow-up: Brod & Breitwieser (2019), *npj Science of Learning*: https://link.springer.com/article/10.1038/s41539-019-0056-y
- Muller, D. A., & Sharma, M. D. — misconceptions in physics multimedia (PhD, University of Sydney, 2008). Coverage: https://thejournal.com/articles/2015/05/05/watching-videos-does-not-necessarily-lead-to-learning.aspx ; paper: https://openjournals.library.sydney.edu.au/IISME/article/view/6345 ; later experiment: https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8932681/ (small samples; indicative)
- Simons, D. J. (2010). Monkeying around with the gorillas in our midst: familiarity with an inattentional-blindness task does not improve the detection of unexpected events. *i-Perception*, 1, 3–6. doi:10.1068/i0386 — https://news.illinois.edu/expecting-the-unexpected-does-not-improve-ones-chances-of-seeing-it/
- Cutting, J. E., DeLong, J. E., & Nothelfer, C. E. (2010). Attention and the evolution of Hollywood film. *Psychological Science*. https://www.psychologicalscience.org/journals/psychological-science/0956797610361679/ ; https://news.cornell.edu/node/271563
- Speech rate and comprehension (comprehension holds to ~270 wpm): search summaries of https://core.ac.uk/download/481272491.pdf and related; **not read in full: unverified detail**.

**TTS**
- ElevenLabs, Eleven v4 prompting (no SSML breaks; punctuation, ellipses, caps, audio tags): https://elevenlabs.io/docs/best-practices/prompting/eleven-v4
- ElevenLabs, TTS best practices: https://elevenlabs.io/docs/overview/capabilities/text-to-speech/best-practices
- Artlist, ElevenLabs tips (sentence length, punctuation): https://artlist.io/blog/elevenlabs-text-to-voice-tips/
- Repo: `docs/VOICE.md`, `CLAUDE.md` (Voice section: stutter and clipped onsets at beat edges).

## Unverified or weak points, collected

- The exact YouTube threshold for "above typical intro" (50% at 0:30) comes via AIR Media-Tech, not a YouTube page I read.
- The Retention Rabbit "55% gone in 60 s" figure (report not seen); all vendor benchmarks have undisclosed methods.
- MrBeast memo: leaked, confirmed by former employees to a third party, not by the company; written for challenge videos, not explainers.
- No public data found on (a) visual-change frequency in Kurzgesagt/Vox videos, (b) how 16:9 long-form is held on phones, (c) the effect of chapters on AVD, (d) retention around deliberate holds in interactive videos, (e) whether Shorts are valid end-screen targets on every device.
- The visual-angle comparison in 4.5 uses assumed viewing distances.
- The effect of TV motion smoothing on specific illusions is inferred, not tested.
- All worded examples and the experiment suggestions are drafts; their factual content must go through `sources.md` and the B6 status check like any script.
- The Muller misconception studies and the prediction studies are small lab studies; they support the writing pattern, not precise effect sizes.
