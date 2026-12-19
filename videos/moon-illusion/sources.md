# Sources — the moon illusion

Format: why-you. Status: the illusion itself is robust (measured for centuries; Kaufman & Rock measured it with an adjustable comparison moon); the explanation is still debated, so the mechanism is introduced as "one leading idea" (the apparent-distance theory: the sky is seen as a flattened dome, the horizon as farther away, so an image of the same size there is judged larger). Written from what was known at build time (automatic flow, owner 2026-12-05: no web verification).

| Claim (as worded in the script) | Source | DOI | Status | Checked |
|---|---|---|---|---|
| "Your brain fakes the giant moon on the horizon." (the moon near the horizon looks much larger than high in the sky, although its image is the same size) | Kaufman, L., & Rock, I. (1962). The moon illusion, I. *Science*, 136(3520), 953–961. | 10.1126/science.136.3520.953 | robust | From the idea card and known literature (automatic flow). |
| "Which moon is bigger? The low one, right? They're the exact same size." (the two moons on screen are drawn with the same radius; the low one sits among small distant houses and trees) | Drawn in the video (same radius in `scene.js`). | n/a | on-screen demonstration | as built |
| "The real moon works the same way. In your eye, it never grows. If anything, the rising moon is slightly smaller." (the moon's angular size is about 0.5 degrees at any elevation; at the horizon the observer is about one Earth radius farther from it, so its image is about 1.5 percent smaller) | Kaufman, L., & Kaufman, J. H. (2000). Explaining the moon illusion. *PNAS*, 97(1), 500–505. | 10.1073/pnas.97.1.500 | robust (geometry) | From known literature (automatic flow). |
| "It's called the moon illusion." | Kaufman & Rock (1962), as above. | 10.1126/science.136.3520.953 | name in use | as above |
| "One leading idea: your brain sees the sky as a flattened bowl. Overhead feels close. The horizon feels far away. Same size in your eye, but farther away? Then it must be huge. So your brain inflates it." (apparent-distance theory: the horizon sky is registered as farther than the zenith sky, and size-distance scaling enlarges the horizon moon) | Kaufman & Rock (1962); Kaufman & Kaufman (2000), as above. | 10.1073/pnas.97.1.500 | leading explanation, still debated (hedged in the script) | as above |
| "In one experiment, people saw the horizon moon with the ground hidden. The giant moon shrank." (viewing the horizon moon with the terrain masked greatly reduced the illusion) | Rock, I., & Kaufman, L. (1962). The moon illusion, II. *Science*, 136(3521), 1023–1031. Kaufman & Rock (1962), as above. | 10.1126/science.136.3521.1023 | robust (terrain effect replicated) | as above |

Notes
- Nothing about health or advice. "Fakes" in the hook is the "almost true" reading of the finding: the moon's image does not change; the enlargement is the brain's (`docs/SCRIPT_GUIDE.md`, "Aggressive hooks").
- The on-screen test uses size contrast (tiny houses and trees) and converging road lines, which make the low moon look bigger on a flat screen; the script then says the real moon does the same thing in the sky.
