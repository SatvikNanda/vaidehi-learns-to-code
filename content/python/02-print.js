addChapter('python', String.raw`
@ print | Beginner | 🖨️ | Printing and Comments | Make Python say things exactly the way you want
## Why start with print?
{{print()}} is your window into the program. You use it to show results, and also to **debug**: to peek at what your code is doing.

:::real
Receipts at a shop, your marks on a results page, the "Payment successful" message: every program must communicate its output.
:::

## Printing text and numbers
:::code
print("Namaste")
print('Single quotes work too')
print(25)
print(25 + 5)
print("25 + 5")
===
Namaste
Single quotes work too
25
30
25 + 5
:::

Without quotes Python **calculates**. With quotes it just **copies** the text.

## Printing several things at once
Separate items with commas. Python puts a space between them.

:::code
print("Marks:", 95, "out of", 100)
===
Marks: 95 out of 100
:::

## sep and end
{{sep}} decides what goes **between** items. {{end}} decides what goes **after** the line (normally a new line).

:::code
print("12", "08", "2026", sep="-")
print("Loading", end="")
print("...", end=" ")
print("done!")
===
12-08-2026
Loading... done!
:::

## Escape characters
Some characters need a backslash {{\}} in front.

| Write | Meaning |
| {{\n}} | new line |
| {{\t}} | tab (a wide space) |
| {{\"}} | a double quote inside double quotes |
| {{\\}} | one backslash |

:::code
print("Roses\nLilies")
print("Name\tAge")
print("She said \"Wow\"")
===
Roses
Lilies
Name	Age
She said "Wow"
:::

## Multi-line text and repetition
:::code
print("""Dear future me,
Keep coding.""")
print("=" * 20)
print("ha" * 3)
===
Dear future me,
Keep coding.
====================
hahaha
:::

## Comments: notes for humans
Anything after {{#}} is ignored by Python. Use comments to explain **why** something is done.

:::code
# This program greets the user
print("Hello")  # a comment can sit at the end of a line
# print("This line is switched off")
===
Hello
:::

:::analogy Sticky notes
Comments are sticky notes in a textbook. The book reads the same, but you understand it faster next month.
:::

:::riddle
{{print("A", "B", sep="", end="!")}} What exactly appears?
===
**AB!** because the separator is empty and the line ends with ! instead of a new line.
:::

:::challenge Draw a house
Use print to draw a small house with symbols.
===
One print per row. Remember a backslash must be written as two backslashes.
===
print("  /\\")
print(" /  \\")
print("/____\\")
print("| [] |")
print("|____|")
:::
@quiz
Q> What is the output?
| print(10 + 20)
+ 30
- 1020
- 10 + 20
- Error
! Without quotes, Python adds the numbers.
Q> What is the output?
| print("a", "b", "c", sep="*")
+ a*b*c
- a b c
- abc*
- *a*b*c
! sep goes only between items.
Q> What is the output?
| print("Hi", end=" ")
| print("there")
+ Hi there
- Hi\nthere
- Hithere
- there Hi
! end=" " replaces the new line with a space.
Q What does \n do inside a string?
+ Starts a new line
- Prints the letter n twice
- Adds a tab
- Ends the program
! \n is the newline escape character.
Q How do you write a single-line comment?
+ # comment
- // comment
- <!-- comment -->
- ** comment
! Python comments start with #. Java uses //.
Q> What is the output?
| print("ab" * 3)
+ ababab
- ab3
- aaabbb
- Error
! Multiplying a string repeats it.
Q> What is the output?
| # print("A")
| print("B")
+ B
- A\nB
- A
- # print("A")
! The first line is a comment, so it never runs.
Q> What is the output?
| print("x", "y")
+ x y
- xy
- x,y
- "x" "y"
! By default sep is a single space.
Q Which prints the text He said "Hi" correctly?
+ print("He said \"Hi\"")
- print("He said "Hi"")
- print(He said "Hi")
- print("He said /"Hi/"")
! Escape inner double quotes with a backslash.
Q What does print() with nothing inside do?
+ Prints an empty line
- Causes an error
- Prints the word None
- Clears the screen
! It just outputs a newline.
`);
