# What great talks do

The seven moves of this method are not new inventions. The best-known product keynotes use most of them. This file sets the method beside two families of talks, Apple's product events and Jensen Huang's NVIDIA keynotes, and beside what research says. Read it when you plan a talk, and when a user asks why the method does something.

## How to read this file

It was put together on 2 December 2026 from transcripts, the companies' own pages, press coverage and published studies. Nobody watched the keynotes for it, so "what was on screen" is taken from descriptions. Every item names its source by a short tag, and the tags are listed at the end. Where a popular claim could not be confirmed, the file says so. Do not repeat as fact anything listed under "Not confirmed".

## The seven moves, side by side

| Move | Apple | NVIDIA |
|---|---|---|
| Start wide, narrow, open again | The 2007 iPhone talk opens on Apple's earlier revolutions, then narrows to one device | Starts with a shift in computing, narrows to one product and one chart, then opens to partners, the roadmap and robots |
| An opener and changes of mode | Filmed events open on a film or a greeting from the campus, and move between people and places | A produced film before he speaks, more films in the middle, a film or a character to close |
| One comparison, carried | "1,000 songs in your pocket". The envelope that held the MacBook Air returns later in its segment | "AI factory" from 2022, then "tokens" as what the factory makes, tied to nearly every section |
| Sincerity | The MacBook Air has no optical drive, and the talk says so | Names what broke, what the industry got wrong, what is still hard |
| Proof | The real device, working, on stage | The real part in his hand. Customers' results. Simulations labelled as simulations |
| Continuity | Matched objects travel between slides in Keynote. The filmed events hide cuts by moving through an object | One scale after another: chip, tray, rack, building |
| Few colours | Not confirmed | Not confirmed |

## 1. Start wide, narrow, open again

**NVIDIA.** The transcripts of the 2025 and 2026 GTC keynotes and of Computex 2025 have the same order. He begins with history and a change in computing. He narrows to the product, its numbers and one chart of the trade-off. Then he opens out to partners, a roadmap for the coming years, simulated factories and robots, and closes on a short recap [T25, T26, TC25]. The label "wide, narrow, wide" is our reading of those transcripts. No source states it as his rule.

**Apple.** The 2007 iPhone talk opens by placing the day beside the 1984 Macintosh and the 2001 iPod, then introduces three products that turn out to be one device [SJ07, FORT]. Nancy Duarte names this talk as an example of a structure that swings between how things are and how they could be [TEDD].

**Take.** Nobody in either audience meets the product before they know what it is for. Give the first fifth of the talk to the wide view, as section 2 of [story.md](story.md) says.

## 2. An opener, and changes of mode

**NVIDIA.** NVIDIA says its "I AM AI" films began in 2017 and became the usual opening of the GTC keynote: a survey of recent work, with narration and music [IAM]. Later years open on other produced pieces: a data sculpture by an artist in 2024 [B24], a film that presents the token as the building block of AI in 2026 [T26, B26]. Films also mark the middle of the talk, such as a timeline of one product line across a decade in 2026 [T26]. The 2026 keynote runs past two hours and changes mode throughout: film, history, demonstration, a joke, partner clips, a guest, a robot, a closing film [T26, B26].

**Apple.** One analysis of the 2007 talk notes the switch from slides to a demonstration about nine minutes in, and treats each such switch as a reset of attention [GONG]. A reviewer of the first filmed WWDC in 2020 praised the smooth moves between places and presenters, and still found the pacing its weak point [TC20].

**Take.** Open with a short film or one striking object, and change the mode before a dense part. No source gives a fixed number of minutes between changes, so place the breaks by the content. See [films-and-interludes.md](films-and-interludes.md).

## 3. One comparison, carried through

**NVIDIA.** The phrase "AI factory" is in the 2022 keynote [B22]. By 2024 a reviewer notes that he says it in place of "data centre" [TC24]. From 2025 the factory has a product, tokens, and its output, cost and power are how every new machine is judged [T25, TC25, T26]. A new word is taught once and reused, and it turns an engineering subject into one about output and cost, which a business audience already understands.

