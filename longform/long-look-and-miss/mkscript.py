#!/usr/bin/env python3
"""Narration for the automatic long video "Find the Odd One Out. Your Eyes Will Miss It" (slug long-look-and-miss):
writes long-look-and-miss/script.json.  Run: python3 long-look-and-miss/mkscript.py.  Every factual line maps to a row in sources.md."""
import json
from pathlib import Path
def S(id, say, **k): return {"id": id, "say": say, **k}
def H(id, hold, **k): return {"id": id, "hold": hold, **k}
ch = []

# ---------------------------------------------------------------- 1. hook: find the odd one out (pop-out), the gold key (open loop)
ch.append({"id": "c1_odd", "title": "Find the odd one out", "lead": 0.35, "music": "intro", "beats": [
 S("h1", "Find the odd one out. Go.", music="stare"),
 H("p1", 2.5),
 S("h2", "Easy. Now find it here.", pause=0.1),
 H("p2", 2.5),
 S("h3", "Fifteen times as many dots, and for most people, just as fast. Under a second. You didn't look for it. It found you.", music="explain", pause=0.3),
 S("h4", "In the next ten minutes, your eyes will find some things instantly, some painfully slowly, and miss some things they look right at.", pause=0.2),
 S("h5", "And one test runs the whole time. Somewhere in this video, a small gold key will show up. Just once. When you see it, say stop, out loud. At the end, I'll show you where it was.", pause=0.4),
 S("h6", "So why was that dot so easy? It was different in one simple way. Its color."),
 S("h7", "Your brain doesn't check those dots one by one. Color is picked up everywhere in your view at once, so the odd color simply pops out. Researchers call it pop-out. In the lab, a target that differs in one simple feature, like its color, is found in about the same time whether there are a few items or many.", pause=0.3),
 S("h8", "But what if the odd one out is different in two ways at once?", music="calm"),
]})

# ---------------------------------------------------------------- 2. conjunction search (the key appears during c2)
ch.append({"id": "c2_both", "title": "Color plus shape", "music": "explain", "beats": [
 S("t1", "Test two. Find the yellow T. Not a yellow L. Not a blue T. Watch the clock.", music="stare"),
 H("q1", 4.0),
 S("t2", "Got it? Now a bigger one. Same job. Find the yellow T.", pause=0.1),
 H("q2", 11.0),
 S("t3", "There it is. How long did that take you?", music="explain", pause=0.6),
 S("t4", "For most people, a lot longer than the dot. And the more letters there are, the longer it takes. If you found it fast, your eyes may simply have landed near it early. Try counting how many letters you checked first."),
 S("t5", "In nineteen eighty, the psychologists Anne Treisman and Garry Gelade measured this kind of search. When the target differed in one feature, adding more items barely slowed people down. When it was a mix of two features, like this yellow T, every extra item added time, as if people had to check them one at a time."),
 S("t6", "Treisman's idea was that your brain registers colors and shapes separately, all over the scene at once. But to know that the yellow and the T belong to the same thing, it has to put its attention right on it.", pause=0.2),
 S("t7", "Later research showed it isn't quite one by one. Your brain uses what it knows. You were looking for yellow, so your eyes mostly skipped the blue letters and checked the yellow ones. The researcher Jeremy Wolfe calls this guided search.", pause=0.3),
 S("t8", "So the more your target shares with everything around it, the less your brain can guide you. And sometimes, the very same two shapes can be easy or hard, depending on which one you look for.", music="calm"),
]})

# ---------------------------------------------------------------- 3. search asymmetry (re-hook near 3:00)
ch.append({"id": "c3_missing", "title": "Something that's missing", "music": "explain", "beats": [
 S("a1", "Test three. Find the circle with a line.", music="stare"),
 H("s1", 2.5),
 S("a2", "Quick. Now find the circle without a line.", pause=0.1),
 H("s2", 7.0),
 S("a3", "Here. That one was harder for most people. Same two shapes. Just swapped. If both felt easy, that's fine. In the lab, the gap shows up in the timing, and it grows with every circle you add.", music="explain", pause=0.3),
 S("a4", "Treisman found this too. A circle with a line, among plain circles, pops out. A plain circle, among circles with lines, has to be searched for."),
 S("a5", "Your brain is good at finding something that's there. The extra line is a signal, in a place where there should be nothing. But a line that's missing sends no signal at all. Nothing to pop out.", pause=0.3),
 S("a6", "And that's a problem, because the hardest thing to find isn't something small, or something hidden. It's something rare. So far, everything you looked for was there every time. Out in the world, what you're looking for usually isn't.", pause=0.3, music="tension"),
]})

