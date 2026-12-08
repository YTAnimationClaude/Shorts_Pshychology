# 05 — Experiments for the long-form video: evidence, mechanisms, stimulus specs

Research date: 2026-12-08. Scope: a ~10-minute video in which viewers run perception, attention and memory experiments on their own brain while watching (phone, desktop or TV), each followed by its mechanism, under one thesis: **perception is the brain's best guess**. All stimuli are drawn in code; all sound is synthesised. Policy: explain how the mind works, never diagnose, treat or advise; hedged, quantified wording; every factual sentence maps to a source.

## How to read this document

- **Citation marks.**
  - **V**: the DOI resolves, and authors, year, journal, volume and pages were matched against the Crossref record in this session.
  - **V+**: as V, and the specific number or claim quoted here was read in the paper itself, its abstract (PubMed or Crossref), or a verbatim quotation of it in a later paper. The location is noted.
  - **U**: a standard citation or detail that was **not** re-checked in this session. Check it before it goes into a script.
- **Labels on claims.**
  - **[Sourced]**: backed by the cited paper.
  - **[Inferred]**: my own engineering or design reasoning (screen geometry, compression, ordering). It is not a published finding, so it must not be narrated as one.
- **Screen geometry used throughout (16:9 video played full screen).** W = width of the picture, H = height. "1% W" = 19.2 px at 1920×1080. Typical visual angles of the whole picture **[Inferred, simple trigonometry]**:

