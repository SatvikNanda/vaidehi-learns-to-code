(function () {
  'use strict';
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const app = $('#app');
  const STUDENT = 'Vaidehi';
  const LEVELS = ['Beginner', 'Intermediate', 'Advanced'];

  /* ---------- saved progress ---------- */
  const store = {
    get(k, d) { try { const v = localStorage.getItem('vlc:' + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem('vlc:' + k, JSON.stringify(v)); } catch (e) { /* private window */ } }
  };
  const scoreKey = (c, id) => `score:${c}:${id}`;
  const passed = (c, id) => store.get(scoreKey(c, id), -1) >= 7;

  /* ---------- text helpers ---------- */
  const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const inline = s => s.split(/(\{\{.*?\}\}(?!\}))/).map(p =>
    p.startsWith('{{') && p.endsWith('}}')
      ? `<code>${esc(p.slice(2, -2))}</code>`
      : esc(p).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
  ).join('');
  const prose = s => s.split(/\n\s*\n/).map(p => `<p>${inline(p).replace(/\n/g, '<br>')}</p>`).join('');

  const KEYWORDS = {
    python: 'False None True and as assert async await break class continue def del elif else except finally for from global if import in is lambda nonlocal not or pass raise return try while with yield match case',
    java: 'abstract boolean break byte case catch char class continue default do double else enum extends final finally float for if implements import instanceof int interface long new null package private protected public record return short static super switch this throw throws true false try var void while yield String'
  };
  function highlight(code, lang) {
    const kw = new Set(KEYWORDS[lang].split(' '));
    const comment = lang === 'python' ? '#[^\\n]*' : '\\/\\/[^\\n]*|\\/\\*[\\s\\S]*?\\*\\/';
    const re = new RegExp(`(${comment})|("""[\\s\\S]*?"""|"(?:\\\\.|[^"\\\\\\n])*"|'(?:\\\\.|[^'\\\\\\n])*')|\\b(\\d+(?:\\.\\d+)?)\\b|\\b([A-Za-z_]\\w*)\\b`, 'g');
    let out = '', last = 0, m;
    while ((m = re.exec(code))) {
      out += esc(code.slice(last, m.index));
      const cls = m[1] ? 'c' : m[2] ? 's' : m[3] ? 'n' : kw.has(m[4]) ? 'k' : '';
      out += cls ? `<span class="${cls}">${esc(m[0])}</span>` : esc(m[0]);
      last = re.lastIndex;
    }
    return out + esc(code.slice(last));
  }
  const codeBox = (code, lang) =>
    `<div class="code"><button type="button" class="copy">Copy</button><pre><code>${highlight(code, lang)}</code></pre></div>`;

  /* ---------- lesson blocks ---------- */
  const callout = (cls, icon, label, t) =>
    `<aside class="callout ${cls}"><div class="tag">${icon} ${inline(t.arg || label)}</div>${prose(t.parts[0])}</aside>`;

  const BLOCKS = {
    h2: t => `<h2>${inline(t.text)}</h2>`,
    h3: t => `<h3>${inline(t.text)}</h3>`,
    p: t => `<p>${inline(t.text)}</p>`,
    ul: t => `<ul>${t.items.map(i => `<li>${inline(i)}</li>`).join('')}</ul>`,
    ol: t => `<ol>${t.items.map(i => `<li>${inline(i)}</li>`).join('')}</ol>`,
    table: t => `<div class="scroll"><table><thead><tr>${t.rows[0].map(c => `<th>${inline(c)}</th>`).join('')}</tr></thead><tbody>${
      t.rows.slice(1).map(r => `<tr>${r.map(c => `<td>${inline(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`,
    analogy: t => callout('analogy', '🏠', 'Real-life picture', t),
    real: t => callout('real', '🌍', 'Where this is used in the real world', t),
    why: t => callout('why', '🎯', 'Why learn this?', t),
    tip: t => callout('tip', '💡', 'Tip', t),
    warn: t => callout('warn', '⚠️', 'Watch out', t),
    satvik: t => `<aside class="callout satvik"><div class="tag">🤖 Satvik says</div>${prose(t.parts[0])}</aside>`,

    code(t, lang) {
      const [code, out, input] = t.parts;
      return codeBox(code, lang) +
        (input ? `<div class="io in"><span>You type</span><pre>${esc(input)}</pre></div>` : '') +
        (out ? `<details class="io" open><summary>Output</summary><pre>${esc(out)}</pre></details>` : '');
    },
    riddle: t => `<div class="riddle"><div class="tag">🧩 ${inline(t.arg || 'Riddle time')}</div>${prose(t.parts[0])}
      <details><summary>Think first, then tap to reveal</summary>${prose(t.parts[1] || '')}</details></div>`,
    challenge: (t, lang) => `<div class="challenge"><div class="tag">🏋️ Your turn: ${inline(t.arg)}</div>${prose(t.parts[0])}
      ${t.parts[1] ? `<details><summary>Hint</summary>${prose(t.parts[1])}</details>` : ''}
      ${t.parts[2] ? `<details><summary>Show one solution</summary>${codeBox(t.parts[2], lang)}</details>` : ''}</div>`,
    trace(t, lang) {
      const code = t.parts[0].split('\n');
      const steps = t.parts[1].split('\n').filter(Boolean).map(s => {
        const [line, vars, out, note] = s.split(';;').map(x => (x || '').trim());
        return { line: +line, vars, out: out.replace(/\\n/g, '\n'), note };
      });
      return `<div class="trace" data-steps="${esc(JSON.stringify(steps))}">
        <div class="tag">🎬 Watch it run: ${inline(t.arg)}</div>
        <div class="trace-grid">
          <pre class="trace-code">${code.map(l => `<span class="ln">${highlight(l, lang) || ' '}</span>`).join('')}</pre>
          <div class="trace-side"><div class="label">Memory</div><div class="vars"></div>
          <div class="label">Screen</div><pre class="screen"></pre></div>
        </div>
        <p class="note"></p>
        <div class="controls"><button type="button" data-t="prev">◀ Back</button><span class="count"></span>
        <button type="button" data-t="next">Next step ▶</button></div></div>`;
    },
    boxes: t => `<figure class="visual"><figcaption>📦 ${inline(t.arg)}</figcaption><div class="boxes">${
      t.parts[0].split('\n').filter(Boolean).map(l => {
        const m = l.match(/^(.*?)\s=\s(.*?)(?:\s:\s(.*))?$/) || [null, l, '', ''];
        return `<div class="box"><div class="val">${esc(m[2])}</div><div class="nm">${esc(m[1])}</div>${m[3] ? `<div class="ty">${esc(m[3])}</div>` : ''}</div>`;
      }).join('')}</div></figure>`,
    array: t => `<figure class="visual"><figcaption>🚃 ${inline(t.arg)}</figcaption><div class="cells">${
      t.parts[0].split(',').map((v, i) => `<div class="cell"><div class="val">${esc(v.trim())}</div><div class="idx">${i}</div></div>`).join('')}</div></figure>`,
    flow: t => `<figure class="visual"><figcaption>🗺️ ${inline(t.arg)}</figcaption><div class="flow">${
      t.parts[0].split('\n').filter(Boolean).map(l => {
        if (!l.startsWith('? ')) return `<div class="node">${inline(l)}</div>`;
        const [q, yes, no] = l.slice(2).split(' | ');
        return `<div class="decide"><div class="node ask">${inline(q)}</div><div class="branches"><div class="node yes"><b>Yes</b>${inline(yes || '')}</div><div class="node no"><b>No</b>${inline(no || '')}</div></div></div>`;
      }).join('<div class="arrow">↓</div>')}</div></figure>`,
    cards: t => `<div class="cards">${t.parts[0].split('\n').filter(Boolean).map(l => {
      const [icon, title, ...rest] = l.split(' | ');
      return `<div class="card"><div class="big">${esc(icon)}</div><h4>${inline(title)}</h4><p>${inline(rest.join(' | '))}</p></div>`;
    }).join('')}</div>`
  };

  const renderLesson = (tokens, lang) => tokens.map(t => {
    if (!BLOCKS[t.type]) throw new Error('Unknown block: ' + t.type);
    return BLOCKS[t.type](t, lang);
  }).join('\n');

  /* ---------- robot ---------- */
  const robot = $('#robot');
  const bubble = $('.bubble', robot);
  let hideTimer;
  const CHEERS = [
    `You're doing great, ${STUDENT}! One small step at a time.`,
    `${STUDENT}, every programmer you admire once didn't know what a variable was.`,
    'Errors are not failures. They are the computer asking a question.',
    `Try typing the code yourself, ${STUDENT}. Fingers remember what eyes forget.`,
    'Stuck? Explain the problem out loud to me. It works surprisingly often.',
    'Take a sip of water. Brains need it more than computers do.',
    `Curious is better than perfect. Change a number and see what happens, ${STUDENT}!`,
    'If you can explain it simply, you have learned it.',
    `I'm a robot, and even I think you're persistent, ${STUDENT}.`
  ];
  const pick = a => a[Math.floor(Math.random() * a.length)];
  function say(msg, ms = 7000) {
    if (store.get('quiet', false)) return;
    $('p', bubble).textContent = msg;
    bubble.hidden = false;
    robot.classList.remove('hop');
    void robot.offsetWidth;
    robot.classList.add('hop');
    clearTimeout(hideTimer);
    hideTimer = setTimeout(() => (bubble.hidden = true), innerWidth < 620 ? Math.min(ms, 4000) : ms);
  }
  $('.bot', robot).addEventListener('click', () => { store.set('quiet', false); say(pick(CHEERS)); });
  $('.x', bubble).addEventListener('click', () => {
    bubble.hidden = true;
    store.set('quiet', true);
  });
  setInterval(() => { if (!document.hidden && bubble.hidden) say(pick(CHEERS)); }, 90000);

  let marks = new Set();
  let onChapter = false;
  window.addEventListener('scroll', () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    const pct = max > 0 ? scrollY / max : 0;
    $('#progressbar div').style.width = pct * 100 + '%';
    if (!onChapter) return;
    [[0.3, `Nice pace, ${STUDENT}! Have you tried the code above yet?`],
     [0.6, `More than halfway! You've got this, ${STUDENT}.`],
     [0.85, 'Quiz time is close. No pressure, wrong answers teach too!']].forEach(([at, msg]) => {
      if (pct > at && !marks.has(at)) { marks.add(at); say(msg); }
    });
  }, { passive: true });

  function confetti() {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    for (let i = 0; i < 90; i++) {
      const c = document.createElement('i');
      c.className = 'confetti';
      c.style.left = Math.random() * 100 + 'vw';
      c.style.background = `hsl(${Math.random() * 360} 85% 60%)`;
      c.style.animationDelay = Math.random() * 0.8 + 's';
      document.body.appendChild(c);
      setTimeout(() => c.remove(), 3800);
    }
  }

  /* ---------- quiz ---------- */
  const shuffle = a => {
    const b = [...a];
    for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; }
    return b;
  };
  function mountQuiz(host, questions, lang, key) {
    const best = store.get(key, -1);
    let answered = 0, right = 0;
    host.innerHTML = `<p class="best">${best >= 0 ? `Your best so far: <b>${best}/${questions.length}</b>` : 'Pick an answer to see instantly whether it is right and why.'}</p>` +
      questions.map((q, i) => `<div class="q" data-i="${i}"><p><b>Q${i + 1}.</b> ${inline(q.q)}</p>
        ${q.code ? codeBox(q.code, lang) : ''}
        <div class="opts">${shuffle(q.options).map(o => `<button type="button" class="opt" data-ok="${o.correct ? 1 : 0}">${esc(o.text.replace(/\{\{|\}\}(?!\})/g, ''))}</button>`).join('')}</div>
        <p class="why" hidden></p></div>`).join('') +
      `<div class="result" hidden></div>`;

    host.onclick = e => {
      if (e.target.closest('[data-retry]')) { mountQuiz(host, questions, lang, key); host.scrollIntoView(); return; }
      const b = e.target.closest('.opt');
      if (!b) return;
      const box = b.closest('.q');
      if (box.classList.contains('done')) return;
      box.classList.add('done');
      const ok = b.dataset.ok === '1';
      b.classList.add(ok ? 'good' : 'bad');
      $$('.opt', box).forEach(o => { o.disabled = true; if (o.dataset.ok === '1') o.classList.add('good'); });
      const why = $('.why', box);
      why.innerHTML = (ok ? '✅ Correct! ' : '❌ Not quite. ') + inline(questions[+box.dataset.i].why);
      why.hidden = false;
      answered++;
      if (ok) { right++; if (right % 3 === 0) say(`${right} correct already! Brilliant, ${STUDENT}!`, 4000); }
      else say(pick([`Good try, ${STUDENT}! Read the explanation, then it's yours forever.`, 'Oops! That one tricks many people.']), 4000);

      if (answered === questions.length) {
        const pct = right / questions.length;
        store.set(key, Math.max(right, store.get(key, 0)));
        const res = $('.result', host);
        res.innerHTML = `<h3>You scored ${right} / ${questions.length}</h3><p>${
          pct === 1 ? `PERFECT! ${STUDENT}, you are unstoppable. 🏆` : pct >= 0.7 ? `Passed! Great work, ${STUDENT}. 🌟` : `Revisit the notes and try again, ${STUDENT}. Second attempts are where learning sticks. 💪`
        }</p><button type="button" data-retry>Try again</button>`;
        res.hidden = false;
        if (pct >= 0.7) confetti();
        say(pct >= 0.7 ? `Woohoo ${STUDENT}!! I'm doing my happy robot dance! 🎉` : 'I believe in you. One more round?');
      }
    };
  }

  /* ---------- pages ---------- */
  function courseStats(c) {
    const ch = COURSES[c].chapters;
    const done = ch.filter(x => passed(c, x.id)).length;
    return { done, total: ch.length, pct: ch.length ? Math.round(done / ch.length * 100) : 0 };
  }

  function homePage() {
    const panel = (c, blurb) => {
      const s = courseStats(c);
      return `<a class="panel ${c}" href="#/${c}"><div class="big">${COURSES[c].icon}</div><h2>${COURSES[c].name}</h2><p>${blurb}</p>
        <div class="meter"><div style="width:${s.pct}%"></div></div><small>${s.done} of ${s.total} chapters passed</small><span class="go">Start learning →</span></a>`;
    };
    app.innerHTML = `
      <section class="hero"><h1>Hello, ${STUDENT}! 👋</h1><p class="sub">From “what is code?” to writing your own programs.</p></section>
      <section class="letter"><div class="tag">💌 A note for you</div><h2>${esc(WELCOME.title)}</h2>${WELCOME.paragraphs.map(p => `<p>${esc(p)}</p>`).join('')}</section>
      <h2 class="center">Choose your adventure</h2>
      <section class="panels">
        ${panel('python', 'Reads almost like English. A friendly first language used in AI, data, automation and web.')}
        ${panel('java', 'Strict, strong and everywhere: Android apps, banks and large company systems.')}
      </section>
      <h2>How to learn here</h2>
      ${BLOCKS.cards({ parts: ['📖 | Read | Short notes with pictures and real-life examples.\n🎬 | Watch | Step through code line by line.\n⌨️ | Type | Copy nothing at first. Type it, break it, fix it.\n🧩 | Think | Solve riddles and challenges before peeking.\n✅ | Test | 10 questions after each chapter, 50 at the end.'] })}`;
    say(`Hi ${STUDENT}! I'm Satvik, your robot study buddy. Pick Python or Java, and I'll be right here!`);
  }

  function coursePage(c) {
    const course = COURSES[c];
    const s = courseStats(c);
    app.innerHTML = `<section class="hero small"><h1>${course.icon} ${course.name} Course</h1>
      <p class="sub">${s.done} of ${s.total} chapters passed (score 7/10 or more to pass)</p><div class="meter"><div style="width:${s.pct}%"></div></div></section>
      ${LEVELS.map(level => {
        const list = course.chapters.filter(x => x.level === level);
        if (!list.length) return '';
        return `<h2 class="level ${level}">${level}</h2><div class="chapters">${list.map(x => {
          const n = course.chapters.indexOf(x) + 1;
          const sc = store.get(scoreKey(c, x.id), -1);
          return `<a class="chapter ${passed(c, x.id) ? 'passed' : ''}" href="#/${c}/${x.id}"><div class="big">${x.icon}</div>
            <div><small>Chapter ${n}</small><h3>${esc(x.title)}</h3><p>${esc(x.tagline)}</p>${sc >= 0 ? `<small class="score">Best quiz: ${sc}/10 ${sc >= 7 ? '✅' : ''}</small>` : ''}</div></a>`;
        }).join('')}</div>`;
      }).join('')}
      <a class="finalcard" href="#/${c}/final"><div class="big">🏆</div><div><h3>The Grand ${course.name} Challenge</h3><p>${course.final.length} questions from the whole course.</p></div></a>`;
    say(`${course.name} it is, ${STUDENT}! Go in order. Each chapter builds on the one before.`);
  }

  function chapterPage(c, ch) {
    const course = COURSES[c];
    const i = course.chapters.indexOf(ch);
    const prev = course.chapters[i - 1], next = course.chapters[i + 1];
    app.innerHTML = `<article class="lesson">
      <a class="back" href="#/${c}">← All ${course.name} chapters</a>
      <header><div class="big">${ch.icon}</div><small>${ch.level} · Chapter ${i + 1} of ${course.chapters.length}</small><h1>${esc(ch.title)}</h1><p class="sub">${esc(ch.tagline)}</p></header>
      ${renderLesson(ch.lesson, c)}
      <section id="quiz-section"><h2>📝 Chapter quiz: ${ch.quiz.length} questions</h2><div id="quiz"></div></section>
      <nav class="pager">${prev ? `<a href="#/${c}/${prev.id}">← ${esc(prev.title)}</a>` : '<span></span>'}
      ${next ? `<a href="#/${c}/${next.id}">${esc(next.title)} →</a>` : `<a href="#/${c}/final">Grand Challenge 🏆</a>`}</nav></article>`;
    mountQuiz($('#quiz'), ch.quiz, c, scoreKey(c, ch.id));
    $$('.trace').forEach(mountTrace);
    onChapter = true;
    say(`New chapter: ${ch.title}. Let's go, ${STUDENT}!`);
  }

  function finalPage(c) {
    const course = COURSES[c];
    app.innerHTML = `<article class="lesson"><a class="back" href="#/${c}">← All ${course.name} chapters</a>
      <header><div class="big">🏆</div><h1>The Grand ${course.name} Challenge</h1><p class="sub">${course.final.length} questions. Breathe, read carefully, and enjoy it.</p></header>
      <div id="quiz"></div></article>`;
    mountQuiz($('#quiz'), course.final, c, `final:${c}`);
    say(`The big one! Remember how far you've come, ${STUDENT}.`);
  }

  function mountTrace(el) {
    const steps = JSON.parse(el.dataset.steps);
    let at = 0;
    const show = () => {
      const s = steps[at];
      $$('.ln', el).forEach((l, i) => l.classList.toggle('on', i + 1 === s.line));
      $('.vars', el).innerHTML = s.vars
        ? s.vars.split(' ~ ').map(v => `<span class="var">${esc(v)}</span>`).join('')
        : '<em>empty</em>';
      $('.screen', el).textContent = steps.slice(0, at + 1).map(x => x.out).filter(Boolean).join('\n');
      $('.note', el).innerHTML = inline(s.note || '');
      $('.count', el).textContent = `Step ${at + 1} / ${steps.length}`;
      $('[data-t=prev]', el).disabled = at === 0;
      $('[data-t=next]', el).textContent = at === steps.length - 1 ? '↻ Restart' : 'Next step ▶';
    };
    el.addEventListener('click', e => {
      const b = e.target.closest('[data-t]');
      if (!b) return;
      at = b.dataset.t === 'prev' ? Math.max(0, at - 1) : (at + 1) % steps.length;
      show();
    });
    show();
  }

  window.VLC = { updateBtn: () => `<p class="updrow"><a class="updbtn" target="_blank" rel="noopener" href="https://github.com/SatvikNanda/vaidehi-learns-to-code/actions/workflows/update-leetcode.yml">🔄 Update now</a><small>Updates by itself every 3 hours. To update right now: Update now, then Run workflow, and refresh the site in about a minute.</small></p>`, codeBox, esc, say, store, confetti, STUDENT };

  /* ---------- router ---------- */
  function route() {
    const [c, id] = location.hash.replace(/^#\/?/, '').split('/');
    marks = new Set();
    onChapter = false;
    $$('[data-nav]').forEach(a => a.classList.toggle('active', a.dataset.nav === c));
    scrollTo(0, 0);
    document.body.classList.toggle('wide', c === 'leetcode');
    if (c === 'leetcode') return renderLeetCode(app, say, STUDENT);
    if (c === 'dsa') return renderDsa(app, id);
    const course = Object.prototype.hasOwnProperty.call(COURSES, c) ? COURSES[c] : null;
    if (!course) return homePage();
    if (id === 'final') return finalPage(c);
    const ch = course.chapters.find(x => x.id === id);
    return ch ? chapterPage(c, ch) : coursePage(c);
  }

  document.addEventListener('click', e => {
    const b = e.target.closest('.copy');
    if (!b || !navigator.clipboard) return;
    navigator.clipboard.writeText(b.parentElement.querySelector('code').textContent).then(() => {
      b.textContent = 'Copied!';
      setTimeout(() => (b.textContent = 'Copy'), 1500);
    });
  });

  const setTheme = t => (document.documentElement.dataset.theme = t);
  setTheme(store.get('theme', matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
  $('#theme').addEventListener('click', () => {
    const t = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    setTheme(t);
    store.set('theme', t);
  });

  /* Load every chapter file listed in content/manifest.js, in order, then start. */
  let pending = CONTENT_FILES.length;
  CONTENT_FILES.forEach(f => {
    const s = document.createElement('script');
    s.src = 'content/' + f + '.js?v=8';
    s.async = false;
    s.onload = s.onerror = () => {
      if (--pending === 0) unlock(() => { window.addEventListener('hashchange', route); route(); });
    };
    document.body.appendChild(s);
  });
})();
