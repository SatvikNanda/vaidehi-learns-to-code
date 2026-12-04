/*
 * Checks the course content:  node tools/verify.js [filter]
 *  - every chapter has 10 quiz questions with exactly one right answer
 *  - runs every lesson example that shows an output, every challenge solution
 *    and every "Q>" output question, and compares with what the site claims
 */
const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawnSync } = require('child_process');
const { COURSES, addChapter, addFinal } = require('../js/core.js');

const content = path.join(__dirname, '..', 'content');
global.window = global;
Object.assign(global, { addChapter, addFinal });
require(path.join(content, 'manifest.js'));

const filter = process.argv[2] || '';
const problems = [];
let ran = 0;

global.CONTENT_FILES.filter(f => f.includes(filter)).forEach(f => {
  try { require(path.join(content, f + '.js')); }
  catch (e) { problems.push(`${f}: ${e.message}`); }
});

function run(lang, code, input) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'vlc-'));
  const opts = { cwd: dir, input: input ? input + '\n' : '', encoding: 'utf8', timeout: 30000,
    env: { ...process.env, PYTHONIOENCODING: 'utf-8' } };
  let r;
  if (lang === 'python') {
    fs.writeFileSync(path.join(dir, 'main.py'), code);
    r = spawnSync('python', ['main.py'], opts);
  } else {
    let src = code;
    if (!/^\s*(public\s+|final\s+|abstract\s+)?(class|interface|record|enum)\s/m.test(src)) {
      const imports = src.split('\n').filter(l => l.startsWith('import ')).join('\n');
      const body = src.split('\n').filter(l => !l.startsWith('import ')).join('\n');
      src = `import java.util.*;\n${imports}\npublic class Main {\n  public static void main(String[] args) throws Exception {\n${body}\n  }\n}\n`;
    }
    // The class holding main() must come first for single-file launching.
    const mainAt = src.search(/^(public\s+)?class\s+\w+[^{]*\{(?:(?!^\})[\s\S])*?static\s+void\s+main/m);
    if (mainAt > 0) {
      const head = src.match(/^(?:import .*\n|\s*\n)*/)[0];
      const rest = src.slice(head.length);
      const start = mainAt - head.length;
      const end = rest.indexOf('\n}', start) + 2;
      src = head + rest.slice(start, end) + '\n' + rest.slice(0, start) + rest.slice(end);
    }
    fs.writeFileSync(path.join(dir, 'Main.java'), src);
    r = spawnSync('java', ['-Dstdout.encoding=UTF-8', '-Dfile.encoding=UTF-8', 'Main.java'], opts);
  }
  fs.rmSync(dir, { recursive: true, force: true });
  ran++;
  return r;
}

const norm = s => s.replace(/\r/g, '').split('\n').map(l => l.trimEnd()).join('\n').trim();

function check(lang, where, code, expected, input) {
  const r = run(lang, code, input);
  if (r.status !== 0) problems.push(`${where}: did not run\n${(r.stderr || String(r.error)).slice(0, 600)}\n--- code ---\n${code}`);
  else if (expected !== null && norm(r.stdout) !== norm(expected)) {
    problems.push(`${where}: output differs\n--- claimed ---\n${expected}\n--- real ---\n${r.stdout}`);
  }
}

function checkQuiz(lang, where, qs) {
  qs.forEach((q, i) => {
    const at = `${where} Q${i + 1}`;
    if (q.options.filter(o => o.correct).length !== 1) problems.push(`${at}: needs exactly one right option`);
    if (q.options.length < 3) problems.push(`${at}: too few options`);
    if (new Set(q.options.map(o => o.text)).size !== q.options.length) problems.push(`${at}: duplicate options`);
    if (!q.why) problems.push(`${at}: no explanation`);
    if (q.isOutput) check(lang, at, q.code, q.options.find(o => o.correct)?.text ?? '', '');
  });
}

for (const [lang, course] of Object.entries(COURSES)) {
  const ids = new Set();
  course.chapters.forEach(ch => {
    const where = `${lang}/${ch.id}`;
    if (ids.has(ch.id)) problems.push(`${where}: duplicate id`);
    ids.add(ch.id);
    if (!['Beginner', 'Intermediate', 'Advanced'].includes(ch.level)) problems.push(`${where}: bad level`);
    if (ch.quiz.length !== 10) problems.push(`${where}: has ${ch.quiz.length} questions`);
    ch.lesson.forEach((t, i) => {
      if (t.type === 'code' && t.arg !== 'norun' && t.parts[1]) check(lang, `${where} block ${i}`, t.parts[0], t.parts[1], t.parts[2]);
      if (t.type === 'challenge' && t.parts[2] && t.arg && !/input\(|Scanner/.test(t.parts[2])) check(lang, `${where} challenge "${t.arg}"`, t.parts[2], null, '');
      if (t.type === 'trace') {
        const shown = t.parts[1].split('\n').map(s => (s.split(';;')[2] || '').trim()).filter(Boolean).join('\n').replace(/\\n/g, '\n');
        check(lang, `${where} trace "${t.arg}"`, t.parts[0], shown, '');
      }
    });
    checkQuiz(lang, where, ch.quiz);
  });
  if (!filter && course.final.length !== 50) problems.push(`${lang} final: has ${course.final.length} questions`);
  checkQuiz(lang, `${lang}/final`, course.final);
  console.log(`${lang}: ${course.chapters.length} chapters, ${course.chapters.reduce((n, c) => n + c.quiz.length, 0)} chapter questions, ${course.final.length} final`);
}

console.log(`ran ${ran} programs`);
if (problems.length) {
  console.log(`\n${problems.length} problem(s):\n\n` + problems.join('\n\n'));
  process.exit(1);
}
console.log('all checks passed');
