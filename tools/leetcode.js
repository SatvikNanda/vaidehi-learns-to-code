/* Fetches public LeetCode stats and saves them to content/leetcode.js for the tracker page.
   Run:  node tools/leetcode.js
   Needs Node 18 or newer. No password and no login: it reads public profile data only.
   Usernames live in tools/leetcode-users.json: "name" or { "username": "name", "name": "display name" }.
   Use "" for a spot that is still empty. */
'use strict';
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const usersFile = path.join(__dirname, 'leetcode-users.json');
const outFile = path.join(root, 'content', 'leetcode.js');

const QUERY = `query u($username: String!) {
  matchedUser(username: $username) {
    username
    profile { realName ranking reputation countryName userAvatar }
    submitStatsGlobal { acSubmissionNum { difficulty count submissions } }
    submitStats { totalSubmissionNum { difficulty count submissions } }
    submissionCalendar
    badges { displayName icon }
    languageProblemCount { languageName problemsSolved }
    tagProblemCounts {
      fundamental { tagName tagSlug problemsSolved }
      intermediate { tagName tagSlug problemsSolved }
      advanced { tagName tagSlug problemsSolved }
    }
  }
  recentAcSubmissionList(username: $username, limit: 20) { title titleSlug timestamp }
  allQuestionsCount { difficulty count }
}`;

async function ask(username) {
  const res = await fetch('https://leetcode.com/graphql', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Referer: 'https://leetcode.com', 'User-Agent': 'Mozilla/5.0' },
    body: JSON.stringify({ query: QUERY, variables: { username } })
  });
  if (!res.ok) throw new Error('LeetCode answered with status ' + res.status);
  const json = await res.json();
  if (!json.data || !json.data.matchedUser) throw new Error('No public LeetCode user called "' + username + '"');
  return json.data;
}

const pick = (list, name) => ((list || []).find(x => x.difficulty === name) || { count: 0, submissions: 0 });

function load() {
  try {
    const text = fs.readFileSync(outFile, 'utf8');
    return new Function('window', text + '; return window.LEETCODE;')({});
  } catch (e) {
    return null;
  }
}

(async () => {
  const names = JSON.parse(fs.readFileSync(usersFile, 'utf8'));
  const before = load();
  const today = new Date().toISOString().slice(0, 10);
  const players = [];
  let totals = before && before.totals;

  for (let i = 0; i < names.length; i++) {
    const entry = names[i];
    const username = String(entry && typeof entry === 'object' ? entry.username : entry || '').trim();
    const display = entry && typeof entry === 'object' && entry.name ? String(entry.name).trim() : '';
    const old = before && before.players && before.players.find(p => p.username === username);
    if (!username) { players.push({ slot: i + 1, username: null }); console.log('Player ' + (i + 1) + ': waiting for a username');  continue; }
    try {
      const d = await ask(username);
      const u = d.matchedUser;
      const ac = u.submitStatsGlobal.acSubmissionNum;
      const all = u.submitStats.totalSubmissionNum;
      const solved = { easy: pick(ac, 'Easy').count, medium: pick(ac, 'Medium').count, hard: pick(ac, 'Hard').count };
      totals = {
        easy: pick(d.allQuestionsCount, 'Easy').count,
        medium: pick(d.allQuestionsCount, 'Medium').count,
        hard: pick(d.allQuestionsCount, 'Hard').count
      };

      /* Keep every solve we have ever seen, not only the latest 20. */
      const seen = new Map(((old && old.recent) || []).map(r => [r.slug + ':' + r.ts, r]));
      d.recentAcSubmissionList.forEach(r => seen.set(r.titleSlug + ':' + r.timestamp, { title: r.title, slug: r.titleSlug, ts: Number(r.timestamp) }));
      const recent = [...seen.values()].sort((a, b) => b.ts - a.ts).slice(0, 2000);

      /* One history point per day, so growth charts can be drawn later. */
      const history = ((old && old.history) || []).filter(h => h.d !== today);
      history.push({ d: today, e: solved.easy, m: solved.medium, h: solved.hard });

      const t = u.tagProblemCounts || {};
      const tags = [...(t.fundamental || []), ...(t.intermediate || []), ...(t.advanced || [])]
        .map(x => ({ name: x.tagName, slug: x.tagSlug, solved: x.problemsSolved }))
        .sort((a, b) => b.solved - a.solved);

      players.push({
        slot: i + 1,
        username: u.username,
        name: display || u.username,
        avatar: u.profile.userAvatar,
        ranking: u.profile.ranking,
        solved,
        submissions: { total: pick(all, 'All').submissions, accepted: pick(ac, 'All').submissions },
        calendar: JSON.parse(u.submissionCalendar || '{}'),
        tags,
        languages: (u.languageProblemCount || []).map(x => ({ name: x.languageName, solved: x.problemsSolved })),
        badges: (u.badges || []).map(b => b.displayName),
        recent,
        history: history.slice(-400)
      });
      console.log('Player ' + (i + 1) + ': ' + u.username + ' has solved ' + (solved.easy + solved.medium + solved.hard));
    } catch (e) {
      console.error('Player ' + (i + 1) + ' (' + username + '): ' + e.message);
      if (old) { players.push(old); console.error('  Kept the older saved numbers.'); }
      else players.push({ slot: i + 1, username, error: e.message });
    }
  }

  const data = { updated: new Date().toISOString(), totals: totals || { easy: 0, medium: 0, hard: 0 }, players };
  fs.writeFileSync(outFile, '/* Made by tools/leetcode.js. Public LeetCode numbers. */\nwindow.LEETCODE = ' + JSON.stringify(data) + ';\n');
  console.log('Saved content/leetcode.js');
})();
