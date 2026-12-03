# DECK.md · {{TITLE}}

The deck's memory. Read it before changing anything. Update it in the same session as any change the user asked for.

The Story Bible below is filled in the grill, before any slide is built. Replace every placeholder below: `npm run check` fails while one is left. Start a line you had to guess with `ASSUMED:`. The check counts those lines, so you can tell the user how much of the deck is a guess.

## Story Bible

### The room

- Who decides: TODO
- What they believe now: TODO
- What they are afraid of: TODO
- Their ordinary week (the analogy comes from here): TODO

### The point

- What they should do or understand after the talk: TODO
- The one sentence: TODO
- What this talk is not asking for: TODO

### The glass

- Bowl, the wide view narrowing in three or four steps: TODO
- Stem, the chain in one line (because, so, which means): TODO
- Base, what the audience can change, choose and ask: TODO

### Acts

| Act | Slides | What the audience must take away | Change of mode |
|---|---|---|---|
| Open | TODO | TODO | opener film |

### The running analogy

The world: TODO

| In the story | In the analogy | Where it appears |
|---|---|---|
| TODO | TODO | TODO |

- Where it breaks: TODO
- The line to repeat: TODO
- The words stay fixed: TODO (each word of the analogy in quotes, exactly as the slides print it, as in "the taxi", "the leased car". The check looks for them on the slides)

### Proof

- From outside (who, what, when): TODO
- Ours (what we tried, on what case, how it was scored, the result with its misses): TODO

### The honest list

- What it does not solve: TODO
- What gets harder after yes: TODO
- Where the alternative is better: TODO
- What we do not know yet: TODO

### The thread

- The object the story is about: TODO
- What travels between slides (object or number, from which slide into which): TODO

### Colour dictionary

One meaning per colour, on every slide and in every film.

| Token | Colour | Means |
|---|---|---|
| `--m1` | orange | TODO |
| `--m2` | blue | TODO |
| `--m3` | purple | TODO |
| `--risk` | red | a limit crossed |
| `--ok` | green | a pass |

### Numbers

Which numbers go on screen, where each comes from, and which are estimates: TODO

### Hard questions

The questions expected, and the honest answer to each: TODO

### Constraints

Minutes, slide language and spoken language, room, privacy, deadline: TODO

### Cut list

True things that are not on the line. They go to the appendix or out: TODO

### From the documents

- What they say: TODO
- What they do not say: TODO
- Where they disagree: TODO

## Slide list

| # | id | glass | chapter | title (the claim) | presses | the picture | carries |
|---|---|---|---|---|---|---|---|
| 1 | title | bowl | Open | | 0 | | the one sentence |

## Facts that are easy to get wrong

Things a later session would not guess from the code: a number that changed, a name the user insists on, a label that must use the vendor's own words.

## Decisions

Newest first. Date, what was decided, the user's own words where they matter, and which slides it touched.

## Open questions

What is not yet confirmed, who will confirm it, and by when.

## How to verify a change

1. `npm run build` prints no line starting with ✗.
2. `npm run check` ends with `all slides ok`.
3. `npm run shot -- <id> <press>` for every slide touched, and look at the image.
4. Notes updated in the same edit as the slide.
