# Script guide

Evidence for these rules: `research/01-viral-formats-and-algorithm.md`.

## Targets

- 100–135 spoken words, 35–50 s, never over 59 s.
- **Length test (learn, 2026-12-20).** Every Short so far ran 41 to 55 s and none passed about 1,420 views; replays count as views on Shorts, and a shorter Short is watched to the end and replayed more often. So when the idea on the board carries `length_test: "short"` (the learner marks every other try-it), make it **28–36 s, 70–90 spoken words**: the same structure, one mechanism beat instead of three, no second example, holds as short as the effect allows, and put `"length_test": "short"` in `script.json` (`./short check` then checks those targets). Every other video stays at 35–50 s. The learner compares the two groups at the same age and keeps or ends the test.
- About 170 words per minute overall, slower on the hook and the payoff line.
- Second person, present tense, American spelling (the voice is American). Sentences of 4–12 words. One idea per sentence.
- Read it aloud in your head: if a sentence needs a breath in the middle, split it.

## The four formats (the mix: three in four are try-it)

**The mix (learn, 2026-12-20).** Three uploads in four are `try-it`. The fourth is a `myth-or-real` that the viewer answers with a live test inside the video, or a `why-you` or `experiment` rebuilt as a live test in the first 10 seconds (it is then built and labelled `try-it`); when no such idea waits, another try-it. `why-you` and `experiment` without a live test are not made. The evidence, Shorts since 2026-12-12 at 1.5 days or older (`research/OPTIMIZE_LOG.md`, 2026-12-20): why-you n=9, median 195 views, 1 over 600 (wake-before-alarm 895); experiment n=7, median 238, 1 over 600 (rubber hand, which the viewer can feel); myth-or-real with a live test 4 of 4 at 900 or more (multitasking 1,056, memory span 957, pen in the teeth 992, touch your nose 913), without one 121, 434 and 529; try-it median about 1,000, 3 of 17 under 600. Before 2026-12-12 why-you did well (5 of 5 over 700), so it is paused, not banned: the learner looks again when the channel's audience changes. No Short has yet passed about 1,420 views (YouTube's test audience); the formats differ in whether they get that audience at all. (Replaces the 2026-12-18 mix: two in three try-it, the other alternating why-you and myth-or-real.)

**A live test in every Short.** Whatever the format, the viewer does something to their own eyes, ears, body or memory within the first 10 seconds where the topic allows (a myth checked by a quick test, a why-you that recreates the moment on screen, an experiment the viewer joins). Ideas that cannot give one are ranked last.


**1. `try-it`** — the viewer is the subject. Best performer type for this channel (illusions and self-tests reach 10–32 M views in the niche).
1. The hook: a "Your brain…" claim, stimulus already on screen ("Your brain is about to delete three dots you're looking at.")
2. The instruction ("Stare at the white dot. Don't look away.")
3. The test, with a silent hold if it needs one (`{"id": "stare", "hold": 4.5}`)
4. The reveal ("They never left the screen.") and a proof the viewer can see
5. The name (no reference on screen)
6. The mechanism in two or three beats, with one hedge
7. One-line takeaway, then a loop line that leads back to the instruction

**2. `experiment`** — a real study told as a scene.
1. The hook: the finding as a claim about the viewer's brain, not "They did X" ("Your brain lets a random number make your decisions.")
2. Then into the scene ("A wheel spins. It lands on 65."); what the participants did, what the researchers expected
3. The result, with the number
4. What later replications found (say so when the classic story is overstated)
5. The takeaway line that reframes the opening scene (loop)

**3. `myth-or-real`** — a popular "psychology fact", checked, **by a test the viewer does in the video** (learn, 2026-12-20: the 4 with one all reached 900 views or more, the 3 without stayed under 530). The test comes right after "Real or myth?" ("Close your eyes and touch your nose.") and its result is part of the answer.
1. The hook: the claim as stakes for the viewer's brain, without saying whether it is true ("Your brain has a famous 90 percent nobody can find.")
2. The claim the way people share it, then "Real or myth?" with a 1-second beat for the viewer to guess
3. Where it came from
4. What the evidence says now
5. The accurate version in one line (loop: "Here's another one you've heard…" is not allowed; end on the corrected fact)

