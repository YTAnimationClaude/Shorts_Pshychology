# Script guide

Evidence for these rules: `research/01-viral-formats-and-algorithm.md`.

## Targets

- 100–135 spoken words, 35–50 s, never over 59 s.
- About 170 words per minute overall, slower on the hook and the payoff line.
- Second person, present tense, American spelling (the voice is American). Sentences of 4–12 words. One idea per sentence.
- Read it aloud in your head: if a sentence needs a breath in the middle, split it.

## The four formats (rotate them)

**1. `try-it`** — the viewer is the subject. Best performer type for this channel (illusions and self-tests reach 10–32 M views in the niche).
1. Instruction as the hook, stimulus already on screen ("Stare at the white dot.")
2. The promise ("In a few seconds, the yellow dots will vanish.")
3. The test, with a silent hold if it needs one (`{"id": "stare", "hold": 4.5}`)
4. The reveal ("They never left the screen.") and a proof the viewer can see
5. The name and the citation chip
6. The mechanism in two or three beats, with one hedge
7. One-line takeaway, then a loop line that leads back to the instruction

**2. `experiment`** — a real study told as a scene.
1. Open inside the scene ("A man in a lab coat tells you to press the button.")
2. What the participants did, what the researchers expected
3. The result, with the number and the citation chip
4. What later replications found (say so when the classic story is overstated)
5. The takeaway line that reframes the opening scene (loop)

**3. `myth-or-real`** — a popular "psychology fact", checked.
1. State the claim the way people share it
2. "Real or myth?" with a 1-second beat for the viewer to guess
3. Where it came from
4. What the evidence says now (citation chip)
5. The accurate version in one line (loop: "Here's another one you've heard…" is not allowed; end on the corrected fact)

**4. `why-you`** — an everyday experience explained.
1. The moment, in the viewer's own life ("You walk into a room and forget why.")
2. "So why does this happen?"
3. Two or three escalating beats of mechanism, each with a visual
4. Citation chip on the key study
5. Takeaway that loops to the opening moment

## Hooks

Do: open on an instruction, a scene or a "you" moment. Put the payload in the first 8 words. Frame 0 already shows the thing.

Don't: "Did you know", "Psychology says", "N facts about…", the name of the effect, a question the viewer cannot answer, any greeting.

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
- Write years and numbers as digits ("2001"); both voices read them correctly.

## Titles and post texts (`post.md`)

- Title under 60 characters, ideally about 40, promising only what the video shows. Patterns that work: "Why you ___", "Stare at the dot and ___ vanishes", "The ___ experiment". **No emojis in titles** (owner, 2026-12-04) and no hashtags in the title.
- Description (owner's edit of the first video, 2026-12-05): one or two sentences that tell what happens, then one hashtag line. No "Sources:" block, no disclaimer line, no tags. Sources stay in `sources.md` (and the `## Description` section of `post.md` may still list them: `./short kit` leaves them out of the upload).
- 0–3 hashtags, specific ones (`#psychology #illusion`).
- Tags (`## Tags`, comma-separated): 5–8 phrases people search for, including the effect's name. The hub sends them as YouTube tags.
- Pinned comment (`## Pinned comment` in `post.md`): one question about what the viewer just experienced, so replies are about the experiment, plus one honest caveat or tip (for a try-it: who it may not work for and how to retry). No "subscribe", no links, no emojis needed. The video itself still carries no call to action.
