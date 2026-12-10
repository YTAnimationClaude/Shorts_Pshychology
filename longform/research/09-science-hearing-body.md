# Science check: long-form video 2, candidate topics B and D

Research date: 2026-12-10. Scope: the evidence behind each candidate segment, whether we can build the stimulus ourselves (code-rendered visuals, our own synthesised audio, no third-party audio or footage), and how a viewer runs it on a phone or headphones.

Already covered in `longform/research/05-experiments-and-sources.md` and not repeated here: Shepard tone, Risset glissando and the tritone paradox (section 10), plus the McGurk and cocktail-party rows in `research/04` B6 (#37, #38).

## How the tags work

- **[V]**: I saw the Crossref record for this DOI in this session, and authors, year, title, journal, volume and pages match. Where it says **[V, abstract]**, I also read the abstract in the Crossref record, and any number quoted from it is exact.
- **[V~]**: the citation is [V], but the number comes from a search-engine excerpt of the paper or of a paper that quotes it. I did not read the paper itself. Confirm it in the full text before narrating it.
- **[K]**: not verified in this session (a standard citation, or a detail from memory or a secondary source).
- **[Inferred]**: my own engineering or design reasoning. It is not a published finding and must not be narrated as one.

**Access limits this session.** PubMed, PMC, publisher PDFs and author pages could not be fetched; the network blocked them. Crossref (records and some abstracts) and web search were available. So most **numbers** below are [V~], and the important ones need a full-text check before scripting. Each one is flagged.

---

# TOPIC B: "Once you hear it, you can't unhear it" (hearing is a guess)

## B1. Sine-wave speech (pop-out after hearing the original)

**Studies**
- Remez, R. E., Rubin, P. E., Pisoni, D. B., & Carrell, T. D. (1981). Speech perception without traditional speech cues. *Science*, 212(4497), 947–950. doi:10.1126/science.7233191 **[V, abstract]**
  - Abstract: "A three-tone sinusoidal replica of a naturally produced utterance was identified by listeners, despite the readily apparent unnatural speech quality of the signal."
  - Listeners given no instructions mostly heard whistles or "science-fiction"/electronic sounds. Told it was speech, many could transcribe it. Secondary sources say "nearly half" of naive listeners heard it as speech-like, and that a substantial number of instructed listeners still failed. **[V~, via secondary summaries; per-condition N not found. Read the paper before quoting any share.]**
  - The sentence used was "Where were you a year ago?" **[V~]**
- Dehaene-Lambertz, G., Pallier, C., Serniclaes, W., Sprenger-Charolles, L., Jobert, A., & Dehaene, S. (2005). Neural correlates of switching from auditory to speech perception. *NeuroImage*, 24(1), 21–33. doi:10.1016/j.neuroimage.2004.09.039 **[V]**. The same sine-wave sounds were heard first as non-speech and then as speech, and brain activity changed with the switch **[K for details]**.

**Replication and status.** Robust. Sine-wave speech is a standard tool in speech research. Individual differences are large: some people never "get" an unprimed sine-wave sentence, but nearly everyone hears it once primed **[K; no percentage verified]**.

**Can we build it?** Yes, fully from our own Kokoro narration **[Inferred]**.
- Use parselmouth (Praat in Python): `To Formant (burg)` with 3 to 5 formants, then take F1, F2 and F3 tracks plus per-formant amplitude.
- Chris Darwin's public Praat "SWS" script does exactly this: three-formant sine-wave speech, with amplitudes read from the spectrogram at each formant and phase integrated from the frequency track **[V~, script page seen in a search excerpt]**. We would re-implement it ourselves, not copy audio.
- Smooth the tracks with a median filter, and kill the tones during silences.
- Kokoro speech is clean, so formant tracking should be easier than on natural speech.
- Prefer a sentence rich in vowels, glides and liquids ("Where were you a year ago?"-type wording, our own words). Avoid sibilant-heavy sentences.

**Phones and headphones [Inferred].**
- F2 and F3 (about 900–3000 Hz) sit inside small-speaker range. F1 (about 250–800 Hz) is partly cut on phone speakers.
- Raise the F1 tone by about 3–6 dB, and test on 3 phones plus earbuds.
- YouTube's audio codec preserves pure tones well.

**How the viewer runs it.**
1. Play the sine-wave version twice and ask "what is this?"
2. Play the clear narration line.
3. Play the sine-wave version again. Most people now hear the words, and cannot go back.

**Safe wording.** "Most people hear whistles at first. Once they've heard the sentence, the same whistles turn into words." Don't give a percentage unless one is confirmed in the paper.

## B2. Noise-vocoded speech and "pop-out"

**Studies**
- Shannon, R. V., Zeng, F.-G., Kamath, V., Wygonski, J., & Ekelid, M. (1995). Speech recognition with primarily temporal cues. *Science*, 270(5234), 303–304. doi:10.1126/science.270.5234.303 **[V, abstract]**
  - "Nearly perfect speech recognition was observed under conditions of greatly reduced spectral information..."
  - "...high speech recognition performance was obtained with only three bands of modulated noise."
  - N is small (cochlear-implant simulation study, normal-hearing listeners) **[K]**.
- Davis, M. H., Johnsrude, I. S., Hervais-Adelman, A., Taylor, K., & McGettigan, C. (2005). Lexical information drives perceptual learning of distorted speech. *J Exp Psychol: General*, 134(2), 222–241. doi:10.1037/0096-3445.134.2.222 **[V]**
  - Report scores rose "from near 0 to 70% correct over 30 sentences" (Experiment 1) **[V~]**.
  - Learning was better when listeners heard the clear version, so they knew the sentence while hearing it distorted **[V~]**.
  - No learning with nonword sentences **[V~]**.
  - The authors' demo page calls this "pop-out" **[V~]**.
- Hervais-Adelman, A., Davis, M. H., Johnsrude, I. S., & Carlyon, R. P. (2008). Perceptual learning of noise vocoded words: Effects of feedback and lexicality. *JEP:HPP*, 34(2), 460–474. doi:10.1037/0096-1523.34.2.460 **[V]**. Clear-before-distorted feedback gave more improvement than clear-after **[V~]**.
- Sohoglu, E., Peelle, J. E., Carlyon, R. P., & Davis, M. H. (2012). Predictive top-down integration of prior knowledge during speech perception. *J Neurosci*, 32(25), 8443–8453. doi:10.1523/JNEUROSCI.5069-11.2012 **[V]**. Matching **written text** shown before a vocoded word raised its rated clarity, compared with mismatching or neutral text **[V~]**. This is the published basis for "text on screen changes what you hear".
- Sohoglu, E., & Davis, M. H. (2016). Perceptual learning of degraded speech by minimizing prediction error. *PNAS*, 113(12). doi:10.1073/pnas.1523266113 **[V, abstract]**. Prior knowledge and perceptual learning "arise from common neural machinery ... minimization of prediction error". This is the mechanism line.
- Wild, C. J., Davis, M. H., & Johnsrude, I. S. (2012). Human auditory cortex is sensitive to the perceived clarity of speech. *NeuroImage*, 60, 1490–1502. doi:10.1016/j.neuroimage.2012.01.035 **[V]**

**Status.** Robust and well replicated (the Davis lab series, plus cochlear-implant simulation work).

**Build [Inferred].** Trivial in numpy/scipy.
- Split Kokoro audio into N log-spaced bands (100–8000 Hz).
- Take each band's envelope (Hilbert transform, low-passed at about 30 Hz).
- Use it to modulate band-limited noise, then sum.
- For the "can't understand it" first pass, use 2–4 bands and an unpredictable sentence. Pick the band count by testing 5–10 naive listeners [Inferred].
- Noise survives phone speakers and codecs well.

**Viewer run.** The same three-step design as B1 (degraded, clear, degraded). Then a twist: play a new vocoded sentence with its caption shown first, so viewers find it is suddenly easy (Sohoglu 2012).

**Safe wording.**
- "In one study, people went from almost nothing to about 70% of words over 30 sentences." Check this in the full text first.
- "Seeing the words first makes the same noise sound clearer."

**Note.** B1 and B2 are the same lesson. Use one as the full segment and the other as a 15-second callback.

## B3. Phonemic restoration (the cough in "legislatures")

**Studies**
- Warren, R. M. (1970). Perceptual restoration of missing speech sounds. *Science*, 167(3917), 392–393. doi:10.1126/science.167.3917.392 **[V, abstract]**
  - "When an extraneous sound (such as a cough or tone) completely replaces a speech sound ... listeners believe they hear the missing sound."
  - "If silence replaces a speech sound, the gap is correctly localized and the absence of the speech sound detected."
  - Numbers **[V~]**: 20 undergraduates. Every one reported all speech sounds present, and none located the missing sound. The cough was mislocated by a median of 5 phonemes. A second group of 20 heard a 1000-Hz tone instead and gave similar results. (The often-quoted "19 of 20" is not supported; use "all 20".)
- Warren, R. M. (1971). Phonemic restoration in speech perception. *JASA*, 49, 85–86. doi:10.1121/1.1976069 **[V, abstract]**: "PhR's are not diminished either by knowledge that speech sounds are stimuli". In other words, knowing about the trick does not stop it. The context **after** the gap can decide which sound is restored.
- Warren, R. M., & Obusek, C. J. (1971). *Perception & Psychophysics*, 9, 358–362. doi:10.3758/bf03212667 **[V]**
- Samuel, A. G. (1981). Phonemic restoration: Insights from a new methodology. *JEP: General*, 110(4), 474–494. doi:10.1037/0096-3445.110.4.474 **[V]**. Signal-detection method. Restoration is stronger when the noise resembles the missing sound, and in longer, known words **[K for details]**.
- Kashino, M. (2006). Phonemic restoration: The brain creates missing speech sounds. *Acoust Sci Tech*, 27(6), 318–321. doi:10.1250/ast.27.318 **[V]** (review).

**Status.** Robust. Classic, replicated, with a signal-detection literature behind it.

**Build [Inferred].** The easiest and safest segment of the topic.
- Kokoro reads a sentence.
- Find the target phoneme's boundaries: forced alignment with whisperX, or by eye.
- Version A: replace the phoneme with silence (the gap is obvious).
- Version B: replace it with a synthesised burst (filtered noise, or a synthetic "cough" made of shaped noise with a low-pass sweep), about 3–6 dB above the speech level. Keep it moderate, never loud.
- Context-after variant, Warren 1971 style: "The *eel was on the orange", "...on the axle", "...on the shoe" (peel, wheel, heel) **[K: the wording comes from Warren & Sherman 1974 secondary accounts; use our own sentences]**.

**Viewer run.**
1. "Which sound is missing?" Play B: most hear nothing missing.
2. Play A: the hole is obvious.
3. Show the waveform with the hole (the reveal).
4. Play B again: it still sounds complete. That is the can't-unhear moment.

**Safe wording.** "In the first study, all 20 listeners said every sound was there, and none could say where the gap was." Confirm in the paper first.

## B4. Speech-to-song illusion

**Studies**
- Deutsch, D., Henthorn, T., & Lapidis, R. (2011). Illusory transformation from speech to song. *JASA*, 129(4), 2245–2252. doi:10.1121/1.3562174 **[V, abstract]**
  - With 10 exact repetitions, "judgments moved solidly from speech to song".
  - Not when "the intervening presentations were ... transposed slightly or when the syllables were presented in jumbled orderings".
  - After ten repetitions, listeners sang the phrase back, with pitches closer to "a simple tonal melody".
  - N not found **[K]**.
- Tierney, A., Dick, F., Deutsch, D., & Sereno, M. (2013). Speech versus song. *Cerebral Cortex*, 23(2), 249–254. doi:10.1093/cercor/bhs003 **[V]**. Only some phrases transform: 24 high-transforming and 24 low-transforming phrases were found after a long search of online recordings **[V~]**.
- Falk, S., Rathcke, T., & Dalla Bella, S. (2014). When speech sounds like music. *JEP:HPP*, 40(4), 1491–1506. doi:10.1037/a0036858 **[V]**. Stable pitch within syllables and musical-like intervals promote the change **[K]**.
- Tierney, A., Patel, A. D., & Breen, M. (2018). Acoustic foundations of the speech-to-song illusion. *JEP: General*, 147(6), 888–904. doi:10.1037/xge0000455 **[V]**
- Tierney, A., Patel, A. D., Jasmin, K., & Breen, M. (2021). Individual differences in perception of the speech-to-song illusion are linked to musical aptitude but not musical training. *JEP:HPP*, 47(12), 1681–1697. doi:10.1037/xhp0000968 **[V]**. Large, reliable individual differences, linked to musical aptitude rather than training **[V~]**.
- Jaisin, K., Suphanchaimat, R., Figueroa Candia, M. A., & Warren, J. D. (2016). The speech-to-song illusion is reduced in speakers of tonal (vs. non-tonal) languages. *Front Psychol*, 7, 662. doi:10.3389/fpsyg.2016.00662 **[V]**. N = 20 (native speakers of Thai, Mandarin, Italian or German). The illusion was weaker in tonal-language speakers **[V~]**.
- Vanden Bosch der Nederlanden, C. M., Hannon, E. E., & Snyder, J. S. (2015). *Cognition*, 143, 135–140. doi:10.1016/j.cognition.2015.06.015 **[V]**
- Margulis, E. H., Simchy-Gross, R., & Black, J. L. (2015). *Front Psychol*, 6, 48. doi:10.3389/fpsyg.2015.00048 **[V]**. Harder-to-pronounce (foreign) speech transforms more **[K]**.
- Rowland, J., Kasdan, A., & Poeppel, D. (2019). There is music in repetition. *Psychon Bull Rev*, 26(2), 583–590. doi:10.3758/s13423-018-1527-5 **[V]**. Looped speech **and nonspeech** sound more musical over time **[K for details]**.

**Status.** Replicated across labs and languages (English, German, others). The effect depends strongly on the phrase and on the listener: many phrases never transform, and some listeners rarely hear it.

**Build [Inferred].**
- Loop one Kokoro phrase 8–10 times with a ~0.5–1 s gap between repeats.
- Kokoro's prosody is unknown territory. Generate 20–40 candidate phrases, rate them with a few listeners on repeat 1 versus repeat 8, and keep the best.
- Optionally flatten each syllable's pitch slightly with Praat PSOLA through parselmouth, since stable within-syllable pitch is linked to transformation (Falk 2014; Tierney 2018). That is resynthesising our own narrator, which is allowed.
- The loop must be bit-exact: Deutsch found that transposed or jumbled repeats do not transform.

**Viewer run.**
1. The narrator says a sentence in passing, early in the segment.
2. Then: "Listen to it a few times." Loop it.
3. Ask: "Does it sound sung now?"
4. Reveal: play the original sentence in context. Many people now hear it "sung" inside normal speech too (the can't-unhear moment).

Phone speakers are fine.

**Safe wording.** "For many listeners, a spoken phrase starts to sound sung after a few repeats. Not everyone hears it, and in one small study speakers of tonal languages like Mandarin heard it less."

## B5. Verbal transformation effect and "phantom words"

**Studies**
- Warren, R. M. (1961). Illusory changes of distinct speech upon repetition: the verbal transformation effect. *Br J Psychol*, 52(3), 249–258. doi:10.1111/j.2044-8295.1961.tb00787.x **[V, abstract]**
  - "If a loop of tape plays a clearly pronounced word or phrase over and over, sudden shifts seem to occur in what is being said."
  - "The illusion was found for all stimuli used."
- Pitt, M. A., & Shoaf, L. (2002). Linking verbal transformations to their causes. *JEP:HPP*, 28(1), 150–162. doi:10.1037/0096-1523.28.1.150 **[V]**
- Kondo, H. M., & Kashino, M. (2007). *NeuroImage*, 36, 123–130. doi:10.1016/j.neuroimage.2007.02.024 **[V]**. Kashino & Kondo (2012). *Phil Trans R Soc B*, 367, 977–987. doi:10.1098/rstb.2011.0370 **[V, abstract]**: switches linked to frontal areas, plus auditory cortex and thalamus.
- Deutsch's "phantom words": book chapter only. Deutsch, D. (2019). *Musical Illusions and Phantom Words*, Oxford University Press, ch. "Phantom Words", pp. 103–115. doi:10.1093/oso/9780190206833.003.0008 **[V, Crossref search hit]**.
  - The stimulus is two words or syllables repeating, one from each loudspeaker. Deutsch recommends stereo loudspeakers, not headphones **[V~, from her website]**.
  - **No peer-reviewed quantitative study found.** The claim "people hear words linked to their state of mind" is anecdotal **[V~]**.

**Build [Inferred].**
- Verbal transformation: loop one Kokoro word (e.g. "tress", "ripe") for 30–60 s. Fully buildable. But changes can take time and vary, so it is a risky dead stretch for retention.
- Phantom words: we can make our own (two Kokoro syllables, alternated or offset between left and right). But phone speakers are nearly mono and headphones change the effect. Untested. We have no data to narrate.

**Verdict.** Optional 20-second "try it" at most. Keep phantom words as a light aside with no numbers ("one researcher found..."), or drop it.

## B6. McGurk effect with a drawn mouth

**Studies**
- McGurk, H., & MacDonald, J. (1976). Hearing lips and seeing voices. *Nature*, 264(5588), 746–748. doi:10.1038/264746a0 **[V]**
  - Samples: 21 preschoolers, 28 school-age children, 54 adults **[V~]**.
  - Audio "ba" with lips saying "ga" was heard as "da" by about 98% of adults **[V~]**. Sources disagree on the children's figures and some quote 92% for adults' overall visual influence, so do not quote the children's figures. Check the paper.
- Basu Mallick, D., Magnotti, J. F., & Beauchamp, M. S. (2015). Variability and stability in the McGurk effect. *Psychon Bull Rev*, 22(5), 1299–1307. doi:10.3758/s13423-015-0817-4 **[V]**
  - 12 published stimuli ranged from 17% to 58% efficacy **[V~]**.
  - Individuals ranged from 0% to 100% **[V~]**.
  - Stable at a one-year retest **[V~]**.
  - Forced choice gave more fusions than open answers **[V~]**.
  - (The B6 row #37 already uses the 0–100% figure.)
- Alsius, A., Paré, M., & Munhall, K. G. (2018). Forty years after Hearing Lips and Seeing Voices: the McGurk effect revisited. *Multisensory Research*, 31(1–2), 111–144. doi:10.1163/22134808-00002565 **[V]**. A critique centred on variability and stimulus dependence **[V~, via citing papers]**.
- Van Engen, K. J., Dey, A., Sommers, M. S., & Peelle, J. E. (2022). Audiovisual speech perception: Moving beyond McGurk. *JASA*, 152(6), 3216–3225. doi:10.1121/10.0015262 **[V, abstract]**: "susceptibility to McGurk tasks does not correlate with performance during natural audiovisual speech perception."
- **Synthetic and animated faces:**
  - Thézé, R., Gadiri, M. A., Albert, L., Provost, A., Giraud, A.-L., & Mégevand, P. (2020). Animated virtual characters to explore audio-visual speech in controlled and naturalistic environments. *Scientific Reports*, 10, 15540. doi:10.1038/s41598-020-72375-y **[V, abstract]**: 3D virtual characters with realistic lips and **synthesised speech**, N = 24. Visual /v/ paired with audio /b/ inside French sentences. "Overall, the effect was observed in 40% of trials ... about 50% with added background noise and up to 66% when controlling for phonetic features."
  - Rosenblum, L. D., & Saldaña, H. M. (1996). An audiovisual test of kinematic primitives for visual speech perception. *JEP:HPP*, 22(2), 318–331. doi:10.1037/0096-1523.22.2.318 **[V]**. The McGurk effect persists with **point-light faces**, which are not even recognisable as faces **[V~]**.
  - Massaro & Cohen (synthetic talking head "Baldi"): auditory speech is integrated with synthetic visible speech "in the same way" as with natural visible speech **[K/V~: the group's own statement; no direct strength comparison found]**.
  - **No study found that tests a flat 2D cartoon mouth.**

**Build [Inferred].**
- Lobe has no mouth (its only expression is its eyes), so this needs a separate drawn mouth: a close-up of lips, teeth and tongue, in the flat channel style. No photos or real faces.
- Use the **b/v** pair (audio "ba", lips "va": lower lip tucked under the upper teeth), not ba/ga. The /v/ mouth shape is very distinct in 2D, and Thézé 2020 used exactly this pair with synthetic speech. The ba/ga fusion depends on subtle tongue-back cues that a flat drawing cannot show.
- Animate at 60 fps. Audio onset at the lip release, audio no more than ~40 ms ahead of the picture.
- Run: "Watch the mouth: what do you hear?", then "Close your eyes: what do you hear now?"
- **Pilot it on 10+ people before committing.**

**Risk.** High uncertainty for a flat 2D mouth. If it works for fewer than about half the pilot listeners, drop it or present it as "for some people".

**Safe wording.** "In one study with animated characters and computer voices, people heard the mouth's sound instead of the voice's on about 40% of tries. Some people almost always get it, some never do."

## B7. Laurel/Yanny-type ambiguous words, text priming, "brainstorm/green needle"

**Studies**
- Pressnitzer, D., Graves, J., Chambers, C., de Gardelle, V., & Egré, P. (2018). Auditory perception: Laurel and Yanny together at last. *Current Biology*, 28(13), R739–R741. doi:10.1016/j.cub.2018.06.002 **[V]**
  - An online experiment. Filtering the clip shifts the group toward one word **[V~]**. The paper's framing: perceptions are inferences from ambiguous sensory input **[V~]**.
  - N and per-listener results not found **[K]**.
- Bosker, H. R. (2018). Putting Laurel and Yanny in context. *JASA*, 144(6), EL503–EL508. doi:10.1121/1.5070144 **[V, abstract]**: "a crowd-source experiment with >500 participants shows that it is possible to make people hear Laurel, where they previously heard Yanny, by manipulating preceding acoustic context."
- Graves, J. E., Egré, P., Pressnitzer, D., & de Gardelle, V. (2021). An implicit representation of stimulus ambiguity in pupil size. *PNAS*, 118. doi:10.1073/pnas.2107997118 **[V, abstract]**
- **"Brainstorm / green needle": no peer-reviewed study found.** There are only informal demos. In one of them (Indiana University), low frequencies favour "brainstorm" and high frequencies favour "green needle" **[V~]**. The published support for "text you read changes what you hear" is Sohoglu et al. 2012 (B2).

**Build [Inferred].**
- Make our own ambiguous word pair with Kokoro:
  - Pick two phrases with similar rhythm and stress.
  - Time-align them with DTW.
  - Mix phrase A low-passed (below ~1–1.5 kHz) with phrase B high-passed, then tune the crossover until a test panel splits roughly 50/50.
  - Optionally add light noise to raise ambiguity.
- Run: show caption A, play. Show caption B, play. The word flips with the caption.
- **Phone-speaker risk:** small speakers cut lows and so push everyone toward the high-band phrase. Tune it on phones, and maybe say "this works best on headphones".
- We cannot reuse the original Laurel/Yanny or brainstorm clips (third-party audio).

**Safe wording.**
- "In one online experiment with more than 500 people, what came just before the clip changed which name they heard."
- "In lab studies, reading the words first makes degraded speech sound clearer."
- Never say "a study showed brainstorm/green needle".

## B8. Missing fundamental (the bass your phone can't play) and the tritone paradox

**Studies**
- Oxenham, A. J. (2012). Pitch perception. *J Neurosci*, 32(39), 13335–13338. doi:10.1523/JNEUROSCI.3815-12.2012 **[V, abstract]** (review).
- Ladd, D. R., Turnbull, R., Browne, C., Caldwell-Harris, C., Ganushchak, L., et al. (2013). Patterns of individual differences in the perception of missing-fundamental tones. *JEP:HPP*, 39(5), 1386–1397. doi:10.1037/a0031261 **[V]**
- Renken, R., Wiersinga-Post, J. E. C., Tomaskovic, S., & Duifhuis, H. (2004). *JASA*, 115, 2257–2263. doi:10.1121/1.1690076 **[V, abstract]**: "The pitch percept is dominated by the missing fundamental if the harmonics are resolved (nA<7)."
- Schneider, P., et al. (2005). *Nature Neuroscience*, 8(9), 1241–1247. doi:10.1038/nn1530 **[V]**: "fundamental" versus "spectral" listeners, linked to brain anatomy **[K for details]**.
- Seebeck (1841) and Schouten (1940) are historical origins **[K]**.
- Tritone paradox: see 05, section 10 (Deutsch 1986, 1991 **[V]**).

**Status.** Robust for low harmonics (2–6). Individual differences only appear with ambiguous, high-harmonic stimuli.

**Build [Inferred].**
- Make a 110 Hz complex tone.
- Then remove 110 Hz (harmonics 2–8, or 3–10). The pitch stays the same.
- Hook: phone speakers produce almost nothing at 110 Hz, so viewers on phones were already hearing a missing fundamental in every bassline.
- Optional extra: a melody played with only high harmonics.
- Keep it at moderate loudness.

**Safe wording.** "Your phone's speaker barely plays this note at all. Your brain fills it in from the overtones."

## Topic B verdict

**Solid, viewer-runnable segments: about 5, filling ~10 minutes.**
1. Phonemic restoration (B3): strongest evidence, easiest to build.
2. Sine-wave or vocoded speech pop-out (B1/B2), with the "text first" twist (Sohoglu 2012).
3. Speech-to-song (B4).
4. Missing fundamental (B8).
5. Shepard or Risset tone (05, section 10) as an interlude.
6. A home-made ambiguous word flipped by captions (B7) as the closer, with the published Laurel/Yanny result as the study.
7. McGurk (B6) is a bonus only if the pilot works.

**Build.** Every stimulus can be generated from Kokoro audio and numpy, parselmouth or Praat. No third-party audio is needed.

**Biggest risks.**
1. Playback: phone speakers (bass loss, mono), loudness normalisation, and viewers watching muted. The video needs a "sound on, headphones best" line in the first seconds.
2. Our stimuli are untested. Each needs a small listening pilot (5–10 naive people, phones and earbuds), and our hit rates are not published numbers.
3. McGurk with a flat 2D mouth is unproven.
4. Brainstorm/green needle and phantom words have no peer-reviewed data.
5. Several headline numbers (Remez, Davis 70%, Warren 20/20, McGurk 98%) are [V~] and need a full-text check.

**Thesis fit.** Excellent ("prediction makes sound"). The "can't unhear" moment gives a clean reveal in each segment.

---

# TOPIC D: "Your body is a guess" (body illusions at home)

## D1. Aristotle illusion (crossed fingers, one object felt as two)

**Studies**
- Benedetti, F. (1985). Processing of tactile spatial information with crossed fingers. *JEP:HPP*, 11(4), 517–525. doi:10.1037/0096-1523.11.4.517 **[V]**. Touches on crossed fingers are perceived as if the fingers were uncrossed, which is why one object between the crossed tips feels like two **[V~]**.
- Benedetti (1986), *Perception* 15: a single stimulus was reported as double with probability 0.96 at maximum skin displacement (a different paradigm) **[V~; DOI not verified]**.
- Sekine, T., & Mogi, K. (2009). Distinct neural processes of bodily awareness in crossed fingers illusion. *NeuroReport*, 20, 467–472. doi:10.1097/wnr.0b013e3283277087 **[V]**
- Aristotle as origin: **[K]**.
- **No prevalence figure** in modern sources. They say "many" or "most" people **[V~]**.

**Run (solo, safe).** Cross the middle finger over the index finger. With eyes closed, roll a marble, pea, pen cap or the tip of your nose between the two crossed fingertips. Many feel two objects.

**Wording.** "Many people feel two." No percentage.

**Build.** Animation only.

## D2. Size–weight illusion

**Studies**
- Charpentier (1891) as origin **[K]**.
- Buckingham, G. (2014). Getting a grip on heaviness perception: a review of weight illusions and their probable causes. *Exp Brain Res*, 232(6), 1623–1629. doi:10.1007/s00221-014-3926-9 **[V]**
- Saccone, E. J., Landry, O., & Chouinard, P. A. (2019). A meta-analysis of the size-weight and material-weight illusions. *Psychon Bull Rev*, 26(4), 1195–1212. doi:10.3758/s13423-019-01604-x **[V]**. The size–weight illusion has a larger mean effect than the material–weight illusion. It is strong when size is felt by touch, weaker when size is only seen, and larger for bigger volume differences **[V~]**. The number of studies and the effect sizes were not seen **[K]**.
- Flanagan, J. R., & Beltzner, M. A. (2000). Independence of perceptual and sensorimotor predictions in the size–weight illusion. *Nat Neurosci*, 3(7), 737–741. doi:10.1038/76701 **[V]**
  - Grip and lift forces adapt to the true, equal weights within a few lifts, but **the illusion persists** **[V~]**.
  - Science News reported 40 people and two 0.39-kg boxes measuring 5.2 cm and 10.9 cm **[V~; check the paper]**.
- Ellis, R. R., & Lederman, S. J. (1993). *Percept Psychophys*, 53, 315–324. doi:10.3758/bf03205186 **[V]**: haptic versus visual volume cues.
- Buckingham, G., & Goodale, M. A. (2010). Lifting without seeing. *PLoS ONE*, 5, e9709. doi:10.1371/journal.pone.0009709 **[V]**

**Status.** Very robust. It persists even when people know the weights are equal.

**Run (solo; needs 2 minutes of preparation) [Inferred].**
- Make two objects of equal mass and different size. For example, put the same handful of coins, or the same small bottle, in a small zip bag and in a large box or bag of negligible weight. A kitchen scale helps.
- Lift each with the same grip. The small one feels heavier.
- The "knowing doesn't help" beat comes from Flanagan & Beltzner.
- **Problem:** most viewers will not prepare props mid-video. Ask early ("pause and grab..."), or show it as a study.

**Wording.** "Most people feel the small one as heavier, even when they know the weights are equal."

## D3. Mirror hand illusion (solo version of the rubber hand)

**Studies**
- Holmes, N. P., Crozier, G., & Spence, C. (2004). When mirrors lie: "Visual capture" of arm position impairs reaching performance. *Cogn Affect Behav Neurosci*, 4(2), 193–200. doi:10.3758/CABN.4.2.193 **[V]**. Reaches made with the hidden hand were pulled toward where the mirror showed it **[V~]**.
- Holmes, N. P., & Spence, C. (2005). *Exp Brain Res*, 166, 489–497. doi:10.1007/s00221-005-2389-4 **[V]**. The bias grew with longer viewing of the reflection **[V~]**.
- Medina, J., Khurana, P., & Coslett, H. B. (2015). The influence of embodiment on multisensory integration using the mirror box illusion. *Conscious Cogn*, 37, 71–82. doi:10.1016/j.concog.2015.08.011 **[V]**. Synchronous tapping of both hands strengthened the bias toward the reflection and the feeling of ownership **[V~]**.
- Liu, Y., & Medina, J. (2017). Influence of the body schema on multisensory integration: evidence from the mirror box illusion. *Sci Rep*, 7. doi:10.1038/s41598-017-04797-0 **[V, abstract]**: "When placing one hand on each side of a mirror and making synchronous bimanual movements, the mirror-reflected hand feels like one's own hand that is hidden behind the mirror." With the hands in opposite postures (palm up, palm down), people "felt that the hand behind the mirror rotated or completely flipped towards matching the hand reflection".
- Iida, Saito, & Ota (2021). Did my hand move in a mirror? *Front Hum Neurosci*, 15. doi:10.3389/fnhum.2021.684873 **[V, abstract]**. N = 21, synchronous versus asynchronous touch, measuring proprioceptive drift.
- Ramachandran, V. S., & Rogers-Ramachandran, D. (1996). Synaesthesia in phantom limbs induced with mirrors. *Proc R Soc B*, 263, 377–386. doi:10.1098/rspb.1996.0058 **[V]**. The origin of the mirror box (patients). **Policy:** do not present it as therapy advice.

**Run (solo; needs a mirror about 20×30 cm or larger).**
1. Stand a mirror upright on a table, facing your left hand. Your right hand goes behind it, out of sight.
2. Look into the mirror at the reflection of your left hand, which appears where your right hand is.
3. Tap both index fingers, or open and close both hands, **in sync** for 30–60 s. The video gives the beat with a visual metronome, at most 2 beats per second.
4. Variant (Liu & Medina): start with the hidden hand palm-up and the visible hand palm-down. After synchronous moves, many feel the hidden hand flip.
5. Reveal: lift the mirror away, or check where you think the hidden hand is before looking.
6. Control: tap out of sync. The effect weakens.

**Build.** A drawn tabletop diagram plus a metronome. The video itself is the "partner", so no second person is needed.

**Wording.** "In studies with mirrors, people's sense of where their hidden hand was drifted toward the reflection, more when both hands moved together."

## D4. Rubber hand illusion (study shown as it happened; optional with a partner)

**Studies**
- Botvinick, M., & Cohen, J. (1998). Rubber hands "feel" touch that eyes see. *Nature*, 391(6669), 756. doi:10.1038/35784 **[V]**
  - 9-statement questionnaire on a 7-point scale **[V~]**.
  - Reaches drifted toward the rubber hand after synchronous but not asynchronous stroking **[V~]**.
  - N = 10 **[K: commonly quoted, not confirmed]**.
- Ehrsson, H. H., Spence, C., & Passingham, R. E. (2004). That's my hand! *Science*, 305(5685), 875–877. doi:10.1126/science.1097011 **[V, abstract]**: premotor activity "reflected the feeling of ownership".
- Tsakiris, M., & Haggard, P. (2005). *JEP:HPP*, 31(1), 80–91. doi:10.1037/0096-1523.31.1.80 **[V]**
- Armel, K. C., & Ramachandran, V. S. (2003). *Proc R Soc B*, 270(1523), 1499–1506. doi:10.1098/rspb.2003.2364 **[V]**: skin-conductance response when the rubber finger is bent back.
- Ehrsson, H. H., Holmes, N. P., & Passingham, R. E. (2005). *J Neurosci*, 25(45), 10564–10573. doi:10.1523/JNEUROSCI.0800-05.2005 **[V, abstract]**: the "somatic" (blindfolded) version, which "After ∼9.7 s ... elicited an illusion that one was touching one's own hand". It still needs an experimenter.
- Kalckert, A., & Ehrsson, H. H. (2012). Moving a rubber hand that feels like your own. *Front Hum Neurosci*, 6, 40. doi:10.3389/fnhum.2012.00040 **[V]**: the moving version, which needs a mechanical rig.
- Rohde, M., Di Luca, M., & Ernst, M. O. (2011). *PLoS ONE*, 6, e21659. doi:10.1371/journal.pone.0021659 **[V]**: ownership and drift do not go hand in hand.
- Reader, A. T., Trifonova, V. S., & Ehrsson, H. H. (2021). *Front Psychol*, 12, 629590. doi:10.3389/fpsyg.2021.629590 **[V, abstract]**: "most participants who report a feeling of ownership also report referral of touch".
- **The demand-characteristics debate:**
  - Lush, P., Botan, V., Scott, R. B., Seth, A. K., Ward, J., & Dienes, Z. (2020). Trait phenomenological control predicts experience of mirror synaesthesia and the rubber hand illusion. *Nat Commun*, 11, 4853. doi:10.1038/s41467-020-18591-6 **[V, abstract]**: samples "of 156, 404 and 353 participants" found "substantial relationships" between hypnotisability and rubber hand reports.
  - Ehrsson, H. H., Fotopoulou, A., Radziun, D., Longo, M. R., & Tsakiris, M. (2022). No specific relationship between hypnotic suggestibility and the rubber hand illusion. *Nat Commun*, 13, 564. doi:10.1038/s41467-022-28177-z **[V]**. Reanalysis of the n = 353 data: the illusion occurred in every suggestibility quartile, including the least suggestible, and the synchronous-minus-asynchronous difference did not correlate with suggestibility **[V~]**. Lush & Seth replied in the same issue **[V~]**.
  - Slater, M., & Ehrsson, H. H. (2022). *Front Hum Neurosci*, 16, 834492. doi:10.3389/fnhum.2022.834492 **[V, abstract]**: "at every level of SWASH, the synchronous stimulation results in greater levels of the illusion than the asynchronous condition; moreover, proprioceptive drift is greater in the synchronous case at every level".
- **No verified large-sample "share of people who get it".** Responder counts depend on which questionnaire items are counted (Reader et al. 2021) **[V~]**.

**Solo version?** No published self-administered rubber hand illusion found. Self-stroking would bring in self-touch attenuation (see D6) **[Inferred]**. Use the mirror version (D3) as the viewer's try-it, and show the rubber hand as the study. The channel already has a Short on it (`videos/rubber-hand`).

**Wording.** "Most people in these studies report feeling the touch on the rubber hand. How much expectations add to that is still debated, but the effect is stronger when the strokes are in sync, even for the least suggestible people."

## D5. Phantom nose and Pinocchio

**Studies**
- Lackner, J. R. (1988). Some proprioceptive influences on the perceptual representation of body shape and orientation. *Brain*, 111(2), 281–297. doi:10.1093/brain/111.2.281 **[V]**. Vibrating the biceps tendon while holding the nose makes the nose feel longer **[K for details and numbers]**. It needs a ~100 Hz vibrator, so it is not a home demo.
- Ramachandran, V. S., & Hirstein, W. (1998). The perception of phantom limbs. The D. O. Hebb lecture. *Brain*, 121(9), 1603–1630. doi:10.1093/brain/121.9.1603 **[V]**. The nose illusion: a blindfolded person's finger taps a stranger's nose while their own nose is tapped in sync. "Works on about half of" 20 people is only Ramachandran's informal account on NOVA **[V~, not peer-reviewed]**.
- Burrack, A., & Brugger, P. (2005). Individual differences in susceptibility to experimentally induced phantom sensations. *Body Image*, 2(3), 307–313. doi:10.1016/j.bodyim.2005.04.002 **[V]** (numbers **[K]**).

**Verdict.** It needs a partner (or a vibrator), and the numbers are weak. Use at most a 20-second "studies found" aside: "in informal tests, roughly half of people".

## D6. Self-tickling and sensory prediction (mechanism anchor)

**Studies**
- Weiskrantz, L., Elliott, J., & Darlington, C. (1971). Preliminary observations on tickling oneself. *Nature*, 230, 598–599. doi:10.1038/230598a0 **[V]**
- Blakemore, S.-J., Wolpert, D. M., & Frith, C. D. (1998). Central cancellation of self-produced tickle sensation. *Nat Neurosci*, 1(7), 635–640. doi:10.1038/2870 **[V]**
- Blakemore, S.-J., Frith, C. D., & Wolpert, D. M. (1999). Spatio-temporal prediction modulates the perception of self-produced stimuli. *J Cogn Neurosci*, 11(5), 551–559. doi:10.1162/089892999563607 **[V, abstract]**: "tickliness rating increased significantly with increasing delay and trajectory perturbation". Delays of 0–300 ms **[K: the 100-ms steps come from the channel's Short sources]**.
- Blakemore, Wolpert & Frith (2000). Why can't you tickle yourself? *NeuroReport*, 11(11), R11–R16. doi:10.1097/00001756-200008030-00002 **[V]**
- Shergill, S. S., Bays, P. M., Frith, C. D., & Wolpert, D. M. (2003). Two eyes for an eye: the neuroscience of force escalation. *Science*, 301(5630), 187. doi:10.1126/science.1085327 **[V]**. Six pairs: forces rose by an average of 3.2 N over eight turns, a "38% mean escalation on each turn", while trying to match. With a joystick, matching was accurate **[V~]**.

**Run (solo).** Tickle your own palm. Most feel little. This needs no partner, and the robot study and the force-escalation study carry the segment. There is already a Short (`videos/self-tickle`), so the long-form should go deeper (force escalation, delay).

**Mechanism line (safe).** "One leading idea: your brain predicts the touch your own movement will cause and turns it down."

## D7. Kohnstamm phenomenon (the floating arm): solo, with a safety caveat

**Studies**
- De Havas, J., Gomi, H., & Haggard, P. (2017). Experimental investigations of control principles of involuntary movement: a comprehensive review of the Kohnstamm phenomenon. *Exp Brain Res*, 235(7), 1953–1997. doi:10.1007/s00221-017-4950-3 **[V, abstract]**: "if one pushes the arm hard outwards against a fixed surface for about 30 s, and then moves away from the surface and relaxes, an involuntary movement of the arm occurs, accompanied by a feeling of lightness". The movement "feels involuntary due to a lack of an efference copy" (the same prediction story as D6).
  - Reported in about **75% of healthy participants** without pre-screening, citing Adamson & McDonagh and Duclos et al. **[V~]**.
  - Protocols use 50–100% of maximum force for 30–60 s **[V~]**.
- Adamson, G. T., & McDonagh, M. J. N. (2004). *Eur J Appl Physiol*, 92(3). doi:10.1007/s00421-004-1091-8 **[V]**

**Run (solo, household).** Stand in a doorway and press the back of your hand outward against the frame for ~30 s. Step away and relax: the arm floats up by itself.

**Safety.** Ask for firm but comfortable pressure, never maximal. Tell people with shoulder, neck or arm injuries, or who were told to avoid straining, to watch instead. Make sure there is space around the arm. This is an "unsafe at-home action" grey zone; the owner should decide. Strongest wording: "push firmly, not as hard as you can".

**Wording.** "In studies, about three in four people feel the arm rise on its own."

## D8. Others: studied-only or skip

- **Cutaneous rabbit.** Geldard, F. A., & Sherrick, C. E. (1972). The cutaneous "rabbit". *Science*, 178(4057), 178–179. doi:10.1126/science.178.4057.178 **[V, abstract]**: taps at separated points produce "a manifold of discrete 'phantom' impressions connecting the points actually touched". It needs precisely timed tappers; no reliable self-tapping version was found. Animated explanation only.
- **Thermal grill.** Craig, A. D., & Bushnell, M. C. (1994). *Science*, 265(5169), 252–255. doi:10.1126/science.8023144 **[V, abstract]**: interlaced warm and cool bars produce "a sensation of strong, often painful heat". **Do not ask viewers to try it at home**: water temperature control is unreliable and the illusion is painful by design. Mention it at most as a study.
- **Floating finger or "sausage".** Sharp, W. L. (1928). The floating-finger illusion. *Psychological Review*, 35, 171–173. doi:10.1037/h0070164 **[V]**. Solo and safe, but it is binocular vision, not body ownership, and the channel already has the Short `floating-finger-sausage`.
- **"Japanese" interlocked-hands illusion.** Van Riper (1935) *Am J Psychol* **[K; Crossref did not return it]**. Solo, but there are no modern quantified data.

## D9. Body-ownership mechanism (safe wording sources)

- Kilteni, K., Maselli, A., Kording, K. P., & Slater, M. (2015). Over my fake body. *Front Hum Neurosci*, 9, 141. doi:10.3389/fnhum.2015.00141 **[V]** (review).
- Samad, M., Chung, A. J., & Shams, L. (2015). Perception of body ownership is driven by Bayesian sensory inference. *PLoS ONE*, 10(2), e0117178. doi:10.1371/journal.pone.0117178 **[V]**
- Chancel, M., Ehrsson, H. H., & Ma, W. J. (2022). Uncertainty-based inference of a common cause for body ownership. *eLife*, 11, e77221. doi:10.7554/eLife.77221 **[V, abstract]**. The illusion became more likely with more visual noise, and was best predicted by "a causal inference model involving the observer computing the probability of the visual and tactile signals coming from a common source". Individual differences are explained "as differences in how priors are used".

**Safe mechanism line.** "One leading idea: your brain decides what's 'you' by asking whether sight and touch come from the same place. When they line up, it bets yes."

## Topic D verdict

**Solid segments: about 4–5, but only 3 are truly solo and prop-free.**
- Solo and prop-free: the Aristotle illusion, self-tickling, and Kohnstamm (doorframe, with a safety caveat).
- Solo with props: mirror hand (needs a mirror) and size–weight (needs prepared equal weights).
- Studied-only: rubber hand (partner), phantom nose (partner, weak data), Pinocchio (vibrator), cutaneous rabbit (device), thermal grill (unsafe to try).

**Build.** There is no stimulus to build: the "stimulus" is the viewer's body. The video supplies instructions, timing (a metronome for the mirror), and animated reveals. Easy to make. But **the effect happens off-screen**, so viewers who just watch get nothing, which is a retention risk. Many viewers will not fetch a mirror, marble or coins mid-video. A "pause and grab these 3 things" request near the start helps.

**Biggest risks.**
1. Viewer compliance and props.
2. Physical-safety wording (Kohnstamm effort level; never the thermal grill; mirror handling).
3. Overlap with existing Shorts (rubber hand, self-tickle, floating finger).
4. Weak or absent prevalence numbers (Aristotle, phantom nose, rubber hand responder share).
5. The live Lush versus Ehrsson debate, which needs careful wording.

**Strongest evidence:** rubber hand (as a study), self-tickle and force escalation, size–weight (meta-analysis), mirror hand.

---

# Overall recommendation

**Topic B is the stronger long-form.**
- It supports about 5–6 genuine viewer-run experiments that work while the viewer just sits and listens. Every stimulus can be built from our own Kokoro voice in code.
- It has a clean, repeated reveal ("now you can't un-hear it") and strong published anchors: Warren 1970, Remez 1981, Davis 2005, Sohoglu 2012, Deutsch 2011, Bosker 2018.
- Main costs: a listening pilot for each home-made stimulus, a "sound on, headphones best" instruction, and full-text checks of 4–5 headline numbers.

**Topic D** is better as a set of Shorts, or as one chapter, such as the mirror hand plus Kohnstamm, inside a broader video.

## Numbers that must be checked in full text before scripting

- Warren 1970: "all 20" and the median of 5 phonemes.
- Davis 2005: "near 0 to 70% over 30 sentences".
- McGurk 1976: 98% of adults, and the sample sizes.
- Basu Mallick 2015: 17–58% across stimuli and 0–100% across people, plus its N.
- Remez 1981: the share of naive listeners who heard speech.
- Deutsch 2011: N.
- Flanagan & Beltzner 2000: 40 people and the 0.39-kg boxes.
- Shergill 2003: 38% per turn.
- Kohnstamm: ~75%.
- Ehrsson 2022: "every quartile".
