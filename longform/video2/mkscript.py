#!/usr/bin/env python3
"""The narration script for long-form video 2, "This Video Will Read Your Mind": writes video2/script.json.
Run: python3 video2/mkscript.py.  Every factual line maps to a row in video2/sources.md."""
import json
from pathlib import Path
def S(id, say, **k): return {"id": id, "say": say, **k}
def H(id, hold, **k): return {"id": id, "hold": hold, **k}
ch = []
ch.append({"id": "c1_card", "title": "Think of a card", "lead": 0.35, "music": "intro", "beats": [
 S("h1", "In the next ten minutes, I'm going to read your mind. Seven times."),
 S("h2", "And the last one is already written down. It's in this envelope.", pause=0.2),
 S("h3", "It stays sealed until the very end."),
 S("h4", "Keep score. Every time I get you, count one.", pause=0.4),
 S("k1", "Let's start. Think of a playing card. Any card in the whole deck.", music="stare"),
 S("k2", "Don't just take the first one. Pick the card you really want. See it clearly.", pause=2.0),
 S("k3", "Got it? Hold it there.", pause=1.0, music="silence"),
 S("k4", "Was it the ace of spades?", pause=1.4),
 S("k5", "If it was, count one. You're in a big club.", music="explain"),
 S("k6", "In one study, over a thousand students were asked to name a card. A quarter of them said the ace of spades."),
 S("k7", "The queen of hearts came second, at fourteen percent."),
 S("k8", "And more than half of everyone named one of just four cards. Out of fifty-two."),
 S("k9", "The researchers found these few cards are the easiest ones to bring to mind. And whatever comes to mind first feels like your own idea."),
 S("k10", "If I missed you, you're in the majority. But notice how it felt. You chose freely. You could have picked any card.", music="calm"),
 S("k11", "Your choices feel free. They're also predictable. Both are true. This video lives in the gap between them."),
]})
ch.append({"id": "c2_number", "title": "Pick a digit", "music": "explain", "beats": [
 S("n1", "Read number two. Think of a single digit, zero to nine. Quick.", pause=1.3, music="silence"),
 S("n2", "Is it seven?", pause=0.9),
 S("n3", "In studies of about eighteen hundred people, twenty-eight percent said seven. Nearly three times what pure chance would give.", music="explain"),
 S("n4", "The researchers' explanation is the interesting part. Seven feels the most random."),
 S("n5", "It isn't at either end. It isn't in the middle. It isn't even. So when you reach for something random, you reach for seven."),
 S("n6", "Which makes it the least random answer there is."),
 S("n7", "If you know this one, it didn't get you. That's fine. Being random is about to get a lot harder."),
]})
ch.append({"id": "c3_coin", "title": "Be a coin", "music": "explain", "beats": [
 S("c1", "Read number three. You're a coin now."),
 S("c2", "Twenty boxes will light up, one at a time. For each one, say heads or tails out loud. As random as you can.", pause=0.3),
 S("c3", "Ready? Go.", pause=0.2, music="stare"),
 H("flips", 13.6),
 S("c4", "Done. Now think back. What was your longest streak? The most heads in a row, or the most tails.", pause=1.6, music="calm"),
 S("c5", "My guess is three or fewer. You never let it run to four.", pause=0.6),
 S("c6", "Here's a real coin, flipped twenty times.", music="explain"),
 S("c7", "Five tails in a row. Real coins do that all the time. In twenty flips, a streak of four or more turns up about three times out of four."),
 S("c8", "But when people try to be random, they avoid streaks. Streaks look like a pattern. So they switch sides too often."),
 S("c9", "In studies going back decades, the sequences people judge most random switch sides about two times in three. A real coin switches half the time."),
 S("c10", "Your brain is a pattern detector. It's built to notice streaks, because in the real world, a streak usually means something."),
 S("c11", "So it has a picture of what random should look like. Mixed. Even. Fair."),
 S("c12", "And that picture is just another pattern. Patterns can be predicted.", pause=0.3),
 S("c13", "That's three reads. Check your score.", pause=0.4),
]})
ch.append({"id": "c4_force", "title": "The card he wanted", "music": "calm", "beats": [
 S("f1", "So far, I've only been betting on what's most likely. Magicians go one step further. They decide what you'll pick before you pick it."),
 S("f2", "A psychologist and magician named Jay Olson took a deck of cards out to streets and college campuses."),
 S("f3", "He flipped through the deck in about half a second, and asked people to choose any card they saw.", music="tension"),
 S("f4", "But one card was shown just a little longer than the rest."),
 S("f5", "He did this with a hundred and eighteen people. Ninety-eight percent chose that card."),
 S("f6", "And of those, ninety-one percent said the choice was completely free.", pause=0.3, music="calm"),
 S("f7", "Their eyes caught one card a fraction of a second longer. That's all. Then their sense of choosing showed up, and took the credit."),
 S("f8", "Remember that. Because the next two reads aren't about cards. They're about thinking. And they work on almost everyone."),
]})
ch.append({"id": "c5_fast", "title": "Answer fast", "music": "tension", "beats": [
 S("b1", "Read number four. Answer as fast as you can. Out loud."),
 S("b2", "A bat and a ball cost a dollar ten in total. The bat costs a dollar more than the ball. How much does the ball cost?", pause=2.0, music="silence"),
 S("b3", "I know the first number that popped into your head. Ten cents.", pause=0.6),
 S("b4", "Even if you didn't say it, it showed up. That's the read.", music="explain"),
 S("b5", "But it's wrong. If the ball were ten cents, the bat would be a dollar ten, and together that's a dollar twenty."),
 S("b6", "The ball costs five cents. The bat costs a dollar and five. Together, a dollar ten."),
 S("b7", "This puzzle has been tested in fifty-nine studies, on more than seventy thousand people. Ten cents kept showing up. And warnings to slow down often didn't stop it.", pause=0.3),
 S("m1", "Read number five. Same rules. Fast.", music="tension"),
 S("m2", "How many animals of each kind did Moses take on the ark?", pause=1.8, music="silence"),
 S("m3", "Two? It wasn't Moses who built the ark. It was Noah.", pause=0.4, music="explain"),
 S("m4", "In studies of this trick, people answered about half of questions like this without noticing the wrong name. Even people who knew it was Noah."),
 S("m5", "Your brain doesn't check every word. It checks whether the question roughly fits, then grabs the closest answer."),
 S("m6", "Moses fits well enough. The Bible, a flood, a man with a beard. Swap in a name that doesn't fit, and the trick stops working."),
 S("m7", "One leading idea is that the bat and ball fool you the same way. Your brain quietly swaps the hard question for an easier one. A dollar ten. A dollar more. Ten cents. Done."),
 S("m8", "And the fast answer doesn't arrive as a guess. It arrives feeling right. That feeling is what I'm reading.", pause=0.3),
]})
ch.append({"id": "c6_reading", "title": "A reading, just for you", "music": "calm", "beats": [
 S("r1", "Read number six is personal. I've been watching how you answer. So let me tell you about yourself.", pause=0.4, music="stare"),
 S("r2", "You can be outgoing and friendly, but sometimes you'd rather be alone.", pause=0.5),
 S("r3", "You have a lot of ability that you haven't used yet.", pause=0.5),
 S("r4", "You can be hard on yourself. Sometimes harder than you need to be.", pause=0.5),
 S("r5", "You like some change and variety, and you get restless when things feel too fixed.", pause=0.5),
 S("r6", "And you're proud of thinking for yourself. You don't just take other people's word for things.", pause=0.6),
 S("r7", "On a scale of zero to five, how well does that describe you?", pause=2.0, music="silence"),
 S("r8", "Here's the thing. Everyone watching this video got exactly the same reading. Word for word.", pause=0.4, music="explain"),
 S("r9", "In the late nineteen forties, a psychologist named Bertram Forer gave thirty-nine students a personality test. A week later, each of them got a personal profile."),
 S("r10", "Every student got the same text. He'd put it together from a book of horoscopes."),
 S("r11", "When he asked how well it fit, from zero to five, the average answer was about four point three."),
 S("r12", "The statements are vague, and mostly kind. Your brain does the rest. It searches your own life for moments that fit, finds them, and the sentence starts to feel written for you."),
 S("r13", "So I didn't read your mind there. You did. I just handed it something to fill in.", pause=0.3, music="calm"),
]})
ch.append({"id": "c7_swap", "title": "The face you didn't pick", "music": "calm", "beats": [
 S("s1", "But surely you know why you choose what you choose. That part, at least, is yours. Right?"),
 S("s2", "In two thousand five, researchers in Sweden showed a hundred and twenty people pairs of photos of faces, and asked which face was more attractive."),
 S("s3", "After each choice, the researcher slid the chosen photo across the table and asked: why did you pick this one?"),
 S("s4", "But on some turns, with a magician's sleight of hand, they handed over the other photo. The face the person had just turned down.", music="tension"),
 S("s5", "Most of the time, nobody noticed. Roughly three swaps out of four went straight through."),
 S("s6", "And people explained their choice anyway. One man said he liked her earrings. The woman he had actually picked wasn't wearing any.", pause=0.4, music="calm"),
 S("s7", "The same team set up a jam-tasting stand in a supermarket. Taste two jams, pick your favorite, then taste it again and say why you like it.", music="explain"),
 S("s8", "But the jars had a lid at both ends, and the second taste came from the jam they had turned down."),
 S("s9", "Even for flavors as different as cinnamon apple and bitter grapefruit, no more than half of the swaps were caught."),
 S("s10", "The reasons you give aren't always a record of how you chose. Sometimes they're a story your brain writes afterward, to explain whatever ended up in your hand."),
 S("s11", "And that story feels exactly the same as the truth.", pause=0.4),
 S("s12", "Which brings us to the envelope.", pause=0.3),
]})
ch.append({"id": "c8_vanish", "title": "The envelope", "tail": 1.3, "music": "stare", "beats": [
 S("v1", "Last read. Here are six cards."),
 S("v2", "Pick one. Don't say it. Just look at it, and keep looking.", pause=0.3, music="silence"),
 H("stare", 4.5),
 S("v3", "Now say your card in your head. Three times.", pause=2.0),
 S("v4", "I'm going to take your card away.", pause=0.6),
 S("v5", "Here are the cards that are left.", pause=1.6),
 S("v6", "Your card is gone.", pause=0.8),
 S("v7", "Now open the envelope.", pause=0.6, music="finale"),
 S("v8", "Your card is gone. Count one.", pause=0.6),
 S("v9", "But look again. I didn't take your card. I took all of them. Not one of these five was in the first row.", music="explain"),
 S("v10", "You were watching your card so closely that the others were barely stored. A blur of kings and queens. When the row came back, your brain checked one thing. Is my card there? It wasn't."),
 S("v11", "It works outside a video too. In one study, a stranger asking for directions was swapped for a different person in the middle of the conversation. Only seven of fifteen people noticed."),
 S("e1", "So. What's your score?", pause=0.6, music="calm"),
 S("e2", "Here's the honest answer. I can't read minds. I don't know a thing about you."),
 S("e3", "I didn't need to. Your mind reaches for the easiest card, and the number that feels random. It grabs the answer that feels right. It fills a vague reading with your own life. And it explains choices it never made."),
 S("e4", "And from the inside, every one of those felt like you, choosing freely.", pause=0.4, music="finale"),
 S("e5", "That's what makes your mind so easy to read."),
]})
json.dump({"slug": "read-your-mind", "voice": {"speed": 0.9, "gap": 0.34}, "chapters": ch}, open(Path(__file__).parent / "script.json", "w"), indent=1)
print(sum(len(b.get("say", "").split()) for c in ch for b in c["beats"]), "words,", sum(len(b.get("say", "")) for c in ch for b in c["beats"]), "characters")
