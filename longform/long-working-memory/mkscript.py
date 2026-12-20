#!/usr/bin/env python3
"""The narration script for "Memory Test: Your Mind Can Hold About Four Things" (slug long-working-memory): writes script.json.
Run: python3 long-working-memory/mkscript.py.  Every factual line maps to a row in long-working-memory/sources.md.

Stimuli (shown on screen only, never read out): warm-up letters K F R (from 389), later rounds R K T (from 572) and
F T K (from 461); digit strings 48163 / 7295184 / 361947285; chunk letters FB IDN AU SAC IA, then FBI DNA USA CIA;
sound-alike letters B G V P T D; different-sounding letters F K Y W R Q; the "the the the" letters H M X L S J."""
import json
from pathlib import Path
def S(id, say, **k): return {"id": id, "say": say, **k}
def H(id, hold, **k): return {"id": id, "hold": hold, **k}
ch = []

# ---------------------------------------------------------------- 1. the claim, and the warm-up round (the open loop)
ch.append({"id": "c1_warmup", "title": "A memory test", "lead": 0.35, "music": "intro", "beats": [
 S("h1", "This is a memory test. And here's the claim. Your mind can hold about four things at once. Not seven. About four. In the next ten minutes, you'll fill it up until it spills, and you'll see the limit on your own brain."),
 S("w1", "Let's start with a warm-up. Three letters. Read them once.", music="stare"),
 H("lets1", 3.0),
 S("w2", "Now keep them in your head, and count backwards out loud, by threes, from three hundred and eighty-nine. Go.", tts="Now keep them in your head, and count backwards out loud, by threes, from three hundred and eighty-nine. Go."),
 H("count1", 18.0),
 S("w3", "Stop. What were the three letters? Say them.", pause=2.4),
 S("w4", "K, F, R. If you got them, you're like most people on their first try. Eighteen seconds of counting, and the letters were still there.", tts="Kay, eff, are. If you got them, you're like most people on their first try. Eighteen seconds of counting, and the letters were still there.", music="explain"),
 S("w5", "Remember how easy that felt. We'll do it again at the very end, and for many people, it goes very differently.", pause=0.3, music="calm"),
]})

# ---------------------------------------------------------------- 2. test 1: digit span (first spill), Miller's seven (re-hook near 3:00)
ch.append({"id": "c2_digits", "title": "How many digits?", "music": "stare", "beats": [
 S("d1", "Test one. Digits. They appear one at a time. When they're gone, say them back, in order. First, five digits."),
 H("dig5", 5.6),
 S("d2", "Go.", pause=3.2),
 S("d3", "Check.", pause=1.8),
 S("d3n", "Now seven."),
 H("dig7", 7.6),
 S("d4", "Go.", pause=4.0),
 S("d5", "Check.", pause=1.8),
 S("d5n", "Now nine."),
 H("dig9", 9.6),
 S("d6", "Go.", pause=4.6),
 S("d6c", "Check.", pause=2.0),
 S("d7", "Most people find five easy, start to wobble around seven, and lose nine somewhere in the middle. For most adults, the edge falls somewhere around six to eight digits. If nine was easy for you, hold that thought. You may already be using a trick.", music="explain"),
 S("d8", "This isn't a score. The number moves with the kind of items, and with the tricks you use."),
 S("d9", "In nineteen fifty-six, the psychologist George Miller wrote a famous paper about this limit. He called it the magical number seven, plus or minus two. And seven stuck. It's in textbooks, and it's still the number most people know."),
 S("d10", "But seven isn't the size of your memory. Miller himself treated it as a rough figure, not a fixed limit. Seven is what you get when you cheat. And you probably cheated twice, without noticing. Let me show you the first trick.", pause=0.3, music="calm"),
]})

