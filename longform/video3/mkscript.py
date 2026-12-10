#!/usr/bin/env python3
"""The narration script for long-form video 3, "This Video Will Make You See Colors That Aren't There": writes video3/script.json.
Run: python3 video3/mkscript.py.  Every factual line maps to a row in video3/sources.md."""
import json
from pathlib import Path
def S(id, say, **k): return {"id": id, "say": say, **k}
def H(id, hold, **k): return {"id": id, "hold": hold, **k}
ch = []

# ---------------------------------------------------------------- 1. the gray picture (hook + first payoff inside the first minute)
ch.append({"id": "c1_paint", "title": "A gray picture", "lead": 0.35, "music": "intro", "beats": [
 S("h1", "In the next ten minutes, you're going to see colors that are not on your screen."),
 S("h2", "No filters. No camera tricks. Your own brain is going to make them.", pause=0.2),
 S("h3", "And at the very end, you'll see one color glow brighter than itself.", pause=0.4),
 S("k1", "Let's start. Look at the little white dot in the middle of this picture. Only the dot.", music="stare"),
 S("k2", "The colors are strange. Ignore them. Keep your eyes on the dot, and hold still.", pause=0.6),
 H("stare1", 7.0),
 S("k3", "Don't look around. Just the dot.", pause=0.4),
 H("stare2", 7.0),
 S("k4", "Almost there. Keep still.", pause=0.3),
 H("stare3", 3.2),
 S("k5", "Now. Keep looking at the dot.", pause=2.6, music="silence"),
 S("k6", "A blue sky. A yellow sun. Green hills.", pause=1.6),
 S("k7", "Now look anywhere you like.", pause=1.0, music="explain"),
 S("k8", "That picture was gray. Every single pixel. Here it is, next to the real colors."),
 S("k9", "If you saw color in it, you're not alone. Many people see it for a few seconds. If you didn't, your eyes probably moved. It only works if you stay on the dot."),
 S("k10", "That's the first color that wasn't there. Five more are coming, and each one shows a little more of how your brain makes color.", pause=0.3, music="calm"),
]})

# ---------------------------------------------------------------- 2. why: adapted cones, and color that fills the shapes
ch.append({"id": "c2_tired", "title": "Where the colors came from", "music": "explain", "beats": [
 S("t1", "So where did those colors come from?"),
 S("t2", "At the back of your eye are millions of light sensors called cones. There are three kinds. One responds most to reddish light, one to greenish, one to bluish."),
 S("t3", "Every color you see is your brain comparing those three signals."),
 S("t4", "While you stared, the sky in that picture was orange. The cones that respond most to orange light got hit by it, over and over, in the same spot. So they turned their sensitivity down."),
 S("t5", "When the gray picture arrived, those spots reported a little less orange than they should have. And gray, with some orange taken out, looks blue.", pause=0.3),
 S("t6", "But here's the stranger part. An afterimage is faint and blurry. Yet you probably saw a clean sky, with sharp edges, right down to the hills."),
 S("t7", "In one study, people stared at the same colored pattern twice. Then different outlines were drawn on a gray screen. The color they saw changed, depending only on the lines."),
 S("t8", "Your brain takes that faint tint and spreads it until it hits an edge. It colors in the shapes it thinks are objects.", pause=0.3),
 S("t9", "So what if we skip the staring, and just give your brain a little color, and the edges?", music="calm"),
]})

# ---------------------------------------------------------------- 3. color lines on a gray picture (assimilation grid)
ch.append({"id": "c3_lines", "title": "A few lines of color", "music": "explain", "beats": [
 S("g1", "Here's a black-and-white picture. A bowl of fruit, a cup, a little plant. All gray."),
 S("g2", "Now I'll lay a few thin lines of color across it.", pause=1.4),
 S("g3", "From where you're sitting, it probably looks like a color picture now. Red apples. An orange. A green plant.", pause=0.6),
 S("g4", "Let's zoom in. Look between the lines. Every one of those spaces is still gray. The color is only in the lines.", pause=0.4),
 S("g5", "Take the lines away, and it's black and white again."),
 S("g6", "Your eyes see brightness in fine detail, but color only in broad, blurry strokes. So a few lines of color, spread out by your brain, are enough to paint a whole shape."),
 S("g7", "Engineers have known this for decades. Almost every video you watch online, including this one, stores color at a quarter of the detail of brightness. You've never noticed. That's the point.", pause=0.3),
 S("g8", "So far, your brain has added color. Next, it's going to put a color somewhere it isn't.", music="calm"),
]})

