addChapter('java', String.raw`
@ variables | Beginner | 📦 | Variables and Data Types | Typed boxes, each made for one kind of value
## Declaring a variable
In Java you must say **what type** of value a variable holds.

:::code
int age = 18;
double height = 5.4;
char grade = 'A';
boolean isStudent = true;
String name = "Vaidehi";
System.out.println(name + " " + age + " " + height + " " + grade + " " + isStudent);
===
Vaidehi 18 5.4 A true
:::

:::boxes Memory
age = 18 : int
height = 5.4 : double
grade = 'A' : char
isStudent = true : boolean
name = "Vaidehi" : String
:::

:::analogy Containers in a kitchen
A spice box holds spices, a water bottle holds water. You do not pour water into the spice box. Java checks this for you.
:::

## The 8 primitive types
| Type | Size | Holds |
| {{byte}} | 8 bits | -128 to 127 |
| {{short}} | 16 bits | -32,768 to 32,767 |
| {{int}} | 32 bits | about ±2.1 billion |
| {{long}} | 64 bits | very large whole numbers (end with {{L}}) |
| {{float}} | 32 bits | decimals (end with {{f}}) |
| {{double}} | 64 bits | more precise decimals (default) |
| {{char}} | 16 bits | one character in **single** quotes |
| {{boolean}} | - | {{true}} or {{false}} |

{{String}} is **not** primitive. It is a class, which is why it starts with a capital letter.

:::code
long population = 8_000_000_000L;
float price = 9.99f;
System.out.println(population);
System.out.println(price);
System.out.println(Integer.MAX_VALUE);
===
8000000000
9.99
2147483647
:::

## Declare now, assign later
:::code
int a, b = 5;
a = 10;
a = a + b;
System.out.println(a);
===
15
:::

## Constants with final
:::code
final double PI = 3.14159;
System.out.println(PI * 2 * 2);
===
12.56636
:::

Trying to change a {{final}} variable is a compile error.

## var: let Java infer the type
:::code
var city = "Pune";
var count = 3;
System.out.println(city + " " + count);
===
Pune 3
:::

The type is still fixed: {{count = "three"}} would not compile.

## Naming rules
- Letters, digits, {{_}} and {{$}}; cannot start with a digit.
- Not a keyword like {{int}} or {{class}}.
- Style: **camelCase** for variables ({{totalMarks}}), **PascalCase** for classes ({{BankAccount}}), **CAPITALS** for constants.

## Characters are numbers underneath
:::code
char c = 'A';
System.out.println((int) c);
c++;
System.out.println(c);
===
65
B
:::

## Overflow
:::code
int big = Integer.MAX_VALUE;
System.out.println(big + 1);
===
-2147483648
:::

Like a car's odometer rolling over. Use {{long}} for very large values.

:::real
A ride app stores fare as a number, driver name as text and "trip completed" as a boolean.
:::

:::riddle
Which type would you choose for a mobile number?
===
A **String**. You never add phone numbers, they may be too big for int, and leading zeros matter.
:::

:::challenge Swap two numbers
Swap a = 3 and b = 8.
===
Use a third variable.
===
int a = 3, b = 8;
int temp = a;
a = b;
b = temp;
System.out.println(a + " " + b);
:::
@quiz
Q Which type stores whole numbers like 42?
+ int
- boolean
- char
- String
! int is the common integer type.
Q Which is written correctly for a char?
+ char c = 'x';
- char c = "x";
- char c = x;
- Char c = 'x';
! char uses single quotes.
Q Which is NOT a primitive type?
+ String
- int
- double
- boolean
! String is a class.
Q> What is the output?
| int x = 5;
| x = x * 3;
| System.out.println(x);
+ 15
- 5
- 8
- 53
! 5 times 3.
Q What does final mean on a variable?
+ It cannot be reassigned
- It is deleted at the end
- It is printed last
- It is optional
! final makes a constant.
Q Which declaration will not compile?
+ int n = "5";
- double d = 5;
- long l = 5L;
- boolean b = false;
! A String cannot go into an int.
Q> What is the output?
| char c = 'a';
| c++;
| System.out.println(c);
+ b
- a
- 98
- a1
! The next character.
Q Which name follows Java style for a variable?
+ totalMarks
- Total_marks
- TOTALMARKS
- 1total
! camelCase.
Q Which literal is a float?
+ 3.5f
- 3.5
- '3.5'
- 35L
! Without f it is a double.
Q> What is the output?
| int m = Integer.MAX_VALUE;
| System.out.println(m + 1 < 0);
+ true
- false
- 0
- Error
! The value overflows to a negative number.
`);
