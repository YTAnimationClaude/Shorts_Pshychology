#!/usr/bin/env python3
"""Narration for the automatic long video "You'll See Faces That Aren't There. Watch" (slug long-faces-never-drawn):
writes long-faces-never-drawn/script.json.  Run: python3 long-faces-never-drawn/mkscript.py.  Every factual line maps to a row in sources.md."""
import json
from pathlib import Path
def S(id, say, **k): return {"id": id, "say": say, **k}
def H(id, hold, **k): return {"id": id, "hold": hold, **k}
ch = []

# ---------------------------------------------------------------- 1. hook: the socket, the parade of twelve, the promise (open loop)
ch.append({"id": "c1_count", "title": "Count the faces", "lead": 0.35, "music": "intro", "beats": [
 S("h1", "This is a wall socket. Two slots and a hole. And you just saw a face.", music="stare"),
 S("h2", "You couldn't help it. Now, count. Every time you see a face, put up a finger. Twelve objects. Ready.", pause=0.2),
 H("p1", 12.4),
 S("h3", "How many fingers? For most people, nearly all twelve. A car. A house. A cheese grater. Every one of them looked back at you. If you counted fewer, that's fine. Some of these work better on some people than on others.", music="explain", pause=0.3),
 S("h4", "Here's the strange part. None of those was a face. Not one. And that stays true for the whole video. I will never draw a single face. Keep counting anyway. At the end, I'll show you how many faces you saw, and where you found them.", pause=0.4),
 S("h5", "Seeing faces in things has a name. Pareidolia. It isn't a glitch in a few odd brains. It's your face detector, doing what it does all day. In the next ten minutes, objects will show you moods, a gender, and eyes that follow you around the room."),
 S("h6", "But first. How fast does your brain decide that a socket has a face?", music="calm"),
]})

# ---------------------------------------------------------------- 2. how fast; two on top, one below; newborns and monkeys; why
ch.append({"id": "c2_fast", "title": "Faster than a thought", "music": "explain", "beats": [
 S("f1", "In one brain-scanning study, people looked at objects like these while sensors over their heads tracked their brain activity."),
 S("f2", "About a sixth of a second after a face-like object appeared, a brain area that responds to faces became active. At about the same moment it does for real faces.", pause=0.3),
 S("f3", "So the face comes first. Your brain sees it before you've had time to think. A moment later, you know it's a socket. But by then, the face is already there. And you can't unsee it.", pause=0.3),
 S("f4", "Try this. Which of these two looks more like a face?", music="stare"),
 H("w1", 3.0),
 S("f5", "Most people pick the one on the left. Two on top, one below. That's almost the whole recipe. If both looked a bit like faces to you, that's not wrong. They're the same three dots.", music="explain", pause=0.2),
 S("f6", "And you may have had it from your first days. In studies of newborn babies, they turned their eyes further to follow a simple pattern like a face than the same pieces scrambled."),
 S("f7", "Monkeys see faces in things too. In one study, five rhesus monkeys looked longer at objects that people see faces in than at similar objects without one. And their eyes went to the same places yours did: the parts that look like eyes and a mouth, much as they look at a real monkey face.", pause=0.3),
 S("f8", "Why build a brain that makes this mistake? One leading idea: missing a real face could cost you a lot. A friend, a rival, someone watching you. Seeing a face in a socket costs you almost nothing. So the detector is set to fire early, and often. It would rather be wrong in the safe direction.", pause=0.3),
 S("f9", "And it doesn't stop at face. It goes on to read what that face is feeling.", music="calm"),
]})

# ---------------------------------------------------------------- 3. moods (re-hook near 3:00)
ch.append({"id": "c3_mood", "title": "What mood is it in?", "music": "explain", "beats": [
 S("m1", "Quick. What mood is each one in? Say it out loud.", music="stare"),
 H("w2", 6.4),
 S("m2", "Surprised. Happy. Angry. Sad. Did you get most of them? Most people do, and fast. These are objects, and you still read them like faces.", music="explain", pause=0.3),
 S("m3", "Watch this. Same socket. I'll only turn its slots a little."),
 H("w3", 3.4),
 S("m4", "Two small turns, and the whole mood changes. Nothing else moved. The slots work like eyebrows. Tilt them in, and it looks angry. Tilt them up, and it looks worried.", pause=0.3),
 S("m5", "Researchers tested whether the brain reads these moods the way it reads real ones. When you judge a face's mood, the face you saw just before pulls your answer a little toward its own mood. They found that same pull between object faces and human faces, in both directions."),
 S("m6", "Their conclusion was that the brain doesn't throw these faces out as mistakes. It reads their mood with much the same machinery it uses on people.", pause=0.4),
 S("m6b", "It isn't only sockets. In one study, people marked eyes, a nose and a mouth on pictures of car fronts, and about a third of them saw a face in at least nine cars out of ten. They also rated how angry or friendly each car looked, and its shape predicted their answers, much as a face's shape does.", pause=0.3),
 S("m7", "So your brain gives these objects a face, and a mood. Next, it gives them something nobody planned. Is this one a man, or a woman?", music="tension"),
]})

