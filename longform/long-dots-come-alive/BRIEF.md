# Brief: "Optical Illusion: These 12 Dots Become a Person" (slug `long-dots-come-alive`)

Written by the build session, which also wrote every chapter (no chapter-writer subagents since 2026-12-19). All commands from `longform/` with `LF_VIDEO=long-dots-come-alive`. Narration: `script.json` (built by `mkscript.py`); every visual is timed from cues.

## The video in one paragraph
Lobe (the narrator, "I") shows the viewer that the brain builds people, causes and minds out of motion. Six tests: (1) a frontal point-light walker, toward or away (depth-ambiguous by construction; most see "toward"); (2) a happy and a sad walker; (3) a walker hidden in a cloud of dots that copy its joint motions, upright then upside down; (4) a launching display with no pause (a push) and with a 0.5 s pause (two movements); (5) our own 24 s film of two triangles, a circle and a box with a door (modelled on Heider & Simmel, never their film); (6) the wolfpack: darts moving at random but pointing at a disc, then pointing sideways. Studies narrated without sample sizes except Heider & Simmel's 33 of 34. Open loop: a 7 s scene in chapter 1 (a triangle slides in, Lobe jumps back and hides behind a rectangle, peeks out); in the last chapter the same tracks are replayed with Lobe drawn as a plain coral circle with two paper dots: the viewer still reads fear, hiding and peeking. The ending echoes frame 0 (twelve frozen dots that walk again, the frame-0 headline).

## Stimuli (all in `chapters/lib/`)
- **Walker** (`walker.js`): 12 points (head, 2 shoulders, 2 elbows, 2 wrists, pelvis, 2 knees, 2 ankles), a procedural gait (hip and knee angle curves, arm swing against the same-side leg, the lower ankle kept on the ground, lateral sway), walking in place. Orthographic projection: `yaw 28` for the 3/4 view (both sides visible), `yaw 90` for the frontal view (no depth coordinate drawn, so toward and away give identical pictures). Styles: normal 0.95 Hz; happy 1.15 Hz, wide arm swing, extra bounce; sad 0.62 Hz, small swing, forward lean, head lowered. Dots: paper, radius 9–12 px with a soft glow.
- **Cloud** (`makeCloud`): 44 mask dots, each copying one joint's motion around its mean at a random place with its own phase (Cutting-style mask), plus the walker; the inverted version flips every dot about the box's middle.
- **Scramble** (c3 u5): each walker dot moved to a random place, keeping its own motion; it returns on "whole pattern".
- **Hen** (`henPose`): 11 dots, side view, head hold-and-thrust, legs alternating; its "random" version keeps each dot's motion at random places.
- **Launching** (c4): discs r 70, constant speed, 0.75 s each; pause 0 (launch1, the p2 replay) and 0.5 s (launch2); Michotte demo in p4 uses 0 then 0.09 s.
- **Film** (c5): keyframed Catmull-Rom tracks for the big triangle (paper), small triangle (sun) and circle (cyan); a box with a cyan door that opens 4.3–10.9 s and 14.5–16.6 s; the box shakes when the big triangle hits it (18.6, 20.5, 21.5, 22.5 s).
- **Wolfpack** (c5 w1–w3): 9 paper darts (triangles, 74 px) on smooth random paths (sums of sines), the sun disc on a Lissajous path; darts point at the disc, then rotate 90° on "sideways".
- **Scene** (`scene.js`): the shared 7 s tracks for Lobe/circle and the triangle, the rectangle in front of Lobe (hides it at x 600).

## Safety and look
- No flashes: nothing blinks; every appearance fades over at least 0.2 s; no full-screen changes. The launch and film motions are smooth.
- Colors keep their jobs: sun = the thing to look at (the found walker, the yellow disc, the target disc), coral = Lobe and "your brain" claims (no lines, scared/hide/peek, the bully labels), cyan = labels, paper = neutral dots.
- People only as faceless `figure` pawns; babies and the chick as flat shapes; no faces, no photos, no logos.
- Numbers on screen, each narrated: 12, 1970s, 1/5 SECOND, 1/10 SECOND, ABOUT 4 IN 10, 3 IN 4, 2 IN 3, 2 DAYS OLD, 6 MONTHS OLD, 1/2 SECOND, < 1/10 SECOND, 1940s, 1944, 33 OF 34, ONLY 1. Names on screen only where narrated: Gunnar Johansson, Albert Michotte, Fritz Heider & Marianne Simmel.
- Text ≥ 48 px; essentials inside x 96–1824, y 72–936; holds keep only the stimulus and a think ring.

## Thumbnail
`chapters/thumb1.js`: "12 DOTS. 1 PERSON?" (sun on 1 PERSON?) left; a big 3/4-view walker mid-stride on the right with faint sun motion trails; Lobe wide-eyed bottom right. Spoiler-free: it asks the title's question, it does not show the hidden-walker answers, the twist or the film.
