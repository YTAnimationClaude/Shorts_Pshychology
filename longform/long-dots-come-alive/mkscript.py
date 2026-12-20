#!/usr/bin/env python3
"""The narration script for "Optical Illusion: These 12 Dots Become a Person" (slug long-dots-come-alive): writes script.json.
Run: python3 long-dots-come-alive/mkscript.py.  Every factual line maps to a row in long-dots-come-alive/sources.md."""
import json
from pathlib import Path
def S(id, say, **k): return {"id": id, "say": say, **k}
def H(id, hold, **k): return {"id": id, "hold": hold, **k}
ch = []

# ---------------------------------------------------------------- 1. hook: twelve dots become a person (payoff in seconds), the Lobe scene (open loop), Johansson
ch.append({"id": "c1_dots", "title": "Twelve dots become a person", "lead": 0.35, "music": "intro", "beats": [
 S("h1", "These twelve dots are just dots. Nothing joins them. Now watch what happens when they move."),
 H("walk1", 2.6),
 S("h2", "There. A person, walking. You saw it in a moment, and now you can't unsee it."),
 S("h3", "Watch. I'll freeze it.", pause=0.3),
 S("h4", "Frozen, it's twelve dots again. A random scatter. Let them move, and the person comes right back.", pause=0.2),
 S("h5", "Nothing on the screen draws a body. No lines, no head, no legs. Your brain builds the whole person from the way the dots move. And in the next ten minutes, I'll show you how far that goes. You'll read moods in these dots, see a push where nothing touches, and watch three shapes act out a story.", music="explain"),
 S("h6", "But first, a little scene to remember. Watch me.", pause=0.2, music="tension"),
 H("scene", 7.0),
 S("h7", "Remember that. At the very end, you'll see it again, and it will show you something you've been doing the whole time.", pause=0.3, music="calm"),
 S("j1", "This kind of picture is called a point-light display. In the early nineteen seventies, the Swedish psychologist Gunnar Johansson put small lights on the joints of people dressed in black, and filmed them in the dark. Head, shoulders, elbows, wrists, hips, knees and ankles.", music="explain"),
 S("j2", "A still frame looked like random lights. But as soon as the film ran, viewers saw a person. In a later study, every viewer saw a moving person in a glimpse of just a fifth of a second. About four in ten saw one in a tenth.", pause=0.3),
]})

# ---------------------------------------------------------------- 2. reading the walker: facing direction (test 1), mood (test 2), sex from gait as a fact
ch.append({"id": "c2_read", "title": "Toward you or away?", "music": "stare", "beats": [
 S("r1", "So you can see a person. But how much can you read from a few dots? Test one. Here's a walker, seen from the front. Is it walking toward you, or away from you? Decide now.", pause=0.2),
 H("hold1", 4.0),
 S("r2", "Most people say toward. In studies of walkers like this one, viewers saw them facing toward them most of the time, roughly three times out of four.", music="explain"),
 S("r3", "But look closely. This walker has no front and no back. The dots are flat, with no depth at all. A walker coming toward you and a walker going away would draw exactly the same picture, dot for dot. Try to see it walking away from you. For some people, it flips. If it never did for you, that's common too."),
 S("r4", "Your brain picked an answer, and it didn't ask you. One idea researchers have put forward is that someone coming toward you matters more than someone leaving, so toward is the safer guess.", pause=0.3),
 S("m1", "Test two. Two walkers, side by side. Which one is happy, and which one is sad?", pause=0.2, music="stare"),
 H("hold2", 3.5),
 S("m2", "Most people pick the bouncy one on the left as happy, and the slow, heavy one on the right as sad. There are no faces here. Only the bounce, the swing of the arms, and the speed.", music="explain"),
 S("m3", "Real studies find the same thing. Shown point-light walkers and dancers, people name emotions like happiness, sadness and anger from the dots alone, well above chance."),
 S("m4", "Some studies go further. Asked whether a point-light walker is a man or a woman, people get it right more often than a coin flip, about two times in three. That's real, but far from perfect. Your brain reads a lot from motion, and it isn't always right.", pause=0.3, music="calm"),
]})

# ---------------------------------------------------------------- 3. what the brain needs: the hidden walker upright and upside down (test 3), scrambled dots, newborns and chicks
ch.append({"id": "c3_hidden", "title": "Find the hidden person", "music": "stare", "beats": [
 S("u1", "Test three. Somewhere in this cloud of dots, a person is walking. Find them.", pause=0.2),
 H("hold3", 5.0),
 S("u2", "Found them? Here. Every dot in this cloud moves exactly like one of the walker's joints. The only difference is that the walker's dots are in the right places.", music="explain"),
 S("u3", "Now the same cloud, upside down. Find the person.", pause=0.2, music="stare"),
 H("hold4", 5.0),
 S("u4", "Here. Much harder, right? If you found it anyway, well spotted. In studies like this, people find an upright walker hidden in moving dots far more easily than an upside-down one. Even on its own, an upside-down walker is much harder to see as a person.", music="explain"),
 S("u5", "Now watch this. I'll take the twelve dots, and move each one to a random place, keeping its exact motion."),
 S("u6", "Every dot still swings and bobs like a joint. But the person is gone. Your brain doesn't recognize the moves one at a time. It needs the whole pattern, in the right places, and the right way up.", pause=0.3),
 S("n1", "So where does this come from? In one study, babies just two days old were shown two dot animations. One was a walking hen. The other was the same dots, moving at random. The newborns looked longer at the hen. And they looked longer at it upright than upside down."),
 S("n2", "Newly hatched chicks, with no experience of anything, also prefer a walking hen made of dots. One leading idea is that brains come with a head start for spotting living things that move.", pause=0.3, music="calm"),
]})

