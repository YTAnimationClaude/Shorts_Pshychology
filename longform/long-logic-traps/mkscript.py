#!/usr/bin/env python3
"""The narration script for "Test Your Brain: Your First Answer Will Be Wrong" (slug long-logic-traps): writes script.json.
Run: python3 long-logic-traps/mkscript.py.  Every factual line maps to a row in sources.md."""
import json
from pathlib import Path
def S(id, say, **k): return {"id": id, "say": say, **k}
def H(id, hold, **k): return {"id": id, "hold": hold, **k}
ch = []

# ---------------------------------------------------------------- 1. hook + who's looking at whom (first payoff inside the first minute)
ch.append({"id": "c1_look", "title": "Who's looking at whom", "lead": 0.35, "music": "intro", "beats": [
 S("h1", "Your first answer to most of these puzzles will be wrong."),
 S("h2", "Not because you're not smart. Because your brain is fast. Seven quick puzzles. Answer each one out loud, and keep score.", pause=0.3),
 S("m1", "Puzzle one. Jack is looking at Anne. Anne is looking at George.", music="explain"),
 S("m2", "Jack is married. George is not."),
 S("m3", "Is a married person looking at an unmarried person? Yes, no, or can't tell?", pause=0.3, music="stare"),
 H("think1", 6.0),
 S("m4", "Most people say: can't tell. We don't know if Anne is married.", music="explain"),
 S("m5", "But you don't need to know. Anne is either married, or she isn't. Try both."),
 S("m6", "If Anne is married, then she is looking at George, who isn't. Yes."),
 S("m7", "If Anne isn't married, then Jack, who is, is looking at her. Yes again."),
 S("m8", "Either way, the answer is yes. Your brain spotted a missing fact and stopped. It never tried the two possibilities, one at a time.", pause=0.3),
 S("m9", "That's the trap in every puzzle here. A fast answer shows up on its own. Checking it takes effort. And most of the time, we don't check.", music="calm"),
]})

# ---------------------------------------------------------------- 2. the four cards (open loop: the answer comes at the end)
ch.append({"id": "c2_cards", "title": "Four cards", "music": "explain", "beats": [
 S("w1", "Puzzle two is one of the most famous logic tests in psychology. And it's the one I want you to remember."),
 S("w2", "Four cards. Each one has a letter on one side, and a number on the other. You can see E, K, four and seven."),
 S("w3", "The rule: if a card has a vowel on one side, it has an even number on the other side."),
 S("w4", "Which cards must you turn over to find out if the rule is broken? Only the ones you really need. Pick now.", pause=0.3, music="stare"),
 H("think2", 8.0),
 S("w5", "Lock it in. Remember your cards.", pause=0.4, music="explain"),
 S("w6", "In the classic early studies, the most popular answer was E and four. Almost half of people chose those two. About a third chose E on its own."),
 S("w7", "And the right pair? In those studies, only about four people in a hundred found it."),
 S("w8", "So if you picked E and four, you're in the biggest crowd. And the biggest crowd is wrong.", pause=0.3),
 S("w9", "I'm not telling you the answer yet. By the end of this video, you'll solve it in about two seconds, without even trying. Keep your cards in mind.", pause=0.3, music="tension"),
 S("w10", "Because first, there's a trap that isn't about logic at all. It's about what you choose to test.", music="calm"),
]})

# ---------------------------------------------------------------- 3. the secret rule (2-4-6)
ch.append({"id": "c3_rule", "title": "The secret rule", "music": "explain", "beats": [
 S("r1", "Puzzle three is a game. I have a secret rule for sets of three numbers. Two, four, six follows my rule."),
 S("r2", "Your move. To find my rule, you can test one set of three numbers of your own. Which set would you try? Pick it now.", pause=0.3, music="stare"),
 H("think3", 5.0),
 S("r3", "Something like ten, twelve, fourteen? Or one, three, five? Many people test a set that fits the rule they already suspect. Up by two.", music="explain"),
 S("r4", "And yes, it fits my rule. So does eight, ten, twelve. Every yes makes you more sure."),
 S("r5", "But my rule was simpler. Any three numbers that go up. One, two, three fits. Five, fifty, five hundred fits.", pause=0.3),
 S("r6", "The only way to find that out was to test a set you expected to fail. Like one, two, three. Or six, four, two."),
 S("r7", "In the first experiment with this game, people tested sets of their own, with no time limit, and announced the rule when they felt sure. Of twenty-nine people, only six got it right the first time they announced a rule."),
 S("r8", "Most kept testing sets that fit their own idea, got yes after yes, and announced it. Wrong."),
 S("r9", "Psychologists still argue about what this shows. One idea: we look for evidence that we're right, not that we're wrong. Another: testing what you expect is often sensible, and it only fails when the real rule is broader than your guess.", pause=0.3),
 S("r10", "Either way, your brain asked: does my idea work? It never asked: how could it fail? Hold on to that question. It's the key to the four cards.", music="calm"),
]})

