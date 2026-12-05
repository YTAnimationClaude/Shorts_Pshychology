# Sources — checker shadow illusion

Format: try-it. Status of the effect: a robust, widely reproduced demonstration of lightness constancy (Adelson, 1995). The two squares are drawn with the exact same fill in this video, so the "same gray" claim is true of the frames themselves. The explanation (the visual system discounts the shadow to estimate the surface's reflectance) is the standard account; the details of how it is computed are still argued over, so the script describes it plainly and makes no numeric claim.

| Claim (as worded in the script) | Source | DOI | Status | Checked |
|---|---|---|---|---|
| "Look at square A. Now look at square B. Which one is darker? For most people, it's A." / "It's the checker shadow illusion, by vision scientist Edward Adelson." (the checker shadow display, published by Adelson at MIT in 1995; the square in the light looks much darker than the identical square in the shadow) | Adelson, E. H. (2000). Lightness perception and lightness illusions. In M. Gazzaniga (Ed.), *The New Cognitive Neurosciences* (2nd ed., pp. 339–351). MIT Press. | — (book chapter, no DOI) | robust | Written from the channel's knowledge (automatic flow, no web verification). |
| "Here's a strip of A's exact gray. Slide it over to B. ... Same gray. Pixel for pixel." | The video's own frames: squares A and B and the strip share one fill value in `scene.js` (`SAME`). | — | true by construction | — |
| "Your brain isn't measuring the light that reaches your eye. It spots the shadow, and takes it out." (perceived lightness depends on the interpretation of illumination and context, not on the local luminance alone) | Adelson, E. H. (1993). Perceptual organization and the judgment of brightness. *Science*, 262(5142), 2042–2044. | 10.1126/science.8266102 | robust | as above |
| "A gray square in shadow? It must be a light square underneath. So that's what you see." (the visual system estimates surface reflectance by discounting the illumination) | Gilchrist, A., Kossyfidis, C., Bonato, F., Agostini, T., Cataliotti, J., Li, X., Spehar, B., Annan, V., & Economou, E. (1999). An anchoring theory of lightness perception. *Psychological Review*, 106(4), 795–834. | 10.1037/0033-295X.106.4.795 | supported (one of several models) | as above |
| "It's the same trick that keeps white paper looking white, in sunlight or by a lamp." (lightness constancy: surfaces keep their perceived lightness across large changes in illumination) | Kingdom, F. A. A. (2011). Lightness, brightness and transparency: A quarter century of new ideas, captivating demonstrations and unrelenting controversy. *Vision Research*, 51(7), 652–673. | 10.1016/j.visres.2010.09.012 | robust (review) | as above |
| "You don't see light. You see surfaces." (the takeaway: perceived lightness tracks the estimated surface, not the raw light) | Kingdom (2011) and Gilchrist et al. (1999), as above. | 10.1016/j.visres.2010.09.012 | supported (simplified takeaway) | as above |

Notes

- Hedged: "for most people". The effect is strong on almost any screen; it can weaken if the phone's brightness changes mid-video or the screen is tilted.
- No flicker is used. All graphics were drawn for this video in the channel's flat style (a checkerboard, a blue cylinder and its soft shadow); the layout follows the idea of Adelson's display without copying its artwork.
