# The running analogy

A hard subject becomes easy when the audience can hold it with something they already use every day. This method uses one comparison for the whole talk and never drops it. Read this while you run the analogy round of the grill, and again while you write the slide list.

## What it looks like

In the author's own deck the audience has to choose between three ways of paying for computing. The comparison is a car.

| In the story | In the car world | What the comparison teaches |
|---|---|---|
| Paying a service for every use | Taking a taxi for every trip | Nothing to own or maintain. Fine for a few trips. Expensive if you ride every day |
| Renting capacity by the month | Leasing a car | A fixed bill. Insurance and parts are someone else's worry. You cannot modify it |
| Buying your own machine | Buying a car | You must understand its parts. You are free to use it as you like |
| A machine that sits idle | A car left parked | It only pays if you drive it a lot |
| How fast the system answers | Horsepower | A number the audience already has a feel for |
| The parts that have to be chosen | Engine, fuel tank, seats, gearbox, dashboard, radiator | Every part is a decision, and someone has to know the engine |

It returns in every act. The cost slide says "the service is the taxi". The film before the act on choosing a machine lifts the body off a car and names its parts one by one. The speed slide uses horsepower. The closing argument is the parked car: buy it only if you will drive it. By the last slide the audience argues in car terms without being asked to.

## Finding one

Do this in the grill, with the user, before the slide list exists.

1. **List what must be understood.** Five to eight things: the options, the trade-off between them, the measure that matters, the parts, the condition under which the recommendation holds.
2. **Ask about the audience's ordinary week.** What do they drive, cook, pay for, queue for, manage? A comparison from the speaker's world (a compiler, a football tactic the room does not follow) explains nothing.
3. **Try two or three worlds.** For each, fill the mapping table as far as it goes.
4. **Choose the one that carries the trade-off.** Many worlds map the options. The right one also makes the recommended choice obvious for the true reason. The car works because "a car you bought should be driven" is the business case in six words.
5. **Write down where it breaks.** Every analogy stops being true somewhere. Find that place before the audience does.
6. **Plan its appearances.** One per act at least. Mark them in the slide list.

Worlds that often work, because nearly everyone lives in them:

| World | Good for |
|---|---|
| Getting around: taxi, lease, own car, bus | Ways of paying, ownership, capacity, utilisation, speed |
| A home: hotel, rent, buy, renovate | Commitment, upkeep, freedom to change things |
| Food: eating out, delivery, cooking at home, a kitchen | Cost per use against fixed cost, skill needed, quality control |
| Water: bottles, a delivery contract, your own well, a tank on the roof | Supply, storage, peaks, running dry |
| A phone plan: pay as you go, monthly, unlimited | Pricing by use, caps, overage |
| A road: lanes, tolls, traffic lights, a jam | Queues, priority, limits, sharing |
| A team sport, a school class, a clinic | Roles, skills, who is responsible for what |

Take the one closest to this audience's own day. A board of a transport company knows trucks better than cars. A hospital board knows wards.

## The mapping table

Write it in `DECK.md`. It is the contract for every slide.

```
| In the story            | In the analogy          | Where it appears                 |
|-------------------------|-------------------------|----------------------------------|
| Pay per use             | A taxi                  | options (title, card A), money   |
| Rent by the month       | A leased car            | options (card B)                 |
| Own the machine         | Your own car            | options (card C), the ask, close |
| Idle capacity           | A parked car            | options (last line), money       |
| Throughput              | Horsepower              | speed                            |
| The parts to choose     | The parts of a car      | interlude film, anatomy          |
| Does not map            | A car loses value by    | notes on options: say it once    |
|                         | being driven            |                                  |
```

Rules for the table:

- Every thing from step 1 has a row, or a note that it does not map.
- The right-hand column names at least one slide in every act.
- At least one row says where the comparison breaks.

## Carrying it

- **Introduce it once, plainly.** "Think of it as getting around town." One sentence, on the slide where the options first appear.
- **After that, use it without explaining it.** A word in a title, a line on a card, a scene in a film. Re-explaining it tells the audience you think they forgot.
- **Use the same words every time.** If the service is "the taxi" on slide 8, it is not "a cab" or "a ride-hailing app" on slide 30. List them in the bible on one line, `- The words stay fixed: "the taxi", "the leased car", "your own car"`, in the language and spelling the slides print.
- **Put it on the slide, not only in the notes.** An analogy the presenter only says is gone when the slide is shared, and the audience never sees the two worlds side by side. Every act after the one that introduces it shows one of its words on screen. `npm run check` looks for the fixed words in every chapter after the first, and fails a chapter that has them only in its notes.
- **Give it a film.** An interlude that shows the analogy as a picture is the strongest single appearance. The audience rests and learns at once.
- **Let it make the closing argument.** The last appearance should be the line the audience repeats afterwards.
- **Keep it in the colour.** If the taxi is the blue option, anything about the taxi is blue.
- **One world only.** Do not add a second metaphor for a second idea. Two worlds in one talk is two things to translate.

## Being honest with it

An analogy persuades by simplifying, so it can mislead. Keep it true.

- Say where it breaks, once, in the speaker notes or on the slide: "a car loses value when you drive it. This machine does the opposite."
- Never draw a conclusion from the analogy alone. The cost lines prove the point. The car makes it easy to remember.
- If the audience pushes on the comparison and the mapping gives a false answer, the analogy is wrong for that point. Use the real thing there.
- Do not pick a comparison that flatters the recommendation and insults the alternative. The taxi is a sensible choice for someone who rides twice a month, and the slide says so.

## Tests before you build

1. **The stranger.** Tell the comparison to someone outside the project in two sentences. Can they say which option they would pick, and why?
2. **The trade-off.** Does the analogy make the recommended choice look right for the same reason the numbers do?
3. **The push.** Ask three awkward questions inside the analogy ("what about parking?", "what if fuel gets expensive?"). Does each have a true counterpart in the real subject, or a row that says it does not map?
4. **The length.** Does it have something to say in every act, including the last?
5. **The room.** Is it from this audience's life, at their level? A comparison that is too childish costs trust.

If no comparison passes, do not force one. Use small physical pictures slide by slide (a tank that fills, lanes that queue), and say in `DECK.md` that the deck has no running analogy and why.
