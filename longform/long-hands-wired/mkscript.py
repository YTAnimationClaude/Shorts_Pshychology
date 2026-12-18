#!/usr/bin/env python3
"""The narration script for "Your Body Won't Let You Do This. Try It" (slug long-hands-wired): writes script.json.
Run: python3 long-hands-wired/mkscript.py.  Every factual line maps to a row in long-hands-wired/sources.md."""
import json
from pathlib import Path
def S(id, say, **k): return {"id": id, "say": say, **k}
def H(id, hold, **k): return {"id": id, "hold": hold, **k}
ch = []

# ---------------------------------------------------------------- 1. hook + the finger switch (first payoff inside the first minute)
ch.append({"id": "c1_wipers", "title": "Your fingers switch by themselves", "lead": 0.35, "music": "intro", "beats": [
 S("h1", "Your body won't let you do this. Not fast, anyway. And it's not because it's hard. Your brain simply pulls you out of it."),
 S("h2", "In the next ten minutes, you'll feel it pull on your own body, five times. Keep a pen and a piece of paper nearby. You'll need them soon.", pause=0.2),
 S("h3", "And at the end, I'll tell you about a rare group of people whose two hands don't pull on each other the way yours do.", pause=0.4),
 S("f1", "First one. Hold up both index fingers, side by side, pointing up.", music="stare"),
 S("f2", "Now wag them together, like windshield wipers. Both point left, then both point right. Follow the yellow dot.", pause=0.2),
 H("wip1", 4.0),
 S("f3", "Good. It's going to speed up. Keep both fingers moving the same way, and don't stop.", pause=0.2),
 H("wip2", 13.0),
 S("f4", "What are your fingers doing now?", pause=1.2),
 S("f5", "For most people, somewhere along the way, the fingers stop going the same way. They flip into a mirror pattern. Both in toward each other, then both out. Nobody decided that. It just happened. It feels less like a choice, and more like a slip.", pause=0.3, music="explain"),
 S("f6", "Now try the reverse. Start in the mirror pattern, and go as fast as you like.", pause=0.2),
 H("wip3", 5.0),
 S("f7", "For most people, it holds. The mirror pattern doesn't flip back. The switch only goes one way."),
 S("f8", "If your fingers never flipped, try it again after the video, faster, without the dot. Most people get there.", pause=0.3, music="calm"),
]})

# ---------------------------------------------------------------- 2. why: one system with a favorite pattern (Kelso, HKB)
ch.append({"id": "c2_switch", "title": "A switch nobody pressed", "music": "explain", "beats": [
 S("s1", "In the early nineteen eighties, a scientist named Scott Kelso tested this in a lab. People moved their hands back and forth in the parallel pattern, in time with a metronome that kept getting faster."),
 S("s2", "At a certain speed, the parallel pattern broke, and the hands jumped into the mirror pattern. Not slowly. Suddenly. And when people started in the mirror pattern, there was no jump at all. Even slowing down again didn't bring the parallel pattern back."),
 S("s3", "In the mirror pattern, the same muscles on both sides work at the same time. In the parallel pattern, they take turns. Slowly, you can do either one. But at speed, your brain has a clear favorite. And the speed where the switch happens differs from person to person."),
 S("s4", "Kelso and two colleagues later described the jump by borrowing the math physicists use for sudden changes of state, the kind of change that turns water into ice."),
 S("s5", "That math made a prediction. Just before the switch, the parallel pattern should get wobblier and wobblier, until a small push tips it over. Later experiments found those warning signs. The mirror pattern barely wobbles at all.", pause=0.3),
 S("s6", "So your two hands aren't run as two separate things. They behave like one system, with a favorite way to move."),
 S("s7", "But wagging fingers is just timing. What happens when your hands try to draw two different shapes? Get your pen.", pause=0.3, music="calm"),
]})

# ---------------------------------------------------------------- 3. circle and line (re-hook near 3:00)
ch.append({"id": "c3_circle", "title": "The line that won't stay straight", "music": "explain", "beats": [
 S("c1", "Pen in your writing hand, on the paper. Put one fingertip of your other hand on the table next to it."),
 S("c2", "Your pen draws a straight line, up and down, over and over. Your fingertip draws circles. Both at the same time. Go.", pause=0.2, music="stare"),
 H("draw1", 8.0),
 S("c3", "Keep going. Line, and circle. Together.", pause=0.2),
 H("draw2", 6.0),
 S("c4", "Stop. Look at your line.", pause=1.4),
 S("c5", "For most people, it isn't a straight line anymore. It bulges out into an oval. And the circle often gets squashed flat.", pause=0.3, music="explain"),
 S("c6", "Researchers have measured this many times. When people draw circles with one hand and lines with the other, at the same time, the shapes bend toward each other. The lines get rounder, and the circles get flatter."),
 S("c7", "Each hand can draw its own shape on its own, easily. Try it, and the line usually comes out straight. Together, they leak into each other, as if both hands were following one plan."),
 S("c8", "If your line stayed straight, you're in the minority. Some people's lines barely bend. But for most of us, the pull is there.", pause=0.3),
 S("c9", "So what leaks? The muscles? Or something else?", music="calm"),
]})