**Apple.** Apple's 2001 announcement describes the iPod as 1,000 songs in your pocket [APL01]. In 2008 the MacBook Air came out of an office envelope, and the envelope returned in a film later in the same segment [TC08]. That is one prop carried through a segment. We found no account of a spoken analogy carried through a whole Apple talk.

**Take.** One world, introduced once, returning in every act. NVIDIA's factory is the clearest public example of what [analogy.md](analogy.md) asks for.

## 4. Sincerity

**NVIDIA.** The transcripts hold plain admissions: a product name that is not accurate, a forecast the industry got wrong, a machine that was very hard to build, supply that is tight, an older technology that is still needed [T25, TC25, T26]. Each comes before the claim it makes room for.

**Apple.** The MacBook Air talk said the machine had no optical drive and offered an external one [TC08]. At the 2010 press conference about the iPhone's antenna, Jobs conceded the problem and then defended the product hard, and the mix was disputed afterwards [TC10, MW10]. A comparison can also be persuasive and contestable at once: the 2010 claim about how fine a screen the eye can resolve was challenged by a display expert [MW-R].

**Take.** Say the limit before the audience finds it, and make the admission real. An admission used as a set-up for a defence costs trust.

## 5. Proof

**Apple.** The 2007 talk shows the phone working, live, each feature introduced as something a person wants to do [SJ07, GONG]. A commentator notes that filmed events remove the risk of a failed demonstration and lose the drama of a live one [DF25].

**NVIDIA.** He holds the real part: a new chip beside the old one in 2024 [B24, TC24], a board, a network component, part of a rack [T25, T26]. Partner clips give a customer's own result. Simulated factories are presented as simulations [TC25].

**Take.** Both show the thing itself, and both name whose result it is. This method asks for one step more: a test the speaker's own team ran on its own case. See section 6 of [story.md](story.md).

## 6. Continuity

**Keynote's Magic Move.** Apple's guide says that objects present on two neighbouring slides are matched and animate from their place on the first to their place on the second, and objects on one slide only fade [KN]. This is the behaviour `data-morph` gives a deck built with this skill.

**The filmed events.** A breakdown of Apple's filmed keynotes describes cuts hidden by moving the camera through an object, so the object is the bridge between two places [9T5]. Apple's own page on filming one event describes the cameras and says nothing about the transitions [APL23].

**NVIDIA.** The hardware is explained as a ladder of scales: a chip beside a chip, a tray, the cabling that joins a rack, the rack, and then a building described as thousands of racks and planned as a digital twin [B24, T25, TC25, TDC25]. Each step up comes with its cost in power, cooling, weight or cable. The sources describe the steps. They do not describe one unbroken animation from chip to room.

**What is known.** There is a plausible reason it helps: a study of film editing argues that a cut goes unnoticed when the viewer can assume the object persists [SMITH]. We found no study that tests whether an audience understands a talk better when an object is carried across a slide change. Treat it as a design choice with a good reason behind it.

**Take.** Change scale or subject by moving the same object. One object per step, one number per step, and the cost of each step shown.

## 7. Other devices worth borrowing

| Device | Where it is seen | In a deck |
|---|---|---|
| One headline and one picture a slide, sometimes an empty screen | Analyses of the 2007 talk [GONG, PZ] | One idea per slide. A question slide |
| One large number, compared with what came before | NVIDIA's generation-over-generation multiples [B22, T25] | `Kit.number`, then `Kit.bars` with the old value beside the new |
| A number given meaning by something familiar | The iPod and a pocket [APL01] | The running analogy |
| A recap slide that ends a segment | Grids of features at the end of each part of WWDC 2025 [MS25] | A row of raised cards that closes an act |
| A roadmap, repeated every year | NVIDIA's yearly rhythm of products [T25, T26] | `Kit.timeline` near the end |
| A short recap and a light closing beat | A four-point recap, a closing film [T25, T26] | The one sentence again, on the last slide |

## 8. What research says, and does not say

The method is a practitioner's craft. Parts of it have studies behind them, and parts have none. Know which is which, and never tell a user that research proves the method.

