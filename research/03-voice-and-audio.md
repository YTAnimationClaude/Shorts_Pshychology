# 03: Voice, delivery and audio design for psychology and brain Shorts

*Researched 2026-12-03. Labels used below: **[S]** means sourced (URL in the Sources section). **[T]** means I tested it myself in this session. **[I]** means inferred or my own judgement. **[U]** means unverified: plausible, but I could not confirm it with a source this session.*

> **Research limits.** In this session the fetch tool could not reach elevenlabs.io, support.google.com or most blogs. The ElevenLabs and YouTube details below therefore come from search-result excerpts, ElevenLabs' official GitHub repos (`elevenlabs/skills`, `elevenlabs-python`) and developer PRs and issues. The shared web-search budget ran out near the end. Before you spend money, check anything marked [U], and anything about pricing or policy, against elevenlabs.io and YouTube Help. I did not call api.elevenlabs.io.

---

## 1. Voice type and delivery

### What the reference channels sound like

| Channel | Narrator and sound | Evidence |
|---|---|---|
| **Kurzgesagt** | Steve Taylor, a male human narrator heard on every video since 2013. The studio describes his tone as one that "blends rationality and optimism". Reviewers call it calm and soothing, and say it stays the same across years of videos, which they credit as a branding asset. | [S] kurzgesagt.org, commentary pieces |
| **Psych2Go** (the closest analogue to this channel) | Amanda Silvera, a female voice actor. She describes her voice as "warm, grounded … calming, expressive, quietly powerful" and says it is chosen for "emotional clarity and trust" on mental-health topics. | [S] her Voice123 profile and Carrd site, and a Medium post. This is self-description. |
| **Zack D. Films** | A male voice that AI-clone sites describe as "middle-aged, educational narration". Whether it is a human or an AI voice is **not established**: forum users disagree, and the channel has made no statement. | [S] fish.audio listings, Straight Dope thread |
| Vsauce / SciShow / Dr Julie | From general knowledge only, not checked this session: Vsauce (Michael Stevens) is slow, deliberate and full of suspense; SciShow (Hank Green) is fast and high-energy; Dr Julie Smith is an on-camera British clinical psychologist with a calm, direct delivery. | [U] |

**Pattern [I]:** the brands that last in this niche use **one consistent voice** that is **calm or warm and credible rather than hype**. The voice works like a mascot. That points to choosing one voice and never changing it, which the user's plan already does.

### What research says about voice characteristics

- **Gender:** the evidence shows no consistent advantage either way. Schrader, Seufert & Zander (2021, *Frontiers in Psychology*, n=95) found that "speaker gender does not" affect learning from instructional videos. Older studies conflict: one favours female narrators, Rodicio (2012) favours male narrators on "male" topics. [S]
- **Accent:** Pycha & Zellou (2024) found that American listeners rated information as more credible when a voice assistant had a British accent. Other studies find no accent effect (Sarkis 2015), or find that British English is rated "intelligent" but also "snobbish" (Garrett et al. 2005). [S] My reading **[I]:** a British voice may gain a little perceived authority but loses some warmth. A neutral General American accent is the safer default for a US-heavy Shorts audience.
- **AI voice compared with a human voice for learning:** Craig & Schroeder (2017, 2019) found that a modern TTS voice was **not significantly different** from a recorded human voice on credibility or learning outcomes. The human voice still scored higher on "human-likeness" and "engaging". [S] So the risk with an AI voice is lower engagement, not lower comprehension.
- **Speech rate:**
  - Guo, Kim & Rubin (2014, 862 edX videos): learners engaged more with instructors who "spoke fairly fast and with high enthusiasm". [S]
  - Murphy et al. (2021): playing lectures at 1.5–2× cost little comprehension; performance fell only above 2×. [S]
  - A 2021 meta-analysis found a small but significant comprehension cost at 1.4–1.5× (g = −0.21). [S]
  - Creator guides for Shorts cluster around **150–170 wpm**, with some at 180 for "energetic" delivery. They warn that about 200 wpm starts to hurt intelligibility. These are vendor blogs with no primary data. [S]
  - **[I]** On-screen captions and visuals make faster speech easier to follow. I therefore suggest **165–180 wpm** as the base, slowing to about 140 on the key reveal.

## 2. How viewers receive AI voices, and what YouTube requires

