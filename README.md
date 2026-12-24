# 🤖 Vaidehi Learns to Code

A visual, beginner-friendly website that teaches **Python** and **Java** from the very first line, with a robot study buddy named Satvik.

**Live site:** https://satviknanda.github.io/vaidehi-learns-to-code/

## What's inside

- 19 Python chapters and 20 Java chapters: Beginner → Intermediate → Advanced
- 10 quiz questions after every chapter, and a 50-question Grand Challenge per language
- Real-life analogies, step-by-step code animations, diagrams, riddles and coding challenges
- Maths, searching, sorting and recursion practice to build problem-solving skill
- Progress saved in the browser, with light and dark themes

## Run it on your computer

Download the repository and open `index.html`. No installation or build step is needed.

## Change the content

| To change | Edit |
| --- | --- |
| The private welcome note and passkey | `content/welcome.js`, then `node tools/lock.js` |
| A chapter | `content/python/*.js` or `content/java/*.js` |
| Order of chapters, or add one | `content/manifest.js` |
| The final question banks | `content/python/final.js`, `content/java/final.js` |

Chapter files are plain text inside ``addChapter(`...`)``. Do not use a backtick or `${` inside them.

- `## Heading`, `- bullet`, `| table | row |`, `**bold**`, `{{code}}`
- Blocks start with `:::name` and end with `:::`. Names: `code`, `analogy`, `real`, `why`, `tip`, `warn`, `satvik`, `riddle`, `challenge`, `trace`, `boxes`, `array`, `flow`, `cards`
- Quiz: `Q` question (`Q>` if the answer is the program's output), `|` code, `+` right option, `-` wrong option, `!` explanation

## Check your changes

With Node.js, Python and a JDK installed:

```
node tools/verify.js
```

It checks that every chapter has 10 well-formed questions and runs the examples to confirm that the outputs shown on the site are the real ones.

## The passkey screen

`content/welcome.js` is private and git-ignored. `node tools/lock.js` encrypts it with a passkey into `content/locked.js`, which is safe to commit. The site then opens on a lock screen. The lessons themselves are not secret, since they are readable in this public repository. Only the welcome note is protected.

On a new computer, create `content/welcome.js` again before running the tool:

```js
window.WELCOME = { title: "Your heading", paragraphs: ["Your note."] };
```

## The LeetCode Arena

The 🏆 LeetCode page shows a dashboard for up to two LeetCode users: solved problems by difficulty, topic map, streaks, activity calendar and achievements. It only uses **public** profile data, so no password is needed. Code, per-problem attempts and time complexity are not public and are not shown.

1. Put the usernames in `tools/leetcode-users.json`. Use `""` for a spot that is still empty.
2. Run `node tools/leetcode.js` (Node 18 or newer). It saves `content/leetcode.js`.
3. Commit and push `content/leetcode.js`, then raise the `?v=` numbers (see below).

Each run adds one growth point per day and keeps every recent solve it has seen, so run it regularly.

## The DSA Roadmap

The 🗺️ DSA page is a guided order of LeetCode problems, in stages from easy to hard. Each problem title opens LeetCode. When a player solves a problem (the tracker sees it, or they tap "I solved it"), its guide unlocks: key concept, the trick, time and space complexity, and a Java solution.

Problems live in `content/dsa/NN-name.js`, one stage per file, written as `addDsa({ id, icon, title, blurb, problems: [...] })`. Every problem needs: `n` (LeetCode number), `slug` (from the LeetCode URL), `title`, `diff`, `ask`, `example`, `hint`, `concept`, `trick`, `time`, `space`, `java` (a `class Solution`) and `test` (Java lines that call it and use `check(condition, "message")`). The tests may use `L(1,2,3)` to build a linked list, `A(list)` to turn one into an int array, and `T(3,9,20,null,null,15,7)` to build a tree.

To add a stage, create the file and add a `<script>` line for it in `index.html`. Then check everything:

```
node tools/verify-dsa.js
```

This compiles every Java solution and runs its tests. The guide texts are written in our own words. LeetCode's problem statements are not copied.

## After changing code or content

Browsers keep old copies of files. When you publish a change, raise the number in every `?v=8` in `index.html` and `js/app.js` (to `?v=8`, then `?v=8`, and so on) so everyone gets the new files.
