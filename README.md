# PresentToMe

The storytelling method of Wai (Suppanimit Meemungkit), packaged as an agent skill. It makes a hard subject easy to understand by telling it as an interactive presentation.

Ask your coding agent for a presentation and it does three things. It interviews you, at length, until it knows the story. It tells that story the way Wai tells one: start wide, narrow to one deep line, open out at the end, with one everyday comparison carried all the way through. And it uses design to carry the explanation: raised white cards, colour that means something, motion on every key press, drawn charts, 3D anatomy figures, short films, numbers the room can tune live, and objects that travel from one slide into the next.

The result runs in a browser and ships as one offline HTML file. It works in Claude Code, Codex, Cursor, Gemini CLI, GitHub Copilot and any other agent that reads [Agent Skills](https://agentskills.io).

[ภาษาไทย](README.th.md)

![A battery figure travels from its own slide into the house on the next slide](docs/images/kit-morph-figure.gif)

Every slide on this page comes from the decks that ship with the skill. Their stories and every number in them are invented.

## The method: seven moves

How a talk is told matters more than how it looks. The skill teaches seven moves, and the design kit exists to make them visible.

1. **The martini glass.** Start wide: the trend, the world outside, where you stand in it. Narrow step by step to one line of reasoning that is deep and never hard. Then open out at the end, so the audience thinks for themselves and decides.
2. **An opener and interludes.** A short film before the title, and another between acts: large words, one moving picture at a time, your music or voice if you have them. The talk is never one dense block.
3. **One running analogy.** One comparison from the audience's daily life, carried from the first slide to the last. In Wai's own deck, paying a cloud service for every use is taking a taxi, renting capacity is leasing a car, and owning the machine is buying a car: you have to understand its parts, you are free to use it as you like, and a car left parked is money wasted.
4. **Sincerity.** The deck says what the proposal does not do, what gets harder after yes, and where the alternative wins.
5. **Proof you made yourself.** Beside the statistics from outside, a slide shows what your own team tried on your own case, with the misses.
6. **Continuity.** The subject changes by carrying an object across the slide change: the machine on one slide travels into the room on the next.
7. **Three colours.** Three at most, one role each, kept in every chart, figure, title and film.

The same moves show up in the best-known keynotes. [great-talks.md](skills/present-to-me/references/great-talks.md) sets the method beside Apple's product events and NVIDIA's keynotes, with sources, and lists the popular claims that could not be confirmed.

## It interviews you first

None of the seven moves can be drawn from a topic. They are in your head and in your files. So before any slide, the agent runs **Grill with me**:

- It asks for your documents and reads them first, so it never asks what a file already answers.
- Then twelve short rounds, about forty questions, one at a time, each with its own best guess: the room, the point, the wide view, the line, the analogy, the proof and what you tried yourself, the honest part, the pace, the thread, the numbers, the ending, the practical.
- It writes the answers into a Story Bible that you approve. The deck's own check fails while the bible is unfinished.
- Short of time, you can stop it at any round. It then marks what it had to guess, and tells you.

Plan twenty to forty minutes for it. Everything good in the deck comes from there.

## It starts from a finished deck

After the interview the agent does not face a blank page. It starts from a finished deck of the right kind, where the method and the design kit are already working: an opening film, a running analogy, a slide of the team's own proof, figures that travel between slides. It retells that deck for your story. The order of slides comes from your story, not from the example: the slide list in the Story Bible decides which example slides stay, which go and which are new, and the deck is laid out from it.

| Kind | For a request like | What it starts with |
|---|---|---|
| `explainer` | "Explain how X works", "slides about X" | The thing as a 3D figure, its parts one per press, where it goes, the process, the numbers, the limit, a slide the room can try |
| `versus` | "X or Y", "X vs Y" | Both things side by side, what is the same, the rows that differ, what differs inside, the cost over time, a chooser, the verdict |
| `decision` | "Get this approved" | A film opener, why now, options on one basis, tests, how it works, live money, the ask |
| `blank` | Anything else | A title, questions and sources, with templates for the rest |

![The slides of the explainer deck](docs/images/deck-explainer.png)

![The slides of the versus deck](docs/images/deck-versus.png)

![The slides of the decision deck](docs/images/deck-decision.png)

## The design kit

Each part has a ready-made way to build it, so the agent spends its effort on your story.

**Raised white cards.** One idea per card: a small tag, a short heading, one drawing, one line.

![Three raised cards, each with one drawing, appearing one press at a time](docs/images/kit-press.gif)

**Colour with meaning.** Three colours, each with one meaning for the whole deck. Titles, lines and figures use the same three, so a chart needs no legend.

**Motion on every press.** Lines draw, bars grow, a tank fills, parts lift apart. Each movement shows an order or a cause that a still picture would leave the audience to work out.

**Films.** The opener and the interludes are written as a list of scenes: large words, and one moving picture each. This one sits before the act that tests the roof, and retells the deck's analogy: buying the panels is like buying a car, so look under the bonnet.

![An interlude film: the parts of the system float out one by one, each named as a part of a car](docs/images/kit-film.gif)

**Drawn visuals.** Nine chart components in the house style, each animated and each a few lines to use: bars, versus rows, lines that cross, stacked areas, a tank, dots, a timeline, steps, one big number.

![The nine kit components on one slide](docs/images/kit-components.png)

**3D anatomy.** A thin-line isometric drawing of the real thing, with parts that light up and move apart one per press. Eight presets cover most subjects: a laptop, a phone, a tower, a rack, a building, a box, a column and a stack of layers.

![An isometric figure whose parts light up one by one, each with its card](docs/images/kit-anatomy.gif)

**Parameters you can tune live.** This is the mouth of the martini glass. One model file owns every number, so when a slider moves, the chart, the tiles and every later slide follow.

![Sliders moving, and the payback and the chart following](docs/images/kit-live.gif)

**Continuity.** The same object or number travels from one slide into the next, like a morph transition. The machine on one slide moves into the room on the next. The number computed on one slide becomes a line of the ask. The story reads as one movement.

![A number travels from the money slide into the line of the ask](docs/images/kit-morph-number.gif)

## A check that holds the bar

`npm run check` opens every slide at every press in a real browser. It fails on script errors, missing files, clipped text and content that leaves the stage. It also reads the Story Bible and measures the design kit, and fails a deck that is missing either.

| Rule | What it measures |
|---|---|
| The Story Bible is filled in | Every section from the interview is written, with no placeholder left, and its slide list is the deck's order |
| The analogy is on the slides | One of its fixed words is on screen in every act after the first, not only in the speaker notes |
| A long talk has a film | A deck of eight slides or more opens with a film or has one between its acts |
| Every slide has a picture | A drawing or a 3D figure that fills 6% of the stage or more |
| Photos are evidence | A photograph is the only picture on two slides at most |
| The deck has a 3D figure | At least one scene on a slide |
| The room can change something | A slider, a select or a choice |
| Something travels between slides | Morphs that really fly, counted in the browser |
| Every press moves the drawing | Each slide with presses has a hook or a kit component |
| The house style is kept | No dark slide, and raised cards in use |

A rule that does not fit a deck can be switched off in the deck's config with a written reason. The agent is told to report every such allowance to you.

## Install

**Any agent, with the `skills` CLI**

```bash
npx skills add consciencex/PresentToMe
```

Add `-g` to install for your user account, and `-a <agent>` to pick one agent (`claude-code`, `codex`, `cursor`, `gemini-cli`, `github-copilot`, `opencode`, `amp`, `goose`, `windsurf`).

**Claude Code, as a plugin**

```
/plugin marketplace add consciencex/PresentToMe
/plugin install present-to-me@presenttome
```

**Codex**

```bash
npx skills add consciencex/PresentToMe -a codex -g
```

**Gemini CLI**

```bash
gemini skills install https://github.com/consciencex/PresentToMe.git --path skills/present-to-me
```

**By hand.** Copy the folder `skills/present-to-me` into your agent's skills folder: `~/.claude/skills/` for Claude Code, `~/.agents/skills/` for Codex and most others.

Requirements: Node.js 20 or later. The check and the screenshot tools use Playwright with Chromium, installed in the deck folder.

## Use

Ask for a presentation in your own words.

> Explain how a heat pump works to homeowners. Ten minutes. Thai slides. Grill me first.

> Make slides comparing our two laptop models for the sales team.

> Make a 15-minute deck for our board on moving the warehouse to solar. The quote and last year's bills are in ./docs.

The agent reads what you gave it, interviews you, shows you the Story Bible and the slide list, then retells the deck slide by slide and shows you screenshots as it goes.

To look at a deck yourself:

```bash
node skills/present-to-me/scripts/new-deck.mjs ./my-deck --kind explainer
cd my-deck
npm install
npm run dev        # http://localhost:5173
```

Keys: → next, ← back, N notes, M menu, P presenter window, F full screen.

## What the tools do on your computer

The skill was reviewed for safety before release, and its tools are covered by tests in `tests/`.

- The deck has no runtime dependencies. `npm install` adds only Playwright, pinned to one version, for the check and the screenshots. The agent is told to ask you before installing anything or downloading the browser.
- The preview and the check serve files on this computer only (127.0.0.1), and only from the build folder.
- The build never empties a folder. It removes only files its own previous run wrote, and refuses a folder that holds anything else.
- `new-deck.mjs` writes only into a new or empty folder.
- Speaker notes stay in `dist/`. `npm run build:public` writes a copy without notes to `public-build/` for anything other people will open.
- The font tool fetches from Google Fonts over https and from nowhere else. No third-party logo ships with the skill.
- The agent is told not to commit, publish or send anything unless you ask.

## What is in the skill

```
skills/present-to-me/
├── SKILL.md                        the kinds, the kit, the bar, the workflow, the rules
├── references/
│   ├── grill-with-me.md            the interview: twelve rounds, and the Story Bible
│   ├── story.md                    the method: the martini glass, sincerity, proof, continuity
│   ├── analogy.md                  finding one everyday comparison and carrying it to the end
│   ├── films-and-interludes.md     the opening film and the films between acts
│   ├── great-talks.md              the method beside Apple's and NVIDIA's keynotes, with sources
│   ├── kit-components.md           the chart components and the film, with an example each
│   ├── slide-patterns.md           thirty-nine patterns: layout, presses, technique, what goes wrong
│   ├── anatomy-3d.md               3D figures: presets, Kit.figure, writing a scene
│   ├── motion-and-interaction.md   presses in any order, morphs, timings, live numbers
│   ├── visual-style.md             raised cards, colour, type, keeping the house style
│   ├── numbers-and-comparisons.md  one home for every number, like with like
│   ├── logos-and-sources.md        real logos used properly, source lines, the registry
│   ├── notes-and-presenting.md     speaker notes, second-language scripts, rehearsal, film openers
│   ├── build-check-ship.md         commands, messages, the check and its rules, sharing, privacy
│   └── pitfalls.md                 what went wrong on real decks, and what to do
├── scripts/new-deck.mjs            starts a deck of one kind
└── assets/
    ├── starter/                    the engine, the kit, the tools, the templates, and the decision deck
    └── recipes/                    the explainer deck and the versus deck
```

## Where it comes from

The method is Wai's. The skill was distilled from building one long executive deck with it over several weeks: 75 slides, many rounds of correction from the person presenting it, and a growing list of what worked and what did not. The story method, the design kit and the pitfalls here are that list, with the confidential content removed and the engine rewritten as a general starter.

## Credits

- Isometric figures use a vendored subset of [Anatomy](https://github.com/wheresryan22/anatomy) by Ryan (MIT). For detailed illustration, look at Anatomy itself.
- The default typefaces are Archivo, IBM Plex Sans and IBM Plex Mono (SIL Open Font License), loaded from Google Fonts. Thai decks add IBM Plex Sans Thai.
- See [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

## Licence

MIT. See [LICENSE](LICENSE).
