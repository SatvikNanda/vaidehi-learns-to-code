addChapter('python', String.raw`
@ pythonic | Advanced | ✨ | Pythonic Powers | Comprehensions, lambdas, generators and decorators
## Comprehensions
A short way to build a collection: **what** you want, **from where**, **with what condition**.

:::code
squares = [n * n for n in range(6)]
evens = [n for n in range(10) if n % 2 == 0]
lengths = {w: len(w) for w in ["tea", "coffee"]}
letters = {c for c in "banana"}
print(squares)
print(evens)
print(lengths)
print(sorted(letters))
===
[0, 1, 4, 9, 16, 25]
[0, 2, 4, 6, 8]
{'tea': 3, 'coffee': 6}
['a', 'b', 'n']
:::

## Lambda: a tiny unnamed function
:::code
double = lambda x: x * 2
print(double(4))

students = [("Asha", 82), ("Binu", 95), ("Charu", 78)]
students.sort(key=lambda s: s[1], reverse=True)
print(students[0][0])
===
8
Binu
:::

## map, filter, zip, enumerate, any, all
:::code
nums = [1, 2, 3, 4]
print(list(map(lambda x: x * 10, nums)))
print(list(filter(lambda x: x > 2, nums)))
print(list(zip("abc", [1, 2, 3])))
print(any(x > 3 for x in nums), all(x > 0 for x in nums))
===
[10, 20, 30, 40]
[3, 4]
[('a', 1), ('b', 2), ('c', 3)]
True True
:::

## Unpacking
:::code
first, *rest = [1, 2, 3, 4]
print(first, rest)
print({**{"a": 1}, **{"b": 2}})
===
1 [2, 3, 4]
{'a': 1, 'b': 2}
:::

## Generators: values on demand
:::analogy A water tap
A list is a full bucket. A generator is a tap: water comes only when you ask.
:::

:::code
def count_up(limit):
    n = 1
    while n <= limit:
        yield n
        n += 1

g = count_up(3)
print(next(g))
print(next(g))
print(list(g))
===
1
2
[3]
:::

{{yield}} pauses the function and remembers where it was.

## Decorators: wrap extra behaviour
:::code
def announce(func):
    def wrapper(*args):
        print("Starting", func.__name__)
        result = func(*args)
        print("Finished")
        return result
    return wrapper

@announce
def add(a, b):
    return a + b

print(add(2, 3))
===
Starting add
Finished
5
:::

## Counter: a shortcut worth knowing
:::code
from collections import Counter
c = Counter("mississippi")
print(c.most_common(2))
===
[('i', 4), ('s', 4)]
:::

## Where to go next
:::cards
🌐 | Web | Flask or Django
📊 | Data | pandas, matplotlib
🤖 | AI | scikit-learn, PyTorch
🎮 | Games | pygame
:::

:::real
Web frameworks use decorators to connect a web address to a function. Data pipelines use generators to process files bigger than memory.
:::

:::riddle
{{[x for x in range(10) if x % 3 == 0]}} What list is built?
===
**[0, 3, 6, 9]**
:::

:::challenge Passed students
From a dictionary of marks, build a list of names that scored 40 or more.
===
Loop over marks.items() inside a comprehension.
===
marks = {"Asha": 35, "Binu": 72, "Charu": 40}
passed = [name for name, m in marks.items() if m >= 40]
print(passed)
:::

:::satvik
You have reached the end of the Python path! Take the Grand Challenge, then build one small project of your own. That is where knowledge becomes skill.
:::
@quiz
Q> What is the output?
| print([i * 2 for i in range(3)])
+ [0, 2, 4]
- [2, 4, 6]
- [0, 1, 2]
- [0, 2, 4, 6]
! i takes 0, 1, 2.
Q> What is the output?
| f = lambda a, b: a + b
| print(f(2, 3))
+ 5
- 23
- 6
- Error
! A lambda returns its expression.
Q> What is the output?
| print(list(filter(lambda x: x % 2, [1, 2, 3, 4])))
+ [1, 3]
- [2, 4]
- [1, 2, 3, 4]
- [True, False]
! A remainder of 1 is truthy, so odd numbers stay.
Q> What is the output?
| print(list(map(len, ["hi", "chai"])))
+ [2, 4]
- [4, 2]
- ['hi', 'chai']
- 6
! len is applied to each item.
Q Which keyword makes a function a generator?
+ yield
- return
- async
- lambda
! yield produces values one at a time.
Q> What is the output?
| def g():
|     yield 1
|     yield 2
| x = g()
| next(x)
| print(next(x))
+ 2
- 1
- 3
- Error
! The second next resumes after the first yield.
Q What does a decorator do?
+ Wraps a function to add behaviour
- Changes the colour of code
- Deletes a function
- Sorts a list
! It takes a function and returns a new one.
Q> What is the output?
| print(len({x % 3 for x in range(10)}))
+ 3
- 10
- 4
- 9
! The set keeps only 0, 1, 2.
Q> What is the output?
| a, *b = "xyz"
| print(b)
+ ['y', 'z']
- yz
- ['x', 'y']
- Error
! The starred name collects the rest into a list.
Q> What is the output?
| print(all([1, 1, 0]), any([0, 0, 1]))
+ False True
- True False
- True True
- False False
! all needs every item truthy, any needs one.
`);