# ---------------------------------------------------------------- 4. no red pixels: color constancy, and the dress
ch.append({"id": "c4_light", "title": "A gray that looks warm", "music": "explain", "beats": [
 S("l1", "Here's me, under a strange blue-green light. What color am I?", pause=1.4),
 S("l2", "Not quite gray, is it? A little warm. Maybe even a little pink."),
 S("l3", "There isn't a single red or pink pixel in this picture. My body is plain gray. Everything else is a shade of blue-green.", pause=0.6),
 S("l4", "That warmth isn't on the screen. Your brain put it there.", pause=0.4),
 S("l5", "The light that reaches your eye mixes two things: the color of an object, and the color of the light falling on it. Your brain can't measure them separately. So it estimates the light, and takes it away."),
 S("l6", "That's why a white shirt looks white under a yellow lamp, and in the blue shade of a tree. Here, your brain sees a blue-green cast over everything, removes it, and what's left looks warm.", pause=0.3),
 S("l7", "Usually this works so well you never notice. Until brains guess differently. In two thousand fifteen, a photo of a striped dress split the internet. Some people saw blue and black. Others saw white and gold."),
 S("l8", "In one survey of about fourteen hundred people, most saw it blue and black, and about three in ten saw white and gold. Same pixels, different colors."),
 S("l9", "One leading idea is that it depends on the light each brain assumed. Assume the dress is in bluish shade, take the blue away, and it looks white and gold. Assume warm light, and it looks blue and black.", pause=0.3),
 S("l10", "Your brain doesn't show you the light. It shows you its best guess about the world. And sometimes that guess covers a gap. Literally.", music="calm"),
]})

# ---------------------------------------------------------------- 5. the blind spot
ch.append({"id": "c5_hole", "title": "The hole in your vision", "music": "explain", "beats": [
 S("b1", "There's a hole in your vision right now, in each eye. You've had it your whole life, and you've never seen it."),
 S("b2", "It's where the nerve leaves your eye for the brain. There are no light sensors there at all."),
 S("b3", "Let's find yours. Close your left eye. With your right eye, look only at the cross on the left.", pause=0.6, music="stare"),
 S("b4", "Keep looking at the cross, and slowly move your head closer to the screen, or farther away. On a TV, walk slowly toward it.", pause=2.4),
 S("b5", "At some distance, I disappear.", pause=2.6),
 S("b6", "And notice what's there instead. Not a black hole. Just more background.", pause=1.4),
 S("b7", "Now let's put a line through me. Same thing. Find the spot where I vanish.", pause=3.2),
 S("b8", "For many people, the line looks unbroken. It runs straight through the place where I was, even though there's no line there for your eye to see.", pause=0.5, music="explain"),
 S("b9", "A French scientist, Edme Mariotte, found this blind spot in the sixteen sixties. People had lived with it forever without noticing."),
 S("b10", "Why no hole? Your other eye covers it. But even with one eye closed, your brain fills the gap with a best guess. More of the same color. Lines that keep going.", pause=0.3),
 S("b11", "So your brain fills in what's missing. Next, it's going to remove a color that's really there, and replace it with one that isn't.", music="calm"),
]})

# ---------------------------------------------------------------- 6. the chaser (Troxler fading + a green that isn't there)
ch.append({"id": "c6_chase", "title": "The green dot", "music": "explain", "beats": [
 S("p1", "Twelve soft pink dots in a circle. One at a time, a dot goes missing, and the gap runs around the circle."),
 S("p2", "Look only at the cross in the middle. Don't follow the gap. Just the cross.", pause=0.4, music="stare"),
 H("chase1", 6.0),
 S("p3", "What color is the dot that's running around?", pause=4.0),
 S("p4", "Keep your eyes on the cross, and watch the pink.", pause=0.6),
 H("chase2", 7.0),
 S("p5", "For many people, a green dot races around the circle. And the pink dots fade, until there's just green, spinning on gray.", pause=2.0),
 S("p6", "There is no green on the screen. Not one pixel.", pause=0.5, music="explain"),
 S("p7", "Each pink dot leaves a faint afterimage when it goes. Pink taken away from gray looks green. One green ghost after another, and your brain stitches them into a single moving dot."),
 S("p8", "And the pink fades because nothing about it changes. Your visual system responds to change. Show it the same soft blur in the same place, and it stops reporting it."),
 S("p9", "A Swiss doctor, Ignaz Troxler, described this fading in eighteen oh four. You rarely notice it, because your eyes are never truly still. Even when you stare, they make tiny jumps that refresh the picture.", pause=0.3),
 S("p10", "That's five colors that weren't there. The next one has only been seen by a few people, in a lab.", music="calm"),
]})