| Setup | Picture width | Distance | Picture spans | 1% W ≈ |
|---|---|---|---|---|
| Phone, landscape, full screen (6.1–6.7" phone) | ~14 cm | ~32 cm | ~24° | 0.24° |
| Phone, portrait (video not full screen) | ~6.8 cm | ~30 cm | ~13° | 0.13° |
| Laptop 14" | ~31 cm | ~50 cm | ~34° | 0.34° |
| Desktop 24" | ~53 cm | ~65 cm | ~44° | 0.44° |
| TV 55" | ~122 cm | 2.5–3 m | ~23–28° | 0.25° |

  So most full-screen viewers see the picture at roughly 25–45°. Portrait-phone viewers see it at about half that, which weakens every peripheral effect (Troxler fading, the blind spot, the motion aftereffect). **The video should ask viewers once, early, to go full screen and turn the phone sideways.**

- **Compression and display rules for every stimulus [Inferred, from standard H.264/VP9/AV1 behaviour]:**
  - YouTube stores colour at half resolution in both directions (4:2:0). Keep coloured detail at 2% W or more, and never use 1-px coloured lines.
  - Smooth gradients band at 8 bits. Add a static ±1–2 level dither, never animated noise, because moving noise eats the bitrate.
  - Large flat areas survive compression best.
  - Fine high-contrast moving texture (thin spiral arms, grain) is what loses quality first. Keep moving edges broad.
  - Render motion stimuli at 60 fps, so a rotating spiral does not judder or alias at 30 fps.
  - Uploading at 1440p or 2160p is commonly reported to get a higher-bitrate encode. This is practice, not verified here.
  - TVs in "vivid" or dynamic-contrast modes can alter flat greys. Lightness illusions still work, because both patches get the same processing.
  - About 8% of men of northern-European descent have red-green colour deficiency (Birch 2012, *JOSA A* 29(3):313, doi:10.1364/JOSAA.29.000313 **V**; the figure is the paper's well-known headline, not re-read here). Colour demos should not depend on telling red from green.
- **Flicker and pattern safety.** ITU-R BT.1702-3 (2023) **V+** (read in full):
  - A harmful flash is a pair of opposing luminance changes of ≥20 cd/m² (or any change to or from saturated red).
  - A sequence is not permitted when flashes cover >25% of the screen **and** there are more than 3 flashes in any second.
  - Flashes whose leading edges are ≥334 ms apart (60 Hz) are acceptable whatever their size.
  - Regular stripe patterns with more than 5 light-dark pairs are potentially harmful above 40% of the screen when static, or above 25% if they oscillate, flash or reverse.
  - Patterns that "flow smoothly across, into, or out of the screen in one direction" are exempt.
  - WCAG 2.3.1 uses the same "three flashes" rule.
  - Our channel rule (≤3 flashes/s, no large red flashes) is consistent with these.

---

## 1. Lightness and colour constancy: Adelson's checker-shadow, simultaneous contrast, White's and Munker-White

**(a) Original findings**
- Adelson's checker-shadow image (1995, web demo; MIT page: "the squares marked A and B are the same shade of gray", "may be reproduced and distributed freely"). Reference papers: Adelson 1993, "Perceptual organization and the judgment of brightness", *Science* 262(5142):2042–2044, doi:10.1126/science.8266102 **V**; Adelson 2000, "Lightness perception and lightness illusions", in Gazzaniga (ed.), *The New Cognitive Neurosciences*, MIT Press, ch. 24 **U** (no DOI).
- White 1979, "A new effect of pattern on perceived lightness", *Perception* 8(4):413–416, doi:10.1068/p080413 **V**.
- Munker (1970, dissertation; colour version of White's effect) **U**, no DOI.

**(b) Status.**
- The **phenomena are rock-solid.** Essentially everyone sees A darker than B, and the effect survives any display.
- The **mechanism is contested.** There are three families:
  - Low-level multiscale filtering: Blakeslee & McCourt 1999, *Vision Research* 39(26):4361–4377, doi:10.1016/S0042-6989(99)00119-4 **V**.
  - Mid-level scene decomposition (junctions, transparency, frameworks): Anderson 1997, *Perception* 26(4):419–453, doi:10.1068/p260419 **V**; Gilchrist et al. 1999 anchoring theory, *Psychological Review* 106(4):795–834, doi:10.1037/0033-295X.106.4.795 **V**.
  - Empirical/statistical ranking: Purves, Williams, Nundy & Lotto 2004, *Psychological Review* 111(1):142–158, doi:10.1037/0033-295X.111.1.142 **V**.
- White's effect is a standard test case because simple contrast models predict it the wrong way round.

**(c) Mechanism, plain words.** The light reaching your eye is surface colour × illumination, and the eye cannot separate the two. The visual system takes the shadow into account and reports what the surface is probably like, not how much light arrives. Confidence: "the brain corrects for the shadow" is the consensus description of the checker-shadow effect. Exactly how (low-level filtering vs. scene interpretation) is "one leading idea" territory, so say "your brain discounts the shadow", not "neurons X compute Y".

- *Optional bridge, the dress (2015):* in a survey of 1,401 people, most saw white/gold or blue/black. The authors hypothesise that people assume different illuminants (Lafer-Sousa, Hermann & Conway 2015, *Current Biology* 25(13):R545–R546, doi:10.1016/j.cub.2015.04.053 **V+**, abstract; Wallisch 2017, *J Vision* 17(4):5, doi:10.1167/17.4.5 **V**). Do not show the photo itself (third-party image).

**(d) Stimulus parameters (original drawing; do not copy Adelson's image)**
- **Checkerboard:** 5×5 to 6×6 squares, each 8–10% W, in perspective on the stage. Lit light squares #C8C8C8, lit dark squares #6E6E6E.
- **Cylinder:** a cylinder (Lobe-coral is fine) casts a soft shadow. Shadow transmittance ≈0.55, so a light square in shadow = 200×0.55 ≈ 110 = #6E6E6E. That equals the lit dark square: these are "A" and "B".
- **Penumbra:** blur the shadow edge by about 2–3% W. A sharp edge reads as paint, not shadow.
- **Reveal:** slide in two vertical bars of exactly #6E6E6E that touch A and B and join. Or fade everything except A and B to the background.
- **Simultaneous contrast:** two #808080 squares (12% W) on #202020 and #E0E0E0 surrounds (30% W).
- **White's:** square-wave grating, bars 2–2.5% W (≈40–48 px), #101010/#F0F0F0. Grey #808080 test segments one bar wide and 10–15% H tall: one set replaces parts of black bars, one set replaces parts of white bars.
  - Keep bars ≥40 px, because thinner high-contrast bars ring after compression.
  - 6+ static bar pairs over more than 40% of the screen counts as a "potentially harmful pattern" (BT.1702). Keep the grating under ~35% of the frame, or lower its contrast (#303030/#D0D0D0 still works).
- **Munker-White colour version:** identical test bars (e.g. #FF8C3C) interleaved with blue stripes in one half and yellow stripes in the other. The test bars assimilate toward the stripe colour they sit between.
  - Exact hues are starting points **[Inferred]**: tune by eye on a phone and a TV before locking.
- **Survives compression and every screen size:** flat areas, no motion. Reveals must be pixel-exact: render the reveal bars with the same colour value, and check the encode with a colour picker after the YouTube upload.

**(e) Share who see it.** No percentage is needed or available. It is effectively universal. Safe line: "nearly everyone sees two different greys". Do not invent a number.

**(f) Viewer mistakes and failure modes**
- Some viewers "check" by zooming into a screenshot and say "it's a trick image". Show the joining bars live.
- Night modes and blue-light filters shift colours but not the equality of A and B.
- White's effect is weaker for some people and on small portrait screens.

**(g) Safety.** None beyond the stripe-area rule above.

---

## 2. Troxler fading (1804) and the lilac chaser

**(a) Original findings**
- Troxler 1804, "Über das Verschwinden gegebener Gegenstände innerhalb unseres Gesichtskreises", in Himly & Schmidt (eds), *Ophthalmologische Bibliothek* 2(2):1–53 **U**, no DOI. Steadily fixated, faint peripheral objects fade.
- Martinez-Conde, Macknik, Troncoso & Dyar 2006, "Microsaccades counteract visual fading during fixation", *Neuron* 49(2):297–305, doi:10.1016/j.neuron.2005.11.033 **V+** (abstract). Before fading, microsaccade probability, rate and size decreased; before reappearance they increased. The authors "suggest a causal relationship".
- McCamy et al. 2012, *J Neurosci* 32(27):9194–9204, doi:10.1523/JNEUROSCI.0515-12.2012 **V** (microsaccades also restore foveal and peripheral targets).
- Bonneh, Donner, Cooperman, Heeger & Sagi 2014, *PLoS ONE* 9(3):e92894, doi:10.1371/journal.pone.0092894 **V+** (abstract). In Troxler fading, higher target contrast *halved* the disappearance rate, and the invisible period shrank with contrast. Fading is attributed to contrast adaptation.
- Simons et al. 2006, "Induced visual fading of complex images", *J Vision* 6(10):9, doi:10.1167/6.10.9 **V** (blurred natural images fade too).
- **Lilac chaser:** created by Jeremy Hinton, who brought it to Michael Bach, and it was published on Bach's illusion pages around 2005. **There is no peer-reviewed origin paper**: cite Bach's page (michaelbach.de, "Lilac Chaser") as the stimulus source.

**(b) Status.**
- Fading itself is robust.
- That microsaccades counteract it is well supported but has been argued. Collewijn & Kowler 2008, "The significance of microsaccades for vision and oculomotor control", *J Vision* 8(14):20, doi:10.1167/8.14.20 **V**, argue microsaccades are not necessary for vision and that other fixational motion matters.
- Safe: "tiny eye movements you don't notice help keep the image refreshed". Not: "microsaccades are the reason you can see".

**(c) Mechanism.**
- Neurons in the visual system respond to change. When an image sits unchanged on the same receptors, their response fades (adaptation). Blurry, low-contrast, peripheral targets lack the sharp edges that small eye movements would refresh. The brain then fills the area with the surrounding background ("filling-in").
- In the lilac chaser, the gap moving around the ring also leaves a complementary (greenish) afterimage in each just-vacated place. The jumping gap is read as one moving object: a green disc running around the circle.
- Confidence: adaptation plus filling-in is established. Exactly where filling-in happens is debated.

**(d) Stimulus parameters**
- **Lilac chaser (from Bach's description, reproduced here as starting values) [Sourced for structure, Inferred for sizes]:**
  - 12 blurred discs evenly spaced on a ring around a small black fixation cross, on mid-grey.
  - Each disc vanishes for ~0.1 s, the next one ~0.125 s later, clockwise. One cycle ≈1.5 s.
  - Our values: background #B4B4B4; discs lilac/magenta ≈#D88FD8 (close to the background's luminance); Gaussian edge with σ ≈ 2% H; disc diameter ≈ 9% H; ring radius as large as fits (≈ 38–42% H), because fading increases with eccentricity.
  - Cross ≈ 2% H, #000000.
- **Plain Troxler:** 3–4 soft blobs (diameter 12–15% H, σ 3–4% H, low contrast, e.g. #C7A8C9 on #BDBDBD) at ≥35% H from the fixation dot. Hold 20–30 s.
- **Compression:** blurry low-contrast blobs band on 8-bit encodes. Add static dither. The disappearing-disc step is a tiny, low-contrast, local change: no flicker hazard.
- **Screen:** works on full-screen phone, desktop and TV. On a portrait phone the ring falls at only ~4–5°, and fading is much weaker.

**(e) Share.** I found no population percentage for the lilac chaser. Wording: "if you keep your eyes perfectly still, for many people the pink discs start to fade". The green moving disc is seen by almost everyone, even without fixation. **[Inferred: no study found.]**

**(f) Failure modes.**
- Viewers look at the discs instead of the cross; any eye movement restores the discs.
- Fading takes 10–30 s and comes and goes.
- Bright, sharp, high-contrast discs fade less (Bonneh 2014).

**(g) Safety.** Local low-contrast disappearance is not a flash under BT.1702. No concern.

**Verdict for this video:** good as a 30-second bonus, but less reliable than the afterimage or motion aftereffect demos. It needs steady fixation and works poorly on portrait phones.

---

## 3. Negative colour afterimage that colours a greyscale picture (the "Spanish castle" type)

**(a) Findings and attribution**
- The viral "Spanish castle" image is credited to **John Sadowski** (johnsadowski.com, "Big Spanish Castle"). Date not confirmed (2006 is often given) **U**. **There is no paper**; it is a demonstration.
- Underlying effect: negative (complementary-ish) afterimages after colour adaptation.
- Hurvich & Jameson 1957, "An opponent-process theory of color vision", *Psychological Review* 64(6):384–404, doi:10.1037/h0041403 **V** (the classic framework).
- Zaidi, Ennis, Cao & Lee 2012, "Neural locus of color afterimages", *Current Biology* 22(3):220–224, doi:10.1016/j.cub.2011.12.021 **V+** (abstract and text):
  - Macaque retinal ganglion cells showed rebound responses after slowly modulated colour adaptation, with time constants ~5–18 s.
  - Conclusion: "afterimage signals are generated in the retina but may be modified like other retinal signals by cortical processes".
- Shimojo, Kamitani & Nishida 2001, "Afterimage of perceptually filled-in surface", *Science* 293(5535):1677–1680, doi:10.1126/science.1060161 **V+** (abstract): a "global" afterimage of a filled-in surface "appears to require cortical adaptation".
- van Lier, Vergeer & Anstis 2009, "Filling-in afterimage colors between the lines", *Current Biology* 19(8):R323–R324, doi:10.1016/j.cub.2009.03.010 **V**. The content was not re-read: as commonly described, the same coloured adaptor gives differently coloured afterimages depending on which outline contours are shown afterwards. Confirm before scripting.
- Witzel 2025, "The non-opponent nature of colour afterimages", *Communications Psychology* 3:154, doi:10.1038/s44271-025-00331-5 **V+** (abstract). Across three experiments, afterimage hues "are not colour-opponent... but closely follow a quantitative model of adaptation in the cone photoreceptors". This is one recent single-author paper; treat it as strong but new.

**(b) Status.**
- The **effect is fully robust.**
- *Where* it arises is debated:
  - The adaptation is largely early (cones and retina): Zaidi 2012, Witzel 2025.
  - *How the colour spreads within outlines* involves cortical surface filling-in: Shimojo 2001, van Lier 2009.
- The textbook line "you see the opposite colour because of opponent cells" is now questionable (Witzel 2025). Avoid it.

**(c) Mechanism, plain words.** Staring at a colour turns down the sensitivity of the receptors and cells that respond to it. When a grey image arrives, those tired channels under-report, so the grey looks tinted with the "missing" colour. The brain then spreads that faint tint across whole regions bounded by the grey picture's edges, so a sky outline fills with blue. Confidence: adaptation is established. "The colour fills the shapes the brain thinks are objects" is a well-supported idea (Shimojo 2001; van Lier 2009). Phrase it with "seems to".

**(d) Stimulus parameters [Inferred design; the adaptation timings are standard demo practice]**
- **Target scene:** a flat vector landscape with large regions: sky, sun, roof, tree, water. No photos.
- **Inducer:** the hue-inverted version of the scene at high saturation (e.g. a blue sky becomes saturated orange #FF9A1F; green grass becomes magenta #E03CC8; a yellow sun becomes blue #2E5BFF), filling 60–80% of the frame.
- **Fixation dot:** central, 1–1.5% W, white with an ink ring, also on the test image at exactly the same place.
- **Adaptation:** 20–30 s with an on-screen countdown. Captions quiet; narration carries the instruction.
- **Test:** cut instantly (no dissolve, no camera move) to the greyscale version, built from the *luminance* of the intended coloured scene, with identical edges. Hold 8–12 s.
  - Narration: "keep your eyes on the dot; if it fades, blink". Blinking briefly revives it.
- **Reveal:** fade the true colours in, then out.
- **Optional bonus (van Lier-style):** show the same adaptor twice, then two different outline drawings, so viewers see two different afterimage colourings. Test the timing yourself first.
- **Compression and screens:** large flat regions survive 4:2:0. Avoid gradients and thin coloured lines. Works on all screens. On portrait phones it still works (it is a central effect).

**(e) Share.** No population percentage found. Typical wording: "most people see the colours come back for a few seconds". I found no specific duration figure for this kind of demo in this session, so do not quote seconds as data.

**(f) Failure modes.**
- Moving the eyes during adaptation smears the afterimage: the most common failure.
- Blinking during the cut is fine.
- A slow dissolve to the grey image destroys the effect.
- Very bright rooms and low phone brightness weaken it.
- Colour-deficient viewers see weaker red-green afterimages, so build the scene mostly on blue/yellow contrasts.

**(g) Safety.** No flicker. Stare durations ≤30 s.

---

## 4. Motion aftereffect (waterfall illusion; spiral aftereffect)

**(a) Original findings**
- Addams 1834, "An account of a peculiar optical phænomenon seen after having looked at a moving body", *London and Edinburgh Philosophical Magazine* 5(29):373–374, doi:10.1080/14786443408648481 **V** (Falls of Foyers; rocks seemed to drift upward).
- Reviews: Anstis, Verstraten & Mather 1998, "The motion aftereffect", *Trends Cogn Sci* 2(3):111–117, doi:10.1016/S1364-6613(98)01142-5 **V**; Mather, Pavan, Campana & Casco 2008, "The motion aftereffect reloaded", *Trends Cogn Sci* 12(12):481–487, doi:10.1016/j.tics.2008.09.002 **V+** (abstract).
  - There is "a widely accepted explanation... in terms of changes in the response of cortical direction-selective neurons".
  - Adaptation "occurs at multiple levels".
  - Adaptation is seen as "a form of gain control".
- Physiology:
  - Kohn & Movshon 2003, *Neuron* 39(4):681–691, doi:10.1016/S0896-6273(03)00438-0 **V** (MT adaptation).
  - Tootell et al. 1995, *Nature* 375:139–141, doi:10.1038/375139a0 **V** (MT+ fMRI).
  - Huk, Ress & Heeger 2001, *Neuron* 32(1):161–172, doi:10.1016/S0896-6273(01)00452-4 **V+** (abstract). Attention "accounts for the entire effect" in earlier MT+ fMRI findings. Controlling for it, direction-selective adaptation still produced a direction-selective imbalance in MT+ "and earlier visual areas".
- Duration: Hershenson 1989, *Perception & Psychophysics* 45(3):251–257, doi:10.3758/BF03210704 **V+** (abstract). The duration of all aftereffect phases increased with inspection time (tested 20 s to 15 min). The aftereffect grew roughly with the square root of inspection duration between 1 and 15 min.
- Storage:
  - Thompson & Wright 1994, *Perception* 23(10):1233–1240, doi:10.1068/p231233 **V+** (abstract). Closing the eyes right after adaptation for longer than the aftereffect would last leaves "a residual effect" on opening them ("storage").
  - Thompson & Movshon 1978, *Perception* 7(1):65–73, doi:10.1068/p070065 **V** (storage of threshold elevation).

**(b) Status.** One of the most robust effects in vision science. Fine points (which areas, the role of attention) are debated. "Neurons get tired" is a simplification; "adapt" or "turn down their sensitivity" is closer to the literature.

**(c) Mechanism, plain words.**
- Different groups of motion-sensitive neurons signal different directions, and you see stillness when they balance. After 30 s of one direction, the neurons for that direction turn down their sensitivity. A still image then gets read as moving the other way.
- Confidence: the population-imbalance account is established. Its location across areas is multi-level.
- Thesis link: the brain re-calibrates what "no motion" looks like and applies the new calibration to the next input.

**(d) Stimulus parameters [Inferred, within standard demo values]**
- **Adaptor:** a rotating Archimedean spiral that seems to expand or contract.
  - 4 arms, arm width ≥3% W at its widest, ink-navy and off-white (#0A0F24/#F4F1EA) or lower contrast.
  - Disc diameter ≈45% H (about 9% of screen area).
  - Rotation ≈0.3 rev/s (≈110°/s), smooth at 60 fps (~1.8°/frame).
  - Small fixation dot at the centre.
- **Alternative:** a central "waterfall" band of horizontal bars scrolling down at ≈8–10% H/s.
- **Adaptation:** 30–40 s with a countdown. Longer gives a longer aftereffect (Hershenson 1989), but viewer patience is the limit.
- **Test:**
  - Stop dead, no cut-away: a static frame of the same spiral for 4–5 s.
  - Then cut to a static drawn scene (e.g. Lobe's face, a bookshelf), which will seem to bulge or shrink for a few seconds.
  - Narration may say "it may last several seconds".
- **Optional storage trick [Sourced: Thompson & Wright 1994]:** "close your eyes for ten seconds, then open": a weaker aftereffect is often still there.
- **Compression:** broad arms and flat fills; 60 fps. Thin arms or 30 fps cause stutter and aliasing (a spiral that appears to reverse or wobble).
- **Screen:** works everywhere. Larger screens give a stronger effect.

**(e) Share.** No percentage needed; "most people" is safe. I did not verify a specific duration figure for 30-s adaptation. Say "for a few seconds", not "for 10 seconds".

**(f) Failure modes.**
- Looking around the spiral weakens it.
- A rotating spiral at 30 fps can alias.
- Cutting to a moving image or camera move hides the aftereffect.
- Viewers who see nothing were usually not fixating.

**(g) Safety.**
- **Photosensitive epilepsy:** a spiral "flowing smoothly into or out of" the screen in one direction is exempt under BT.1702. Keeping it under 25% of the screen and moderate in contrast adds margin.
- **Nausea:** large-field visual motion can cause vection and visually induced motion sickness (review: Keshavarz, Riecke, Hettinger & Campos 2015, *Front Psychol* 6:472, doi:10.3389/fpsyg.2015.00472 **V**).
- On a big TV, keep the moving field central and ≤45% H, keep it to ≤40 s, and add a one-line "if you feel dizzy, just look away". Never counter-rotate or oscillate the pattern.

---

## 5. Change blindness: flicker, real-world, gradual, and a slow change across the whole video

**(a) Original findings**
- **Flicker paradigm:** Rensink, O'Regan & Clark 1997, "To see or not to see: the need for attention to perceive changes in scenes", *Psychological Science* 8(5):368–373, doi:10.1111/j.1467-9280.1997.tb00427.x **V+** (full text read).
  - Images shown 240 ms with 80-ms grey blanks, each image shown twice before switching (A, A, A′, A′…). Ten observers per experiment, 48 photos.
  - Marginal-interest changes took on average **17.1 alternations (10.9 s)**. For some images, more than **80 alternations (50 s)** passed before observers found a change "obvious once noticed".
  - Central-interest changes took **7.3 alternations (4.7 s)**.
  - Without the blanks, changes took **1.4 alternations (0.9 s)**.
- **Mudsplashes (no full-field flicker):** O'Regan, Rensink & Clark 1999, *Nature* 398:34, doi:10.1038/17953 **V**.
- **Door study:** Simons & Levin 1998, "Failure to detect changes to people during a real-world interaction", *Psychonomic Bulletin & Review* 5(4):644–649, doi:10.3758/BF03208840 **V+** (full text read).
  - **Only 7 of the 15** pedestrians noticed the swap.
  - In Experiment 2 (the experimenters dressed as construction workers), **4 of 12** noticed.
- **Gradual change:** Simons, Franconeri & Reimer 2000, "Change blindness in the absence of a visual disruption", *Perception* 29(10):1143–1154, doi:10.1068/p3104 **V+** (abstract). When changes are gradual, "large changes can go undetected", and in one experiment subjects detected *more* changes with a disruption than without.
  - Simons & Rensink 2005 (below) summarise one example: "many observers fail to notice when a building in a photograph gradually disappears over the course of 12 s" **V+**.
  - Exact detection percentages were not retrieved (paper behind a paywall) **U**.
- Film-cut version: Levin & Simons 1997, *Psychonomic Bulletin & Review* 4(4):501–506, doi:10.3758/BF03214339 **V**. As summarised in Simons & Levin 1998, 33% of 40 viewers noticed an actor change **V+**.
- **Review and caveat:** Simons & Rensink 2005, "Change blindness: past, present, and future", *Trends Cogn Sci* 9(1):16–20, doi:10.1016/j.tics.2004.11.006 **V+** (full text). "The existence of change blindness does not on its own necessitate sparse representations." Detailed but volatile representations may exist and simply not be compared.

**(b) Status.** Highly robust and widely replicated (also B6 #36 in `research/04`). The over-reach to avoid: "you don't store any detail" or "the world is an illusion of richness". Simons & Rensink 2005 explicitly reject that inference.

**(c) Mechanism.** You notice a change only if attention is on the changed spot at the moment it changes, or if a motion or flash signal pulls attention there. A blank, a splash, a cut, or a change too slow to produce a motion signal removes that pull. Without it, nothing tells the brain to compare before and after. Thesis link: the brain assumes the world is stable and does not re-check what it has already "explained". Confidence: established for the attention part. What is or isn't stored is open.

**(d) Stimulus parameters**
- **Flicker (adapted for safety) [Inferred, from Rensink 1997 plus BT.1702]:**
  - A code-drawn scene (a cluttered desk or shelf, 20–30 objects). Change one **marginal-interest** object covering 2–4% of the frame: an item disappears, or changes colour (avoid red↔green) or position.
  - Timing: image **560 ms**, blank **120 ms** (Rensink notes that two 240-ms images separated by 80 ms act like one 560-ms image).
  - The blank is a uniform field at the scene's **mean luminance** (e.g. a mid-navy), which minimises the luminance step.
  - Flash spacing is then 680 ms, safely over the 334-ms limit. Rensink's original 320-ms spacing would **not** comply if the blank were bright and large.
  - Run 20–30 s, then reveal with a sun-yellow outline pulse (≤3/s).
- **Mudsplash alternative:** 4–6 dark blobs pop on for 150 ms at the moment of change, placed away from the change. No full-field flash. Good for viewers sensitive to flicker.
- **Slow change across the whole video ("did you notice?") [Inferred design; no study tested changes over minutes]:**
  - Choose one large, persistent set element that recurs between experiments (e.g. a wall panel behind Lobe, or a plant). Drift its hue over 6–8 minutes (e.g. teal #2FB8AC → violet #7A5CFF) at roughly constant luminance. That is ~0.3° of hue per second, far below any frame-to-frame visible step.
  - Never cut directly between two segments where the element sits in the same place at visibly different stages.
  - Reveal near the end with a split-screen of the first and last frame.
  - Long-duration predictions rest on two things: Simons et al. 2000 (12-s gradual changes often missed) and colour adaptation to large areas. Do **not** state a percentage; say "most people never notice".
  - **Conflict to raise with the owner:** the channel's style law fixes the stage colour (#0A0F24). Drift a set object, not the stage.

**(e) Numbers we may quote**
- "In one study, people took about 11 seconds on average to spot a change in a part of the scene nobody cares about, and sometimes more than 50 seconds." (Rensink et al. 1997, N = 10 per experiment.)
- "In one real-world study, only 7 of 15 people noticed that the stranger they were giving directions to had been swapped for a different person." (Simons & Levin 1998.)

**(f) Failure modes.**
- Viewers who know the trick scan systematically, and some find it fast. That is fine: frame it as "how long did it take you?".
- The gradual change fails if a cut juxtaposes stages, if the drifting item is the most salient thing on screen, or if viewers scrub through the video.
- Comments will spoil the gradual change for later viewers. Accept that.

**(g) Safety.** See the flash spacing above. The mudsplash version is lowest-risk.

---

## 6. Inattentional blindness, with an original abstract version for video

**(a) Original findings**
- Mack & Rock 1998, *Inattentional Blindness*, MIT Press **U** (book, no DOI).
- Simons & Chabris 1999, "Gorillas in our midst", *Perception* 28(9):1059–1074, doi:10.1068/p281059 **V+** (abstract). Noticing depends on similarity to the attended objects and on task difficulty. "About half" of observers missed the gorilla: this summary appears in Nartker et al. 2025 ("~50% in the case of the famous gorilla") **V+**.
- Most, Simons, Scholl, Jimenez, Clifford & Chabris 2001, "How not to be seen", *Psychological Science* 12(1):9–17, doi:10.1111/1467-9280.00303 **V+** (abstract and later summaries). Observers counted how often white (or black) shapes bounced off the edges of the display.
  - **"Nearly 30% of observers failed to notice a bright red cross move across the display, even though it had a unique color, luminance, shape, and motion trajectory and was visible for 5 s"** (abstract).
  - Experiment 2 (attend grey shapes), as reported in Ding et al. 2023:
    - Ignoring white: 12% noticed a white unexpected object; 75% noticed a black one.
    - Ignoring black: 88% noticed a white one; **0%** noticed a black one **V+** (quoted in Ding 2023).
- Most, Scholl, Clifford & Simons 2005, "What you see is what you set", *Psychological Review* 112(1):217–242, doi:10.1037/0033-295X.112.1.217 **V** (attentional-set theory).
- Wood & Simons 2017, *Collabra: Psychology* 3(1):27, doi:10.1525/collabra.90 **V** (selection is specific, suppression is not; the online code base for these tasks).
- Ding, Hults, Raja & Simons 2023, *Attention, Perception & Psychophysics* 85(7):2150–2169, doi:10.3758/s13414-023-02794-2 **V+** (full text). Online (Prolific), preregistered:
  - 4 attended + 4 ignored disks bouncing in a 666×546-px blue rectangle (#3F3FFF), speeds 54–108 px/s, 19-s trials, ~16–28 attended bounces.
  - Two normal trials, then a critical trial: a blue cross (#0066FF, near the background's luminance) entered after 6 s, moved along the horizontal midline and was visible for 10 s.
  - Noticing was only **41–54%** across conditions (Table 1).
- Nartker, Firestone, Egeth & Phillips 2025, "Sensitivity to visual features in inattentional blindness", *eLife* 13:RP100337, doi:10.7554/eLife.100337 **V+** (full text). About 25,000 online subjects.
  - In the Most/Wood & Simons-style bounce task: **57.3%** missed an unexpected black or white circle or triangle overall. The miss rate was **86.6%** when its colour matched the *ignored* squares, and **28.7%** when it matched the attended ones.
  - With >10,000 subjects counting white squares, a salient orange or green shape was missed by **28.4% / 29.6%**.
  - **Crucially, people who said "no" still guessed the object's colour and shape above chance** (63.6% correct on location in Exp. 1). The authors conclude that the yes/no question overestimates true blindness, because people are conservative reporters.
- Experts: Drew, Võ & Wolfe 2013, "The invisible gorilla strikes again", *Psychological Science* 24(9):1848–1853, doi:10.1177/0956797613479386 **V+** (full text via PMC).
  - **20 of 24 radiologists (83%)** missed a gorilla more than 48 times the size of an average nodule inserted into a lung CT.
  - Eye tracking showed **12 of the 20** who missed it looked directly at its location.
- Prior knowledge: Simons 2010, *i-Perception* 1(1):3–6, doi:10.1068/i0386 **V+** (abstract). People who knew about gorilla videos spotted the gorilla but "were slightly less likely to notice the other events". Knowing the trick does not make you better at noticing *other* unexpected things.

**(b) Status.**
- Robust as a behavioural phenomenon, with consistently large effects in dynamic displays.
- **Live controversy (2025):** whether non-noticers saw "nothing at all". Nartker et al. show residual, partly unconscious sensitivity.
- Safe wording: "you can miss things right in front of you — or at least fail to *report* them". Avoid "you literally didn't see it" as fact.

**(c) Mechanism.** Attention works like a filter set by what you are looking for ("attentional set"). Things that match what you are tracking get through. Things that match what you are deliberately ignoring are suppressed. Something new that nobody predicted often never reaches the level where you can report it. Thesis link: perception follows the brain's current task and expectations, not just the input. Confidence: the attentional-set account is established. Whether the object is unseen or seen and not remembered or reported is debated (Nartker 2025; "inattentional amnesia" is a long-standing alternative).

**(d) Original design for the video (abstract, no copied footage) [Inferred, built from Ding 2023, Most 2001 and Nartker 2025 parameters]**
- **Arena:** a rounded rectangle ≈60% W × 55% H on the ink-navy stage, with a slightly lighter navy fill (#141B3A) and a thin cyan (#3DDCFF) wall line.
- **Items:**
  - Attended: 4 **sun-yellow (#FFD23F)** discs, diameter ≈3.5% W.
  - Ignored: 4 **coral (#FF5A4E)** discs of the same size.
  - Straight diagonal paths, speeds 8–16% of the arena width per second (Ding's 54–108 px/s in a 666-px box), bounce at the walls, random depth order.
  - ~5 bounces per attended disc per trial gives 18–28 to count: hard enough.
- **Task (narrated):** "Count how many times the YELLOW dots hit the walls. Ignore the pink-red ones." Optional small central fixation dot.
- **Trials:**
  - Round 1, 17 s, then the answer on screen. Round 2, 17 s, answer again. This makes counting feel real and sets expectations.
  - Round 3 (critical): after ~6 s, **Lobe's silhouette in coral (matching the ignored set)**, or a coral cross ≈5% W, walks or glides along the horizontal midline, visible ~5–8 s.
  - Colour-matching the ignored set maximises the miss rate (0% noticing in Most 2001 Exp. 2 for that condition; 86.6% miss in Nartker Exp. 4). It also makes a funny reveal: Lobe was there all along.
- **Questions:**
  - First the count.
  - Then: "Did you see anything in round three that wasn't in rounds one and two?"
  - Then (Nartker-style): "If something did appear, guess: was it on the left or right? Round or spiky?" The reveal then shows many people guessed right without "seeing" it. This gives the 2025 twist ethically and accurately.
- **Reveal:** replay round 3 slowly with the intruder highlighted.
- **Order and spoilers:**
  - This must be the **first or second experiment**, before viewers learn to expect tricks.
  - Title, thumbnail, chapter names and description must not mention an unexpected object, a gorilla, or "did you notice".
  - YouTube chapters: name it neutrally ("Counting test").
- **Compression and screens:** flat discs, smooth motion at 60 fps, no problem. Small portrait screens put the whole arena near the centre of vision. That may raise noticing **[Inferred]**, but online studies on uncontrolled home screens still found large effects (Ding 2023; Nartker 2025).

**(e) Numbers we may quote (choose one or two)**
- "In one online study of more than 10,000 people counting bouncing squares, about 3 in 10 missed a bright orange or green shape crossing the screen." (Nartker 2025.)
- "When the surprise shape was the colour people were told to ignore, about 87% missed it." (Nartker 2025, Exp. 4.)
- "Even 20 of 24 radiologists missed a gorilla drawn into a lung scan — and most of those who missed it had looked right at it." (Drew 2013. "Most" = 12 of 20; safer: "many of them had looked right at it".)
- "People who said they saw nothing could still often guess its colour or shape better than chance." (Nartker 2025.)

**(f) Failure modes.**
- Viewers who don't count, or who are already suspicious, will notice. That is why the experiment goes early and has practice rounds.
- Viewers who know the gorilla clip: Simons 2010 suggests they are no better at noticing a *different* surprise.
- The audience cannot be measured, so the script must allow for both outcomes: "If you saw it, nice — most people in studies like this don't."

**(g) Safety.** None.

---

## 7. DRM false memory (the "sleep" list)

**(a) Original findings**
- Deese 1959, "On the prediction of occurrence of particular verbal intrusions in immediate recall", *J Exp Psych* 58(1):17–22, doi:10.1037/h0046671 **V**.
- Roediger & McDermott 1995, "Creating false memories: remembering words not presented in lists", *JEP: LMC* 21(4):803–814, doi:10.1037/0278-7393.21.4.803 **V+**. Numbers as summarised in Stadler et al. 1999, full text read:
  - **Exp. 1:** critical words were falsely recalled **40%** of the time.
  - On recognition, critical lures were called "old" **.84** of the time, vs **.86** for studied words. **.58** of critical lures got "sure old". Unrelated lures got **.02**.
  - **Exp. 2:** **55%** false recall. False alarms to critical items **.76** vs hits **.72**. "Remember" judgments **.48** (critical) vs **.49** (studied).
- **Norms and the exact list:** Stadler, Roediger & McDermott 1999, "Norms for word lists that create false memories", *Memory & Cognition* 27(3):494–500, doi:10.3758/BF03211543 **V+** (full text read).
  - N = 205 students. Lists recorded in a male voice at **1 word per 2 s**, 15 words in order of associative strength, 2 min of written recall after each list, recognition test at the end.
  - **SLEEP list (verbatim, in order): bed, rest, awake, tired, dream, wake, snooze, blanket, doze, slumber, snore, nap, peace, yawn, drowsy.**
  - Sleep list results:
    - False recall of "sleep" **61%**.
    - False recognition of "sleep" **80%**, vs **73%** mean recognition of the studied words tested from that list (positions 1, 8, 10).
    - Of those: "bed" (position 1) 93%, "blanket" (position 8) **58%**, "slumber" (position 10) **69%**.
  - Across all 36 lists, mean false recall was 40% and mean false recognition 66%.
- Review: Gallo 2010, "False memories and fantastic beliefs: 15 years of the DRM illusion", *Memory & Cognition* 38(7):833–848, doi:10.3758/MC.38.7.833 **V+** (abstract).
- Mechanism papers:
  - Roediger, Watson, McDermott & Gallo 2001, *Psychonomic Bulletin & Review* 8(3):385–407, doi:10.3758/BF03196177 **V** (activation-monitoring; backward associative strength predicts false recall).
  - Brainerd & Reyna 2002, "Fuzzy-trace theory and false memory", *Current Directions in Psychological Science* 11(5):164–169, doi:10.1111/1467-8721.00192 **V**.
- Delay: Toglia, Neuschatz & Goodwin 1999, *Memory* 7(2):233–256, doi:10.1080/741944069 **V+** (abstract). "The level of false memories was not affected by retention interval" (immediate, 1 week, 3 weeks), while recall of studied words declined.
- Modality: Smith & Hunt 1998, "Presentation modality affects false memory", *Psychonomic Bulletin & Review* 5(4):710–715, doi:10.3758/BF03208850 **V**. Widely reported direction: visual presentation gives less false memory than auditory, because the visual details help people reject the lure. The direction was not re-read here; confirm.
- Protocol: Pardilla-Delgado & Payne 2017, *J Visualized Experiments* (119):e54793, doi:10.3791/54793 **V**.

**(b) Status.** One of the most replicable effects in memory research. Rates vary a lot by list (10–65% false recall across lists in Stadler 1999). Sleep is among the strongest. Caution: do **not** generalise to recovered trauma memories, eyewitness testimony or therapy. Gallo 2010 explicitly calls for care in generalising.

**(c) Mechanism, plain words.** Hearing bed, rest, tired, dream... keeps activating the idea "sleep", maybe even the word itself. Later, memory gives you a strong sense of "sleep" having been there. Unless you can check the source ("did I *hear* it or *think* it?"), you accept it. Two leading accounts, both well supported and not mutually exclusive:
- Activation-monitoring: spreading activation plus a failure to monitor where it came from.
- Fuzzy-trace theory: memory keeps the gist, "it was about sleep", longer than the exact words.

Thesis link: memory, like perception, reconstructs the most likely past.

**(d) Best practice for the video [Inferred, built from the norms and protocol above]**
- **Encoding (~35 s), early in the video:**
  - Narrator reads the 15 words, one every ~2 s, in the order above, neutral tone, same voice as the rest of the video.
  - Say upfront: "Try to remember these words; I'll test you later."
  - Don't show the list as a block. Optional: one word on screen per beat, in captions only. Auditory-only should give the strongest effect; showing words is acceptable for muted viewers but may weaken it (Smith & Hunt 1998).
  - **The word "sleep" (and sleepy, asleep) must not appear anywhere before the test**: not in narration, captions, b-roll text, chapter names, title, description or Lobe's animations (no "Zzz").
  - Avoid other sleep cues: night scenes, moons, beds in the drawn scenes.
- **Delay:** the experiments in between (≈6–8 min) are an ideal filled delay. Toglia 1999 suggests false memory does not fade while true memory does.
- **Test (~40 s), recognition, one word at a time, ~3 s each:**
  - Narration: "Did you hear this word: yes or no? Keep score in your head."
  - Items: *bed* (studied), *carrot* (unrelated), **sleep** (critical lure), *slumber* (studied), *window* (unrelated), *blanket* (studied).
  - Optional "remember/know" probe on the lure: "Can you almost *hear* my voice saying it?"
- **Reveal:** "Bed, slumber and blanket were on the list. Carrot and window weren't. And 'sleep'... was never said."
  - Then the norm: "In one study, more people were sure they'd heard 'sleep' than 'blanket', which really was on the list."
- **Recall variant:** "Pause and write down every word you remember" increases effort but loses viewers. Recognition is better for video.

**(e) Numbers we may quote**
- "In one study of about a hundred students who heard this exact list, 61% wrote down 'sleep' when recalling it." (Stadler 1999; the sleep list was in one of two sets, of 95 and 110 subjects.)
- "80% later said they'd heard 'sleep' — more than said they'd heard 'blanket' (58%), which actually was on the list." (Stadler 1999.)
- "In the original experiments, people even said they could *remember* hearing the missing word about as often as real ones." (Roediger & McDermott 1995, Exp. 2.)

**(f) Failure modes.**
- Viewers who know DRM.
- Viewers who heard "sleep" from a cue in the video: audit the whole edit.
- Viewers who skipped ahead.
- Viewers who "test themselves" with the visual list still on screen.
- An over-dramatic reveal can feel like a gotcha. Keep it friendly ("this is your memory doing its job: keeping the gist").

**(g) Safety.** None. Avoid any clinical framing ("false memories in therapy", "repressed memories").

---

## 8. Blind spot (Mariotte, 1660s) and filling-in (Ramachandran)

**(a) Original findings**
- Mariotte & Pecquet 1668, "A new discovery touching vision", *Philosophical Transactions of the Royal Society* 3(35):668–671, doi:10.1098/rstl.1668.0015 **V**.
- Ramachandran 1992, "Blind spots", *Scientific American* 266(5):86–94, doi:10.1038/scientificamerican0592-86 **V**.
- Ramachandran & Gregory 1991, "Perceptual filling in of artificially induced scotomas in human vision", *Nature* 350:699–702, doi:10.1038/350699a0 **V+** (abstract). A 1.5° grey square on twinkling noise vanished after ~10 s of eccentric fixation; filling-in "probably involves creating an actual neural representation of the surround".
- Komatsu 2006, "The neural mechanisms of perceptual filling-in", *Nature Reviews Neuroscience* 7(3):220–231, doi:10.1038/nrn1869 **V**.
- Counterpoint: Durgin, Tripathy & Levi 1995, "On the filling in of the visual blind spot: some rules of thumb", *Perception* 24(7):827–840, doi:10.1068/p240827 **V+** (abstract). Many blind-spot effects are consistent with the region being "treated... as a region of reduced or absent information", similar to amodal completion behind an occluder.

**(b) Status.**
- The blind spot itself is anatomical fact: the optic disc has no photoreceptors.
- Location and size: about **12–15° temporal and ~1.5° below the horizontal, ~5.5° wide × 7.5° tall**. These are widely repeated textbook values, varying between individuals (secondary sources; I did not retrieve a primary measurement) **U**.
- That you don't notice it is fact.
- *How* the gap is filled (active "painting in" vs. simply not representing the absence) is **debated**: Ramachandran and Komatsu vs. Durgin et al.
- Wording: "your brain fills the gap with its best guess", **not** "your brain paints in the missing pixels".

**(c) Mechanism.** Each eye has a patch with no light sensors where the nerve leaves. You don't see a hole because:
- the other eye covers it;
- your brain treats the missing patch as "probably more of the same" as its surroundings: same colour, a line continuing straight through.

Thesis link: a pure best-guess case.

**(d) Geometry for a 16:9 video [Inferred, trigonometry]**
- **Right-eye test:** viewer closes the LEFT eye and looks at a cross on the LEFT. The target dot sits on the RIGHT, on the same horizontal line or slightly below it. Then a mirrored version for the other eye.
- If the cross and dot are separated by s, the dot falls on the blind-spot centre (~15°) at viewing distance **D ≈ s / tan 15° ≈ 3.7 s**.
- With **cross at x = 0.15 W and dot at x = 0.85 W (s = 0.70 W): D ≈ 2.6 W**.
- With a 5.5°-wide blind spot, the dot stays invisible from about **2.3 W to 3.0 W** (±15%). That is a forgiving range.

| Screen (full screen) | W | Distance where the dot vanishes |
|---|---|---|
| Phone landscape | 14 cm | ~32–42 cm (natural) |
| Laptop 14" | 31 cm | ~70–95 cm |
| Desktop 24" | 53 cm | ~1.2–1.6 m (lean back) |
| TV 55" | 122 cm | ~2.8–3.7 m (typical sofa) |
| Phone portrait | 6.8 cm | ~16–20 cm (too close for many eyes: tell viewers to go full screen) |

- **Universal instruction:** "Close your left eye. Look only at the cross. Slowly move closer or farther — at some point the dot vanishes. On a TV, try walking slowly toward or away from the screen."
- **Sizes:**
  - Dot diameter ≈ 5% W (≈1.1° at 2.6 W, well inside the blind spot).
  - Cross ≈ 4% W, high contrast.
  - Target: sun-yellow dot (#FFD23F) on the ink-navy stage.
- **Filling-in variants:**
  1. Put the dot on a large yellow panel spanning x = 0.7–1.0 W: when the dot "vanishes", the area looks uniformly yellow.
  2. A horizontal cyan bar running through the dot's location, with a gap where the dot was. Many people see the bar continuous (Ramachandran 1992). Durgin et al. show it depends on configuration, so say "for many people".
- **Compression:** trivial. Flat shapes, no motion.

**(e) Share.** Nearly everyone with two working eyes can find it. No percentage needed. Avoid medical asides (do **not** mention glaucoma, scotomas or "test your vision": that would be diagnosis-adjacent).

**(f) Failure modes.**
- Wrong eye closed, or looking at the dot instead of the cross: the most common failure. Show an animated pictogram of which eye.
- Viewer too close to focus (portrait phones, presbyopia).
- Tilting the head moves the blind spot off the line.
- Viewers who wear glasses: fine.

**(g) Safety.** None. Don't say anything implying a vision test.

---

## 9. Chronostasis (stopped-clock) and saccadic suppression

**(a) Original findings**
- Yarrow, Haggard, Heal, Brown & Rothwell 2001, "Illusory perceptions of space and time preserve cross-saccadic perceptual continuity", *Nature* 414:302–305, doi:10.1038/35104551 **V+** (full text, author version):
  - 30 subjects made 22° or 55° saccades to a counter. They judged the first digit as lasting as long as the 1-s digits that followed it when it had actually been on screen only **880 ms (22°) or 811 ms (55°)**.
  - The extra time matched the longer saccade duration (72 vs 139 ms).
  - Percepts were "extended backwards" to about 50 ms before eye-movement onset.
  - The illusion disappears if the target jumps during the saccade.
- Auditory version: Hodinott-Hill, Thilo, Cowey & Walsh 2002, "Auditory chronostasis: hanging on the telephone", *Current Biology* 12(20):1779–1781, doi:10.1016/S0960-9822(02)01219-8 **V**.
- Saccadic suppression:
  - Dodge 1900, "Visual perception during eye movement", *Psychological Review* 7(5):454–465, doi:10.1037/h0067215 **V**. The mirror observation is commonly attributed to Dodge; not re-checked **U**.
  - Bridgeman, Hendry & Stark 1975, "Failure to detect displacement of the visual world during saccadic eye movements", *Vision Research* 15(6):719–722, doi:10.1016/0042-6989(75)90290-4 **V**.
  - Burr, Morrone & Ross 1994, *Nature* 371:511–513, doi:10.1038/371511a0 **V** (suppression selective for the magnocellular, low-spatial-frequency luminance pathway).
  - Idrees, Baumann, Franke, Münch & Hafed 2020, "Perceptual saccadic suppression starts in the retina", *Nature Communications* 11:1977, doi:10.1038/s41467-020-15890-w **V+** (abstract). Visual-only mechanisms starting in the retina "can account for all perceptual properties of saccadic suppression" that they tested, with no motor-based suppression command required.

**(b) Status.**
- Chronostasis: replicated in several modalities, but the effect is **modest (~100–200 ms)** and needs a saccade timed to a tick.
- Saccadic suppression: robust. *Mechanism* debated (motor corollary discharge vs. visual masking from the retina onward; Idrees 2020 is a strong recent case for the visual account).

**(c) Mechanism.** During each eye jump (tens of milliseconds) the image smears. The brain suppresses that smear and stitches the views together. In chronostasis it seems to back-date the new view to cover the gap, so the first tick you land on seems to last too long.

**(d) Video feasibility**
- **Chronostasis is weak on video [Inferred]:**
  - The video cannot sync a tick to the viewer's saccade.
  - Screens give small saccades (≤25° on phones and TVs). The effect scales with saccade duration.
  - Only "sometimes" will viewers catch it.
  - If used: a large 1-Hz ticking seconds counter at one edge and a target at the other. "Look at the star, then jump your eyes to the clock: the first second often seems to hang."
- **Mirror demo (off-screen, very reliable):** "Look at your left eye in a mirror, then your right eye: you never see your eyes move."
  - Untested idea **[Inferred]**: a phone's front camera adds latency, so you *can* see your own eyes move on the screen. Test before scripting.

**(e) Numbers.** "In one study of 30 people, a digit that was on screen for about 0.8–0.9 s felt like a full second if it was the first thing they saw after moving their eyes." (Yarrow 2001.)

**(f) Failure modes.** Most viewers will not get chronostasis from a screen.

**(g) Safety.** None.

**Verdict:** not in the main set. Optional 15-s aside, or "try this later with a mirror".

---

## 10. Shepard tone and Risset glissando

**(a) Findings**
- Shepard 1964, "Circularity in judgments of relative pitch", *JASA* 36(12):2346–2353, doi:10.1121/1.1919362 **V** (abstract: tones arranged around a circle, each heard as higher than its counter-clockwise neighbour, a "complete breakdown of transitivity"). The detail "10 octave-spaced components" appears in secondary sources only **U**.
- Risset (late 1960s, continuous glissando) **U** (no verified primary).
- Related: Deutsch 1986, "A musical paradox", *Music Perception* 3(3):275–280, doi:10.2307/40285337 **V** (tritone paradox: listeners disagree whether a tritone pair goes up or down); Deutsch 1991, *Music Perception* 8(4):335–347, doi:10.2307/40285517 **V** (linked to language background).

**(b) Status.** Robust. Mechanism-level consensus: pitch has two parts, pitch class ("which note") and height ("how high"). Shepard tones remove height cues, so the auditory system judges each step by the nearest neighbour.

**(c) Mechanism, plain words.** Each tone is a stack of the same note in every octave, with the loudest in the middle. As the whole stack slides up, top notes fade out and new bottom notes fade in. Your brain hears each small step as "up" and never finds the reset. Best-guess link: with the usual height cue removed, the brain goes with the local, most likely direction.

**(d) Synthesis recipe [Inferred, standard construction]**
- Components f_k(t) = f_0 · 2^(k + x(t)), k = 0…9, with f_0 = 20 Hz (spanning ~20 Hz–20 kHz).
- Amplitude a_k = exp(−(log2(f_k / f_c))² / (2σ²)).
- **For phone speakers, centre f_c ≈ 800–1000 Hz, σ ≈ 1–1.2 octaves.** Small speakers lose most output below ~300–500 Hz, so a centre in their passband keeps 4–5 components audible **[Inferred; test on three phones and a TV]**.
- **Shepard scale:** x steps +1/12 every 0.35–0.5 s, looping after 12 steps.
- **Risset glissando:** x rises continuously at ~1 octave per 10–15 s.
- Integrate phase per component (no clicks). Wrap x modulo 1 by re-indexing k; the envelope makes that seamless.
- Mix at moderate loudness (around −20 LUFS integrated), with gentle fade in and out.
- **Phone speakers:** the loss of low partials acts like an extra fixed envelope, and the illusion should survive. Without a test, call this unverified.

**(e) Share.** No percentage found. "Most people hear it climbing forever."

**(f) Failure modes.** Very poor speakers or loudness normalisation can expose the wrap. Musically trained listeners sometimes notice the octave cycling.

**(g) Safety.** Avoid loud or long exposure. Rising endless tones can feel tense; keep it ≤20 s.

**Verdict:** a strong 20-s audio interlude. It fits the thesis ("ambiguous input, the brain picks a direction"). Optional seventh or eighth item.

---

## 11. Stroop effect

**(a) Findings**
- Stroop 1935, "Studies of interference in serial verbal reactions", *J Exp Psych* 18(6):643–662, doi:10.1037/h0054651 **V+** (full text via York Classics):
  - **Exp. 2 (100 students):** naming the ink colours of 100 incongruent colour words took **110.3 s** vs **63.3 s** for colour patches, "an increase of 74 percent" (47 s).
  - **Exp. 1 (70 students):** reading the words aloud was barely affected by the ink colour: +2.3 s, 5.6%, "not reliable".
- MacLeod 1991, "Half a century of research on the Stroop effect", *Psychological Bulletin* 109(2):163–203, doi:10.1037/0033-2909.109.2.163 **V**.
- Hedge, Powell & Sumner 2018, "The reliability paradox", *Behavior Research Methods* 50(3):1166–1186, doi:10.3758/s13428-017-0935-1 **V**: robust group effects like Stroop make poor measures of individual differences.

**(b) Status.** Among the most reliable effects in psychology at group level. It is **not** a valid self-test of attention, IQ or ADHD.

**(c) Mechanism.** Reading is so practised that it runs whether or not you want it to. When the word and ink disagree, the brain has to suppress the automatic answer. Thesis link (weak): the brain jumps to its most practised interpretation.

**(d) Stimulus.**
- 5×5 grid of colour words, Bricolage uppercase, letter height ≈6% H.
- Ink colours that work for colour-deficient viewers: yellow #FFD23F, blue #3D7BFF, white #F4F1EA, pink #FF5AC8. Avoid relying on red vs green.
- 20 s per grid: congruent, then incongruent.

**(e) Quote.** "In the original 1935 study, naming the ink colours took about 74% longer when the words named other colours."

**(f)** Viewers mumble or skip. Fine.

**(g)** None.

**Verdict:** robust, but off-thesis (automaticity, not perceptual inference) and very familiar. Leave it out of the core set.

---

## 12. The thesis and the commonly quoted numbers

### 12.1 The idea and its lineage (attributions)

- **Helmholtz**, *Handbuch der physiologischen Optik*, vol. 3 (1867; English: *Treatise on Physiological Optics*, 1925) **U**: perception as "unconscious inference" (*unbewusster Schluss*).
- **Gregory 1980**, "Perceptions as hypotheses", *Phil Trans R Soc B* 290(1038):181–197, doi:10.1098/rstb.1980.0090 **V**.
- **Rao & Ballard 1999**, "Predictive coding in the visual cortex", *Nature Neuroscience* 2(1):79–87, doi:10.1038/4580 **V**: a computational model in which feedback carries predictions and feedforward carries errors.
- **Friston 2005**, "A theory of cortical responses", *Phil Trans R Soc B* 360(1456):815–836, doi:10.1098/rstb.2005.1622 **V**; **Friston 2010**, "The free-energy principle: a unified brain theory?", *Nature Reviews Neuroscience* 11(2):127–138, doi:10.1038/nrn2787 **V**.
- **Clark 2013**, "Whatever next?", *Behavioral and Brain Sciences* 36(3):181–204, doi:10.1017/S0140525X12000477 **V**.
- **Kersten, Mamassian & Yuille 2004**, "Object perception as Bayesian inference", *Annual Review of Psychology* 55:271–304, doi:10.1146/annurev.psych.55.090902.142005 **V**.
- **"Controlled hallucination": correct attribution [V+, read in Clark 2016 *Surfing Uncertainty*, Oxford UP, ch. 1 note and ch. 6 note]:**
  - The dictum "perception is controlled hallucination" has been "variously attributed to Ramesh Jain, Rodolfo Llinás, and Max Clowes".
  - It "is also quoted by Rick Grush" (Grush 2004, *Behavioral and Brain Sciences* 27(3):377–396, doi:10.1017/S0140525X04000093 **V**).
  - **Anil Seth popularised it** (TED 2017; *Being You*, 2021 **U**) but **did not coin it**.
  - Related: Chris Frith (2007, *Making up the Mind*, p. 135, as quoted in Clark 2016): "our perceptions are fantasies that coincide with reality".
  - Safe narration: "Some scientists call perception a 'controlled hallucination'." Do not name a coiner.
- **Critique to respect:** Walsh, McGovern, Clark & O'Connell 2020, "Evaluating the neurophysiological evidence for predictive processing as a model of perception", *Annals of the NY Academy of Sciences* 1464(1):242–268, doi:10.1111/nyas.14321 **V**. The neural evidence for predictive *coding* specifically is mixed.
- **Thesis wording.**
  - Safe: "Your brain doesn't just record the world — it makes its best guess about what's out there, using what it expects." "Unconscious inference" is established.
  - "Predictive processing" is **one leading idea** about how the brain does it, not settled fact.
  - Avoid "scientists have proven that reality is a hallucination".

### 12.2 Numbers: verdicts and safe wording

| Claim as it circulates | Verdict | Safe wording | Source |
|---|---|---|---|
| "The eye sends ~1 million fibres to the brain" | **Safe** | "About a million nerve fibres connect each eye to the brain" | Pawar et al. 2024, *Eye* 38(12):2457–2471, doi:10.1038/s41433-024-03137-7 **V+** (meta-analysis mean **1.023 million**, ±~50% between people); Balazsi et al. 1984, *Am J Ophthalmol* 97(6):760–766, doi:10.1016/0002-9394(84)90509-9 **V** (≈1.24 million, n = 16; the number is from a search summary, not re-read) |
| "The eye sends ~10 Mbit/s (Koch et al. 2006)" | **Overstated if called "measured"** | "One estimate, scaled up from animal retinas, puts it at roughly the speed of an old office internet cable" | Koch et al. 2006, *Current Biology* 16(14):1428–1434, doi:10.1016/j.cub.2006.05.056 **V+** (abstract: **guinea pig**, ~10⁵ cells, ~875,000 bit/s; "with approximately 10⁶ ganglion cells, the human retina would transmit data at roughly the rate of an Ethernet connection"). The "10 million bits/s" figure is from the press release, not the paper |
| "Conscious processing runs at ~10 bits/s (Zheng & Meister)" | **Misattributed** ("conscious") | "One recent estimate says we *act on* information at only about 10 bits per second, while our senses take in vastly more" | Zheng & Meister 2025, *Neuron* 113(2):192–204, doi:10.1016/j.neuron.2024.11.008 **V+** (arXiv abstract: "information throughput of a human being is about 10 bits/s"; senses gather "no less than 1 gigabits/s"). A perspective, with only informal critiques so far: hedge it |
| "Visual processing lag ~80–100 ms" | **Roughly right; wording matters** | "It takes your brain on the order of a tenth of a second to turn light into a scene you recognise. In one study, people could tell whether a flashed photo had an animal in it with brain signals diverging by about 150 ms" | Thorpe, Fize & Marlot 1996, *Nature* 381:520–522, doi:10.1038/381520a0 **V+** (abstract); Schmolesky et al. 1998, *J Neurophysiol* 79(6):3272–3278, doi:10.1152/jn.1998.79.6.3272 **V** (macaque latencies: V1 first, then MT/FEF/V3; per-area numbers not re-read). "We live 80 ms in the past" is contested: flash-lag accounts disagree (Nijhawan 1994, *Nature* 370:256–257, doi:10.1038/370256b0 **V**; Eagleman & Sejnowski 2000, *Science* 287:2036–2038, doi:10.1126/science.287.5460.2036 **V**) |
| "Fovea covers ~1–2°, a thumbnail at arm's length" | **Safe** | "Your sharpest vision covers a patch about the size of your thumbnail held at arm's length" | O'Shea 1991, *Perception* 20(3):415–418, doi:10.1068/p200415 **V+** (abstract: thumb ≈2°, thumbnail ≈1.5°, n = 118). The fovea/foveola sizes themselves are textbook values **U** |
| "Eyes make ~3 saccades per second" | **Safe as approximate** | "Your eyes jump about three times a second" | Rayner 1998, *Psychological Bulletin* 124(3):372–422, doi:10.1037/0033-2909.124.3.372 **V** (fixations ~200–300 ms; reading ~225–250 ms per later citations; the table values were not re-read **U**) |
| "~40 minutes a day blind from saccadic suppression" | **Unsourced** | Avoid the number. If used, show the arithmetic as an estimate: "jumping three times a second, with each jump taking a few hundredths of a second, adds up to over an hour of 'edited-out' time per waking day". The exact figure depends on assumptions | No primary source found; the 40-min figure appears only in pop-science pages. Durations: Yarrow 2001 (72 ms for 22°, 139 ms for 55°) **V+** |
| "90% of what you see is memory / made up by the brain" | **Myth (no measurement exists)** | Don't use any percentage | — |
| "We use 10% of our brain" | **Debunked** | Don't use | `research/04` B6 #7 |
| "Feedback connections outnumber feedforward 10:1 in the LGN" | **Garbled** | "At the first relay on the way from eye to cortex, only around 5–10% of the connections onto the relay cells come from the eyes; the rest come from the brain itself and local circuits — though the eye's few connections are the strongest drivers" | Sherman & Guillery 2002, *Phil Trans R Soc B* 357(1428):1695–1708, doi:10.1098/rstb.2002.1161 **V+** (abstract: "Only 5-10% of the input to geniculate relay cells derives from the retina, which is the driving input"); Van Horn, Erişir & Sherman 2000, *J Comp Neurol* 416(4):509–520, doi:10.1002/(SICI)1096-9861(20000124)416:4<509::AID-CNE7>3.0.CO;2-H **V+** (abstract, **cat**: onto relay cells, retinal 7.1%, local inhibitory 30.9%, cortical + brainstem 62.0%). The "10:1" is roughly non-retinal vs retinal *synapses* in cat (≈13:1), not cortical feedback vs feedforward *fibres*. Cortical feedback alone is a minority share |
| "11 million bits/s in, 40–50 bits/s conscious" (Zimmermann / Nørretranders) | **Old, loosely sourced** | Don't use. If a contrast is needed, use Zheng & Meister with hedging | U |

---

## 13. Recommendation: the strongest, most reliable set and order

Criteria: works for most viewers on most screens; little dependence on eye fixation discipline; clear visceral moment; honest mechanism tied to the "best guess" thesis; safe; no spoiler conflicts.

**Fit with `longform/CLAUDE.md`:**
- The first video's title promise is "This Video Will Plant a False Memory in Your Brain". **DRM (§7) is therefore the spine.** It is planted in the first minute, with an open loop ("by the end, you'll remember something that never happened"), and pays off at the end.
- The title already says "false memory". That is fine, but the word "sleep" and any sleep imagery must still never appear before the test.
- With no burned-in word captions, the list is heard, and at most each word appears as a single key-phrase card.
- All the coordinates in this report fit the 16:9 safe area (x 96–1824, y 72–936). For example, the blind-spot cross at x≈288 px and dot at x≈1632 px.

**Core seven, in this order (~10 min):**

1. **Cold open: lightness/shadow (§1), ~60–75 s.** Frame 0: the drawn checkerboard with "A" and "B". Universal, instant, perfect thesis statement: "Your brain doesn't show you the light, it shows you its best guess." Optional 10-s White's or Munker-White follow-up.
2. **DRM encoding (§7), ~35 s.** "Remember these 15 words." Plant it early for the longest filled delay.
3. **Inattentional blindness, original bouncing-dot version (§6), ~100 s.** Must come while viewers are naive: two practice rounds, then Lobe walks through. Then the 2025 twist ("you guessed its shape anyway").
4. **Colour afterimage on a grey scene (§3), ~75 s.** The first "stare" demo; adaptation story. Most reliable "wow" after the open.
5. **Blind spot and filling-in (§8), ~90 s.** A physical, interactive break from staring. Works on every screen if viewers move closer or farther. Strongest literal "the brain fills in its guess".
6. **Change blindness, flicker or mudsplash (§5), ~60 s.** Primes the idea that changes you don't attend to don't register.
7. **Motion aftereffect (§4), ~75 s.** Late, visceral, works for nearly everyone. Spaced well apart from the afterimage so adaptation demos don't run back to back.

**Then the finale (~60–80 s):**
- **DRM test**: "sleep" was never said.
- **Reveal of the slow change across the whole video** (§5): split-screen, first vs last frame.
- Wrap the thesis, and loop back to the opening board.

**Optional extras if time allows:**
- The Shepard/Risset tone (§10) as a 20-s audio palate-cleanser between 5 and 6.
- The lilac chaser (§2) as a bonus after the motion aftereffect.

**Leave out of the core set:**
- Chronostasis: too weak on screens.
- Saccadic suppression: needs a mirror; mention as homework.
- Stroop: off-thesis and over-familiar.

**Ordering logic [Inferred]:**
- IB and DRM need naive viewers, and the gradual change needs inattentive ones, so they come first or are woven through.
- Adaptation demos are separated.
- The most physical demo sits mid-video, where retention dips.
- The two memory and attention "gotchas" pay off together at the end, which supports the loop back to the start.

**Spoiler hygiene for title, thumbnail, chapters and description:**
- Never mention "sleep", an unexpected object, "gorilla", or "something changes".
- Chapter names neutral ("Counting test", "Word list").

---

## 14. Claims to avoid (and what to say instead)

1. "Your brain *hallucinates* reality." Say instead: "some scientists call perception a 'controlled hallucination'; the idea is that your brain's predictions shape what you see."
2. Attributing "controlled hallucination" to Anil Seth as coiner. He popularised it; the origin is uncertain (Clowes, Llinás or Jain).
3. "Predictive coding is proven." Say "one leading idea" (Walsh et al. 2020).
4. "Change blindness proves you store no detail" (rejected by Simons & Rensink 2005).
5. "You literally didn't see the gorilla / the dot." Say "you didn't notice it — though studies suggest part of you may have" (Nartker 2025).
6. "Afterimages are the opposite colour because of opponent neurons." Say "staring tires the colour receptors; you see what's missing" (Zaidi 2012; Witzel 2025).
7. "Neurons get tired" as literal fact for the motion aftereffect. Prefer "adapt" or "turn down their sensitivity".
8. "Microsaccades are why you can see at all." Say "tiny eye movements help keep the image from fading" (debate: Collewijn & Kowler 2008).
9. "Your brain paints in your blind spot." Say "fills the gap with its best guess" (debate: Durgin et al. 1995).
10. "The eye sends 10 megabits per second" stated as a measurement. It is an extrapolation from guinea pig retina.
11. "Your conscious mind processes 10 bits per second." The paper is about behavioural throughput, and it is a perspective piece.
12. "We're blind for 40 minutes a day." No primary source.
13. "90% of vision is memory/prediction"; "we use 10% of our brain"; "11 million bits vs 40 bits". No basis or debunked.
14. "Feedback outnumbers feedforward ten to one." Use the 5–10% retinal-input wording instead.
15. Any DRM link to recovered memories, therapy, trauma or eyewitness reliability. Also: Stroop as an attention or ADHD self-test; the blind-spot demo as a vision test; mentions of glaucoma or other conditions.
16. Exact durations ("the afterimage lasts 10 seconds", "the aftereffect lasts 15 seconds") without a matching source. Say "a few seconds".
17. Copying third-party stimuli: Adelson's image, Sadowski's castle, the gorilla footage, Bach's lilac chaser GIF. Build original drawings; the effects themselves are not owned.

---

## 15. Citation list (all in one place)

V = metadata matched on Crossref; V+ = also content checked; U = not re-checked.

| # | Citation | DOI | Mark |
|---|---|---|---|
| 1 | Adelson 1993, *Science* 262:2042–2044 | 10.1126/science.8266102 | V |
| 2 | White 1979, *Perception* 8:413–416 | 10.1068/p080413 | V |
| 3 | Anderson 1997, *Perception* 26:419–453 | 10.1068/p260419 | V |
| 4 | Gilchrist et al. 1999, *Psych Rev* 106:795–834 | 10.1037/0033-295X.106.4.795 | V |
| 5 | Purves et al. 2004, *Psych Rev* 111:142–158 | 10.1037/0033-295X.111.1.142 | V |
| 6 | Blakeslee & McCourt 1999, *Vision Res* 39:4361–4377 | 10.1016/S0042-6989(99)00119-4 | V |
| 7 | Lafer-Sousa et al. 2015, *Curr Biol* 25:R545–R546 | 10.1016/j.cub.2015.04.053 | V+ |
| 8 | Wallisch 2017, *J Vision* 17(4):5 | 10.1167/17.4.5 | V |
| 9 | Martinez-Conde et al. 2006, *Neuron* 49:297–305 | 10.1016/j.neuron.2005.11.033 | V+ |
| 10 | McCamy et al. 2012, *J Neurosci* 32:9194–9204 | 10.1523/JNEUROSCI.0515-12.2012 | V |
| 11 | Collewijn & Kowler 2008, *J Vision* 8(14):20 | 10.1167/8.14.20 | V |
| 12 | Simons et al. 2006, *J Vision* 6(10):9 | 10.1167/6.10.9 | V |
| 13 | Bonneh et al. 2014, *PLoS ONE* 9:e92894 | 10.1371/journal.pone.0092894 | V+ |
| 14 | Hurvich & Jameson 1957, *Psych Rev* 64:384–404 | 10.1037/h0041403 | V |
| 15 | Zaidi et al. 2012, *Curr Biol* 22:220–224 | 10.1016/j.cub.2011.12.021 | V+ |
| 16 | Shimojo et al. 2001, *Science* 293:1677–1680 | 10.1126/science.1060161 | V+ |
| 17 | van Lier et al. 2009, *Curr Biol* 19:R323–R324 | 10.1016/j.cub.2009.03.010 | V |
| 18 | Witzel 2025, *Commun Psychol* 3:154 | 10.1038/s44271-025-00331-5 | V+ |
| 19 | Addams 1834, *Phil Mag* 5:373–374 | 10.1080/14786443408648481 | V |
| 20 | Anstis, Verstraten & Mather 1998, *TiCS* 2:111–117 | 10.1016/S1364-6613(98)01142-5 | V |
| 21 | Mather et al. 2008, *TiCS* 12:481–487 | 10.1016/j.tics.2008.09.002 | V+ |
| 22 | Kohn & Movshon 2003, *Neuron* 39:681–691 | 10.1016/S0896-6273(03)00438-0 | V |
| 23 | Tootell et al. 1995, *Nature* 375:139–141 | 10.1038/375139a0 | V |
| 24 | Huk, Ress & Heeger 2001, *Neuron* 32:161–172 | 10.1016/S0896-6273(01)00452-4 | V+ |
| 25 | Hershenson 1989, *Percept Psychophys* 45:251–257 | 10.3758/BF03210704 | V+ |
| 26 | Thompson & Wright 1994, *Perception* 23:1233–1240 | 10.1068/p231233 | V+ |
| 27 | Thompson & Movshon 1978, *Perception* 7:65–73 | 10.1068/p070065 | V |
| 28 | Keshavarz et al. 2015, *Front Psychol* 6:472 | 10.3389/fpsyg.2015.00472 | V |
| 29 | Rensink, O'Regan & Clark 1997, *Psych Sci* 8:368–373 | 10.1111/j.1467-9280.1997.tb00427.x | V+ |
| 30 | O'Regan, Rensink & Clark 1999, *Nature* 398:34 | 10.1038/17953 | V |
| 31 | Simons & Levin 1998, *PB&R* 5:644–649 | 10.3758/BF03208840 | V+ |
| 32 | Levin & Simons 1997, *PB&R* 4:501–506 | 10.3758/BF03214339 | V |
| 33 | Simons, Franconeri & Reimer 2000, *Perception* 29:1143–1154 | 10.1068/p3104 | V+ (abstract) |
| 34 | Simons & Rensink 2005, *TiCS* 9:16–20 | 10.1016/j.tics.2004.11.006 | V+ |
| 35 | Simons & Chabris 1999, *Perception* 28:1059–1074 | 10.1068/p281059 | V+ |
| 36 | Most et al. 2001, *Psych Sci* 12:9–17 | 10.1111/1467-9280.00303 | V+ |
| 37 | Most et al. 2005, *Psych Rev* 112:217–242 | 10.1037/0033-295X.112.1.217 | V |
| 38 | Wood & Simons 2017, *Collabra* 3(1) | 10.1525/collabra.90 | V |
| 39 | Ding et al. 2023, *Atten Percept Psychophys* 85:2150–2169 | 10.3758/s13414-023-02794-2 | V+ |
| 40 | Nartker et al. 2025, *eLife* 13:RP100337 | 10.7554/eLife.100337 | V+ |
| 41 | Drew, Võ & Wolfe 2013, *Psych Sci* 24:1848–1853 | 10.1177/0956797613479386 | V+ |
| 42 | Simons 2010, *i-Perception* 1:3–6 | 10.1068/i0386 | V+ |
| 43 | Deese 1959, *JEP* 58:17–22 | 10.1037/h0046671 | V |
| 44 | Roediger & McDermott 1995, *JEP:LMC* 21:803–814 | 10.1037/0278-7393.21.4.803 | V+ (via #45) |
| 45 | Stadler, Roediger & McDermott 1999, *Mem Cogn* 27:494–500 | 10.3758/BF03211543 | V+ |
| 46 | Gallo 2010, *Mem Cogn* 38:833–848 | 10.3758/MC.38.7.833 | V+ |
| 47 | Roediger, Watson, McDermott & Gallo 2001, *PB&R* 8:385–407 | 10.3758/BF03196177 | V |
| 48 | Brainerd & Reyna 2002, *Curr Dir Psych Sci* 11:164–169 | 10.1111/1467-8721.00192 | V |
| 49 | Toglia, Neuschatz & Goodwin 1999, *Memory* 7:233–256 | 10.1080/741944069 | V+ |
| 50 | Smith & Hunt 1998, *PB&R* 5:710–715 | 10.3758/BF03208850 | V (direction U) |
| 51 | Pardilla-Delgado & Payne 2017, *JoVE* (119) | 10.3791/54793 | V |
| 52 | Mariotte & Pecquet 1668, *Phil Trans* 3:668–671 | 10.1098/rstl.1668.0015 | V |
| 53 | Ramachandran 1992, *Sci Am* 266(5):86–94 | 10.1038/scientificamerican0592-86 | V |
| 54 | Ramachandran & Gregory 1991, *Nature* 350:699–702 | 10.1038/350699a0 | V+ |
| 55 | Komatsu 2006, *Nat Rev Neurosci* 7:220–231 | 10.1038/nrn1869 | V |
| 56 | Durgin, Tripathy & Levi 1995, *Perception* 24:827–840 | 10.1068/p240827 | V+ |
| 57 | Yarrow et al. 2001, *Nature* 414:302–305 | 10.1038/35104551 | V+ |
| 58 | Hodinott-Hill et al. 2002, *Curr Biol* 12:1779–1781 | 10.1016/S0960-9822(02)01219-8 | V |
| 59 | Dodge 1900, *Psych Rev* 7:454–465 | 10.1037/h0067215 | V (mirror attribution U) |
| 60 | Bridgeman, Hendry & Stark 1975, *Vision Res* 15:719–722 | 10.1016/0042-6989(75)90290-4 | V |
| 61 | Burr, Morrone & Ross 1994, *Nature* 371:511–513 | 10.1038/371511a0 | V |
| 62 | Idrees et al. 2020, *Nat Commun* 11:1977 | 10.1038/s41467-020-15890-w | V+ |
| 63 | Shepard 1964, *JASA* 36:2346–2353 | 10.1121/1.1919362 | V |
| 64 | Deutsch 1986, *Music Percept* 3:275–280 | 10.2307/40285337 | V |
| 65 | Deutsch 1991, *Music Percept* 8:335–347 | 10.2307/40285517 | V |
| 66 | Stroop 1935, *JEP* 18:643–662 | 10.1037/h0054651 | V+ |
| 67 | MacLeod 1991, *Psych Bull* 109:163–203 | 10.1037/0033-2909.109.2.163 | V |
| 68 | Hedge, Powell & Sumner 2018, *Behav Res Methods* 50:1166–1186 | 10.3758/s13428-017-0935-1 | V |
| 69 | Gregory 1980, *Phil Trans R Soc B* 290:181–197 | 10.1098/rstb.1980.0090 | V |
| 70 | Rao & Ballard 1999, *Nat Neurosci* 2:79–87 | 10.1038/4580 | V |
| 71 | Friston 2005, *Phil Trans R Soc B* 360:815–836 | 10.1098/rstb.2005.1622 | V |
| 72 | Friston 2010, *Nat Rev Neurosci* 11:127–138 | 10.1038/nrn2787 | V |
| 73 | Clark 2013, *BBS* 36:181–204 | 10.1017/S0140525X12000477 | V |
| 74 | Grush 2004, *BBS* 27:377–396 | 10.1017/S0140525X04000093 | V |
| 75 | Kersten, Mamassian & Yuille 2004, *Annu Rev Psychol* 55:271–304 | 10.1146/annurev.psych.55.090902.142005 | V |
| 76 | Walsh et al. 2020, *Ann NY Acad Sci* 1464:242–268 | 10.1111/nyas.14321 | V |
| 77 | Koch et al. 2006, *Curr Biol* 16:1428–1434 | 10.1016/j.cub.2006.05.056 | V+ |
| 78 | Zheng & Meister 2025, *Neuron* 113:192–204 | 10.1016/j.neuron.2024.11.008 | V+ |
| 79 | Thorpe, Fize & Marlot 1996, *Nature* 381:520–522 | 10.1038/381520a0 | V+ |
| 80 | Schmolesky et al. 1998, *J Neurophysiol* 79:3272–3278 | 10.1152/jn.1998.79.6.3272 | V+ (abstract; no numbers) |
| 81 | Nijhawan 1994, *Nature* 370:256–257 | 10.1038/370256b0 | V |
| 82 | Eagleman & Sejnowski 2000, *Science* 287:2036–2038 | 10.1126/science.287.5460.2036 | V |
| 83 | O'Shea 1991, *Perception* 20:415–418 | 10.1068/p200415 | V+ |
| 84 | Rayner 1998, *Psych Bull* 124:372–422 | 10.1037/0033-2909.124.3.372 | V (table values U) |
| 85 | Pawar et al. 2024, *Eye* 38:2457–2471 | 10.1038/s41433-024-03137-7 | V+ |
| 86 | Balazsi et al. 1984, *Am J Ophthalmol* 97:760–766 | 10.1016/0002-9394(84)90509-9 | V |
| 87 | Sherman & Guillery 2002, *Phil Trans R Soc B* 357:1695–1708 | 10.1098/rstb.2002.1161 | V+ |
| 88 | Van Horn, Erişir & Sherman 2000, *J Comp Neurol* 416:509–520 | 10.1002/(SICI)1096-9861(20000124)416:4<509::AID-CNE7>3.0.CO;2-H | V+ |
| 89 | Birch 2012, *JOSA A* 29:313–320 | 10.1364/JOSAA.29.000313 | V |
| 90 | ITU-R BT.1702-3 (11/2023) | — (itu.int) | V+ |
| 91 | Clark 2016, *Surfing Uncertainty*, Oxford UP | — (book) | V+ (attribution notes read) |
| — | Helmholtz 1867; Troxler 1804; Mack & Rock 1998; Adelson 2000 chapter; Seth 2021 *Being You*; Frith 2007 | — | U |
| — | Non-academic stimulus sources: MIT checker-shadow page; michaelbach.de lilac chaser; johnsadowski.com castle | — | cite as demo origin only |