# ---------------------------------------------------------------- 4. the push that isn't there: launching with and without a pause (test 4), Michotte, babies
ch.append({"id": "c4_push", "title": "A push nobody made", "music": "stare", "beats": [
 S("p1", "Test four. Two discs. Watch the yellow one.", pause=0.1),
 H("launch1", 3.2),
 S("p2", "Did the yellow disc push the white one? Most people say yes. It hits, and the other one gets knocked away. Now watch again, with one small change.", pause=0.1),
 H("launch2", 3.8),
 S("p3", "Push, or not? This time, most people see two separate movements. The yellow disc stops, and then the white one leaves on its own. The only change was a pause of half a second.", music="explain"),
 S("p4", "Nothing touched anything. These are pixels. But your brain doesn't see two movements and work out a cause later. It sees the push directly, the way it sees a color. The Belgian psychologist Albert Michotte showed this in the nineteen forties. In his studies, even a pause of less than a tenth of a second weakened the push. Later studies disagree on exactly how long a pause it survives, but a long pause breaks it."),
 S("p5", "Babies seem to see it too. In one study, six-month-olds watched a push, and were then shown it played backwards. They looked longer, as if pusher and pushed had swapped roles. Babies who had watched the version with a pause reacted less."),
 S("p6", "So your brain adds causes to motion. Next, it adds something bigger. A mind.", pause=0.3, music="calm"),
]})

# ---------------------------------------------------------------- 5. a story from shapes (test 5, our own Heider-Simmel style film), what looks alive, the wolfpack (test 6)
ch.append({"id": "c5_story", "title": "Three shapes and a story", "music": "tension", "beats": [
 S("s1", "Test five. A short film. Two triangles, a circle, and a box with a door. Just watch, and then sum it up to yourself in one sentence.", pause=0.2),
 H("film", 24.0),
 S("s2", "So what happened? If you said something like, a big bully cornered the little ones, and they got away, you're not alone. I didn't draw a bully. I drew a big triangle, moving fast, toward two smaller shapes.", music="explain"),
 S("s3", "In nineteen forty-four, Fritz Heider and Marianne Simmel showed a film like this to students. In the group simply asked to describe what happened, thirty-three of thirty-four told a story about living beings. Only one described shapes moving around."),
 S("s4", "Researchers have since made dozens of new animations like it, and people still tell stories about them. So what makes a shape look alive? A few things. It starts moving by itself. It speeds up, slows down and turns, with nothing hitting it. And it seems to head for a goal.", pause=0.3),
 S("w1", "Test six. Watch the yellow disc. The darts around it move completely at random. Do they look like they're after it?", pause=0.2, music="stare"),
 H("hold6", 4.0),
 S("w2", "To most people, they look like a pack, closing in. Now the same random moves, but every dart points sideways.", music="explain"),
 S("w3", "The hunt is gone. All that changed is where they point. In one study, people steering a disc of their own kept away from darts that pointed at them, even though the darts moved at random. The researchers called it the wolfpack effect.", pause=0.3, music="calm"),
]})

# ---------------------------------------------------------------- 6. the mechanism, the Lobe scene again as plain shapes (the twist), the ending echoes the opening
ch.append({"id": "c6_lobe", "title": "The scene again", "music": "explain", "beats": [
 S("e1", "So here's what's going on. One leading idea is that your brain sorts motion into two kinds. Things that get pushed, and things that move by themselves. Whatever moves by itself gets treated as alive. And anything alive gets goals, moods and plans."),
 S("e2", "It's fast, it's automatic, and knowing the trick doesn't switch it off. You know these are pixels. You still see a person.", pause=0.3),
 S("e3", "Which brings me back to the scene from the start. Watch it again. But this time, I'll take away everything that made it me.", pause=0.2, music="stare"),
 H("replay", 7.0),
 S("e4", "A circle, a triangle and a rectangle. The circle jumps back, slides behind the rectangle, and edges out again. And you still saw someone get scared, hide, and peek.", music="finale"),
 S("e5", "I don't have a face. I'm a shape with two dots for eyes, and the way I move. Everything else, the nerves, the curiosity, the mood, you've been adding the whole video. Your brain did it to me, the same way it did it to the dots.", pause=0.3),
 S("e6", "Twelve dots. Freeze them, and they're nothing.", pause=0.6, music="calm"),
 S("e7", "Let them move, and your brain can't help seeing someone."),
], "tail": 1.2})

script = {"slug": "long-dots-come-alive", "voice": {"speed": 0.9, "gap": 0.34}, "chapters": ch}
Path(__file__).with_name("script.json").write_text(json.dumps(script, indent=1, ensure_ascii=False) + "\n")
words = sum(len(b.get("say", "").split()) for c in ch for b in c["beats"])
print("chapters", len(ch), "words", words)
