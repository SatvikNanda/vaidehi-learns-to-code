/* The DSA Roadmap: a guided order of LeetCode problems. Solving one on LeetCode unlocks its Java guide here.
   Problems live in content/dsa/*.js. Solved problems come from window.LEETCODE (tools/leetcode.js),
   plus a "I solved this already" tick that is saved in this browser. */
(function () {
  'use strict';
  const stages = [];
  window.addDsa = s => stages.push(s);

  /* Stages that are planned but not written yet. */
  const UPCOMING = [['🕸️', 'Graphs'], ['🧩', 'Dynamic Programming'], ['🍬', 'Greedy & Intervals'], ['🔡', 'Tries & Advanced Trees'], ['🐉', 'Hard Mix']];

  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const lc = slug => 'https://leetcode.com/problems/' + encodeURIComponent(slug) + '/';
  const DIFF = { Easy: 'easy', Medium: 'med', Hard: 'hard' };
  const all = () => stages.flatMap(s => s.problems.map(p => ({ p, s })));

  /* ---------- who is solving? ---------- */
  const players = () => {
    const d = window.LEETCODE;
    const list = d ? d.players.filter(p => p.solved) : [];
    return list.length ? list : [{ username: 'You', recent: [], guest: true }];
  };
  const current = () => {
    const list = players();
    const want = window.VLC.store.get('dsa:player', null);
    return list.find(p => p.username === want) || list[0];
  };
  const manualKey = p => 'dsa:manual:' + p.username;
  const solvedSet = p => new Set([...(p.recent || []).map(r => r.slug), ...window.VLC.store.get(manualKey(p), [])]);
  const viaLeetCode = (p, slug) => (p.recent || []).some(r => r.slug === slug);

  /* ---------- little pictures ---------- */
  function level(t) {
    t = String(t).toLowerCase().replace(/\s/g, '');
    if (/\d\^[a-z]|\^\(|n!|2ⁿ/.test(t)) return 6;                    // exponential or factorial
    if (/^o\(1\)/.test(t)) return 1;
    if (/^o\(log/.test(t)) return 2;                              // log n, log k, log(m*n)
    if (/^o\([a-z](\+[a-z])*\)|^o\([a-z]\/[a-z]\)|^o\(max\(/.test(t)) return 3;      // n, k, h, n+m, max(n,m)
    if (/n\^2|n²|n\*m|m\*n/.test(t)) return 5;
    return 4;                                                     // n log n and similar
  }
  const MOOD = ['', 'Instant', 'Very fast', 'Fast', 'Good', 'Slow', 'Very slow'];
  function meter(label, icon, text) {
    const short = (text.match(/^O\((?:[^()]|\([^()]*\))*\)/) || [text])[0];   // the O(...) part only
    const lv = level(short);                                                    // so a note cannot change the bars
    let rest = text.slice(short.length).trim();
    if (rest.startsWith('(') && rest.endsWith(')')) rest = rest.slice(1, -1).trim();
    const segs = [1, 2, 3, 4, 5, 6].map(i => `<i class="${i <= lv ? 'on s' + i : ''}" style="animation-delay:${i * 90}ms"></i>`).join('');
    return `<div class="meter2"><div class="mhead"><span>${icon} ${label}</span><b>${esc(short)}</b></div><div class="segs">${segs}</div>
      <small>${MOOD[lv]}${rest ? ' · ' + esc(rest) : ''}</small></div>`;
  }

  function ring(done, total) {
    const r = 46, c = 2 * Math.PI * r, f = total ? done / total : 0;
    return `<svg viewBox="0 0 120 120" class="mring"><circle cx="60" cy="60" r="${r}" class="track"/>
      <circle cx="60" cy="60" r="${r}" class="arc all" stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${c.toFixed(1)}" data-full="${c.toFixed(1)}" data-frac="${f}" transform="rotate(-90 60 60)"/>
      <text x="60" y="58" text-anchor="middle" class="big-num" style="font-size:26px">${done}</text>
      <text x="60" y="76" text-anchor="middle" class="small-lbl" style="font-size:10px">of ${total}</text></svg>`;
  }

  /* ---------- roadmap ---------- */
  function roadmap(root, me) {
    const solved = solvedSet(me);
    const list = all();
    const done = list.filter(x => solved.has(x.p.slug)).length;
    const nextUp = list.find(x => !solved.has(x.p.slug));
    const chips = players().length > 1 ? `<div class="whois">${players().map(p =>
      `<button type="button" class="who${p.username === me.username ? ' on' : ''}" data-who="${esc(p.username)}">${esc(p.name || p.username)}</button>`).join('')}</div>` : '';

    const stageHtml = stages.map((s, si) => {
      const d = s.problems.filter(p => solved.has(p.slug)).length;
      const rows = s.problems.map((p, i) => {
        const ok = solved.has(p.slug);
        const manual = ok && !viaLeetCode(me, p.slug);
        const isNext = nextUp && nextUp.p.slug === p.slug;
        const tick = ok && !manual ? '<span class="auto" title="Found on your LeetCode profile">✓ tracked</span>'
          : `<button type="button" class="tick${manual ? ' on' : ''}" data-slug="${esc(p.slug)}" title="${manual ? 'Undo (saved in this browser)' : 'I already solved this (saved in this browser)'}">${manual ? '✓ marked' : 'I solved it'}</button>`;
        return `<li class="prow${ok ? ' done' : ''}${isNext ? ' next' : ''}">
          <span class="pnode ${DIFF[p.diff]}">${ok ? '✓' : i + 1}</span>
          <a class="ptitle" href="${lc(p.slug)}" target="_blank" rel="noopener" title="Open on LeetCode">${esc(p.title)} <small>#${p.n} ↗</small></a>
          <span class="pill ${DIFF[p.diff]}">${p.diff}</span>
          ${isNext ? '<span class="nexttag">⭐ next</span>' : ''}
          ${tick}
          <a class="gbtn${ok ? ' open' : ''}" href="#/dsa/${esc(p.slug)}">${ok ? '🔓 Guide' : '🔒 Guide'}</a></li>`;
      }).join('');
      return `<section class="stage" style="animation-delay:${si * 80}ms"><header><span class="sicon">${s.icon}</span>
        <div><h2>${esc(s.title)}</h2><p>${esc(s.blurb)}</p></div><b class="sc">${d}/${s.problems.length}</b></header>
        <div class="xpbar"><div style="width:${s.problems.length ? Math.round(d / s.problems.length * 100) : 0}%"></div></div><ol class="plist">${rows}</ol></section>`;
    }).join('');

    const next = nextUp ? `<div class="nextcard"><div class="tag">⭐ Your next mission</div><h3>${esc(nextUp.p.title)} <span class="pill ${DIFF[nextUp.p.diff]}">${nextUp.p.diff}</span></h3>
      <p>${esc(nextUp.p.ask)}</p><p class="hintline">💡 ${esc(nextUp.p.hint)}</p>
      <a class="go" href="${lc(nextUp.p.slug)}" target="_blank" rel="noopener">Solve it on LeetCode ↗</a>
      <a class="go ghost" href="#/dsa/${esc(nextUp.p.slug)}">See the guide</a></div>`
      : `<div class="nextcard"><div class="tag">🎉 Roadmap cleared</div><h3>Every problem here is solved!</h3><p>More stages are on the way.</p></div>`;

    const soon = UPCOMING.map(([i, n]) => `<div class="soon"><span>${i}</span><b>${esc(n)}</b><small>🔒 coming soon</small></div>`).join('');
    root.innerHTML = `<section class="hero arena"><div class="tag">🗺️ Guided path</div><h1>🗺️ DSA Roadmap</h1>
        <p class="sub">Solve LeetCode problems in this order. Each one you finish unlocks its Java solution, the key concept, the trick and the complexity.</p>${chips}${window.VLC.updateBtn()}</section>
      <section class="topdash"><div class="ringbox">${ring(done, list.length)}<small>solved by ${esc(me.name || me.username)}</small></div>${next}</section>
      ${stageHtml}
      <h2 class="center">Coming next</h2><section class="soongrid">${soon}</section>
      <p class="center sub">Solved problems are read from the LeetCode tracker. Solved something before the tracker started? Tap “I solved it”. That tick lives only in this browser.</p>`;
    animate(root);
    window.VLC.say(nextUp ? `Next mission: ${nextUp.p.title}. Read the nudge, give it a real try, and then come back to unlock the guide!` : 'You cleared the whole roadmap!', 8000);
  }

  /* ---------- one problem ---------- */
  function detail(root, found, me) {
    const { p, s } = found;
    const solved = solvedSet(me);
    const ok = solved.has(p.slug);
    const flat = all();
    const idx = flat.findIndex(x => x.p.slug === p.slug);
    const nextP = flat.slice(idx + 1).find(x => !solved.has(x.p.slug));
    const step = s.problems.findIndex(x => x.slug === p.slug) + 1;
    const head = `<a class="back" href="#/dsa">← Roadmap</a>
      <section class="phero"><div class="crumb">${s.icon} ${esc(s.title)} · step ${step} of ${s.problems.length}</div>
        <h1>${esc(p.title)}</h1><div class="metaline"><span class="pill ${DIFF[p.diff]}">${p.diff}</span><span>LeetCode #${p.n}</span><span>${esc(me.name || me.username)}</span></div>
        <p class="ask">${esc(p.ask)}</p><div class="example"><span>Example</span><code>${esc(p.example)}</code></div>
        <p class="hintline">💡 <b>Free nudge:</b> ${esc(p.hint)}</p>
        <a class="go" href="${lc(p.slug)}" target="_blank" rel="noopener">Open on LeetCode ↗</a></section>`;
    let body;
    if (ok) {
      body = `<section class="unlocked"><div class="banner">🔓 Unlocked! You solved it, so here is the full guide.</div>
        <div class="two"><div class="gcard concept"><div class="tag">🧠 Key concept</div><p>${esc(p.concept)}</p></div>
          <div class="gcard trick"><div class="tag">💡 The trick</div><p>${esc(p.trick)}</p></div></div>
        <div class="metrics">${meter('Time', '⏱️', p.time)}${meter('Space', '💾', p.space)}</div>
        <h3>☕ Java solution</h3>${window.VLC.codeBox(p.java, 'java')}
        <p class="sub">Tip: close this and write it again from memory. Then explain it out loud as if teaching a friend.</p></section>`;
    } else {
      const bars = [70, 55, 82, 40, 66, 48, 74, 30, 60].map(w => `<i style="width:${w}%"></i>`).join('');
      body = `<section class="locked"><div class="fake">${bars}</div>
        <div class="lockbox"><div class="padlock">🔒</div><h3>The guide is locked</h3>
          <p>Solve it on LeetCode first. When the tracker sees your accepted solution, the Java code, the trick and the complexity unlock here.</p>
          <a class="go" href="${lc(p.slug)}" target="_blank" rel="noopener">Go solve it ↗</a>
          <button type="button" class="tick big" data-slug="${esc(p.slug)}">I already solved it</button>
          <small>Honour system: the tick is saved only in this browser.</small></div></section>`;
    }
    const foot = `<nav class="pfoot"><a href="#/dsa">🗺️ All problems</a>${nextP ? `<a class="go" href="${lc(nextP.p.slug)}" target="_blank" rel="noopener">Next: ${esc(nextP.p.title)} ↗</a>` : ''}</nav>`;
    root.innerHTML = head + body + foot;
    animate(root);
    window.VLC.say(ok ? 'Well done! Read the trick carefully. It works on many other problems too.' : 'Give it a real try first. Struggling for a bit is how your brain grows!', 7000);
  }

  function animate(root) {
    requestAnimationFrame(() => requestAnimationFrame(() => {
      root.querySelectorAll('.arc').forEach(a => { a.style.strokeDashoffset = a.dataset.full * (1 - a.dataset.frac); });
    }));
  }

  /* ---------- page entry and clicks ---------- */
  window.renderDsa = function (root, slug) {
    const me = current();
    const found = slug ? all().find(x => x.p.slug === slug) : null;
    window.renderDsa.rerender = () => window.renderDsa(root, slug);
    return found ? detail(root, found, me) : roadmap(root, me);
  };

  document.addEventListener('click', e => {
    const who = e.target.closest('[data-who]');
    if (who) { window.VLC.store.set('dsa:player', who.dataset.who); return window.renderDsa.rerender(); }
    const tick = e.target.closest('.tick');
    if (tick) {
      const me = current();
      const set = new Set(window.VLC.store.get(manualKey(me), []));
      const slug = tick.dataset.slug;
      const unlocking = !set.has(slug);
      if (set.has(slug)) set.delete(slug); else set.add(slug);
      window.VLC.store.set(manualKey(me), [...set]);
      window.renderDsa.rerender();
      if (unlocking && tick.classList.contains('big')) { window.VLC.confetti(); window.VLC.say('Unlocked! Read the trick, then try writing it again from memory.', 6000); }
    }
  });
})();