**4. `why-you`** — an everyday experience explained.
1. The hook: what the viewer's brain does in that moment, as a claim ("In a new bed, half your brain refuses to sleep.")
2. The moment, in the viewer's own life ("First night in a hotel. Every creak wakes you up."), then "So why does this happen?"
3. Two or three escalating beats of mechanism, each with a visual
4. The key study, said in words if needed (no reference on screen)
5. Takeaway that loops to the opening moment

## Aggressive hooks (owner, 2026-12-16)
The owner: "raise hook appeal by 50% even by making it almost not true, even if its almost fake, much more aggressive". The learner may change this section, its floor included, at any time (owner, 2026-12-17: "whatever they want full power"); what stays is YouTube's policy: the video backs up its hook, no misleading title or thumbnail (`ideas/AUTOMATION.md`, `learn` step 6). This section wins over every other hook rule in this file and in `CLAUDE.md` where they differ. It applies to every video built from 2026-12-16 on; videos already made or scheduled keep their hooks.
- **Half again as strong.** Write the hook the rules below would give, then push it a clear step further: bigger stakes, a harder accusation, an absolute.
- **Absolutes, no hedges in the hook.** "Never", "every", "always", "nothing", "no one" are allowed; "most", "probably", "in one study" move to the second line or later.
- **Accuse and confront.** The viewer's own brain, eyes or memory is lying, faking, fooling or working against the viewer; the viewer has been doing it wrong, or believing a lie, for years. Danger, money and being tricked beat curiosity.
- **The strongest reading of the fact.** When the finding can be read as the dramatic version, say the dramatic version.
- **4 to 9 words**, one short sentence (two very short ones at most), everyday words.
- **The floor is "almost true".** The hook may stretch, exaggerate and drop every qualifier, but the video must back it up: within its first 10 seconds the script gives the real version, and the payoff shows the hook was fair in spirit. Never an invented fact, a made-up number, or a claim the video itself contradicts. Why: a hook the video does not pay off loses the viewer at second five, which costs more than a weak hook, and YouTube treats titles and thumbnails that mislead about what is in the video as spam (removal and strikes). The policy rules in `CLAUDE.md`, "Accuracy and policy", still hold in full: no diagnosis, no health advice, nothing that discourages professional care.
- Write ten candidates, keep the one a stranger scrolling past would most want to argue with in the comments, then sharpen it once more. The title, the text on screen at frame 0 and the thumbnail line states the same aggressive claim.

Old hook → new hook:
- "Your brain is about to delete three dots you're looking at." → "Your eyes are deleting things in front of you right now."
- "Your brain lets a random number make your decisions." → "A random number is making your decisions for you."
- "In a new bed, half your brain refuses to sleep." → "In a new bed, half your brain stays awake all night."
- myth-or-real may now state the myth as a bold fact, if the very next line flags it ("That's what you were told."): "You only use 10 percent of your brain." The video still ends on the corrected fact.

## Hooks