### Overused voices

- ElevenLabs' own help article lists its voices that are popular on social media as **Brian, Liam, Adam (male)** and **Jessica, Matilda, Sarah (female)**. [S] Those voices are, almost by definition, the ones viewers have learned to recognise as "the AI voice".
- **Adam** is widely named as *the* ubiquitous Shorts and TikTok voice. A Straight Dope thread identifies it and treats it as a cue to skip the video, and 2026 creator guides call it "overused". [S] I could not verify a claim that "Bill" or "Antoni" trigger "AI slop" comments. [U] (In ElevenLabs' legacy mapping, Antoni now redirects to Adam. [S])
- **The decisive new fact: ElevenLabs' Default voices expire on 31 Dec 2026.** Since March 2026 they have been available only to accounts created before that date. [S: ElevenLabs help-centre text as quoted in several GitHub issues and PRs.] The replacements are ElevenLabs-made voices built from licensed recordings, and ElevenLabs says they are "not a strict 1-to-1 replacement". Known mappings [S]:

  | Retiring Default | Replacement |
  |---|---|
  | Brian | Sawyer ("Storyteller") |
  | Daniel | Finley |
  | George | Eldrin ("Crisp British Baritone") |
  | Roger | Darian ("Warm Grounded Storyteller") |
  | Sarah | Talia ("Warm Soft Guide") |
  | Matilda | Maisie |
  | Alice | Alicia |
  | Liam | Lawrence |
  | Jessica | Jade ("Upbeat and Natural") |
  | Rachel | Janet ("Professional, Clear, and Neutral") |
  | Charlie | Baxter |

  A new account cannot select Adam or Brian anyway. **Do not build the channel on any Default voice.**

### What makes AI narration sound human

The sources here are ElevenLabs guides and creator guides. [S, with my own synthesis I]

- Write for the ear. Use contractions, short sentences mixed with longer ones, rhetorical questions and direct "you" address. Punctuation drives prosody in v3 and v4: commas, full stops, ellipses, question marks.
- Vary the pace on purpose. Go slower before a reveal and faster through lists. Add real silence of roughly 0.3–0.6 s after the hook and before the payoff, and add it in the edit rather than relying on tags. ElevenLabs' v4 guidance says bracketed directions are "not precise duration controls" and recommends editing silence in post-production. [S]
- Use one emotional audio tag at most every sentence or two (for example `[curious]` or `[whispers]`), placed directly before the words it should change. Never stack tags that contradict each other. [S]
- Generate 2–3 takes of each line and keep the best one. Lower stability gives more variation between takes. [S]

### YouTube rules

- **Disclosure ("AI use" toggle, formerly "altered or synthetic content"):** creators must disclose content that "seems realistic". Exempt uses include productivity (scripts, captions) and beauty or lighting filters. Simulating a real person's voice, such as a doctor appearing to give advice, requires disclosure. [S] **No source lists a generic synthetic narrator that imitates nobody as requiring disclosure.** Third-party guides say it typically doesn't. [S] YouTube states that disclosure "alone won't limit a video's audience or impact its eligibility to earn money." [S] For stylised 2D animation, any label appears in the expanded description rather than as a player overlay. [S, third-party]
- **Inauthentic-content policy (15 July 2025):** this renamed the "repetitious content" policy to "inauthentic content". YouTube's Rene Ritchie called it a "minor update" aimed at mass-produced or repetitive content. [S] Coverage agrees that **TTS or AI narration alone is not prohibited**. What gets demonetised is templated, low-value output: slideshows, scraped text read aloud, the same structure every time. [S] Some 2026 blogs mention a further July 2026 clarification that I could not confirm. [U] **[I]** The real risks are formulaic uniformity across uploads and AI voice plus reused material. Original scripts, original code-rendered visuals and real explanation are the defence.

### Audience attitudes

- Crowd React's blind test (n = 1,326) found listeners could not reliably tell AI from human voices. After the reveal, 20% said their opinion became less favourable. [S]
- Sounds Profitable found 40% of video-first viewers would be less likely to keep watching if a favourite show used an AI voice, and 30% would be more likely. [S]
- **[I]** The backlash is mostly triggered by *recognising* a stock AI voice and generic content. An uncommon, well-directed voice avoids the recognition trigger.

## 3. ElevenLabs specifics (as of late 2026)

### Model line-up

Source: ElevenLabs' own `elevenlabs/skills` repo [S]

| Model ID | Status and role | Languages | Notes |
|---|---|---|---|
| `eleven_v4` | **Current flagship and default**, launched around 28 Sep 2026 (sources disagree on the exact date) | 90+ | Highest quality, audio tags, multi-speaker. Supports `stability` and `similarity_boost` (plus `clone_strength` for v4-tuned PVCs). **No style or speed settings and no SSML**; pronunciation uses inline IPA `/…/`. Third-party sources give a limit of about 10,000 characters per request. |
| `eleven_v4_turbo` | Real-time v4, about 100 ms | 90+ | Text-to-Dialogue WebSocket only, aimed at agents. Not needed here. |
| `eleven_v3` | Previous expressive model | 70+ | Audio tags. Stability presets Creative / Natural / Robust. Supports style and speed. About 5,000 characters per request. |
| `eleven_multilingual_v2` | Previous generation, "most stable for very long generations" | 29 | Full settings including style, speed and speaker boost. |
| `eleven_flash_v2_5` / `eleven_flash_v2` | About 75 ms, cheapest | 32 / English | Ignores some settings. |
| `eleven_turbo_v2(_5)` | **Superseded** by Flash | n/a | n/a |

**Recommendation for expressive short-form narration:** `eleven_v4`. Keep `eleven_v3` as a fallback, because it is the only expressive model with a **speed** control. [I]

### Cost [S, mostly third-party]

- On subscription plans, TTS costs about **1 credit per character** on v4, v3 and Multilingual v2. ElevenLabs' docs cite Flash at 0.5 credit per character for API use, while other sources say 1 credit in the UI. These figures conflict.
- API pay-as-you-go: about **$0.08 per 1k characters for v4 and v3**, $0.04 for v4 Turbo and Flash.
- Plans: Free $0 (about 10k credits, **non-commercial, attribution required, no library voices via API**), Starter $6 (30k), Creator $22 (about 100k–121k, sources differ), Pro $99 (600k).
- **[I] Budget:** a 45–55 s Short at about 170 wpm is roughly 140 words or 800 characters. With about 3 takes, that is about 2.5k credits per Short. Starter covers about 10 Shorts a month and Creator about 40.

### Voice settings

Defaults and guidance come from ElevenLabs' official skills repo and SDK. [S]

| Setting | Meaning | Default | Starting point for narration |
|---|---|---|---|
| Stability (0–1) | Lower gives more emotional range and randomness; higher gives a steadier but monotone read | 0.5 | **0.45–0.55** (v4). On v3 use "Natural" (or "Creative" for heavy tag use). |
| Similarity boost (0–1) | How closely output adheres to the source voice; too high reproduces artifacts | 0.75 | **0.75** (lower it if you hear artifacts) |
| Style exaggeration (0–1) | Amplifies the speaker's style, reduces stability and adds latency. *Not on v4.* | 0 | **0–0.15** on v3 or v2 |
| Speaker boost | Boosts similarity to the speaker at slight latency cost. Not offered on v3 per one guide. | on | **on** where available |
| Speed | 1.0 is normal. *Not on v4.* The official skills repo lists 0.25–4.0 for the API; I recall the UI range as about 0.7–1.2. | 1.0 | **1.05–1.10** on v3 or v2 if the voice is slow |

ElevenLabs' general starting point is stability about 50, similarity about 75 and style 0. Its preset for "audiobook narration" is 0.7 / 0.5, and for "conversational" 0.4 / 0.75. For Shorts, start nearer the conversational preset. [S, I]

### Timestamps for captions

- `POST /v1/text-to-speech/{voice_id}/with-timestamps` (plus a streaming variant) returns `audio_base64` with `alignment` and `normalized_alignment`. Each is a set of `characters[]`, `character_start_times_seconds[]` and `character_end_times_seconds[]`. **This is character-level, so you group it into words yourself.** [S: official Python SDK types]
- Developer PRs report that `/with-timestamps` works with `eleven_v4`, and that **audio tags appear in the alignment**, so they must be stripped before captioning. No official doc confirms this in what I could see. [S, developer reports]
- Useful extra parameters [S, SDK]:
  - `previous_text` / `next_text` / `previous_request_ids` keep prosody continuous when you generate line by line.
  - `seed` gives best-effort determinism.
  - `apply_text_normalization` (`auto` / `on` / `off`) controls whether numbers are spelled out.

### Audio tags (v3 and v4) [S]

- Square-bracket directions placed before the words they should affect.
- Emotion tags: `[curious]`, `[excited]`, `[sarcastic]`, `[mischievously]`.
- Delivery tags: `[whispers]`, `[shouts]`.
- Reactions: `[sighs]`, `[laughs]`, `[exhales]`, `[clears throat]`.
- ElevenLabs' tag list also includes pause tags such as `[short pause]` and `[long pause]`, but their timing is not precise.
- The voice must suit the tag: a shouty voice won't whisper well. v4 follows tags more reliably than v3.

### Voice Library licensing [S]

- **Paid plans grant commercial rights, explicitly including YouTube, with no extra royalties.** The free plan is non-commercial and requires attribution.
- Individual library voices can carry **extra terms set by the voice's creator**. Check each voice card before you commit.
- **Removal:** an owner who stops sharing must have set a **notice period**. ElevenLabs gives a maximum of 2 years; a help article is cited as giving a 30-day minimum, while the docs say that with no notice period set, removal is immediate. During the notice period, users who saved or used the voice keep access and get email and in-app notices. When it ends, **no new generations are possible**, but audio already generated remains usable.
- **[I] Implication:** pick a voice whose card shows a long (ideally 1–2 year) notice period, or an ElevenLabs-owned replacement voice. One of the replacements, Janet, is listed with "unlimited notice". [S] You could also design your own voice with ElevenLabs Voice Design, which removes the dependency on a third party. [U: I did not research this]

## 4. Kokoro TTS (draft voice): tested in this session [T]

- **Version:** Kokoro-82M v1.0 (27 Jan 2025), Apache-2.0, 54 voices in 8 languages. [S] PyPI `kokoro` 0.9.4 (Apr 2025) requires **Python 3.10–3.12; it will not install on 3.13** [T]. `kokoro-onnx` 0.6.1 (Aug 2026) supports up to Python 3.13. [T]
- **Install on Linux CPU (PyTorch path, recommended):**
  ```bash
  uv venv -p 3.12 .venv && source .venv/bin/activate
  uv pip install torch --index-url https://download.pytorch.org/whl/cpu   # avoids ~5 GB of CUDA wheels
  uv pip install "kokoro>=0.9.4" soundfile pip   # pip is needed because misaki/spaCy auto-downloads en_core_web_sm
  sudo apt-get install -y espeak-ng               # optional fallback for out-of-dictionary words
  ```
  Pitfalls I hit [T]:
  - The default PyPI torch pulled CUDA wheels, and the venv grew to 5.8 GB.
  - spaCy's model download failed until `pip` was present in a uv-created venv.
  - On networks that block Hugging Face's Xet CDN, set `HF_HUB_DISABLE_XET=1`.
- **Word-level timestamps: yes, with the PyTorch `kokoro` package.** For English, each yielded `Result` has `.tokens`, and each token has `.text`, `.start_ts` and `.end_ts` (from predicted durations). The times are relative to that chunk, so add the running offset. A test run produced clean word timings, for example `('psychologists', 4.0, 4.812)`. [T] `kokoro-onnx` has `create_timed()`, but it returns **phoneme-level** timings with spaces between words, so it needs more work for captions. [T]
- **Speed:** `speed=` takes a float, or a callable for per-chunk speed (kokoro-onnx allows 0.5–2.0). Measured on a 60-word psychology script [T]:

  | Voice | Grade | wpm at 1.0 | wpm at 1.15 |
  |---|---|---|---|
  | af_heart | A | 152 | 165 |
  | af_bella | A- | 146 | 162 |
  | am_michael | C+ | 141 | 155 |
  | am_fenrir | C+ | 176 | 194 |
  | bm_george | C | 150 | 163 |
  | bf_emma | B- | 162 | 176 |

  After warm-up, CPU real-time factor was about 0.4 for PyTorch and about 0.25 for ONNX on 4 vCPUs, so a 50 s Short renders in about 20 s.
- **Voice grades** (from VOICES.md) [S]:
  - af_heart **A**, af_bella **A-**, af_nicole B-, bf_emma B-
  - am_fenrir, am_michael, am_puck, af_aoede, af_kore, af_sarah: C+
  - bm_george, bm_fable: C
  - am_adam: **F+**
  - **The best voices are female American. No male voice rates above C+.**
- **Text handling** [T]: misaki G2P expanded the following correctly:
  - "1999" → nineteen ninety-nine
  - "50%" → fifty percent
  - "3:30 p.m." → three thirty p m
  - "Dr." → doctor
  - "CEO" → C-E-O
  - "2nd" → second
  - "vs." → versus
  - It handled the homographs "read" and "lead" correctly in context, and gave reasonable pronunciations for "amygdala", "hippocampus" and "Kahneman".

  Known weaknesses: homographs in general (misaki's own TODO list names *axes, bass, bow, lead, tear, wind*), and acronyms that should be read as words or letters ("NASA" was read as a word, which is correct). To force a pronunciation, write `[word](/IPA/)` inline in the text. [S] espeak-ng is only a fallback for out-of-dictionary words; it is not required for normal English. [T]

## 5. Audio design

- **Loudness:** YouTube does not publish its target. It is widely measured at about **−14 LUFS integrated**: louder uploads are turned down and quieter ones are **not** turned up (check "Content loudness" in Stats for nerds). [S] Practical target [I]:
  - Master the Short to **−14 LUFS integrated, true peak ≤ −1 dBTP** (the usual streaming ceiling, not a YouTube spec).
  - Keep the voice dense and present, because most viewing is on phone speakers.
- **Music bed:**
  - Common practice is **18–25 dB under the voice** while it speaks. WCAG G56 uses 20 dB as its benchmark.
  - Duck the music under speech and let it come up 6–10 dB in gaps.
  - For a dense explanation, keep it deeper (−22 to −30 dB). [S]
  - Style [I]: a low-key ambient, lo-fi or soft synth pad with no melody competing in the vocal range.
  - Music is optional. Psychology content often works with a very quiet pad or none at all, plus sound effects. **[I]** A/B-test it.
- **Sound effects:**
  - Whoosh on transitions, pop or click when graphics appear, riser into a reveal.
  - **Silence or a music drop-out** right before a key line.
  - The repeated warning in creator guides is overuse: a whoosh on every cut makes good Shorts worse. [S, practitioner advice; no controlled data on retention]
- **Licensing-safe sources:**
  1. **Procedurally synthesised SFX and pads**, rendered in code with numpy or sox. Zero Content ID risk and on-brand. [I]
  2. **YouTube Audio Library.** YouTube says these tracks won't get Content ID claims. Some tracks are CC BY and need a credit in the description. [S]
  3. **Freesound with the CC0 filter.** CC0 sounds need no attribution, but CC-BY and NC sounds are mixed into the same catalogue. Users still report occasional wrongful claims on CC0 audio. [S]
  4. **Pixabay.** The licence permits use, but **some Pixabay tracks are registered in Content ID by their uploaders**, so claims happen and you dispute them with the licence certificate. Use Pixabay for SFX rather than music if at all. [S]
  - Avoid trending songs from the Shorts audio picker: they create special Content ID claims that cannot be disputed. [S]

---

## Sources

**Channels and voices**
- Kurzgesagt process and about pages: https://kurzgesagt.org/youtube/ , https://kurzgesagt.org/about/
- Amanda Silvera (Psych2Go): https://voice123.com/voice-actor/AmandaSilvera , https://amandasilvera.carrd.co/ , https://medium.com/dose-of-wonder/im-teaming-up-with-the-voice-of-psych2go-6c6619fa5bdb
- Zack D. Films voice: https://fish.audio/m/8d6315fe019044d3923939cfa637d4bd , https://boards.straightdope.com/t/whats-the-deal-with-this-youtube-channel-its-ai-generated-right/1031709
- Adam voice ubiquity: https://boards.straightdope.com/t/whats-up-with-this-ubiquitous-ai-voice/1020355 , https://focusfuturemagazine.com/ai-adam-voice/
- ElevenLabs popular social voices: https://help.elevenlabs.io/hc/en-us/articles/19012226601233-What-voices-are-popular-on-TikTok-YouTube-and-social-media

**Research on voice and speech rate**
- Guo, Kim & Rubin 2014: https://pg.ucsd.edu/publications/edX-MOOC-video-production-and-engagement_LAS-2014.txt
- Murphy et al. 2021: https://castel.psych.ucla.edu/wp-content/uploads/sites/111/2022/03/Applied-Cognitive-Psychology-2021-Murphy-Learning-in-double-time-The-effect-of-lecture-video-speed-on-immediate-and.pdf
- Playback-speed meta-analysis: https://journals.sagepub.com/doi/10.1177/07356331211043535 ; Huang et al. 2025: https://www.frontiersin.org/articles/10.3389/fpsyg.2025.1427609
- Craig & Schroeder TTS voice effect: https://unpaywall.org/10.1016%2Fj.compedu.2019.103605 , https://link.springer.com/10.1007/s10639-022-11255-6
- Schrader et al. 2021, speaker gender: https://www.frontiersin.org/articles/10.3389/fpsyg.2021.655720/pdf
- Pycha & Zellou 2024, accent credibility: https://frontiersin.org/articles/10.3389/fcomp.2024.1411414/full
- Shorts wpm guides: https://zeroskillai.com/60-second-youtube-short-script-eguide-2026/ , https://flowshorts.app/blog/words-per-minute-speaking

**Audience attitudes to AI voices**
- https://radioink.com/2025/09/26/studies-reveal-growing-listener-disdain-for-ai-use-in-audio/ , https://www.insideradio.com/free/study-finds-ai-voices-equal-humans-on-sound-not-trust/article_b8187d55-51da-49a3-8b40-ad1278cac6ad.html , https://www.speaksay.com/blog/ai-voice-podcast-audio-vs-video-audience-acceptance-2026

**YouTube policy**
- Disclosure: https://support.google.com/youtube/answer/14328491 , https://blog.youtube/news-and-events/disclosing-ai-generated-content , https://air.io/en/youtube-hacks/youtube-ai-disclosure-in-2026-label-it-yourself-or-youtube-will , https://vois.so/blog/youtube-ai-voice-disclosure-rules
- Inauthentic content: https://www.socialmediatoday.com/news/youtube-clarifies-monetization-update-inauthentic-repeated-content/752892/ , https://www.searchenginejournal.com/youtube-clarifies-monetization-update-targeting-spam-not-reaction-channels/550755/ , https://typecast.ai/learn/youtube-ai-monetization-july-15-ypp-update/

**ElevenLabs**
- Official skills repo (models, settings, streaming): https://github.com/elevenlabs/skills/blob/main/text-to-speech/SKILL.md , https://github.com/elevenlabs/skills/blob/main/text-to-speech/references/voice-settings.md , https://github.com/elevenlabs/skills/blob/main/text-to-speech/references/streaming.md
- Python SDK, timestamp types and parameters: https://github.com/elevenlabs/elevenlabs-python (`types/character_alignment_response_model.py`, `text_to_speech/raw_client.py`, `types/voice_settings.py`)
- v4 timestamps in practice: https://github.com/heygen-com/hyperframes/pull/5702 , https://ai-sdk.dev/providers/ai-sdk-providers/elevenlabs
- v4 coverage: https://the-decoder.com/elevenlabs-new-v4-speech-model-makes-ai-voices-more-expressive-and-consistent/ , https://www.eesel.ai/blog/eleven-v4 , https://github.com/paperfoot/elevenlabs-cli/blob/main/docs/eleven-v4-prompting.md
- Prompting and tags: https://elevenlabs.io/docs/best-practices/prompting/eleven-v3 , https://elevenlabs.io/blog/elevenlabs-audio-tags-list , https://elevenlabs.io/docs/overview/capabilities/text-to-speech/best-practices
- Default-voice retirement: https://elevenlabs.io/docs/help-center/product/voices/my-voices/what-are-default-voices , https://github.com/elizaOS/eliza/pull/39847 , https://github.com/diffplug/dormouse/pull/1586 , https://github.com/KevRojo/Dulus/issues/36
- Pricing: https://endless.app/blog/elevenlabs-pricing , https://texttolab.com/blog/elevenlabs-pricing , https://elevenlabs.io/text-to-speech
- Voice Library and notice periods: https://elevenlabs.io/docs/eleven-creative/voices/voice-library , https://ailearninghub.law.stanford.edu/elevenlabs-voice-and-audio/voices-and-consent/

**Kokoro**
- https://huggingface.co/hexgrad/Kokoro-82M , https://huggingface.co/hexgrad/Kokoro-82M/blob/main/VOICES.md , https://github.com/hexgrad/kokoro (`kokoro/pipeline.py`), https://github.com/hexgrad/misaki , https://pypi.org/project/kokoro/ , https://pypi.org/project/kokoro-onnx/

**Audio**
- Loudness: https://productionadvice.co.uk/stats-for-nerds/ , https://productionadvice.co.uk/youtube-loudness/ , https://www.sweetwater.com/insync/how-to-master-audio-for-youtube/
- Music level under voice: https://www.w3.org/WAI/WCAG22/Techniques/general/G56.html , https://www.storyblocks.com/resources/tutorials/how-to-balance-audio-premiere-pro , https://www.overseeros.com/blog/background-music-volume-under-voiceover
- Sound effects: https://uppbeat.io/blog/sound-effects/sound-effects-youtubers-use , https://fish.audio/blog/using-sound-effects-for-short-form-content
- Music licensing: https://support.google.com/youtube/answer/13486873 , https://support.google.com/youtube/answer/13053317 , https://vidiq.com/blog/post/royalty-free-music-youtube-audio-library/ , https://hellothematic.com/thematic-vs-pixabay/ , https://freesound.org/forum/legal-help-and-attribution-questions/45184/ , https://incompetech.com/music/royalty-free/youtube-contentid.html

---

## Recommendations for this channel

1. **Voice profile to look for:**
   - A warm, calm-confident, conversational adult voice (late 20s to 40s impression), mid-low pitch, neutral General American accent.
   - Think "smart friend explaining", in the Psych2Go/Kurzgesagt mould rather than hype.
   - Gender is a free choice: the research shows no learning difference. A female voice matches the closest competitor (Psych2Go) and Kokoro's best draft voices; a male voice is rarer in this niche.
   - **Avoid** Adam, Brian, Liam, Jessica, Matilda, Sarah and every other Default voice (they expire 31 Dec 2026).
   - Audition the ElevenLabs-owned replacements (Sawyer, Darian, Talia, Janet, Jade) and 5–10 Voice Library narrators with **long notice periods**, using one real 50 s script. Pick one and keep it for good.
2. **Pace:** about **170 wpm** on average (165–180), with deliberate slow-downs to about 140 and 0.3–0.6 s pauses at the hook and the payoff. That is about 125–150 words for a 45–55 s Short.
3. **ElevenLabs:**
   - Model `eleven_v4` via `/with-timestamps`. Start with stability **0.5** (try 0.4 for more life), similarity **0.75**, and use ≤ 1 audio tag per 1–2 sentences.
   - If the voice runs slow and you need a speed control, use `eleven_v3` with "Natural" stability, style 0–0.1 and speed 1.05–1.10.
   - Generate per line with `previous_text`/`next_text` and 2–3 takes. Group the character alignment into words and strip `[tags]` before captioning.
   - A Creator plan or higher is needed for comfortable volume; Starter is the minimum for commercial use.
4. **Kokoro draft:**
   - Use the PyTorch `kokoro` 0.9.4 package on Python 3.12 with CPU torch. Voice **af_heart** (grade A), `speed=1.1` (about 165–170 wpm).
   - Use `Result.tokens[].start_ts/end_ts` for draft caption timing, so the caption pipeline can be built against Kokoro and switched to ElevenLabs alignment later.
   - If the final voice will be male, use am_fenrir or am_michael (C+) only as rough timing proxies.
5. **Mix targets:** voice peaks around −3 dBFS with light compression. Music 20–25 dB under the voice, ducked. Sound effects about 6–12 dB under the voice. Master to **−14 LUFS integrated, ≤ −1 dBTP**.
6. **Music and SFX:**
   - Start with **code-synthesised** sound effects and a subtle synthesised pad: no licensing risk and a consistent brand sound.
   - For extra music use the **YouTube Audio Library** (no-attribution tracks preferred), and for sound effects **Freesound CC0** only.
   - Avoid Pixabay music and Shorts-picker songs.
   - Use about 3–6 sound effects per Short, each tied to a visual beat, plus one deliberate silence before the key line.
7. **Policy:** AI narration alone is fine for monetisation. Vary formats and hooks across uploads so the channel doesn't read as "mass-produced". Turn on the AI-use disclosure only if a video simulates a real person's voice or realistic footage.
