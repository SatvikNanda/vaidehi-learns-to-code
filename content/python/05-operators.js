addChapter('python', String.raw`
@ operators | Beginner | ➗ | Operators | Calculate, compare and combine
## Arithmetic operators
| Operator | Meaning | 17 and 5 |
| {{+}} | add | 22 |
| {{-}} | subtract | 12 |
| {{*}} | multiply | 85 |
| {{/}} | divide (always a float) | 3.4 |
| {{//}} | floor divide (whole part) | 3 |
| {{%}} | remainder (modulo) | 2 |
| {{**}} | power | 1419857 |

:::code
print(17 / 5)
print(17 // 5)
print(17 % 5)
print(2 ** 10)
===
3.4
3
2
1024
:::

:::analogy Sharing laddoos
17 laddoos among 5 friends: each gets {{17 // 5 = 3}} and {{17 % 5 = 2}} are left over.
:::

## The superpowers of %
- {{n % 2 == 0}} means n is even.
- {{n % 10}} gives the **last digit** of n.
- {{n // 10}} **removes** the last digit.
- {{(hour + 5) % 24}} wraps around a clock.

:::code
n = 4729
print("last digit:", n % 10)
print("rest:", n // 10)
===
last digit: 9
rest: 472
:::

## Comparison operators (answer True or False)
{{==}} equal, {{!=}} not equal, {{>}} , {{<}} , {{>=}} , {{<=}}

:::code
print(5 == 5.0)
print(5 != 3)
print(3 > 7)
print(1 < 2 < 3)
===
True
True
False
True
:::

:::warn
{{=}} stores a value. {{==}} asks a question. Mixing them up is the most famous bug in programming.
:::

## Logical operators
| A | B | A and B | A or B | not A |
| True | True | True | True | False |
| True | False | False | True | False |
| False | True | False | True | True |
| False | False | False | False | True |

:::analogy Entering an exam hall
You need your hall ticket **and** your ID (both). You can pay by cash **or** UPI (either one).
:::

## Shortcut assignment
{{x += 3}} means {{x = x + 3}}. Similarly {{-=}}, {{*=}}, {{/=}}, {{//=}}, {{%=}}.

## Membership
:::code
print("a" in "mango")
print("z" not in "mango")
===
True
True
:::

## Order of operations
Brackets, then {{**}}, then {{* / // %}}, then {{+ -}}, then comparisons, then {{not}}, {{and}}, {{or}}. When in doubt, add brackets.

:::code
print(2 + 3 * 4)
print((2 + 3) * 4)
===
14
20
:::

:::real
Splitting a restaurant bill, checking whether a year is a leap year, giving every 10th customer a free coffee: all use these operators.
:::

:::riddle The lamp
A lamp is off. You press its switch 1001 times. Is it on or off? Which operator solves it?
===
**On**. {{1001 % 2 = 1}}, an odd number of presses leaves it on.
:::

:::challenge Seconds to time
Convert 3725 seconds into hours, minutes and seconds.
===
Use // 3600 for hours, then work with the remainder.
===
total = 3725
hours = total // 3600
minutes = (total % 3600) // 60
seconds = total % 60
print(hours, "h", minutes, "m", seconds, "s")
:::
@quiz
Q> What is the output?
| print(10 / 2)
+ 5.0
- 5
- 2
- 0
! / always returns a float.
Q> What is the output?
| print(23 // 4, 23 % 4)
+ 5 3
- 5.75 3
- 6 -1
- 3 5
! 4 goes into 23 five times with 3 left.
Q> What is the output?
| print(3 ** 3)
+ 27
- 9
- 6
- 33
! ** is power.
Q> What is the output?
| print(5 + 2 * 3)
+ 11
- 21
- 13
- 10
! Multiplication happens first.
Q> What is the output?
| print(4 > 2 and 2 > 5)
+ False
- True
- 4
- Error
! and needs both sides to be True.
Q> What is the output?
| print(not (3 == 3))
+ False
- True
- None
- 3
! 3 == 3 is True, and not flips it.
Q Which checks that n is even?
+ n % 2 == 0
- n / 2 == 0
- n // 2 == 0
- n % 2 = 0
! An even number leaves no remainder when divided by 2.
Q> What is the output?
| x = 10
| x -= 4
| x *= 2
| print(x)
+ 12
- 6
- 2
- 16
! (10 - 4) * 2.
Q> What is the output?
| print(987 % 10)
+ 7
- 98
- 9
- 87
! % 10 extracts the last digit.
Q> What is the output?
| print(False or True and False)
+ False
- True
- None
- Error
! and is evaluated before or: False or (True and False).
`);
