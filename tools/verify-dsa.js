/* Checks the DSA roadmap: every problem has all its fields, and every Java solution
   compiles and passes its own sample tests.
   Run:  node tools/verify-dsa.js [text to filter by slug or stage]
   Needs a JDK (Java 11 or newer). */
'use strict';
const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFile } = require('child_process');

const dir = path.join(__dirname, '..', 'content', 'dsa');
const stages = [];
global.addDsa = s => stages.push(s);
fs.readdirSync(dir).filter(f => f.endsWith('.js')).sort().forEach(f => {
  new Function(fs.readFileSync(path.join(dir, f), 'utf8'))();
});

const FIELDS = ['n', 'slug', 'title', 'diff', 'ask', 'example', 'hint', 'concept', 'trick', 'time', 'space', 'java', 'test'];
const HELPERS = String.raw`
class ListNode { int val; ListNode next; ListNode() {} ListNode(int v) { val = v; } ListNode(int v, ListNode n) { val = v; next = n; } }
class TreeNode { int val; TreeNode left, right; TreeNode() {} TreeNode(int v) { val = v; } TreeNode(int v, TreeNode l, TreeNode r) { val = v; left = l; right = r; } }
public class Main {
  static void check(boolean ok, String msg) { if (!ok) throw new AssertionError(msg); }
  static ListNode L(int... v) { ListNode d = new ListNode(), t = d; for (int x : v) { t.next = new ListNode(x); t = t.next; } return d.next; }
  static int[] A(ListNode h) { List<Integer> o = new ArrayList<>(); while (h != null) { o.add(h.val); h = h.next; } return o.stream().mapToInt(i -> i).toArray(); }
  static TreeNode T(Integer... v) {
    if (v.length == 0 || v[0] == null) return null;
    TreeNode root = new TreeNode(v[0]); Queue<TreeNode> q = new ArrayDeque<>(); q.add(root); int i = 1;
    while (!q.isEmpty() && i < v.length) {
      TreeNode n = q.poll();
      if (i < v.length && v[i] != null) { n.left = new TreeNode(v[i]); q.add(n.left); } i++;
      if (i < v.length && v[i] != null) { n.right = new TreeNode(v[i]); q.add(n.right); } i++;
    }
    return root;
  }
  public static void main(String[] args) throws Exception {
`;

const filter = (process.argv[2] || '').toLowerCase();
const jobs = [];
const problems = [];
const slugs = new Set();
let bad = 0;
stages.forEach(st => st.problems.forEach((p, i) => {
  problems.push(p);
  FIELDS.forEach(f => { if (p[f] === undefined || p[f] === '') { console.log('MISSING', p.slug || p.title, f); bad++; } });
  if (slugs.has(p.slug)) { console.log('DUPLICATE slug', p.slug); bad++; }
  slugs.add(p.slug);
  if (!['Easy', 'Medium', 'Hard'].includes(p.diff)) { console.log('BAD difficulty', p.slug); bad++; }
  if (!/^O\(/.test(p.time) || !/^O\(/.test(p.space)) { console.log('BAD complexity', p.slug); bad++; }
  if (filter && !(p.slug + ' ' + st.id).toLowerCase().includes(filter)) return;
  jobs.push({ p, st });
}));

let next = 0, passed = 0;
function worker(id) {
  const job = jobs[next++];
  if (!job) return Promise.resolve();
  const { p } = job;
  const d = path.join(os.tmpdir(), 'vlc-dsa-' + id);
  fs.mkdirSync(d, { recursive: true });
  const file = path.join(d, 'Main.java');
  fs.writeFileSync(file, 'import java.util.*;\n' + HELPERS + p.test + '\n System.out.println("ok");\n }\n}\n' + p.java + '\n');
  return new Promise(res => execFile('java', [file], { timeout: 60000 }, (err, out, errOut) => {
    if (err || !/ok/.test(out)) { console.log('FAIL', p.slug, '\n', (errOut || String(err)).split('\n').slice(0, 6).join('\n')); bad++; }
    else passed++;
    res();
  })).then(() => worker(id));
}

(async () => {
  await Promise.all([0, 1, 2, 3].map(worker));
  console.log(`${stages.length} stages, ${problems.length} problems; ${passed} of ${jobs.length} Java solutions compiled and passed their tests.`);
  process.exit(bad ? 1 : 0);
})();