# ---------------------------------------------------------------- 3. test 2: chunking, and the runner who reached about 80 digits
ch.append({"id": "c3_chunks", "title": "Twelve letters, four things", "music": "stare", "beats": [
 S("k1", "Test two. Twelve letters. You'll see them for four seconds. Try to keep all of them."),
 H("ltr1", 4.0),
 S("k2", "Gone. How many can you say back?", pause=3.0),
 S("k3", "Most people lose the end, or the middle. Now, the same twelve letters, in the same order. Just spaced differently.", music="explain"),
 H("ltr2", 4.0),
 S("k4", "F B I, D N A, U S A, C I A. Easy, right? Same letters. But now they're four things, not twelve.", tts="F, B, I. D, N, A. U, S, A. C, I, A. Easy, right? Same letters. But now they're four things, not twelve."),
 S("k5", "Psychologists call these chunks. By this account, your memory counts chunks, not letters or digits. And anything you already know can become one. A word. A date. A phone number you've dialed a hundred times."),
 S("k6", "If seven digits felt fine, you probably did this without trying. Seven two nine became one rhythm, five one eight another."),
 S("k7", "Now, how far can it go? In one study, a student known as S F practiced digit span for about an hour, a few times a week. He was a keen runner. And he started hearing digits as running times. Three, four, nine, two? Three minutes, forty-nine point two seconds. Close to a world record for the mile.", tts="Now, how far can it go? In one study, a student known as S. F. practiced digit span for about an hour, a few times a week. He was a keen runner. And he started hearing digits as running times. Three, four, nine, two? Three minutes, forty-nine point two seconds. Close to a world record for the mile.", music="calm"),
 S("k8", "After more than two hundred and thirty hours of practice, his span went from seven digits to seventy-nine.", tts="After more than two hundred and thirty hours of practice, his span went from seven digits to seventy-nine."),
 S("k9", "But here's the catch. When he was tested on letters, his span was ordinary again. His space hadn't grown. He had learned to pack digits into bigger chunks.", pause=0.3),
]})

# ---------------------------------------------------------------- 4. test 3: colored squares, the real limit (re-hook near 6:00)
ch.append({"id": "c4_squares", "title": "Did one change?", "music": "stare", "beats": [
 S("q1", "So what's left when you can't cheat? Test three. No words, no rhythm. Colored squares, for half a second. Then a short blank. Then they come back, and you say: same, or different. Did one of them change color?"),
 S("q2", "Two squares. Watch."),
 H("sq2", 2.0),
 S("q3", "Same, or different?", pause=1.4),
 S("q4", "Different. The left one changed. Now four."),
 H("sq4", 2.0),
 S("q5", "Same, or different?", pause=1.6),
 S("q6", "Same. Nothing changed. Six."),
 H("sq6", 2.0),
 S("q7", "Same, or different?", pause=1.8),
 S("q8", "Different. Did you catch which one? Now eight."),
 H("sq8", 2.0),
 S("q9", "Same, or different?", pause=1.8),
 S("q10", "Different, again. Bottom right. If you were sure, well done. Most people aren't.", music="explain"),
 S("q11", "This is a real experiment. In the original version, the squares were shown for just a tenth of a second. With one, two or three squares, people were almost always right. From about four, they started to miss changes, and with more squares, they got closer and closer to guessing."),
 S("q12", "When researchers count what people actually hold in tests like this, the answer keeps landing near four. One leading estimate, from many kinds of experiments, is about three to five chunks, when people can't rehearse or group things. That's where the claim comes from. Not seven. About four.", pause=0.3, music="calm"),
]})

