addChapter('python', String.raw`
@ loops | Beginner | 🔁 | Loops | Repeat work without repeating yourself
## Why loops?
Printing "I will practise" 100 times by hand is painful. A loop does it in two lines.

:::analogy Running laps
"Run 5 laps" is a **for** loop: you know the count. "Run **until** you are tired" is a **while** loop: you stop when a condition changes.
:::

## The for loop with range
:::code
for i in range(5):
    print(i, end=" ")
===
0 1 2 3 4
:::

| Call | Produces |
| {{range(5)}} | 0, 1, 2, 3, 4 |
| {{range(2, 6)}} | 2, 3, 4, 5 |
| {{range(1, 10, 3)}} | 1, 4, 7 |
| {{range(5, 0, -1)}} | 5, 4, 3, 2, 1 |

The stop value is **never included**.

:::code
for ch in "CSE":
    print(ch)
===
C
S
E
:::

## The accumulator pattern
Keep a running total. This pattern appears everywhere.

:::trace Sum of 1 to 3
total = 0
for i in range(1, 4):
    total += i
print(total)
===
1 ;; total = 0 ;; ;; Start with an empty total.
2 ;; total = 0 ~ i = 1 ;; ;; First round: i is 1.
3 ;; total = 1 ~ i = 1 ;; ;; Add it.
2 ;; total = 1 ~ i = 2 ;; ;; Next value.
3 ;; total = 3 ~ i = 2 ;; ;; 1 + 2.
2 ;; total = 3 ~ i = 3 ;; ;; Last value.
3 ;; total = 6 ~ i = 3 ;; ;; 3 + 3.
4 ;; total = 6 ~ i = 3 ;; 6 ;; Loop finished, print once.
:::

## The while loop
:::code
count = 3
while count > 0:
    print(count)
    count -= 1
print("Lift off! 🚀")
===
3
2
1
Lift off! 🚀
:::

:::warn Infinite loops
If the condition never becomes False, the loop never ends. Make sure something changes inside. Press Ctrl+C to stop a runaway program.
:::

## break, continue, else
- {{break}} leaves the loop immediately.
- {{continue}} skips to the next round.
- {{else}} on a loop runs only if the loop was **not** broken.

:::code
for n in range(1, 10):
    if n == 3:
        continue
    if n == 6:
        break
    print(n, end=" ")
===
1 2 4 5
:::

## Nested loops and patterns
The inner loop completes fully for each round of the outer one.

:::code
for row in range(1, 5):
    print("*" * row)
===
*
**
***
****
:::

:::code
n = 4
for row in range(1, n + 1):
    print(" " * (n - row) + "*" * (2 * row - 1))
===
   *
  ***
 *****
*******
:::

:::code
for i in range(1, 4):
    for j in range(1, 4):
        print(i * j, end=" ")
    print()
===
1 2 3
2 4 6
3 6 9
:::

:::real
Sending a message to every contact, checking each item in a cart, the game loop that redraws a screen 60 times per second.
:::

:::riddle The frog and the well
A frog in a 10 m well climbs 3 m each day and slips 2 m each night. On which day does it get out?
===
**Day 8.** After 7 days it is at 7 m. On day 8 it climbs 3 m, reaches 10 m, and is out before slipping. A while loop with a break solves this exactly.
:::

:::challenge Multiplication table
Print the table of 7 up to 10.
===
for i in range(1, 11)
===
for i in range(1, 11):
    print(f"7 x {i} = {7 * i}")
:::

:::challenge Solve the frog riddle in code
Simulate the frog and print the day it escapes.
===
Add 3, check if height >= 10, otherwise subtract 2.
===
height = 0
day = 0
while True:
    day += 1
    height += 3
    if height >= 10:
        break
    height -= 2
print("Out on day", day)
:::
@quiz
Q> What is the output?
| for i in range(3):
|     print(i)
+ 0\n1\n2
- 1\n2\n3
- 0\n1\n2\n3
- 3
! range(3) gives 0, 1, 2.
Q> What is the output?
| print(list(range(2, 10, 3)))
+ [2, 5, 8]
- [2, 5, 8, 11]
- [3, 6, 9]
- [2, 3, 10]
! Start at 2, step 3, stop before 10.
Q> What is the output?
| s = 0
| for i in range(1, 5):
|     s += i
| print(s)
+ 10
- 15
- 4
- 6
! 1+2+3+4.
Q> What is the output?
| i = 1
| while i < 10:
|     i *= 2
| print(i)
+ 16
- 8
- 10
- 9
! 1, 2, 4, 8, 16; then the condition fails.
Q What does break do?
+ Exits the loop immediately
- Skips one round only
- Restarts the loop
- Ends the whole computer
! break leaves the nearest loop.
Q> What is the output?
| for i in range(5):
|     if i % 2 == 0:
|         continue
|     print(i)
+ 1\n3
- 0\n2\n4
- 1\n2\n3
- 0\n1\n2\n3\n4
! Even numbers are skipped.
Q> What is the output?
| for i in range(3):
|     for j in range(2):
|         print("*", end="")
+ ******
- *****
- ***
- **\n**\n**
! 3 x 2 = 6 stars on one line.
Q> What is the output?
| for i in range(5, 0, -2):
|     print(i, end=" ")
+ 5 3 1
- 5 4 3 2 1
- 5 3 1 -1
- 4 2
! Step -2, stopping before 0.
Q When is while better than for?
+ When you do not know in advance how many repetitions are needed
- When looping over a fixed string
- When you never want to stop
- When there are no conditions
! while repeats as long as a condition holds.
Q> What is the output?
| for i in range(3):
|     if i == 5:
|         break
| else:
|     print("done")
+ done
- Nothing
- 5
- Error
! The loop was never broken, so else runs.
`);
