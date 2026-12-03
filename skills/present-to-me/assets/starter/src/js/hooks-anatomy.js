/* ---------- anatomy: the system figure assembles on entry; each press lifts and lights one part, with its card (Kit.figure) ---------- */
// one row per press. car is the part of a car it plays in the running analogy. The tag of its card is in those words and the
// heading under it is in the story's words. Its label in the interlude film (hooks-story.js) is built from the same row.
// fig() reads INPUT at the moment the card shows, so a change on the money slide carries here
const SYSTEM_PARTS = [
  { piece: 'panels', name: 'Panels', car: 'the engine', h: 'Sun into power', line: 'Rows across the whole roof turn daylight into direct current.', lift: .35,
    fig: () => [fmtN(INPUT.capex / INPUT.perWatt / 1000), 'kWp'] },
  { piece: 'inverter', name: 'Inverter', car: 'the gearbox', h: 'Power we can use', line: 'Turns that current into the mains power our plant runs on.',
    fig: () => ['750', 'kW'] },   // example data: three 250 kW cabinets
  { piece: 'battery', name: 'Battery', car: 'the spare wheel', h: 'A buffer for the cold', line: 'Covers a passing cloud or a short outage. It does not cover the night.',
    fig: () => ['1', 'MWh'] },    // example data: one container
  { piece: 'meter', name: 'Grid meter', car: 'the taxi meter', h: 'The grid stays on', line: 'Brings in what the roof cannot make, day and night.', tone: 'm2',
    fig: () => [Math.round((1 - INPUT.cover) * 100) + '%', 'from the grid'] },
];
// made only when the slide is in the deck: a Story Bible's slide list may leave it out
if ($('#anFig')) H.anatomy = pressHook(Kit.figure($('#anFig'), SCN.system, {
  card: $('#anCard'), list: $('#anList'),
  parts: SYSTEM_PARTS.map((p, i) => ({ ...p, tag: `${i + 1} · ${p.car}` })),
}));
