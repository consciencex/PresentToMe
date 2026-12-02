/* ===== Kit.film: a short film made of scenes =====
   Kit.film({ scenes, audio, fade, label }) returns the whole hook of a film slide (<section class="slide bare" data-film>).
   Assign it to H under the slide's id. Scenes play in order. Each holds one line of large words and at most one visual.
   The film is a pure function of time. render(t) draws the frame for second t and nothing else decides what is on screen,
   so play, pause, scrub and a frame-by-frame export all show the same film.
     words    the line, as HTML. <em> colours a word in the scene's tone. <br> starts a line that arrives a beat later
     sub      a small mono line under the words
     tone     the colour of the <em> word, of the lit pieces and of the leaders. 'm1' (default), 'm2' or 'm3'
     seconds  how long the scene holds (4). fade is the time it takes to arrive and to go (0.5, or the film's fade)
   One visual at most:
     chart    a kit chart by name, with its options in data. It draws in with its own set(t)
     figure   an anatomy scene by name. It settles together, or comes apart with apart: true, and the pieces in lit light up.
              With parts: ['piece: Label', …] the pieces float out one at a time, each named beside it, each seconds apiece (1.2)
     flash    terms that pass one after another. faster: true speeds them up until they blur
     draw     draw(g, t) draws second t of the scene, every frame, on a group it finds empty. For a heavy drawing it builds
              once and returns a function of t
   A list is an array, or one string with | between the items.
   Markup mode needs no JavaScript: <div data-kit="film"> holding one <template> per scene. The words are the template's
   content, every other field is a data- attribute of the same name, and the chart's options are JSON in data-kit-data.
   With an <audio> in the slide, or audio: 'media/file.mp3', the sound's clock drives the film.
   Kit.film.auto(el) returns the film of an element, as { el, seconds, play, pause, seek(t) }. */
