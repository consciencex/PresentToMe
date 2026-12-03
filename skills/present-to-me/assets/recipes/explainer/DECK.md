# DECK.md · How a battery gets a house through the evening

The deck's memory. Read it before changing anything. Update it in the same session as any change the user asked for.

This is the explainer example that ships with PresentToMe. Example Home and its battery are invented, and so is every figure. The Story Bible below is written as if the grill had been run with the owners of Example Home, so it shows what a finished one looks like.

## Retelling this deck for another subject

Keep the structure, the figures and the motion. Replace the story, the titles, the numbers and the notes. The subject lives in three places, and the drawing code names none of it:

1. The data block at the top of `src/js/hooks.js`: the parts, the place, the rows of the day, the cards, the test the team ran (`TRIAL`) and the scenes of the film (`FILM`).
2. `INPUT`, `DAY` and `runModel` in `src/js/model.js`: the numbers, and how one follows from another.
3. The words and the notes in `slides/*.html`, and the questions in `src/js/sources.js`.

Rewrite the Story Bible before you touch a slide, and in this order. First the room and the point, because every later line depends on who listens and on the one sentence. Then the running analogy: a new world from this audience's week, a new mapping table, the place where it breaks and the line to repeat. The words tank, valve, pipe, rain and tap in the slides and in the data block all come from that table, so search for each one and replace it with a word from yours. Then the proof, which is what this team tried on its own case, with its miss, or the smallest test and the date it will run. Then the honest list, one line for each act. The glass, the acts and the slide list follow from those four, and the film is written last, from the room and the one sentence. A deck retold with the old analogy and somebody else's test is still this example.

## Story Bible

### The room

- Who decides: nobody has to decide in the room. Eight people in a living room, the owners of Example Home and their neighbours. Each has panels on the roof or is thinking about them.
- What they believe now: the panels already run the house, because the yearly total on the app looks good. A battery is an extra for enthusiasts.
- What they are afraid of: being sold something. A talk full of units, and a cabinet that does less than the brochure says.
- Their ordinary week (the analogy comes from here): they cook after dark, charge a car overnight and read one bill a month. Most houses on the street have a water tank or a rain barrel, and everyone knows a tap that runs thin when two are open.

### The point

- What they should do or understand after the talk: explain to a neighbour, in under a minute, what a home battery does after dark and the three times it falls short.
- The one sentence: It saves noon for the evening.
- What this talk is not asking for: nobody is asked to buy one. Price and payback are left out on purpose.

### The glass

- Bowl, the wide view narrowing in three or four steps: every house, every evening, when the lights come on and the sun has gone (the film). Then the roof at noon, with sun to spare. Then one tank. Then this house and this cabinet (the title).
- Stem, the chain in one line (because, so, which means): because only the cells store energy and the cabinet stands between the roof and the rooms, noon's sun can run the evening, so one full tank is more than one evening, which our own meter confirmed on six evenings of seven, and the seventh shows the three times it needs the grid.
- Base, what the audience can change, choose and ask: two sliders, evening use and battery size, on the same day chart. The room can make it fail. Then the sentence again, with the share the room set, and the questions page.

### Acts

| Act | Slides | What the audience must take away | Change of mode |
|---|---|---|---|
| Open | film, title | The sun and the evening miss each other, and a battery saves noon for the evening | opener film, about 30 seconds, before the title |
| 01 What it is | parts, place | A cabinet in which one part stores energy, standing between the roof and the rooms | a 3D figure that comes apart, one part per press |
| 02 How it works | day, numbers | Noon fills it, the afternoon holds it, the evening empties it, and one full tank is more than one evening | a dot that travels across one day |
| 03 Does it hold? | ask, week, limits | On our own meter it lasted six evenings of seven, and there are three times it needs the grid | a question slide, held for a breath, then the household's own test |
| 04 Your house | tryit, close | You can try your own evening, and the sentence still holds | a live slide, where the room moves two sliders |
| Appendix | qa, sources | Every hard question has a short, honest answer | none |

### The running analogy

The world: water at home. A water tank on the roof, the rain that fills it, the taps in the house, the mains in the street.

