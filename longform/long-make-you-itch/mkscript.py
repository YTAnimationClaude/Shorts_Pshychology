#!/usr/bin/env python3
"""The narration script for "This Video Will Make You Itch. Try Not to Scratch" (slug long-make-you-itch): writes script.json.
Run: python3 long-make-you-itch/mkscript.py.  Every factual line maps to a row in long-make-you-itch/sources.md."""
import json
from pathlib import Path
def S(id, say, **k): return {"id": id, "say": say, **k}
def H(id, hold, **k): return {"id": id, "hold": hold, **k}
ch = []

# ---------------------------------------------------------------- 1. hook, the two counts, the first itch (first payoff inside the first minute)
ch.append({"id": "c1_count", "title": "Keep count", "lead": 0.35, "music": "intro", "beats": [
 S("h1", "This video will make you itch. I won't touch you, and I won't show you anything gross. Your own brain will do all the work."),
 S("h2", "So let's keep count. Every time you scratch, rub, or touch an itchy spot, count one. Use your fingers, or a pen and paper. And keep a second count, for yawns."),
 S("h3", "I already have a guess about your numbers. I'll show it to you at the end.", pause=0.4),
 S("h4", "Let's begin. Sit still, and don't scratch anything. For the next ten seconds, just notice your skin. Your scalp. Your nose. The back of your neck.", music="stare"),
 H("feel1", 10.0),
 S("h5", "Anything? A tickle, a prickle, a spot that suddenly wants a scratch? Nothing touched you. You only paid attention.", pause=0.3, music="explain"),
 S("h6", "If you scratched, that's your first point. If you didn't, hold on. We're only getting started."),
 S("h7", "Because your skin has a strange habit. It copies what your eyes see.", pause=0.3, music="calm"),
]})

# ---------------------------------------------------------------- 2. contagious itch: watching makes you itch (Holle 2012, Lloyd 2013)
ch.append({"id": "c2_watch", "title": "Watching makes you itch", "music": "explain", "beats": [
 S("w1", "Look at this arm. Someone is scratching it. Slowly. Up, and down.", music="stare"),
 H("scratch1", 7.0),
 S("w2", "And now, a few ants. Walking up the wrist, toward the elbow."),
 H("ants1", 6.0),
 S("w3", "Check your hands. Did one of them move? Did you scratch? Count it.", pause=0.8, music="explain"),
 S("w4", "In one study in England, volunteers watched short videos of a person scratching their arm or chest, and other videos of the same person just tapping it. The scratching videos made people itchier. And most of them scratched themselves while they watched."),
 S("w5", "In another study, just looking at pictures of insects, or of people scratching, made people itchier than calm, neutral pictures did."),
 S("w6", "When researchers scanned people's brains while they watched scratching, areas that handle touch, and areas that plan movements, became more active. Seeing a scratch seems to start a small version of it inside your own head."),
 S("w7", "If your count is still zero, you might be one of the people this barely touches. They exist. Keep counting anyway.", pause=0.3, music="calm"),
 S("w8", "Because the next test doesn't need any pictures at all. Just your hands."),
]})

# ---------------------------------------------------------------- 3. spontaneous sensations in the hands (re-hook near 3:00; Michael & Naveteur 2011)
ch.append({"id": "c3_hands", "title": "Your hands are already buzzing", "music": "calm", "beats": [
 S("s1", "Put both hands on your lap, or on the table, palms up. Let your fingers relax."),
 S("s2", "First, don't look at them. Look at the yellow dot on the screen, and keep your hands still, for ten seconds.", music="stare"),
 H("dot1", 10.0),
 S("s2b", "Now look down at your hands. Only your hands. Don't move them. Just pay attention to them, for ten seconds."),
 H("look1", 10.0),
 S("s3", "What do you feel? A tingle? A pulse in your fingertips, like a tiny heartbeat? Warmth? Maybe even an itch? Was it stronger this time, than while you looked at the dot?", pause=1.0, music="explain"),
 S("s4", "Most people feel something. In experiments with this exact task, the large majority of people reported at least one sensation, most often a tingling, and most often in the fingertips."),
 S("s5", "Those feelings were there before you looked. Your nerves send small signals all the time, and your brain usually ignores them. Point your attention at a part of your body, and more of them get through."),
 S("s6", "In these experiments, the sensations were stronger, and spread further, when people looked at their hands than when they looked away."),
 S("s7", "If you felt nothing at all, you're in a small group. Some people rarely notice these.", pause=0.3),
 S("s8", "So attention turns up the volume on your skin. Now, what happens when your eyes expect pain?", music="calm"),
]})

