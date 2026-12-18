#!/usr/bin/env python3
"""Narration for the automatic long video "Attention Test: This Video Changes While You Watch" (slug long-gradual-change):
writes long-gradual-change/script.json.  Run: python3 long-gradual-change/mkscript.py.  Every factual line maps to a row in sources.md."""
import json
from pathlib import Path
def S(id, say, **k): return {"id": id, "say": say, **k}
def H(id, hold, **k): return {"id": id, "hold": hold, **k}
ch = []

# ---------------------------------------------------------------- 1. hook, the shelf, test 1: a gradual change (first payoff inside a minute)
ch.append({"id": "c1_slow", "title": "Something is changing", "lead": 0.35, "music": "intro", "beats": [
 S("h1", "Something in this video is changing. Right now, while you watch. And I bet you won't see it."),
 S("h2", "No tricks, no hidden cuts. It changes slowly, in plain sight, and at the end I'll show you the proof.", pause=0.2),
 S("h3", "This is my shelf. Do me a favor. Keep an eye on the yellow mug. I'll ask you about it at the end.", pause=0.3),
 S("h4", "Until then, five tests on your own eyes. Each one hides a change in a different way, and each one tells you something about how your brain decides what you see. Here's the first.", pause=0.3),
 S("g1", "Something in this picture is changing, right now. Find it.", music="stare"),
 H("gh", 11.0),
 S("g2", "Got it?", pause=0.8),
 S("g3", "Here's the picture from the start, and here it is now. The whole hill changed color. From green to purple.", music="explain", pause=0.3),
 S("g4", "If you caught it, nice. You were hunting for it. Plenty of people search the whole time, and miss it."),
 S("g5", "In one study, people watched photos change slowly, over twelve seconds, while they searched for the change. For slow color changes, they missed about two out of three. The same changes made in an instant? They caught more than nine in ten."),
 S("g5b", "In a newer study, over four hundred people kept their eyes on the center of a video while a big patch right in the middle slowly changed color. Only about three in a hundred noticed."),
 S("g6", "Here's why. Normally, a change comes with a tiny jolt of motion, and that jolt pulls your eyes straight to it. A slow change never makes that jolt. Nothing tells your eyes where to go.", pause=0.3),
 S("g7", "So what if we take that jolt away from a fast change?", music="calm"),
]})

# ---------------------------------------------------------------- 2. test 2: the flicker task; test 3: mudsplashes; shelf check (re-hook near 3:00)
ch.append({"id": "c2_flicker", "title": "The gray flash", "music": "explain", "beats": [
 S("f1", "Test two. Two versions of one picture, with a short gray blink between them. One big thing is different. Find it.", music="stare"),
 H("fh1", 12.0),
 S("f2", "Still looking? Keep going.", pause=0.2),
 H("fh2", 6.0),
 S("f3", "Here it is. The big tree behind the houses was there, then gone, then back again. The whole time.", music="explain", pause=0.3),
 S("f4", "Now watch the same two pictures without the gray blink.", pause=0.2),
 H("fh3", 3.5),
 S("f5", "Instant. Without the blink, the change jumps out at you as a little flicker of motion. The blink covers that flicker, so your brain has to search the picture piece by piece."),
 S("f5b", "Try one more. Same kind of picture, a different change. But this time, a hint. Watch the boat.", music="stare"),
 H("fh4", 5.0),
 S("f5c", "Easy, right? The sail changed color. When your attention is already on the right spot, the change is obvious. Attention is what does the comparing.", music="explain", pause=0.3),
 S("f6", "In the classic version of this test, changes to things nobody in the scene cared about took people about eleven seconds to find, on average. Some took close to a minute. Without the blink, they found them in under a second."),
 S("f7", "Test three. No blink this time. Just a few splashes.", music="stare"),
 H("mh", 9.0),
 S("m1", "Did anything change?", pause=0.6),
 S("m2", "The window on the left was there, then gone, then back. Every time the splashes landed.", music="explain"),
 S("m3", "The splashes never touched the window. They just gave your eyes something else to jump to. In one study, splashes like these hid changes in plain view. Some changes went unseen through forty seconds of looking.", pause=0.3),
 S("m4", "Quick check on my shelf. Is the mug still yellow? Still there? Good. Keep watching it.", pause=0.4, music="calm"),
]})

# ---------------------------------------------------------------- 3. test 4: a swapped person; studies; change blindness blindness
ch.append({"id": "c3_swap", "title": "Would you notice a swap?", "music": "explain", "beats": [
 S("s1", "A question first. You're watching a short film, following one person. Between two shots, that person is replaced by a different actor. Would you notice?"),
 S("s2", "Most people are sure they would. Let's test it.", pause=0.3),
 S("s3", "Here's me, meeting someone at a café. We say hello. I check the menu. And we keep talking.", music="stare", pause=0.6),
 S("s4", "Same person the whole time?", pause=0.6),
 S("s5", "Here are the two shots side by side. New shirt. New hair. A different person after the cut.", music="explain"),
 S("s5b", "The cut did the same job as the gray blink. It hid the jolt of motion, so nothing pulled your eyes to the change."),
 S("s6", "If you caught it, good. You knew what this video is about. Now imagine you didn't."),
 S("s7", "Researchers ran exactly this. In one study, forty people watched a short film. A man walks into an empty classroom and starts to sit down. The camera cuts to a closer view, and a different actor finishes sitting down. Only a third of the viewers noticed."),
 S("s8", "In another film, a lunch scene changed between shots. Plates changed color. A scarf vanished. Of the ten viewers, not one spotted either change.", pause=0.3),
 S("s9", "Then researchers described those films to a big class and asked: would you notice? For the vanishing scarf, about nine in ten said yes. Researchers call that change blindness blindness. We're blind to how blind we are.", pause=0.3),
 S("s10", "Which makes the next test fair game.", music="calm"),
]})

