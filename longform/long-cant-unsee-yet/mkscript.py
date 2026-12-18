#!/usr/bin/env python3
"""The narration script for "Once You See This, You Can't Unsee It" (slug long-cant-unsee-yet): writes script.json.
Run: python3 long-cant-unsee-yet/mkscript.py.  Every factual line maps to a row in sources.md."""
import json
from pathlib import Path
def S(id, say, **k): return {"id": id, "say": say, **k}
def H(id, hold, **k): return {"id": id, "hold": hold, **k}
ch = []

# ---------------------------------------------------------------- 1. cold open (picture A, never explained) + picture B solved
ch.append({"id": "c1_blobs", "title": "A picture you can't see. Yet", "lead": 0.35, "music": "intro", "beats": [
 S("a1", "Look at this picture. What is it?", pause=0.8),
 S("a2", "If all you see is black and white blobs, good. Most people do."),
 S("a3", "Keep it in mind, because I'm not going to tell you what it is. Not yet. By the end of this video, you'll see it. And most likely, you won't be able to stop seeing it.", pause=0.4),
 S("b1", "Let me show you how it works, on a different picture. Same kind of blobs. Take a few seconds. What's in it?", pause=0.2, music="stare"),
 H("bhold", 5.5),
 S("b2", "Nothing yet? Here's the original."),
 H("borig", 3.0),
 S("b3", "And now, the same blobs again.", pause=1.6),
 S("b4", "There it is. A teddy bear, sitting down. Now try to see only blobs, the way you did a moment ago.", pause=1.4, music="explain"),
 S("b5", "Most people can't. Not one pixel changed. Black is still black, white is still white. The only thing that changed is your brain."),
 S("b6", "And if you saw the bear straight away, you're in the lucky few. In one study, people recognized pictures like this only about four percent of the time. After a look or two at the original, eighty-three percent.", pause=0.3),
 S("b7", "Over the next few minutes, I'll do the same thing to your ears, to a playing card you'll swear you saw, and to a song. And then, we'll come back to that first picture.", music="calm"),
]})

# ---------------------------------------------------------------- 2. why: the brain sees with what it knows
ch.append({"id": "c2_guess", "title": "Your brain sees with what it knows", "music": "explain", "beats": [
 S("w1", "Pictures like these are old. In the nineteen fifties, a psychologist named Craig Mooney made faces out of pure black and white, and tested how well children and adults could see them."),
 S("w2", "Here's why they're so hard. From a picture like this, your eyes send your brain patches of light and dark, nothing more. And in these pictures, the edge of a shadow looks exactly like the edge of a thing. So the real outlines are broken, and the shadows draw fake ones."),
 S("w3", "To make sense of patches like that, your brain doesn't just wait for your eyes. It guesses. It sends predictions back down to the parts of your brain that see, about what's probably out there.", pause=0.2),
 S("w4", "There's a lot of traffic from the brain. At the relay station between your eyes and your visual cortex, at most one connection in ten comes from the eyes. The rest come from the brain itself."),
 S("w5", "When you saw the original, you handed your brain a much better guess. And you can watch it land. In that study, the researchers recorded single brain cells, and after a look or two at the original, the cells responded differently to the very same blobs.", pause=0.3),
 S("w5b", "An older brain-scanning study found the same jump. Objects in two-tone pictures were recognized thirteen percent of the time before people saw the originals, and eighty-seven percent after. And the brain areas that recognize objects and faces became more active, and for faces, more tightly linked with other areas."),
 S("w6", "And it sticks. In another study, about half of the pictures people had solved were still solved a week later, from the blobs alone."),
 S("w7", "In a third, five people with severe memory loss saw pictures like these once. Later, they struggled to remember the pictures. But they still saw what was in them, just as well as everyone else, more than five months later.", pause=0.3),
 S("w7b", "You know this feeling outside of pictures too. A word on a bad phone line that you only catch once someone repeats it. A face in a crowd that jumps out, once you know who you're looking for."),
 S("w8", "So one look can change what you see for months. Does the same thing work on sound?", music="calm"),
]})

# ---------------------------------------------------------------- 3. sine-wave speech (+ the cutaway: picture A in colour, never named)
ch.append({"id": "c3_whistles", "title": "Whistles that turn into words", "music": "explain", "beats": [
 S("e1", "Here's a sound made from just three whistling tones, sliding up and down. Listen closely.", pause=0.3, music="silence"),
 H("sws1", 3.2),
 S("e2", "What was that? Birds? A broken robot? Most people hear whistles.", pause=0.4),
 S("e3", "It was a sentence. This one. Where were you a year ago?", pause=0.5),
 S("e4", "Now listen to the whistles again.", pause=0.2),
 H("sws2", 3.2),
 S("e5", "Did they talk this time? For most people, the whistles suddenly say the words. And once they do, it's hard to make them stop.", music="explain"),
 S("e6", "If you heard words both times, or never, that's normal too. Ears and speakers vary."),
 S("e7", "Sounds like this were first tested in nineteen eighty-one. Listeners who were told nothing often heard science fiction sounds, computer bleeps, or whistles. Told it was a sentence, many could write it down."),
 S("e8", "The whistles never changed. What changed is what your brain was listening for.", pause=0.3),
 S("e8b", "It's the same feeling as a song lyric you've always misheard. Once you read the real words, the song often never sounds the same again.", pause=0.2),
 S("e9", "Let's give your eyes a short break before the next one.", music="calm"),
 H("brk", 4.0),
]})