# ---------------------------------------------------------------- 4. the baker with a telescope (conjunction) + roses (belief bias)
ch.append({"id": "c4_story", "title": "When a story feels true", "music": "explain", "beats": [
 S("b1", "Puzzle four. Meet Sam. Sam is thirty-four, stays up late reading star maps, and drives out of town on clear nights to watch meteor showers."),
 S("b2", "Which is more likely? A: Sam is a baker. Or B: Sam is a baker who owns a telescope.", pause=0.3, music="stare"),
 H("think4", 5.0),
 S("b3", "If you said B, it felt right. The telescope fits Sam.", music="explain"),
 S("b4", "But draw it. Here are all the bakers. Inside them, the bakers who own a telescope. Every baker with a telescope is also a baker. So B can never be more likely than A."),
 S("b5", "In the classic version of this puzzle, the character was Linda: thirty-one, single, outspoken and very bright, and as a student she cared deeply about social justice. Was she more likely a bank teller, or a bank teller active in the feminist movement? Eighty-five percent of a hundred and forty-two people picked the second.", pause=0.3),
 S("b6", "Your brain quietly swapped the question. Instead of how likely is this, it answered: how well does this fit the story?"),
 S("b7", "The good news: ask it as a count. Out of a hundred people like Sam, how many are bakers, and how many are bakers with a telescope? In many studies, fewer people fall for it that way. Not none, and not in every study, but fewer.", pause=0.3),
 S("b8", "Puzzle five is quick. Is this argument logically valid? All flowers need water. Roses need water. So, roses are flowers.", pause=0.3, music="stare"),
 H("think5", 4.0),
 S("b9", "Most people say valid. The conclusion is true, so the whole thing feels right. Now keep the shape, and change the words.", music="explain"),
 S("b10", "All insects need air. Mice need air. So, mice are insects. Same logic, and now it's obviously broken. Needing water never made anything a flower."),
 S("b11", "In one classic study, people accepted broken arguments like this about seven times in ten when the conclusion was believable, and only about one time in ten when it wasn't. They were judging the conclusion, not the logic.", pause=0.3),
 S("b12", "So far, your brain has stopped at a missing fact, tested only what fits, and trusted whatever sounds right. The next one catches almost everyone. And this one matters in real life.", music="tension"),
]})

# ---------------------------------------------------------------- 5. the spam filter (base rates, counts)
ch.append({"id": "c5_spam", "title": "The spam filter", "music": "explain", "beats": [
 S("s1", "Puzzle six. One email in a hundred is spam."),
 S("s2", "A spam filter catches ninety percent of spam. But it also flags nine percent of normal emails, by mistake."),
 S("s3", "An email just got flagged. Roughly, what's the chance it really is spam?", pause=0.3, music="stare"),
 H("think6", 6.0),
 S("s4", "Ninety percent? In puzzles like this, many people answer with something close to how good the filter is.", music="explain"),
 S("s5", "The real answer is about nine percent. Let's count. Take a thousand emails."),
 S("s6", "One in a hundred is spam. That's ten. The filter catches nine of them."),
 S("s7", "The other nine hundred and ninety are normal. Nine percent of those get flagged anyway. That's about eighty-nine."),
 S("s8", "So the flagged pile holds about ninety-eight emails, and only nine of them are spam. Under one in ten.", pause=0.4),
 S("s9", "Your brain grabbed the ninety percent, and forgot how rare spam was to begin with. Psychologists call it base rate neglect."),
 S("s10", "And look at what fixed it. Counting emails, instead of juggling percentages. A large review of these studies found that with counts, about six times as many people got puzzles like this right in the simplest versions. From about four percent, to about twenty-four.", pause=0.3),
 S("s11", "One idea is that percentages are new to our brains, while counting things is old. Your brain does better with the kind of problem it knows. Which brings us back to the cards.", music="calm"),
]})

# ---------------------------------------------------------------- 6. Lobe's bar: the twist + ending
ch.append({"id": "c6_bar", "title": "The same puzzle", "tail": 1.3, "music": "explain", "beats": [
 S("x1", "Last puzzle. I run a bar. The rule: if someone is drinking beer, they must be over eighteen."),
 S("x2", "Four customers, on four cards. Each card has their drink on one side, and their age on the other. Beer. Cola. Twenty-five. Sixteen."),
 S("x3", "Whose card must you check?", pause=0.3, music="stare"),
 H("think7", 4.0),
 S("x4", "The beer drinker, obviously. And the sixteen-year-old. The cola drinker can't break the rule, and a twenty-five-year-old can drink whatever they like.", music="explain"),
 S("x5", "Easy, right? In one classic study, nearly three in four people got a version like this right."),
 S("x6", "Now watch the cards.", pause=0.8, music="tension"),
 S("x7", "It's the same puzzle. E is the beer. Seven is the sixteen-year-old. The only cards that can break the rule are E, and seven."),
 S("x8", "Not four. A four with a consonant on the back breaks nothing. Just like a twenty-five-year-old drinking cola.", pause=0.3),
 S("x9", "Same logic. In those classic studies, with letters and numbers, only about four people in a hundred found it. In a bar, you probably found it in seconds.", pause=0.3, music="calm"),
 S("x10", "Why? Nobody knows for sure. One leading idea is that human brains are tuned to rules about who's allowed to do what, and to catching someone who breaks them. Another says the situation is simply familiar. Either way, your brain isn't a logic machine. It reasons with situations it knows."),
 S("x11", "So if your first answers were wrong today, that's not a flaw. Fast answers are how a brain gets through the day. The trick is knowing when to stop and ask: how could this be wrong?", pause=0.4, music="finale"),
 S("x12", "E, K, four, seven. You'd flip E and seven. Your first answer was wrong. Look how fast your second one was."),
]})

json.dump({"slug": "long-logic-traps", "voice": {"speed": 0.9, "gap": 0.34}, "chapters": ch}, open(Path(__file__).parent / "script.json", "w"), indent=1)
print(sum(len(b.get("say", "").split()) for c in ch for b in c["beats"]), "words,", sum(len(b.get("say", "")) for c in ch for b in c["beats"]), "characters")