(function () {
  const NS = (() => { try { return Kit; } catch (e) { return (window.Kit = window.Kit || {}); } })();
  const W = 1920, H = 1080, CX = W / 2, MARGIN = 120, SIDE = 200, BOTTOM = 950;
  const TOP = 250, MID = 590;        // the baseline of words above a visual, and the middle baseline of words alone
  const BEAT = .6, LEAD = .6;        // the wait between two lines of words, and before the first part moves
  const ZOOM = 1.5;                  // the least a kit chart is enlarged, so its labels read from the back of a room
  const seg = (t, a, b) => clamp((t - a) / (b - a), 0, 1);
  const op = (n, v) => n.setAttribute('opacity', (+v).toFixed(3));
  const add = (parent, tag, cls) => { const el = document.createElement(tag); if (cls) el.className = cls; parent.appendChild(el); return el; };
  const list = v => (Array.isArray(v) ? v : String(v ?? '').split('|')).map(s => String(s).trim()).filter(Boolean);
  const clock = s => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
  const label = (g, cls, s, y) => { const t = svgEl('text', { class: cls, x: CX, 'text-anchor': 'middle' }, g); t.textContent = s; if (y != null) t.setAttribute('y', y.toFixed(1)); return t; };
  // the kit and the anatomy stylesheets size a drawing to the card it sits in. Inside the film its box decides
  function place(svg, x, y, w, h) { const at = { x, y, width: w, height: h }; for (const k in at) svg.setAttribute(k, at[k].toFixed(1)); svg.style.width = w + 'px'; svg.style.height = h + 'px'; }
  let uid = 0;

  /* ---------- the words: lines of SVG text whose type comes from styles/kit.css ---------- */
  function words(g, html, alone) {
    const src = document.createElement('template'); src.innerHTML = html;
    const lines = [[]];
    src.content.childNodes.forEach(n => {
      if (n.nodeName === 'BR') lines.push([]);
      else if (n.nodeType === 1 || n.nodeType === 3) lines[lines.length - 1].push([n.textContent.replace(/\s+/g, ' '), n.nodeType === 1]);
    });
    const els = lines.map(runs => {
      const el = svgEl('text', { class: alone ? 'fm-words fm-alone' : 'fm-words', x: CX, 'text-anchor': 'middle' }, g);
      runs.forEach(([s, em], i) => { s = i ? s : s.trimStart(); (em ? svgEl('tspan', { class: 'fm-em' }, el) : el).appendChild(document.createTextNode(i < runs.length - 1 ? s : s.trimEnd())); });
      return el;
    });
    // the stylesheet owns the size and the line height, so a language can change them. Both are read back here
    const cs = getComputedStyle(els[0]), size = parseFloat(cs.fontSize), k = Math.min(1, (W - 2 * MARGIN) / Math.max(...els.map(e => e.getComputedTextLength())));
    const pitch = (parseFloat(cs.lineHeight) || size * 1.13) * k, y0 = alone ? MID - (els.length - 1) * pitch / 2 : TOP;
    els.forEach((el, i) => { if (k < 1) el.style.fontSize = (size * k).toFixed(1) + 'px'; el.setAttribute('y', (y0 + i * pitch).toFixed(1)); });
    return { els, pitch, y: y0 + (els.length - 1) * pitch };
  }
  function plain(html) { const t = document.createElement('template'); t.innerHTML = String(html || '').replace(/<br\s*\/?>/gi, ' '); return t.content.textContent.replace(/\s+/g, ' ').trim(); }

  /* ---------- the visuals: each builds into g inside box and returns the frame for second t of its scene ---------- */
  const VIS = {
    draw(g, sc) {
      let frame = null;
      return t => {
        if (frame) return frame(t);
        g.replaceChildren();
        const made = sc.draw(g, t);
        if (typeof made === 'function') { frame = made; frame(t); }
      };
    },

    chart(g, sc, box) {
      const fn = NS[sc.chart];
      if (typeof fn !== 'function' || ['auto', 'figure', 'film'].includes(sc.chart)) throw new Error(`"${sc.chart}" is not a kit chart`);
      let o;
      try { o = typeof sc.data === 'string' ? JSON.parse(sc.data) : Object.assign({}, sc.data); } catch (e) { throw new Error(`data-kit-data is not valid JSON: ${e.message}`); }
      const end = Math.max(.3 + 1.2, sc.seconds * .65);
      if (sc.chart === 'number') {
        // Kit.number is HTML. It counts on an element that is never shown, and the film prints what it says
        const c = fn(document.createElement('div'), o), v = c.el.querySelector('.kit-num-v'), line = c.el.querySelector('.kit-num-line');
        const cy = box.y + box.h / 2, big = label(g, 'fm-num', '', cy + 50), n = svgEl('tspan', {}, big);
        if (v.style.color) big.style.fill = v.style.color;
        if (v.children[1]) svgEl('tspan', { class: 'fm-unit' }, big).textContent = v.children[1].textContent;
        const under = label(g, 'fm-line', line.textContent, cy + 136);
        return t => { c.set(seg(t, .3, end)); n.textContent = v.children[0].textContent; op(under, line.style.opacity); };
      }
      const svg = svgEl('svg', {}, g), shape = () => svg.getAttribute('viewBox').split(/\s+/).slice(2).map(Number);
      let c = fn(svg, o), [w, h] = shape();
      // a chart is sized for a card. Where its own shape would print under ZOOM times that size, it is drawn again in a flatter one
      if (!o.size && Math.min(box.w / w, box.h / h) < ZOOM) { c = fn(svg, Object.assign(o, { size: [Math.min(w, box.w / ZOOM), Math.min(h, box.h / ZOOM)] })); [w, h] = shape(); }
      const k = Math.min(box.w / w, box.h / h);
      place(svg, box.x + (box.w - w * k) / 2, box.y + (box.h - h * k) / 2, w * k, h * k);
      return t => c.set(seg(t, .3, Math.max(.3 + c.dur, end)));
    },

    figure(g, sc, box) {
      const scn = SCN[sc.figure], name = sc.figure;
      if (!scn) {
        const s = `Figure "${name}" is not built yet. Write anatomy/scenes/${name}.mjs with a preset, run it, then build.`;
        console.warn('Kit.film: ' + s); label(g, 'fm-note', s, box.y + box.h / 2);
        return () => {};
      }
      const D = scn.data, SH = D.shifts, AN = D.ANCHORS || {}, COVERS = D.COVERS || {}, parts = sc.parts, n = parts.length;
      const wrap = svgEl('g', { class: 'iso', 'data-theme': 'light' }, g);
      wrap.innerHTML = scn.svg;
      const fig = wrap.firstElementChild, groups = [...fig.querySelectorAll('[data-piece]')], known = new Set(groups.map(p => p.dataset.piece));
      const solids = groups.map(p => [p.dataset.piece, [...p.querySelectorAll('.iso-solid')]]);
      [...parts.map(p => p.piece), ...list(sc.lit)].forEach(p => { if (!known.has(p)) console.warn(`Kit.film: the scene "${name}" has no piece "${p}". It has: ${[...known].join(', ')}`); });
      const pose = share => groups.forEach(p => { const s = SH[p.dataset.piece]; if (s) { const u = share(p.dataset.piece); p.setAttribute('transform', `translate(${(s[0] * u).toFixed(2)} ${(s[1] * u).toFixed(2)})`); } });
      const light = on => solids.forEach(([piece, els]) => { const lit = on(piece); els.forEach(e => e.toggleAttribute('data-lit', lit)); });

      const names = parts.map(p => p.label && known.has(p.piece) ? svgEl('text', { class: 'fm-label' }, g) : null);
      names.forEach((el, i) => { if (el) el.textContent = parts[i].label; });
      const room = names.some(Boolean) ? Math.max(...names.map(el => el ? el.getComputedTextLength() : 0)) + 90 : 0;
      const k = Math.min((box.w - room) / D.W, box.h / D.H), fx = box.x + (box.w - room - D.W * k) / 2, fy = box.y + (box.h - D.H * k) / 2;
      place(fig, fx, fy, D.W * k, D.H * k);
      if (!n) {
        const lit = new Set(list(sc.lit)), move = clamp(sc.seconds * .45, 1.2, 1.8);
        return t => { const u = ease(seg(t, .3, .3 + move)); pose(() => sc.apart ? u : 1 - u); light(piece => u >= 1 && lit.has(piece)); };
      }

      // a part with no anchor in the scene is named at the right edge of its own outline
      const anchor = piece => AN[piece] || (() => { const b = groups.filter(p => p.dataset.piece === piece).map(p => p.getBBox()); return [Math.max(...b.map(r => r.x + r.width)), (Math.min(...b.map(r => r.y)) + Math.max(...b.map(r => r.y + r.height))) / 2]; })();
      const at = (r, u) => { const s = SH[r.piece] || [0, 0]; return [fx + (r.a[0] + s[0] * u) * k, fy + (r.a[1] + s[1] * u) * k]; };
      const lx = fx + D.W * k + 60, rows = names.map((el, i) => el && { el, i, piece: parts[i].piece, a: anchor(parts[i].piece) }).filter(Boolean);
      rows.forEach(r => { r.y = at(r, 1)[1] + 12; });
      rows.sort((a, b) => a.y - b.y);
      rows.forEach((r, j) => { if (j) r.y = Math.max(r.y, rows[j - 1].y + 54); });
      const over = rows.length ? Math.max(0, rows[rows.length - 1].y - box.y - box.h) : 0;
      const marks = rows.map(r => {
        r.y -= over; r.el.setAttribute('x', lx); r.el.setAttribute('y', r.y.toFixed(1));
        const lead = svgEl('g', { class: 'fm-lead' }, g);
        return { r, lead, path: svgEl('path', {}, lead), dot: svgEl('circle', { r: 7 }, lead) };
      });
      // a part that lies under others takes them along, so it is never named while it is hidden
      const slot = (i, t) => ease(seg(t, LEAD + i * sc.each, LEAD + i * sc.each + Math.min(sc.each, 1.25) * .8));
      const share = (piece, t) => Math.max(0, ...parts.map((p, i) => p.piece === piece || (COVERS[p.piece] || []).includes(piece) ? slot(i, t) : 0));
      return t => {
        const now = clamp(Math.floor((t - LEAD) / sc.each), -1, n - 1);
        pose(piece => share(piece, t));
        light(piece => now >= 0 && parts[now].piece === piece);
        marks.forEach(({ r, lead, path, dot }) => {
          const u = slot(r.i, t), [ax, ay] = at(r, u), shown = seg(u, .55, 1);
          path.setAttribute('d', `M${(lx - 14).toFixed(1)} ${(r.y - 12).toFixed(1)} h-26 L${ax.toFixed(1)} ${ay.toFixed(1)}`);
          dot.setAttribute('cx', ax.toFixed(1)); dot.setAttribute('cy', ay.toFixed(1));
          op(r.el, shown); op(lead, shown);
        });
      };
    },

    flash(g, sc, box) {
      const terms = list(sc.flash), n = terms.length, span = Math.max(.5, sc.seconds - .9), POW = 2.4, RISE = 150;
      if (!n) throw new Error('flash has no terms');
      // a short list goes round again, so the pace can always rise far enough to blur
      const N = sc.faster ? Math.max(n, Math.ceil(span * 4.5)) : n, id = 'fm' + ++uid, cy = box.y + box.h / 2 + 46;
      const blur = svgEl('feGaussianBlur', { stdDeviation: 0 }, svgEl('filter', { id, x: 0, y: 0, width: W, height: H, filterUnits: 'userSpaceOnUse' }, svgEl('defs', {}, g)));
      const reel = svgEl('g', {}, g), a = label(reel, 'fm-flash', ''), b = label(reel, 'fm-flash', '');
      const wide = Math.max(...terms.map(s => { a.textContent = s; return a.getComputedTextLength(); })), size = parseFloat(getComputedStyle(a).fontSize);
      if (wide > box.w) [a, b].forEach(el => el.style.fontSize = (size * box.w / wide).toFixed(1) + 'px');
      return t => {
        const u = seg(t, .5, .5 + span), p = Math.min(N * (sc.faster ? Math.pow(u, POW) : u), N - 1), i = Math.floor(p);
        // a term holds for most of its turn, so it can be read before the next one pushes it out
        const s = ease(seg(p - i, .72, 1)), rate = sc.faster ? N * POW * Math.pow(u, POW - 1) / span : 0, soft = clamp((rate - 4.5) * 1.5, 0, 14);
        a.textContent = terms[i % n]; a.setAttribute('y', (cy - s * RISE).toFixed(1)); op(a, 1 - s);
        b.textContent = terms[(i + 1) % n]; b.setAttribute('y', (cy + (1 - s) * RISE).toFixed(1)); op(b, s);
        blur.setAttribute('stdDeviation', `0 ${soft.toFixed(2)}`);
        if (soft > .2) reel.setAttribute('filter', `url(#${id})`); else reel.removeAttribute('filter');
      };
    },
  };
  const KINDS = Object.keys(VIS);

  /* ---------- one film: its scenes on one <svg> that fills the stage, and its player ---------- */
  const films = new WeakMap();
  function make(host, { scenes: raw = [], audio = '', fade = .5, label: say = '' } = {}) {
    const slide = host.closest('.slide');
    if (!raw.length) throw new Error('Kit.film: the film has no scenes');
    host.classList.add('kit-film'); slide.setAttribute('data-film', '');
    let total = 0;
    const scenes = raw.map(sc => {
      const parts = list(sc.parts).map(p => { const i = p.indexOf(':'); return i < 0 ? { piece: p, label: '' } : { piece: p.slice(0, i).trim(), label: p.slice(i + 1).trim() }; }), n = parts.length;
      // a parts scene is as long as its parts need, or its parts share the seconds it was given
      const each = sc.each ?? (n && sc.seconds ? Math.max(.4, (sc.seconds - LEAD - 1) / n) : 1.2), seconds = sc.seconds ?? (n ? LEAD + n * each + 1.4 : 4);
      const s = Object.assign({}, sc, { parts, each, seconds, fade: sc.fade ?? fade, from: total, kind: KINDS.find(k => sc[k] != null) });
      total += seconds; return s;
    });
    const D = total;
    host.dataset.seconds = +D.toFixed(3);
    const stage = svgEl('svg', { class: 'fm-stage', viewBox: `0 0 ${W} ${H}`, role: 'img' }, host);
    stage.setAttribute('aria-label', say || `A ${Math.round(D)} second film. ${scenes.map(s => plain(s.words)).filter(Boolean).join(' ')}`);
    const ctl = add(host, 'div', 'fm-ctl no-swipe');
    const button = (glyph, name) => { const b = add(ctl, 'button', 'fm-btn'); b.type = 'button'; b.textContent = glyph; b.setAttribute('aria-label', name); return b; };
    const playB = button('❚❚', 'Pause film'), again = button('↺', 'Restart film');
    const au = slide.querySelector('audio') || (audio ? Object.assign(add(host, 'audio'), { src: audio, preload: 'auto' }) : null);
    const sound = au ? button('♪', 'Sound') : null;
    const scrub = Object.assign(add(ctl, 'input'), { type: 'range', min: 0, max: 1000, value: 0 });
    scrub.setAttribute('aria-label', 'Film position');
    const time = add(ctl, 'span', 'fm-time mono num');

    function scene(sc, i) {
      const g = svgEl('g', { class: 'fm-scene', 'data-tone': sc.tone || 'm1' }, stage), under = svgEl('g', {}, g);
      const w = sc.words ? words(g, sc.words, !sc.kind) : null;
      let y = w ? w.y : 70;
      if (sc.sub) { const s = label(g, 'fm-sub', sc.sub); y += (w ? w.pitch * .38 : 0) + (parseFloat(getComputedStyle(s).lineHeight) || 42); s.setAttribute('y', y.toFixed(1)); }
      const box = { x: SIDE, y: y + 56, w: W - 2 * SIDE, h: BOTTOM - y - 56 };
      // one scene that cannot be drawn leaves its words and the rest of the film standing, and the player working
      let vis = null;
      const guard = fn => { try { return fn(); } catch (e) { vis = null; console.error(`Kit.film: scene ${i + 1} of "${slide.id}": ${e.message}`); } };
      if (sc.kind) vis = guard(() => VIS[sc.kind](under, sc, box)) || null;
      return { g, set(t) { if (w) w.els.forEach((el, k) => { if (k) op(el, seg(t, k * BEAT, k * BEAT + sc.fade)); }); if (vis) guard(() => vis(t)); } };
    }
    let made = [];
    function build() {
      stage.replaceChildren();
      svgEl('rect', { width: W, height: H, fill: C.bg }, stage);
      made = scenes.map(scene);
    }
    function render(t) {
      made.forEach(({ g, set }, i) => {
        const sc = scenes[i], end = sc.from + sc.seconds;
        const o = Math.min(seg(t, sc.from, sc.from + sc.fade), i === scenes.length - 1 ? 1 : 1 - seg(t, end - sc.fade, end));
        g.setAttribute('visibility', o > 0 ? 'visible' : 'hidden');
        if (o > 0) { op(g, o); set(clamp(t - sc.from, 0, sc.seconds)); }
      });
    }

    let t = 0, playing = false, raf = 0, last = 0, hide = 0;
    // a browser may refuse sound until the first click. The film then runs on the frame clock, and the button says the sound is off
    const heard = () => !au.muted && !(playing && au.paused);
    const voice = () => { try { au.currentTime = t; } catch (e) {} au.play().catch(() => {}); };
    function show() {
      render(t);
      scrub.value = Math.round(t / D * 1000); time.textContent = clock(t) + ' / ' + clock(D);
      playB.textContent = playing ? '❚❚' : '▶'; playB.setAttribute('aria-label', playing ? 'Pause film' : 'Play film');
      if (sound && sound.getAttribute('aria-pressed') !== String(heard())) sound.setAttribute('aria-pressed', String(heard()));
    }
    function frame(now) {
      if (!playing) return;
      // while the sound plays, its clock is the film's clock, so picture and voice cannot drift. The picture waits
      // while the sound loads, and runs on the frame clock when there is no sound to wait for
      if (au && !au.paused && !au.error) { if (au.readyState >= 2) t = Math.min(D, au.currentTime); }
      else if (last) t = Math.min(D, t + (now - last) / 1000);
      last = now; show();
      if (t >= D) { playing = false; au && au.pause(); show(); wake(); return; }
      raf = requestAnimationFrame(frame);
    }
    // the controls fade while the film plays and come back when the pointer moves. They stay while the keyboard is on one
    function wake() { ctl.style.opacity = '.85'; clearTimeout(hide); if (playing) hide = setTimeout(() => { if (playing && !ctl.querySelector(':focus-visible')) ctl.style.opacity = '0'; }, 1800); }
    function play() { if (t >= D) t = 0; playing = true; last = 0; if (au) voice(); cancelAnimationFrame(raf); raf = requestAnimationFrame(frame); show(); wake(); }
    function pause() { playing = false; cancelAnimationFrame(raf); au && au.pause(); show(); wake(); }
    function seek(to) { t = clamp(to, 0, D); if (au) try { au.currentTime = t; } catch (e) {} show(); }
    playB.onclick = () => playing ? pause() : play();
    again.onclick = () => { t = 0; play(); };
    scrub.addEventListener('input', () => seek(scrub.value / 1000 * D));
    if (sound) sound.onclick = () => { au.muted = heard(); if (playing && au.paused) voice(); show(); };
    slide.addEventListener('pointermove', wake); ctl.addEventListener('focusin', wake);
    // text is measured when a scene is built, so a typeface that arrives while the film is on screen builds it again
    if (document.fonts) document.fonts.addEventListener('loadingdone', () => { if (slide.classList.contains('is-active')) { build(); render(t); } });

    const film = {
      el: host, seconds: D, play, pause, seek,
      // built on every enter, like pressHook's build, so a film drawn from the model follows a change made on another slide.
      // Where the deck honours reduced motion, the film waits on its last frame until someone presses play
      enter() { build(); if (REDUCED) return seek(D); t = 0; play(); },
      leave() { pause(); },
      // Kit.auto treats every data-kit element as a chart and tweens its set. The film has its own clock
      dur: 1, part: {}, set() {},
    };
    films.set(host, film);
    return film;
  }

  /* ---------- markup mode: every field of a scene is a data- attribute of its <template> ---------- */
  const ATTR = { text: ['sub', 'tone', 'chart', 'figure', 'lit', 'parts', 'flash'], number: ['seconds', 'fade', 'each'], flag: ['apart', 'faster'] };
  function auto(host) {
    if (films.has(host)) return films.get(host);
    const scenes = [...host.querySelectorAll(':scope > template')].map(tpl => {
      const d = tpl.dataset, sc = { words: tpl.innerHTML.trim(), data: d.kitData };
      ATTR.text.forEach(k => { if (d[k] !== undefined) sc[k] = d[k]; });
      ATTR.number.forEach(k => { if (d[k] !== undefined) sc[k] = +d[k]; });
      ATTR.flag.forEach(k => { if (d[k] !== undefined) sc[k] = true; });
      return sc;
    });
    return make(host, { scenes, audio: host.dataset.audio, fade: host.dataset.fade ? +host.dataset.fade : undefined, label: host.getAttribute('aria-label') || '' });
  }
  const call = Deck.call;
  Deck.call = function (s, name, arg) {
    call.call(this, s, name, arg);
    if (name !== 'enter' && name !== 'leave') return;
    for (const host of s.querySelectorAll('[data-kit="film"]')) try { auto(host)[name](); } catch (e) { console.error(s.id, 'film', e); }
  };

  // Kit.auto hands every data-kit element to its component as (drawing, options). For a film the markup is the options
  function film(a) {
    if (a instanceof Element) {
      const host = a.closest('[data-kit="film"]');
      if (!host) throw new Error('Kit.film takes the film as data, Kit.film({ scenes }), and returns the hook of its slide. In markup, write <div data-kit="film">');
      if (a !== host) a.remove();
      return auto(host);
    }
    let made = null;
    return {
      enter(s) { made = made || make(s.querySelector(':scope > .kit-film') || s.insertBefore(document.createElement('div'), s.firstChild), a); made.enter(); },
      leave() { if (made) made.leave(); },
    };
  }
  film.auto = auto;
  NS.film = film;
})();
