addChapter('python', String.raw`
@ files-modules | Advanced | 🗂️ | Files and Modules | Save data permanently and borrow other people's code
## Why files?
Variables vanish when a program ends. Files **remember**.

:::analogy
Variables are what you remember during an exam. Files are your notebook.
:::

## Writing and reading
:::code
with open("diary.txt", "w") as f:
    f.write("Day 1: learned files\n")

with open("diary.txt", "a") as f:
    f.write("Day 2: practised\n")

with open("diary.txt") as f:
    for line in f:
        print(line.strip())
===
Day 1: learned files
Day 2: practised
:::

| Mode | Meaning |
| {{"r"}} | read (default); error if the file is missing |
| {{"w"}} | write; **erases** existing content |
| {{"a"}} | append at the end |
| {{"x"}} | create; error if it exists |

{{with}} closes the file for you, even if an error occurs.

## CSV and JSON
:::code
import csv
with open("marks.csv", "w", newline="") as f:
    w = csv.writer(f)
    w.writerow(["name", "marks"])
    w.writerow(["Vaidehi", 95])

with open("marks.csv") as f:
    for row in csv.reader(f):
        print(row)
===
['name', 'marks']
['Vaidehi', '95']
:::

:::code
import json
data = {"name": "Vaidehi", "skills": ["python"]}
text = json.dumps(data)
print(text)
print(json.loads(text)["skills"][0])
===
{"name": "Vaidehi", "skills": ["python"]}
python
:::

## Modules: ready-made toolboxes
A **module** is a Python file with reusable code.

:::code
import math
from random import randint, seed
import datetime

print(math.sqrt(144), math.floor(3.9), math.ceil(3.1))
d = datetime.date(2026, 1, 26)
print(d.strftime("%d/%m/%Y"))
seed(1)
roll = randint(1, 6)
print(1 <= roll <= 6)
===
12.0 3 4
26/01/2026
True
:::

| Module | Use it for |
| {{math}} | square roots, pi, rounding |
| {{random}} | dice, shuffling, picking |
| {{datetime}} | dates and times |
| {{os}} / {{pathlib}} | files and folders |
| {{collections}} | {{Counter}}, {{deque}} |

## Your own module
Put functions in {{helpers.py}}, then write {{import helpers}} in another file in the same folder. Code under this check runs only when the file is executed directly:

:::code
def main():
    print("Running directly")

if __name__ == "__main__":
    main()
===
Running directly
:::

## Installing packages with pip
{{pip install requests}} downloads libraries from PyPI. Use a **virtual environment** ({{python -m venv .venv}}) so each project keeps its own packages.

:::warn
Never name your file {{random.py}} or {{math.py}}. Your file would be imported instead of the real module.
:::

:::real
Games save progress in files, banks export CSV statements, and websites exchange data as JSON.
:::

:::riddle
You open a file with precious notes in "w" mode and write nothing. What is left?
===
**An empty file.** "w" erases the old content immediately.
:::

:::challenge Guessing game
Use random to build a number guessing game from 1 to 20 with hints.
===
Loop until the guess equals the secret.
===
import random
secret = random.randint(1, 20)
guess = 0
while guess != secret:
    guess = int(input("Guess 1-20: "))
    if guess < secret:
        print("Higher")
    elif guess > secret:
        print("Lower")
print("You got it!")
:::
@quiz
Q Which mode adds to the end of a file?
+ "a"
- "w"
- "r"
- "x"
! a stands for append.
Q What does opening an existing file with "w" do?
+ Erases its content
- Appends to it
- Only reads it
- Raises an error
! Write mode truncates the file.
Q What is the benefit of with open(...)?
+ The file is closed automatically
- The file is encrypted
- It reads faster than light
- It creates a backup
! The context manager handles closing.
Q> What is the output?
| import math
| print(math.sqrt(81))
+ 9.0
- 9
- 81
- 6561
! sqrt returns a float.
Q Which imports only sqrt?
+ from math import sqrt
- import sqrt from math
- include math.sqrt
- using math.sqrt
! from module import name.
Q> What is the output?
| import json
| print(type(json.loads("[1, 2]")))
+ <class 'list'>
- <class 'str'>
- <class 'dict'>
- <class 'tuple'>
! JSON arrays become Python lists.
Q Which tool installs third-party packages?
+ pip
- print
- javac
- venv only
! pip install package_name.
Q What happens when reading a missing file in "r" mode?
+ FileNotFoundError
- An empty string
- A new file is created
- KeyError
! Read mode needs an existing file.
Q Values read from a CSV file are
+ strings
- integers
- floats
- booleans
! Convert them yourself when needed.
Q Why avoid naming your script random.py?
+ It would shadow the real random module
- Python forbids the letter r
- It runs slowly
- It cannot be saved
! Your own file is found first on import.
`);
