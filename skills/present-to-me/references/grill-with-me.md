# Grill with me

A deck is as deep as the interview before it. This is a long interview on purpose: twelve rounds, about forty questions, with the user's documents read first. It ends when you can write the Story Bible in `DECK.md` without guessing.

Most weak decks fail here. The author starts drawing slides about a topic, and a topic is not a story. A story has a room, a point, a wide view that narrows, one deep line, a comparison the audience already owns, proof the team made, things said honestly, and an ending the audience can act on. None of that is in the topic. It is in the user's head and in their files, and the grill gets it out.

## Contents

1. Before the first question: grill the documents
2. How to ask
3. How deep to go
4. The twelve rounds
5. Vague answers, and what to ask next
6. The Story Bible
7. Tests before you leave the grill
8. Then grill the slide list
9. When the user cannot be asked
10. A short example

## 1. Before the first question: grill the documents

Ask for everything the user has, in one message, before any question about the story:

- earlier decks on the subject, and the one that did not land;
- reports, proposals, spreadsheets, quotes, contracts;
- test results, logs, screenshots, meter readings;
- photographs of the real thing and the real place;
- emails or chat threads where the decision was argued;
- the organisation's logo, colours and typeface.

Read all of it. The deck's folder does not exist yet, so start the Story Bible as a file of its own: copy `assets/DECK.template.md` from this skill to `story-bible.md` in the user's working folder. Then write three short lists under "From the documents" in it:

1. **What they say.** The facts, each with the file and the page or cell it came from.
2. **What they do not say.** The things the story will need and no document holds: the audience's fear, the reason for the timing, what was tried.
3. **Where they disagree.** Two documents with two different numbers, or a claim one of them contradicts.

Open the interview by reading back what you understood in five lines, so the user corrects you and does not repeat themselves. Never ask what a document already answers. Spend the questions on lists 2 and 3.

If the user has no documents, say that the facts will have to be found (step "Find the facts" in SKILL.md) and go on.

## 2. How to ask

- **One question in each message.** A list of ten questions gets ten thin answers. One question gets a real one. This holds for follow-ups too, which is where it slips: an answer opens three gaps, and the reply asks about all three. Ask the gap that changes the talk most. Write the other two in the bible as `ASSUMED:` with your guess, and say so in one line ("I have assumed the budget is set, and the date is fixed. Tell me if not."). The user corrects an assumption in a word, and the interview keeps its pace. The same goes for the line after your guess: "If not, how many vans?" restates the question. "If not, how many vans, and what happens the next day?" is two, and the second waits for its own round.
- **Offer your best guess with every question.** "I think the room is the finance committee, and what they fear is a cost that keeps growing. Is that right?" The user says yes or fixes one word. A bare question makes them do all the work.
- **Offer choices where the answers are few.** If your environment has a tool for multiple-choice questions, use it, with your recommendation first. Use plain text for open questions.
- **Play each round back.** After a round, write "what I heard" in three lines and ask "right?". Then save it to `story-bible.md`. If the session ends, the next one continues from the file.
- **Say where you are.** "Round 4 of 12: the line." The user can see the end.
- **Push on vague answers.** The answers that matter most arrive vague the first time. Section 5 has the usual ones.
- **Say no when it is true.** If the user wants a point that does not serve the talk, say so and offer the appendix.
- **Keep a parking list.** True, interesting things that are not on the line go to the cut list as they come up, so they do not grow into slides.
- **Do not design while you interview.** No slide ideas, colours or layouts until the bible is written. Design too early and you stop listening.

## 3. How deep to go

Say this to the user at the start, in your own words: "Before I build anything I will interview you. It is about forty questions in twelve short rounds, and it takes twenty to forty minutes. Everything good in the deck comes from it. You can stop me at any round."

| Depth | What you ask | Use it when |
|---|---|---|
| Full | All twelve rounds | The default. Any talk that matters to the user |
| Short | Rounds 1, 2, 5, 6, 7 and 12, three questions each | A talk under ten minutes, or a user who says they are short of time |
| None | Nothing. You answer every round yourself and mark each line `ASSUMED` | The user cannot be reached, or says "just build it" |

Never choose a shorter depth yourself to save effort. If the user chooses one, tell them in one line what the deck will lack: a short grill usually loses the wide view and the ending, and no grill loses the analogy, the team's own proof and the honest parts, because only the user has them.

