#!/usr/bin/env python3
"""The narration script for "How Big Is a Billion? You Can't Imagine It" (slug long-big-numbers): writes script.json.
Run: python3 long-big-numbers/mkscript.py.  Every factual line maps to a row in long-big-numbers/sources.md."""
import json
from pathlib import Path
def S(id, say, **k): return {"id": id, "say": say, **k}
def H(id, hold, **k): return {"id": id, "hold": hold, **k}
ch = []

# ---------------------------------------------------------------- 1. hook, the planted guess, test 1: the number line (first payoff inside the first minute)
ch.append({"id": "c1_line", "title": "Where does a million go?", "lead": 0.35, "music": "intro", "beats": [
 S("h1", "You can't imagine a billion. Nobody can. Your brain squashes it. And in the next ten minutes, I'll prove it on your own brain, five times."),
 S("h2", "But first, one guess to keep. How old is a person on the day they've lived one billion seconds? Pick a number of years. Write it down, or just hold on to it. You'll get the answer at the very end.", pause=0.4),
 S("l1", "Now, test one. Here's a line. The left end is one thousand. The right end is one billion.", music="stare"),
 S("l2", "Where on this line does one million go? Point at the screen. Take a few seconds.", pause=0.2),
 H("hold1", 5.0),
 S("l3", "Got your spot? Here's where it really goes.", pause=0.5),
 S("l4", "One million sits right here, almost touching the left end. About a tenth of one percent of the way along.", music="explain"),
 S("l5", "Here's why. A billion is a thousand millions. So if you cut this line into a thousand equal steps, one million is the very first step. Everything from one thousand to one million fits inside that thin sliver. Even one hundred million is only a tenth of the way along."),
 S("l6", "If you pointed near the left end, well done. You probably did the math, instead of trusting the feeling. But many people point much further right. Some point right at the middle.", pause=0.3, music="calm"),
]})

# ---------------------------------------------------------------- 2. why a million feels halfway: words as rungs, the halfway test, a ratio scale
ch.append({"id": "c2_ladder", "title": "Why a million feels halfway", "music": "explain", "beats": [
 S("k1", "Researchers tested exactly this. In one study, American adults placed numbers on a line from one thousand to one billion. About half of them placed the numbers correctly. Nearly all of the rest put one million about halfway."),
 S("k2", "Their marks didn't follow the size of the numbers. They followed the words. Thousand, million, billion. Three words, spaced out evenly, like the rungs of a ladder. A later study found smaller jumps at those same words in almost everyone it tested, even in people whose answers were close."),
 S("k3", "But the squash goes deeper than words. Test two. Here's a new line. One dot at the left end, ten dots at the right end. Don't calculate. Which amount belongs right in the middle?", pause=0.2, music="stare"),
 H("hold2", 3.0),
 S("k4", "If you went to school, you probably said five, or six. On an evenly spaced line, that's right. But that answer may be learned.", music="explain"),
 S("k5", "Researchers worked with the Mundurucu, a people in the Amazon whose language has exact number words only up to about five. They showed them a line with one dot at one end and ten dots at the other, and asked where other amounts belong. Many of them put three or four dots in the middle, not five or six.", tts="Researchers worked with the Moon-doo-roo-koo, a people in the Amazon whose language has exact number words only up to about five. They showed them a line with one dot at one end and ten dots at the other, and asked where other amounts belong. Many of them put three or four dots in the middle, not five or six."),
 S("k6", "That's the middle if your gut measures by ratios. From one to about three is roughly three times more. From three to ten is roughly three times more again. On that kind of scale, small numbers get lots of room, and big numbers get crammed together."),
 S("k7", "Young children in school do something similar. In one study, second graders placing numbers on a line from zero to one thousand gave small numbers far too much room, the same squashed pattern. By sixth grade, most of them spaced the numbers evenly.", pause=0.2),
 S("k8", "One leading idea is that this ratio scale is your brain's first sense of number, and school lays a ruler over it. Not every researcher reads the Amazon results that way. But for numbers you use every day, the ruler holds. For millions and billions, it slips.", pause=0.3, music="calm"),
]})

# ---------------------------------------------------------------- 3. test 3: the dots (re-hook near 3:00)
ch.append({"id": "c3_dots", "title": "Too many dots to count", "music": "stare", "beats": [
 S("d1", "Test three. I'm going to show you a picture of dots, for two seconds. Don't try to count. You won't have time. Just guess how many."),
 S("d2", "Ready? Now.", pause=0.1),
 H("dots1", 2.2),
 S("d3", "How many? Say a number out loud.", pause=1.2),
 S("d4", "There were two hundred and forty.", pause=0.3, music="explain"),
 S("d5", "If your number was lower, you're in good company. In lab studies, people shown big sets of dots, without any hint, mostly guess too low. And the bigger the set, the further off their guesses tend to be. In one study, seeing a single display with its true count was enough to pull people's guesses closer, across the board."),
 S("d6", "Now this one. How many?", pause=0.6),
 S("d7", "Three. You didn't count. You just knew. Up to about four, most people see how many at a glance. Psychologists call it subitizing."),
 S("d8", "Beyond that, your brain switches to a rough sense of amount. And that sense works by ratio. Ten dots next to twenty is easy to tell apart. A hundred next to a hundred and ten is hard, even though the difference is the same ten dots."),
 S("d9", "In monkeys, researchers found single brain cells tuned to numbers. One fires most for three things, another for four. The cells for bigger numbers were less precise, and their tuning fit a squashed scale, much like the one your gut used.", pause=0.3, music="calm"),
]})

