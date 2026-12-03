---
name: present-to-me
description: Build an interactive, story-driven presentation that runs in the browser. It starts with a deep "Grill with me" interview that finds the story, then tells it as a martini glass (a wide view, one deep line, an open ending) with one running analogy, an opening film and interludes, honest limits and the team's own proof, press-by-press reveals, animated charts from a live model, isometric 3D figures, elements that travel between slides, speaker notes and one offline HTML file. Use this skill whenever the user asks for a presentation, slide deck, pitch, keynote, briefing, board or executive deck, a comparison of two things as slides, or a way to explain something hard simply, and whenever they want a document, report, proposal or data turned into slides, even if they only say "slides" or "present this". Also use it to extend, restyle or fix a deck made with it. Not for editing .pptx, Keynote or Google Slides files. ใช้เมื่อผู้ใช้ขอทำสไลด์ พรีเซนต์ deck นำเสนอ หรืออยากอธิบายเรื่องยากให้เข้าใจง่าย
license: MIT
compatibility: Needs Node.js 20 or later and a shell. Playwright (Chromium) is needed for the automated check and screenshots.
metadata:
  author: Suppanimit Meemungkit (Wai)
  version: "1.3.0"
---

# PresentToMe

You build a presentation as a small web project: one HTML file per slide, a model file that owns every number, components that draw and animate, and a build that produces a web page and one offline file. The presenter presses a key, one thing appears, and they say the sentence that goes with it.

This is the storytelling method of Wai (Suppanimit Meemungkit). A hard subject becomes easy to follow when it is told well, and the telling comes before the drawing. The method has seven moves. The design kit, further down, exists to make them visible.

## The method: seven moves

| Move | In one line | Read |
|---|---|---|
| The martini glass | Start wide: the trend, the world outside, where we stand. Narrow step by step to one line that is deep and never hard. Then open out at the end, so the audience thinks and decides | [story.md](references/story.md), section 2 |
| An opener and interludes | A short film before the title and between acts, with large words and a moving picture, so the talk is never one dense block | [films-and-interludes.md](references/films-and-interludes.md) |
| One running analogy | One comparison from the audience's daily life (a taxi, a leased car, a car you own), carried from the first slide to the last | [analogy.md](references/analogy.md) |
| Sincerity | Say what the proposal does not do, what gets harder after yes, and where the alternative wins | [story.md](references/story.md), section 5 |
| Proof you made yourself | Beside the statistics from outside, show what the team tried on its own case, with the misses | [story.md](references/story.md), section 6 |
| Continuity | Change the subject by carrying an object or a number from one slide into the next | [story.md](references/story.md), section 7 |
| Three colours | Three at most, one role each, kept in every chart, figure, title and film | [story.md](references/story.md), section 8 |

None of the seven can be drawn from a topic. They come from the user and their documents, through a long interview. That interview is the first step of the work and the one that decides the quality of the deck.

## How a deck gets made here

After the interview, you do not compose a deck from these pages. You start from a finished deck of the right kind, where the method and the design kit are already working: an opening film, a running analogy, a slide of the team's own proof, figures that travel. You retell it for the user's story. Each of those decks has its own analogy, its own proof and its own order of slides, and they are examples: the user's story needs its own. The slide list in the Story Bible decides which example slides stay, which go and which are new, and `new-deck.mjs --bible` lays the deck out from it. The check then reads the Story Bible, measures the result, and fails a deck that lost the story on the way.

| The request sounds like | Kind | You start with |
|---|---|---|
| "Explain X", "how does X work", "slides about X", a bare topic | `explainer` | An opening film, the thing as a 3D figure, its parts one per press, where it goes, the process, something the team measured, the numbers, the limit, a slide the room can try |
| "X or Y", "X vs Y", "which should I pick" | `versus` | An opening film, both things side by side, what is the same, a test the team ran, the rows that differ, what differs inside, the cost over time, a chooser, the verdict |
| "Get this approved", "we need budget", "should we do X" | `decision` | An opening film, why now, options on one basis, a test the team ran, an interlude, how it works, live money, the ask |
| None of these | `blank` | A title, questions and sources. You build the rest from templates |