## 4. The twelve rounds

Ask in this order. Each round fills one part of the Story Bible. Skip a question the documents answered, and say what you took from them.

### Round 1. The room

- Who decides, or whose understanding matters most? One person, or a group that must agree?
- What do they already believe about this? What did they say the last time it came up?
- What are they afraid of: cost, risk, looking wrong, losing control?
- How much of the subject do they know? Which three words would they not know?
- What does their ordinary week look like? What do they drive, manage, pay for, complain about?
- Who else is in the room, and who will they repeat this to afterwards?

The level of the room sets how much must be taught. Their ordinary week is where the analogy will come from, so do not skip it.

### Round 2. The point

- When the talk ends, what should they do: approve, choose, fund, start, stop? Or what should they be able to explain to someone else?
- What exactly: how much, for what, from when?
- If they remember one sentence a week later, what is it? Say it without "and".
- If they say yes, what happens on the next working day? If they say no?
- What is this talk not asking for? What will they wrongly assume you want?

A talk that asks for nothing is a report. That is fine. Then the point is what the audience should understand and repeat.

### Round 3. The wide view

This fills the bowl of the glass: the part that starts wide and narrows.

- What is changing in the world outside that this audience cannot argue with: a price, a rule, a technology, a competitor? Where is it written down?
- What are organisations like yours doing about it?
- Where do you stand in that picture today: your team, your history, your numbers?
- What changed inside in the last year: growth, a failure, a deadline?
- What happens if nothing is decided for a year? What does that cost?
- Which of these would the room agree with before you say a word about your proposal?

Outside facts come first in the deck because nobody in the room has to defend them.

### Round 4. The line

This fills the stem: one line of reasoning, narrow and deep.

- From "why now" to the point, what are the steps? Say them as one chain: "because this, so that, which means this".
- Which step will the room doubt most?
- Which step needs an idea they do not have yet? Each one gets its own slide before the slide that uses it.
- How deep does it have to go before this audience believes it? Where would they stop following?
- What is true and interesting, and not a link in the chain? It goes to the cut list now.

If the user gives three chains, ask which one decides the matter. The others are appendix.

### Round 5. The analogy

Read [analogy.md](analogy.md) before this round.

- List the five to eight things the audience must understand, and read the list back.
- When you explain this to a friend outside work, what do you compare it to? The user's own comparison is usually the best one.
- From the audience's ordinary week (round 1), offer two or three worlds, each with the start of a mapping: "getting around: taxi, lease, own car", "a home: hotel, rent, buy". Which fits?
- Fill the mapping table together, row by row. Which rows strain?
- Where does the comparison stop being true?
- What is the one line of it you want people to repeat afterwards?

### Round 6. The proof, and what you tried yourself

- What is the strongest outside evidence? Who published it, and when?
- What have you tried yourselves? On which case, for how long, with what? This is the question that gives a talk its weight, so stay on it.
- How was it measured? What was the yardstick, and was it fixed before the test?
- What was the result, including what went wrong?
- Is there a photograph, a log, a screen recording, the bench it ran on?
- If nothing has been tried: what is the smallest test that would mean something, and can it be run before the talk? Who would run it?
- Who else has seen it work: a user, a customer, a colleague?
- Where is the weakest link in the argument, and what do you have for it?

If there is time before the talk, propose the test. A deck with one small real test is stronger than a deck with ten quoted statistics.

### Round 7. The honest part

- What does this proposal not solve?
- What gets harder after they say yes? What will the team have to learn?
- Where is the alternative better than your recommendation?
- What do you not know yet, and when will you know?
- Who loses something if this goes ahead?
- What went wrong the last time something like this was tried here?

Each answer becomes a line on a slide or in the notes, with the answer to it. Tell the user why: the room will find the weak points anyway, and it is better that they hear them from the presenter, together with what is being done about them.

### Round 8. The feeling and the pace

- How should the room feel in the first minute? At the end?
- Is there something striking to open with: a short film, an object, a photograph, one number, a question?
- Where will the talk get heavy? That is where an interlude goes.
- Do you have music, a recorded voice or footage that you have the right to use? If a narrator's voice would help, may I use a voice service to make one? It would receive the script.
- Is there a live demonstration? What do you show if it fails?
- Will you present alone, and will you speak the language on the slides?

