addFinal('python', String.raw`
Q> What is the output?
| x = 7
| y = 2
| print(x // y, x % y, x / y)
+ 3 1 3.5
- 3.5 1 3
- 4 1 3.5
- 3 2 3.5
! Floor division, remainder, true division.
Q> What is the output?
| print(2 ** 3 ** 2)
+ 512
- 64
- 36
- 12
! ** groups from the right: 2 ** 9.
Q> What is the output?
| a = "10"
| b = 3
| print(a * b)
+ 101010
- 30
- 13
- Error
! A string repeated three times.
Q Which is NOT a valid variable name?
+ class
- Class
- _class
- class_1
! class is a reserved keyword.
Q> What is the output?
| print(type(5 / 5))
+ <class 'float'>
- <class 'int'>
- <class 'bool'>
- <class 'str'>
! / always gives a float.
Q> What is the output?
| s = "programming"
| print(s[3:7])
+ gram
- ogra
- gramm
- rogr
! Indexes 3 to 6.
Q> What is the output?
| s = "level"
| print(s == s[::-1])
+ True
- False
- level
- Error
! It is a palindrome.
Q> What is the output?
| print("Hello".find("z"))
+ -1
- 0
- None
- Error
! find returns -1 when not found.
Q> What is the output?
| print(",".join("abc"))
+ a,b,c
- abc,
- ,abc
- ['a', 'b', 'c']
! join places the separator between characters.
Q> What is the output?
| x = 15
| if x % 3 == 0 and x % 5 == 0:
|     print("FizzBuzz")
| elif x % 3 == 0:
|     print("Fizz")
| else:
|     print("Buzz")
+ FizzBuzz
- Fizz
- Buzz
- FizzBuzz\nFizz
! Only the first true branch runs.
Q> What is the output?
| print(bool([]), bool("False"), bool(0))
+ False True False
- False False False
- True True False
- False True True
! A non-empty string is truthy, whatever it says.
Q> What is the output?
| t = 0
| for i in range(1, 10, 2):
|     t += i
| print(t)
+ 25
- 45
- 20
- 16
! 1+3+5+7+9.
Q> What is the output?
| n = 0
| while n < 5:
|     n += 1
|     if n == 3:
|         break
| print(n)
+ 3
- 5
- 2
- 4
! The loop breaks when n is 3.
Q> What is the output?
| for i in range(1, 4):
|     print("*" * i, end=" ")
+ * ** ***
- *** ** *
- ******
- * * *
! One, two, three stars.
Q> How many times is X printed?
| for i in range(3):
|     for j in range(i):
|         print("X")
+ X\nX\nX
- X\nX
- X\nX\nX\nX\nX\nX
- X
! The inner loop runs 0, 1, 2 times.
Q> What is the output?
| a = [1, 2, 3]
| a.insert(1, 9)
| print(a)
+ [1, 9, 2, 3]
- [9, 1, 2, 3]
- [1, 2, 9, 3]
- [1, 9, 3]
! Inserted at index 1.
Q> What is the output?
| a = [1, 2, 3, 4, 5]
| print(a[::2])
+ [1, 3, 5]
- [2, 4]
- [1, 2]
- [5, 3, 1]
! Every second element.
Q> What is the output?
| a = [[0] * 2] * 2
| a[0][0] = 1
| print(a)
+ [[1, 0], [1, 0]]
- [[1, 0], [0, 0]]
- [[1, 1], [0, 0]]
- Error
! Both rows are the same list object.
Q> What is the output?
| t = (1,)
| print(len(t), type(t).__name__)
+ 1 tuple
- 1 int
- 0 tuple
- Error
! The comma makes it a tuple.
Q> What is the output?
| d = {1: "a", 2: "b"}
| d.pop(1)
| print(d)
+ {2: 'b'}
- {1: 'a'}
- {}
- ['b']
! pop removes the key.
Q> What is the output?
| s = {1, 2, 3}
| s.add(2)
| print(len(s))
+ 3
- 4
- 2
- Error
! Duplicates are ignored.
Q Which can be used as a dictionary key?
+ A tuple of numbers
- A list
- A set
- A dictionary
! Keys must be immutable (hashable).
Q> What is the output?
| def f(x, acc=[]):
|     acc.append(x)
|     return acc
| f(1)
| print(f(2))
+ [1, 2]
- [2]
- [1]
- Error
! The default list is created once and shared. Use None instead.
Q> What is the output?
| def f(a, b=10, *c):
|     print(a, b, c)
| f(1, 2, 3, 4)
+ 1 2 (3, 4)
- 1 10 (2, 3, 4)
- 1 2 [3, 4]
- Error
! Extra positionals go into the tuple c.
Q> What is the output?
| x = 1
| def f():
|     global x
|     x = 2
| f()
| print(x)
+ 2
- 1
- None
- Error
! global changes the outer variable.
Q Sum of digits of 9876 is
+ 30
- 29
- 24
- 36
! 9+8+7+6.
Q How many primes are there below 20?
+ 8
- 7
- 9
- 10
! 2, 3, 5, 7, 11, 13, 17, 19.
Q GCD of 56 and 98 is
+ 14
- 7
- 28
- 2
! Euclid: 98, 56, 42, 14, 0.
Q> What is the output?
| a, b = 0, 1
| for _ in range(6):
|     a, b = b, a + b
| print(a)
+ 8
- 5
- 13
- 6
! The sixth Fibonacci step.
Q What is the complexity of finding a key in a dictionary on average?
+ O(1)
- O(n)
- O(log n)
- O(n²)
! Hash lookup.
Q Which sort repeatedly selects the smallest remaining item?
+ Selection sort
- Bubble sort
- Insertion sort
- Merge sort
! The name describes the idea.
Q A loop that halves n until it reaches 1 takes
+ O(log n)
- O(n)
- O(n²)
- O(1)
! Repeated halving is logarithmic.
Q> What is the output?
| def f(n):
|     return 1 if n == 0 else 2 * f(n - 1)
| print(f(5))
+ 32
- 10
- 16
- 64
! Two to the power 5.
Q> What is the output?
| def f(n):
|     if n == 0:
|         return
|     print(n % 2, end="")
|     f(n // 2)
| f(6)
+ 011
- 110
- 101
- 010
! Remainders come out lowest bit first.
Q You push A, B, C on a stack and pop twice. What is left?
+ A
- C
- B
- Nothing
! C and B leave first.
Q You add A, B, C to a queue and remove twice. What is left?
+ C
- A
- B
- Nothing
! A and B leave first.
Q> What is the output?
| try:
|     print(int("3.5"))
| except ValueError:
|     print("bad")
+ bad
- 3
- 4
- 3.5
! int() cannot parse a decimal string.
Q> What is the output?
| def f():
|     try:
|         return "try"
|     finally:
|         print("finally")
| print(f())
+ finally\ntry
- try\nfinally
- try
- finally
! finally runs before the function actually returns.
Q Which exception does None.upper() raise?
+ AttributeError
- TypeError
- NameError
- KeyError
! None has no upper attribute.
Q Which statement closes a file automatically?
+ with open("a.txt") as f:
- open("a.txt").stay()
- f = open("a.txt")
- import file
! with manages the resource.
Q> What is the output?
| import math
| print(math.floor(-2.5), math.ceil(-2.5))
+ -3 -2
- -2 -3
- -2 -2
- -3 -3
! floor goes down, ceil goes up.
Q> What is the output?
| class A:
|     x = 1
| a = A()
| b = A()
| a.x = 5
| print(b.x, A.x)
+ 1 1
- 5 5
- 5 1
- 1 5
! a.x creates an attribute on a only.
Q> What is the output?
| class A:
|     def who(self):
|         return "A"
|     def show(self):
|         print(self.who())
| class B(A):
|     def who(self):
|         return "B"
| B().show()
+ B
- A
- AB
- Error
! self.who() uses the object's own class.
Q> What is the output?
| class N:
|     def __init__(self, v):
|         self.v = v
|     def __add__(self, o):
|         return N(self.v + o.v)
| print((N(2) + N(3)).v)
+ 5
- 23
- 6
- Error
! __add__ defines the + operator.
Q Which is a pillar of OOP?
+ Encapsulation
- Compilation
- Iteration
- Indentation
! With inheritance, polymorphism and abstraction.
Q> What is the output?
| print([x if x > 0 else 0 for x in [-1, 2, -3]])
+ [0, 2, 0]
- [2]
- [-1, 2, -3]
- [0, 0, 0]
! The condition replaces negatives with 0.
Q> What is the output?
| pairs = dict(zip(["a", "b"], [1, 2, 3]))
| print(pairs)
+ {'a': 1, 'b': 2}
- {'a': 1, 'b': 2, None: 3}
- Error
- [('a', 1), ('b', 2)]
! zip stops at the shortest input.
Q> What is the output?
| g = (i for i in range(3))
| print(sum(g), sum(g))
+ 3 0
- 3 3
- 0 3
- Error
! A generator can be consumed only once.
Q> What is the output?
| print(sorted("banana", reverse=True)[0])
+ n
- a
- b
- z
! n is the largest letter.
Q> What is the output?
| nums = [3, 8, 1]
| print(max(nums) - min(nums), nums.index(max(nums)))
+ 7 1
- 7 8
- 5 1
- 2 0
! 8 - 1 = 7, and 8 is at index 1.
`);