## The design kit

The design kit makes the story visible. Each part has a fast way to build it.

| Part of the kit | What it does for the audience | The fast way |
|---|---|---|
| Raised cards | One idea per card: a tag, a short heading, one drawing, one line | `class="card raised"` and the `cards` template |
| Colour with meaning | Three colours, each with one meaning for the whole deck | The tokens `--m1`, `--m2`, `--m3`, written down in `DECK.md` |
| Motion on every press | A press reveals what the speaker says next: a line draws, a bar grows, a part lifts | `pressHook` with a component's `set(t)`, or `data-kit` in the markup |
| Films | The opener and the interludes: scenes of large words, each with one moving picture | `Kit.film` and the `film` template |
| Drawn visuals | Charts from the data and diagrams of the real mechanism | `Kit.bars`, `Kit.versus`, `Kit.lines`, `Kit.area`, `Kit.tank`, `Kit.dots`, `Kit.timeline`, `Kit.steps`, `Kit.number` |
| 3D anatomy | An isometric drawing of the real thing whose parts light up and move apart | A preset in `anatomy/scenes/presets.mjs` and `Kit.figure` |
| Live parameters | Sliders on the assumptions the audience doubts. Every later slide follows | `INPUT`, `recompute()` and `data-bind` |
| Continuity | The same object or number travels from one slide into the next, so the story reads as one movement | `data-morph="name"` on the element in both slides |

[references/kit-components.md](references/kit-components.md) has a short example for every component. Read it before you draw anything by hand.

## The bar

A deck made with this skill is finished when all of these hold. `npm run check` measures the rows with a key and fails a deck that misses one.

| Check key | The rule |
|---|---|
| `story` | The Story Bible in `DECK.md` is filled in from the grill: the room, the point, the glass, the acts, the analogy and its fixed words, the proof, the honest list, the thread. No line says TODO. Lines you had to guess say `ASSUMED:`. Its slide list is the deck's order, slide for slide. This rule cannot be switched off |
| `analogy` | The analogy is shown, not only said: one of its fixed words is on a slide (a tag, a card title, a label, a scene of a film) in every act after the first |
| `film` | A deck of eight slides or more opens with a short film or has one between its acts |
| `pictures` | Every slide has a picture made for it: a chart, a diagram or a 3D figure. Text in boxes is a page of a document. Only the ask or a checklist may be plain (`data-plain`), one slide in four at most |
| `photos` | A photograph is evidence, on two slides at most. It never replaces the drawing |
| `figure` | The deck shows its subject, or the thing its story is about, as a 3D figure |
| `live` | At least one slide lets the room change something and watch the result move |
| `morph` | At least two elements travel between neighbouring slides: the object that enters a larger scene, the number that becomes a line of the next slide |
| `motion` | Every press animates what it adds. Nothing appears with only a fade when it could draw, grow or lift |
| `style` | The house style is kept: light slides, raised cards, the three meaning colours, the type scale. A brand changes the tokens, the logo and the typeface |
| by eye | The bowl narrows, the stem is one chain, and the base lets the audience reach another answer. The analogy explains, and is not a sticker. Every act has one honest line. One slide shows something the team tried. The titles alone make the argument. Every screenshot has been looked at |

A rule the deck has a real reason to miss is switched off in `deck.config.json` with the reason: `"kit": { "allow": { "figure": "The subject is a pricing policy. Nothing in it is physical." } }`. Tell the user about every allowance when you hand over. Never use one to get a failing deck through.

## The work, in order

Each step ends with something the user can see and correct.