# ---------------------------------------------------------------- 4. the wince (Osborn & Derbyshire 2010) and the phantom buzz
ch.append({"id": "c4_wince", "title": "The pin and the phone", "music": "tension", "beats": [
 S("p1", "This one is quick, and nothing will touch you. If you don't like needles, look away for a few seconds."),
 S("p2", "Hold up one finger. Now watch this fingertip. The pin is getting closer.", music="stare"),
 H("pin1", 4.0),
 S("p3", "Did you flinch? Did your own fingertip feel anything? A prickle, a little jolt?", pause=0.8, music="explain"),
 S("p4", "In one study of a hundred and eight people, researchers showed pictures and short clips of injuries, like a needle in a hand. About one in three people said they felt real pain themselves, in the same part of the body as in the picture."),
 S("p5", "When the researchers scanned the brains of some of them, the areas that handle pain responded more in the people who felt it than in the people who didn't."),
 S("p6", "Your brain doesn't just see an injury. It seems to get ready for it, on your own body.", pause=0.4),
 S("p7", "One more, while we're here. Did your phone just buzz?", music="stare"),
 H("buzz1", 2.0),
 S("p8", "Most people have felt a buzz that never happened. In one survey of students, nearly nine in ten had. Your brain expects that buzz so often that it sometimes feels one that isn't there.", music="explain"),
 S("p9", "Expecting a feeling can be enough to feel it. Hold on to that. Now, your second count.", pause=0.3, music="calm"),
]})

# ---------------------------------------------------------------- 5. yawns (re-hook near 6:00; Provine 1986, Bartholomew & Cirulli 2014)
ch.append({"id": "c5_yawn", "title": "Don't yawn", "music": "calm", "beats": [
 S("y1", "Yawns. Whatever you do, don't yawn. Just watch.", music="stare"),
 H("yawn1", 7.0),
 S("y2", "A long, slow, wide open yawn. And another one.", pause=0.6),
 S("y3", "In a classic study, more than half of the people who watched a five minute video of yawning faces yawned themselves.", music="explain"),
 S("y4", "In a much bigger study, three hundred and twenty eight people watched a three minute video of people yawning. About two thirds yawned at least once. Some yawned again and again."),
 S("y5", "You may have heard that catching yawns means you're more caring. In that big study, empathy didn't explain who yawned. Age mattered a little. Older people tended to yawn less."),
 S("y6", "And you don't even need to see one. In experiments, just reading about yawning, or thinking about it, made people yawn. You've heard the word yawn a lot in the last minute."),
 S("y7", "If you yawned, or felt one building, count it. If you didn't, you're in good company. About a third of the people in that big study didn't either.", pause=0.3),
 S("y8", "Nobody knows for sure why yawns spread. But they spread a lot like itch does. You see it, or you hear about it, and your body gets ready to do it too.", pause=0.3, music="calm"),
]})

# ---------------------------------------------------------------- 6. the itchy lecture (twist paid off), the mechanism, the ending echoes the opening
ch.append({"id": "c6_lecture", "title": "The itchy lecture", "tail": 1.3, "music": "explain", "beats": [
 S("l1", "Now, I said I had a guess about your numbers. Here's where it comes from."),
 S("l2", "Some years ago, researchers in Germany gave a public lecture about itching. The first half showed itchy pictures, like fleas, and people scratching. The second half showed calm, pleasant pictures of skin. And they filmed the audience."),
 S("l3", "During the itchy half, the audience scratched much more. People in the room felt itchier, too. Nobody had touched them.", pause=0.3),
 S("l4", "This video is that lecture. A scratching arm, ants, a pin, and the word itch, again and again."),
 S("l5", "So my guess about your count is at least one scratch, maybe more, and quite possibly a yawn. Did I get you?", pause=0.8),
 S("t1", "And here's the best proof that your brain predicts what you feel. Try to tickle yourself. Run one finger lightly across your other palm, slowly.", music="stare"),
 H("tickle1", 5.0),
 S("t2", "It barely tickles, right? In experiments, the very same stroke felt much more tickly when a machine made it, and not the person's own hand. Your brain knew exactly when and where your finger would land, so it turned the feeling down.", music="explain"),
 S("t3", "And when researchers added a tiny delay, a fifth of a second, between the hand's movement and the touch, the prediction stopped fitting, and it tickled more again.", pause=0.3),
 S("l6", "So here's one leading idea about why this video works. Your brain doesn't just wait for signals from your skin. It predicts them. When you see a scratch, or hear the word itch, your brain gets ready for that feeling, and turns its attention to your skin, where small signals are always there.", music="finale"),
 S("l6b", "Prediction can turn a feeling down, like your own finger on your palm. And it can turn one up, like a scratch you only saw."),
 S("l7", "Sometimes that's enough. You feel it, and your hand is already on its way."),
 S("l8", "So this video made you itch. Or it's about to. Your scalp. Your nose. The back of your neck."),
]})

json.dump({"slug": "long-make-you-itch", "voice": {"speed": 0.9, "gap": 0.34}, "chapters": ch}, open(Path(__file__).parent / "script.json", "w"), indent=1)
print(sum(len(b.get("say", "").split()) for c in ch for b in c["beats"]), "words,", sum(len(b.get("say", "")) for c in ch for b in c["beats"]), "characters")