| Move | What the studies found | What follows |
|---|---|---|
| Start wide, narrow, open | No study tests this order. Segel and Heer describe the martini glass from 58 examples of visual stories: one path led by the author, then an opening for the reader. They did not test whether it works [SH10]. Other well-known structures recommend other orders | It is the author's practice, and it matches what NVIDIA's keynotes do. Say that, and no more |
| One analogy, carried | Analogies work by matching relations between things, not their surface features [GEN83]. In one set of experiments, readers of analogies did better on questions that needed inference and worse on basic details [DM93]. No study follows one analogy through a whole talk | Choose the comparison whose relations match. Keep the details on the slide, where the analogy cannot blur them. Say where it breaks |
| Sincerity | Across 107 studies, a message that also gives the other side persuaded no more and no less, on average, than one that did not, and results varied widely [OH21]. Older work is reported to find that naming a downside helps when the speaker also answers it. We could not open that work | Be sincere because it is true. Do not use it as a tactic. When you name a downside, answer it |
| Proof you made | No study compares a team's own test with outside statistics. Across 50 studies, stories and statistics persuaded about equally overall [XU23] | Use both. Do not say that stories beat numbers |
| Changes of mode | The claim that attention lasts ten to fifteen minutes is not supported by the primary studies [BR16]. Breaks that make the audience do something have some support: short tests inside a lecture reduced mind-wandering [SZ13]. Online lecture videos held viewers best when under six minutes [GUO14]. No study covers a film with music as a break | Place breaks by the content. Prefer breaks that ask something of the audience: a question slide, a slide they can change |
| Three colours | People can tell a small number of colour codes apart at a glance. Estimates run from about five to ten [WARE]. Experts advise few colours, each used for one meaning [FEW]. About one man in twelve cannot tell some colours apart, most often red and green [CBA] | Three is a style rule inside that limit. Never let colour be the only cue: label lines and bars directly |
| Carrying an object | In a study with 24 people, simple animated transitions helped viewers follow which element was which [HR07]. A review found animation often no better than still pictures [TV02], and in one test animated trends caused more errors than small still charts [ROB08]. No study covers a slide-to-slide morph | Morph only what is the same thing on both slides. Keep it to about a second and one change at a time. The engine's morph lasts 0.9 seconds |

## Not confirmed

Leave these out of a talk about talks, and out of any deck that cites this file.

- That every Jobs talk has three parts. One author describes threes as a habit [CIO]. A list of sixteen devices in the 2007 talk does not include it [DUA].
- Any rule about Apple's or NVIDIA's slide colours, typefaces or dark backgrounds. No source we opened states one.
- The exact minute at which the iPhone was first named. Two sources give different times.
- That Apple's own keynotes used Magic Move on stage. We found no source for it.
- The first use of "one more thing". Sources give different years.
- A fixed length of time an audience can attend before a break is needed. The ten-minute figure is not supported.
- That research shows this order of telling, or any other, works best.
- That admitting weaknesses makes a message more persuasive.
- That vivid stories or single examples beat statistics.
- That three colours is a limit found by research.
- That animation or morphing improves understanding in general.

## Sources

Read on 2 December 2026.

