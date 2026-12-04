addChapter('python', String.raw`
@ functions | Intermediate | 🧩 | Functions | Build your own commands and reuse them
## What is a function?
A **function** is a named block of code that does one job. You define it once and **call** it as often as you like.

:::analogy A juice machine
Put in fruit (**parameters**), the machine does its work (**body**), and juice comes out (**return value**). You do not need to know its insides to use it.
:::

:::flow
📥 Arguments go in: add(2, 3)
⚙️ The body runs
📤 return sends the result back
:::

:::code
def greet(name):
    print(f"Hello, {name}!")

greet("Vaidehi")
greet("Satvik")
===
Hello, Vaidehi!
Hello, Satvik!
:::

## return versus print
:::code
def add(a, b):
    return a + b

result = add(2, 3)
print(result * 10)
===
50
:::

{{print}} only **shows** something. {{return}} **gives it back** so your code can use it. A function without return gives back {{None}}.

:::trace Calling a function
def square(n):
    return n * n

a = square(4)
print(a)
===
1 ;; ;; ;; Python notes the function but does not run its body yet.
4 ;; ;; ;; We call square(4).
1 ;; n = 4 ;; ;; Jump into the function with n = 4.
2 ;; n = 4 ;; ;; Return 16 to the caller.
4 ;; a = 16 ;; ;; The call is replaced by the result.
5 ;; a = 16 ;; 16 ;; Show it.
:::

## Kinds of arguments
:::code
def order(item, qty=1, note="none"):
    print(item, qty, note)

order("dosa")
order("idli", 3)
order("vada", note="extra chutney")
===
dosa 1 none
idli 3 none
vada 1 extra chutney
:::

- **Positional** arguments are matched by order.
- **Keyword** arguments are matched by name.
- **Default** values are used when you pass nothing.

## Any number of arguments
:::code
def total(*prices):
    return sum(prices)

def profile(**details):
    for k, v in details.items():
        print(k, "=", v)

print(total(10, 20, 30))
profile(name="Vaidehi", year=1)
===
60
name = Vaidehi
year = 1
:::

## Returning several values
:::code
def stats(nums):
    return min(nums), max(nums)

low, high = stats([4, 1, 9])
print(low, high)
===
1 9
:::

## Scope: where a variable lives
Variables created inside a function are **local** and disappear when it ends.

:::code
x = 10
def change():
    x = 99
    print("inside", x)

change()
print("outside", x)
===
inside 99
outside 10
:::

(The {{global}} keyword can change an outer variable, but returning values is cleaner.)

## Docstrings
:::code
def area(r):
    """Return the area of a circle of radius r."""
    return 3.14159 * r * r

print(round(area(2), 2))
===
12.57
:::

## Built-in functions you already know
{{print}}, {{input}}, {{len}}, {{sum}}, {{max}}, {{min}}, {{abs}}, {{round}}, {{sorted}}, {{type}}, {{range}}.

:::real
"Calculate GST", "send OTP", "resize photo": large apps are thousands of small functions working together.
:::

:::riddle
A function prints 5 but has no return. What does {{x = f()}} store in x?
===
**None**. Printing and returning are different things.
:::

:::challenge Is it a palindrome?
Write is_palindrome(word) returning True if the word reads the same backwards.
===
Compare the word with word[::-1].
===
def is_palindrome(word):
    word = word.lower()
    return word == word[::-1]

print(is_palindrome("Madam"))
print(is_palindrome("robot"))
:::
@quiz
Q Which keyword defines a function?
+ def
- func
- function
- define
! def name(parameters):
Q> What is the output?
| def f(a, b=2):
|     return a * b
| print(f(5))
+ 10
- 5
- 7
- Error
! b uses its default, 2.
Q> What is the output?
| def f():
|     print("A")
| x = f()
| print(x)
+ A\nNone
- A\nA
- None
- A
! f prints A and returns None.
Q> What is the output?
| def f(x):
|     return x + 1
| print(f(f(f(0))))
+ 3
- 1
- 0
- 4
! Each call adds one.
Q> What is the output?
| n = 5
| def f():
|     n = 10
| f()
| print(n)
+ 5
- 10
- None
- Error
! The inner n is a local variable.
Q> What is the output?
| def f(a, b):
|     return a - b
| print(f(b=1, a=10))
+ 9
- -9
- 11
- Error
! Keyword arguments are matched by name.
Q> What is the output?
| def f(*args):
|     return len(args)
| print(f(1, 2, 3))
+ 3
- 6
- 1
- Error
! *args collects the arguments into a tuple.
Q> What is the output?
| def f():
|     return 1
|     return 2
| print(f())
+ 1
- 2
- 1\n2
- 3
! return ends the function immediately.
Q What happens if a function is defined but never called?
+ Its body does not run
- It runs once automatically
- It runs when the program ends
- It causes an error
! Defining and calling are separate.
Q What are the names in def f(a, b) called?
+ Parameters
- Return values
- Keywords
- Modules
! Parameters receive the arguments passed in a call.
`);
