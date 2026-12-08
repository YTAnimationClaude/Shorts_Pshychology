# 03 — Visual style, motion and sound for the long-form video

Research for the ~10-minute 16:9 1080p Lobe & Behold video: a set of perception experiments the viewer tries, each followed by an animated mechanism explanation. Everything is code-rendered (HTML/CSS/SVG/Canvas, GSAP, optional three.js) in headless Chromium on 4 CPU cores with no GPU, then ffmpeg. Music and SFX are synthesised in Python/numpy. Narration is TTS.

Researched 2026-12-08. Evidence markers:

- **[S]** sourced. The link is in the section's source list, or in §8.
- **[O]** observation of a channel's published look, from general familiarity with its videos. **Not checked against a written source in this session.** Treat as unverified description.
- **[I]** our inference or recommendation.
- **[U]** a claim found only in weak or secondary sources, or recalled from memory. Verify before relying on it.

Honest caveat on §1: studios rarely publish breakdowns of their look. Kurzgesagt, Vox and Johnny Harris have some written process material. For most of the other channels, the only "source" is the videos themselves, so much of §1 is [O].

---

## 0. Summary (the decisions this report recommends)

1. **Keep the brand.** Same ink-navy stage, same three accents with the same jobs, same type, same Lobe, same sound signatures. Long-form adds depth, light, texture and slower camera-led pacing on top of the Shorts look; it does not replace it (§2).
2. **"Premium" in this genre mostly means five things,** and all five are cheap in code: (1) one consistent light direction with flat shading shapes and rim highlights; (2) 3–4 parallax depth layers with pre-blurred far and near planes; (3) fine animated grain plus a vignette; (4) a continuous virtual camera that travels through one designed "world" per chapter instead of slide-to-slide cuts; (5) bespoke, restrained sound (§1, §7).
3. **No burned-in word-by-word captions in long-form.** Use 1–4-word key-phrase text placed next to the thing it labels, plus an accurate uploaded caption file generated from our TTS timings. The rationale is the multimedia-learning redundancy evidence, YouTube's own CC overlay, and TV viewing (§3).
4. **Stimuli need their own rulebook** (§5). Render the master at **60 fps**. Keep gratings coarse (period ≥ 16 px, preferably ≥ 24 px) and inside an aperture. Colored detail must be ≥ 6 px and carry luminance contrast too. Keep every stimulus under the ITU-R BT.1702 flash and pattern limits. Convert to limited-range BT.709 with explicit tags, and verify the result after YouTube processes it.
5. **Sound:** master at −14 LUFS integrated, true peak ≤ −1.5 dBTP. A warm D-centred score (D major, Lydian and suspended colours, 88–96 bpm) built from four synthesized instruments, with no beat during experiments. A three-note "your turn" motif, a riser, then 250 ms of silence before every reveal (§6).

---

## 1. What makes the top long-form explainer channels look premium

### 1.1 Channel by channel

| Channel | What specifically gives it its look | Evidence | Achievable in code-rendered 2D/2.5D? |
|---|---|---|---|
| **Kurzgesagt** | Flat vector shapes with no outlines (or thin ones), soft gradients, saturated palette on dark space-blue grounds, parallax layers, floating particles and looping secondary motion, big-eyed small-bodied characters, numbers shown as infographics inside the illustrated world. Studio says it mixes "classic 2D flat animation with 3D elements"; the narration sets the animation timing; every video gets a bespoke score from Epic Mountain. Also observed: one consistent light direction, with each object built from a base shape, a darker "shadow" shape and a lighter rim/highlight shape; glows on energetic things; deep foreground/background layering with blurred foreground silhouettes; camera trucks through a layered world; very dense secondary motion (nothing is ever fully still). | [S] kurzgesagt.org process page; [S] Cliptude style breakdown (secondary); [S] UMich arts blog; shading, rim and camera traits [O] | **High.** Every ingredient is SVG paths, gradients and transforms. Glows and blurred layers must be pre-rendered bitmaps, not live CSS `filter: blur()` (§7.4). The biggest cost is illustration labour, not rendering. |
| **Vox** (Joss Fong, Phil Edwards, Estelle Caswell era) | Collage/mixed media: paper and distressed textures layered so 2–3 swap per second, rough-edged lower-third bars revealed by stepped masks, graphics animated **at 12 fps inside a 24 fps edit** for a hand-made stutter, chromatic aberration plus edge blur on photos, 3D camera moves with a brief blur to hide cuts, highlighter marks on documents. | [S] PremiumBeat "Replicating a Vox motion graphic"; Vox as a format built on "data viz, animation, sound" [S] | **Partly.** Stepped timing, textures and highlighter wipes are easy. The archival photo and footage collage is off-brand for us (no photos, no stock). Borrow: stepped "on twos" motion for Lobe and hand-made elements only, never for stimuli. |
| **TED-Ed** | A different independent animator per lesson, so there is no single house look. Consistency comes from the lesson format (question → story → answer, about 4–6 min), and per-lesson style guides, expression sheets and turnarounds keep characters on model. | [S] TED-Ed blog (character design post); length [U] | n/a as a style. Lesson for us: **structure can carry a brand**, but a single art direction is stronger for a channel. |
| **Veritasium** (animated segments) | Clean, mostly flat diagrams and 3D renders cut into live action; strong use of **real experiments shown, then a diagram** of the mechanism. | [O] | High for the diagrams. The "do it, then explain it" structure is exactly our format. |
| **3Blue1Brown** | Near-black background, a small set of colours where **each colour consistently means one variable for the whole video**, smooth transforms that morph one representation into the next (term-by-term equation morphs), generous negative space, a fixed camera with occasional continuous zooms, and the "pi creature" mascots (eyes do most of the acting). Built with Manim, Grant Sanderson's own open-source code engine. | Manim origin [S] Wikipedia/3b1b.com; colour/morph/mascot traits [O] | **Very high.** Ours is the same kind of engine. **The pi creatures are the closest precedent to Lobe:** a simple mascot whose eyes react to the maths and never steal the frame. |
| **Primer** (Justin Helps) | Simulated blob creatures in soft-lit, pastel, toy-like 3D; graphs that update live from the simulation; slow orbiting camera. Tooling is unconfirmed (a Reddit user says Unity). | Creator [S] Ciro Santilli page; looks [O]; tools [U] | Partly. Real simulations with live charts are easy in Canvas 2D. Soft 3D lighting is hard on CPU. Borrow **"the simulation is the explanation"**: run real models (e.g. neuron adaptation curves) and plot them live. |
| **Cleo Abram** (Huge If True) | Host-led; bold kinetic typography, bright optimistic colour, glossy 3D objects and graphic overlays on footage, fast energetic pacing. | [O] | The typography energy, yes. The rest is host and footage driven. |
| **Johnny Harris** | Maps animated in After Effects with GEOlayers; heavy texture: paper, film grain, light leaks, film burns, noise; hand-made, tactile collage feel; presenter on camera. | [S] aescripts GEOlayers write-ups; [S] Motion Array / tutorial summaries (secondary) | Grain and paper textures, yes (pre-generated). Light leaks are a cheap additive gradient sprite. The rest is footage. |
| **MinuteEarth / MinutePhysics** | Deliberately simple hand-drawn characters on light grounds, minimal motion, very clear diagrams; shows that **clarity and writing beat polish**. | [O] | Yes, trivially. A reminder that the polish budget should go where it aids understanding. |
| **Neo** | Documentary: stock/archival footage, dark moody grade, some 3D. | [O, low confidence] | Little transferable (footage-led). |
| **Fern** | "Armchair documentaries" in stylised 3D: small diorama-like low-detail sets, slow continuous camera moves, fog and atmospheric light, heavy ambient sound design. | Channel description [S] Plugged In; workflow claims only from freelancers and forums [U]; look [O] | **2.5D only.** Real 3D on CPU via SwiftShader is slow (§7.4). Borrow: slow dolly moves, atmospheric depth fog (layer tinting toward the background colour), and a dense **ambience bed**. |
| **Hoog** | 3D scale and history visualisations, cinematic lighting, slow camera. | [O, low confidence] | Same as Fern. |
| **PolyMatter** | Flat maps and infographics, muted palette, paper-like texture, clean sans typography, calm pacing. | [O] | High. |
| **RealLifeLore / Half as Interesting** | Maps, stock footage and simple graphics; HAI adds dry humour and fast cuts. Proves that topic and script carry these channels more than visuals. | [O] | Not a style model. |
| **LEMMiNO** | Meticulous minimal dark aesthetic, restrained colour, precise typography and slow kinetic type, original music by the creator. Says he works in After Effects (plus Premiere and Cinema 4D per one summary). Research and scripting take the most time. | Process [S] LEMMiNO Q&A pages (rosetta.to); tools partly [U]; look [O] | High for the typographic restraint and slow, confident type animation. |
| **Psych2Go** | Pastel cute cartoon characters, "signs you…" listicles. | [O]; [S] our `research/02` | Avoid. Reads young and invites the "made for kids" classification (`docs/STYLE.md`). |
| **Aperture** | Cinematic stock footage and dark grading, philosophical essays. | [O, low confidence] | Not transferable (footage). |
| **After Skool** | Whiteboard and hand-drawn illustrations over long narration. | [O] | Possible but off-brand. |
| **Epic Spaceman** | Live action plus VFX scale comparisons (a giant presenter). | [O] | No. |