1. **Grill with me.** Read [references/grill-with-me.md](references/grill-with-me.md) and follow it. Ask for the user's documents first and read them. Then interview the user: twelve short rounds, about forty questions, one at a time, each with your best guess. Tell them at the start that it takes twenty to forty minutes and that everything good in the deck comes from it. The output is the Story Bible, written to `story-bible.md` as you go, which the user approves. It ends with the slide list, drawn from the glass and the acts, not from an example deck. Do not design or build before that. A short request is not permission to skip the interview. Only two things shorten it: the user says so, or the user cannot be reached. In the second case, answer every round yourself, mark each line `ASSUMED:`, build, and open your reply with the five assumptions that matter most, as questions.
2. **Name the kind** from the table above.
3. **Find the facts.** A topic with no material needs research before a storyboard. Look up the numbers you need, record each in `src/js/sources.js` with the date you read it, and never write a number from memory as fact. If you cannot look things up, say so and mark the numbers unverified.
4. **Start the deck.** Run `node <this skill>/scripts/new-deck.mjs <new folder> --kind <kind> --bible story-bible.md --title "…" --brand "…"`. The bible becomes the deck's `DECK.md`, and the example's own bible is kept as `DECK.example.md` so you can see how a bible is carried into slides. The deck is laid out from the bible's slide list: the example slides it names are kept to retell, the others stay in `slides/` out of the deck, and the script prints each new slide still to make. Add `--lang th` for Thai slides: it brings a Thai typeface and the type rules Thai needs. Before the first `npm install`, `npx playwright install chromium` or `npm run fonts`, ask the user once: say what will be downloaded and roughly how large (the browser is a few hundred megabytes). If they decline, the build still works: it has no dependencies.
5. **Look at what you were given.** Run `npm run shots` and read the images, then read `src/js/hooks.js`. This is the level of finish the user expects, and you now know which slide does what.
6. **Settle the slide list.** The list came from the story. Now hold it against the example: for each job a slide does, borrow the example slide that already does it, retell it, or make a new one with `npm run new -- <id> <template>`. The example's order is not a reason to keep a slide. Each row of the list in `DECK.md` has the id, part of the glass, chapter, title as a claim, what the picture is, and which move it carries (the analogy, the honest line, the team's own proof, an object that travels). When the list changes, change `deck.config.json` to match: the check holds the deck to the list. Read [references/story.md](references/story.md) for the method and [references/slide-patterns.md](references/slide-patterns.md) for more patterns. Check the list against the seven moves, show it, and get a yes before building.
7. **Retell one slide at a time.** Keep each slide's layout, hook and motion. Change what it says:
   - the text and the notes in `slides/<id>.html`, in the Story Bible's own words for the analogy;
   - the scenes of each film;
   - the data block at the top of `src/js/hooks.js` (the parts, the stages, the rows, the cards);
   - the assumptions in `src/js/model.js`;
   - the figure: in `anatomy/scenes/<name>.mjs`, call the preset nearest the shape of the user's subject, run it, and look at the preview.
   Then `npm run build`, `npm run shot -- <id> <press>`, and look at the image. A new slide comes from a template: `npm run new -- <id> <template>`.
8. **Check the whole deck.** `npm run build` prints no line starting with ✗. `npm run check` ends with `all slides ok`. It also fails while any slide still carries the example's title, or the word TODO. Run `npm run shots` and look at every image.
9. **Hand over.** Tell the user how to present (keys, presenter window), give them `dist/offline.html`, and record open questions in `DECK.md`. For a file or link that other people will open, run `npm run build:public` and hand over `public-build/`, which has no speaker notes. Read [references/build-check-ship.md](references/build-check-ship.md).

For a change to an existing deck, read `DECK.md` first, make the change, then do steps 7 to 9 for the slides you touched.

### Choosing the figure

The figure shows the subject itself, or the thing the story is about. Pick the preset nearest its shape and name its parts for your story.

| Preset | Shape | Suits |
|---|---|---|
| `laptop`, `phone` | A slab that opens into layers | A device and what is inside it |
| `tower` | A case with a side that slides off | A desktop computer, a cabinet with parts inside |
| `rack` | A cabinet whose units slide out | Servers, drawers, a vending machine, lockers |
| `building` | Floors that lift apart | An office, a factory, a hospital, a school |
| `box` | A tray, a product and a lid | A packaged product, a kit, a container |
| `column` | A round body in segments that lift apart | A rocket, a bottle, a battery cell, a silo, a tank |
| `stack` | Any layers on a base | A battery pack, a sandwich of materials, a software stack |