# ---------------------------------------------------------------- 4. shelf check (re-hook near 6:00), test 5: counting with an unexpected object
ch.append({"id": "c4_count", "title": "Count the touches", "music": "explain", "beats": [
 S("k0", "One more look at the shelf. The mug? Same as ever. Good.", pause=0.4),
 S("k1", "Test five. Shapes will bounce around this box. Count how many times the yellow ones hit the edge. Ignore the blue ones. Ready?", music="stare", pause=0.6),
 H("kh", 15.0),
 S("k2", "How many did you get? It was twelve.", pause=0.5, music="explain"),
 S("k3", "And did you see anything else? A blue cross slid straight through the middle of the box.", pause=0.3),
 S("k4", "Here it is again, slowed down. Right past the yellow shapes you were counting."),
 S("k5", "In one study like this, when the surprise cross matched the color people were counting, ninety-four percent saw it. When it matched the color they were ignoring, almost nobody did."),
 S("k6", "Your attention isn't only a spotlight on a place. It's also a filter for what you're looking for. Things that don't fit the filter can pass right through the middle of it.", pause=0.3),
 S("k7", "It's the same idea behind a famous video, where a person in a gorilla suit walks through a ball game. In the original study, close to half the viewers missed it.", music="calm"),
]})

# ---------------------------------------------------------------- 5. the mechanism
ch.append({"id": "c5_keep", "title": "What your brain keeps", "music": "explain", "beats": [
 S("w1", "So what's going on in all five tests?"),
 S("w2", "It feels like you see a full, sharp picture of everything in front of you. But one leading idea is that your brain keeps far less: the gist, the layout, and the few things you're paying attention to."),
 S("w3", "The rest, it doesn't need to copy. The world is right there. Want a detail? Your eyes can go and look."),
 S("w2b", "And looking isn't the same as checking. In one study, people watched a coin trick with their eyes on the coin the whole time. When the coin was swapped for a different one, twenty-three of twenty-six missed it the first time."),
 S("w4", "So to notice a change, your brain has to compare. It needs to have paid attention to that thing before, and again after. Miss either one, and the change slips straight through.", pause=0.3),
 S("w4b", "That sounds like a flaw. But think about the cost. Your eyes take in far more than any brain could check, many times a second. Comparing everything, all the time, would swamp it. So your brain bets that the world stays put, and checks only what matters right now."),
 S("w5", "Most of the time, you never find out. Real changes usually come with motion, and motion grabs your attention for free. Hide the motion with a blink, a splash, a cut, or a change slow enough, and you're on your own."),
 S("w5b", "Magicians live on this. In one study, a magician made a cigarette vanish by simply dropping it, in plain view. Of twenty people, only two saw it fall the first time. And seeing it didn't depend on where their eyes were pointing."),
 S("w6", "And you never feel the gaps. Wherever you look, the detail is there. So it feels like it was there all along.", pause=0.4, music="calm"),
 S("w7", "Which brings us back to my shelf."),
]})

# ---------------------------------------------------------------- 6. the reveal: the shelf, first frame vs now (pays off the open loop), abrupt echo ending
ch.append({"id": "c6_shelf", "title": "The shelf", "tail": 1.3, "music": "tension", "beats": [
 S("r1", "At the start, I asked you to watch the yellow mug. Did it change?", pause=0.6),
 S("r2", "It didn't. Not once. But here's my shelf from the first second of this video. And here it is now.", pause=0.8, music="finale"),
 S("r3", "The plant grew. The sky in the picture turned to sunset. And the little clock is gone."),
 S("r4", "All three changed slowly, the whole video, every time you looked at this shelf. Here's the whole thing again, sped up.", pause=0.2),
 H("rh", 5.0),
 S("r5", "If you caught them, you were watching the whole shelf. If you didn't, you did exactly what I asked. You watched the mug, and your brain filled in the rest with what it already expected.", pause=0.3),
 S("r6", "Seeing isn't a recording. It's checking. And your brain only checks what you ask it to."),
 S("r7", "So keep an eye on that mug."),
]})

json.dump({"slug": "long-gradual-change", "voice": {"speed": 0.9, "gap": 0.34}, "chapters": ch}, open(Path(__file__).parent / "script.json", "w"), indent=1)
print(sum(len(b.get("say", "").split()) for c in ch for b in c["beats"]), "words,", sum(len(b.get("say", "")) for c in ch for b in c["beats"]), "characters")