# ---------------------------------------------------------------- 7. olo (the study, as it happened)
ch.append({"id": "c7_olo", "title": "A color no one had seen", "music": "calm", "beats": [
 S("o1", "Remember the three kinds of cones? Here's the catch. The reddish and greenish ones respond to such similar light that nothing in nature reaches the greenish ones alone."),
 S("o2", "So there's a signal your brain could receive, that ordinary light never sends: greenish cones, firing alone.", pause=0.3),
 S("o3", "In twenty twenty-five, a team at the University of California, Berkeley, sent it anyway.", music="tension"),
 S("o4", "First they mapped the cones in a small patch of each volunteer's eye, one by one, to know which cone was which kind."),
 S("o5", "Then, tracking every tiny movement of the eye, they aimed a laser at just the greenish cones in that patch."),
 S("o6", "Five people looked into the device. They reported a color unlike any they had seen. The team named it olo.", pause=0.4),
 S("o7", "They described it as a blue-green of unprecedented saturation.", music="calm"),
 S("o8", "When they tried to match olo with ordinary light, the only way was to wash it out, by adding white."),
 S("o9", "I can't show you olo. No screen can. Every pixel on your screen is ordinary red, green and blue light."),
 S("o10", "But your brain has its own way of shifting the balance between your cones. And it can make one ordinary color look like more than it is.", pause=0.3),
]})

# ---------------------------------------------------------------- 8. the color beyond the screen + ending
ch.append({"id": "c8_beyond", "title": "Brighter than itself", "tail": 1.3, "music": "stare", "beats": [
 S("x1", "Last one. Look at the dot in the middle of this red circle. Only the dot. Hold still for twenty seconds.", pause=0.6),
 H("adapt1", 7.0),
 S("x2", "Keep going. Just the dot.", pause=0.3),
 H("adapt2", 8.0),
 S("x3", "Get ready. Don't move your eyes.", pause=0.6),
 S("x4", "Now.", pause=3.4, music="silence"),
 S("x5", "Look where the red circle was. The circle and the background are now exactly the same blue-green. The same pixels.", pause=1.2),
 S("x6", "But for many people, the circle glows. A deeper, more vivid blue-green than the very same color around it.", pause=0.6, music="explain"),
 S("x7", "The stare turned down your reddish cones in that spot. So for a few seconds, the same light looks more blue-green there than anywhere else. It's nothing like olo. But it's the same lesson. Change the balance between your cones, and you change the color."),
 S("e1", "That's six colors that weren't on your screen. A painted sky. Lines that colored a bowl of fruit. A gray that looked warm. A line through a hole. A green dot that didn't exist. And a color that glowed brighter than itself.", music="calm"),
 S("e2", "Here's what they share. Color isn't out there in the world. Light has wavelengths. It doesn't have colors.", pause=0.3),
 S("e3", "Color is what your brain makes when it compares three signals, adjusts for the light it thinks is there, and fills in what it can't see."),
 S("e4", "Most of the time, the guess is so good, it feels like looking through a window.", pause=0.4, music="finale"),
 S("e5", "Every color you've ever seen was made right there. Behind your eyes."),
]})

json.dump({"slug": "see-colors", "voice": {"speed": 0.9, "gap": 0.34}, "chapters": ch}, open(Path(__file__).parent / "script.json", "w"), indent=1)
print(sum(len(b.get("say", "").split()) for c in ch for b in c["beats"]), "words,", sum(len(b.get("say", "")) for c in ch for b in c["beats"]), "characters")
