/* ===== Open: the cold-open film and the title ===== */

/* ---------- film: four scenes on Kit.film (src/js/kit-film.js) ----------
   The words of a scene are data. Its drawing is a draw(g, t) that draws second t of the scene from the model, so the film
   follows a change made on the money slide. Text is styled inline because the deck's `svg text` rule would win. */
(function () {
  const seg = (t, a, b) => clamp((t - a) / (b - a), 0, 1);                                   // 0 → 1 while t runs from a to b
  const T = (g, x, y, s, st, a = {}) => txt(g, x, y, s, Object.assign({ style: st, 'text-anchor': 'middle' }, a));
  const big = (sz, col) => `font:700 ${sz}px var(--f-display);font-stretch:112%;letter-spacing:-.012em;fill:${col}`;
  const BARS = 12, PRICE = PAST_RISE.reduce((a, r) => [...a, a[a.length - 1] * (1 + r)], [100]);   // the price index, year by year, from the model's history
  const UP = PRICE[PRICE.length - 1] / 100 - 1;

  H.film = Kit.film({
    label: 'A 16 second film: twelve monthly power bills that keep rising, a price line that only goes up, an empty roof that fills with solar panels, and the line: the roof can pay the power bill',
    scenes: [
      { words: 'Every month, the same envelope.', seconds: 4.6, draw(g, t) {
        for (let i = 0; i < BARS; i++) { const h = (250 + i * 16) * easeOut(seg(t, .5 + i * .22, 1.1 + i * .22)); svgEl('rect', { x: 410 + i * 94, y: 760 - h, width: 62, height: h, rx: 8, fill: C.m2 }, g); }
        T(g, 960, 930, fmtMoney(INPUT.billMonth * (1 + UP * seg(t, .5, 3.4)) / (1 + UP)), big(92, C['m2-ink']));
        T(g, 960, 985, 'a month, to the grid', `font:500 26px var(--f-mono);fill:${C['fg-3']}`);
      } },
      { words: 'It only goes one way.', seconds: 4.2, draw(g, t) {
        const x = linear(0, PRICE.length - 1, 420, 1500), y = linear(95, PRICE[PRICE.length - 1] + 4, 820, 380);
        const line = svgEl('path', { d: smoothPath(PRICE.map((v, i) => [x(i), y(v)])), fill: 'none', stroke: C.m2, 'stroke-width': 8, 'stroke-linecap': 'round' }, g), len = line.getTotalLength();
        line.style.strokeDasharray = len; line.style.strokeDashoffset = len * (1 - ease(seg(t, .4, 3)));
        txt(g, 1530, y(PRICE[PRICE.length - 1]) + 12, `+${Math.round(UP * 100)}% in ${PAST_RISE.length} years`, { style: `font:600 34px var(--f-body);fill:${C['m2-ink']}`, opacity: seg(t, 2.7, 3.3).toFixed(3) });
      } },
      { words: 'Above us: a roof doing nothing.', seconds: 4.2, draw(g, t) {
        svgEl('rect', { x: 460, y: 420, width: 1000, height: 420, rx: 14, fill: C.surface, stroke: C.line, 'stroke-width': 3 }, g);
        for (let r = 0; r < 6; r++) for (let c = 0; c < 16; c++) svgEl('rect', { x: 484 + c * 60, y: 444 + r * 64, width: 50, height: 52, rx: 5, fill: C.m1, opacity: seg(t, 1.2 + c * .1 + r * .05, 1.6 + c * .1 + r * .05).toFixed(3) }, g);
        T(g, 960, 930, `${fmtN(TESTS[0].have)} ${TESTS[0].unit}, already ours`, `font:500 30px var(--f-mono);fill:${C['fg-3']}`, { opacity: seg(t, .6, 1.2).toFixed(3) });
      } },
      // the line the title slide repeats, word for word
      { words: 'The <em>roof</em> can pay<br>the power bill.', seconds: 3, fade: .8 },
    ],
  });
})();

/* ---------- title: the figure assembles, then the roof lights up ---------- */
(function () {
  let fig = null, run = null, timer = null;
  H.title = {
    enter() {
      const box = $('#titleFig');
      if (!fig) fig = placeScene(box, SCN.hero, { rest: true });
      const solids = fig.querySelectorAll('[data-piece="panels"] .iso-solid');
      solids.forEach(s => s.removeAttribute('data-lit')); $('#titleCap').classList.remove('on');
      run && run.stop(); clearTimeout(timer);
      explodeScene(fig, SCN.hero, 1);
      run = tween(1.3, u => explodeScene(fig, SCN.hero, 1 - easeOut(u)), () => { solids.forEach(s => s.setAttribute('data-lit', '')); $('#titleCap').classList.add('on'); });
    },
    leave() { run && run.stop(); clearTimeout(timer); }
  };
})();