# ---------------------------------------------------------------- 4. the rare target (bags), prevalence
ch.append({"id": "c4_rare", "title": "Rare things slip through", "music": "explain", "beats": [
 S("b1", "Test four. You're at the airport, checking bags. Count the scissors. One bag per second. Ready.", music="stare"),
 H("x1", 10.0),
 S("b2", "How many? Five. Half the bags. Now again. Count the scissors.", pause=0.1),
 H("x2", 20.0),
 S("b3", "How many this time? One. In bag fourteen. Did you catch it?", music="explain", pause=0.6),
 S("b4", "If you did, nice. You knew it was a test. But this is where real searchers slip."),
 S("b5", "In one study, people searched pictures of bags for tools, a bit like airport screeners. When a tool was in half the bags, they missed about seven in a hundred. When it was in just one bag in a hundred, they missed about thirty in a hundred."),
 S("b6", "The same tool. The same bags. Only how often it showed up had changed. When the answer is almost always no, your brain learns to say no, and to stop searching sooner. And most of the time, that pays off. Most bags really are fine. A searcher who quits early is usually right. Usually.", pause=0.2),
 S("b7", "Part of it is a no that comes too fast. In one follow-up study, people could take back their answer, and many of those extra misses went away. But in harder, more realistic bag searches, rare items were still missed more often."),
 S("b8", "Then researchers got millions of searches from a phone game called Airport Scanner. Players hunted for forbidden items in drawn bags. The rarest items, the ones in fewer than one bag in six hundred, were found only about a quarter of the time. Items that turned up in more than one bag in a hundred were found more than nine times in ten.", pause=0.3),
 S("b9", "So rare things slip through. But what happens after you find something?", music="calm"),
]})

# ---------------------------------------------------------------- 5. find them all; scene guidance (re-hook near 6:00)
ch.append({"id": "c5_more", "title": "Stopping too early", "music": "explain", "beats": [
 S("m1", "Test five. Find every pen on this desk. When you think you have them all, say done.", music="stare"),
 H("y1", 7.0),
 S("m2", "How many did you find? There are two. The yellow one, and this one, half under the paper.", music="explain", pause=0.3),
 S("m3", "If you stopped at one, you're in good company. Doctors who read X-rays noticed this decades ago and named it satisfaction of search. Find one thing, and the next one gets easier to miss."),
 S("m4", "Lab studies agree. Once people find one target, they're more likely to miss a second one in the same picture. Part of it is quitting too early, and part of it is that your attention is still busy with the first find.", pause=0.3),
 S("m5", "Last test. Find the mug.", music="stare"),
 H("z1", 3.0),
 S("m6", "Now find it in this kitchen.", pause=0.1),
 H("z2", 5.0),
 S("m7", "The same mug, the same size. But it's on the wall. Where did your eyes go first? If they went to the counter, that's your brain at work.", music="explain", pause=0.2),
 S("m8", "If the mug on the wall jumped out at you anyway, its color helped. But your brain also knows where mugs live. Before you search a kitchen, it sends your eyes to the counters, not the walls or the floor. In eye-tracking studies, people looked first where a thing usually is, and found it faster there.", pause=0.2),
 S("m9", "Researchers count about five things that steer your eyes. What stands out. What you're looking for. The scene. What you've found before. And what's worth finding."),
 S("m10", "All of it makes search fast. And all of it decides, before you even look, what you'll miss.", pause=0.3, music="calm"),
]})

# ---------------------------------------------------------------- 6. experts, the key, ending
ch.append({"id": "c6_key", "title": "The key", "tail": 1.3, "music": "explain", "beats": [
 S("k1", "Even experts. In one study, twenty-four radiologists searched lung scans for small nodules. In the last scan, researchers had placed a gorilla, forty-eight times the size of a typical nodule."),
 S("k2", "Twenty of the twenty-four didn't report it. And eye tracking showed that more than half of those who missed it had looked right at it.", pause=0.3),
 S("k3", "They weren't careless. They were doing exactly what they were trained to do. Looking hard for nodules. And a gorilla isn't one.", pause=0.4),
 S("k4", "Which brings me to the key. Did you say stop?", pause=1.0, music="tension"),
 S("k5", "Here it is. In test two, while you were hunting for the yellow T. Right in the middle, for four seconds.", pause=0.3),
 S("k6", "If you saw it, nice. If you didn't, think about what your brain was doing. It was set for T shapes. And the key showed up only once in the whole video. Rare, and not what you were searching for. Everything in this video, in one moment.", pause=0.4, music="finale"),
 S("k6b", "You know the feeling. You search the fridge for the butter, give up, and someone else finds it, right in front of you. Your eyes were there. Your search had already moved on.", pause=0.3),
 S("k7", "Your brain doesn't search everything. It guides your eyes with color, with shape, with where things belong, and it gives up when the answer is usually no. That's what makes you fast. And it's why you can look right at something, and miss it."),
 S("k8", "So. Find the odd one out."),
]})

json.dump({"slug": "long-look-and-miss", "voice": {"speed": 0.9, "gap": 0.34}, "chapters": ch}, open(Path(__file__).parent / "script.json", "w"), indent=1)
print(sum(len(b.get("say", "").split()) for c in ch for b in c["beats"]), "words,", sum(len(b.get("say", "")) for c in ch for b in c["beats"]), "characters")
