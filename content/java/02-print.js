addChapter('java', String.raw`
@ print | Beginner | 🖨️ | Printing and Comments | print, println, printf and notes for humans
## print versus println
- {{println}} prints and then moves to a new line.
- {{print}} prints and stays on the same line.

:::code
System.out.print("Hello ");
System.out.print("Java ");
System.out.println("World");
System.out.println("Next line");
===
Hello Java World
Next line
:::

:::tip
Short snippets like this one go **inside** the {{main}} method of the program you saw in chapter 1.
:::

## Joining text and numbers with +
:::code
System.out.println("Marks: " + 95);
System.out.println("Sum: " + 2 + 3);
System.out.println("Sum: " + (2 + 3));
System.out.println(2 + 3 + " apples");
===
Marks: 95
Sum: 23
Sum: 5
5 apples
:::

Java reads left to right. Once text is involved, {{+}} joins instead of adding.

## Escape characters
| Write | Meaning |
| {{\n}} | new line |
| {{\t}} | tab |
| {{\"}} | double quote |
| {{\\}} | backslash |

:::code
System.out.println("Line1\nLine2");
System.out.println("She said \"Hi\"");
System.out.println("C:\\Users");
===
Line1
Line2
She said "Hi"
C:\Users
:::

## printf: formatted printing
:::code
String name = "Vaidehi";
int age = 18;
double gpa = 8.756;
System.out.printf("%s is %d years old%n", name, age);
System.out.printf("GPA: %.2f%n", gpa);
===
Vaidehi is 18 years old
GPA: 8.76
:::

| Placeholder | For |
| {{%d}} | whole numbers |
| {{%f}} | decimals ({{%.2f}} = 2 places) |
| {{%s}} | text |
| {{%c}} | one character |
| {{%b}} | boolean |
| {{%n}} | new line |

## Comments
:::code
// a single-line comment
/* a comment
   over many lines */
/** a documentation comment, used by Javadoc */
System.out.println("Comments are ignored");
===
Comments are ignored
:::

:::analogy Sticky notes
Comments are notes stuck on your code for the next reader, which is often you.
:::

:::real
Bills, tickets and bank statements need neat columns and exact decimals: that is what formatted printing is for.
:::

:::riddle
{{System.out.println(1 + 2 + "3" + 4 + 5);}} What prints?
===
**3345**. 1+2 is 3, then "3" makes "33", then 4 and 5 are glued on.
:::

:::challenge Triangle art
Print a 3-row triangle of stars using println.
===
One println per row, with spaces in front.
===
System.out.println("  *");
System.out.println(" ***");
System.out.println("*****");
:::
@quiz
Q> What is the output?
| System.out.print("A");
| System.out.print("B");
+ AB
- A\nB
- A B
- BA
! print does not add a new line.
Q> What is the output?
| System.out.println("5" + 2);
+ 52
- 7
- 5 2
- Error
! With a String, + concatenates.
Q> What is the output?
| System.out.println(5 + 2 + "x");
+ 7x
- 52x
- x7
- 5 2x
! Addition happens first, left to right.
Q> What is the output?
| System.out.println("x" + 5 + 2);
+ x52
- x7
- 7x
- Error
! "x5" then "x52".
Q> What is the output?
| System.out.printf("%.1f", 4.26);
+ 4.3
- 4.2
- 4.26
- 4
! One decimal place, rounded.
Q Which placeholder is for an int in printf?
+ %d
- %i only
- %s only
- %f
! %d means decimal integer.
Q How do you write a single-line comment in Java?
+ // comment
- # comment
- <!-- comment -->
- -- comment
! Java uses //.
Q> What is the output?
| System.out.println("a\nb");
+ a\nb
- ab
- a b
- a/nb
! \n starts a new line.
Q> What is the output?
| // System.out.println("one");
| System.out.println("two");
+ two
- one\ntwo
- one
- Nothing
! The first line is commented out.
Q Which begins and ends a multi-line comment?
+ /* and */
- // and //
- ## and ##
- {* and *}
! Block comments use /* ... */.
`);
