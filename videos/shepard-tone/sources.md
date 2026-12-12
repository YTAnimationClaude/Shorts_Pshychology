# Sources — Shepard tone

Format: try-it. Status of the effect: robust auditory demonstration, reproduced for sixty years (B7-type demo: the viewer hears it for themselves). Written from what the automatic build knows (owner, 2026-12-05: no fact-checking in the automatic flow).

| Claim (as worded in the script) | Source | DOI | Status | Checked |
|---|---|---|---|---|
| "Your ears will hear this note climb and never top out." / "It never got any higher." (a cycle of Shepard tones is heard as rising step after step although the sequence repeats every 12 steps) | Shepard, R. N. (1964). Circularity in judgments of relative pitch. *Journal of the Acoustical Society of America*, 36(12), 2346–2353. | 10.1121/1.1919362 | robust | Automatic flow: written from the build's knowledge, not re-verified. |
| "And here's the thirteenth. The exact same sound." (step 12 of the sequence is physically identical to step 0) | Synthesis in `tools/sfx.py` (`shepard`): only the pitch class changes; step 12 = step 0 sample for sample. | — | by construction | Checked in the build: steps 0 and 12 have identical samples. |
| "It's called the Shepard tone." "Every step is one note played in every octave at once." "As it rises, the highest notes fade out, and new low ones quietly fade in." (octave-spaced partials under a fixed bell-shaped loudness envelope) | Shepard (1964), as above. | 10.1121/1.1919362 | robust | as above |
| "Your brain hears the closest way to the next note, and that's always up." (listeners judge the direction of a step by the shorter way round the circle of pitch classes; the effect holds for other complex tones too) | Shepard (1964), as above; Burns, E. M. (1981). Circularity in relative pitch judgments for inharmonic complex tones: The Shepard demonstration revisited, again. *Perception & Psychophysics*, 30(5), 467–472. | 10.3758/BF03204843 | robust (proximity principle) | Automatic flow: written from the build's knowledge, not re-verified. |
| Background: with ambiguous steps (half an octave apart) listeners disagree on the direction, which shows the judgment is made by the brain, not by the sound | Deutsch, D. (1986). A musical paradox. *Music Perception*, 3(3), 275–280. | 10.2307/40285337 | robust | Not said in the video; context only. |

Notes

- The tone is synthesised for this video (`shepard` in `tools/sfx.py`): partials one octave apart from 27.5 Hz up, under a Gaussian loudness envelope over log-frequency centred near 520 Hz (1 octave standard deviation). Nothing licensed.
- The music bed is switched off while the tone plays (`"music": "off"` on those beats) so no other pitch competes with it.
- No flicker: the stair moves one step about twice a second, nothing flashes.