# ---------------------------------------------------------------- 4. the trick cards
ch.append({"id": "c4_cards", "title": "A card that doesn't exist", "music": "explain", "beats": [
 S("k1", "Back to your eyes, but faster. I'll show you five playing cards, one at a time. Name each one, out loud if you can."),
 S("k2", "Ready? Here they come.", pause=0.2, music="stare"),
 H("deal", 4.6),
 S("k3", "What was the third card?", pause=1.4),
 S("k4", "Many people say a six of hearts. Or a six of spades. Here it is again.", music="explain"),
 S("k5", "It's a six of spades. In red. A card that doesn't exist in a normal deck.", pause=0.3),
 S("k6", "If you caught it, well done. Plenty of people don't, at first."),
 S("k7", "This trick comes from nineteen forty-nine. Two psychologists, Jerome Bruner and Leo Postman, showed cards like this to twenty-eight students, in flashes that started at a hundredth of a second and slowly got longer."),
 S("k8", "Normal cards were named after about thirty milliseconds. Trick cards took about four times as long. Even at a full second, about one trick card in ten was still missed."),
 S("k9", "And while they waited, people named a normal card instead. Twenty-seven of the twenty-eight did that at least once. Some saw in-between colors, like a purple six of spades.", pause=0.3),
 S("k9b", "One student, faced with a trick card, gave up guessing: they weren't sure whether it was a spade or a heart, and said it didn't even look like a card anymore.", pause=0.2),
 S("k10", "A later study found the slowdown mostly when trick cards were mixed in with normal ones. That still fits the idea. What your brain expects gets there first."),
 S("k11", "And expecting doesn't only change what you see. It changes what you think other people can see.", music="calm"),
]})

# ---------------------------------------------------------------- 5. the broken sentence + the tapped song (curse of knowledge)
ch.append({"id": "c5_knock", "title": "A song only you can hear", "music": "explain", "beats": [
 S("r1", "Read this.", pause=2.6),
 S("r2", "Hard? It says, you can read this now.", pause=1.2),
 S("r3", "And now you can. Same broken marks. You can't make them unreadable again."),
 S("r4", "One more. I'll knock out a song on a table, just the rhythm. Try to name it.", pause=0.2, music="silence"),
 H("knock1", 5.0),
 S("r5", "Any idea? Most people have none.", pause=0.6),
 S("r6", "It was happy birthday. Listen again.", pause=0.2),
 H("knock2", 5.0),
 S("r7", "Now you can almost hear the tune, can't you? It feels obvious. Half a minute ago, it wasn't.", music="explain"),
 S("r8", "In a study at Stanford in nineteen ninety, students tapped well-known songs, like happy birthday, and other students tried to name them. The tappers expected about half to be guessed. Out of a hundred and twenty songs, the listeners got three."),
 S("r9", "The tappers heard the tune in their heads the whole time. They couldn't imagine hearing only knocks. Researchers call this the curse of knowledge. Once you know something, it's very hard to imagine not knowing it.", pause=0.3),
 S("r9b", "There's a twin of this for events. In a classic study from nineteen seventy-five, people who were told how a historical event turned out judged that outcome as more likely than people who weren't told. And they didn't realize the knowledge had changed their judgment. It's called hindsight bias. Once you know the ending, it looks obvious all along.", pause=0.3),
 S("r10", "It's the same thing your brain did with the blobs, the whistles and the card. What you know doesn't sit on top of what you sense. It goes into it.", music="calm"),
]})

# ---------------------------------------------------------------- 6. ending: picture A returns
ch.append({"id": "c6_unsee", "title": "You can't go back", "tail": 1.3, "music": "calm", "beats": [
 S("z1", "So here's what all of this shares. What you see and hear isn't a recording. Your brain builds it, from what reaches your eyes and ears, and from everything it already knows."),
 S("z2", "Most of the time, that makes you fast. You recognize a friend in the dark, and a word in a noisy room."),
 S("z3", "But once your brain has a good guess, it doesn't give it back. That's why you can't unsee it.", pause=0.4),
 S("z3b", "And that's not a flaw. It's how seeing works. The blobs didn't change, the whistles didn't change, and the knocks didn't change. Every time, the new part was in you."),
 S("z4", "Which brings us back to the first picture. Look at it now.", music="finale"),
 H("zhold", 4.0),
 S("z5", "For many people, it's suddenly there. An elephant. Trunk down, facing left.", pause=0.4),
 S("z6", "I never told you. But you did see it. During the short break, a few minutes ago. The same picture, in color. One look was enough, and that kind of learning can last for months.", pause=0.4),
 S("z7", "If it still looks like blobs, look for the trunk on the left. Once you find it, you won't lose it."),
 S("z8", "Now try to see only blobs, the way you did at the start. Most likely, you can't."),
]})

json.dump({"slug": "long-cant-unsee-yet", "voice": {"speed": 0.9, "gap": 0.34}, "chapters": ch}, open(Path(__file__).parent / "script.json", "w"), indent=1)
print(sum(len(b.get("say", "").split()) for c in ch for b in c["beats"]), "words,", sum(len(b.get("say", "")) for c in ch for b in c["beats"]), "characters")