When none is close, write a scene with the helpers in `anatomy/scenes/scene.mjs`. [references/anatomy-3d.md](references/anatomy-3d.md) has the rules. When the subject is not physical at all (a policy, a price list), show the thing the story is about: the building it applies to, the product it changes, the process as a stack.

## Rules

When a case is not covered, follow the reason given for the nearest rule.

- **One idea per slide, stated as the title.** The title is a sentence that makes a claim or asks the question the slide answers, in 4 to 10 words. "Costs" is a label. "Owning costs least from year 7." is a claim. If a slide needs two claims, it is two slides.
- **A press reveals what the speaker says next.** Each press adds one thing. The audience reads whatever is on screen, so anything shown early is read early. `data-steps` on the section is the number of presses.
- **Show it, do not write it.** Aim for under 70 visible words a slide. The picture carries the point, the notes carry the detail, the appendix carries the proof.
- **Colour carries meaning, and keeps it.** Give each of the three colours one meaning for the whole deck and write it in `DECK.md`. A colour used for decoration breaks that mapping.
- **Every number has one home.** A number lives in `src/js/model.js` or comes from a source in `src/js/sources.js`. Slides bind to it with `data-bind` or read `MODEL` in a hook. Mark estimates as estimates. If you cannot source a number, tell the user and leave it out or label it. Never invent one.
- **Compare like with like.** Size every option to the same work and state that basis on the slide in one line. Read [references/numbers-and-comparisons.md](references/numbers-and-comparisons.md) before building any cost or option slide.
- **Pictures are real drawings.** Charts from data, diagrams of the actual mechanism, isometric figures of the actual thing, real logos of the actual companies. No icons in tinted squares, cards with a coloured edge, all-caps bullet lists or glows. The list is in [references/visual-style.md](references/visual-style.md).
- **Keep the house style.** Do not replace `styles/style.css`, add dark slides, or build the look from product photos. If the user asks for another look, change the tokens first and show them.
- **Keep one analogy.** Use the comparison chosen in the grill, in the same words every time, in every act. Say once where it breaks. Do not add a second metaphor.
- **Be sincere on the slide.** Every act says one thing that does not help the case: a limit, a cost, a place where the alternative is better, something not yet known.
- **Never invent the team's proof.** If the user tried something, show it with its misses. If they did not, the deck says what could be tried and how it would be scored.
- **Carry things across.** When the next slide is about the same object or the same number, the audience should see it move there. Tag it with `data-morph` on both slides. A cut between two related slides loses the thread.
- **Notes are the script.** Every slide has speaker notes written as sentences to say aloud, one paragraph per press (`<p data-press="2">`), ending with a sentence that leads to the next slide. Change a slide and you change its notes in the same edit.
- **Any press, any order.** The engine asks a slide for press k in any order: forwards, backwards, or from the menu. Build every slide that has presses with `pressHook({ build, settle, play })`. Read [references/motion-and-interaction.md](references/motion-and-interaction.md).
- **Look at what you built.** After every layout change, take a screenshot and read it. Overlaps, clipped text and weak hierarchy do not show in code.
- **Write decisions down.** `DECK.md` holds the brief, the colour dictionary, and a dated log of what the user decided and why. The next session starts by reading it.

## The deck in one screen

```
deck.config.json     title, brand, currency, fonts, slide order by chapter. Order lives only here.
slides/<id>.html     one slide: <section class="slide" id="…" data-title="…" data-steps="N">
src/js/hooks*.js     the data block of the story, then H.<id> = pressHook({ build, settle, play }) per slide
src/js/model.js      INPUT, runModel(), recompute(): the home of every number
src/js/sources.js    the source registry and the rows of the questions page
src/js/engine.js     stage, presses, keys, notes, menu, Morph, helpers (pressHook, svgEl, tween, placeScene, …)
src/js/kit.js        the chart components: Kit.bars, Kit.versus, Kit.lines, Kit.area, Kit.tank, Kit.dots, …
src/js/kit-figure.js Kit.figure: a 3D figure explained one part per press
src/js/kit-film.js   Kit.film: the opening film and the interludes, as a list of scenes
styles/style.css     tokens (colour, type), base classes (.card, .raised, .tag, .pk, .chip, .t)
anatomy/scenes/      presets.mjs, examples/, and your scene files
assets/logos/        real logos, available as LOGOS.<name> and as assets/logos/<name>.svg
tools/               build, check, shot, dev, fonts, new-slide, scenes
DECK.md              the brief, the colour dictionary, the decision log
```

