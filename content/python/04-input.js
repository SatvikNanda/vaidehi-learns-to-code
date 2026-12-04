addChapter('python', String.raw`
@ input | Beginner | ⌨️ | Input and Type Conversion | Let your program talk with the person using it
## Asking questions with input()
So far your programs always did the same thing. {{input()}} waits for the user to type something and press Enter.

:::code
name = input("What is your name? ")
print("Nice to meet you,", name)
===
What is your name? Nice to meet you, Vaidehi
===
Vaidehi
:::

:::analogy A shopkeeper
"What would you like?" The shopkeeper waits, listens, and then acts on your answer. {{input()}} is that question.
:::

## The golden rule: input() always gives text
Even if you type {{18}}, you receive the string {{"18"}}.

:::code
a = "7"
b = "8"
print(a + b)
print(int(a) + int(b))
===
78
15
:::

## Converting between types
| Function | Turns the value into | Example |
| {{int()}} | whole number | {{int("42")}} gives {{42}} |
| {{float()}} | decimal number | {{float("2.5")}} gives {{2.5}} |
| {{str()}} | text | {{str(99)}} gives {{"99"}} |
| {{bool()}} | True or False | {{bool(0)}} gives {{False}} |

:::flow What happens to a typed number
⌨️ User types 18
📝 input() returns the text "18"
🔄 int() converts it to the number 18
➕ Now you can do maths with it
:::

:::code
age = int(input("Your age: "))
print("Next year you will be", age + 1)
===
Your age: Next year you will be 19
===
18
:::

## Reading several values on one line
:::code
a, b = input("Two numbers: ").split()
print(int(a) * int(b))
===
Two numbers: 42
===
6 7
:::

{{split()}} cuts the text at spaces.

## f-strings: the neatest way to build sentences
Put {{f}} before the quotes and place variables inside curly braces.

:::code
item = "samosa"
price = 15
count = 4
print(f"{count} {item}s cost Rs {price * count}")
print(f"Average: {10 / 3:.2f}")
===
4 samosas cost Rs 60
Average: 3.33
:::

{{:.2f}} means "show 2 digits after the decimal point".

:::warn
{{int("hello")}} or {{int("3.5")}} raises a **ValueError**. For decimals use {{float("3.5")}}. Note that {{int(3.9)}} gives {{3}}: it chops the decimal part, it does not round. Use {{round()}} to round.
:::

:::real
Login forms, calculator apps, search boxes: all take input as text and convert it when needed.
:::

:::riddle
{{int(input())}} receives 5. What is {{x * 3}} if you forget the {{int}}?
===
**555**. A string times 3 repeats the string. A very common beginner bug!
:::

:::challenge Birth year calculator
Ask for the current year and the user's age, then print the approximate birth year.
===
Convert both inputs with int().
===
year = int(input("Current year: "))
age = int(input("Your age: "))
print(f"You were born around {year - age}")
:::
@quiz
Q What type does input() return?
+ str
- int
- float
- It depends on what is typed
! input() always returns a string.
Q> What is the output?
| print(int("12") + 3)
+ 15
- 123
- 12 + 3
- Error
! int turns "12" into the number 12.
Q> What is the output?
| print(str(12) + str(3))
+ 123
- 15
- 12 3
- Error
! Strings are joined, not added.
Q> What is the output?
| print(int(7.9))
+ 7
- 8
- 7.9
- Error
! int() drops the decimal part.
Q> What is the output?
| n = 4
| print(f"Square of {n} is {n * n}")
+ Square of 4 is 16
- Square of {n} is {n * n}
- Square of 4 is 4 * 4
- Square of n is n * n
! f-strings evaluate the expressions in braces.
Q What happens with int("abc")?
+ ValueError
- It gives 0
- It gives "abc"
- It gives None
! "abc" is not a valid number.
Q> What is the output?
| print(f"{3.14159:.2f}")
+ 3.14
- 3.14159
- 3.1
- .2f
! .2f keeps two decimal places.
Q> What is the output?
| print("5" * 3)
+ 555
- 15
- 53
- Error
! The string is repeated three times.
Q What does "a b c".split() give?
+ ['a', 'b', 'c']
- "abc"
- ['a b c']
- 3
! split() breaks text at spaces into a list.
Q Which converts "2.5" into a number correctly?
+ float("2.5")
- int("2.5")
- str("2.5")
- number("2.5")
! float handles decimals; int("2.5") raises an error.
`);
