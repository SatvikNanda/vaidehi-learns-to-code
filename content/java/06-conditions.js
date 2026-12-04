addChapter('java', String.raw`
@ conditions | Beginner | 🚦 | If, Else and Switch | Let programs make decisions
## if and else
:::code
int marks = 82;
if (marks >= 40) {
    System.out.println("Passed");
} else {
    System.out.println("Try again");
}
===
Passed
:::

The condition goes in **round brackets** and must be a {{boolean}}.

:::flow
? marks >= 40? | print "Passed" | print "Try again"
continue the program
:::

## else if ladder
:::trace Traffic light
String light = "yellow";
if (light.equals("red")) {
    System.out.println("Stop");
} else if (light.equals("yellow")) {
    System.out.println("Slow down");
} else {
    System.out.println("Go");
}
===
1 ;; light = "yellow" ;; ;; The signal.
2 ;; light = "yellow" ;; ;; Is it red? No.
4 ;; light = "yellow" ;; ;; Is it yellow? Yes.
5 ;; light = "yellow" ;; Slow down ;; Only this branch runs.
:::

:::warn Comparing Strings
Use {{a.equals(b)}}, **not** {{a == b}}. {{==}} asks whether both are the same object in memory.
:::

:::code
String a = "hi";
String b = new String("hi");
System.out.println(a == b);
System.out.println(a.equals(b));
===
false
true
:::

## Nested if
:::code
int age = 20;
boolean ticket = true;
if (age >= 18) {
    if (ticket) {
        System.out.println("Enjoy the show");
    } else {
        System.out.println("Buy a ticket");
    }
}
===
Enjoy the show
:::

## switch: one value, many cases
:::code
int day = 3;
switch (day) {
    case 1:
        System.out.println("Mon");
        break;
    case 3:
        System.out.println("Wed");
        break;
    default:
        System.out.println("Other");
}
===
Wed
:::

Without {{break}}, execution **falls through** into the next case.

:::code
int x = 1;
switch (x) {
    case 1:
        System.out.println("one");
    case 2:
        System.out.println("two");
        break;
    case 3:
        System.out.println("three");
}
===
one
two
:::

## The modern switch
:::code
int month = 4;
String season = switch (month) {
    case 12, 1, 2 -> "Winter";
    case 3, 4, 5 -> "Summer";
    case 6, 7, 8, 9 -> "Monsoon";
    default -> "Autumn";
};
System.out.println(season);
===
Summer
:::

No {{break}} needed, and it can produce a value.

:::analogy A lift
Press floor 3 and you go straight to floor 3. {{switch}} jumps to the matching case.
:::

:::real
Menus ("press 1 for balance"), login checks, game controls and grading systems.
:::

:::riddle
Can {{if (x = 5)}} compile when x is an int?
===
**No.** {{x = 5}} is an int value, not a boolean. Java protects you from this bug.
:::

:::challenge Largest of three
Find the largest of 14, 92 and 37.
===
Combine comparisons with &&.
===
int a = 14, b = 92, c = 37;
if (a >= b && a >= c) System.out.println(a);
else if (b >= c) System.out.println(b);
else System.out.println(c);
:::

:::challenge Leap year
Check whether 2100 is a leap year.
===
Divisible by 400, or divisible by 4 and not by 100.
===
int y = 2100;
boolean leap = (y % 400 == 0) || (y % 4 == 0 && y % 100 != 0);
System.out.println(leap ? "Leap" : "Not leap");
:::
@quiz
Q What type must an if condition be?
+ boolean
- int
- String
- any type
! Java requires true or false.
Q> What is the output?
| int x = 10;
| if (x > 5) System.out.println("A");
| else System.out.println("B");
+ A
- B
- A\nB
- Nothing
! 10 > 5.
Q> What is the output?
| int m = 95;
| if (m > 50) System.out.println("P");
| else if (m > 90) System.out.println("Q");
+ P
- Q
- P\nQ
- Nothing
! The first true branch wins.
Q How should two Strings be compared for equal text?
+ a.equals(b)
- a == b
- a = b
- a.same(b)
! equals compares content.
Q What does break do in a classic switch?
+ Stops fall-through by leaving the switch
- Ends the program
- Restarts the switch
- Skips the default only
! Without it the next case also runs.
Q> What is the output?
| int k = 2;
| switch (k) {
|     case 1: System.out.println("a");
|     case 2: System.out.println("b");
|     case 3: System.out.println("c");
| }
+ b\nc
- b
- a\nb\nc
- c
! Fall-through from case 2.
Q What does default do in a switch?
+ Runs when no case matches
- Runs first every time
- Is required in every switch
- Ends the program
! It is the fallback.
Q> What is the output?
| String s = switch (3) { case 1 -> "one"; case 3 -> "three"; default -> "?"; };
| System.out.println(s);
+ three
- one
- ?
- 3
! The arrow case for 3.
Q> What is the output?
| int n = 5;
| if (n > 0)
|     if (n > 10) System.out.println("big");
|     else System.out.println("small");
+ small
- big
- Nothing
- big\nsmall
! else pairs with the nearest if.
Q> What is the output?
| int a = 4;
| if (a > 2); { System.out.println("hi"); }
| a = 0;
| if (a > 2); { System.out.println("yo"); }
+ hi\nyo
- hi
- yo
- Nothing
! The stray semicolon ends the if, so the blocks always run.
`);
