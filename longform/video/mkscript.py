#!/usr/bin/env python3
"""The narration script, as code (easier to edit than raw JSON): writes video/script.json.  Run: python3 video/mkscript.py"""
import json
from pathlib import Path
W = ["Bed", "Rest", "Awake", "Tired", "Dream", "Wake", "Snooze", "Blanket", "Doze", "Slumber", "Snore", "Nap", "Peace", "Yawn", "Drowsy"]
def S(id, say, **k): return {"id": id, "say": say, **k}
def H(id, hold, **k): return {"id": id, "hold": hold, **k}
ch = []
ch.append({"id": "c1_words", "title": "Listen to fifteen words", "lead": 0.35, "tail": 0.5, "music": "intro", "beats": [
 S("hook1", "By the end of this video, you'll remember something that never happened."),
 S("hook2", "And it starts right now.", pause=0.15),
 S("hook3", "I'm going to read you fifteen words. Don't write them down. Just listen.", pause=0.6, music="stare"),
 *[S(f"w{i+1}", w + ".", pause=0.8, speed=0.86) for i, w in enumerate(W)],
 S("q0", "Okay. Three quick questions. Answer out loud.", pause=0.25, music="calm"),
 S("q1", "Was the word blanket on that list?", pause=1.5),
 S("a1", "Yes. It was.", pause=0.25),
 S("q2", "Was the word table on the list?", pause=1.4),
 S("a2", "Nope. Easy.", pause=0.25),
 S("q3", "Was the word sleep on the list?", pause=2.2, music="silence"),
 S("r1", "If you said yes, you're in good company. In lab studies with this exact list, most people do.", music="explain"),
 S("r2", "And many say they can actually remember hearing it."),
 S("r3", "But I never said sleep.", pause=0.4),
 S("r4", "Here's the list. Bed, rest, dream, snooze. Every word points at sleep. It just isn't there."),
 S("r5", "You remembered a word that came from you, not from me.", pause=0.4),
 S("p1", "That took about a minute. And it's the smallest trick your memory plays."),
 S("p2", "In the next nine minutes, I'll run four more experiments on it."),
 S("p3", "One of them has already started.", pause=0.25),
 S("p4", "And at the end, you'll see why your brain is built this way."),
]})
ch.append({"id": "c2_scene", "title": "Watch this scene", "music": "calm", "beats": [
 S("s1", "Experiment two. Watch this short scene carefully. I'll ask you about it later.", pause=0.2),
 S("s1b", "You don't need to memorize anything. Just watch.", pause=0.3, music="silence"),
 H("clip", 9.0),
 S("s2", "Got it? Good. Hold on to that.", music="explain"),
]})
ch.append({"id": "c3_penny", "title": "Pick the real penny", "music": "explain", "beats": [
 S("y1", "Experiment three. Here's something you've seen thousands of times. A penny."),
 S("y2", "So this should be easy. Only one of these four is the real thing."),
 S("y3", "Which way does Lincoln face? And where does the word liberty go?"),
 S("y4", "A, B, C, or D. Lock in your answer.", pause=0.2, music="stare"),
 H("ythink", 4.5),
 S("y5", "It's C. Lincoln faces right, and liberty sits behind his back.", music="explain"),
 S("y6", "If you missed it, you're in the majority. In a classic study, thirty-six American adults were shown fifteen drawings of a penny. Only one was correct."),
 S("y7", "Fewer than half of them picked it."),
 S("y8", "You'd think seeing something thousands of times would save it. But seeing isn't saving."),
 S("y9", "Your memory kept what it needed. Small. Copper colored. Some guy's face. That's enough to tell a penny from a dime."),
 S("y10", "The rest was never stored. So a memory starts out as a sketch."),
 S("y11", "Here's the strange part, though. It doesn't feel like a sketch."),
]})
ch.append({"id": "c4_challenger", "title": "The morning after Challenger", "music": "calm", "beats": [
 S("n1", "January, nineteen eighty-six. The space shuttle Challenger breaks apart on live television."),
 S("n2", "The next morning, a psychologist named Ulric Neisser hands his students a questionnaire.", tts="The next morning, a psychologist named Ulric Nicer hands his students a questionnaire."),
 S("n3", "Where were you when you heard? Who told you? What were you doing?"),
 S("n4", "A hundred and six students write it all down, less than a day after it happened.", pause=0.3),
 S("n5", "About two and a half years later, he tracks down forty-four of them, and asks the same questions.", music="explain"),
 S("n6", "On average, their new stories scored under three out of seven against their own first answers."),
 S("n7", "And eleven of the forty-four, one in four, scored zero. A different place. Different people. A different story."),
 S("n8", "But here's the part that matters. They were sure.", music="calm"),
 S("n9", "Their average confidence was above four out of five."),
 S("n10", "Researchers saw the same pattern after September eleventh. Within a year, people's stories matched their first reports only about sixty percent of the time. Their confidence stayed high.", pause=0.3, music="explain"),
 S("n11", "That doesn't mean those memories are fiction. It means a memory can feel sharp, and still have drifted."),
 S("n12", "Which brings us back to that scene. The blue car, the stop sign, the crash."),
]})
ch.append({"id": "c5_questions", "title": "Three questions about the scene", "music": "tension", "beats": [
 S("k1", "Three questions. Answer fast."),
 S("k2", "One. About how fast was the blue car going when it smashed into the red car? Say a number.", pause=2.2),
 S("k3", "Two. Did you see any broken glass? Yes or no.", pause=1.8),
 S("k4", "Three. What kind of sign was on that corner?", pause=2.0, music="silence"),
 S("k5", "Let's watch it again.", pause=0.2),
 H("replay", 6.5),
 S("k6", "There was no broken glass. And that sign was a yield sign. I called it a stop sign, once, a minute ago.", music="explain"),
 S("k7", "If you caught all of that, nice work. Not everyone does."),
 S("k8", "These tricks come from the psychologist Elizabeth Loftus. In nineteen seventy-four, she showed people films of car crashes, then asked how fast the cars were going when they hit each other."),
 S("k9", "But for some people, she swapped one word. Hit became smashed."),
 S("k10", "Same films. The smashed group guessed about seven miles an hour faster."),
 S("k11", "A week later, she asked if they'd seen broken glass. There wasn't any. But in the smashed group, sixteen out of fifty said yes. In the hit group, seven."),
 S("k12", "And the sign? In a later study, people who were asked about the wrong sign picked the right picture only forty-one percent of the time. Without the misleading question, seventy-five."),
 S("k13", "Not every one of these results holds up perfectly. A recent, much larger study didn't find that speed gap. But the core finding has been repeated for fifty years. What you hear after an event can blend into your memory of it."),
 S("k14", "The memory doesn't just fade. It gets edited. After the fact. By a question.", pause=0.3),
 S("k15", "And that matters outside of a video. In the United States, mistaken eyewitness identifications played a part in about seven out of ten of the first three hundred seventy-five convictions overturned by DNA evidence.", music="calm"),
]})
ch.append({"id": "c6_invent", "title": "Lost in the mall", "music": "explain", "beats": [
 S("m1", "So a few words can edit a memory. Can they build one from nothing?"),
 S("m2", "Loftus tried that too. Twenty-four volunteers each got a booklet with four stories from their own childhood, supplied by a relative."),
 S("m3", "Three were true. One was invented. The time you got lost in a shopping mall at age five, cried, and were helped by an elderly stranger."),
 S("m4", "After two interviews, six of the twenty-four said they remembered the mall. Some added details nobody had given them."),
 S("m5", "It was a small study, and people have argued about it ever since. But a replication five times the size found about one in three."),
 S("m6", "Another team showed twenty people a doctored photo of themselves as a kid, riding in a hot air balloon."),
 S("m7", "After three interviews, ten of them remembered at least part of the ride."),
 S("m8", "Not everyone. And not instantly. But a whole event can be built from a suggestion, a little imagination, and time."),
 S("m9", "So a memory can start as a sketch, drift for years, get edited by a single word, and even be built from scratch.", pause=0.2),
 S("m10", "At this point, you might be wondering what you can trust at all."),
]})
ch.append({"id": "c7_why", "title": "Why memory works this way", "music": "calm", "beats": [
 S("v1", "So is your memory just broken? That's the obvious conclusion. And it's probably the wrong one."),
 S("v2", "In one American survey, sixty-three percent of people agreed that memory works like a video camera."),
 S("v3", "But your brain doesn't keep a recording. It keeps pieces. A place. A face. A feeling. The gist.", music="explain"),
 S("v4", "When you remember, it rebuilds the scene from those pieces, and fills the gaps with its best guess."),
 S("v5", "That's where sleep came from. Every word pointed at it, so the idea lit up in your head. Later, your brain couldn't tell: did I hear that, or did I think it?"),
 S("v6", "But why build memory like that? One leading idea is that memory isn't really for the past."),
 S("v7", "When people imagine their future, brain scans show much of the same network at work as when they remember."),
 S("v8", "And in one small study, most of the patients who had lost their memories to brain damage also struggled to imagine new scenes."),
 S("v9", "A system that can take the past apart can recombine it, to rehearse a tomorrow that hasn't happened yet.", music="finale"),
 S("v10", "The price is that, sometimes, it recombines a yesterday that never happened either.", pause=0.5),
]})
ch.append({"id": "c8_end", "title": "One last test", "tail": 10.0, "music": "calm", "beats": [
 S("e1", "One last test. And now you know the trick, so this should be easy."),
 S("e2", "Back to the fifteen words. Was pillow on the list?", pause=2.2, music="silence"),
 S("e3", "No. It never was.", music="explain"),
 S("e4", "If you said yes anyway, that's normal. In one study, even people who were warned about this trick in advance still fell for it about half the time."),
 S("e5", "Which brings me to the experiment that started when this video did.", music="calm"),
 S("e6", "The whole time, this background has been slowly changing color.", pause=0.3),
 S("e7", "This is where we started. And this is now.", pause=0.6, music="explain"),
 S("e8", "Slow changes like that are easy to miss, because you can't compare now with then. Then was never saved. Only your best guess at it."),
 S("e9", "So. Fifteen words. No sleep. No pillow.", pause=0.25, music="finale"),
 S("e10", "And you'll remember this video. Well. Your version of it."),
]})
json.dump({"slug": "false-memory", "voice": {"speed": 0.9, "gap": 0.34}, "chapters": ch}, open(Path(__file__).parent / "script.json", "w"), indent=1)
print(sum(len(b.get("say", "").split()) for c in ch for b in c["beats"]), "words")