### 1.2 Common "premium" ingredients

| Ingredient | Who does it | Achievable cheaply in our pipeline? [I] |
|---|---|---|
| **Consistent light source** with flat shade and rim-light shapes | Kurzgesagt, Primer | Yes. Each object is 2–3 SVG paths: base, shade (base × 0.8 luminance) and rim (base lightened). The light comes from the top-left in every scene. |
| **Depth via layering and atmospheric perspective** (far layers desaturated toward the background, near layers dark and blurred) | Kurzgesagt, Fern, Hoog | Yes. Tint far layers 30–50 % toward `ink3`. Blur near and far layers **once** at load and cache them as bitmaps. |
| **Parallax camera** | Kurzgesagt, Fern, Vox, Johnny Harris | Yes. One GSAP-driven camera object; each layer translates by `camera × depthFactor`. |
| **Continuous world rather than slides** | Kurzgesagt, 3B1B (zooms), Fern | Yes. One large SVG/HTML "world" per chapter that the camera travels through. |
| **Texture and grain** | Vox, Johnny Harris, PolyMatter, Kurzgesagt (subtle, more in recent years [O]) | Yes. Pre-generated noise tiles at low opacity. It also hides banding in dark gradients [S] (§5.3). |
| **Glow and light emission** for "active" things | Kurzgesagt | Yes. Pre-rendered radial-gradient sprites drawn with an additive (`lighter`/`screen`) blend. |
| **Secondary and ambient motion** (particles, drifting shapes, idle loops) | Kurzgesagt | Yes. Canvas particle layer, 40–80 particles. |
| **A recurring character with a constrained acting range** | Kurzgesagt (bird, creatures), 3B1B (pi creatures), TED-Ed (per-lesson sheets) | Yes: Lobe. |
| **Colour as meaning** (one colour = one concept for the whole video) | 3B1B, Vox charts | Yes. We already do this (sun = look here, coral = your brain, cyan = labels). |
| **Typographic confidence**: few sizes, big contrast between sizes, slow precise type motion | LEMMiNO, Cleo Abram, Vox | Yes. |
| **Bespoke score and sound design** | Kurzgesagt (Epic Mountain), LEMMiNO, Fern | Yes, procedurally (§6). |
| Photoreal 3D, live action, archival collage | Fern, Hoog, Neo, Johnny Harris, Epic Spaceman | **No** (CPU-only, plus our no-photo/no-stock rule). |

---

## 2. Keep the brand look and mascot in long-form, or change it?

**Recommendation: keep it. Adapt pacing, density and composition; keep the identity.** [I]

Evidence:

- **Same audience, same channel.** YouTube's guidance, as reported from Creator Insider and the YouTube blog Q&A, is to keep Shorts and long-form on one channel when they serve the same audience. YouTube's analyses reportedly found no penalty for mixing formats. Our long-form video is the same promise (experiments on your own brain), so the same channel and look apply. [S, secondary reports of YouTube statements] Caveat: a dataset of 18,000 channels (AIR Media-Tech) found that mixing Shorts correlates with more subscribers in education but not in "science". That is correlational vendor data. [S/U]
- **Recurring characters build brand memory.** System1's "Fluent Devices" work (recurring brand characters) reports up to +25 % spontaneous brand recall versus the same ad without the character. Their IPA-data analysis of 300+ campaigns finds characters grow in effectiveness over five years (+1.0 Star on average). Fewer than 1 in 10 brands use one. [S, but mostly System1's own reporting]
- **Distinctive assets need consistency of form.** Romaniuk (Ehrenberg-Bass) scores an asset on *fame* (how many people link it to you) and *uniqueness* (how few link it to anyone else). Building an asset needs consistency of form; changing the look resets fame. [S, practitioner summaries of Romaniuk 2018] For us, the palette, Lobe, the condensed uppercase type and the sound motifs are the assets.
- **A mascot must work, not decorate.** Pedagogical-agent meta-analysis: Schroeder, Adesope & Gilbert (2013), 43 studies, 3,088 participants, found a *small but significant* learning benefit, larger for younger learners [S]. Seductive-details research found a *small negative* effect when interesting-but-irrelevant elements are added (recent meta-analysis of 50 studies; older Rey 2012 [U on figures]) [S]. **So Lobe should point at, look at and react to the mechanism being explained, and never perform unrelated gags during dense explanation.** [I]
- **Precedent:** Kurzgesagt uses the same style and bird across its Shorts and long-form; 3Blue1Brown keeps its pi creatures across formats. [O]

What changes for long-form [I]:

| Keep (identity) | Change (format) |
|---|---|
| `#0A0F24` stage, `#F4F1EA` type, sun/coral/cyan jobs | Add tints and shades of the same hues for shading and depth (§7.1), not new hues |
| Bricolage Grotesque ExtraBold condensed uppercase plus Inter (and JetBrains Mono for kickers) | A 16:9 type scale (§7.2); fewer words on screen |
| Lobe: coral blob, eyes-only expression, never talks, no props | Bigger role: Lobe "hosts" the transitions between experiments and is the stage for mechanism scenes ("inside your brain" = inside Lobe). Larger presence on the right third. |
| Pop-in with overshoot, quick exits | Slower, larger camera moves; visual change every 2–4 s, not every 1–1.5 s |
| Synth palette (pad, pluck, sub, shaker), pop/whoosh/ding SFX | Chapter-based music that evolves; more silence; a dedicated "your turn" motif |
| No references on screen, no persistent logo | Unchanged |
| Frame 0 = hook | Unchanged in spirit: the first experiment is on screen within the first ~10 s |

One open decision for the owner [I]: the Shorts rule "no outro, no like and subscribe" does not obviously suit long-form, where YouTube's **end screen** (shown in the last 5–20 s [U, from YouTube Help, not re-checked]) is a major source of next-video traffic. Raise this before building the ending rather than working around the rule.

---

## 3. 16:9 composition: safe areas, text size, captions, text quantity

### 3.1 Safe areas (1920×1080)