### Round 9. The thread

- What is the one object the story is about: the machine, the building, the form, the product? Do you have its real dimensions or a photograph?
- Where does that object go, or what does it sit inside? Each change of scale is a place for it to travel from one slide into the next.
- Which number matters most, and on which slides does it return?
- The deck has three colours with one meaning each. What are the three roles in this story: the options, the actors, the sides?
- Is there a brand: logo, colours, typeface?

### Round 10. The numbers

- Which three numbers must be on screen?
- For each: where does it come from, on what date, and is it measured, quoted or estimated?
- When options are compared, are they sized for the same work? What is the basis, in one line?
- Which number in the documents do you not trust?

No number goes on a slide without a home in the model or the source list. Say this early. It changes what the user sends you.

### Round 11. The end

This fills the base: the part that opens out and hands the decision to the audience.

- Which assumption will the room want to change? Each one becomes a slider.
- What choices do they really have at the end? The ask can offer more than yes or no.
- What is the first question they will ask? And the one you hope they will not?
- What would make this room say no?
- What do you want them to say to each other in the corridor afterwards?

### Round 12. The practical

- How many minutes, including questions?
- What language are the slides in, and what language will you speak?
- Where will it be shown: one big screen, a video call, offline?
- What is confidential? Will the link be public?
- When is it due, and is there a rehearsal before?
- Who else must approve the deck before it is shown?

Minutes set the slide count. Plan about one minute a slide on average, with a press every 15 to 30 seconds, and keep a fifth of the time for questions.

## 5. Vague answers, and what to ask next

| The user says | Ask |
|---|---|
| "The audience is management." | "Which one person can say yes? What did they say last time this came up?" |
| "I want to inform them." | "After they are informed, what do they do differently?" |
| "The message is that our project is important." | "Important enough to do what, instead of what?" |
| "We have lots of data." | "Which one chart would you show if you could show only one?" |
| "It will save money." | "How much, by when, compared with what, and who checked it?" |
| "Everything is important." | "If I cut the deck to five slides, which five?" |
| "They know the background." | "Would they explain it correctly to a colleague? If not, it gets a slide." |
| "Make it look impressive." | "What should they be able to say after it that they could not say before?" |
| "There is no good comparison." | "How did you explain it to your family? What did they compare it to?" |
| "We have not tested it ourselves." | "What could you try on one real case this week? Even an hour of it." |
| "There are no downsides." | "What will the person who has to run this complain about in six months?" |
| "Skip the film, we have no time." | "What is the one picture that would make them look up from their phones?" |
| "The vendor's numbers are enough." | "Which of the vendor's numbers have you seen with your own eyes?" |

## 6. The Story Bible

The interview fills this, in `story-bible.md`. When you start the deck, hand it over with `new-deck.mjs <folder> --kind <kind> --bible story-bible.md`, and it becomes the deck's `DECK.md`. The template has every heading. `npm run check` fails while any line of it still says `TODO`, and it prints how many lines are marked `ASSUMED`.

```
STORY BIBLE
The room        who decides, what they believe, what they fear, their ordinary week
The point       what they should do or understand, and the one sentence
The glass       Bowl: the wide view, narrowing in three or four steps
                Stem: the chain, one line: because, so, which means
                Base: what the audience can change, choose and ask
Acts            each act, its slides, the one thing the audience must take away, where the mode changes
The analogy     the world, the mapping table, where it breaks, the line to repeat
Proof           from outside: who, what, when. Ours: what we tried, on what, how measured, the result with its misses
The honest list what it does not solve, what gets harder, where the alternative wins, what we do not know
The thread      the object, where it travels, the number that returns
Colours         three roles, one each
Numbers         what goes on screen, each with its source and its kind
Hard questions  the ones expected, and the honest answer to each
Constraints     minutes, languages, room, privacy, deadline
Cut list        true things that are not on the line
```

## 7. Tests before you leave the grill

