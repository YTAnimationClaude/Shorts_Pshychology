# Science check: candidate topics A, C, E for long-form video 2

Research date: 2026-12-10. Scope: three candidate topics for the second ~10-minute Lobe & Behold video. Read first and not repeated here: `longform/research/05-experiments-and-sources.md` (chronostasis is section 9, verdict "weak on video") and `research/04-policy-and-accuracy.md` B6.

## How this was checked, and what the tags mean

- **Network limits this session.** Crossref (api.crossref.org) worked. Every publisher site, PubMed, PLOS, OpenAlex, Semantic Scholar, gwern and philarchive were blocked for direct fetching, so **no full text was read**. The numbers come from web-search extracts. Those extracts quote abstracts, press releases or reviews, and that is weaker than reading the paper.
- **[V]**: the DOI resolved on Crossref this session, and authors, year, title, journal, volume and pages matched.
- **[V+]**: [V], and the headline number or claim was seen in the paper's abstract text (as quoted in search results).
- **[S]**: the number was seen only in secondary reports this session (press release, review, textbook, encyclopedia). Usually two or more agreed. Read the paper before it goes into a script.
- **[K]**: my own knowledge, **not** confirmed this session. Do not narrate until checked.
- **[Computed]**: arithmetic done here (Python), not a published finding.
- **[Inferred]**: my design reasoning, not a finding.
- **Before scripting, someone should open the full text of every [S] item and fix the exact figure.** This document lists every number for which sources disagreed.

---

# Topic A: "This video will read your mind" (predictable choices, psychology of magic)

## A1. "Pick a number": 7 and the blue-seven phenomenon

**Citations**
- Simon, W. E. (1971). Number and color responses of some college students: Preliminary evidence for a "blue seven phenomenon". *Perceptual and Motor Skills* 33:373–374. doi:10.2466/pms.1971.33.2.373 **[V]**
- Kubovy, M. & Psotka, J. (1976). The predominance of seven and the apparent spontaneity of numerical choices. *JEP: Human Perception and Performance* 2(2):291–294. doi:10.1037/0096-1523.2.2.291 **[V]**

**Sample sizes and numbers**
- Simon 1971: 490 college students wrote a number from 0 to 9 and a colour **[S]**. About 1 in 3 picked 7, and more than 2 in 5 picked blue **[S, IFLScience; exact counts not seen]**.
- Kubovy & Psotka 1976: 558 passers-by were asked for "the first number that comes to mind between 0 and 9". Pooled with three earlier studies, **28.4% of 1,770 respondents chose 7** **[S]**, several sources agree.
- One unverified report: when the question gives 7 as an example, the share choosing 7 drops (16.6%) **[S, single non-English source; treat as K]**.
- **Important detail:** the classic range is **0–9**, not 1–10. A 1–10 version probably behaves similarly, but I found no peer-reviewed data for it **[Inferred]**.

**Status**
- A real, old, modest population bias. The evidence comes mostly from a few 1970s studies.
- A 1979 *J Gen Psychol* follow-up found the blue and seven preferences, but **no combined "blue-seven"** **[S]**. So do not claim people pick "blue 7" together.
- A YouGov poll (7,350 US adults) asked which number people *think* others pick. That is not the same as what they pick **[S]**.