- Broadcast convention: **action-safe 93 %** (3.5 % margin per side) and **title/graphics-safe 90 %** (5 % margin) for 16:9 [S, O'Reilly broadcast reference; ITU tables]. ITU-R BT.1702-3 notes that overscan on modern TVs is usually 3.5 % to ±1 % [S]. Most smart-TV YouTube apps do not overscan, but some TVs still do. [I]
  - Action-safe: x 67–1853, y 38–1042.
  - Title-safe: **x 96–1824, y 54–1026.**
- YouTube player overlays [I/O]:
  - The control bar and progress bar cover roughly the bottom 10–12 % when the viewer hovers, pauses or presses a remote key.
  - Uploaded CC renders bottom-centre by default.
  - The TV app shows title and controls overlays on pause.
  - Info-card teasers appear top-right.
  - End-screen elements occupy the last 5–20 s.
- **Our zones (recommendation):**

| Zone | Pixels | Use |
|---|---|---|
| Outer margin | 96 px left/right, 72 px top/bottom | nothing important outside |
| Stage | x 96–1824, y 72–936 | everything that matters |
| Low band | y 936–1008 | key-phrase text may dip here briefly; never stimuli, never timers |
| Bottom | y > 1008 | background only (CC and controls) |
| Top-right | x > 1600, y < 180 | avoid text (card teaser) |

### 3.2 Text size legible on phones and TVs

Rule of thumb from display ergonomics: character height of **16 arcmin minimum, 20–22 arcmin for reliable reading** of critical text, 30 arcmin for titles [S, FHWA guidelines and a design-guidance chapter; the HFES 100 clause itself not reached]. Amazon's Fire TV design guidance sets body text at no less than ~28 px at 1080p [S]. Roku assumes viewers sit about 10 ft / 3 m from the TV [S].

Our calculation (cap height ≈ 0.72 × font size) [I]:

| Viewing setup | px per degree | 32 px | 40 px | 48 px | 64 px | 96 px |
|---|---|---|---|---|---|---|
| 55″ TV at 2.7 m | 75 | 19′ | 23′ | 28′ | 37′ | 56′ |
| 43″ TV at 3.0 m (worst common case) | 106 | 13′ | 16′ | 20′ | 26′ | 39′ |
| Phone, full-screen landscape, 35 cm | 96 | 14′ | 18′ | 22′ | 29′ | 43′ |
| 14″ laptop, full screen, 60 cm | 65 | 21′ | 27′ | 32′ | 43′ | 64′ |

So **48 px is the floor for anything a viewer must read** (≈ 20′ in the worst case), 40 px for non-essential labels, 32 px only for decorative kickers. A phone held **upright with the video not full-screen** shrinks everything about 1.8× (≈ 170 px/deg). Long-form viewers on phones mostly rotate, but key moments must still read there, so headlines in experiments should be ≥ 96 px.

Context for why TV matters: Nielsen's Media Distributor Gauge had YouTube as the largest single distributor of US TV viewing through 2025 (11.6 % in Feb 2025, 12.4–12.5 % in Apr–May, 13.4 % in Jul 2025) [S].

### 3.3 Captions in long-form

Options and evidence:

- **Burned-in word-by-word captions** (our Shorts style). They help muted mobile viewing, but:
  - Multimedia-learning research: on-screen text **identical to the narration impairs** learning, while **condensed key words that support the visuals help** [S: Adesope & Nesbit 2012 meta-analysis; Yue, Bjork & Bjork 2013].
  - They compete with the stimulus for the eyes in a try-it video. [I]
  - They collide with YouTube CC, which TV viewers can turn on. [I]
  - Top long-form explainer channels (Kurzgesagt, Veritasium, 3B1B) do not burn in narration captions. [O]
- **Uploaded captions (CC file).** The Discovery Digital Networks test with 3Play Media found **+7.32 % lifetime views** for captioned videos (+13.48 % in the first 14 days). The test was run with a captioning vendor, so treat it with care. [S] It is free for us: TTS gives exact word timings, so we can write a precise SRT/VTT. Subtitling norms: ≤ 42 characters per line, ≤ 2 lines, about 15–17 characters per second (≈ 160–180 wpm) [S, Netflix/BBC as reported secondhand].
- **Key-phrase kinetic text** (1–4 words that name the concept, a number or the instruction), placed next to the object it labels.

**Recommendation [I]:** no burned-in narration captions. Upload accurate English captions generated from the TTS timings. Use key-phrase text as a designed element. This is a deliberate departure from the Shorts caption style, justified by format; keep the Shorts' caption *look* (Bricolage, ink stroke, sun highlight) for the key phrases so they still read as the brand.

### 3.4 How much on-screen text

[I, anchored on the redundancy and coherence evidence above]

- At most **one key phrase (≤ 4 words) plus ≤ 3 short labels** on screen at once. One highlighted word per phrase (sun).
- Text appears **0.1–0.2 s before** the word is spoken (as in Shorts) and leaves within ~1 s of its last relevance. Never hold a text-only frame longer than 2 s (existing rule).
- During stare holds: **only** the instruction ("STARE AT THE DOT", ≥ 64 px) and the timer, both placed away from the stimulus's critical region, and fading to 40 % opacity after 2 s.
- Numbers get `bigNumber` count-ups, at most 4 values on screen (existing rule).
- Chapter titles: one display-size line per chapter, ≤ 5 words, held 1.5–2.5 s. These double as YouTube chapter names. Chapters need a first timestamp of 0:00, ≥ 3 timestamps and ≥ 10 s each [S, YouTube Help].

---

## 4. Camera and motion in 2D: a motion language

### 4.1 Evidence and practice

- Average shot length in popular films has fallen to about **4 s**. Cutting's point is that cut *rhythm* (1/f-like variation) holds attention, not a fixed attention span [S, Cutting et al.]. Long-form explainers can hold a shot longer if something inside it changes. [I]
- In the MOOC study (Guo, Kim & Rubin 2014, 6.9 M sessions), shorter segments (< 6 min) and a personal, drawn (Khan-style) feel engaged more than polished studio slides [S; Khan-style ranking from secondary summaries, U]. **Implication: 10 minutes should be built as ~5 segments of 1–2.5 min, each with its own mini-arc.** [I]
- Easing practice from UI motion systems: short standard easing (~300 ms) reads as direct and functional; long emphasised easing (~500–650 ms) reads as expressive. Entering elements decelerate; exiting elements accelerate; bigger travel needs more time [S, Material Design motion docs (M1/M2) and secondary token guides].
- Motion blur: too little blur makes fast motion look stuttered; too much turns it to mush [S, RED shutter-angle tutorial, ProVideo Coalition]. At 60 fps the frame gap is halved, so blur matters less. [I]
- Visually induced motion sickness grows with field of view and large-field motion (vection), especially rotation; motion restricted to central vision causes the least sickness. The vection–sickness link is contested, but **large, sustained, full-frame motion is the risk factor** [S, ITE studies 2004/2005; Kuiper, Bos & Diels 2019; NASA cybersickness work].

### 4.2 Recommended motion language (concrete) [I]

**Camera**
- One `camera` object (x, y, zoom) per chapter world; every layer has a depth factor: far 0.15, back 0.4, stage 1.0, foreground 1.35.
- **Travel moves:** 0.9–1.6 s, `expo.inOut` (or `power4.inOut`). Zoom ratio per move ≤ 2.5×. Never rotate (no roll); at most a ±2° tilt on a single accent moment.
- **Breathing camera** during explanations: a slow push of 2–5 % scale over 6–10 s, `sine.inOut`. **Off** during experiments (the stimulus frame is locked).
- **Dive transitions** (zoom into Lobe or into a stimulus element to reach the mechanism): 1.2–1.8 s. Scale up to 6×, cross-fading to the next world at about 70 % of the move; this is the signature "go inside your brain" move.
- No camera shake, ever. No whip pans longer than 0.35 s; at most one whip per chapter.

**Element motion** (keeps the Shorts DNA, slightly calmer)
- Enter: scale 0.75 → 1 with `back.out(1.6)`, 0.38–0.5 s; stagger 0.05–0.08 s per item.
- Exit: `power2.in`, 0.2–0.28 s (exits are quicker than entrances).
- Moves: `power3.inOut`, 0.6–0.9 s (longer than Shorts because travel distances are longer).
- Overlap and follow-through: child elements lag the parent by 2–4 frames. Lobe's eyes lead its body by 3–5 frames.
- Optional "on twos" (30 fps steps inside the 60 fps master) for Lobe's body and hand-drawn doodles, Vox-style. **Never on stimuli or camera moves.**

**Rhythm**
- Explanation: something meaningful changes every **2–4 s** (a new element, a highlight, a camera move, a Lobe reaction).
- A scene or camera beat every **8–20 s**; a world change (new environment) every **30–60 s**; a chapter every **90–150 s**.
- Experiment holds may run **10–30 s** with nothing moving but the stimulus and the timer.
- Vary beat lengths (avoid a metronome). The 1/f rhythm idea from Cutting supports irregular but not chaotic pacing.

**Transitions** (only four, used consistently)
1. **Camera travel** inside one world (the default).
2. **Dive** into Lobe, an eye or a dot (to go into a mechanism).
3. **Match morph:** the stimulus shape morphs into the diagram (e.g. the fixation dot becomes a neuron).
4. **Chapter cut:** a hard cut on a musical downbeat to the chapter card (Lobe blinks, title pops), 1.5–2.5 s.

No generic slides, spins, 3D cube flips or glitch transitions. Glitch effects also risk flashes.

**Motion blur:** render 60 fps with **no general motion blur**. Apply a directional blur only on whip transitions and dive moves above ~1,500 px/s, by averaging 4 sub-frames for those frames only (4× cost on < 2 % of frames).

---

## 5. Presenting illusions and experiments accurately on YouTube

### 5.1 What YouTube does to the picture

- **Upload spec:** MP4, H.264, progressive, **BT.709** primaries, transfer and matrix, **4:2:0**, 48 kHz AAC-LC/Opus. Recommended SDR 1080p bitrate is **8 Mbps at 24/30 fps, 12 Mbps at 48/60 fps**, with VBR and no cap fine [S, YouTube Help 1722171].
- YouTube re-encodes to H.264, VP9 and/or AV1. Delivered 1080p bitrates are much lower than the upload (a few Mbps) [U, forum measurements]. Uploading at 1440p is widely reported to force the VP9 encode, but some users find fine detail is preserved *better* in the 1080p encode [S, forum anecdotes]. Test both with the actual stimulus (§5.7).
- **Adaptive streaming:** phones on mobile data often get 720p or 480p [I]. A 1080p grating with a 4 px period becomes about 1.8 px at 480p, which aliases into moiré or a grey blur. **Design every stimulus to survive 480p** (scale factor 0.44). [I]
- **What compression destroys first** [I, standard codec behaviour]: high-spatial-frequency texture (fine gratings, noise, thin lines), especially **when it moves** or covers a large area. It also causes banding in slow dark gradients [S] and blocking during fast full-frame motion or cross-fades of textured images.

**Rules for stimuli [I]:**

- **Grating period ≥ 16 px; prefer ≥ 24 px** (bars ≥ 8–12 px). Prefer sinusoidal or soft-edged bars over hard square waves; ringing and aliasing are smaller.
- **Lines ≥ 4 px** (luminance-defined), **≥ 6 px** if they are defined only by colour.
- Keep the background **around** a stimulus flat (no grain, no particles, no parallax) so bits go to the stimulus.
- Avoid large moving fine textures (e.g. a full-screen random-dot field). Use fewer, larger dots (≥ 8 px), limited to an aperture, and test.
- Don't cross-fade between two detailed stimuli. Cut, or fade through the flat background.

### 5.2 Colour accuracy, range, chroma

- **4:2:0 halves chroma resolution in both directions** (960×540 colour samples at 1080p). Coloured text and thin coloured lines on a flat colour smear most visibly [S, RTINGS, TestUFO, Transloadit].
  - **Isoluminant colour stimuli** (e.g. red/green equiluminance, colour-only gratings) carry their information *only* in chroma. Use low spatial frequency (period ≥ 48 px) and wide shapes.
  - Coloured strokes ≥ 6 px; coloured text ≥ 48 px **and** with luminance contrast against its background. Sun, cyan and paper on ink are fine; coral on ink is fine (contrast ~11:1).
  - Coral on cyan, or sun on paper, is poor: chroma-only edges.
- **Range and matrix:** Chromium renders full-range sRGB RGB. ffmpeg must convert to YUV with the **BT.709 matrix and limited (TV) range** and **tag** the stream; otherwise colours shift or wash out. Use `scale=out_color_matrix=bt709:out_range=tv` (or `zscale`), then `-colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv`; consider the `accurate_rnd` swscale flag [S, FFmpeg wiki and trac/mailing-list reports]. Verify with a colour test card (§5.7).
- **TV gamma:** TVs in dim rooms display at roughly gamma 2.4 (BT.1886), while web content is authored for sRGB (about 2.2 with a linear toe). The same file looks **darker and more contrasty in the shadows on a TV** [S, practitioner discussion]. Our dark palette at 200 cd/m² peak, by our calculation:

  | Token | sRGB display | gamma 2.4 TV |
  |---|---|---|
  | ink | ≈ 1.1 cd/m² | ≈ 0.3 |
  | ink2 | ≈ 2.4 | ≈ 1.1 |
  | ink3 | ≈ 4.3 | ≈ 2.5 |
  | line | ≈ 7.9 | ≈ 5.4 |

  **Distinctions between the ink tones nearly vanish on TVs.** Never put stimulus-relevant detail in the ink range (e.g. a faint grid or a dim target). Stimulus elements should be ≥ `mute` brightness or explicitly low-contrast by design and tested on a TV. [I]
- **Banding:** large slow gradients in dark navy band after 8-bit compression. Use light grain/dither (~1–3 %) to mask it, and verify on the YouTube copy [S, Boris FX, PremiumBeat, forums]. Inside stimulus apertures, use flat fills, not gradients, unless the gradient *is* the stimulus (then test it).

### 5.3 Frame rate

- **Use 60 fps for the master** [I]. At 30 fps, an object moving 600 px/s jumps 20 px per frame and strobes under smooth pursuit; at 60 fps it jumps 10 px. Rotating and drifting stimuli (motion-induced blindness, motion aftereffect spirals, reverse phi, the stepping-feet illusion) depend on smooth motion. YouTube serves 1080p60 when the upload is 60 fps [S, YouTube Help]. The Shorts finals are already 60 fps.
- Cost: 10 min = 36,000 frames. At a guessed 6–12 frames/s CPU capture, that is ≈ 50–100 min per full render [U, depends on scene complexity]. Render drafts at 30 fps (as now).
- Keep stimulus speeds below ~8 px/frame at 60 fps (480 px/s) unless speed is the point. [I]
- Flicker stimuli should use periods that are whole numbers of frames (60 fps: 2, 3, 4, 5 Hz … = 30, 20, 15, 12 frames per cycle). Remember the flash limits below.
- TV "motion smoothing" (frame interpolation) can distort apparent-motion stimuli. If an illusion depends on discrete jumps (beta/phi), say "if it looks different, your TV may be smoothing motion" [I].

### 5.4 Fixation, timers and "your turn" staging

[I, built on standard psychophysics practice]

- **Fixation mark:** a cross or dot of about 0.4–0.5° visual angle, which is **36–40 px** at 75–100 px/deg. Stroke 6–8 px, paper or sun on the flat background.
  - Before the stare begins, draw the eye with one pulse ring (an expanding ring, opacity fade, once). Then **freeze it**.
  - Nothing moves near fixation during adaptation except the stimulus itself.
- **Timer:** a thin depleting **ring around the fixation point** (radius about 2× the cross, 4 px stroke, 35 % opacity) works for central-adaptation tasks (afterimages, motion aftereffect).
  - For peripheral-attention illusions (motion-induced blindness, Troxler fading), a moving timer in the periphery would grab attention and break the effect. Use instead:
    - a **static** "20 s" label that only changes per second, at low contrast, outside the stimulus; or
    - **audio** ticks (§6.4) with no visual timer.
  - Linear depletion is correct here: it is a clock, not an animation.
- **Instruction card before each experiment,** 2–3 s, one line ("STARE AT THE DOT · 20 SECONDS"). The narrator says the same.
  - First experiment only: a one-time line, "full screen helps" (the effect sizes depend on visual angle).
  - Avoid "pause the video" mechanics except where the experiment needs a timed answer.
- **Captions and key phrases off during stares.** Music drops to a drone or silence (§6).
- **Answer and reveal:** give the viewer a beat (≥ 1 s of silence) to notice their own percept before the narrator names it.

### 5.5 Photosensitivity: the hard limits

From **ITU-R BT.1702-3 (2023)**, read directly [S]:

- A potentially harmful **flash** is a pair of opposing luminance changes where the darker image is below 160 cd/m² and the difference is **≥ 20 cd/m²** (SDR is assumed at 200 cd/m² peak white). **Any transition to or from saturated red** is also potentially harmful, whatever its luminance.
- A flash sequence is **not permitted** when both of these hold:
  - the flashing area concurrently covers **> 25 % of the screen**; and
  - there are **> 3 flashes in any one second**. Flashes whose leading edges are **≥ 334 ms apart at 60 Hz** are always acceptable, at any size or brightness.
- **Fast cuts** count as flashes if they make screen areas flash.
- Flash sequences longer than **5 s** may be a risk even when compliant.
- **Patterns** (Attachment 1, used by "some administrations", including the UK). A pattern is potentially harmful with **> 5 light–dark pairs** of clearly discernible stripes (parallel, radial, curved, or rows of dots), at flash-level contrast (≥ 20 cd/m² difference), when either:
  - the stripes are stationary and cover **> 40 % of the screen**; or
  - they **change direction, oscillate, flash or reverse contrast** and cover **> 25 %**.
  - Patterns that **flow smoothly in one direction** across, into or out of the screen are exempt.

**WCAG 2.2 SC 2.3.1** (web), for reference [S]:

- Saturated red means R/(R+G+B) ≥ 0.8, with a chromaticity change > 0.2 in CIE 1976 u′v′.
- The area rule is 25 % of any 10° visual field (341×256 px at 1024×768).
- Content should be tested **at full screen** and **while looping**.

Applied to our palette (our calculation at 200 cd/m²):

- Ink ≈ 1 cd/m². **Every** accent (sun 135, cyan 119, mint 113, coral 58, blue 38, mute 61, paper 176) differs from ink by more than 20 cd/m². **Any accent or paper area blinking on ink counts as a flash.**
- **Coral's R/(R+G+B) = 0.60**, so it is not "saturated red" by the WCAG 2.2 definition. Never use pure red (#FF0000, ratio 1.0) for flashing or alternating elements. [I]

**Our rules for the long-form video** [I]:

1. At most **3 flashes per second anywhere, at any size** (the existing channel rule). Make it stricter for large areas: any change of > 20 cd/m² over > 25 % of the screen at most **2 per second**, and never more than 5 s of repetition.
2. No full-screen white or colour flashes, including "impact" flashes on reveals. Use scale and colour pops on objects instead.
3. Gratings and stripe patterns: keep in an **aperture ≤ 25 % of the screen** (≤ 518,400 px², e.g. a 720 px square or an 810 px circle) when they move, oscillate or reverse; ≤ 40 % (≤ 829,440 px²) when static. Or use ≤ 5 cycles. Or drift in one direction only (exempt).
4. Avoid stripe patterns near **3 cycles/degree** at high contrast for long durations. Visual-stress research puts peak discomfort around mid spatial frequencies (~3–4 c/deg) [S, Wilkins and pattern-glare literature]. On a TV at 75 px/deg that is a period of ~20–25 px; on a phone, ~25–32 px. This conflicts with the compression rule (§5.1: period ≥ 16–24 px), so **choose either coarse (period ≥ 48 px, ≤ 1.5 c/deg) or low contrast** for big gratings. [I]
5. Counterphase or flicker stimuli (e.g. flicker-induced colour) at ≤ 3 Hz, inside a small aperture, ≤ 5 s, with a spoken warning before the segment.
6. Run an automated check on the final render. There is no free official Harding tool, so write a simple frame-difference analyser:
   - luminance per frame in cd/m² at 200 nits;
   - per-pixel opposing transitions ≥ 20 cd/m²;
   - flashing area per frame;
   - count flashes in sliding 1 s windows;
   - flag any red-ratio ≥ 0.8 transitions.

   This is the same logic as PEAT/Harding, at prototype level [I]. Netflix describes harmful flashes as > 20 nits, > 3 times per second, over a majority of the viewing area [S, secondary].

### 5.6 Avoiding nausea

[I, from the vection and VIMS literature in §4.1]

- No sustained full-frame rotation, spirals or "tunnel" zooms. Rotating stimuli (e.g. motion aftereffect spirals) go inside an aperture ≤ 60 % of frame height, with a **static frame and static fixation**.
- Parallax drift ≤ 1–2 % of frame width per second. No continuous camera motion for more than ~10 s.
- Warn before any motion-aftereffect demo ("the world may seem to move for a few seconds — that's the effect").
- No camera shake, no roll, no rapid zoom oscillation.

### 5.7 Verification loop for every stimulus

[I]

1. Render a **stimulus test reel** (each stimulus 10 s, plus colour patches of every token and a grating sweep: periods 4–64 px, square and sine).
2. Upload it **unlisted**. Let it process fully. Check "Stats for nerds" (codec, resolution, content loudness).
3. Watch at 1080p, 720p and 480p, on a phone, a laptop and a TV app. Note which illusions still work.
4. Optionally capture the stream with a screen recorder for side-by-side review. **Do not download YouTube videos** (the brief forbids it); judging by eye on devices is enough.
5. Fix and repeat before the full render.

---

## 6. Sound design for a 10-minute animated explainer

### 6.1 Loudness and mix

- **YouTube normalises playback to about −14 LUFS integrated.** Louder uploads are turned down; quieter ones are not turned up. Google does not publish this; it is measured by third parties [S: `research/03-voice-and-audio.md`; productionadvice.co.uk; Sweetwater]. Check "content loudness" in Stats for nerds after upload.
- **Master: −14 LUFS integrated, true peak ≤ −1.5 dBTP** (same as Shorts). For reference, Netflix specifies **dialogue-gated −27 LKFS ± 2 LU** and **−2 dBTP** for long-form TV, with dialogue LRA kept modest for factual content [S, Netflix spec and secondary]. We are louder because YouTube is the target, but the same principle holds: **anchor the mix to the voice.**
- Relative levels (short-term loudness, our recommendation [I]):

| Element | Level relative to voice |
|---|---|
| Voice | reference (≈ −14 to −15 LUFS short-term while speaking) |
| Music bed under speech | −18 to −22 dB (Shorts: −22). Slightly lower for 10 minutes to avoid fatigue. |
| Music in gaps or transitions | −8 to −12 dB (breathes up between paragraphs, chapter cards) |
| SFX (pops, ticks) | −10 to −16 dB, short |
| Signature hits (reveal, your-turn motif) | −4 to −8 dB |
| Experiment drone | −24 to −30 dB, or silence |

- **Loudness range (LRA):** keep it ≤ 8 LU; TV and phone speakers and noisy rooms punish dynamics. [I]
- **Ducking from the script, not from a detector:** we know every word's time from TTS.
  - Start the duck **120 ms before** each phrase onset.
  - Release **400–600 ms** after the phrase end.
  - **Don't release in gaps shorter than ~350 ms** (avoids pumping between words).
  - Duck depth 6–10 dB on top of the bed level.
  - Apply a dynamic −3 dB dip at 1.5–4 kHz in the music while the voice speaks, so speech presence stays clear. [I]
- **Mono safety:** voice, bass and kick in mono. Detuned pads phase-cancel in mono, so check the mono fold-down (TV and phone speakers). [I]

### 6.2 How the best explainers use sound

[O unless marked]

- Kurzgesagt: a bespoke score per video by Epic Mountain [S]; dense, playful SFX (blips, pops, swells) mixed low; music often drops to a single pad under heavy explanation and returns on reveals. [O]
- Fern and Hoog: continuous **ambience** (wind, room tone, rumble) makes 3D worlds feel real; music is sparse. [O; forum users also note "sound design is a big part of the effect" for Fern, S]
- LEMMiNO: original slow-building music; long silences used as punctuation. [O]
- Common devices [O]:
  - silence or a drop-out before the key line;
  - risers into reveals;
  - a downbeat hit on the reveal word;
  - musical "button" endings at chapter ends;
  - **recurring sonic motifs** tied to recurring visual events.

### 6.3 Sound palette and roles

[I]

| Event | Sound | Notes |
|---|---|---|
| Element appears | **pop**: sine 700–1,100 Hz, pitch drop ×0.6 over 40 ms, 50 ms decay; or a soft "bubble" (rising sine) | Randomise pitch ±4 % and level ±1.5 dB per hit (procedural advantage: no identical repeats). At most ~1 per 2 s in explanation. |
| Camera travel / world change | **whoosh**: pink noise → band-pass sweeping 400 Hz → 4 kHz (or reverse), amplitude bell envelope, panned in the direction of travel | Length = move duration. |
| Dive into Lobe or brain | **inhale whoosh** plus a low sine "thump" at 55 Hz when it lands | Signature transition. |
| Chapter card | **Lobe motif** (3 notes) on marimba plus a soft pad swell | Sonic logo. |
| **"Your turn"** (experiment start) | The **same 3-note motif, rising**, on a bell/FM voice, followed by the music **dropping out** to a quiet drone within 1 s | Must be unmistakable after one hearing. Used only at experiment starts. |
| Countdown | **tick**: 5 ms click with a 1.2 kHz band-pass, −30 dB re voice, one per second for the last 5 s only; the final tick a fifth higher | Optional per experiment (§5.4). |
| Build to reveal | **riser**: noise band-pass 300 Hz → 6 kHz plus a Shepard-like rising sine cluster, 2–4 s, ending in **250 ms of silence** | Then the hit. |
| Reveal | **ding/hit**: FM bell (carrier:modulator 1:3.5, index decaying 6 → 0 over 1.5 s) plus a soft sub thump | At most once per experiment. |
| "Wrong" / myth | a short descending 2-note marimba (minor third) | Gentle, not a buzzer. |
| Lobe reactions | tiny: blink = 2 ms click at −35 dB; surprise = quick upward chirp | Never cartoon voices. |

### 6.4 Music: structure that does not fatigue over 10 minutes

[I]

- **Home key D** (continuity with the Shorts' D-minor bed). Long-form is warmer: **D major / D Lydian** for curiosity, **B minor** for mystery before reveals, back to D major for explanations.
- **Tempo:**
  - explanations: 88–96 bpm;
  - the opening hook and transitions: 100–108 bpm;
  - experiments: **no pulse** (a drone or held pad only; a beat during a stare competes with the task and may bias timing judgements).
- **Progressions (4 bars each, 1 chord per bar):**
  - Curious/explaining: **Dmaj9 – Bm11 – Gmaj7(♯11) – A6sus4**. The ♯11 on G gives the Lydian "wonder" colour.
  - Light/playful: **D – F♯m7 – Gmaj7 – Asus4 → A** with staccato plucks on off-beats.
  - Mystery/build: **Bm(add9) – Gmaj7 – Em9 – F♯7sus4** (the sus resolves on the reveal).
  - Wonder/payoff: **Gmaj7 – A/G – F♯m7 – Bm9**, then land on **Dmaj9**.
- **Arrangement per chapter (one arc, 90–150 s):**
  1. Intro: pad only.
  2. Explanation: + pluck arpeggio + sub.
  3. Peak: + soft kick/shaker.
  4. Pre-reveal: drop to pad + riser.
  5. Reveal: hit + full texture for 4 bars.
  6. Button: cadence and a one-note tail.

  Change the lead timbre per chapter (pluck → marimba → bell → soft saw) so the score evolves.
- **Leave about 25–35 % of the runtime with no music,** only ambience or room tone. This includes every experiment hold and the line before each reveal.
- Keep the music **below ~6–8 kHz** (low-pass the master bus of the score) and out of the 1.5–4 kHz speech band while the voice speaks. Warm, never bright.
- **Sonic logo:** a 3-note **Lobe motif**, e.g. **A3 – D4 – F♯4** (up a 4th, then a major 3rd: an open, questioning shape). It appears in the chapter cards, the "your turn" cue (bell, rising) and, slowed, under the final payoff.

### 6.5 What we can synthesise (and how)

All in numpy/scipy, offline [I; Karplus–Strong per S]:

- **Pad:**
  - 5–7 sawtooth (band-limited: PolyBLEP or additive) or triangle voices per note, detuned ±5–12 cents, random phases, slight stereo spread;
  - 2-pole or 4-pole low-pass at 1.2–2.5 kHz, with the cutoff LFO at 0.05–0.1 Hz (±20 %);
  - attack 0.8–2 s, release 2–3 s;
  - a gentle chorus (2 modulated delays, 8–15 ms, 0.2–0.4 Hz).
- **Pluck:**
  - **Karplus–Strong**: a noise burst into a delay line of length fs/f, with a two-point average in the loop, decay 0.995–0.999 [S]. Low-pass the excitation for softer plucks.
  - Or a 2-operator FM pluck with a fast index decay.
- **Marimba / mallet:** a sum of sines at the partials **1 : 4 : 10** (approximate marimba tuning) with fast decays (the higher partials decay faster) and a 2 ms noise click.
- **Bell:** FM with a 1 : 3.5 (inharmonic) ratio, index decaying over 1–2 s, plus a little reverb.
- **Sub:** a sine with a light tanh saturation so it shows up on small speakers (harmonics at 2f and 3f).
- **Kick (soft):** a sine with a pitch envelope of 140 → 48 Hz over 80 ms, amplitude decay 250 ms.
- **Shaker/hat:** white noise, high-pass at 6–8 kHz, 30–60 ms decay, a slight swing (55–58 %).
- **Noise sweeps / risers:** filtered noise with a moving band-pass (implement as a time-varying biquad in short blocks, or STFT-domain filtering).
- **Ambience:** brown/pink noise low-passed at 400–800 Hz, very slowly modulated, at −40 dB re voice ("room tone" for silent stretches, so silence never sounds like a dropout).
- **Reverb:**
  - **Convolution** with a synthetic impulse response: stereo noise × exp(−6.9 t / RT60), progressively low-passed over time (high-frequency damping), plus 20–30 ms pre-delay. RT60 **2.0–2.8 s for pads**, **0.6–1.0 s** for plucks and SFX ("small room glue"). Use `scipy.signal.fftconvolve`.
  - Or Freeverb-style: 8 combs + 4 all-passes.
  - Send levels: pads 30–40 % wet, plucks 15–25 %, SFX 5–15 %, voice 0 % (dry voice reads as close and trustworthy).
- **Mastering chain:** gentle bus compression on the music (2:1, slow) → mix with voice → true-peak limiter (4× oversampled) at −1.5 dBTP → measure with a BS.1770 meter (e.g. `pyloudnorm`) to −14 LUFS.

---

## 7. Recommended art direction: checklist

### 7.1 Palette: extend with tints and shades, not new hues

[I] This needs the owner's agreement and must be added to `engine/js/core.js` tokens and `docs/STYLE.md` together (CLAUDE.md: change the look only there).

| Role | Token | Hex | Use |
|---|---|---|---|
| Ink ramp | ink0 / ink / ink2 / ink3 / line / ink5 | `#060915` `#0A0F24` `#131A3A` `#1C2550` `#2A3468` `#3B4785` | Depth layers: far = ink2/ink3 tinted, stage = ink, vignette edge = ink0, panel rims = ink5 |
| Paper | paper / paper-shade | `#F4F1EA` `#CFC9BC` | Text; shade side of white objects |
| Sun | sun-deep / sun / sun-light | `#D9A514` `#FFD23F` `#FFE38A` | The thing to look at; shade and highlight variants for shading only |
| Coral | coral-deep / coral / coral-light | `#C93A31` `#FF5A4E` `#FF8F85` | Lobe body / shade / rim light |
| Cyan | cyan-deep / cyan / cyan-light | `#1C9CC4` `#3DDCFF` `#A3EFFF` | Labels, neural "signal" glows |
| Mint (existing) | mint | `#35E0A1` | REAL verdicts only |
| Mute | mute | `#8D94B8` | Secondary text, "wrong" half |

Rules:

- **Hue jobs unchanged.** Shades exist only to make 3D-looking flat shading.
- At most **3 hue families + paper** on screen at once (outside stimulus apertures).
- Stimuli may use exact required colours inside their aperture only (existing rule).
- Colour-vision safety: never encode a distinction by coral vs mint alone (red–green). Always add shape, position or label.

### 7.2 Type scale (1920×1080, Bricolage Grotesque 800 at 82–85 % width, uppercase, unless noted)

| Level | Size / line-height | Use | Max |
|---|---|---|---|
| Display | 180–220 / 0.9 | Chapter titles, hook question | 1 line, ≤ 5 words |
| H1 | 120–140 / 0.95 | Experiment instruction, big reveals | 2 lines |
| H2 | 80–96 / 1.0 | Key phrases (the long-form "captions") | ≤ 4 words |
| bigNumber | 200–320 | Statistics | 1 |
| Label (Inter 600, sentence case) | 48–56 / 1.2 | Diagram labels | ≤ 4 words each, ≤ 3 on screen |
| Kicker (JetBrains Mono 600, +8 % tracking, cyan) | 32–36 | "EXPERIMENT 3 / 5", "YOUR TURN" | decorative only |
| **Floor** | **48 px essential, 40 px non-essential** | from §3.2 | |

Key phrases keep the Shorts caption look: ink stroke (10–12 px at 96 px), one sun word.

### 7.3 Layout grid

- 12 columns, **96 px outer margins**, 24 px gutters (column ≈ 122 px), **8 px baseline**.
- Title-safe x 96–1824, y 54–1026. Essentials inside y 72–936 (§3.1).
- **Four layouts:**
  1. **Stage-centre (experiments):**
     - a square or circular aperture 640–760 px, centred at (960, 500);
     - the instruction above it (y ≈ 110–200);
     - the timer at the fixation point or as a static label to the right;
     - Lobe **off screen** (never in the stimulus moment, as in Shorts).
  2. **Split 7/5 (mechanism):** the diagram on columns 1–7; Lobe plus a key phrase on columns 9–12; the thirds line at x ≈ 1280.
  3. **World (camera travel):** full bleed, horizon on the lower third (y ≈ 720), focal object on a thirds intersection.
  4. **Chapter card:** Display title left-aligned at column 2 and y ≈ 420; Lobe peeking from the right edge; a kicker above.
- Lobe: 240–380 px tall in 16:9. Default anchor is the right third (x ≈ 1450–1600, y ≈ 560–760). It looks *toward* the content (gaze leads the viewer's eye).

### 7.4 Depth, light and texture that are cheap on CPU Chromium

[I; costs are engineering judgement, not measured, so benchmark first]

| Effect | How | Cost guidance |
|---|---|---|
| Flat shading | each object = base + shade path (deep token, 60–80 % opacity, clipped) + rim highlight (light token, 3–6 px, light side) | cheap (static SVG) |
| Light direction | **top-left for every scene**; shade bottom-right; rim top-left | free; just a rule |
| Vignette + key light | one static full-frame radial gradient PNG: centre +6 % lighter, corners → ink0 | cheap |
| Atmospheric depth | far layers tinted 30–50 % toward ink3, lower saturation | cheap |
| Depth-of-field | pre-blur far and near layers **once** (canvas `filter='blur(n)'` at load, or pre-rendered PNG), then transform the bitmap | cheap per frame; **avoid live CSS `filter: blur()` per frame** |
| Glow | pre-rendered radial-gradient sprites, `mix-blend-mode: screen` or canvas `globalCompositeOperation='lighter'` on small areas | cheap if the sprites are small |
| Contact shadows | soft dark ellipse sprite under objects, 25–35 % opacity | cheap |
| Grain | 8 pre-generated 512×512 mono noise tiles; random tile and offset each 2nd frame (30 Hz); normal blend at 3–5 % opacity (luminance only). **Off inside stimulus apertures.** Masks banding [S] | cheap. Check that it doesn't starve the encoder; test the upload. |
| Particles / dust motes | one canvas layer, 40–80 soft dots, slow drift, depth 0.15–0.4 | cheap |
| Parallax | 3–4 layers moving by camera × depth factor; transforms only | cheap |
| Light sweep on reveal | a wide soft gradient band moving across an object (clipped), 0.6 s | cheap |
| 3D (three.js) | only small inserts, low-poly, or **pre-render once to a sprite sequence** | expensive on SwiftShader; avoid for full frames |
| Avoid per frame | SVG `feTurbulence`/`feGaussianBlur` filters, `backdrop-filter`, many `drop-shadow`s, full-frame blend modes over many layers | expensive in software rasterisation |

### 7.5 Motion rules

From §4.2:

- [ ] One camera per chapter world; depth factors 0.15 / 0.4 / 1.0 / 1.35.
- [ ] Travel moves 0.9–1.6 s `expo.inOut`; zoom ≤ 2.5× per move; no roll, no shake.
- [ ] Breathing push of 2–5 % over 6–10 s during explanations; locked frame during experiments.
- [ ] Enter `back.out(1.6)` 0.38–0.5 s; exit `power2.in` 0.2–0.28 s; moves `power3.inOut` 0.6–0.9 s; stagger 0.05–0.08 s.
- [ ] Entrances 0.1–0.2 s before their word (narration-cued, as in Shorts).
- [ ] Meaningful change every 2–4 s in explanations; world change every 30–60 s; chapters 90–150 s; experiment holds 10–30 s.
- [ ] Only four transitions: travel, dive, match morph, chapter cut.
- [ ] 60 fps master; sub-frame motion blur only on whips and dives.
- [ ] Lobe acts with its eyes (look, blink, squint, widen) and gaze leads; body squash/stretch ≤ 8 %; optional "on twos" for Lobe only.
- [ ] Nothing in the frame is ever fully dead during explanations (particles, an idle blink every 4–7 s), except during deliberate stare holds.

### 7.6 Stimulus rules

From §5:

- [ ] Grating period ≥ 16 px (prefer ≥ 24); soft or sinusoidal edges; lines ≥ 4 px (≥ 6 px if colour-only).
- [ ] Big gratings either coarse (period ≥ 48 px) or low contrast; avoid ~3 c/deg (period ~20–32 px) at high contrast over large areas.
- [ ] Moving, oscillating or reversing patterns ≤ 25 % of the screen (≤ 720×720); static ≤ 40 %; or ≤ 5 cycles; or one-direction drift only.
- [ ] ≤ 3 flashes/s anywhere; ≤ 2/s for > 25 % area; ≤ 5 s of any repetitive flashing; no full-screen flashes; no pure red.
- [ ] No stimulus-relevant detail in the ink tones (TV gamma crushes them).
- [ ] Flat background, no grain or particles around and inside stimulus apertures.
- [ ] Fixation 36–40 px, stroke 6–8 px; one pulse ring before the stare, then frozen.
- [ ] Timer: a depleting ring at fixation (central tasks) or a static label / audio ticks (peripheral tasks).
- [ ] ffmpeg: BT.709 matrix, limited range, explicit tags (`-colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv`), 4:2:0, H.264 high profile, ≥ 12 Mbps (consider CRF 16–18 with no cap), AAC 48 kHz.
- [ ] Automated flash/pattern analyser on the final render (§5.5).
- [ ] Unlisted test-reel upload checked at 1080p, 720p and 480p on phone, laptop and TV before the full render.

### 7.7 Sound palette

From §6:

- [ ] Master −14 LUFS integrated, ≤ −1.5 dBTP, LRA ≤ 8 LU; verify "content loudness" after upload.
- [ ] Bed −18 to −22 dB under the voice; −8 to −12 dB in gaps; script-driven ducking (120 ms pre-roll, 400–600 ms release, hold over gaps < 350 ms).
- [ ] Home key D; Lydian and sus colours; 88–96 bpm explaining; no pulse during experiments.
- [ ] Four instruments, rotated by chapter: pad, KS pluck, marimba, FM bell (+ sub, soft kick, shaker).
- [ ] Lobe motif A3–D4–F♯4: chapter cards, the "your turn" cue (bell, rising) and the final payoff.
- [ ] "Your turn" = motif → music drops to a drone within 1 s → optional countdown ticks.
- [ ] Riser 2–4 s → **250 ms silence** → reveal hit (once per experiment).
- [ ] 25–35 % of the runtime without music (ambience at −40 dB instead).
- [ ] SFX: randomised pitch and level per hit; ≤ 1 per 2–3 s in explanations; whooshes panned with motion.
- [ ] Music low-passed at ~7 kHz; −3 dB dynamic dip at 1.5–4 kHz under voice; mono-compatible.
- [ ] Synthetic-IR convolution reverb (pads 2–2.8 s, SFX 0.6–1 s), voice dry.

### 7.8 Captions and text

From §3:

- [ ] No burned-in narration captions; upload SRT/VTT built from the TTS timings (≤ 42 chars/line, ≤ 2 lines, ≤ 17 cps).
- [ ] Key phrases ≤ 4 words, in the Shorts caption look, placed next to their object.
- [ ] ≤ 1 key phrase + ≤ 3 labels on screen; essential text ≥ 48 px; text-only frames ≤ 2 s.
- [ ] Chapter titles double as YouTube chapters (0:00 first, ≥ 3, ≥ 10 s each).
- [ ] Nothing essential below y 936 or in the top-right card zone.

### 7.9 Owner decisions to raise

[I]

1. The palette extension (tints and shades only) in §7.1, to be added to tokens and `docs/STYLE.md` together.
2. Long-form uses key-phrase text instead of word-by-word captions.
3. Whether long-form may have an end-screen segment (5–20 s), which conflicts with the Shorts "no outro" rule.
4. The Lobe motif as the channel's sonic logo, and whether to retrofit it into Shorts.

---

## 8. Sources

**Channel styles and process**
- Kurzgesagt, "Our video process": https://kurzgesagt.org/youtube/
- Kurzgesagt team and music credits: https://kurzgesagt.org/who-we-are
- Cliptude, "Kurzgesagt art style explained" (secondary): https://cliptude.com/styles/kurzgesagt-style/
- UMich Arts, "Simple, Bright, Beautiful: The Work of Kurzgesagt": https://artsatmichigan.umich.edu/ink/2019/09/27/simple-bright-beautiful-the-work-of-kurzgesagt
- Epic Mountain (Kurzgesagt music): https://kottke.org/18/01/the-soundtrack-to-kurzgesagt , https://epicmountainmusic.bandcamp.com/
- PremiumBeat, "Replicating a Vox motion graphic": https://www.premiumbeat.com/blog/replicating-vox-motion-graphic/
- The Open Notebook, Joss Fong black-hole video interview: https://www.theopennotebook.com/2020/01/07/videogram-how-a-vox-video-explains-the-science-behind-the-first-photo-of-a-black-hole/
- TED-Ed, "Character design 101": https://ed.ted.com/blog/2018/02/28/character-design-101-how-to-infuse-a-drawing-with-personality
- Manim / 3Blue1Brown: https://en.wikipedia.org/wiki/3Blue1Brown , https://www.3blue1brown.com/lessons/manim-demo/
- Primer (creator): https://cirosantilli.com/primer-youtube-channel ; tooling claim (Reddit, unverified): https://redlib.ssps.io/r/primerlearning/new
- Johnny Harris maps (GEOlayers): https://aescripts.com/learn/how-johnny-harris-makes-maps , https://aescripts.com/learn/making-maps-for-johnny-harris---volcanoes , https://motionarray.com/learn/premiere-pro/edit-documentary-in-premiere-pro/
- Fern: https://www.pluggedin.com/youtube-reviews/fern/ ; https://forum.shotcut.org/t/make-3d-documentary-like-fern/50567
- LEMMiNO Q&A: https://rosetta.to/u/lemmino/3-000-000-q-a , https://rosetta.to/u/lemmino/4-000-000-q-a
- Our competitive scan: `research/02-competitive-landscape.md`

**Brand, mascots, learning**
- System1, fluent devices: https://system1group.com/blog/leveraging-the-magic-of-memorable-characters-in-advertising , https://lbbonline.com/news/research-by-system1-shows-memorable-characters-in-ads-boost-chances-of-profit-by-30 , https://system1group.com/blog/the-seven-habits-of-highly-effective-characters
- Romaniuk distinctive assets: https://contagious.com/io/article/jenni-romaniuk-on-distinctive-assets , https://umbrex.com/resources/frameworks/marketing-frameworks/distinctive-brand-assets-framework-ehrenberg-bass/
- Schroeder, Adesope & Gilbert 2013 (pedagogical agents): https://rex.libraries.wsu.edu/esploro/outputs/journalArticle/How-Effective-are-Pedagogical-Agents-for/99900601056901842
- Seductive details: https://en.wikipedia.org/wiki/Seductive_details , https://www.eurekalert.org/news-releases/1127304 , https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8442593/
- Redundancy / verbal redundancy: https://rex.libraries.wsu.edu/esploro/outputs/journalArticle/Verbal-Redundancy-in-Multimedia-Learning-Environments/99900601157101842 , https://sites.lifesci.ucla.edu/psych-bjorklab/wp-content/uploads/sites/13/2016/07/YueBjorkBjork2013_redundancy.pdf , https://www.unh.edu/teaching-learning-resource-hub/sites/default/files/media/2023-06/itow-research-based-principles-for-designing-multimedia-instruction-mayer.pdf
- Guo, Kim & Rubin 2014: https://up.csail.mit.edu/other-pubs/las2014-pguo-engagement.pdf
- Shorts and long-form on one channel: https://blog.youtube/creator-and-artist-stories/renes-top-five-august-1-2024 , https://www.socialmediatoday.com/news/youtube-answers-common-creator-queries-about-shorts/621023/ , https://www.pandavideo.com/blog/shorts-and-long-form-videos-same-channel , https://air.io/en/audience-growth/do-youtube-shorts-help-your-long-form-videos-grow-data-from-18000-channels

**Composition, text, captions**
- Safe areas: https://tech.ebu.ch/docs/r/r095.pdf , https://en.wikipedia.org/wiki/Safe_area_(television) , https://oreilly.com/library/view/bksts-illustrated-dictionary/9780240516325/044_9780080500164_appb.html
- Fire TV text size: https://developer.amazon.com/docs/fire-tv/design-and-user-experience-guidelines.html ; Roku viewing distance: https://developer.roku.com/dev/docs/key-design-principles
- Character height (arcmin): https://www.fhwa.dot.gov/publications/research/safety/98057/ch03.cfm , https://www.taylorfrancis.com/books/e/9781315098128/chapters/10.1201/b22361-52
- Nielsen YouTube TV share: https://www.nielsen.com/news-center/2025/youtube-achieves-best-monthly-performance-to-date-and-pulls-ahead-in-nielsens-february-media-distributor-gauge/ , https://www.thewrap.com/youtube-tv-viewership-share-july-2025-nielsen , https://techcrunch.com/2025/05/27/youtube-tops-disney-and-netflix-in-tv-viewing-nielsen-finds
- Captions and views (DDN / 3Play): https://www.3playmedia.com/case-studies/discovery-digital-networks/
- Subtitle norms (secondary): https://clevercast.com/bbc-subtitling-guidelines , https://subtitle-toolset.pages.dev/guides/subtitle-reading-speed/
- YouTube chapters: https://support.google.com/youtube/answer/9884579

**Motion**
- Cutting, shot length: https://pmc.ncbi.nlm.nih.gov/articles/PMC3485803 , https://news.cornell.edu/node/271563
- Material motion easing and duration: https://m1.material.io/motion/duration-easing.html , https://m2.material.io/go/design-easing
- Shutter angle / motion blur: https://red.com/red-101/shutter-angle-tutorial , https://provideocoalition.com/the-180-shutter-angle-rule-is-broken
- VIMS / vection: https://www.jstage.jst.go.jp/article/iteac/2004/0/2004__8-4-1_/_article/-char/en , https://www.jstage.jst.go.jp/article/iteac/2005/0/2005__21-2-1_/_article/-char/en , https://research.vu.nl/ws/files/118981466/Vection_does_not_necessitate_visually_induced_motion_sickness.pdf , https://ntrs.nasa.gov/api/citations/20200000787/downloads/20200000787.pdf , https://frontiersin.org/articles/10.3389/fpsyg.2015.00713/full

**Stimuli, encoding, safety**
- YouTube upload settings: https://support.google.com/youtube/answer/1722171
- 1440p/VP9 discussion (anecdotal): https://obsproject.com/forum/threads/youtube-choosing-its-own-encoders-how-to-get-the-best-quality-1080p.154105 , https://forum.videohelp.com/showthread.php?p=2778685
- Chroma subsampling: https://www.rtings.com/tv/learn/chroma-subsampling , https://testufo.com/chroma , https://transloadit.com/glossary/chroma-subsampling/
- FFmpeg colourspace: https://trac.ffmpeg.org/wiki/colorspace , https://trac.ffmpeg.org/ticket/8056 , https://lists.ffmpeg.org/pipermail/ffmpeg-user/2018-June/040280.html
- Banding and grain: https://borisfx.com/blog/learn-how-to-handle-banding-in-video/ , https://www.premiumbeat.com/blog/debanding-footage-davinci-resolve , https://www.svgator.com/blog/color-banding-gradient-animation/
- BT.1886 vs sRGB (practitioner): https://hub.displaycal.net/forums/topic/why-using-srgb-over-bt1886/ , https://community.adobe.com/t5/premiere-pro-discussions/faq-viewing-gamma-choices-explained/m-p/15110693
- **ITU-R BT.1702-3 (2023), read in full:** https://www.itu.int/dms_pubrec/itu-r/rec/bt/R-REC-BT.1702-3-202311-I!!PDF-E.pdf
- WCAG 2.2 SC 2.3.1: https://www.w3.org/WAI/WCAG22/Understanding/three-flashes-or-below-threshold.html
- Ofcom flash guidance (PDF; returned 403 to our fetch, figures confirmed via ITU Attachment 1): https://www.ofcom.org.uk/__data/assets/pdf_file/0021/16248/gn_flash.pdf ; Harding test: https://en.wikipedia.org/wiki/Harding_test ; Netflix PSE note (secondary): https://backlothelp.netflix.com/hc/en-us/articles/360058732874
- Pattern sensitivity / visual stress: https://deepblue.lib.umich.edu/items/9222eb77-82a7-4c82-b902-943bd6f68153 , https://repository.essex.ac.uk/34279/ , https://publications.aston.ac.uk/id/eprint/46952

**Sound**
- Our audio research: `research/03-voice-and-audio.md`
- YouTube loudness (third-party): https://productionadvice.co.uk/youtube-music/ , https://www.sweetwater.com/insync/how-to-master-audio-for-youtube/
- Netflix loudness: https://backlothelp.netflix.com/hc/en-us/articles/360001794307-Netflix-Sound-Mix-Specifications-Best-Practices-v1-5 , https://backlothelp.netflix.com/hc/en-us/articles/115000876911-LKFS-Loudness-Out-of-Spec
- Karplus–Strong: https://crypto.stanford.edu/~blynn/sound/karplusstrong.html , https://en.wikipedia.org/wiki/Karplus%E2%80%93Strong_string_synthesis , https://kennethreitz.org/essays/2026-03-29-numpy_as_synth_engine.md

### Unverified items, collected

- All [O] channel-style observations in §1 (no written source).
- YouTube's −14 LUFS target (consistent third-party measurement, not published by Google).
- Delivered YouTube 1080p bitrates, and whether a 1440p upload preserves or harms fine detail.
- The end-screen 5–20 s window (from YouTube Help, not re-checked in this session).
- The Khan-style ranking in Guo et al.; Rey (2012) effect figures; Primer's tooling; Fern's workflow.
- CPU render throughput (6–12 fps) and per-effect cost estimates in §7.4: benchmark before planning.
- The ~3 c/deg discomfort peak (visual-stress literature, not a broadcast rule).
