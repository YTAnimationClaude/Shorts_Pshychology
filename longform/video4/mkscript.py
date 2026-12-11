#!/usr/bin/env python3
"""The narration script for long-form video 4, "You're Seeing the Past Right Now. I Can Prove It": writes video4/script.json.
Run: python3 video4/mkscript.py.  Every factual line maps to a row in video4/sources.md."""
import json
from pathlib import Path
def S(id, say, **k): return {"id": id, "say": say, **k}
def H(id, hold, **k): return {"id": id, "hold": hold, **k}
ch = []

# ---------------------------------------------------------------- 1. hook + flash-lag (first payoff inside the first minute)
ch.append({"id": "c1_lag", "title": "A flash left behind", "lead": 0.35, "music": "intro", "beats": [
 S("h1", "Everything you're looking at right now has already happened."),
 S("h2", "Only a fraction of a second ago. But your brain hides that from you. And in the next ten minutes, I'm going to catch it in the act, four times, on your own eyes.", pause=0.2),
 S("h3", "At the end, you'll even try to catch the exact moment you decide something.", pause=0.4),
 S("k1", "First one. Look at the cross in the middle. Only the cross.", music="stare"),
 S("k2", "A yellow dot is circling it. Every so often, a blue dot will flash right next to it.", pause=0.4),
 H("lag1", 5.0),
 S("k3", "Keep your eyes on the cross. When the blue dot flashes, is it right beside the yellow one? Or behind it?", pause=0.6),
 H("lag2", 6.0),
 S("k4", "Most people see the flash a little behind. Trailing, as if the yellow dot had already moved on.", pause=0.4, music="explain"),
 S("k5", "Here's one of those flashes, frozen. They were lined up perfectly. In every frame, every single time.", pause=0.6),
 S("k6", "Same place, same moment. But your brain put the moving dot ahead of the flash."),
 S("k7", "If you saw them lined up, you may have followed the dot with your eyes. It works best with your eyes still, on the cross."),
 S("k8", "So what's going on? Why would your brain move a dot?", pause=0.3, music="calm"),
]})

# ---------------------------------------------------------------- 2. why: delay, prediction, postdiction
ch.append({"id": "c2_delay", "title": "Why your brain runs late", "music": "explain", "beats": [
 S("d1", "Light hits the back of your eye, and your eye turns it into electrical signals."),
 S("d2", "Those signals travel through your brain, step by step, and every step takes time. All together, it takes your brain a split second, on the order of a tenth of a second, to build what you see."),
 S("d3", "In one study, people saw photos flashed for just twenty milliseconds. Was there an animal in it? Their brain signals started to tell the two apart about a hundred and fifty milliseconds after the photo appeared. Fast. But not instant.", pause=0.3),
 S("d4", "A tenth of a second sounds like nothing. But moving things keep moving while your brain catches up. A tennis ball served at a hundred miles an hour travels about fifteen feet in a tenth of a second."),
 S("d5", "So one idea is that your brain predicts. It pushes moving things forward, to where they probably are by now. A flash comes out of nowhere, so there's nothing to push. It gets left behind."),
 S("d6", "But there's a second idea, and it's stranger. In one study, the moving dot sometimes changed direction right at the flash. And what people saw at the flash depended on what the dot did afterwards, in the next eighty milliseconds or so.", pause=0.3),
 S("d7", "As if your brain waits a moment, collects what happens next, and only then decides what you saw. Researchers call that postdiction."),
 S("d8", "Which idea is right? Scientists still argue, and it may be some of both. But the waiting part, you can catch on your own eyes.", music="calm"),
]})

# ---------------------------------------------------------------- 3. color phi, the rabbit, sound and flashes (postdiction)
ch.append({"id": "c3_phi", "title": "A color change that came too early", "music": "explain", "beats": [
 S("p1", "Two dots. A yellow one on the left, a blue one on the right. They'll flash one after the other, with nothing in between."),
 S("p2", "Look at the cross between them, and watch the space in the middle.", pause=0.4, music="stare"),
 H("phi1", 7.0),
 S("p3", "Did you see one dot jump across? Where did it change color?", pause=0.6),
 H("phi2", 5.5),
 S("p4", "For many people, it's a single dot that slides across, and switches from yellow to blue somewhere in the middle.", pause=0.3, music="explain"),
 S("p5", "But nothing was ever in the middle. Here's every frame. A yellow dot. A blank. A blue dot. That's all."),
 S("p6", "Now think about the order. To show you the color changing halfway, your brain had to know that the second dot was blue. And it couldn't know that until the blue dot appeared."),
 S("p7", "So the motion in the middle, and the change of color, were written afterwards, and slipped into your past, as if you'd seen them on the way.", pause=0.3),
 S("p8", "Your skin does it too. In a classic experiment, quick taps at the wrist, then near the elbow, were felt as taps hopping up the arm, in places nothing had touched."),
 S("p9", "And sound can do it to your eyes. In one study, a single flash with two quick beeps was often seen as two flashes."),
 S("p10", "Your brain doesn't report each moment as it arrives. It waits a fraction of a second, and what comes next can change what you saw. And several times a second, it hides something much bigger.", music="calm"),
]})

