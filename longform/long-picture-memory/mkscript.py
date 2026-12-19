#!/usr/bin/env python3
"""Narration for the automatic long video "Memory Test: You'll Remember 40 Pictures Seen Once" (slug long-picture-memory):
writes long-picture-memory/script.json.  Run: python3 long-picture-memory/mkscript.py.  Every factual line maps to a row in sources.md."""
import json
from pathlib import Path
def S(id, say, **k): return {"id": id, "say": say, **k}
def H(id, hold, **k): return {"id": id, "hold": hold, **k}
ch = []

# ---------------------------------------------------------------- 1. hook, a practice pair (first payoff), the 40-picture stream (the open loop)
ch.append({"id": "c1_stream", "title": "Forty pictures", "lead": 0.35, "music": "intro", "beats": [
 S("a1", "This is a memory test. In a moment, you'll see forty pictures, one after another. And at the end of this video, you'll still know most of them. Maybe almost all."),
 S("a2", "You don't have to try. No lists, no tricks. Just watch.", pause=0.2),
 S("a3", "First, a quick practice round. Three pictures.", music="stare", pause=0.2),
 H("ph", 5.0),
 S("a4", "Which one did you see? Left, or right?", pause=1.4),
 S("a5", "The apple. Easy, right? Three pictures, a few seconds ago. Now let's make it forty.", music="explain"),
 S("a6", "Here's the deal. Don't name them, and don't repeat them in your head. Just look at each one, and let it go.", pause=0.3),
 S("a7", "Ready? Here they come.", music="stare", pause=0.3),
 H("st1", 35.0),
 S("a8", "Halfway. Just keep watching."),
 H("st2", 35.0),
 S("a9", "That's all forty. Now forget about them. I'll test you at the very end of this video.", music="explain"),
 S("a10", "Until then, I'll show you three ways your memory seems to let you down. And then, why none of them is the whole story.", music="calm"),
]})

# ---------------------------------------------------------------- 2. free recall (fails), then category cues bring more back (re-hook near 3:00)
ch.append({"id": "c2_recall", "title": "Name them", "music": "explain", "beats": [
 S("b1", "Let's start now. Grab a pen and paper, or just count on your fingers. Name as many of the forty pictures as you can. Fifteen seconds. Go.", music="stare"),
 H("rh", 15.0),
 S("b2", "Time. How many did you get?", pause=0.6),
 S("b3", "If it was only a handful, you're in good company. Pulling things out of memory with nothing to go on is hard, and most people get back only part of a list.", music="explain"),
 S("b4", "But your brain didn't lose the rest. Let me give you a few hints.", pause=0.3),
 S("c1", "Things in a kitchen.", music="stare", pause=1.6),
 S("c2", "Things with wheels.", pause=1.6),
 S("c3", "Animals.", pause=1.6),
 S("c4", "Things you can eat.", pause=1.6),
 S("c5", "Things that make music.", pause=1.6),
 S("c6", "Things you wear.", pause=1.6),
 S("c7", "Things you use outdoors.", pause=1.6),
 S("c8", "Things around the house.", pause=1.0),
 S("c9", "Did more come back? A frog, maybe. A drum. A kite.", music="explain", pause=0.3),
 S("c10", "For most people, a hint brings back things they were sure were gone."),
 S("c11", "In one classic study, hundreds of students heard lists of words in categories, like animals or weapons. Asked to recall them freely, they got back only part of each list. Then they were given the category names, and they remembered far more. For the longest lists, close to twice as many."),
 S("c12", "The words were in there all along. They just weren't coming out. Researchers called it the difference between what's available in memory, and what's accessible.", pause=0.3),
 S("c13", "Keep that in mind. Because next, you're going to draw something you've seen thousands of times.", music="calm"),
]})

# ---------------------------------------------------------------- 3. draw a bicycle, then pick the bike that works
ch.append({"id": "c3_bike", "title": "Draw a bicycle", "music": "explain", "beats": [
 S("d1", "Pen again. Draw a bicycle. Not a work of art, just the parts that matter. The frame, the pedals, the chain. Where does everything go? Fifteen seconds, or pause the video if you want more.", music="stare"),
 H("dh", 15.0),
 S("d2", "Done? Now, only one of these four bikes could actually work. Which one?", pause=2.6),
 S("d3", "It's this one. The chain runs from the pedals to the back wheel. And the frame joins the seat, the pedals and the handlebars, while the front wheel is free to turn.", music="explain"),
 S("d4", "The others look fine at a glance. But here, the chain wraps around both wheels. Here, the frame locks the front wheel, so you can't steer. And here, the pedals pull on the front wheel, which has to turn.", pause=0.3),
 S("d5", "Now look at your drawing. Did it go wrong in one of these ways? If it did, you're far from alone."),
 S("d6", "In one study, people drew a bicycle from memory, then picked the right parts from a set of choices. Among people who didn't ride much, close to half drew the chain in the wrong place. And even with the choices right in front of them, more than a third still picked the wrong chain."),
 S("d7", "You've seen thousands of bikes. You'd know one in an instant. But knowing a bike when you see one is a different job from knowing how it goes together.", pause=0.3),
 S("d8", "So far, your memory seems to be losing. It probably couldn't name most of the pictures. It may not have managed to draw a bike that works. Next, it may not even find a word you know.", music="calm"),
]})

