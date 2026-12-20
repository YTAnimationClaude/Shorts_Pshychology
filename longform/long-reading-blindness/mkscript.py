#!/usr/bin/env python3
"""Narration for the automatic long video "Can You Read This? Your Brain Will Get It Wrong" (slug long-reading-blindness):
writes long-reading-blindness/script.json.  Run: python3 long-reading-blindness/mkscript.py.  Every factual line maps to a row in sources.md."""
import json
from pathlib import Path
def S(id, say, **k): return {"id": id, "say": say, **k}
def H(id, hold, **k): return {"id": id, "hold": hold, **k}
ch = []

# ---------------------------------------------------------------- 1. hook: doubled words in triangles; the open loop (six hidden mistakes)
ch.append({"id": "c1_signs", "title": "Can you read this?", "lead": 0.35, "music": "intro", "beats": [
 S("h1", "Can you read these? Read all three out loud. Go.", music="stare"),
 H("r1", 4.0),
 S("h2", "Paris in the spring. Once in a lifetime. A bird in the hand. Now read them again, slowly, one word at a time.", pause=0.1),
 H("r2", 3.5),
 S("h3", "Every sign says one word twice. The the. A a. The the. Nothing was hidden. The extra word sits right there, at the start of a line, and many people read straight past it.", music="explain", pause=0.3),
 S("h4", "So here's a test that runs in the background. Over the next few minutes, the words on screen will hide six more mistakes. Five doubled words, and one missing word. I won't point at them. Keep count. At the end of the video, I'll show you every one.", pause=0.4),
 S("h5", "This isn't a party trick that only works on signs. In one eye-tracking study, fifty-one students read sentences and looked for mistakes. When a small word like the was doubled, they missed it about half the time. When a bigger word was doubled, they usually caught it. And it wasn't just that their eyes skipped it. Even when their eyes landed on both copies, they often missed it.", pause=0.3),
 S("h6", "Your brain doesn't read every word you look at. It reads what it expects to be there. In the next ten minutes, I'll prove it on you five more ways.", music="calm"),
]})

# ---------------------------------------------------------------- 2. count the T's: the missing-letter effect, how the eyes move
ch.append({"id": "c2_tees", "title": "Count the T's", "music": "explain", "beats": [
 S("t1", "Test two. Count every letter T in this text. Capital or small, every single one. You have twenty seconds. Go.", music="stare"),
 H("q1", 20.0),
 S("t2", "Stop. How many did you get?", pause=0.8),
 S("t3", "There are thirty-three. Many people come up short, and the ones they miss tend to hide in one little word. The.", music="explain", pause=0.3),
 S("t4", "It's called the missing-letter effect. In the nineteen seventies, the psychologist Alice Healy had people circle every T in a page of prose. They missed it in the word the more often than in other words. And in a later test, the more common a word was, the more often its letters slipped by.", pause=0.2),
 S("t5", "Here's why. Your eyes don't glide along a line. They jump, about seven to nine letters at a time, and stop for about a quarter of a second. Short, common words are often skipped completely. Your brain picks them up from the corner of your eye, before your eyes get there. One leading idea: it grabs them as one familiar shape, not as letters.", pause=0.2),
 S("t6", "In one study, readers' eyes skipped over a the about as often when it made no sense in the sentence as when it did. Your brain seems to see the shape of the and move on.", pause=0.3),
 S("t7", "So your brain skims the little words. But surely it reads the big ones letter by letter? Let's test that, with the most famous paragraph on the internet.", music="calm"),
]})

# ---------------------------------------------------------------- 3. jumbled letters: the "Cambridge study" myth
ch.append({"id": "c3_jumble", "title": "The Cambridge paragraph", "music": "explain", "beats": [
 S("j1", "Test three. Read this.", music="stare"),
 H("u1", 6.0),
 S("j2", "Most people can read that, and it feels almost easy. When a version of this spread by email in two thousand three, it said a study at Cambridge University had proved the order of letters doesn't matter.", music="explain", pause=0.2),
 S("j3", "Now read this one.", music="stare"),
 H("u2", 5.0),
 S("j4", "Much harder. Same idea, but now the first letters moved. And that's the first crack in the famous claim. The second: there was no Cambridge study. A researcher at Cambridge went looking for it, and found nothing.", music="explain", pause=0.3),
 S("j5", "And the order does matter. In one study, the reading scientist Keith Rayner and his colleagues tracked readers' eyes on jumbled sentences. Jumbling the middle letters slowed reading by about a tenth. Jumbling the last letters, by about a quarter. Jumbling the first letters, by more than a third.", pause=0.3),
 S("j6", "So your brain doesn't read a word strictly letter by letter, in order. It keeps a rough sense of which letters are there, gives the first and last ones extra weight, and lets the sentence fill in the rest. Look how many short words in that paragraph weren't jumbled at all.", pause=0.2),
 S("j7", "It's doing the work. It just hides the work from you. And it's doing something even stranger with the spot your eyes are pointing at, right now.", music="calm"),
]})