# ---------------------------------------------------------------- 4. man or woman?
ch.append({"id": "c4_gender", "title": "Man or woman?", "music": "explain", "beats": [
 S("g1", "Next test. For each face, say man or woman. Go with your first answer, and keep count of how many you call a man.", music="stare"),
 H("w4", 8.4),
 S("g2", "How many men? If you're like most people, most of them. And there's nothing male about a tap.", music="explain", pause=0.3),
 S("g3", "In one study, researchers showed two hundred and fifty-six object faces like these to more than three thousand eight hundred adults online. For each one, people chose man, woman, or neither. The object faces were called male about four times as often as female."),
 S("g4", "It wasn't the objects. When pictures of similar objects had no face in them, people called them male and female about equally. And it wasn't who was looking. Women and men both showed the bias."),
 S("g5", "In a later study, children as young as about five did it too.", pause=0.3),
 S("g5b", "Now look at them again, and try to see each one as a woman. For many people, that takes a little effort. The first answer came by itself.", pause=0.3),
 S("g6", "Why? Nobody knows for sure. One idea is that a face with very little detail gets the brain's default label. And for most people, that default seems to be male. If yours came out differently, that's fine. This is an average, not a rule.", pause=0.4),
 S("g7", "So far, these faces have just sat there. Now one of them is going to look at you. And it won't stop.", music="tension"),
]})

# ---------------------------------------------------------------- 5. eyes that follow you; the Mona Lisa as a myth-check (re-hook near 6:00)
ch.append({"id": "c5_eyes", "title": "Eyes that follow you", "music": "explain", "beats": [
 S("e1", "This is a pizza. Two olive slices and a pepper. Look at it straight on. It's looking at you.", music="stare"),
 S("e2", "Now move. Lean your head to the left. Then to the right. Or tilt your phone."),
 H("w5", 5.0),
 S("e3", "It followed you, didn't it? For most people, those eyes keep pointing right at them, wherever they are.", music="explain", pause=0.3),
 S("e4", "Now this one. A second pizza, with the olive holes off to one side. Move again.", music="stare"),
 H("w6", 4.0),
 S("e5", "This one never looks at you. Wherever you go, it keeps looking past you.", music="explain", pause=0.3),
 S("e6", "Here's why. A flat picture doesn't turn when you move. Seen from the side, the whole picture just gets squeezed, eyes and all. So eyes that point straight out of it still point straight out, at you, from anywhere. And eyes that point to the side keep pointing to the side. Painters have used this for centuries. A portrait looking straight out meets the eyes of every visitor in the room, wherever they stand.", pause=0.3),
 S("e7", "This is called the Mona Lisa effect. People say her eyes follow you around the room. Two researchers tested that. Twenty-four people judged where the Mona Lisa is looking. On average, about fifteen degrees to their right. Past them.", pause=0.3),
 S("e8", "The effect is real. Earlier research found it works when a picture's eyes point within about five degrees of straight ahead. The Mona Lisa's don't. The painting it's named after doesn't show it.", pause=0.4),
 S("e9", "Which leaves one last count. Yours.", music="calm"),
]})

# ---------------------------------------------------------------- 6. the count (twist paid off), ending echoes the opening
ch.append({"id": "c6_count", "title": "Every face you saw", "music": "explain", "tail": 1.3, "beats": [
 S("r1", "One more test, and this one is yours. Look away from the screen, around the room you're in. Ten seconds. Find one face that isn't there.", music="stare"),
 H("w7", 8.0),
 S("r2", "Found one? Most people do. A light switch. A bag. A cupboard. Once you start looking, they're everywhere.", music="explain", pause=0.4),
 S("k1", "And on this screen? At the start, I made you a promise. I would never draw a single face. So let's count what you saw anyway.", music="finale"),
 S("k2", "The socket. The twelve in the line-up. The four in the brain scan, and the dots. The four moods. Six men or women. Two pizzas.", pause=0.2),
 S("k3", "And five more you probably never counted. Two lamps over a sofa. Two clocks over a drawer. Two frames over a radiator. Two jars on a shelf. And an oven, behind the pizza.", pause=0.3),
 S("k4", "Thirty-five faces. I drew none of them. Every one was a socket, a car, a pizza, a few dots. Your brain did the rest.", pause=0.4),
 S("k5", "Even me. Look closely. A blob with two eyes. No nose. No mouth. And you've been reading my face this whole time.", pause=0.4),
 S("k6", "That's your face detector. Fast, sure of itself, and happy to be wrong. Better a face in a socket than a face you missed.", pause=0.5),
 S("k7", "This is a wall socket. Two slots and a hole."),
]})

script = {"slug": "long-faces-never-drawn", "voice": {"speed": 0.9, "gap": 0.34}, "chapters": ch}
out = Path(__file__).with_name("script.json"); out.write_text(json.dumps(script, indent=1) + "\n")
n = sum(len(b["say"].split()) for c in ch for b in c["beats"] if b.get("say"))
print("words", n, "->", out)