# ---------------------------------------------------------------- 5. test 4: the inner voice (sound-alike letters, "the the the", long words)
ch.append({"id": "c5_voice", "title": "Your inner voice", "music": "stare", "beats": [
 S("v1", "So why did seven digits work, when the squares stopped near four? The second trick. Your inner voice. While you held those digits, you were probably saying them to yourself, over and over. Test four takes that voice away."),
 S("v2", "First, six letters. Read them, then say them back."),
 H("bg6", 4.0),
 S("v3", "Go.", pause=3.0),
 S("v4", "Now six different letters."),
 H("fk6", 4.0),
 S("v5", "Go.", pause=3.0),
 S("v6", "For most people, the second set was easier. Read the first set out loud. B, G, V, P, T, D. They all rhyme. The second set doesn't. Researchers found this decades ago. Letters that sound alike are harder to keep in order, even when you only see them.", tts="For most people, the second set was easier. Read the first set out loud. Bee, gee, vee, pee, tee, dee. They all rhyme. The second set doesn't. Researchers found this decades ago. Letters that sound alike are harder to keep in order, even when you only see them.", music="explain"),
 S("v7", "That tells you something. You read with your eyes, but you hold the letters as sounds. One leading model calls it a loop. A short stretch of inner speech that you keep repeating, so it doesn't fade."),
 S("v8", "Let's jam the loop. Six more letters. This time, while they're on screen, say the word the, out loud, over and over. The, the, the. Don't stop until I say go.", music="stare"),
 H("th6", 5.0),
 S("v9", "Go. What were they?", pause=3.0),
 S("v10", "H, M, X, L, S, J. For many people, that one was much harder. In experiments like this, saying something irrelevant out loud cuts how much people can hold. If yours survived, you may have pictured the letters instead. That's a different store, and it's small too.", tts="Aitch, em, ex, el, ess, jay. For many people, that one was much harder. In experiments like this, saying something irrelevant out loud cuts how much people can hold. If yours survived, you may have pictured the letters instead. That's a different store, and it's small too.", music="explain"),
 S("v11", "The loop also explains a strange result. In one classic study, people remembered more short words than long ones, from lists of the same size. Long words take longer to say, and in the loop model, that means fewer of them fit.", pause=0.3, music="calm"),
]})

# ---------------------------------------------------------------- 6. the warm-up again: interference, the myth-check, the ending (open loop paid off)
ch.append({"id": "c6_crowd", "title": "The warm-up, again", "tail": 1.3, "music": "explain", "beats": [
 S("e1", "So here's the picture. About four things, without tricks. More with chunks and your inner voice. And now, the warm-up. Most likely, you held three letters for eighteen seconds, easily. Let's do it again. Same rules.", music="stare"),
 H("lets2", 3.0),
 S("e2", "Count backwards by threes, out loud, from five hundred and seventy-two. Go.", tts="Count backwards by threes, out loud, from five hundred and seventy-two. Go."),
 H("count2", 18.0),
 S("e3", "Stop. The letters?", pause=2.4),
 S("e4", "R, K, T. One more round. Read them.", tts="Are, kay, tee. One more round. Read them."),
 H("lets3", 3.0),
 S("e5", "From four hundred and sixty-one, by threes. Go.", tts="From four hundred and sixty-one, by threes. Go."),
 H("count3", 18.0),
 S("e6", "Stop. The letters?", pause=2.6, music="silence"),
 S("e7", "F, T, K. Harder this time? For many people, the letters from earlier rounds get in the way. You might even have said an R from before.", tts="Eff, tee, kay. Harder this time? For many people, the letters from earlier rounds get in the way. You might even have said an are from before.", music="finale"),
 S("e8", "In nineteen fifty-nine, two researchers ran this exact kind of task, round after round. After eighteen seconds of counting, people recalled the letters only about one time in ten. It looked like memories simply fade in seconds."),
 S("e9", "Then another team looked at the very first round on its own. Almost no forgetting, even after eighteen seconds. The forgetting came in later rounds. Time alone wasn't erasing the letters. Old letters were crowding out the new ones."),
 S("e10", "That's one reason your first try was easy. Nothing old was in the way. By the third round, old letters were competing with the new ones."),
 S("e11", "And can you train four into seven? Brain training games mostly make you better at the games. A large review found little evidence that it spreads to everyday thinking. Even S F, with seventy-nine digits, had an ordinary span for letters. What grows is the size of the chunks, not the number of places.", tts="And can you train four into seven? Brain training games mostly make you better at the games. A large review found little evidence that it spreads to everyday thinking. Even S. F., with seventy-nine digits, had an ordinary span for letters. What grows is the size of the chunks, not the number of places."),
 S("e12", "So that was the memory test. By one leading estimate, your mind holds about four things. Not seven. About four. The trick is what you put in each one.", pause=0.4),
]})

json.dump({"slug": "long-working-memory", "voice": {"speed": 0.9, "gap": 0.34}, "chapters": ch}, open(Path(__file__).parent / "script.json", "w"), indent=1)
print(sum(len(b.get("say", "").split()) for c in ch for b in c["beats"]), "words,", sum(len(b.get("tts", b.get("say", ""))) for c in ch for b in c["beats"]), "characters,", sum(b.get("hold", 0) for c in ch for b in c["beats"]), "s of holds")
