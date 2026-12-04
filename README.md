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
| The welcome note on the home page | `content/welcome.js` |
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
