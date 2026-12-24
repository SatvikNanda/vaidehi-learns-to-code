/* The LeetCode Arena page. Reads window.LEETCODE (made by tools/leetcode.js) and draws it. */
(function () {
  'use strict';
  const DAY = 86400;
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const fmt = n => Number(n).toLocaleString('en-US');

  const MILESTONES = [10, 25, 50, 100, 150, 250, 400, 500, 750, 1000, 1500, 2000];
  const nextGoal = n => MILESTONES.find(m => m > n) || Math.ceil((n + 1) / 500) * 500;
  const LEVELS = [[0, 'Newbie', '🥚'], [50, 'Rookie', '🐣'], [150, 'Coder', '💻'], [400, 'Hacker', '⚡'], [800, 'Wizard', '🧙'], [1500, 'Legend', '🐉'], [3000, 'Grandmaster', '👑']];
  const RADAR = [['array', 'Arrays'], ['string', 'Strings'], ['hash-table', 'Hashing'], ['binary-search', 'Binary Search'], ['tree', 'Trees'], ['graph', 'Graphs'], ['dynamic-programming', 'DP'], ['math', 'Math']];
  const TOPICS = [
    ['array', '📚', 'Arrays'], ['string', '🔤', 'Strings'], ['hash-table', '🗝️', 'Hash Table'], ['two-pointers', '👆', 'Two Pointers'],
    ['sliding-window', '🪟', 'Sliding Window'], ['stack', '🥞', 'Stack'], ['queue', '🚶', 'Queue'], ['linked-list', '🔗', 'Linked List'],
    ['binary-search', '🔍', 'Binary Search'], ['sorting', '📶', 'Sorting'], ['prefix-sum', '📈', 'Prefix Sum'], ['matrix', '🔲', 'Matrix'],
    ['tree', '🌳', 'Trees'], ['binary-search-tree', '🌲', 'BST'], ['heap-priority-queue', '⛰️', 'Heap'], ['graph', '🕸️', 'Graphs'],
    ['depth-first-search', '🧭', 'DFS'], ['breadth-first-search', '🌊', 'BFS'], ['backtracking', '↩️', 'Backtracking'], ['recursion', '🔁', 'Recursion'],
    ['dynamic-programming', '🧩', 'Dynamic Prog.'], ['greedy', '🍬', 'Greedy'], ['math', '➕', 'Math'], ['bit-manipulation', '💡', 'Bit Tricks'],
    ['trie', '🔡', 'Trie'], ['union-find', '🤝', 'Union Find'], ['monotonic-stack', '📉', 'Mono Stack'], ['divide-and-conquer', '✂️', 'Divide & Conquer']
  ];
  const CORE = new Set(TOPICS.map(t => t[0]));

  const total = p => p.solved.easy + p.solved.medium + p.solved.hard;
  const xpOf = p => p.solved.easy * 10 + p.solved.medium * 25 + p.solved.hard * 60;

  function level(xp) {
    let i = 0;
    LEVELS.forEach((l, k) => { if (xp >= l[0]) i = k; });
    const next = LEVELS[i + 1];
    return { name: LEVELS[i][1], icon: LEVELS[i][2], next: next ? next[1] : null, need: next ? next[0] : xp, from: LEVELS[i][0], pct: next ? (xp - LEVELS[i][0]) / (next[0] - LEVELS[i][0]) : 1 };
  }

  function activity(p, today) {
    const counts = new Map();
    Object.keys(p.calendar || {}).forEach(ts => {
      const d = Math.floor(Number(ts) / DAY);
      counts.set(d, (counts.get(d) || 0) + Number(p.calendar[ts]));
    });
    const has = d => (counts.get(d) || 0) > 0;
    let current = 0;
    for (let d = has(today) ? today : today - 1; has(d); d--) current++;
    let best = 0, run = 0, prev = null;
    [...counts.keys()].sort((a, b) => a - b).forEach(d => {
      run = prev !== null && d === prev + 1 ? run + 1 : 1;
      best = Math.max(best, run);
      prev = d;
    });
    return { counts, current, best, days: counts.size };
  }

  /* ---------- pictures ---------- */
  function rings(p) {
    const defs = [['Easy', 'easy', 88, p.solved.easy], ['Medium', 'med', 70, p.solved.medium], ['Hard', 'hard', 52, p.solved.hard]];
    const circles = defs.map(([, cls, r, n]) => {
      const c = 2 * Math.PI * r;
      const frac = Math.min(1, n / nextGoal(n));
      return `<circle class="track" cx="100" cy="100" r="${r}"/>
        <circle class="arc ${cls}" cx="100" cy="100" r="${r}" stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${c.toFixed(1)}" data-full="${c.toFixed(1)}" data-frac="${n ? frac : 0}" transform="rotate(-90 100 100)"/>`;
    }).join('');
    const legend = defs.map(([name, cls, , n]) =>
      `<li><i class="dot ${cls}"></i><b>${name}</b><span>${fmt(n)}</span><small>next goal ${nextGoal(n)}</small></li>`).join('');
    return `<div class="rings"><svg viewBox="0 0 200 200" role="img" aria-label="${total(p)} problems solved">${circles}
      <text x="100" y="104" text-anchor="middle" class="big-num" data-count="${total(p)}">0</text>
      <text x="100" y="126" text-anchor="middle" class="small-lbl">solved</text></svg><ul class="legend">${legend}</ul></div>`;
  }

  function radar(p) {
    const byslug = new Map((p.tags || []).map(t => [t.slug, t.solved]));
    const vals = RADAR.map(([s]) => byslug.get(s) || 0);
    const max = Math.max(5, ...vals);
    const R = 88, cx = 180, cy = 120, n = RADAR.length;
    const pt = (i, f) => [cx + Math.sin(i * 2 * Math.PI / n) * R * f, cy - Math.cos(i * 2 * Math.PI / n) * R * f];
    const poly = f => RADAR.map((_, i) => pt(i, f).map(v => v.toFixed(1)).join(',')).join(' ');
    const grid = [0.25, 0.5, 0.75, 1].map(f => `<polygon points="${poly(f)}" class="rgrid"/>`).join('');
    const spokes = RADAR.map((_, i) => { const [x, y] = pt(i, 1); return `<line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" class="rgrid"/>`; }).join('');
    const shape = vals.map((v, i) => pt(i, v / max).map(x => x.toFixed(1)).join(',')).join(' ');
    const dots = vals.map((v, i) => { const [x, y] = pt(i, v / max); return v ? `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4" class="rdot"/>` : ''; }).join('');
    const labels = RADAR.map(([, name], i) => {
      const [x, y] = pt(i, 1.2);
      const a = x < cx - 6 ? 'end' : x > cx + 6 ? 'start' : 'middle';
      return `<text x="${x.toFixed(1)}" y="${(y + 4).toFixed(1)}" text-anchor="${a}" class="rlbl">${name}${vals[i] ? ' · ' + vals[i] : ''}</text>`;
    }).join('');
    return `<svg class="radar" viewBox="0 0 360 245" role="img" aria-label="Topic radar">${grid}${spokes}
      <polygon points="${shape}" class="rshape" style="transform-origin:${cx}px ${cy}px"/>${dots}${labels}</svg>`;
  }

  function heatmap(act, today) {
    const dow = (today + 4) % 7;
    const start = today - dow - 52 * 7;
    const step = 14, left = 26;
    let cells = '', months = '', lastMonth = -1;
    const names = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    for (let c = 0; c < 53; c++) {
      const mo = new Date((start + c * 7) * DAY * 1000).getUTCMonth();
      if (mo !== lastMonth) { months += `<text x="${left + c * step}" y="9" class="mlbl">${names[mo]}</text>`; lastMonth = mo; }
      for (let r = 0; r < 7; r++) {
        const d = start + c * 7 + r;
        if (d > today) continue;
        const n = act.counts.get(d) || 0;
        const lv = n === 0 ? 0 : n < 2 ? 1 : n < 4 ? 2 : n < 7 ? 3 : 4;
        const when = new Date(d * DAY * 1000).toISOString().slice(0, 10);
        cells += `<rect x="${left + c * step}" y="${16 + r * step}" width="11" height="11" rx="3" class="l${lv}" style="animation-delay:${c * 14}ms"><title>${when}: ${n} submission${n === 1 ? '' : 's'}</title></rect>`;
      }
    }
    const day = (r, t) => `<text x="0" y="${26 + r * step}" class="mlbl">${t}</text>`;
    return `<div class="scrollx"><svg class="hm" width="${left + 53 * step}" height="${16 + 7 * step}" role="img" aria-label="Submission calendar">${months}${day(1, 'M')}${day(3, 'W')}${day(5, 'F')}${cells}</svg></div>`;
  }

  function weekBars(act, today) {
    const weeks = new Array(12).fill(0);
    act.counts.forEach((n, d) => { const w = Math.floor((today - d) / 7); if (w >= 0 && w < 12) weeks[11 - w] += n; });
    const max = Math.max(4, ...weeks);
    const bars = weeks.map((n, i) => {
      const h = Math.max(n ? 6 : 3, n / max * 70);
      return `<rect x="${8 + i * 24}" y="${84 - h}" width="16" height="${h.toFixed(1)}" rx="4" class="bar${n ? ' on' : ''}" style="animation-delay:${i * 50}ms"><title>${n} submissions</title></rect>${n ? `<text x="${16 + i * 24}" y="${79 - h}" text-anchor="middle" class="mlbl">${n}</text>` : ''}`;
    }).join('');
    return `<svg viewBox="0 0 296 96" class="bars" role="img" aria-label="Submissions per week">${bars}<text x="8" y="94" class="mlbl">12 weeks ago</text><text x="288" y="94" text-anchor="end" class="mlbl">this week</text></svg>`;
  }

  function growth(p) {
    const h = (p.history || []).map(x => ({ d: x.d, n: x.e + x.m + x.h }));
    if (h.length < 2) return `<p class="empty">The growth line appears after the numbers have been updated on two different days.</p>`;
    const max = Math.max(5, ...h.map(x => x.n));
    const X = i => 12 + i * (276 / (h.length - 1));
    const Y = n => 80 - n / max * 66;
    const pts = h.map((x, i) => `${X(i).toFixed(1)},${Y(x.n).toFixed(1)}`).join(' ');
    return `<svg viewBox="0 0 300 100" class="line" role="img" aria-label="Problems solved over time">
      <polygon points="12,80 ${pts} ${X(h.length - 1).toFixed(1)},80" class="area"/><polyline points="${pts}" class="stroke"/>
      <text x="12" y="96" class="mlbl">${esc(h[0].d)}</text><text x="288" y="96" text-anchor="end" class="mlbl">${esc(h[h.length - 1].d)} · ${h[h.length - 1].n}</text></svg>`;
  }

  function topicMap(p) {
    const byslug = new Map((p.tags || []).map(t => [t.slug, t.solved]));
    const tiles = TOPICS.map(([slug, icon, name]) => {
      const n = byslug.get(slug) || 0;
      return `<div class="tile${n ? ' lit' : ''}" title="${esc(name)}: ${n}"><span>${icon}</span><b>${esc(name)}</b><em>${n ? n : '🔒'}</em></div>`;
    }).join('');
    const others = (p.tags || []).filter(t => !CORE.has(t.slug) && t.solved > 0).slice(0, 14)
      .map(t => `<span class="chip">${esc(t.name)} <b>${t.solved}</b></span>`).join('');
    return `<div class="tiles">${tiles}</div>${others ? `<div class="chips">${others}</div>` : ''}`;
  }

  function badges(p, act) {
    const topics = (p.tags || []).filter(t => t.solved > 0).length;
    const t = total(p);
    const list = [
      ['🌱', 'First solve', t >= 1], ['🔟', '10 solved', t >= 10], ['🏅', '50 solved', t >= 50], ['💯', '100 solved', t >= 100],
      ['🔥', '3-day streak', act.best >= 3], ['🚀', '7-day streak', act.best >= 7], ['🧠', 'First Medium', p.solved.medium >= 1],
      ['🐉', 'First Hard', p.solved.hard >= 1], ['🎯', '5 topics', topics >= 5], ['🌈', 'All 3 levels', p.solved.easy && p.solved.medium && p.solved.hard]
    ];
    return `<div class="badges">${list.map(([i, n, on]) => `<div class="badge${on ? ' on' : ''}" title="${n}"><span>${on ? i : '🔒'}</span><small>${n}</small></div>`).join('')}</div>`;
  }

  function recent(p) {
    if (!(p.recent || []).length) return `<p class="empty">No solves yet. Your first accepted problem will show up here. 🌟</p>`;
    return `<ul class="recent">${p.recent.slice(0, 8).map(r =>
      `<li><a href="https://leetcode.com/problems/${encodeURIComponent(r.slug)}/" target="_blank" rel="noopener">${esc(r.title)}</a><small>${new Date(r.ts * 1000).toLocaleDateString(undefined, { day: 'numeric', month: 'short' })}</small></li>`).join('')}</ul>`;
  }

  /* ---------- cards ---------- */
  function playerCard(p, today) {
    const act = activity(p, today);
    const lv = level(xpOf(p));
    const xp = xpOf(p);
    const acc = p.submissions.total ? Math.round(p.submissions.accepted / p.submissions.total * 100) + '%' : '—';
    const rank = total(p) ? '#' + fmt(p.ranking) : '—';
    const stats = [['🔥', act.current, 'day streak'], ['🏆', act.best, 'best streak'], ['📅', act.days, 'active days'], ['🎯', acc, 'accepted']]
      .map(([i, v, l]) => `<div class="stat"><span>${i}</span><b>${v}</b><small>${l}</small></div>`).join('');
    return `<article class="pcard p${p.slot}">
      <header class="phead">
        <img src="${esc(p.avatar)}" alt="" width="64" height="64" referrerpolicy="no-referrer">
        <div><h2><a href="https://leetcode.com/u/${encodeURIComponent(p.username)}/" target="_blank" rel="noopener">${esc(p.name || p.username)}</a></h2>
          <div class="lvl">${lv.icon} <b>${lv.name}</b> <small>· rank ${rank}</small></div></div>
      </header>
      <div class="xp"><div class="xpbar"><div style="width:${Math.round(lv.pct * 100)}%"></div></div>
        <small>${fmt(xp)} XP${lv.next ? ` · ${fmt(lv.need - xp)} XP to ${lv.next}` : ' · max level!'}</small></div>
      ${rings(p)}
      <div class="stats">${stats}</div>
      <h3>🧭 Topic shape</h3>${radar(p)}
      <h3>🗺️ Topic map <small>(lights up when you solve one)</small></h3>${topicMap(p)}
      <h3>📅 The last year</h3>${heatmap(act, today)}
      <h3>📊 Last 12 weeks</h3>${weekBars(act, today)}
      <h3>📈 Problems solved over time</h3>${growth(p)}
      <h3>🏅 Achievements</h3>${badges(p, act)}
      <h3>🆕 Latest solves</h3>${recent(p)}
    </article>`;
  }

  function emptyCard(p) {
    if (p.error) return `<article class="pcard p${p.slot} waiting"><div class="big">⚠️</div><h2>${esc(p.name || p.username)}</h2><p>${esc(p.error)}</p><p class="empty">Check the spelling, and that the LeetCode profile is public.</p></article>`;
    return `<article class="pcard p${p.slot} waiting"><div class="big floaty">🤖</div><h2>Player ${p.slot}</h2><p>This spot is waiting for a challenger.</p>
      <p class="empty">Add their LeetCode username to <code>tools/leetcode-users.json</code> and update the numbers.</p></article>`;
  }

  function versus(a, b) {
    const x = total(a), y = total(b), s = x + y;
    const pa = s ? Math.round(x / s * 100) : 50;
    const lead = x === y ? (s ? 'Dead level!' : 'The race has not started yet.') : `${esc(x > y ? (a.name || a.username) : (b.name || b.username))} leads by ${Math.abs(x - y)}`;
    return `<section class="vs"><div class="vsrow"><b>${esc(a.name || a.username)} <span>${x}</span></b><em>VS</em><b><span>${y}</span> ${esc(b.name || b.username)}</b></div>
      <div class="vsbar"><div class="l" style="width:${pa}%"></div><div class="r" style="width:${100 - pa}%"></div></div><p class="center sub">${lead}</p></section>`;
  }

  /* ---------- page ---------- */
  window.renderLeetCode = function (root, say, student) {
    const data = window.LEETCODE;
    if (!data) {
      root.innerHTML = '<section class="hero small"><h1>🏆 LeetCode Arena</h1><p class="sub">The numbers have not been downloaded yet. Run <code>node tools/leetcode.js</code> once.</p></section>';
      return;
    }
    const today = Math.floor(Date.now() / 1000 / DAY);
    const ready = data.players.filter(p => p.solved);
    const both = data.players.length > 1 && data.players.slice(0, 2).every(p => p.solved);
    root.innerHTML = `<section class="hero arena"><div class="tag">⚔️ Practice together</div><h1>🏆 LeetCode Arena</h1>
        <p class="sub">Every problem solved makes your brain a little stronger. Updated ${new Date(data.updated).toLocaleString(undefined, { day: 'numeric', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit' })}.</p>${window.VLC.updateBtn()}</section>
      ${both ? versus(data.players[0], data.players[1]) : ''}
      <section class="arena-grid">${data.players.map(p => p.solved ? playerCard(p, today) : emptyCard(p)).join('')}</section>
      <p class="center sub">Numbers come from public LeetCode profiles. Code and time complexity are not public, so they are not shown here.</p>`;

    /* animate: rings fill, numbers count up */
    requestAnimationFrame(() => requestAnimationFrame(() => {
      root.querySelectorAll('.arc').forEach(a => { a.style.strokeDashoffset = a.dataset.full * (1 - a.dataset.frac); });
      root.querySelectorAll('[data-count]').forEach(el => {
        const goal = Number(el.dataset.count);
        if (!goal || matchMedia('(prefers-reduced-motion: reduce)').matches) { el.textContent = goal; return; }
        const t0 = performance.now();
        const tick = now => {
          const k = Math.min(1, (now - t0) / 1100);
          el.textContent = Math.round(goal * (1 - Math.pow(1 - k, 3)));
          if (k < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      });
      root.querySelectorAll('.scrollx').forEach(s => { s.scrollLeft = s.scrollWidth; });
    }));

    const everyone = ready.reduce((n, p) => n + total(p), 0);
    say(everyone === 0
      ? `Day one, ${student}! The first problem is the hardest. Try “Two Sum”, then watch this page light up!`
      : `Look at those rings fill up! Every solved problem makes you faster at thinking, ${student}!`, 9000);
  };
})();
