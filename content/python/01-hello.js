addChapter('python', String.raw`
@ hello | Beginner | 👋 | Hello, Python! | What programming is, why Python, and your very first program
## What is programming?
A computer is extremely fast and extremely obedient, but it has no common sense. It does **exactly** what you tell it, in the order you tell it. **Programming** is writing those instructions. The list of instructions is a **program**, and the language you write it in is a **programming language**.

:::analogy Cooking with a very literal chef
Imagine a chef who follows your recipe word for word. If you write "add salt" without saying how much, the chef is stuck. If you write "bake the cake" before "mix the batter", you get a disaster. Programming is writing recipes so clear that even this chef cannot go wrong.
:::

:::flow What every program does
📥 Input: take some information in
⚙️ Process: work on it
📤 Output: show or save the result
:::

Think of an ATM: you enter a PIN and amount (**input**), it checks your balance (**process**), and gives cash and a receipt (**output**).

## What is Python?
Python is a popular programming language created by **Guido van Rossum** and first released in 1991. It is named after the comedy group Monty Python, not the snake (though everyone draws a snake anyway 🐍).

:::cards
📖 | Readable | Code looks close to plain English.
⚡ | Quick to start | One line is a complete program.
🧰 | Huge toolbox | Thousands of ready-made libraries.
🌐 | Used everywhere | Same language for AI, web and automation.
:::

:::real
YouTube and Instagram use Python in their back ends. Scientists use it to analyse data, most AI and machine learning work is written with it, and office workers use it to rename thousands of files in seconds.
:::

## How does Python run your code?
You write code in a file ending in {{.py}}. A program called the **Python interpreter** reads it and carries it out, line by line, from top to bottom.

:::flow From your idea to the screen
✍️ You write hello.py
🔎 Python reads it and checks the grammar (syntax)
🏃 Python runs the instructions one after another
🖥️ Results appear on the screen
:::

## What is an interpreter? What is a compiler?
Deep down, a computer's processor understands only **machine code**: instructions written as 0s and 1s. You write in words like {{print}}. Someone has to translate.

- An **interpreter** is a program that reads your code and carries it out. Python uses one.
- A **compiler** is a program that translates your **whole** source code into another form **before** anything runs. Java and C are usually described this way.

:::analogy Translating a book
A **compiler** translates the entire book first, then hands you the finished translation. An **interpreter** sits beside you and translates aloud, sentence by sentence, while you listen.
:::

:::tip A small secret
Python first compiles your file into **bytecode** (a halfway language) behind the scenes, then its virtual machine runs that. You never have to do this step yourself: you just run the file.
:::

## Syntax errors and runtime errors
A **syntax error** is broken grammar. Python notices it **before running anything**, so even the correct first line below prints nothing:

:::code norun
print("This never appears")
print("Oops"
:::

A **runtime error** happens **while** the program is running. The lines before it do run, then it stops with a {{ZeroDivisionError}}:

:::code norun
print("This appears first")
print(10 / 0)
:::

:::challenge Meet your error messages
Type both examples above, run them, and compare what appears on the screen. Find the line number in each message.
===
Read the last line of the message first: it names the error.
:::

## Setting up your computer
1. Go to python.org, open **Downloads**, and install the latest Python 3.
2. On Windows, tick **"Add python.exe to PATH"** in the installer.
3. Install **VS Code** (a free editor) and its Python extension. The bundled **IDLE** editor also works.
4. Create a file named {{hello.py}}, type the code below, and press the Run ▶ button, or type {{python hello.py}} in a terminal.

## Your first program
:::code
print("Hello, world!")
===
Hello, world!
:::

- {{print}} is a ready-made **function**: a command that shows things on the screen.
- The brackets {{( )}} hold what you want to give to the command.
- The quotes mark **text**, called a **string**. Quotes are not printed.

:::trace Instructions run top to bottom
print("Wake up")
print("Brush teeth")
print("Write Python")
===
1 ;; ;; Wake up ;; Python starts at line 1.
2 ;; ;; Brush teeth ;; Only after line 1 finishes does line 2 run.
3 ;; ;; Write Python ;; Order matters. Swap the lines and your morning changes!
:::

:::warn Python is case sensitive
{{print}} works. {{Print}} and {{PRINT}} do not. A missing quote or bracket also stops the program with a **SyntaxError**. That is normal: read the message, find the line number, fix it, run again.
:::

:::riddle
A robot is told: "Print A. Print C. Print B." What appears on the screen, and why not A, B, C?
===
**A, C, B**. Computers follow the order you wrote, not the order you meant.
:::

:::challenge Introduce yourself
Write a program that prints your name on one line and your favourite food on the next.
===
Use two separate print lines.
===
print("My name is Vaidehi")
print("I love pani puri")
:::

:::satvik
Congratulations! The moment you run your first line, you are officially a programmer. Everything else is just practice.
:::
@quiz
Q What is a program?
+ A set of instructions a computer follows
- A part of the computer's hardware
- A type of internet connection
- A computer screen
! A program is a list of instructions written in a programming language.
Q Which file extension do Python programs use?
+ .py
- .java
- .pt
- .python
! Python source files end in .py.
Q What does a compiler do?
+ Translates the whole source code before it runs
- Runs the program without translating anything
- Types the code for you
- Deletes lines that contain mistakes
! Translation happens first, running comes afterwards.
Q> What is the output?
| print("Code")
| print("Chai")
+ Code\nChai
- Chai\nCode
- CodeChai
- Code Chai
! Each print writes on its own line, in the order written.
Q Which line is correct Python?
+ print("Hi")
- Print("Hi")
- print "Hi"
- print(Hi")
! Lowercase print, brackets, and matching quotes are required.
Q In which order does Python run lines by default?
+ Top to bottom
- Bottom to top
- Randomly
- Shortest line first
! Execution is sequential unless you use things like loops or conditions.
Q What does the interpreter do?
+ Reads and runs your code
- Charges the battery
- Designs web pages automatically
- Stores your passwords
! The interpreter is the program that executes Python code.
Q What are the three basic stages of most programs?
+ Input, process, output
- Open, close, delete
- Copy, paste, print
- Start, sleep, stop
! Information comes in, is processed, and a result goes out.
Q What kind of error does a missing closing bracket cause?
+ SyntaxError
- ZeroDivisionError
- No error at all
- A hardware error
! Syntax errors are grammar mistakes in the code.
Q> What is the output?
| print("2 + 3")
+ 2 + 3
- 5
- "2 + 3"
- 23
! Anything inside quotes is text, so Python does not calculate it.
`);