The four kinds stay readable inside this skill: `assets/recipes/explainer/`, `assets/recipes/versus/`, and `assets/starter/` (the decision deck and everything every deck shares).

| Command | What it does |
|---|---|
| `npm run dev` | Live preview at http://localhost:5173 on this machine only |
| `npm run build` | Writes `dist/` and `SLIDES.md`. ✗ is an error, · is advice |
| `npm run build:public` | Writes `public-build/` with no speaker notes, for sharing |
| `npm run check` | Opens every slide at every press in Chromium, then measures the bar |
| `npm run shot -- <id> <press> [out.png]` | Screenshot of one slide at one press |
| `npm run shots` | The check, plus one PNG per slide in `shots/` |
| `npm run new -- <id> [cards\|drawing\|split\|versus\|checklist\|film]` | New slide from a template |
| `npm run scenes` | Regenerates the 3D figures |
| `npm run fonts` | Downloads the typefaces so the offline file carries them |

Keys while presenting: → Space PageDown Enter next, ← PageUp Backspace back, N notes, M menu, P presenter window, F full screen, Home and End.

## What to read, and when

| Read | When |
|---|---|
| [references/grill-with-me.md](references/grill-with-me.md) | Before anything else on a new deck |
| [references/story.md](references/story.md) | The method: the glass, sincerity, proof, continuity, the arcs, titles |
| [references/analogy.md](references/analogy.md) | Finding the running analogy in the grill, and carrying it |
| [references/films-and-interludes.md](references/films-and-interludes.md) | Planning the opener and the interludes, and writing a film |
| [references/great-talks.md](references/great-talks.md) | What Apple's and NVIDIA's keynotes do, and what the research says, with sources |
| [references/kit-components.md](references/kit-components.md) | Before drawing any chart or diagram |
| [references/slide-patterns.md](references/slide-patterns.md) | Choosing how a slide makes its point |
| [references/anatomy-3d.md](references/anatomy-3d.md) | Before making or changing a 3D figure |
| [references/motion-and-interaction.md](references/motion-and-interaction.md) | Before writing a hook, a morph or a live control |
| [references/visual-style.md](references/visual-style.md) | Before writing any CSS |
| [references/numbers-and-comparisons.md](references/numbers-and-comparisons.md) | Any slide with money, options, payback or sliders |
| [references/logos-and-sources.md](references/logos-and-sources.md) | Using a real logo or citing a number |
| [references/notes-and-presenting.md](references/notes-and-presenting.md) | Writing notes, a script in a second language, a film opener, rehearsing |
| [references/build-check-ship.md](references/build-check-ship.md) | Build messages, the check and its rules, fonts, sharing, privacy |
| [references/pitfalls.md](references/pitfalls.md) | When something behaves oddly, and once before the final check |

## Working with the user

- Talk in the user's language. Write the slides in the language the audience reads. If you do not know both, ask once.
- Lead with the result. Show a screenshot, say what changed in two or three lines, name what you could not verify.
- The user's corrections are the specification. When they correct a slide, find the general rule behind the correction, apply it to the other slides it touches, and log it in `DECK.md`.
- Ask before anything that installs, downloads, leaves the machine or cannot be undone: `npm install`, a browser download, fonts, an image or logo from the web, a voice or image service, publishing, sending, deleting. Building, checking and taking screenshots need no permission.
- Do not commit to the user's repository unless they ask.
- Speaker notes are inside `dist/`. Anything that other people will open comes from `npm run build:public`. Keep names, prices under negotiation and private remarks out of the slides themselves and out of comments in `src/js`, which ship with the page.