| Tag | Source |
|---|---|
| SJ07 | Transcript of the January 2007 iPhone introduction, singjupost.com/steve-jobs-iphone-2007-presentation-full-transcript/ |
| FORT | Fortune, report on the 2007 Macworld keynote, fortune.com/2007/01/10/iphone-macworld-keynote-report-card-time/ |
| GONG | Gong, analysis of the 2007 iPhone keynote, www.gong.io/blog/steve-jobs-iphone-keynote |
| TEDD | Nancy Duarte, "The secret structure of great talks", transcript at ted.com |
| DUA | Duarte, sixteen rhetorical devices used by Steve Jobs, duarte.com blog |
| CIO | CIO, interview with Carmine Gallo on "The Presentation Secrets of Steve Jobs", cio.com/article/280995 |
| PZ | Presentation Zen, "Steve Jobs and the Zen aesthetic", presentationzen.com |
| APL01 | Apple Newsroom, "Apple Presents iPod", 23 October 2001 |
| TC08 | TechCrunch live coverage of the January 2008 Macworld keynote |
| TC10 | TechCrunch, report on the July 2010 antenna press conference |
| MW10 | Macworld, footage and report of the same press conference |
| MW-R | Macworld, report on the Retina display claim and its critics, macworld.com/article/1151997 |
| TC20 | TechCrunch, review of the first filmed WWDC keynote, 24 June 2020 |
| DF25 | Daring Fireball, "Nvidia, the new king of keynotes", January 2025 |
| 9T5 | 9to5Mac, report on a breakdown of the transitions in Apple's keynote films, 21 June 2023 |
| APL23 | Apple Newsroom, behind the scenes at the October 2023 event |
| KN | Apple, Keynote user guide, the Magic Move transition |
| MS25 | MacStories, the recap slides of WWDC 2025 |
| SMITH | Tim J. Smith, "An Attentional Theory of Continuity Editing", University of Edinburgh thesis, 2006, era.ed.ac.uk/handle/1842/1076 |
| IAM | NVIDIA blog, the "I AM AI" opening films, blogs.nvidia.com/blog/i-am-ai-gtc/ |
| B22 | NVIDIA blog, GTC 2022 keynote recap |
| B24 | NVIDIA blog, GTC 2024 keynote recap, blogs.nvidia.com/blog/2024-gtc-keynote/ |
| TC24 | TechCrunch, review of the GTC 2024 keynote, 19 March 2024 |
| T25 | Transcript of the GTC keynote, March 2025, investing.com |
| TC25 | Transcript of the Computex keynote, May 2025, investing.com, with NVIDIA's own recap |
| TDC25 | Transcript of the GTC keynote in Washington, October 2025, investing.com |
| T26 | NVIDIA's transcript of the GTC keynote, 2026, nvidia.com/gtc/keynote/transcript.md |
| SH10 | Segel and Heer, "Narrative Visualization: Telling Stories with Data", 2010, homes.cs.washington.edu/~jheer/files/narrative.pdf |
| GEN83 | Gentner, "Structure-mapping: a theoretical framework for analogy", 1983, groups.psych.northwestern.edu/gentner/papers/Gentner83.2b.pdf |
| DM93 | Donnelly and McDaniel, analogies in learning science, 1993, abstract at pubmed.ncbi.nlm.nih.gov/8345330/ |
| OH21 | O'Keefe and Hoeken, review of meta-analyses of message design, 2021, pmc.ncbi.nlm.nih.gov/articles/PMC8275937/ |
| XU23 | Xu, meta-analysis of narrative and statistical evidence, 2023, doi.org/10.1080/10410236.2022.2137750 |
| BR16 | Bradbury, "Attention span during lectures: 8 seconds, 10 minutes, or more?", 2016, abstract at pubmed.ncbi.nlm.nih.gov/28145268/ |
| SZ13 | Szpunar, Khan and Schacter, tests interleaved in online lectures, 2013, abstract at pubmed.ncbi.nlm.nih.gov/23576743/ |
| GUO14 | Guo, Kim and Rubin, "How video production affects student engagement", 2014, up.csail.mit.edu/other-pubs/las2014-pguo-engagement.pdf |
| WARE | Ware, "Information Visualization: Perception for Design", chapter 4, citing Healey 1996 |
| FEW | Few, "Practical Rules for Using Color in Charts", 2008, perceptualedge.com |
| CBA | Colour Blind Awareness, colourblindawareness.org/colour-blindness/ |
| HR07 | Heer and Robertson, "Animated Transitions in Statistical Data Graphics", 2007, idl.cs.washington.edu/files/2007-AnimatedTransitions-InfoVis.pdf |
| TV02 | Tversky, Morrison and Betrancourt, "Animation: can it facilitate?", 2002 |
| ROB08 | Robertson and others, "Effectiveness of Animation in Trend Visualization", 2008 |
| B26 | NVIDIA blog, GTC 2026 news |

Two of the transcripts are machine-made and cut short in places. Check any figure in the video before you put it on a slide. Three of the studies (DM93, BR16, SZ13) were read as abstracts only.