Two other worlds were tried and dropped. A savings jar (payday at noon, spending in the evening) drags money into a talk that leaves money out. A hot water tank heated by the sun is too close to the subject, and half the room has never had one.

| In the story | In the analogy | Where it appears |
|---|---|---|
| The battery | A water tank on the roof | film (scene 5), title (the line under the sentence), close |
| The cells | The tank itself | parts (card 2, last line) |
| What it holds, in kilowatt-hours | The size of the tank | parts (card 2), numbers (title, card 1), tryit (slider label) |
| The control board | The valve on the tank | parts (card 3, last line) |
| What it gives at one moment, in kilowatts | The width of the pipe | parts (notes), limits (card 3) |
| Sunlight on the roof at noon | The rain | title, place (card 1, last line), day (stage 1) |
| The house in the evening | The house opens the tap | title, place (card 2, last line), day (stage 3), close |
| A long winter evening | The tap runs longer than the tank lasts | limits (card 1) |
| The oven and the car charger together | Two taps open on one pipe | limits (card 3) |
| The battery is empty | The tank runs dry | week (the miss), tryit (notes) |
| The grid | The mains | questions page only. On the slides the grid keeps its own name and its own colour |
| Does not map | Real rain comes with cloud. This tank fills from sunlight, so a cloudy day is its dry day | notes on limits, press 2, said once. The cloud card uses the real words |
| Does not map | A roof tank still runs when the mains are off. This battery does not, unless it is wired for backup | questions page |

- Where it breaks: on the weather and in a power cut, the last two rows of the table. The first is said aloud once, where the cloud limit is shown.
- The line to repeat: Noon fills the tank. The evening opens the tap.
- The words stay fixed: "the tank", "the rain", "the tap", "the valve", "the pipe", "runs dry". No slide uses another word for any of them, and no second comparison is added.

The five tests in `references/analogy.md`, as run in the grill. The stranger test passed. A neighbour who heard it in two sentences could say what the cabinet does and when it runs dry. The trade-off test passed. The tank's size and the pipe's width are the same two limits the numbers show. The push test passed only with the two rows marked as not mapping, because a rain tank gives the wrong answer about a cloudy day. The length test passed, with a row for every act. The room test passed, because it is their own roof.

### Proof

- From outside (who, what, when): the battery's data sheet, for capacity, power and weight. One clear day at Example Home by the hour, walked through the model in `src/js/model.js`. Both are invented for the example.
- Ours (what we tried, on what case, how it was scored, the result with its misses): the household read its own meter at 18:00 and at midnight on seven evenings in March. The pass mark was set before the week began. An evening passes when the battery carries 95% of it or more. Six evenings of seven passed. Thursday carried 37%, after a day of thick cloud. The week did not test a winter evening, or the oven and the car together. It is on `week`, in the pattern "We tried it".

### The honest list

- What it does not solve: it makes no power. A long winter evening, a day of thick cloud, and the oven with the car charger still need the grid. It does not run the house in a power cut unless it is wired for backup.
- What gets harder after yes: the cabinet weighs as much as a full fridge and is bolted to one place. The cells hold a little less every year.
- Where the alternative is better: a house that is busy at noon and empty in the evening uses its roof directly and gains little from a battery.
- What we do not know yet: how this battery does in winter, because the test was one week in March. How fast these cells age.

One honest line in each act, and where it is said:

| Act | The line | Where |
|---|---|---|
| Open | A battery makes no power. It only keeps what the roof made | title, notes |
| 01 What it is | The cells hold a little less every year, and how fast is a different talk | parts, notes of press 2 |
| 02 How it works | This is a clear day, the best the roof has. The hours on one full tank are arithmetic, and nobody timed them | day, notes. numbers, notes of press 2 |
| 03 Does it hold? | Thursday failed, and the week did not test winter or two large loads | week, on the slide. limits, the whole slide |
| 04 Your house | The sliders do not know your weather. Cloud and winter still need the grid | tryit, notes. close, on the slide |

### The thread

