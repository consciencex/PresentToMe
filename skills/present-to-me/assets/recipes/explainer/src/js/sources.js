/* ===== Sources and questions: one registry for every outside figure in the deck, and the questions page. =====
   [id, group, title (publisher, date read), url ('' = given to us, no public link), slide ids that rely on it]
   Add a source here, never on a slide, and name the slides it supports. The appendix page lists them by group.
   EXAMPLE DATA: these entries show the format. Replace them with real sources, and delete any figure you cannot source. */
const SOURCE_GROUPS = [['house', 'The house'], ['battery', 'The battery'], ['method', 'Method']];
const SOURCES = [
  ['meter', 'house', 'Example Home, smart meter, power used by the hour on one clear day (example data)', '', ['day', 'numbers', 'tryit']],
  ['week', 'house', 'Example Home, one week on the house meter, seven evenings in March, read at 18:00 and at midnight by the household (example data)', '', ['week']],
  ['roof', 'house', 'Example Home, 5 kW roof, power made by the hour under clear sky and thick cloud (example data)', '', ['place', 'day', 'limits']],
  ['loads', 'house', 'Appliance ratings for an oven and a car charger (example data)', 'https://example.com/appliance-ratings', ['limits']],
  ['sheet', 'battery', 'Example battery data sheet, capacity, power and weight (example data)', 'https://example.com/battery-data-sheet', ['title', 'parts', 'numbers', 'week', 'limits']],
  ['model', 'method', 'Day model, src/js/model.js in this deck, one day walked in quarter hours', '', ['day', 'numbers', 'limits', 'tryit', 'close']],
];

/* The questions page: the hard questions, answered before they are asked. [question, answer]. EXAMPLE DATA. */
const QA = [
  ['What happens on a cloudy day?', 'The battery fills part of the way and the grid runs most of the evening. The second card on the limits slide shows the size of the gap, and Thursday on the week slide is one such day.'],
  ['How do you know it holds on real days?', 'From one week on the house\'s own meter. Six evenings of seven passed, and the seventh followed a day of thick cloud. One week in March says nothing about winter.'],
  ['Would a bigger battery be better?', 'Only up to what the roof can fill and the evening can use. Move the battery size on the try-it slide and watch what is left at midnight.'],
  ['Can it run the oven and charge the car?', 'One at a time, yes. Together they ask for more than it gives at one moment, and the grid adds the rest. Nothing switches off.'],
  ['Does it work in a power cut?', 'Only if it is wired for backup, which the example house is not. Here the tank picture misleads. A roof tank still runs when the mains are off. Ask the installer before you buy.'],
  ['Does it pay for itself?', 'This deck explains how it works and leaves the money out. The answer needs your own tariff and a quote.'],
  ['Does it wear out?', 'Yes, slowly. The cells hold a little less every year. How fast depends on the make, and this deck does not cover it. Ask for the figure in the warranty.'],
  ['What does it not do?', 'It makes no power, and it does not take the house off the grid. Long winter evenings, days of thick cloud and very large loads still need it.'],
];
