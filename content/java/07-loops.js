addChapter('java', String.raw`
@ loops | Beginner | 🔁 | Loops | for, while, do-while and patterns
## Three kinds of loops
| Loop | Use when |
| {{for}} | you know how many times |
| {{while}} | you repeat while a condition holds |
| {{do-while}} | the body must run at least once |

## for
:::code
for (int i = 1; i <= 5; i++) {
    System.out.print(i + " ");
}
===
1 2 3 4 5
:::

:::flow The three parts of a for loop
start: int i = 1 (runs once)
? condition i <= 5 | run the body | leave the loop
update: i++, then check the condition again
:::

:::trace Sum of 1 to 3
int total = 0;
for (int i = 1; i <= 3; i++) {
    total += i;
}
System.out.println(total);
===
1 ;; total = 0 ;; ;; Start empty.
2 ;; total = 0 ~ i = 1 ;; ;; i starts at 1.
3 ;; total = 1 ~ i = 1 ;; ;; Add i.
2 ;; total = 1 ~ i = 2 ;; ;; i++ and check.
3 ;; total = 3 ~ i = 2 ;; ;; Add 2.
2 ;; total = 3 ~ i = 3 ;; ;; Again.
3 ;; total = 6 ~ i = 3 ;; ;; Add 3.
5 ;; total = 6 ;; 6 ;; i becomes 4, the loop ends.
:::

## while
:::code
int fuel = 3;
while (fuel > 0) {
    System.out.println("Driving, fuel " + fuel);
    fuel--;
}
===
Driving, fuel 3
Driving, fuel 2
Driving, fuel 1
:::

## do-while
:::code
int n = 100;
do {
    System.out.println("Runs once even though n is " + n);
} while (n < 10);
===
Runs once even though n is 100
:::

:::analogy
**while**: check the water before jumping. **do-while**: taste the dish first, then decide whether to add more salt.
:::

## break and continue
:::code
for (int i = 1; i <= 10; i++) {
    if (i == 3) continue;
    if (i == 6) break;
    System.out.print(i + " ");
}
===
1 2 4 5
:::

## Nested loops and patterns
:::code
for (int row = 1; row <= 4; row++) {
    for (int col = 1; col <= row; col++) {
        System.out.print("*");
    }
    System.out.println();
}
===
*
**
***
****
:::

:::code
int n = 4;
for (int row = 1; row <= n; row++) {
    System.out.println(" ".repeat(n - row) + "*".repeat(2 * row - 1));
}
===
   *
  ***
 *****
*******
:::

:::warn
A condition that never becomes false creates an infinite loop. Also watch for **off-by-one** errors: {{i < 5}} and {{i <= 5}} differ by one round.
:::

:::real
Processing every transaction of the day, retrying a failed connection, and the main loop of a game.
:::

:::riddle Handshakes
10 people each shake hands once with every other person. How many handshakes?
===
**45**. Nested loops with {{j = i + 1}} count each pair once: 10 × 9 / 2.
:::

:::challenge Count the handshakes
Prove the riddle with code.
===
The inner loop starts at i + 1.
===
int count = 0;
for (int i = 0; i < 10; i++)
    for (int j = i + 1; j < 10; j++)
        count++;
System.out.println(count);
:::

:::challenge FizzBuzz
Print 1 to 15 with Fizz, Buzz and FizzBuzz.
===
Test divisibility by 15 first.
===
for (int i = 1; i <= 15; i++) {
    if (i % 15 == 0) System.out.println("FizzBuzz");
    else if (i % 3 == 0) System.out.println("Fizz");
    else if (i % 5 == 0) System.out.println("Buzz");
    else System.out.println(i);
}
:::
@quiz
Q> What is the output?
| for (int i = 0; i < 3; i++) System.out.print(i);
+ 012
- 123
- 0123
- 3
! i takes 0, 1, 2.
Q Which loop always runs its body at least once?
+ do-while
- while
- for
- none of them
! The check comes after the body.
Q> What is the output?
| int s = 0;
| for (int i = 1; i <= 4; i++) s += i;
| System.out.println(s);
+ 10
- 6
- 15
- 4
! 1+2+3+4.
Q> What is the output?
| int i = 10;
| while (i > 0) i -= 3;
| System.out.println(i);
+ -2
- 0
- 1
- 3
! 10, 7, 4, 1, -2.
Q What does continue do?
+ Skips to the next iteration
- Leaves the loop
- Restarts the program
- Pauses forever
! The rest of the body is skipped.
Q> What is the output?
| for (int i = 5; i > 0; i -= 2) System.out.print(i + " ");
+ 5 3 1
- 5 4 3 2 1
- 5 3 1 -1
- 4 2
! Steps of -2 while positive.
Q> How many stars are printed?
| for (int i = 0; i < 3; i++)
|     for (int j = 0; j < 4; j++)
|         System.out.print("*");
+ ************
- *******
- ****
- ***
! 3 x 4 = 12.
Q> What is the output?
| int n = 1234, count = 0;
| while (n > 0) { n /= 10; count++; }
| System.out.println(count);
+ 4
- 3
- 10
- 1234
! One round per digit.
Q> What is the output?
| for (int i = 0; i < 10; i++) {
|     if (i == 2) break;
|     System.out.println(i);
| }
+ 0\n1
- 0\n1\n2
- 2
- 1\n2
! The loop stops when i is 2.
Q What does for(;;) {} create?
+ An infinite loop
- A syntax error
- A loop that runs once
- A loop that never runs
! With no condition it never stops.
`);