# ---------------------------------------------------------------- 4. test 4: a million seconds
ch.append({"id": "c4_seconds", "title": "How long is a million seconds?", "music": "stare", "beats": [
 S("s1", "Test four. How long is a million seconds? An afternoon? A week? A month? Pick one."),
 H("hold4", 3.0),
 S("s2", "A million seconds is about eleven and a half days. Eleven days, thirteen hours and forty six minutes.", pause=0.3, music="explain"),
 S("s3", "If you picked an afternoon, or even a week, that's the squash again. A million feels like a lot, and a lot doesn't come with a size."),
 S("s4", "Here's a trick that helps. Turn big numbers into time, something your body has lived through. A thousand seconds is about seventeen minutes. A coffee break. A million seconds is a long holiday. Counting out loud to a million, one number every second, with no sleep, would take those same eleven and a half days. One step on the ladder, and you went from minutes to almost two weeks."),
 S("s5", "The next step, from a million to a billion, is just as big. Another thousand times. And that's the guess you made at the start. Hold on to it.", pause=0.3, music="calm"),
]})

# ---------------------------------------------------------------- 5. test 5: fold a sheet of paper 42 times (re-hook near 6:00)
ch.append({"id": "c5_fold", "title": "Fold it forty-two times", "music": "stare", "beats": [
 S("f1", "Test five, the last one. A sheet of paper is about a tenth of a millimeter thick. Fold it in half, and it's twice as thick. Fold it again, four times as thick."),
 S("f2", "Now imagine you could fold it forty two times. Nobody can, but imagine it. How thick is the stack? Taller than you? A house? A mountain? Pick one.", pause=0.2),
 H("hold5", 4.0),
 S("f3", "Forty two folds would make it more than four hundred thousand kilometers thick. That's further than from here to the Moon.", pause=0.4, music="explain"),
 S("f4", "Watch it grow. Ten folds, about ten centimeters, the height of a mug. Twenty folds, about a hundred meters, a tall building. Thirty folds, about a hundred kilometers, the edge of space. And twelve more folds take it past the Moon."),
 S("f5", "If your gut answered with a house or a mountain, it was probably adding. A little more with each fold. But each fold doubles everything that came before it."),
 S("f6", "For about fifty years, studies have asked people to continue numbers that grow like this, and again and again, people guess far too low. In one large survey of American adults, about a third treated growth that compounds as if it grew by the same amount each step. A straight line, where the real thing curves up."),
 S("f7", "And doubling runs straight into your squashed scale. Two, four, eight, sixteen, your gut follows. Somewhere past a million, every number just feels big. And the last few folds, the ones that carry the stack past the Moon, feel like nothing at all.", pause=0.3, music="calm"),
]})

# ---------------------------------------------------------------- 6. why a brain works like this, and the billionth second (the open loop paid off)
ch.append({"id": "c6_billion", "title": "Your billionth second", "tail": 1.3, "music": "explain", "beats": [
 S("b1", "So why would a brain be built like this? One leading idea: for most of our history, the numbers that mattered were small. Two lions or four. Five berries or ten."),
 S("b2", "For numbers like those, a ratio is exactly what you need. One extra lion matters a lot when there are two. One extra berry hardly matters when there are three hundred. A ratio scale gives small numbers room, and squashes the big ones you'd almost never meet."),
 S("b3", "Millions and billions are new. They arrived with writing, and money, and science. Your brain got words for them, not a feel for them. And the words sit next to each other, so the numbers feel next to each other, even though one is a thousand times the other."),
 S("b3b", "In one famous survey, people were asked what they would pay to save birds from oil ponds. For two thousand birds, the typical answer was about eighty dollars. For twenty thousand, seventy eight. For two hundred thousand, eighty eight. A hundred times more birds, and it felt about the same."),
 S("b4", "So, the guess you made at the start. How old is a person on the day they've lived one billion seconds?", pause=1.0, music="silence"),
 S("b5", "About thirty one years and eight months.", pause=0.6, music="finale"),
 S("b6", "If your guess was far off, in either direction, you just felt it. Your gut has no ruler for a billion. Each step from a thousand to a million to a billion is a thousand times bigger, and it feels like one more step."),
 S("b7", "And if you're older than about thirty two, you've already passed your billionth second. It happened on an ordinary day. Nobody noticed. Not even your brain.", pause=0.4),
 S("b8", "Here's the line again. One thousand. One billion. Where does one million go? Now you know. Your brain still doesn't."),
]})

json.dump({"slug": "long-big-numbers", "voice": {"speed": 0.9, "gap": 0.34}, "chapters": ch}, open(Path(__file__).parent / "script.json", "w"), indent=1)
print(sum(len(b.get("say", "").split()) for c in ch for b in c["beats"]), "words,", sum(len(b.get("say", "")) for c in ch for b in c["beats"]), "characters")