# ---------------------------------------------------------------- 4. tip of the tongue (re-hook near 6:00)
ch.append({"id": "c4_tongue", "title": "On the tip of your tongue", "music": "stare", "beats": [
 S("e1", "I'll describe a word. Try to say it before I do."),
 S("e2", "An instrument sailors used to measure the angle of the sun and the stars above the horizon.", pause=2.8),
 S("e3", "On the tip of your tongue? Do you know the first letter? How long it is?", pause=1.8),
 S("e4", "It's a sextant.", pause=0.6),
 S("e5", "Another one. The little plastic tip on the end of a shoelace.", pause=2.8),
 S("e6", "It's an aglet.", pause=0.6),
 S("e7", "Last one. A word that reads the same backwards and forwards.", pause=2.8),
 S("e8", "A palindrome.", pause=0.4),
 S("e9", "If one of those was on the tip of your tongue, you felt something strange. You knew that you knew it. Maybe you even knew how it started.", music="explain"),
 S("e10", "In the first big study of this, students heard definitions of rare words, like sextant. When a word was on the tip of their tongue, they could often guess its first letter, and roughly how many syllables it had."),
 S("e11", "And it's common. On average, people get stuck like this about once a week."),
 S("e12", "So the word was there. Its first letter was there. What failed was the way in. And that's the pattern in everything you've done so far.", pause=0.3, music="calm"),
]})

# ---------------------------------------------------------------- 5. recall vs recognition, and the picture-memory studies
ch.append({"id": "c5_key", "title": "Recall and recognition", "music": "explain", "beats": [
 S("f1", "Naming the pictures, drawing the bike, finding the word. Those are all recall. Your brain has to find the memory with almost nothing to go on."),
 S("f2", "Recognition is a different job. The thing itself is right in front of you, and it works like a key. Your memory only has to answer: have I seen this?", pause=0.3),
 S("f3", "And for pictures, recognition is huge."),
 S("f4", "In one study, people looked through six hundred and twelve pictures, one at a time. Then they saw pairs: one picture they had seen, and one they hadn't. They picked the right one about ninety-seven percent of the time."),
 S("f5", "Another researcher showed people ten thousand pictures, five seconds each, over five days. Tested afterwards, they still picked the right one about eighty-three percent of the time."),
 S("f6", "And in one study of fourteen people, everyone watched two thousand five hundred objects, three seconds each, for about five and a half hours. Some test pairs had a new object. Some had a different version of the same kind of thing. And some had the exact same object, in a different state, like open versus closed. Even those, they got right about eighty-seven percent of the time."),
 S("f7", "That isn't a vague sense of something like it. That's detail, kept after a single look of a few seconds.", pause=0.4),
 S("f8", "Which brings us back to your forty pictures.", music="calm"),
]})

# ---------------------------------------------------------------- 6. the test (pays off the open loop), abrupt echo ending
ch.append({"id": "c6_test", "title": "Your test", "tail": 1.3, "music": "explain", "beats": [
 S("g1", "Here's your test. Twenty pairs. In each pair, one picture was in the forty, and one wasn't. Pick the one you saw. Keep score on your fingers."),
 S("g2", "Some pairs are sneaky: the same object, in a different state. Trust your first feeling. Here we go.", music="stare", pause=0.4),
 H("t1", 33.3),
 S("g3", "Halfway. Keep going."),
 H("t2", 33.4),
 S("g4", "How many did you get?", pause=1.0, music="finale"),
 S("g5", "If you're like most people, you got most of them. Maybe nearly all. Even some of the sneaky ones."),
 S("g6", "Think about what you just did. You could probably name only a few of these pictures. You saw each one for less than two seconds, minutes ago, without trying. And still, you knew them."),
 S("g7", "If you missed a few, most people do. The sneaky pairs are the hardest, and this video threw plenty of other pictures at you in between.", pause=0.3),
 S("g8", "Your memory isn't weak. It's full of things it can't find on its own. Give it the right key, and it opens."),
 S("g9", "This was a memory test. And your memory kept far more than you thought."),
]})

json.dump({"slug": "long-picture-memory", "voice": {"speed": 0.9, "gap": 0.34}, "chapters": ch}, open(Path(__file__).parent / "script.json", "w"), indent=1)
print(sum(len(b.get("say", "").split()) for c in ch for b in c["beats"]), "words,", sum(len(b.get("say", "")) for c in ch for b in c["beats"]), "characters,",
      sum(b.get("hold", 0) for c in ch for b in c["beats"]), "s of holds")
