/* ===== Story: the interlude film, and the proof the team made =====
   To retell these two slides, change the data block below and TRIAL in src/js/model.js. Leave the code under the block alone.
   The parts of the system, and the part of a car each one plays, are SYSTEM_PARTS in hooks-anatomy.js. The film reads them
   from there, so a part is named the same way in the film and on its card. */
(function () {
  const mine = SYSTEM_PARTS.filter(p => p.tone !== 'm2'), grid = SYSTEM_PARTS.filter(p => p.tone === 'm2');   // blue is the grid's colour
  const named = p => `${p.piece}: ${p.name} · ${p.car}`;

  // the interlude, played by Kit.film before the act that goes deepest. It retells the running analogy as a picture: the
  // system comes apart one part at a time, each named with the part of a car it plays. One line of large words a scene, one
  // picture at most, and no number. Scene 5 is the honest line. The last line names the tests of the next slide
  const INTERLUDE = [
    { words: 'Buying the panels is like <em>buying a car</em>.', figure: 'system', lit: 'panels', seconds: 5 },
    { words: 'So look under the <em>bonnet</em>.', figure: 'system', parts: mine.map(named), each: 2 },
    { words: 'The <em>taxi</em> still runs at night.', tone: 'm2', figure: 'system', parts: grid.map(named), each: 2 },
    { words: 'Owning it means <em>knowing</em> it.', faster: true, seconds: 6.5,
      flash: ['kilowatt-peak', 'inverter', 'string', 'tilt', 'shading', 'soiling', 'degradation', 'net metering', 'demand charge', 'warranty', 'monitoring', 'cleaning', 'insurance', 'permit'] },
    { words: 'There is more to owning than paying.', seconds: 4.5 },
    { words: 'So, three tests before we sign.', sub: TESTS.map(t => t.name.toLowerCase()).join(' · '), seconds: 4.5 },
  ];
  const INTERLUDE_LABEL = 'A film of about half a minute. The solar system on the warehouse comes apart one part at a time, each named with the part of a car it plays. Then the terms a team has to learn pass faster and faster, then the line: there is more to owning than paying. It ends on the three tests of the next slide';

  // the proof the team made. Every figure is TRIAL in the model. These are the words drawn on the chart and the result.
  // testRow is the row of the array drawn lit on the small building, as the place the test panel stood
  const PROOF = { forecast: 'forecast', aDay: 'kWh a day', short: 'cloud', mark: 'pass mark', unit: 'kWh', pass: '✓ pass', fail: '✗ short', testRow: 4 };

  /* ---------- the code: nothing below names the subject ---------- */
  const seg = (t, a, b) => clamp((t - a) / (b - a), 0, 1);
  const mono = (size, color, weight = 500) => F(weight, size, color, 'var(--f-mono)');
  const disp = (size, color, weight = 700) => F(weight, size, color, 'var(--f-display)') + ';font-stretch:112%';
  const sizeOf = el => { const r = el.getBoundingClientRect(); return [Math.round(r.width / Deck.scale), Math.round(r.height / Deck.scale)]; };
  const pct = v => Math.round(v * 100) + '%';

  H.interlude = Kit.film({ label: INTERLUDE_LABEL, scenes: INTERLUDE });

  /* ---------- trial: one bar a day against the forecast, then the total against the pass mark, then the days that fell short ---------- */
  function buildDays(svg) {
    svg.replaceChildren();
    const T = TRIAL, R = MODEL.trial, n = T.days.length, [W, Ht] = sizeOf(svg);
    svg.setAttribute('viewBox', `0 0 ${W} ${Ht}`); svg.setAttribute('role', 'img');
    svg.setAttribute('aria-label', `What one test panel made on each of ${n} days, in ${PROOF.unit}, against a forecast of ${fmtN(T.forecastDay, 1)} a day. ${R.short.length ? `Days ${R.short.join(', ')} made less and are drawn in red` : 'No day made less'}`);
    const x0 = 6, x1 = W - 170, base = Ht - 40, top = 34, slot = (x1 - x0) / n, bw = Math.min(slot * .62, 64);
    const y = linear(0, Math.max(...T.days, T.forecastDay) * 1.1, base, top), fy = y(T.forecastDay);
    svgEl('line', { x1: x0, x2: x1, y1: base, y2: base, stroke: C.line, 'stroke-width': 1.5 }, svg);
    T.days.forEach((v, i) => txt(svg, x0 + slot * (i + .5), base + 30, i + 1, { 'text-anchor': 'middle', style: mono(17, C['fg-3']) }));
    const bars = T.days.map((v, i) => {
      const cx = x0 + slot * (i + .5), low = v < T.forecastDay, g = svgEl('g', {}, svg);
      const r = svgEl('rect', { x: cx - bw / 2, width: bw, rx: 5, fill: low ? C.risk : C.m1 }, g);
      const lab = txt(g, cx, 0, '', { 'text-anchor': 'middle', style: disp(22, low ? C.risk : C['m1-ink']) });
      // a day under the forecast: the gap up to the line, and its reason
      const gap = low ? svgEl('line', { x1: cx, x2: cx, y1: fy, y2: fy, stroke: C.risk, 'stroke-width': 2.5, 'stroke-dasharray': '5 5' }, svg) : null;
      const why = low ? txt(svg, cx, fy - 12, PROOF.short, { 'text-anchor': 'middle', style: F(600, 19, C.risk) }) : null;
      return { g, r, lab, gap, why, low, v, top: y(v) };
    });
    // the forecast is the yardstick, so it is on screen before the first bar
    svgEl('line', { x1: x0, x2: x1 + 8, y1: fy, y2: fy, stroke: C.fg, 'stroke-width': 2.5, 'stroke-dasharray': '7 5' }, svg);
    txt(svg, x1 + 18, fy - 4, PROOF.forecast, { style: F(600, 21, C.fg) });
    txt(svg, x1 + 18, fy + 22, `${fmtN(T.forecastDay, 1)} ${PROOF.aDay}`, { style: mono(16, C['fg-3']) });
    const d = n > 1 ? .5 / (n - 1) : 0;
    const set = t => bars.forEach((b, i) => {
      const u = easeOut(seg(t, i * d, i * d + .5)), h = (base - b.top) * u;
      b.r.setAttribute('y', base - h); b.r.setAttribute('height', h);
      b.lab.setAttribute('y', base - h - 10); b.lab.textContent = fmtN(b.v * u, 1); b.lab.setAttribute('opacity', u > 0 ? 1 : 0);
    });
    const miss = t => bars.forEach(b => {
      if (!b.low) { b.g.setAttribute('opacity', lerp(1, .32, t)); return; }
      b.gap.setAttribute('y2', lerp(fy, b.top - 34, ease(t))); b.gap.setAttribute('opacity', t > 0 ? 1 : 0);
      b.why.setAttribute('opacity', seg(t, .5, 1));
    });
    return { set, miss };
  }

  function buildSum(s) {
    const T = TRIAL, R = MODEL.trial, svg = $('#trMark', s), big = $('#trShare', s), flag = $('#trFlag', s), [W, Ht] = sizeOf(svg);
    svg.replaceChildren(); svg.setAttribute('viewBox', `0 0 ${W} ${Ht}`); svg.setAttribute('role', 'img');
    svg.setAttribute('aria-label', `The run made ${fmtN(R.total, 1)} of the ${fmtN(R.forecast, 1)} ${PROOF.unit} forecast, ${pct(R.share)}. The pass mark was ${pct(T.passShare)}`);
    const x = linear(0, Math.max(1, R.share) * 1.02, 0, W), by = 40, bh = 30, mx = x(T.passShare);
    svgEl('rect', { x: 0, y: by, width: x(1), height: bh, rx: 8, fill: C['surface-2'] }, svg);
    const bar = svgEl('rect', { x: 0, y: by, height: bh, rx: 8, fill: R.pass ? C.m1 : C.risk }, svg);
    svgEl('line', { x1: mx, x2: mx, y1: by - 12, y2: by + bh + 12, stroke: C.fg, 'stroke-width': 3 }, svg);
    txt(svg, mx, by - 20, `${PROOF.mark} ${pct(T.passShare)}`, { 'text-anchor': 'end', style: F(600, 21, C.fg) });
    const sum = txt(svg, 0, by + bh + 36, '', { style: mono(18, C['fg-3']) });
    flag.textContent = R.pass ? PROOF.pass : PROOF.fail; flag.classList.toggle('ok', R.pass);
    return u => {
      const e = easeOut(seg(u, 0, .8));
      bar.setAttribute('width', x(R.share) * e);
      big.textContent = u > 0 ? pct(R.share * e) : ''; big.parentNode.classList.toggle('on', u > 0);
      sum.textContent = u > 0 ? `${fmtN(R.total * e, 1)} of ${fmtN(R.forecast, 1)} ${PROOF.unit}` : '';
      flag.classList.toggle('on', u >= 1);
    };
  }

  let days, sum;
  H.trial = pressHook({
    build(s) {
      const box = $('#trFig', s);
      if (!box.firstChild) { const rows = placeScene(box, SCN.system, { rest: true }).querySelectorAll('[data-piece="panels"] .iso-solid'); rows[Math.min(PROOF.testRow, rows.length - 1)].setAttribute('data-lit', ''); }
      days = buildDays($('#trDays', s)); sum = buildSum(s);
    },
    settle(k) { days.set(k >= 1 ? 1 : 0); sum(k >= 2 ? 1 : 0); days.miss(k >= 3 ? 1 : 0); },
    play(k, m) {
      if (k === 1) m.tw(1.8, days.set, .15);
      if (k === 2) m.tw(1.4, sum, .1);
      if (k === 3) m.tw(.9, days.miss, .1);
    }
  });
})();
