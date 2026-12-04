addChapter('python', String.raw`
@ variables | Beginner | 📦 | Variables and Data Types | Labelled boxes that remember information
## What is a variable?
A **variable** is a name that refers to a value stored in memory, so you can use it again later.

:::analogy Labelled jars in a kitchen
A jar labelled "sugar" holds sugar. You ask for the jar by its label. You can empty it and fill it with something else, and the label stays.
:::

:::code
name = "Vaidehi"
age = 18
height = 5.4
is_student = True
print(name, age, height, is_student)
===
Vaidehi 18 5.4 True
:::

:::boxes What memory looks like now
name = "Vaidehi" : str
age = 18 : int
height = 5.4 : float
is_student = True : bool
:::

{{=}} does **not** mean "is equal to". It means "**put the value on the right into the name on the left**".

## The basic data types
| Type | Holds | Examples |
| {{int}} | whole numbers | {{7}}, {{-3}}, {{1000000}} |
| {{float}} | decimal numbers | {{3.14}}, {{-0.5}} |
| {{str}} | text | {{"hello"}}, {{"42"}} |
| {{bool}} | yes or no | {{True}}, {{False}} |
| {{NoneType}} | "nothing yet" | {{None}} |

Use {{type()}} to ask Python what something is.

:::code
print(type(10))
print(type(10.0))
print(type("10"))
print(type(10 > 3))
===
<class 'int'>
<class 'float'>
<class 'str'>
<class 'bool'>
:::

## Variables can change
:::trace A score in a game
score = 0
score = score + 10
score = score + 5
print(score)
===
1 ;; score = 0 ;; ;; Create score and store 0.
2 ;; score = 10 ;; ;; Right side first: 0 + 10, then store it back.
3 ;; score = 15 ;; ;; 10 + 5 becomes the new value.
4 ;; score = 15 ;; 15 ;; Print the latest value.
:::

Python is **dynamically typed**: you do not declare a type, and the same name may later hold a different type (best avoided, because it confuses readers).

## Naming rules
- Use letters, digits and underscores. **Cannot start with a digit.**
- No spaces and no symbols like {{-}} or {{@}}.
- Cannot be a keyword such as {{if}}, {{for}} or {{class}}.
- Case matters: {{Age}} and {{age}} are different.
- Style: use **snake_case**, like {{total_marks}}. Write constants in capitals, like {{PI = 3.14159}}.

## Handy tricks
:::code
a, b, c = 1, 2, 3
x = y = 0
a, b = b, a
print(a, b, c, x, y)
===
2 1 3 0 0
:::

:::real
A food delivery app keeps variables like {{cart_total}}, {{delivery_fee}}, {{address}} and {{is_paid}} for every order.
:::

:::riddle The two glasses
You have a glass of juice (a) and a glass of milk (b). How do you swap their contents? And why is Python's version easier?
===
In real life you need a **third empty glass**. In code: {{temp = a}}, {{a = b}}, {{b = temp}}. Python can simply write {{a, b = b, a}}.
:::

:::challenge Your profile card
Store your name, age and city in variables, then print one sentence using all three.
===
Give print several items separated by commas.
===
name = "Vaidehi"
age = 18
city = "Pune"
print(name, "is", age, "years old and lives in", city)
:::
@quiz
Q What does x = 5 mean?
+ Store 5 under the name x
- Check whether x equals 5
- Print 5
- x can never change
! A single = is assignment.
Q Which is a valid variable name?
+ total_marks
- 2marks
- total marks
- total-marks
! Names cannot start with a digit or contain spaces or hyphens.
Q> What is the output?
| x = 10
| x = x + 5
| print(x)
+ 15
- 10
- x + 5
- 105
! The new value replaces the old one.
Q What is the type of 3.0?
+ float
- int
- str
- bool
! A decimal point makes it a float.
Q> What is the output?
| a = "5"
| b = "6"
| print(a + b)
+ 56
- 11
- 5 6
- Error
! These are strings, so + joins them.
Q Which value is a bool?
+ False
- "False"
- 0.0
- None
! True and False without quotes are booleans.
Q> What is the output?
| a, b = 1, 2
| a, b = b, a
| print(a, b)
+ 2 1
- 1 2
- 2 2
- 1 1
! The values are swapped.
Q> What is the output?
| x = 5
| y = x
| x = 9
| print(y)
+ 5
- 9
- x
- Error
! y still refers to the value 5.
Q Which function tells you the type of a value?
+ type()
- kind()
- typeof()
- check()
! type(value) returns its class.
Q What happens when you print a variable that was never created?
+ NameError
- It prints 0
- It prints nothing
- SyntaxError
! Python does not know that name.
`);