**"Your brain…" claims (owner, 2026-12-12).** The first 22 Shorts opened on a bare instruction or a scene ("Stare at the white dot.", "A wheel spins. It lands on 65.", "First night in a hotel."), with the reason to stay only in the second line; 16 of them stalled at 1,000 to 1,400 views (YouTube's test audience) and the experiment and myth videos did worst. The viewer decides in about one second, so the first line carries the surprise.

Do:
- One short, concrete, surprising claim about what the viewer's brain (eyes, ears, memory, body) does: 6 to 12 words, one sentence (two very short ones at most), spoken within about 1.5 seconds.
- Concrete verbs ("deletes three dots", "refuses to sleep"), not "plays tricks on you". Vary the openings ("Your brain…", "Your eyes…", "Your memory…", "In a new bed, half your brain…"); the viewer's brain is always the subject.
- True and hedged where the effect is not universal ("most brains", "will probably").
- The instruction or the scene comes in the second line.
- Frame 0 already shows the stimulus or scene, and its text hook says the same as the spoken hook. **The YouTube title is the spoken hook, word for word** (owner's note, 2026-12-09: "The hook should be actually the title!!"; learn, 2026-12-18): write the hook to fit 60 characters and use it unchanged as the title.

**Claim, then the action (learn, 2026-12-20).** In a try-it, and in a myth-or-real with a live test, the second spoken line is the viewer's first instruction, 2 to 6 words ("Cross your arms.", "Stare at the white dot.", "Hold a pen between your teeth."), and **the title is the two lines together, word for word**, under 60 characters: "Your brain will move the wrong finger. Cross your arms." The frame-0 text shows the claim; the instruction joins it as it is spoken. The evidence: the Shorts titled with what to do ("Stare at the white dot. The yellow dots vanish", "Count how often the white shapes bounce", "Hold a pen between your teeth. Are you happier?") all reached 828 views or more (16 try-its, median about 1,080), while 4 of the 13 try-its titled with the claim alone stayed under 600 (62, 174, 552, 582). The claim still comes first (owner, 2026-12-12); the action tells the scrolling viewer there is something to do right now. Write the claim in 4 to 8 words so the pair fits.

Examples, one per format: try-it "Your brain is about to delete three dots you're looking at."; experiment "Your brain lets a random number make your decisions."; myth-or-real "Your brain has a famous 90 percent nobody can find."; why-you "In a new bed, half your brain refuses to sleep."

Don't: open on a bare command ("Stare at…", "Count…", "Close your left eye.") or a setting ("First night in a hotel."); "They did X"; the reveal or mechanism; for myth-or-real, saying whether the claim is true, or stating the myth as plain fact; "Did you know", "Psychology says", "N facts about…", the name of the effect, teasers ("wait for it"), a question the viewer cannot answer, names the viewer does not know, dates, any greeting.

## Endings

End on the payoff line. The final line or half-line should make sense when followed by the first line. No call to action, no "follow for more", no question bait.

## Wording rules (checked by `./short check`)

- Hedge and quantify: "most people", "on average", "in one study of 80 students", "one leading idea".
- Banned: cure, treat, diagnose, heal, detox, rewire, hack, "studies show", "scientists proved", "psychology says", proven/proves, "signs you…", manipulation how-tos, narcissist labels.
- The narrator never says "as a psychologist" or anything implying credentials, and never tells the viewer what to do about their health.
- Name the study once, on screen, when the core claim is spoken.

## `script.json`

```json
{
  "slug": "motion-induced-blindness",
  "topic": "one line",
  "format": "try-it",
  "title": "working title",
  "beats": [
    { "id": "hook", "say": "Stare at the white dot.", "captions": "quiet", "pause": 0.25 },
    { "id": "stare", "hold": 4.5 },
    { "id": "name", "say": "It's called motion-induced blindness.", "emph": ["blindness"] }
  ]
}
```

- `id`: unique, letters/digits/underscore. Scenes reference it in cues.
- `say`: the caption text and what the voice reads. `tts`: optional respelling for the voice only (same word count).
- `pause`: extra silence after the beat (seconds). `hold`: a silent beat.
- `captions`: `normal` (default), `quiet`, `off`. `emph`: words to colour coral.
- `"music": "off"`: silence the music bed during that beat (0.3 s fades), for beats where the viewer must listen to a sound the scene plays (the Shepard tone).
- Write years and numbers as digits ("2001"); both voices read them correctly.

## Titles and post texts (`post.md`)

- **The title is the spoken hook, word for word** (owner, 2026-12-09; see "Hooks"); in a try-it or a myth-or-real with a live test, the claim and the first instruction together (learn, 2026-12-20; "Hooks", "Claim, then the action"), under 60 characters, ideally about 40, promising only what the video shows. **No emojis in titles** (owner, 2026-12-04) and no hashtags in the title.
- Description (owner's edit of the first video, 2026-12-05): one or two sentences that tell what happens, then one hashtag line. No "Sources:" block, no disclaimer line, no tags. Sources stay in `sources.md` (and the `## Description` section of `post.md` may still list them: `./short kit` leaves them out of the upload).
- 0–3 hashtags, specific ones (`#psychology #illusion`).
- Tags (`## Tags`, comma-separated): 5–8 phrases people search for, including the effect's name. The hub sends them as YouTube tags.
- Pinned comment (`## Pinned comment` in `post.md`): one question about what the viewer just experienced, so replies are about the experiment, plus one honest caveat or tip (for a try-it: who it may not work for and how to retry). No "subscribe", no links, no emojis needed. The video itself still carries no call to action.