- The object the story is about: the battery cabinet.
- What travels between slides (object or number, from which slide into which): the battery, from `title` to `parts`, and from `parts` into the house on `place`. The share of the evening off the grid, from its tile on `tryit` to the closing line on `close`. Two things return without a morph: the title of `numbers` comes back in grey on `week` as the claim under test, and Thursday's miss on `week` is the second card of `limits`.

### Colour dictionary

One meaning per colour, on every slide and in the film.

| Token | Colour | Means |
|---|---|---|
| `--m1` | orange | our own energy, on the roof and in the battery. The word tank in a title is orange for the same reason |
| `--m2` | blue | the grid |
| `--m3` | purple | what the house uses |
| `--risk` | red | a limit crossed, or a case that falls short |
| `--ok` | green | a pass |

### Numbers

Every number is example data. Nothing here is a published figure.

| On screen | Where it comes from | Kind |
|---|---|---|
| 10 kWh held, 5 kW at once, 120 kg, 60 cm tall, 0.2 m² of floor | the invented data sheet. Capacity and power are `INPUT` in the model | given |
| 4.2 kW at noon, 8 kWh an evening, full by 12:30, held 4.5 h, 8 kWh given back | the model, for one clear day | computed |
| 7.5 hours on one full tank, 39% and 84% of a day from the roof | the model. The hours are capacity divided by the evening's average draw | computed, an estimate |
| A 14 kWh winter evening, a quarter of the sun under thick cloud, a 3 kW oven and a 7 kW car charger | constants in the data block of `src/js/hooks.js` | illustrative |
| Seven shares of an evening, the 95% pass mark, six of seven | `TRIAL` in the data block, the household's week on its own meter | measured by the team |
| The tiles on `tryit` and the share on `close` | the model, live from the two sliders | computed live |

The film shows no number at all.

### Hard questions

- Does it hold on a real week? This became the question slide `ask`, and `week` answers it with six evenings of seven.
- What happens on a cloudy day? The battery fills part of the way and the grid runs most of the evening. Thursday was one.
- Would a bigger battery be better? Only up to what the roof can fill and the evening can use. The sliders on `tryit` show it.
- Can it run the oven and charge the car? One at a time. Together they ask for more than it gives at one moment, and the grid adds the rest.
- Does it work in a power cut? Only if it is wired for backup, and the example house is not.
- Does it pay for itself? The deck leaves money out. The answer needs the listener's own tariff and a quote.
- Does it wear out? Slowly. The deck does not cover how fast.

All seven are on the questions page, in a line or two each.

### Constraints

Ten minutes, of which the film takes half a minute. English slides and spoken English. A living room, one screen, eight people. No sound, so the film's words carry it. No real brand, product, person or published figure. No deadline, because this is the example.

### Cut list

Price and payback. Backup wiring for power cuts. How the cells age. Selling spare power to the grid. Each is a different talk. The questions page answers the first three in a line.

### From the documents

- What they say: the data sheet gives capacity, power and weight. The meter gives use by the hour for one clear day, and the two readings an evening for the test week.
- What they do not say: nothing on winter, nothing on ageing, and no price.
- Where they disagree: the brochure says the battery powers the whole home. The data sheet's power figure says it cannot run the oven and the car charger together. The deck follows the data sheet.

## Slide list

