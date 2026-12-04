addChapter('java', String.raw`
@ operators | Beginner | ➗ | Operators | Arithmetic, comparison, logic and shortcuts
## Arithmetic
| Operator | Meaning | 17 and 5 |
| {{+}} | add | 22 |
| {{-}} | subtract | 12 |
| {{*}} | multiply | 85 |
| {{/}} | divide (whole for ints) | 3 |
| {{%}} | remainder | 2 |

Java has no power operator. Use {{Math.pow}}.

:::code
System.out.println(17 / 5);
System.out.println(17 % 5);
System.out.println(Math.pow(2, 10));
System.out.println(Math.sqrt(49));
===
3
2
1024.0
7.0
:::

:::analogy Packing eggs
17 eggs into boxes of 5: {{17 / 5 = 3}} full boxes and {{17 % 5 = 2}} loose eggs.
:::

## Increment and decrement
:::trace Post versus pre
int x = 5;
int a = x++;
int b = ++x;
System.out.println(a + " " + b + " " + x);
===
1 ;; x = 5 ;; ;; Start at 5.
2 ;; x = 6 ~ a = 5 ;; ;; x++ hands over the OLD value, then adds 1.
3 ;; x = 7 ~ a = 5 ~ b = 7 ;; ;; ++x adds first, then hands over the NEW value.
4 ;; x = 7 ~ a = 5 ~ b = 7 ;; 5 7 7 ;; The result.
:::

## Comparison
{{==}}, {{!=}}, {{>}}, {{<}}, {{>=}}, {{<=}} give {{true}} or {{false}}.

## Logical
| Operator | Meaning |
| {{&&}} | and: both true |
| {{||}} | or: at least one true |
| {{!}} | not: flips |

:::code
int age = 20;
boolean hasId = false;
System.out.println(age >= 18 && hasId);
System.out.println(age >= 18 || hasId);
System.out.println(!hasId);
===
false
true
true
:::

**Short-circuit**: in {{a && b}}, if a is false, b is never checked.

:::code
int d = 0;
System.out.println(d != 0 && 10 / d > 1);
===
false
:::

## Assignment shortcuts
{{+=}}, {{-=}}, {{*=}}, {{/=}}, {{%=}}

## The ternary operator
:::code
int marks = 35;
String result = marks >= 40 ? "Pass" : "Fail";
System.out.println(result);
===
Fail
:::

## Bit operators (a peek)
:::code
System.out.println(5 & 3);
System.out.println(5 | 3);
System.out.println(5 ^ 3);
System.out.println(1 << 4);
===
1
7
6
16
:::

## Precedence
Brackets, then {{++ -- !}}, then {{* / %}}, then {{+ -}}, then comparisons, then {{&&}}, then {{||}}, then assignment.

:::real
Discounts, tax, age checks and "is the cart empty?" are all operators at work.
:::

:::riddle
Without using + can you double the number 6 with a bit operator?
===
**6 << 1** gives 12. Shifting left by one place multiplies by two.
:::

:::challenge Split the bill
A bill of 1250 is split among 4 friends. Print each share in whole rupees and the leftover.
===
Use / and %.
===
int bill = 1250;
System.out.println("Each: " + bill / 4);
System.out.println("Left: " + bill % 4);
:::
@quiz
Q> What is the output?
| System.out.println(20 % 6);
+ 2
- 3
- 6
- 0
! 20 = 3 x 6 + 2.
Q> What is the output?
| System.out.println(2 + 3 * 4);
+ 14
- 20
- 24
- 9
! Multiplication first.
Q> What is the output?
| int i = 3;
| System.out.println(i++);
| System.out.println(i);
+ 3\n4
- 4\n4
- 3\n3
- 4\n5
! Post-increment prints the old value.
Q> What is the output?
| int i = 3;
| System.out.println(++i);
+ 4
- 3
- 5
- 31
! Pre-increment adds first.
Q Which operator means logical AND?
+ &&
- and
- ||
- &!
! Java uses &&.
Q> What is the output?
| System.out.println(true || false && false);
+ true
- false
- 0
- Error
! && is evaluated first.
Q> What is the output?
| int a = 8;
| a /= 2;
| a += 3;
| System.out.println(a);
+ 7
- 4
- 11
- 5
! 8/2 = 4, plus 3.
Q> What is the output?
| int n = 7;
| System.out.println(n % 2 == 0 ? "even" : "odd");
+ odd
- even
- 1
- true
! 7 % 2 is 1.
Q Which computes 3 to the power 4?
+ Math.pow(3, 4)
- 3 ** 4
- 3 ^ 4
- pow3(4)
! In Java ^ is XOR, not power.
Q> What is the output?
| System.out.println(10 > 5 && !(2 > 1));
+ false
- true
- 10
- Error
! !(true) is false.
`);