# ---------------------------------------------------------------- 4. eye jumps: suppression, the stopped clock, the selfie camera
ch.append({"id": "c4_jump", "title": "The moments you never see", "music": "explain", "beats": [
 S("j1", "Your eyes don't glide across this screen. They jump. About three times a second, and most jumps are over in a few hundredths of a second."),
 S("j2", "During a jump, the picture on the back of your eye smears across. You never see that smear. Let's check.", pause=0.3),
 S("j3", "Look at the star on the left. Now the right one. Left. Right. Left.", pause=0.8, music="stare"),
 S("j4", "Did the screen ever blur, or sweep past? For almost everyone, no. One clean view, then the next.", music="explain"),
 S("j5", "Your brain drops the blur, and stitches the views together. But that leaves a gap, a stretch of time with nothing in it. So what goes there?", pause=0.3),
 S("j6", "Try this. Look at the star on the left. On the right, a clock is counting seconds. When I say now, jump your eyes straight to the clock, and notice how long the first number seems to last.", pause=0.6, music="stare"),
 S("j7", "Now.", pause=4.0),
 S("j8", "For some people, that first second seems to hang, a little longer than the rest. It's hard to catch on a screen, so don't worry if you didn't.", music="explain"),
 S("j9", "In one study of thirty people, the first digit after an eye jump felt as long as a full second, when it had been on screen for only about eight or nine tenths of a second."),
 S("j10", "Your brain takes what you saw when your eyes landed, and stretches it back in time to cover the jump. It edits your past, so there's no gap.", pause=0.3),
 S("j11", "Here's one to try after the video. In a mirror, look at your left eye, then your right. You'll never see your eyes move."),
 S("j12", "Now do the same with your phone's selfie camera. On many phones, you can see them move. Your phone shows the picture a moment late, so the movement reaches you after your eyes have landed, when your brain is no longer hiding it.", pause=0.3),
 S("j13", "So your brain predicts, it waits, and it edits. Which raises a stranger question. If what you see runs a little late, what about what you decide?", music="calm"),
]})

# ---------------------------------------------------------------- 5. the Libet clock (myth-check)
ch.append({"id": "c5_clock", "title": "Did your brain decide first?", "music": "explain", "beats": [
 S("l1", "Here's a clock with a single dot going around. One lap every two and a half seconds."),
 S("l2", "Watch the dot. Whenever you feel like it, tap your finger on the table. Don't plan it. And notice where the dot was the moment you first felt the urge.", pause=0.4, music="stare"),
 H("clk1", 9.0),
 S("l3", "Got it? Where was the dot?", pause=1.4),
 S("l4", "Was that easy? Most people find it surprisingly hard to pin down. Hold on to that.", music="explain"),
 S("l5", "In the early nineteen eighties, a scientist named Benjamin Libet ran this experiment. People watched a dot like this one, moved their hand whenever they wanted, and reported where the dot was when they first felt the urge. Meanwhile, electrodes on the scalp recorded their brain activity.", tts="In the early nineteen eighties, a scientist named Benjamin Libbet ran this experiment. People watched a dot like this one, moved their hand whenever they wanted, and reported where the dot was when they first felt the urge. Meanwhile, electrodes on the scalp recorded their brain activity."),
 S("l6", "On average, people felt the urge about a fifth of a second before they moved. But a slow build-up of brain activity had started earlier. About half a second before the movement.", pause=0.3),
 S("l7", "Brain first, feeling second. For decades, that was told as: your brain decides before you do. Later, brain scans were said to predict a left or right button choice seconds in advance."),
 S("l8", "Myth or real? The timing is real. Other labs found the build-up again. But what it means is another story.", pause=0.3, music="tension"),
 S("l9", "First, those brain scans guessed the button right only about six times out of ten. A coin flip gets five."),
 S("l10", "Second, in two thousand twelve, a team proposed that the build-up can come from random background activity, drifting up and down. When it happens to cross a threshold, you move. Line up many of those moments at the movement, average them, and the noise looks like a ramp."),
 S("l11", "Third, in one study, people made choices that mattered: real donations of a thousand dollars, to one charity or another. For those choices, the build-up was strikingly absent."),
 S("l12", "And remember how hard it was to say where the dot was? That whole result rests on that report. Your sense of when you decided is itself something your brain puts together.", pause=0.3, music="calm"),
 S("l13", "So, did your brain decide before you did? That experiment can't tell us. What it does show is that your feeling of now is assembled, after the fact."),
]})

# ---------------------------------------------------------------- 6. what it all means + ending
ch.append({"id": "c6_now", "title": "Your now is a guess", "tail": 1.3, "music": "calm", "beats": [
 S("n1", "Four experiments. A flash that looked left behind. A color change that came too early. A second that stretched to cover a jump. And a moment of decision you couldn't pin down."),
 S("n2", "Here's what they share. Your brain never sees the world live. Its signals arrive late, and not all at the same time.", pause=0.3),
 S("n3", "So it predicts where things are going. It waits to see what happens next. And it edits the story, so everything lines up."),
 S("n4", "What you call now is your brain's best guess about a moment that has already passed.", pause=0.4, music="finale"),
 S("n5", "It's so good at hiding the seams that it feels like no time passes at all."),
 S("n6", "Look at the yellow dot one more time. Wherever you see it, it's already moved on."),
]})

json.dump({"slug": "see-the-past", "voice": {"speed": 0.9, "gap": 0.34}, "chapters": ch}, open(Path(__file__).parent / "script.json", "w"), indent=1)
print(sum(len(b.get("say", "").split()) for c in ch for b in c["beats"]), "words,", sum(len(b.get("say", "")) for c in ch for b in c["beats"]), "characters")
