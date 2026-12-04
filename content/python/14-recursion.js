addChapter('python', String.raw`
@ recursion | Intermediate | 🪆 | Recursion, Stacks and Queues | Functions that call themselves, and two classic structures
## Recursion: a problem inside itself
A **recursive** function calls itself on a smaller version of the problem.

:::analogy Russian dolls
Open a doll and find a smaller doll. Keep opening until you reach the tiny solid one. That tiny doll is the **base case**.
:::

Every recursion needs:
1. a **base case** that stops,
2. a **recursive case** that moves towards the base case.

:::code
def factorial(n):
    if n <= 1:
        return 1
    return n * factorial(n - 1)

print(factorial(5))
===
120
:::

:::flow How factorial(3) unwinds
factorial(3) = 3 × factorial(2)
factorial(2) = 2 × factorial(1)
factorial(1) = 1  ← base case
now return back up: 2 × 1 = 2, then 3 × 2 = 6
:::

:::code
def countdown(n):
    if n == 0:
        print("Go!")
        return
    print(n)
    countdown(n - 1)

countdown(3)
===
3
2
1
Go!
:::

:::code
def digit_sum(n):
    return 0 if n == 0 else n % 10 + digit_sum(n // 10)

def power(a, b):
    return 1 if b == 0 else a * power(a, b - 1)

def reverse(s):
    return s if len(s) <= 1 else reverse(s[1:]) + s[0]

print(digit_sum(987), power(2, 5), reverse("code"))
===
24 32 edoc
:::

:::warn
No base case means endless calls until Python raises **RecursionError**.
:::

## Memoisation: remember answers
Plain recursive Fibonacci repeats the same work millions of times. Caching fixes that.

:::code
from functools import lru_cache

@lru_cache(maxsize=None)
def fib(n):
    return n if n < 2 else fib(n - 1) + fib(n - 2)

print(fib(50))
===
12586269025
:::

## Stack: last in, first out
:::analogy A pile of plates
You add and take plates from the **top**.
:::

:::code
stack = []
stack.append("page1")
stack.append("page2")
stack.append("page3")
print(stack.pop())
print(stack[-1])
===
page3
page2
:::

A stack classic: are the brackets balanced?

:::code
def balanced(text):
    pairs = {")": "(", "]": "[", "}": "{"}
    stack = []
    for ch in text:
        if ch in "([{":
            stack.append(ch)
        elif ch in pairs:
            if not stack or stack.pop() != pairs[ch]:
                return False
    return not stack

print(balanced("{[()]}"), balanced("(]"))
===
True False
:::

## Queue: first in, first out
:::analogy A ticket line
The first person to arrive is served first.
:::

:::code
from collections import deque
q = deque()
q.append("Asha")
q.append("Binu")
print(q.popleft())
print(list(q))
===
Asha
['Binu']
:::

:::real
The browser Back button and Undo use stacks. Printers and customer support lines use queues. Folders inside folders are explored with recursion.
:::

:::riddle Tower of Hanoi
Moving n discs takes 2ⁿ − 1 moves. How many for 3 discs?
===
**7**. Move 2 discs aside, move the biggest, move the 2 back on top: 3 + 1 + 3.
:::

:::challenge Solve Hanoi
Print the moves for 2 discs from A to C using B.
===
hanoi(n-1) to the spare, move disc n, hanoi(n-1) onto it.
===
def hanoi(n, src, spare, dst):
    if n == 0:
        return
    hanoi(n - 1, src, dst, spare)
    print(f"move disc {n}: {src} -> {dst}")
    hanoi(n - 1, spare, src, dst)

hanoi(2, "A", "B", "C")
:::
@quiz
Q What stops a recursive function?
+ The base case
- The def keyword
- A comment
- The print statement
! The base case returns without calling again.
Q> What is the output?
| def f(n):
|     if n == 0:
|         return 0
|     return n + f(n - 1)
| print(f(4))
+ 10
- 4
- 24
- 0
! 4+3+2+1+0.
Q> What is the output?
| def f(n):
|     if n > 0:
|         f(n - 1)
|         print(n)
| f(3)
+ 1\n2\n3
- 3\n2\n1
- 3
- 0\n1\n2
! Printing happens after the deeper call returns.
Q Which error appears for endless recursion?
+ RecursionError
- IndexError
- KeyError
- SyntaxError
! Python limits the call depth.
Q A stack follows which rule?
+ Last in, first out
- First in, first out
- Random out
- Smallest out
! LIFO.
Q A queue follows which rule?
+ First in, first out
- Last in, first out
- Largest out
- Random out
! FIFO.
Q> What is the output?
| s = [1, 2, 3]
| s.pop()
| s.append(4)
| print(s)
+ [1, 2, 4]
- [2, 3, 4]
- [1, 2, 3, 4]
- [4, 1, 2]
! 3 is popped, 4 is pushed.
Q Which structure suits an Undo button?
+ Stack
- Queue
- Set
- Tuple
! The most recent action is undone first.
Q Why does memoisation speed up Fibonacci?
+ It stores results so they are not recomputed
- It uses a faster computer
- It removes the base case
- It sorts the numbers
! Repeated subproblems are looked up.
Q> What is the output?
| def f(s):
|     if s == "":
|         return 0
|     return 1 + f(s[1:])
| print(f("chai"))
+ 4
- 3
- 0
- chai
! It counts the characters recursively.
`);
