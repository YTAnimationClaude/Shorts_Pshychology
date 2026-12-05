# Voice

Evidence: `research/03-voice-and-audio.md`. Config: `channel/voice.json` (the tools read it; change the voice there and nowhere else).

## The narrator

A curious, quick, friendly guide who lets you in on something: bright, clear, conversational, about 170 words per minute, with small slow-downs on the hook and the payoff. Not a hype voice, not a documentary voice, and deliberately not the deep, dramatic male AI voice that marks the template "psychology facts" channels. Research found no consistent effect of narrator gender on learning; what matters is natural intonation, pace and consistency. The narrator never claims to be an expert (YouTube does not monetise AI personas presenting as human health experts).

## Draft voice (free)

| | |
|---|---|
| Engine | Kokoro-82M, local, CPU |
| Voice | `af_heart` (the model's top-graded English voice) |
| Speed | 1.05 |
| Command | `./short draft <slug>` |

Kokoro returns word timestamps, which drive the captions and every visual cue.

## Final voice (ElevenLabs, credits)

| | |
|---|---|
| Voice | **Nichalia Schwartz – Bright and Friendly** |
| Voice id | `XfNU2rGpBa01ckF309OY` |
| Type | library voice (professional clone), American, 20s–30s, labelled for educational narration and YouTube explainers |
| Model | `eleven_v4` (current flagship; supports only stability and similarity) |
| Settings | stability 0.45, similarity_boost 0.75 |
| Output | `mp3_44100_192` via `/v1/text-to-speech/{voice_id}/with-timestamps` (character timings → captions) |
| Cost | 1 credit per character; a 120-word script ≈ 700 credits |
| Notice period | 730 days if the owner ever withdraws the voice; audio already made stays usable |
| Free preview | https://storage.googleapis.com/eleven-public-prod/custom/voices/XfNU2rGpBa01ckF309OY/kuFJZI5s8GbgYm5f0hMo.mp3 |

Why this one (chosen 2026-12-03 from 514 library voices, free listing calls and preview samples only, no speech generated):

- Fits the brief: "friendly, intelligent, engaging", made for educational material and YouTube narration.
- Measured on its preview: median pitch 235 Hz, pitch range about 12 semitones (lively, not sing-song), about 187 wpm natural pace, clean Whisper transcript.
- Not one of the over-used "AI voices" (the top library voices have 3–6× its usage), and not one of ElevenLabs' default voices, which are retired on 31 December 2026.
- 730-day notice period, standard 1× rate, verified for `eleven_v4`.
- Close in character to the Kokoro draft voice, so the owner approves a draft that sounds like the final.

Runners-up (same model and settings):

1. **Todd – Clear, Engaging and Educational** `g14YnDYCsy3k7XLlcKlO` — young American male explainer voice, very lively intonation (17-semitone range), 188 wpm. First choice if the owner prefers a male narrator.
2. **Victoria – Warm, Trustworthy, and Relatable** `qSeXEcewz7tA0Q0qk9fH` — lower, warmer female voice (184 Hz), made for explainer and social video. Use if Nichalia sounds too bright on a real script.

**Account status:** the owner approved adding this library voice on 2026-12-03; it is saved in the ElevenLabs account as "Nichalia Schwartz (Lobe & Behold)" with the same voice id. Every final render still needs the owner's yes for its credits. If a take disappoints, audition a runner-up on the same script (about 700 credits each, each needs its own yes).

**Caching:** `tools/tts.py` stores every paid response in `videos/<slug>/build/elevenlabs/`, keyed by voice, model, settings and text. Re-running `./short final` with an unchanged script reuses that audio and spends nothing; changing any spoken word in a run of beats re-generates that run. `./short share` saves that cache on the branch `review/<slug>`, and `./short final` restores it in a fresh container (`./short restore-narration <slug>`), so an approved narration is paid for once.

## Delivery rules

- One request per run of consecutive spoken beats, so sentences keep natural prosody; silent holds split the requests.
- No audio tags unless a line needs one; at most one tag per two sentences.
- Fallback model if `eleven_v4` misbehaves: `eleven_multilingual_v2` (stability 0.45, similarity 0.75, style 0.2).
- Never use ElevenLabs sound effects or music: all sound design is synthesised locally.
