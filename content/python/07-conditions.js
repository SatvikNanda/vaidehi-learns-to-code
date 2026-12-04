addChapter('python', String.raw`
@ conditions | Beginner | 🚦 | If, Elif, Else | Teach your program to make decisions
## Programs that choose
"**If** it rains, take an umbrella, **else** wear sunglasses." You already think in conditions every day.

:::flow The umbrella decision
? Is it raining? | Take an umbrella ☂️ | Wear sunglasses 😎
Leave the house
:::

## The if statement
:::code
marks = 82
if marks >= 40:
    print("You passed!")
print("Result checked")
===
You passed!
Result checked
:::

Two things are essential:
- a **colon** {{:}} at the end of the condition,
- **indentation** (4 spaces) for the lines that belong to the {{if}}.

:::warn
In Python, indentation is not decoration. It **is** the grammar. Wrong spacing changes the meaning or causes an IndentationError.
:::

## if ... else
:::code
n = 7
if n % 2 == 0:
    print("even")
else:
    print("odd")
===
odd
:::

## elif: many choices
Python checks from top to bottom and runs **only the first** true branch.

:::trace Giving a grade
marks = 78
if marks >= 90:
    grade = "A"
elif marks >= 75:
    grade = "B"
elif marks >= 60:
    grade = "C"
else:
    grade = "D"
print(grade)
===
1 ;; marks = 78 ;; ;; Store the marks.
2 ;; marks = 78 ;; ;; 78 >= 90? No, skip.
4 ;; marks = 78 ;; ;; 78 >= 75? Yes!
5 ;; marks = 78 ~ grade = "B" ;; ;; Run this branch only.
10 ;; marks = 78 ~ grade = "B" ;; B ;; All other branches are skipped, even though 78 >= 60 is also true.
:::

## Nested conditions and combining them
:::code
age = 20
has_ticket = True
if age >= 18:
    if has_ticket:
        print("Enjoy the movie")
    else:
        print("Buy a ticket first")
else:
    print("Not allowed")
===
Enjoy the movie
:::

The same idea with {{and}}: {{if age >= 18 and has_ticket:}}

## One-line choice
:::code
age = 15
status = "adult" if age >= 18 else "minor"
print(status)
===
minor
:::

## Truthy and falsy
{{0}}, {{0.0}}, {{""}}, {{[]}}, {{None}} and {{False}} behave as False. Almost everything else behaves as True.

## match (Python 3.10 and newer)
:::code
day = 6
match day:
    case 6 | 7:
        print("Weekend")
    case 1:
        print("Monday blues")
    case _:
        print("Weekday")
===
Weekend
:::

:::real
ATMs check "is the PIN correct?" and "is the balance enough?". Traffic lights, game collisions and spam filters are all decisions.
:::

:::riddle The leap year puzzle
1900 divides by 4. Was it a leap year?
===
**No.** A year is leap if it divides by 4 and not by 100, **or** it divides by 400. 1900 fails, 2000 passes.
:::

:::challenge Leap year checker
Write the rule above in code for the year 2000.
===
(year % 4 == 0 and year % 100 != 0) or year % 400 == 0
===
year = 2000
if (year % 4 == 0 and year % 100 != 0) or year % 400 == 0:
    print("Leap year")
else:
    print("Not a leap year")
:::

:::challenge Largest of three
Find the largest of 14, 92 and 37 without using max().
===
Check if a is at least as big as both others, then check b.
===
a, b, c = 14, 92, 37
if a >= b and a >= c:
    print(a)
elif b >= c:
    print(b)
else:
    print(c)
:::
@quiz
Q> What is the output?
| x = 5
| if x > 3:
|     print("big")
| else:
|     print("small")
+ big
- small
- big\nsmall
- Nothing
! 5 > 3 is True.
Q What must end an if line?
+ A colon :
- A semicolon ;
- A full stop
- Braces {}
! Python uses a colon followed by an indented block.
Q> What is the output?
| m = 95
| if m > 50:
|     print("P")
| elif m > 90:
|     print("A")
+ P
- A
- P\nA
- Nothing
! Only the first true branch runs, so order conditions carefully.
Q> What is the output?
| m = 95
| if m > 50:
|     print("P")
| if m > 90:
|     print("A")
+ P\nA
- P
- A
- Nothing
! Two separate ifs are checked independently.
Q> What is the output?
| if "":
|     print("yes")
| else:
|     print("no")
+ no
- yes
- Error
- Nothing
! An empty string is falsy.
Q How many else blocks can one if have?
+ At most one
- Any number
- Exactly two
- None
! You may have many elifs but only one else.
Q> What is the output?
| n = 10
| print("even" if n % 2 == 0 else "odd")
+ even
- odd
- True
- Error
! The conditional expression picks "even".
Q> What is the output?
| a = 3
| if a > 0:
|     if a > 5:
|         print("X")
|     else:
|         print("Y")
| print("Z")
+ Y\nZ
- X\nZ
- Z
- Y
! The inner else runs, then the unindented line.
Q What happens if the indented block is not indented?
+ IndentationError
- It runs normally
- The condition is skipped silently
- The computer restarts
! Python requires indentation after a colon.
Q Which condition is True when age is between 13 and 19 inclusive?
+ 13 <= age <= 19
- age > 13 or age < 19
- age >= 13 or <= 19
- 13 < age < 19
! Chained comparison with <= includes both ends.
`);
