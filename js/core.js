/* Lesson registry and parser. Shared by the website and tools/verify.js. */
(function (root) {
  const COURSES = {
    python: { name: 'Python', icon: '🐍', chapters: [], final: [] },
    java: { name: 'Java', icon: '☕', chapters: [], final: [] }
  };

  const lines = s => s.replace(/\r/g, '').split('\n');

  /* Split a block body on lines that are exactly "===". */
  function parts(body) {
    const out = [[]];
    body.forEach(l => (l.trim() === '===' ? out.push([]) : out[out.length - 1].push(l)));
    return out.map(p => p.join('\n').replace(/^\n+|\s+$/g, ''));
  }

  /* Lesson text -> list of tokens. */
  function parseLesson(text) {
    const src = lines(text);
    const tokens = [];
    let i = 0;
    while (i < src.length) {
      const line = src[i];
      const open = line.match(/^:::(\w+)\s*(.*)$/);
      if (open) {
        const body = [];
        i++;
        while (i < src.length && src[i].trim() !== ':::') body.push(src[i++]);
        if (i >= src.length) throw new Error('Unclosed block ' + line);
        i++;
        tokens.push({ type: open[1], arg: open[2].trim(), parts: parts(body) });
      } else if (/^###? /.test(line)) {
        tokens.push({ type: line.startsWith('### ') ? 'h3' : 'h2', text: line.replace(/^#+ /, '') });
        i++;
      } else if (/^\|/.test(line)) {
        const rows = [];
        while (i < src.length && /^\|/.test(src[i])) {
          rows.push(src[i++].replace(/^\||\|\s*$/g, '').split(' | ').map(c => c.trim()));
        }
        tokens.push({ type: 'table', rows });
      } else if (/^(- |\d+\. )/.test(line)) {
        const ordered = /^\d/.test(line);
        const items = [];
        while (i < src.length && /^(- |\d+\. )/.test(src[i])) items.push(src[i++].replace(/^(- |\d+\. )/, ''));
        tokens.push({ type: ordered ? 'ol' : 'ul', items });
      } else if (!line.trim()) {
        i++;
      } else {
        const para = [];
        while (i < src.length && src[i].trim() && !/^(:::|##|\||- |\d+\. )/.test(src[i])) para.push(src[i++]);
        if (!para.length) para.push(src[i++]);
        tokens.push({ type: 'p', text: para.join(' ') });
      }
    }
    return tokens;
  }

  /*
   * Q  question           Q> question whose answer is the program output
   * |  code line
   * +  right option       -  wrong option      !  explanation
   * "\n" inside an option means a new line of output.
   */
  function parseQuiz(text) {
    const qs = [];
    let q = null;
    lines(text).forEach(l => {
      if (/^Q>? /.test(l)) {
        q = { q: l.replace(/^Q>? /, ''), isOutput: l.startsWith('Q>'), code: [], options: [], why: '' };
        qs.push(q);
      } else if (!q || !l.trim()) {
        return;
      } else if (l[0] === '|') {
        q.code.push(l.slice(2));
      } else if (l.startsWith('+ ') || l.startsWith('- ')) {
        q.options.push({ text: l.slice(2).replace(/\\n/g, '\n'), correct: l[0] === '+' });
      } else if (l.startsWith('! ')) {
        q.why = l.slice(2);
      } else {
        throw new Error('Bad quiz line: ' + l);
      }
    });
    qs.forEach(x => (x.code = x.code.join('\n')));
    return qs;
  }

  /* First line: @ id | level | icon | title | tagline. Quiz follows a line "@quiz". */
  function addChapter(course, source) {
    const all = lines(source.replace(/^\s+/, ''));
    const [id, level, icon, title, tagline] = all[0].replace(/^@\s*/, '').split('|').map(s => s.trim());
    const at = all.findIndex(l => l.trim() === '@quiz');
    COURSES[course].chapters.push({
      id, level, icon, title, tagline,
      lesson: parseLesson(all.slice(1, at).join('\n')),
      quiz: parseQuiz(all.slice(at + 1).join('\n'))
    });
  }

  function addFinal(course, source) {
    COURSES[course].final.push(...parseQuiz(source));
  }

  Object.assign(root, { COURSES, addChapter, addFinal });
  if (typeof module !== 'undefined') module.exports = { COURSES, addChapter, addFinal };
})(typeof window !== 'undefined' ? window : globalThis);