# ---------------------------------------------------------------- 4. the reading window (moving-window studies), speed-reading myth-check
ch.append({"id": "c4_window", "title": "Your reading window", "music": "explain", "beats": [
 S("w1", "Test four. Look at the yellow dot. Keep your eyes right on it, and don't move them.", music="stare"),
 H("v1", 3.0),
 S("w2", "Without moving your eyes, try to read the last word on the line.", pause=0.1),
 H("v2", 4.0),
 S("w3", "Harder than you expected? For most people, only a few letters on either side of the dot are sharp. The rest is a blur of shapes. Yet when you read normally, the whole line feels clear.", music="explain", pause=0.3),
 S("w4", "In the nineteen seventies, George McConkie and Keith Rayner tested this with a clever trick. People read on a screen that tracked their eyes. Only a small window of text around where they were looking was real. Everything outside it was turned into junk letters, and the window moved with every glance.", pause=0.2),
 S("w5", "When the window was small, reading slowed down. Make it wider and wider, and at some point it stops mattering. That point shows how much a reader really uses: about fifteen letters to the right of where the eyes land, and only about four to the left.", pause=0.2),
 S("w6", "It's lopsided because English runs left to right. In readers of Hebrew, which runs right to left, the window leans the other way. Your brain is always peeking ahead at the next word. That's how it could skip the the. It had already read it, in the preview.", pause=0.3),
 S("w7", "Which raises a tempting idea. If you could stretch that window, could you take in a whole page at a glance? Some speed-reading courses promise something like that."),
 S("w8", "In twenty sixteen, a team of reading scientists reviewed the evidence. You can go faster, but you understand less. Doubling or tripling your speed and still understanding as much is unlikely. What speed reading mostly trains is skimming.", pause=0.3),
 S("w9", "And speed isn't the only place your brain cuts corners. Sometimes it reads every single word and still gets the sentence wrong.", music="calm"),
]})

# ---------------------------------------------------------------- 5. garden paths and good-enough reading
ch.append({"id": "c5_garden", "title": "Sentences that trip you", "music": "explain", "beats": [
 S("g1", "Test five. Read this sentence, once.", music="stare"),
 H("e1", 3.0),
 S("g2", "Did it break? Many people read the old man as a person, then hit the boat and stall. Read it this way. The old, meaning old people, man the boat. They crew it.", music="explain", pause=0.3),
 S("g3", "Try this one.", music="stare"),
 H("e2", 3.5),
 S("g4", "It means, the horse that was raced past the barn fell down. These are called garden-path sentences, because they lead you up the garden path. Your brain doesn't wait for the end of a sentence. It picks a meaning word by word, and when the sentence turns, it has to back up.", music="explain", pause=0.2),
 S("g5", "You can watch it happen. In a classic eye-tracking study, Lyn Frazier and Keith Rayner had people read sentences like these. At the word where the first reading broke, the eyes often jumped back to the part that had led them astray.", pause=0.3),
 S("g6", "Last one. Read it, then answer the question.", music="stare"),
 H("e3", 5.0),
 S("g7", "If you said yes, you're with many readers in one study. But read it again. Anna dressed herself. The baby played in the crib. The sentence never says Anna dressed the baby. With a comma after dressed, far fewer people made that mistake.", music="explain", pause=0.3),
 S("g8", "Your brain fixed the sentence, but kept a piece of its first, wrong reading. The psychologist Fernanda Ferreira calls this good-enough processing. Your brain builds a meaning that's good enough to move on, not a perfect one.", pause=0.2),
 S("g9", "Most of the time, good enough is great. It's what lets you read fast. But it means some of what you read was never on the page.", music="calm"),
]})

# ---------------------------------------------------------------- 6. the six hidden mistakes, ending
ch.append({"id": "c6_six", "title": "The six mistakes", "tail": 1.3, "music": "explain", "beats": [
 S("s1", "Which brings me back to the test that's been running. In the few minutes after the signs, the words on screen hid six mistakes. How many did you find?", pause=1.0, music="tension"),
 S("s2", "Here they are. One. The the, split across two lines. Two. It it. Three. In in. Four. A a. Five, a missing word. Your eyes jump across page. There should have been a the. And six. Of of.", music="finale", pause=0.4),
 S("s3", "If you found all six, you read like a proofreader. If you found fewer, or none, your brain did exactly what this whole video is about. It read ahead of your eyes, skipped the little words, filled the gaps, and handed you a sentence that was good enough. Not the one on the screen.", pause=0.3),
 S("s4", "That's not a flaw. A brain that checked every letter would read at a crawl. Yours bets on what's probably there, and most of the time, it's right. Not always.", pause=0.4),
 S("s5", "So. Can you read these?"),
]})

json.dump({"slug": "long-reading-blindness", "voice": {"speed": 0.9, "gap": 0.34}, "chapters": ch}, open(Path(__file__).parent / "script.json", "w"), indent=1)
print(sum(len(b.get("say", "").split()) for c in ch for b in c["beats"]), "words,", sum(len(b.get("say", "")) for c in ch for b in c["beats"]), "characters")
