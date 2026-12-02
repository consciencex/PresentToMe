# Films and interludes

A talk that is all slides is one dense block, however clear each slide is. This method breaks it on purpose: a short film opens the talk, and another sits between acts where the subject gets heavier. Read this when you plan the acts and before you write a film.

## What a film is here

A film is a slide that plays by itself for 20 to 60 seconds. It has large words, one moving picture at a time, and nothing to press. With the user's music or a recorded voice it becomes a small piece of cinema. Without them it still works, because the words are on screen.

It is drawn by the deck, in the deck's own type and colours. It is not a video file, so it can use the model's numbers, the deck's figures and the three colours, and it stays sharp on any screen.

## The opener

The opener plays before the title. Its job is to make the room look up and to put everyone in the same place before the presenter says a word.

- **Show the world outside.** The trend, the change, the thing everyone has noticed. It is the widest point of the talk.
- **Use none of your own numbers.** The author's opener shows how the world changed in three years, and holds back every figure about the organisation for the slides, where a figure can be explained.
- **End on the one sentence.** The film's last line is the title of the next slide, word for word. The audience hears it twice in ten seconds and remembers it.
- **Say nothing over it.** The notes for a film slide say "let it play".

A shape that works, in five or six scenes:

```
1  The thing everyone has seen          "Every month, the same envelope."
2  It is getting bigger                 "It only goes one way."                  a line that draws upward
3  What most people do about it         "Most of us just pay."
4  The thing nobody has looked at       "Above us: a roof doing nothing."        the picture of the idle thing
5  The turn                             "What if it worked for us?"
6  The one sentence                     "The roof can pay the power bill."
```

## The interlude

An interlude sits between two acts, most often before the act where the talk goes deepest. A good one does three jobs in under a minute.

1. **It rests the audience.** They have been following an argument. Now they watch.
2. **It retells the analogy as a picture.** This is the best place for the running comparison to appear whole.
3. **It names what comes next.** Its last line is the question or the list that the next act answers.

The author's interlude before the act on choosing a machine runs like this:

```
1  "Buying a platform is like buying a car."      a car, whole
2  (no words)                                      the body lifts off
3  one part every two seconds, each with a name    engine, fuel tank, seats, gearbox, dashboard, radiator
4  "Every part is a decision."                     the car as an X-ray, every part labelled
5  the words the team has to learn, flashing past  faster and faster, until they blur
6  "There is still a lot to learn."                the honest line
7  "So we test before we buy."                     the three tests of the next act, named
```

Scene 6 is the sincere part of the talk said out loud, and scene 7 hands the audience into the next act knowing what to expect. The presenter then says one sentence and presses on.

## Other ways to change the mode

A film is the strongest break. These also work, and a long talk uses several.

| Break | What it is | Use it |
|---|---|---|
| A question slide | One question on an empty slide, held for a breath | Before the slides that answer it. Costs fifteen seconds |
| Something the team did | A photograph of the bench, the site, the test | At the start of the proof |
| A live slide | The room changes a number and watches the result | At the end, and once in a long middle act |
| A demonstration | The real thing working, live or recorded | Where the audience doubts it can work |
| A figure that comes apart | A 3D figure explained part by part | Where the subject is physical |
| An object | Something real passed around or held up | When there is one and the room is small |

## Where to put them

Mark them in the acts table of the Story Bible, in the last column.

| Length of talk | Changes of mode |
|---|---|
| Under 10 minutes | An opener, or a striking first slide. One question slide |
| 10 to 20 minutes | An opener. One interlude or a live slide in the middle. Question slides |
| 20 to 40 minutes | An opener. An interlude before the deepest act. A live slide. Several question slides |
| 40 minutes and more | An opener. Two interludes. A demonstration or a live slide in each long act |

`npm run check` fails a deck of eight body slides or more that has no film. A deck with a real reason to have none says so in `deck.config.json` under `kit.allow.film`.

Do not put two films side by side, and do not open every act with one. A break works because it is rare.

A film gives the audience a rest. A break that asks something of them does more: a question slide, or a slide they can change. Studies of lectures support that kind of break, and none has tested a film ([great-talks.md](great-talks.md), section 8). So use both, and do not rely on films alone.

## Writing one

1. **Write the words first.** One line a scene, three to nine words. Read them aloud in order. They should make sense with your eyes closed.
2. **Give each line one picture.** A chart that draws, a figure that comes apart, a number that counts, a list of words that flashes past, or nothing at all.
3. **Set the time.** About four seconds a scene, longer for a picture that needs to be read. Five to eight scenes. Under a minute.
4. **Check the first and the last line.** The first must make sense to someone who has just sat down. The last is the next slide's title or the next act's question.
5. **Play it and watch it through.** A film is judged whole. Cut any scene you would not miss.

Rules:

- A film says one thing.
- No number in a film that a later slide does not explain.
- The three colours mean in the film what they mean on the slides.
- No scene is only decoration. If a picture does not help the line, show the line alone.
- The speaker notes of a film slide tell the presenter what to do, and they hold the film's words, so the presenter can say them aloud if the sound fails.

## Sound

Sound is the user's to give. Ask in round 8 of the grill.

- **Music.** Use only music the user has the right to use. Do not download any. A film works silent.
- **A voice.** The user can record the lines. A generated voice sends the script to a voice service, so ask before using one.
- **Timing.** With a sound file, the sound's own clock drives the film, so picture and voice cannot drift. Record the voice first, then set each scene's seconds to it.
- **In the room.** Browsers play no sound until the first click or key press. The presenter clicks once before starting.
- Sound files go in `public/media/`. They stay separate files beside `offline.html`.

## Building it

`node tools/new-slide.mjs <id> film` makes a film slide. A film is a list of scenes, written as data. [kit-components.md](kit-components.md) has the scene kinds and the options under "film". The opening film of the decision deck (`slides/film.html` in `assets/starter/`) is a complete example.