**Other "population stereotypes"**
- **1–4 → 3:** no peer-reviewed data found. Only classroom handouts with no data **[S]**. **Do not state a percentage.**
- **1–100 → 37:** no peer-reviewed data found. The sources are a Veritasium online poll (another creator's video, so we must not use it), Reddit polls and Data Colada blog data, which disagree. The Scientific American/Bellos "favourite number" survey (30,025 answers) found 7 at 9.7% and 37 at about 1%, but it asked for a *favourite* number, not a random one **[S]**. **Do not use 37 as a fact.** At most say "numbers ending in 7 come up a lot in online polls", and better to cut it.

**Safe wording.** "In one set of studies of about 1,800 people asked for a number from 0 to 9, about 28% said 7. That is roughly three times what you'd expect by chance, and more than any other digit." (Check the "more than any other" part against Kubovy's table.)

**Viewer-run design.**
- Run it first, cold, before the viewer suspects anything: "Think of a number between 0 and 9. Lock it in." Reveal 7, then show the bar chart.
- Expect a miss for about 7 in 10 viewers. Say so honestly ("about a quarter of you just got read").
- Many people now know the "7 trick". Mention that knowing a trick changes the result: the "7 as example" effect.

**Risk.** Low science risk, high "everyone knows this" risk.

## A2. "Think of a playing card"

- Olson, J. A., Amlani, A. A. & Rensink, R. A. (2012). Perceptual and cognitive characteristics of common playing cards. *Perception* 41(3):268–286. doi:10.1068/p7175 **[V+]**
  - The abstract names the Ace of Spades and the Ace, Queen and King of Hearts as the standout cards for likability and accessibility.
- **Numbers.** When asked to *name* a card:
  - **Ace of Spades 25%, Queen of Hearts 14%, Ace of Hearts 6%, King of Hearts 6%**, so over half named one of four cards **[S]**. This is Olson's own Scientific American article, and Gizmodo gives the same figures.
- **N:** "over a thousand people" were asked to name or visualise a card, in a Canadian student sample. The OSF data mention 1,354 for an "arbitrary card" task **[S]**. **The exact N for the naming condition was not found.** Get it from Table/Methods.
- **Status.** One large study, not replicated by others that I found. The sample was Canadian university students, so other countries may differ (the authors note this).
- **Safe wording.** "In one study of over a thousand students, a quarter named the Ace of Spades, and more than half named one of just four cards."
- **Viewer-run design.** "Picture a card, any card, clearly." Reveal the Ace of Spades, then the Queen of Hearts.
  - This is the best "mind-read" in the set, because the base rate is 25% and 39% for two cards.
  - Asking viewers to *visualise* rather than *name* may change the distribution. Olson tested both, so use the matching condition's numbers **[S]**.

## A3. Visual card forcing (Olson, Amlani, Raz & Rensink 2015)

- Olson, J. A., Amlani, A. A., Raz, A. & Rensink, R. A. (2015). Influencing choice without awareness. *Consciousness and Cognition* 37:225–236. doi:10.1016/j.concog.2015.01.004 **[V]**
- Supplementary data are on GitHub (`jayolson/card-influence-data`) **[S]**.

**How it was done** **[S]**
- **Field study: 118 people**, on the street or on campuses.
- The magician riffled (flipped) a deck in about half a second and asked them to pick a card. One target card was made more visible than the rest, by being shown longer.
- **98% chose the target card**. Of those, **91% felt their choice was free**, and few noticed the influence (9% is reported in one extract). Several sources agree: McGill press release, BPS Research Digest, a search extract of the paper.

**Lab or computer version** **[S]**
- 26 cards were shown at 20–70 ms each, with the target at **150 ms**.
- The target was chosen far less often: about **27–30% of trials** per two extracts. That is above the 1-in-26 chance rate (3.8%) but far below 98%.
- A figure caption gives N = 506 for one analysis. Who those 506 are is unclear.
- **Check this in the paper before using it.**

**Would it work in a video?**
- The computer version is the closer analogue, so expect a **minority effect** (on the order of a quarter of viewers at best) **[Inferred from the above]**.
- Problems:
  - The viewer's display frame rate and YouTube's 60 fps cap mean the timing is quantised to 16.7 ms. 20 ms cards are about 1 frame **[Inferred]**.
  - The viewer may pause.
  - **Flash check:** 26 cards in about 1–1.5 s is a rapid image sequence. Card faces are mostly white, with small pips changing, so each change is probably far below the "large-area luminance flash" threshold. Still, run the frame through the flash check in `qa.py` and keep the card small (<25% of the screen) **[Inferred]**.

**Safe wording.** "In one study, a magician flipped a deck in half a second. 98% of the 118 people picked the card he'd shown a few milliseconds longer, and most said they chose freely." Do not claim the video's own riffle "works on 98%".

## A4. Verbal and gesture priming force (better fit for video)

- Pailhès, A. & Kuhn, G. (2020). Influencing choices with conversational primes: How a magic trick unconsciously influences card choices. *PNAS* 117(30):17675–17679. doi:10.1073/pnas.2000682117 **[V+]**
  - The abstract says "Eighteen percent of our participants chose the target card". The significance statement was read via Crossref.
- **Numbers** **[S, search extract of the paper]**:
  - **17.8% chose the 3♦**, about 9 times the 1-in-52 chance (1.9%).
  - 38.9% chose a three of any suit, and 33.3% chose a diamond.
  - The test statistic is reported with N = 90.
  - A control without the primes: 0 of 23 chose 3♦ (blog report, so **[K]**).
  - Participants felt free and in control.
- **Video vs live:** the authors used **both video and live performances**. A later paper by them says the force was "as effective with a video as with a live performance" **[S]**. **The per-condition split was not found. Check it.**
- **Replication:** a student replication (Illinois Tech) reports the effect, with figures not seen **[S]**. No large replication found.

**Related papers**
- Pailhès, Kumari & Kuhn (2021). The magician's choice: Providing illusory choice and sense of agency with the equivoque forcing technique. *JEP: General* 150(7):1358–1372. doi:10.1037/xge0000929 **[V]**. Numbers not found.
- Pailhès & Kuhn (2021). Mind control tricks: Magicians' forcing and free will. *Trends Cogn Sci* 25(5):338–341. doi:10.1016/j.tics.2021.02.001 **[V]**. A review.
- Kuhn, Amlani & Rensink (2008). Towards a science of magic. *Trends Cogn Sci* 12(9):349–354. doi:10.1016/j.tics.2008.05.008 **[V]**. Background.
- Shalom et al. (2013). Choosing in freedom or forced to choose? *PLoS ONE* 8(3):e58254. doi:10.1371/journal.pone.0058254 **[V]**.
  - Spectators rated forced choices as just as free as unforced ones **[S]**. Rates not found.

**Viewer-run design**
- Lobe "chats" while drawing small 3-shapes and diamond shapes with its gestures, then: "Think of a card. Now!" Reveal the 3♦.
- **Unknown [Inferred]:** whether an animated mascot carries the primes as well as a human magician. Hedge it as "in the original study about 1 in 6 people chose it".
- **Policy:** present it as how magicians do it and what it shows about choice, never as "how to control people's choices". The authors' own "mind control" wording in PNAS should not be echoed.

## A5. Barnum / Forer effect ("this video will describe you")

**Citations**
- Forer, B. R. (1949). The fallacy of personal validation: a classroom demonstration of gullibility. *J Abnorm Soc Psychol* 44(1):118–123. doi:10.1037/h0059240 **[V]**
- Dickson, D. H. & Kelly, I. W. (1985). The "Barnum effect" in personality assessment: A review of the literature. *Psychological Reports* 57(2):367–382. doi:10.2466/pr0.1985.57.2.367 **[V+]**
  - The abstract: acceptance "depends on the relevance and favorability of the profile and to some extent on the type of assessment".
- Furnham, A. & Schofield, S. (1987). Accepting personality test feedback: A review of the Barnum effect. *Current Psychology* 6:162–178. doi:10.1007/BF02686623 **[V]**

**Numbers**
- Forer: **39 students** took a personality test. A week later each got the "personal" sketch, the same text for all, assembled from an astrology book.
- Mean accuracy rating: **about 4.3 on a 0–5 scale** **[S]**. Wikipedia and others give 4.30, and some popular sources give 4.26. **Exact figure unresolved, so say "about 4.3 out of 5".**

**Status**
- Robust as a phenomenon. Acceptance rises when the profile is positive, seems personal, and comes from a trusted source (Dickson & Kelly).
- No meta-analysis or preregistered replication found.

**Viewer-run design**
- Early in the video, "the video analyses you": a fake scan of "your choices so far", then a short Forer-style profile. The viewer rates it 0–5 in their head.
- Later reveal: everyone watching saw the same text.
- Use Forer-style statements written fresh, not copied at length.

**Policy flags**
- (1) Keep the statements about everyday traits (sociable vs reserved, self-critical). **No mental-health-like traits** ("you struggle with anxiety"). That would read as diagnosis.
- (2) Don't frame it as an astrology/horoscope takedown aimed at believers. Present it as how the mind fills in meaning.
- (3) Not a "cold reading how-to".

## A6. Choice blindness (best shown as it happened)

**Citations**
- Johansson, P., Hall, L., Sikström, S. & Olsson, A. (2005). Failure to detect mismatches between intention and outcome in a simple decision task. *Science* 310(5745):116–119. doi:10.1126/science.1111709 **[V+]** (abstract read)
- Hall, L., Johansson, P., Tärning, B., Sikström, S. & Deutgen, T. (2010). Magic at the marketplace: Choice blindness for the taste of jam and the smell of tea. *Cognition* 117(1):54–61. doi:10.1016/j.cognition.2010.06.010 **[V]**
- Hall, L., Johansson, P. & Strandberg, T. (2012). Lifting the veil of morality: Choice blindness and attitude reversals on a self-transforming survey. *PLoS ONE* 7(9):e45457. doi:10.1371/journal.pone.0045457 **[V]**
- Hall, L., Strandberg, T., Pärnamets, P., Lind, A., Tärning, B. & Johansson, P. (2013). How the polls can be both spot on and dead wrong. *PLoS ONE* 8(4):e60554. doi:10.1371/journal.pone.0060554 **[V]**
- Johansson et al. (2014). Choice blindness and preference change. *J Behav Decis Mak* 27(3):281–289. doi:10.1002/bdm.1807 **[V]**
- Strandberg, T., Sivén, D., Hall, L., Johansson, P. & Pärnamets, P. (2018). False beliefs and confabulation can lead to lasting changes in political attitudes. *JEP: General* 147(9):1382–1399. doi:10.1037/xge0000489 **[V]**
- Taya, F., Gupta, S., Farber, I. & Mullette-Gillman, O. A. (2014). Manipulation detection and preference alterations in a choice blindness paradigm. *PLoS ONE* 9(9):e108515. doi:10.1371/journal.pone.0108515 **[V]**
- Somerville, J. & McGowan, F. (2016). Can chocolate cure blindness? *J Behav Exp Econ* 61:1–11. doi:10.1016/j.socec.2016.01.001 **[V]**
- Mechanism background: Nisbett & Wilson (1977). Telling more than we can know. *Psych Review* 84(3):231–259. doi:10.1037/0033-295X.84.3.231 **[V]**. Johansson et al. (2006). *Conscious Cogn* 15:673–692. doi:10.1016/j.concog.2006.09.004 **[V]**.

**Numbers**
- **Faces (2005):** **120 participants**, 15 pairs of female faces, choosing the more attractive.
  - On some trials the experimenter used sleight of hand to give them the *other* photo and asked why they chose it. Many gave reasons for the face they had rejected.
  - Decision time was 2 s, 5 s, or as long as wanted **[S]**.
  - Detection figures **conflict between secondary sources**: "13% detected immediately" (textbook); "under 10% immediately, no more than a fifth overall" (ScienceDaily press release); "about a quarter" (BPS).
  - **Safe: "most swaps (roughly three in four or more) went unnoticed."** Get the exact figures from the paper.
- **Jam and tea (2010):** shoppers at a supermarket stall, using two-ended jars.
  - Swaps were noticed on **no more than about a third of trials** (one extract says 26%), and confidence was the same as on normal trials **[S]**.
  - **N not confirmed.** 180 is my recollection **[K]**.
- **Moral survey (2012):** **160 volunteers** rated 12 statements. The survey page secretly reversed two of them.
  - **69% accepted at least one reversed statement** as their own. **53% argued for the opposite of their original view** at least once **[S: DOAJ abstract extract + Nature news]**.
- **Political (2013):** **162 voters** (98 women) before the 2010 Swedish election.
  - Polls showed at most about 10% of voters as open to switching, while **48%** of participants agreed with the altered summary and said they were open to switching coalition **[S, phys.org]**.
  - Politically charged. **I'd leave it out**, or mention it only as "even political opinions".

**Replication**
- Independent replications of the face paradigm cluster at low detection: Taya et al. 2014 (Singapore) had 16.9% concurrent detection of 160 manipulated trials, "comparable to the 13%" of the original **[S]**.
- Detection rises when people care more or are more confident (Somerville & McGowan 2016; several registered-report background sections) **[S]**.
- **No large multi-lab or preregistered direct replication found.** So use "in one study of 120 people".

**Viewer-run?**
- Hard. The effect needs the viewer's own choice to be swapped, and a video can't know what they chose.
- One workable version **[Inferred, untested]**: show two abstract drawn faces side by side for 2 s and ask "which is more attractive, left or right? Remember why." Later show "your" face as the one most people did *not* pick and ask the viewer to recall their reason. This proves little, so it is weak.
- **Better: tell the face and jam studies as they happened**, with Lobe as the "magician" and drawn (non-photo) faces.

## A7. People are bad at being random

**Citations**
- Wagenaar, W. A. (1972). Generation of random sequences by human subjects: A critical survey of literature. *Psych Bulletin* 77(1):65–72. doi:10.1037/h0032060 **[V]**
- Nickerson, R. S. (2002). The production and perception of randomness. *Psych Review* 109(2):330–357. doi:10.1037/0033-295X.109.2.330 **[V]**
- Bar-Hillel, M. & Wagenaar, W. A. (1991). The perception of randomness. *Adv Appl Math* 12:428–454. doi:10.1016/0196-8858(91)90029-I **[V]**
- Falk, R. & Konold, C. (1997). Making sense of randomness: Implicit encoding as a basis for judgment. *Psych Review* 104(2):301–318. doi:10.1037/0033-295X.104.2.301 **[V]**
- Gauvrit, N., Zenil, H., Soler-Toscano, F., Delahaye, J.-P. & Brugger, P. (2017). Human behavioral complexity peaks at age 25. *PLoS Comput Biol* 13(4):e1005408. doi:10.1371/journal.pcbi.1005408 **[V+]**

**Numbers**
- Gauvrit 2017 **[V+/S]**:
  - **3,429 people aged 4–91**, online. One task was "write 12 coin flips that would look random to somebody else", plus 10 die rolls and others.
  - Randomness (algorithmic complexity) peaked around age 25 and declined from about 60.
- Over-alternation is the classic finding: people switch H/T too often and avoid long streaks. Falk & Konold 1997: sequences with an alternation rate of about **0.6–0.7** are judged "most random", while a fair coin alternates 0.5 of the time **[S, several reviews]**.
- **[Computed]** In 20 fair coin flips, the chance of at least one streak of **4 or more is 77%**, and of **5 or more is 46%**. In 12 flips: 4+ is 55%. In 10 flips: 4+ is 47%.
  - A true random sequence of 20 also has on average 9.5 switches out of 19 **[Computed: expectation]**.
- I did **not** find a published figure for "what % of human-written 20-flip sequences contain a 4-run", so **don't give one**.

**Status.** Robust and long-replicated. One nuance: instructions matter (Nickerson 2002 argues some "bias" comes from ambiguous instructions) **[S]**.

**Viewer-run design (strong)**
- "Grab a pen (or think it): write 20 coin flips, H or T, as random as you can. Go."
- Then: "Count your longest streak." Show that a real coin gets a streak of 4 or more about 3 times in 4 [Computed]. Animate 20 simulated real sequences beside a typical human one.
- Optional: "Count how often you switched. More than about 12 switches out of 19 looks 'too random'" **[Inferred threshold; label it as a rough guide, not a finding]**.

## Topic A verdict

- **Solid, viewer-runnable segments (5):**
  1. A2 Think of a card (25% Ace of Spades)
  2. A5 Barnum profile (rate it, then reveal)
  3. A7 Coin-flip streaks (math guarantees the reveal)
  4. A1 Number 7 (~28%)
  5. A4 Mental priming force (~18%, needs a video-condition check)
- **Shown as it happened (1–2):** A6 choice blindness (faces and jam); A3 the 98% riffle force.
- That is enough for 10 minutes.
- **Promise risk:** "will read your mind" works for only a minority on any single trick (7: ~28%; A♠: 25%; the priming force: ~18%).
  - Stacking tests raises the chance each viewer is "hit" at least once. If roughly independent, number + card ≈ 1 − 0.72 × 0.61 ≈ 56% **[Computed, assumes independence; never narrate it as data]**.
  - Script honest misses ("if I missed you, you're in the majority, and here's why").
- **Other risks:**
  - Well-known tricks (7) are now "contaminated".
  - Weak single-study evidence for the card stereotypes (one Canadian sample).
  - The riffle-force flash check.
  - Manipulation framing (A4, A5).
  - Choice-blindness detection numbers disagree across secondary sources.
  - Political version of choice blindness: skip.

---

# Topic C: "Most people get these wrong" (reasoning traps)

## C1. Cognitive Reflection Test (bat and ball)

**Citations**
- Frederick, S. (2005). Cognitive reflection and decision making. *J Econ Perspectives* 19(4):25–42. doi:10.1257/089533005775196732 **[V]**
- Brañas-Garza, P., Kujal, P. & Lenkei, B. (2019). Cognitive reflection test: Whom, how, when. *J Behav Exp Econ* 82:101455. doi:10.1016/j.socec.2019.101455 **[V]**. Meta-study.
- Meyer, A. & Frederick, S. (2023). The formation and revision of intuitions. *Cognition* 240:105380. doi:10.1016/j.cognition.2023.105380 **[V+]**
- Haigh, M. (2016). Has the standard Cognitive Reflection Test become a victim of its own success? *Adv Cogn Psychol* 12(3):145–149. doi:10.5709/acp-0193-5 **[V+]**
- Bago, B. & De Neys, W. (2019). The smart System 1: evidence for the intuitive nature of correct responding on the bat-and-ball problem. *Thinking & Reasoning* 25(3):257–299. doi:10.1080/13546783.2018.1507949 **[V]**
- Meyer, A., Frederick, S. et al. (2015). Disfluent fonts don't help people solve math problems. *JEP: General* 144(2):e16–e30. doi:10.1037/xge0000049 **[V]**

**Numbers**
- Frederick 2005: **3,428 respondents in 35 studies**. The mean was **1.24 of 3** correct. School means: MIT 2.18, Princeton 1.63, Carnegie Mellon 1.51, Harvard 1.43 **[S]**.
- The often-quoted "more than 50% of Harvard, MIT and Princeton students gave the intuitive 10-cent answer; over 80% at less selective universities" is from Kahneman's *Thinking, Fast and Slow* summarising Frederick **[K]**. Not confirmed here, so check before use.
- Brañas-Garza et al.: a meta-study of **118 studies, 44,558 participants, 21 countries** (numbers from the working-paper version) **[S]**. Women scored lower on average; incentives made no difference; students beat non-students **[V+ abstract]**. I'd skip the sex difference (low value, invites misreading).
- Meyer & Frederick 2023: **59 new studies, N = 72,310**, mostly on the bat-and-ball item. The wrong intuition often survives prompts to reflect, including warnings **[V+ abstract]**.
- Haigh 2016: **over half of the sample had already seen at least one CRT item** (from research participation or the media), and they scored higher **[V+ abstract]**.

**Status.** The effect (a quick wrong answer that many people give) is robust. Overclaims to avoid:
- That the CRT measures "how smart you are".
- That a hard-to-read font makes people reflect. **This failed to replicate (Meyer et al. 2015) [V]. Do not use it.**

**Viewer-run.** Bat and ball, on screen, with a 5-second countdown.
- Because many viewers know it, follow it with a fresh variant, or acknowledge "if you've seen this one, try the next".
- Newer CRT items exist (Thomson & Oppenheimer 2016, Toplak et al. 2014) **[K, not verified this session]**.
- **Safe wording.** "In a set of 59 studies with over 72,000 people, the 10-cent answer was the most common, and warnings to be careful didn't fix it for most."
  - Check the "most common" phrasing and the warning result against the paper's results. The abstract supports "the erroneous intuition often survives".

## C2. Moses illusion

**Citations**
- Erickson, T. D. & Mattson, M. E. (1981). From words to meaning: A semantic illusion. *J Verbal Learn Verbal Behav* 20(5):540–551. doi:10.1016/S0022-5371(81)90165-1 **[V]**
- Reder, L. M. & Kusbit, G. W. (1991). Locus of the Moses illusion. *J Mem Lang* 30(4):385–406. doi:10.1016/0749-596X(91)90013-A **[V]**
- Bottoms, H. C., Eslick, A. N. & Marsh, E. J. (2010). Memory and the Moses illusion. *Memory* 18(7):670–678. doi:10.1080/09658211.2010.501558 **[V]**
- Speckmann, F. & Unkelbach, C. (2021). Moses, money, and multiple-choice: The Moses illusion in a multiple-choice format with high incentives. *Memory & Cognition* 49:843–862. doi:10.3758/s13421-020-01128-z **[V]**

**Numbers**
- Original: the most-cited figure is that participants gave "Moses answers" (answered "two") to about **half** of the distorted questions even though they knew it was Noah **[S]**. 52.3% is quoted via Speckmann & Unkelbach. It is not clear which study that figure comes from, so check it.
- Umanath, Dolan & Marsh 2014: young adults answered **41%** of distorted questions **[S]**.
- Speckmann & Unkelbach: **4 experiments, total N = 914**. The illusion persists in multiple-choice format and with high incentives **[S]**.
- **The "80%" figure that circulates was not found anywhere. Don't use it.**
- Answering a distorted question can later lead people to reproduce the error (Bottoms et al. 2010) **[V+ abstract via search]**.

**Status.** Robust, replicated for 40 years.

**Viewer-run.** Excellent for audio: the narrator asks at natural speed, "How many animals of each kind did Moses take on the ark?" and pauses.
- Stack 2–3 items so a viewer who knows the Moses one still gets caught. Marsh lab stimulus lists are public **[S]**; choose non-religious items, e.g. famous-people swaps.
- Mechanism: we check for a "good enough" match, not every word. "Moses" fits the biblical frame well enough; "Nixon" doesn't, and the illusion disappears **[S]**.
- **Safe wording.** "In studies, people answered about half of questions like this without noticing the mistake, even when they knew the right name."

## C3. Wason selection task

**Citations**
- Wason, P. C. (1968). Reasoning about a rule. *QJEP* 20(3):273–281. doi:10.1080/14640746808400161 **[V]**
- Johnson-Laird, P. N. & Wason, P. C. (1970). A theoretical analysis of insight into a reasoning task. *Cognitive Psychology* 1(2):134–148. doi:10.1016/0010-0285(70)90009-5 **[V]**
- Griggs, R. A. & Cox, J. R. (1982). The elusive thematic-materials effect in Wason's selection task. *Br J Psychol* 73(3):407–420. doi:10.1111/j.2044-8295.1982.tb01823.x **[V]**
- Oaksford, M. & Chater, N. (1994). A rational analysis of the selection task as optimal data selection. *Psych Review* 101(4):608–631. doi:10.1037/0033-295X.101.4.608 **[V]**
- Ragni, M., Kola, I. & Johnson-Laird, P. N. (2018). On selecting evidence to test hypotheses: A theory of selection tasks. *Psych Bulletin* 144(8):779–796. doi:10.1037/bul0000146 **[V]**. Meta-analysis of **228 experiments** **[S, abstract reproduced on the authors' site]**.

**Numbers**
- Abstract version: typically **under 10%** pick the correct cards (P and not-Q) **[S, multiple reviews]**.
- Classic distribution **[S]** (Johnson-Laird & Wason 1970, as quoted in Oaksford & Chater 1994): P & Q 46%, P only 33%, P, Q & not-Q 7%, **P & not-Q 4%**.
- Drinking-age version (Griggs & Cox 1982): **about three quarters correct** **[S]**. 72% and 75% are both quoted, so say "about three in four". The rule in the original was "over 19" (Florida then).

**Status.** Very robust. The content effect (social rules are easier) is robust. Why it happens is still debated: cheater-detection vs pragmatic vs information-gain accounts. Say "one idea is…".

**Viewer-run.** Four cards on screen (E, K, 4, 7): "If a card has a vowel on one side, it has an even number on the other. Which cards must you flip?" Pause for 5 s and reveal. Then the bar/drinks version, where most get it right.

## C4. Linda problem (conjunction fallacy)

**Citations**
- Tversky, A. & Kahneman, D. (1983). Extensional versus intuitive reasoning: The conjunction fallacy in probability judgment. *Psych Review* 90(4):293–315. doi:10.1037/0033-295X.90.4.293 **[V]**
- Fiedler, K. (1988). The dependence of the conjunction fallacy on subtle linguistic factors. *Psychol Res* 50:123–129. doi:10.1007/BF00309212 **[V]**
- Hertwig, R. & Gigerenzer, G. (1999). The 'conjunction fallacy' revisited. *J Behav Decis Mak* 12(4):275–305. doi:10.1002/(SICI)1099-0771(199912)12:4<275::AID-BDM323>3.0.CO;2-M **[V]**
- Mellers, B., Hertwig, R. & Kahneman, D. (2001). Do frequency representations eliminate conjunction effects? An exercise in adversarial collaboration. *Psych Science* 12(4):269–275. doi:10.1111/1467-9280.00350 **[V]**

**Numbers**
- Original two-option version: **85% of 142** respondents ranked "bank teller and active in the feminist movement" above "bank teller" **[S, several sources]**. Typical rate is "above 80%".
- Frequency wording ("of 100 people like Linda, how many are…") cuts the rate to roughly **10–50%** across studies. It sometimes disappears in within-subject designs **[S]**.
- The adversarial collaboration found frequency format alone did not eliminate it **[S]**.

**Status.** Robust as a response pattern. **How to interpret it is disputed**: people may read "bank teller" as "bank teller who is not a feminist" (a pragmatic reading), and incentives or discussion lower the rate.

**Flags**
- The original vignette's political/feminist stereotype is avoidable. Re-skin it, e.g. "Lobe stays up late reading star charts: is Lobe more likely a baker, or a baker who owns a telescope?"
- **But re-skinned versions are untested, so quote the 85% only for "the classic version".**

## C5. Monty Hall

**Citations**
- Granberg, D. & Brown, T. A. (1995). The Monty Hall dilemma. *PSPB* 21(7):711–723. doi:10.1177/0146167295217006 **[V]** (Crossref lists the authors oddly; it is Granberg & Brown)
- Krauss, S. & Wang, X. T. (2003). The psychology of the Monty Hall problem. *JEP: General* 132(1):3–22. doi:10.1037/0096-3445.132.1.3 **[V]**
- Burns, B. D. & Wieth, M. (2004). The collider principle in causal reasoning: Why the Monty Hall dilemma is so hard. *JEP: General* 133(3):434–449. doi:10.1037/0096-3445.133.3.434 **[V]**

**Numbers**
- Standard version: about **10–15% switch** across studies **[S]**.
- Granberg & Brown: about 12% switched at first. Over repeated play, switching rose to about 55%, and people plateaued around switching two-thirds of the time instead of always **[S]**.
- Krauss & Wang's guided-intuition version improved rates. **The exact figures were not found.** The "39%" in circulation is a different paper's number, so don't use it.

**Status.** Robust.

**Viewer-run.** Pick door 1/2/3 → Lobe opens a goat → "switch?" Then show 100 doors.
- Widely known. It is a probability puzzle more than a brain effect; the mechanism is the "two options = 50/50" intuition plus regret.
- Good as a closer, weaker as a "brain" segment.

## C6. Base-rate neglect

**Citations**
- Kahneman, D. & Tversky, A. (1973). On the psychology of prediction. *Psych Review* 80(4):237–251. doi:10.1037/h0034747 **[V]**
- Casscells, W., Schoenberger, A. & Graboys, T. B. (1978). Interpretation by physicians of clinical laboratory results. *NEJM* 299:999–1001. doi:10.1056/NEJM197811022991808 **[V]**
- Gigerenzer, G. & Hoffrage, U. (1995). How to improve Bayesian reasoning without instruction: Frequency formats. *Psych Review* 102(4):684–704. doi:10.1037/0033-295X.102.4.684 **[V]**
- McDowell, M. & Jacobs, P. (2017). Meta-analysis of the effect of natural frequencies on Bayesian reasoning. *Psych Bulletin* 143(12):1273–1312. doi:10.1037/bul0000126 **[V]**

**Numbers**
- McDowell & Jacobs: in the simplest designs, natural frequencies raised correct answers from about **4% to 24%** **[S]**.
- Gigerenzer & Hoffrage's often-quoted 16% → 46% is **not confirmed**. Search sources say only "more than doubled" **[S]**.

**Policy flag.** The classic versions are **medical** (mammography, lab tests). Even explaining test accuracy can read as health advice, or worry viewers about screening.
- Use a non-medical scenario: a spam filter, a smoke alarm, Lobe's "lie detector".
- The cab problem (Tversky & Kahneman) is classic and non-medical, but I did not verify its citation **[K]**.

**Viewer-run.** "1 in 100 emails is spam; the filter catches 90% of spam but also flags 9% of normal mail. This one was flagged; how likely is it spam?" Most say ~90%; the answer is about 9%. Then redo it with 1,000 drawn envelopes.
- The numbers here are my own example, not a study **[Inferred]**. Say "people usually guess high" and cite the meta-analysis only for the format effect.

## C7. How to state the mechanism ("System 1 / System 2")

**Citations**
- Evans, J. St. B. T. & Stanovich, K. E. (2013). Dual-process theories of higher cognition: Advancing the debate. *Perspect Psychol Sci* 8(3):223–241. doi:10.1177/1745691612460685 **[V]**
- De Neys, W. (2023). Advancing theorizing about fast-and-slow thinking. *Behav Brain Sci* 46:e111. doi:10.1017/S0140525X2200142X **[V]** (online 2023, Crossref year 2022)
- Melnikoff, D. E. & Bargh, J. A. (2018). The mythical number two. *Trends Cogn Sci* 22(4):280–293. doi:10.1016/j.tics.2018.02.001 **[V]**
- Bago & De Neys 2019 (above) **[V]**
- Meyer & Frederick 2023 (above) **[V+]**

**Current state**
- "System 1/System 2" is a popular **shorthand**, not two brain parts. Critics (Melnikoff & Bargh) argue the "two types" don't cluster cleanly.
- De Neys's BBS target article argues that fast and slow processing interact and are not strictly serial. Bago & De Neys show that many people who get the bat-and-ball right had the correct answer already as a fast intuition.
- Meyer & Frederick find that wrong intuitions often survive reflection.

**Safe narration.** "A fast answer pops up on its own. Checking it takes effort, and often we don't. Psychologists call this 'fast and slow thinking'. They still argue about whether it's really two separate systems, so think of it as a useful nickname, not two parts of your brain." Never show "System 1" and "System 2" as labelled brain regions.

## Topic C verdict

- **The most solid of the three.** Every trap is a 40-year-old, heavily replicated effect, and every one is viewer-runnable on screen with a pause.
- **Solid segments (6):** C1 bat & ball, C2 Moses (audio-native), C3 Wason (abstract, then drinking version), C4 Linda (re-skinned, with the frequency twist), C6 base rate (non-medical), C5 Monty Hall. That is more than enough for 10 minutes, so pick 5 and keep C7 as the through-line.
- **Biggest risks:**
  1. **Familiarity:** over half of people had already seen a CRT item by 2016; Monty Hall and bat-and-ball are internet staples. Use fresh variants, stacked items and "if you knew it, try this one".
  2. **Gotcha tone.** Frame it as "smart brains take shortcuts", and include the "good news" findings: drinking-age version, natural frequencies.
  3. **Overclaims to avoid:** CRT = intelligence; System 1/2 as brain parts; disfluent fonts help (failed to replicate).
  4. Linda's stereotype content; the medical base-rate classic.
  5. Several exact numbers need the full text: Moses %, Monty Hall %, Gigerenzer 16/46%, Frederick per-school %.

---

# Topic E: "Your brain lies about time"

## E1. Chronostasis (stopped clock)

Already covered in `05-experiments-and-sources.md` §9 (Yarrow et al. 2001, *Nature* 414:302–305, doi:10.1038/35104551 **[V]** this session too). Its verdict was **weak on video**. Use it as a 15-s aside ("look at a clock with a second hand after you read this"), not a main segment.

## E2. "Time slows down in danger": the free-fall study

- Stetson, C., Fiesta, M. P. & Eagleman, D. M. (2007). Does time really slow down during a frightening event? *PLoS ONE* 2(12):e1295. doi:10.1371/journal.pone.0001295 **[V+]**

**Numbers** **[S, consistent across the PMC full text extract, National Geographic and ScienceDaily]**
- Volunteers fell **31 m backwards into a net**, with **2.49 s** of free fall (a "SCAD" thrill ride).
- Their **retrospective estimates of their own fall were 36% longer** than their estimates of others' falls.
- A wrist "perceptual chronometer" flashed digits too fast to read normally. **Reading speed did not improve** during the fall, so moment-to-moment perception did not speed up.
- The conclusion: "time-slowing is a function of recollection, not perception". Fear lays down richer memories, which feel longer in hindsight.
- **N:** about 20 per experiment **[K]**. I didn't confirm it. Read the Methods.

**Status.** One small study; widely cited; no direct replication (understandably). Say "in one study".

**Video.** Show it as it happened: drawn tower, drawn net, the wrist device. Lobe can stand in, but don't depict real people. No viewer-run version, though it pairs perfectly with E5.

**Safety.** Do not dramatise accidents or real trauma; keep it to the thrill-ride setup.

## E3. Oddball effect

- Tse, P. U., Intriligator, J., Rivest, J. & Cavanagh, P. (2004). Attention and the subjective expansion of time. *Perception & Psychophysics* 66(7):1171–1189. doi:10.3758/BF03196844 **[V]**
- Pariyadath, V. & Eagleman, D. M. (2007). The effect of predictability on subjective duration. *PLoS ONE* 2(11):e1264. doi:10.1371/journal.pone.0001264 **[V+]**
- Rose, D. & Summers, J. (1995). Duration illusions in a train of visual stimuli. *Perception* 24(10):1177–1187. doi:10.1068/p241177 **[V]** (the first item in a train also seems longer)

**Numbers**
- An odd item in a train of repeated items seems to last longer. Magnitudes quoted in reviews: **about 30–50%**, and in one review "about 25% (auditory) to nearly 60% (visual)" **[S, the figures conflict, so do not narrate a number]**.

**Mechanism: disputed.**
- Tse: attention "expands" time.
- Pariyadath & Eagleman: repeated items are *shortened* because the brain responds less to repeats (repetition suppression), and predictability matters. Their abstract: "subjective time in general is not slowed" **[V+]**.
- Safe: "one leading idea is that your brain spends less 'effort' on the predictable ones, and that makes them feel shorter".

**Viewer-run design [Inferred, needs testing]**
- A train of 8 identical shapes, each shown for 0.5–1 s with gaps (≤ 2 changes per second, flash-safe), and one different shape mid-train. All are exactly the same length. Ask "did the odd one stay up longer?"
- Effects are relative and some viewers won't feel it. Hedge: "for many people".
- Better variant: make the odd one actually *shorter* (say 85%) and ask which was longer.
  - **Untested design. The oddball illusion may not fully compensate a 15% difference on a phone screen. Pilot it on a few people.**

## E4. Filled-duration illusion and the kappa effect (audio and visual demos)

**Citations**
- Thomas, E. A. C. & Brown, I. (1974). Time perception and the filled-duration illusion. *Perception & Psychophysics* 16(3):449–458. doi:10.3758/BF03198571 **[V]**
- Wearden, J. H., Norton, R., Martin, S. & Montford-Bebb, O. (2007). Internal clock processes and the filled-duration illusion. *JEP: HPP* 33(3):716–729. doi:10.1037/0096-1523.33.3.716 **[V]**
- Kappa: Cohen, J., Hansel, C. E. M. & Sylvester, J. D. (1953). A new phenomenon in time judgment. *Nature* 172:901. doi:10.1038/172901a0 **[V]**
- Tau: Helson, H. & King, S. M. (1931). The tau effect. *J Exp Psychol* 14(3):202–217. doi:10.1037/h0071164 **[V]**
- Review: Jones, B. & Huang, Y. L. (1982). Space-time dependencies in psychophysical judgment of extent and duration: Algebraic models of the tau and kappa effects. *Psych Bulletin* 91(1):128–142. doi:10.1037/0033-2909.91.1.128 **[V]**
- Auditory kappa: Henry, M. J. & McAuley, J. D. (2009). *JEP: HPP* 35(2):551–564. doi:10.1037/0096-1523.35.2.551 **[V]**

**Numbers**
- Filled-duration illusion: one record summarises Wearden et al. 2007 as empty intervals judged at **~55–65% of filled intervals** **[S, single bibliographic record. Likely a misreading; don't use]**. Safe: "a stretch filled with sound or ticks tends to seem longer than an empty one of the same length".
- Kappa: when equal time gaps separate unequal distances, the longer distance's gap feels longer. Some studies find no effect or the reverse (e.g. for sound distance) **[S]**. **Modest and variable.**

**Viewer-run**
- (a) **Audio:** two 1-second intervals. One is two clicks with silence between; the other is the same two clicks with 8 soft ticks between. "Which was longer?" They're equal.
- (b) **Visual kappa:** three dots light up in sequence (A, B, C). The time gaps are equal, but B is much nearer A than C. "Which pause felt longer, A–B or B–C?"
- Both are flash-safe at ≤ 3 events per second if the dots are small **[Inferred]**.
- Both are subtle. Use them as quick "feel it" beats, not centrepieces.

## E5. Retrospective vs prospective time, and the "holiday paradox"

**Citations**
- Block, R. A. & Zakay, D. (1997). Prospective and retrospective duration judgments: A meta-analytic review. *Psychonomic Bull Rev* 4(2):184–197. doi:10.3758/BF03209393 **[V+]**
- Block, R. A., Hancock, P. A. & Zakay, D. (2010). How cognitive load affects duration judgments: A meta-analytic review. *Acta Psychologica* 134(3):330–343. doi:10.1016/j.actpsy.2010.03.006 **[V+]**
- Avni-Babad, D. & Ritov, I. (2003). Routine and the perception of time. *JEP: General* 132(4):543–550. doi:10.1037/0096-3445.132.4.543 **[V+]**
- Faber, M. & Gennari, S. P. (2015). In search of lost time: Reconstructing the unfolding of events from memory. *Cognition* 143:193–202. doi:10.1016/j.cognition.2015.06.014 **[V]**
- Wearden, J. H. (2015). Passage of time judgements. *Conscious Cogn* 38:165–171. doi:10.1016/j.concog.2015.06.005 **[V]**

**Findings**
- Block & Zakay 1997: when people know they'll be asked (prospective), their judgments are **longer and less variable** than when asked by surprise afterwards (retrospective). Prospective judgments need attention-based models; retrospective ones need memory-based models **[V+ abstract]**.
- Block, Hancock & Zakay 2010: with **more mental load**, prospective estimates get **shorter** ("time flies when you're busy"), while retrospective estimates get **longer** ("a busy day feels long in memory") **[V+ abstract]**.
- Avni-Babad & Ritov 2003: 4 experiments + 2 field studies. Time spent in **routine** is remembered as **shorter** **[V+ abstract]**.
- How fast time *feels* passing (passage-of-time judgments) is not the same as how long it seems (duration judgments) (Wearden 2015) **[S]**.
- "Holiday paradox" (a holiday flies by but feels long in memory) is a **popular label** from writer Claudia Hammond (*Time Warped*, 2012) **[K]**. It is not a lab finding in itself, though it fits Block & Zakay and Avni-Babad & Ritov. Say "some call this…".

**Viewer-run (strong; the video can do something a lab can't)**
- At about 1:00, without warning, a segment runs.
- At about 3:30, ask "how long was that segment, in seconds?" That is a surprise retrospective judgment. Then reveal the real length.
- Then announce a second segment of equal length while the viewer "keeps track": a prospective judgment.
- Make one segment busy and one sparse to show the load effect.
- **Do not predict a direction for the individual viewer.** The meta-analytic effects are averages. Say "on average, people…".

## E6. "Years go faster as you get older" (myth-check)

**Citations**
- Wittmann, M. & Lehnhoff, S. (2005). Age effects in perception of time. *Psychological Reports* 97(3):921–935. doi:10.2466/pr0.97.3.921-935 **[V+]**
- Friedman, W. J. & Janssen, S. M. J. (2010). Aging and the speed of time. *Acta Psychologica* 134(2):130–141. doi:10.1016/j.actpsy.2010.01.004 **[V+]**
- Janssen, S. M. J., Naka, M. & Friedman, W. J. (2013). Why does life appear to speed up as people get older? *Time & Society* 22(2):274–290. doi:10.1177/0961463X13478052 **[V]**

**Numbers**
- Wittmann & Lehnhoff: **499 people aged 14–94**. Age effects on how fast time passes were **small to moderate, at most 10% of variance** **[V+ abstract]**. Later reviews say the age differences show up for long spans (about 5–10 years), not for hours, weeks or a year **[S]**.
- Friedman & Janssen: **1,865 adults aged 16–80 from two countries**. People of **all ages** said time passes quickly. Age differences were "very small, except for the question about how fast the last 10 years had passed" **[V+ abstract]**. The authors favour **time pressure** as the explanation **[V+ abstract]**. In an internet follow-up, age explained about 4% of the variance for the 10-year question **[S, BPS Digest]**.

**Status.** **Overstated** as usually told. The "each year is a smaller fraction of your life" idea is an old proportional hypothesis that these data do not strongly support **[K: Janet 1877 attribution not checked]**.

**Safe wording.** "Ask people of every age, and most say time is flying. In surveys of hundreds to nearly two thousand people, older adults said that only about the last *decade* went faster, and the difference was small."

**Viewer-run.** "Rate how fast the last week went, and the last ten years" (a slider in their head), then show the age curves. Mild, but a good myth-check closer.

## E7. "Count 30 seconds in your head"

- Thönes, S. & Hecht, H. (2017). Counting does not improve the accuracy of long time productions. *Attention, Perception & Psychophysics* 79:2576–2589. doi:10.3758/s13414-017-1407-5 **[V+]**
- Grondin, S. (2010). Timing and time perception: A review of recent behavioral and neuroscience findings and theoretical directions. *Atten Percept Psychophys* 72(3):561–582. doi:10.3758/APP.72.3.561 **[V]**
- Hancock, P. A. & Rausch, R. (2010). The effects of sex, age, and interval duration on the perception of time. *Acta Psychologica* 133(2):170–179. doi:10.1016/j.actpsy.2009.11.005 **[V]**. Productions of 1–20 s, N = 100, no age effect at these durations **[S]**.

**Findings**
- Thönes & Hecht: 4 lab experiments, productions of 10–90 s. **Counting did not make productions more accurate**, but it made them **more consistent (precise)**. It led to **over**-production at 60 and 90 s but not at shorter intervals **[V+ abstract]**.
- Variability grows with the length of the interval (the "scalar property"; reviewed in Grondin 2010) **[K for the exact Weber fraction; do not quote one]**.
- **No verified population figure** for "how far off people are at 30 s". **Do not narrate a typical error.**

**Viewer-run (strong and honest)**
- A large running clock stays on screen the whole time. "Close your eyes. When I say go, count 30 seconds in your head, then open your eyes and look at the clock."
- The viewer measures their own error; no population claim is needed.
- Second round: "now don't count, just feel it". Show that counting tends to make you more consistent, not necessarily more accurate (Thönes & Hecht).
- Works with the narration silent and a soft synthesized pulse **off**, since any beat would help them count **[Inferred]**.

## Topic E verdict

- **Moderately solid. Fewer knock-out demos than A or C, but the best demos are unusually honest**, because the viewer measures themselves:
  - E7 count-30 with a visible clock
  - E5 surprise "how long was that?"
- **Solid segments (4–5):**
  1. E7 count 30
  2. E5 retrospective vs prospective (built into the video's own timeline)
  3. E2 free-fall study, as it happened
  4. E6 age myth-check
  5. E3 oddball, or E4 filled/kappa as short "feel it" beats
- Chronostasis is only an aside (already judged weak on screens).
- **Biggest risks:**
  - The perceptual demos (oddball, filled duration, kappa) are subtle and variable, and may fail on many viewers. Pilot them, and keep them short.
  - Effect-size numbers for the oddball effect conflict, so don't narrate a %.
  - "Holiday paradox" is a popular label, not a study.
  - The free-fall study is one small study.
  - The "years speed up with age" claim must be framed as a myth-check (small effects).
  - No population figure exists here for the 30-s counting error.

---

# Cross-topic summary

| Topic | Solid viewer-run | Shown as it happened | Overall | Biggest risks |
|---|---|---|---|---|
| A mind-read | 5 (card, Barnum, coin streaks, 7, priming force) | 2 (choice blindness, riffle force) | Good; best title hook | Each trick hits only a minority (18–28%); single-study card data; well-known "7"; manipulation framing; flash check on riffle |
| C reasoning traps | 6 (CRT, Moses, Wason, Linda, base rate, Monty Hall) | — | **Strongest science** | Familiarity of items (over half had seen the CRT by 2016); gotcha tone; System 1/2 oversimplified; medical base-rate and Linda stereotype need re-skinning |
| E time | 2 strong + 2–3 subtle | 2 (free fall, age surveys) | Moderate | Subtle perceptual demos; conflicting oddball numbers; holiday paradox is a label; small free-fall study |

# Numbers that must be checked in the full text before scripting

- Johansson 2005: exact detection % (13% vs <10% vs "about a quarter").
- Hall 2010: jam/tea N and detection %.
- Olson 2015: lab/computer target-choice % and N.
- Olson 2012: N for the "name a card" condition.
- Pailhès & Kuhn 2020: video-condition %.
- Kubovy & Psotka: whether 7 led every sample.
- Forer: 4.26 vs 4.30.
- Frederick: per-school % on bat-and-ball.
- Moses: original %.
- Monty Hall: Krauss & Wang rates.
- Gigerenzer & Hoffrage: 16% → 46%.
- Linda: sample description.
- Stetson: N.
- Oddball magnitude.