# ---------------------------------------------------------------- 4. what it looks like (Mechsner) + hand and foot
ch.append({"id": "c4_looks", "title": "Your brain copies what it sees", "music": "explain", "beats": [
 S("m1", "Back to your fingers. This time, turn one hand palm up, and keep the other palm down. Point both index fingers forward."),
 S("m2", "Now wag them side to side, and let them fall into whatever feels easiest. Go a little faster.", pause=0.2, music="stare"),
 H("palm1", 7.0),
 S("m3", "Which way did they settle? Do they look like mirror images?", pause=0.8),
 S("m4", "In one influential study, people did exactly this. With one palm up, the pattern that looks like a mirror uses different muscles on the two sides. And people still tended to fall into it.", music="explain"),
 S("m5", "So the authors argued that the pull is about how the movement looks. Your brain plans one shape, mirrored. Other labs found that the muscles matter too. It's probably some of both."),
 S("m6", "And it isn't only your hands. Sit down, lift your right foot, and circle it clockwise. Keep it going. Now, with your right hand, draw a six in the air.", pause=0.2, music="stare"),
 H("foot1", 6.0),
 S("m7", "For many people, the foot turns around, or the six falls apart. A hand and a foot on the same side like to move the same way.", music="explain"),
 S("m8", "Shapes leak. Directions leak. So what about timing? Can each hand keep its own beat?", pause=0.3, music="calm"),
]})

# ---------------------------------------------------------------- 5. three against two (re-hook near 6:00)
ch.append({"id": "c5_rhythm", "title": "Two beats, one brain", "music": "explain", "beats": [
 S("r1", "Put both hands on the table. Your right hand taps the yellow dots. Your left hand taps the blue ones."),
 S("r2", "Yellow has three beats, blue has two, in the same stretch of time. Start with just the right hand, on yellow.", pause=0.2, music="stare"),
 H("tap1", 5.0),
 S("r3", "Now add your left hand, on blue. Keep both going.", pause=0.2),
 H("tap2", 9.0),
 S("r4", "Did your hands keep two separate beats? Or did they melt into one?", pause=0.8, music="explain"),
 S("r5", "Most people find this surprisingly hard. In experiments, tapping three against two is much less accurate than simpler patterns, like one hand tapping twice as fast as the other. And when researchers looked at how people manage it, even people with musical training mostly didn't seem to run two separate clocks. They built one combined pattern, with the slower hand's beats fitted in between the faster hand's."),
 S("r6", "Musicians have a trick for this. Say, pass the golden butter. Both hands on pass. Then right, left, right.", pause=0.2, music="stare"),
 H("tap3", 7.0),
 S("r7", "Easier? Notice what the trick does. It doesn't give each hand its own rhythm. It turns two rhythms into one.", music="explain"),
 S("r8", "Your brain seems to prefer one plan for both hands. Practice helps. In one study, professional drummers kept fast two-hand patterns steadier than non-drummers. But in another study, days of practice shrank the pull between the hands without making it go away.", pause=0.3),
 S("r9", "So where is that one shared plan? A strange clue comes from people who have lost a hand.", music="calm"),
]})

# ---------------------------------------------------------------- 6. phantom hands, the split brain, ending
ch.append({"id": "c6_bridge", "title": "The people whose hands are free", "tail": 1.3, "music": "explain", "beats": [
 S("x1", "Some people who have lost an arm can still feel it, a phantom arm, and some even feel they can move it. In one small study, they drew lines with their real hand, while moving the hand that wasn't there in a different way."),
 S("x2", "Those who felt they could move their phantom drew lines that were pulled out of shape, much like yours. Those whose phantom felt frozen drew normal lines. A hand that doesn't exist pulled on the one that does."),
 S("x3", "So the leak can't be only in your muscles. A big part of it is in the plan, in the brain.", pause=0.3),
 S("x4", "Now, the people I promised. Your brain has two halves, and each one mostly runs the hand on the opposite side. They're joined by a thick bridge of nerve fibers, well over a hundred million of them, called the corpus callosum.", tts="Now, the people I promised. Your brain has two halves, and each one mostly runs the hand on the opposite side. They're joined by a thick bridge of nerve fibers, well over a hundred million of them, called the corpus kallosum."),
 S("x5", "In a few people with severe epilepsy that medicine couldn't control, surgeons cut that bridge, to stop seizures from spreading. It's rare, a last resort. Afterwards, the two halves can hardly talk to each other.", pause=0.3, music="tension"),
 S("x6", "In one small study, two of these patients drew two different box shapes at the same time, one with each hand. Each half of the brain was shown only its own shape. In other people, the two drawings bent toward each other. In the patients, they didn't. Each hand drew its own shape, as if the other one wasn't there."),
 S("x7", "Their hands still started at the same moment. But they lost something too. In another study, when three patients drew circles with both hands, the hands drifted out of step, circling at slightly different speeds. Most people's hands stay locked together."),
 S("x8", "So the bridge that helps keep your hands in time is also part of what bends your line. Your two hands aren't two separate tools. Your brain runs them as a pair.", pause=0.4, music="finale"),
 S("x9", "And most of the time, that's what you want. Two hands that clap, and catch, and carry, as one."),
 S("x10", "Hold up your fingers one more time. Parallel. And speed up. Your brain will let you, until it won't."),
]})

json.dump({"slug": "long-hands-wired", "voice": {"speed": 0.9, "gap": 0.34}, "chapters": ch}, open(Path(__file__).parent / "script.json", "w"), indent=1)
print(sum(len(b.get("say", "").split()) for c in ch for b in c["beats"]), "words,", sum(len(b.get("say", "")) for c in ch for b in c["beats"]), "characters")