1. **Twenty seconds.** Ask the user to say the one sentence and three reasons aloud. If they cannot, the story is not ready and more slides will not fix it.
2. **The chain.** Read the stem back as one sentence with "because" and "so". If a link is missing, a slide is missing.
3. **The stranger.** Tell the analogy in two sentences to someone outside the project, or imagine it. Can they say which option they would pick?
4. **Do nothing.** State the cost of waiting a year in one line. If it is small, the "why now" is weak, and the talk should say so or find a stronger reason.
5. **The no.** Name what would make this room refuse. The deck must meet it before the ask.
6. **Ours.** Point to one thing in the bible that the team did with its own hands. If there is none, the proof round is not finished.
7. **The cut.** Name two true and interesting things that are not on the line. Move them to the appendix now.

## 8. Then grill the slide list

Write the slide list from the glass and the acts, before you open an example deck. An example has an order that served its own story, and a list copied from it tells that story again with new nouns. The ids you choose decide the deck: `new-deck.mjs --bible` keeps the example slides the list names, leaves the others out, and lists the new ones to make. Then challenge every row before building:

- What does the audience know after this slide that they did not know before it? If the answer is "nothing new", cut it.
- Which part of the glass is it in, and does it narrow, deepen or open as that part should?
- Can the point be a picture? What is the picture?
- Is the title a claim, and would the audience agree with it by the end of the slide?
- Where is the analogy in this act, on the slide and not only in the notes? Where is the honest line?
- What carries the audience from this slide into the next: a question, an object, a number?
- Does every number have a source line?
- Which slide would they miss least? Cut that one too.

Show the user the bible and the slide list together. Ask for one thing: "What is wrong or missing?" Then build.

## 9. When the user cannot be asked

Some requests arrive as one line, and the user is away. Do not skip the method. Run every round yourself.

1. Find the facts first. The documents round becomes research.
2. Answer each round with the most likely answer and write it in `story-bible.md` with `ASSUMED:` in front.
3. Build the deck from that bible.
4. Open your reply with the five assumptions that would change the deck most, as questions, and say that the deck is a draft until they are answered. The analogy, the team's own proof and the honest list are nearly always among them, because only the user has them.

For proof you made yourself, never invent a test. Write "ASSUMED: nothing tried yet" and give the deck a slide that says what could be tried and how it would be scored.

## 10. A short example

Four moments from a full grill. The agent has already read two files.

> **Agent:** From the quote and the bills, I understand this: Example Foods runs a cold-storage warehouse, the power bill is about $42k a month and rising, and an installer has quoted $720k for solar on the roof. The files do not say who decides or why now. Round 1 of 12, the room. I think the talk is for the board and the CFO decides. Is that right?
>
> **User:** Yes. Three people, and the CFO decides.
>
> **Agent:** My guess is the CFO's fear is paying $720k now for a saving that may not come. Right?
>
> **User:** Exactly. Last year a "saving" project did not deliver.

Later, in the analogy round:

> **Agent:** Round 5, the analogy. The board has to understand three ways to pay: the grid as today, renting the panels, owning them. You said all three of them drive to the site. Try this: paying the grid is taking a taxi for every trip. Renting the panels is leasing a car. Owning them is buying the car. Does that fit?
>
> **User:** It does. And the CFO leases the vans, so he knows that argument well.
>
> **Agent:** Then one row matters most. A car you buy only pays if you drive it a lot. Is that true of the panels?
>
> **User:** Yes. We use power all day, every day.
>
> **Agent:** Good, that is the business case in one line. Where does the comparison break? A car loses value as you drive it, and panels do not wear out faster when you use them. I will say that once in the notes.

In the proof round:

> **Agent:** Round 6. The installer's forecast is the only evidence that the roof makes what the quote says. Have you measured anything yourselves?
>
> **User:** No. We only have their numbers.
>
> **Agent:** The talk is in three weeks. Could the installer lend a small test panel and a meter for two weeks on the roof? Then one slide can say "we measured it": our reading against their forecast, day by day, including the cloudy days.
>
> **User:** I can ask. They offered something like that.

And in the honest round:

> **Agent:** Round 7. Where is renting better than owning?
>
> **User:** In the first years. No money down.
>
> **Agent:** Then the cost slide says so in plain words: renting costs least until year six. And what gets harder after the board says yes?
>
> **User:** Someone has to look after it. Cleaning, the inverter, the monitoring.
>
> **Agent:** That becomes a line on the ask: Facilities owns it, one day a month. Shall I play the round back?