| # | id | glass | chapter | title (the claim) | presses | the picture | carries |
|---|---|---|---|---|---|---|---|
| 1 | film | bowl | Open | Every evening, the sun has gone. | 0 | six scenes, about 32 seconds. One day draws itself: what the house uses, the sun, the evening bought from the grid, the noon sun to spare. Then a tank on the roof fills | the analogy as a picture. Its last line is the title's headline, word for word |
| 2 | title | bowl | Open | It saves noon for the evening. | 0 | the battery cabinet comes together from four layers, then its cells light | the one sentence. The analogy, introduced once. The battery, on to `parts` |
| 3 | parts | stem | 01 What it is | Four parts, and only one stores energy. | 4 | the same cabinet, large. One layer lifts and lights per press, with a card and one number | the battery, from `title` and on to `place`. The cells are the tank and the board is its valve |
| 4 | place | stem | 01 What it is | It stands between the roof and the rooms. | 2 | the house, with the battery small by its wall. The roof lights, then the rooms | the battery, from `parts`. The rain and the tap |
| 5 | day | stem | 02 How it works | Noon's sun runs the evening, in three steps. | 3 | three rows over one day (roof, battery, house). A dot goes from the roof into the battery, waits, then goes into the house | the analogy on the three stage cards |
| 6 | numbers | stem | 02 How it works | One full tank is more than one evening. | 3 | a tank filled to one evening against what the battery holds, the hours on one full tank, two bars for the share from the roof | the analogy in the title. The title is the claim tested on `week` |
| 7 | ask | stem | 03 Does it hold? | Does it hold on a real week? | 0 | plain. One question, held for a breath | the doubt, taken from the hard questions |
| 8 | week | stem | 03 Does it hold? | On our own meter, the tank lasted six evenings of seven. | 3 | one bar per evening against the pass mark, the count of evenings that passed, and the miss in red | proof the household made. The claim from `numbers`, in grey. Thursday, on to `limits` |
| 9 | limits | stem | 03 Does it hold? | Three times the battery needs the grid. | 3 | the same tank and bars, each with its limit line, for a winter evening, a cloudy day, and oven and car together | the honest slide. Where the analogy breaks, said once in the notes |
| 10 | tryit | base | 04 Your house | Does it get your house through the evening? | 0 | two sliders, and the day chart redrawn to show when the battery is full, when it is empty and where the grid takes over | live. The share of the evening, on to `close` |
| 11 | close | base | 04 Your house | It saves noon for the evening. | 0 | the cabinet, whole and lit, with the share of the evening that needs no grid | the sentence again, the line to repeat, and the share from `tryit` |
| A1 | qa | | Appendix | Questions you may ask. | 0 | | the hard questions |
| A2 | sources | | Appendix | Sources. | 0 | | every source line |

Three joints move. The battery travels from `title` to `parts`, and from `parts` into the house on `place`. The share of the evening travels from its tile on `tryit` to the closing line.

## Facts that are easy to get wrong

- The day is one clear day. The model walks it in quarter hours and starts with an empty battery. It does not carry charge over from the day before.
- "Hours on one full tank" is what the battery holds divided by the evening's average draw. It is not a measured run time.
- On `limits`, the winter evening, the thick cloud and the two appliances are constants in the data block of `src/js/hooks.js`. The limit lines come from the model.
- On `week`, the seven evenings and the pass mark are `TRIAL` in the same data block. The title says six of seven and the notes say ninety-five percent, so change the data and you change both.
- The sliders on `tryit` change `INPUT`. Every slide is built from `INPUT` when it is entered, so the earlier slides follow too. Reset before going back.
- The film's last line, the title's headline and the closing headline are the same sentence. Change one and you change all three.
- The film takes its two curves from `DAY` in the model and prints no figure. Keep it that way. A number in a film has no slide to explain it.
- Scene 5 of the film is the analogy as a picture. It is drawn by `tankOnRoof` in the data block, so a new analogy needs a new drawing there, or a kit chart or a figure in its place.
- The analogy uses the same words every time: tank, valve, pipe, rain, tap. A new word for the same thing is a second analogy.

## Decisions

Newest first. Date, what was decided, the user's own words where they matter, and which slides it touched.

- **(example)** The kilowatts are the width of the pipe, and the taps are the appliances. "If the tap is the battery and the oven is a tap too, I am lost." Slides: parts, limits.
- **(example)** The cloud card keeps the real words. "Rain comes with cloud. Do not make me say a cloudy day is dry on the slide." Slides: limits.
- **(example)** Price and payback are left out. "They asked how it works, not what it costs." Slides: none. The questions page says so.

## Open questions

What is not yet confirmed, who will confirm it, and by when.

- A second test week in winter. The household will read the meter again in January, and `week` gets a second row of bars then.

## How to verify a change

1. `npm run build` prints no line starting with ✗.
2. `npm run check` ends with `all slides ok`.
3. `npm run shot -- <id> <press>` for every slide touched, and look at the image.
4. Notes updated in the same edit as the slide.
