addChapter('python', String.raw`
@ strings | Beginner | 🧵 | Strings | Slice, search and reshape text
## A string is a train of characters
Every character sits in a numbered seat called its **index**. Counting starts at **0**.

:::array The word PYTHON
P, Y, T, H, O, N
:::

:::code
word = "PYTHON"
print(word[0])
print(word[5])
print(word[-1])
print(len(word))
===
P
N
N
6
:::

Negative indexes count from the end: {{-1}} is the last character.

## Slicing: cutting a piece
{{text[start:stop:step]}} takes characters from start up to **but not including** stop.

:::code
word = "PYTHON"
print(word[0:3])
print(word[3:])
print(word[:2])
print(word[::2])
print(word[::-1])
===
PYT
HON
PY
PTO
NOHTYP
:::

:::analogy Cutting a loaf
Think of the indexes as knife positions **between** slices. {{[1:4]}} cuts at 1 and at 4 and gives you the 3 slices in between.
:::

## Useful string methods
:::code
s = "  Hello World  "
print(s.strip())
print(s.strip().upper())
print(s.strip().lower())
print(s.replace("World", "Vaidehi").strip())
print("banana".count("a"))
print("banana".find("n"))
print("a,b,c".split(","))
print("-".join(["2026", "08", "12"]))
===
Hello World
HELLO WORLD
hello world
Hello Vaidehi
3
2
['a', 'b', 'c']
2026-08-12
:::

## Checking what a string contains
:::code
print("123".isdigit())
print("abc".isalpha())
print("Python".startswith("Py"))
print("tho" in "Python")
===
True
True
True
True
:::

## Strings are immutable
You cannot change one letter in place. {{s[0] = "J"}} raises a **TypeError**. Build a new string instead.

:::code
s = "Pat"
t = "C" + s[1:]
print(s, t)
===
Pat Cat
:::

:::real
Checking that an email contains @, hiding all but the last 4 digits of a card number, counting hashtags in a post.
:::

:::code
card = "1234567812345678"
print("*" * 12 + card[-4:])
===
************5678
:::

:::riddle Secret message
{{"!nuf si gnidoC"}} What does it say, and which slice decodes it?
===
**Coding is fun!** using {{[::-1]}}.
:::

:::challenge Vowel counter
Count the vowels in the word "education".
===
Add up count() for each of a, e, i, o, u.
===
word = "education"
total = 0
for v in "aeiou":
    total += word.count(v)
print(total)
:::
@quiz
Q> What is the output?
| print("Mango"[1])
+ a
- M
- n
- o
! Index 1 is the second character.
Q> What is the output?
| print("Mango"[-2])
+ g
- o
- n
- a
! -1 is o, -2 is g.
Q> What is the output?
| print("computer"[0:4])
+ comp
- compu
- omp
- uter
! The stop index 4 is excluded.
Q> What is the output?
| print("stressed"[::-1])
+ desserts
- stressed
- d
- sserts
! A step of -1 reverses the string.
Q> What is the output?
| print(len("hi all"))
+ 6
- 5
- 2
- 7
! Spaces count as characters.
Q> What is the output?
| print("PyThOn".lower())
+ python
- PYTHON
- Python
- pYtHoN
! lower() converts every letter to lowercase.
Q> What is the output?
| print("a-b-c".split("-"))
+ ['a', 'b', 'c']
- abc
- ['a-b-c']
- a b c
! split returns a list of the pieces.
Q What does s[0] = "x" do to a string s?
+ Raises a TypeError
- Changes the first letter
- Adds x at the start
- Deletes the string
! Strings are immutable.
Q> What is the output?
| s = "hello"
| s.upper()
| print(s)
+ hello
- HELLO
- Hello
- Error
! upper() returns a new string; it was not saved.
Q> What is the output?
| print("mississippi".count("ss"))
+ 2
- 4
- 1
- 3
! "ss" appears twice.
`);
