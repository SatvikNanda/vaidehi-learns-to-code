addChapter('java', String.raw`
@ exceptions | Advanced | 🛟 | Exception Handling | Recover from problems instead of crashing
## What is an exception?
An **exception** is an event that interrupts the normal flow while the program runs.

:::analogy A spare tyre
A puncture should not end the trip. You handle it and drive on.
:::

:::flow The family tree
Throwable
Error (serious, e.g. OutOfMemoryError) and Exception
RuntimeException (unchecked) and other exceptions (checked)
:::

## try, catch, finally
:::code
try {
    int x = 10 / 0;
    System.out.println(x);
} catch (ArithmeticException e) {
    System.out.println("Cannot divide: " + e.getMessage());
} finally {
    System.out.println("Always runs");
}
System.out.println("Program continues");
===
Cannot divide: / by zero
Always runs
Program continues
:::

## Several catches
:::code
try {
    int[] a = new int[2];
    String s = null;
    a[5] = 1;
} catch (ArrayIndexOutOfBoundsException e) {
    System.out.println("Bad index");
} catch (NullPointerException e) {
    System.out.println("Null");
} catch (Exception e) {
    System.out.println("Something else");
}
===
Bad index
:::

Put **specific** exceptions before general ones.

## Common exceptions
| Exception | Cause |
| {{ArithmeticException}} | integer division by zero |
| {{NullPointerException}} | using null as an object |
| {{ArrayIndexOutOfBoundsException}} | bad array index |
| {{NumberFormatException}} | {{Integer.parseInt("abc")}} |
| {{ClassCastException}} | invalid cast |
| {{IOException}} | file or network problem |

## Checked versus unchecked
- **Checked** (like {{IOException}}): the compiler forces you to catch it or declare it with {{throws}}.
- **Unchecked** (subclasses of {{RuntimeException}}): usually programming mistakes.

## throw, throws and your own exceptions
:::code
class LowBalanceException extends Exception {
    LowBalanceException(String msg) { super(msg); }
}

public class Main {
    static int withdraw(int balance, int amt) throws LowBalanceException {
        if (amt > balance) throw new LowBalanceException("Not enough money");
        return balance - amt;
    }

    public static void main(String[] args) {
        try {
            withdraw(100, 500);
        } catch (LowBalanceException e) {
            System.out.println(e.getMessage());
        }
    }
}
===
Not enough money
:::

- {{throw}} actually raises an exception.
- {{throws}} warns that a method might raise one.

## try-with-resources
:::code
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        try (Scanner sc = new Scanner("42")) {
            System.out.println(sc.nextInt());
        }
    }
}
===
42
:::

The resource closes automatically.

## Reading a stack trace
The first line names the exception and message. The lines starting with {{at}} show the path, newest call first. Find the first line that points to **your** file.

:::warn
Never leave a catch block empty. A silent failure is much harder to find than a loud one.
:::

:::real
"Payment failed, please retry" instead of a frozen screen is good exception handling.
:::

:::riddle
{{finally}} and {{return}}: if try returns, does finally still run?
===
**Yes.** finally runs before the method actually leaves.
:::

:::challenge Safe parse
Convert "12a" to a number, printing a friendly message if it fails.
===
Catch NumberFormatException.
===
try {
    System.out.println(Integer.parseInt("12a"));
} catch (NumberFormatException e) {
    System.out.println("That is not a number");
}
:::
@quiz
Q Which block handles an exception?
+ catch
- try
- throw
- throws
! catch receives it.
Q Which block runs whether or not an exception happens?
+ finally
- catch
- else
- default
! Used for clean-up.
Q> What is the output?
| try {
|     System.out.println(1 / 0);
| } catch (ArithmeticException e) {
|     System.out.println("oops");
| }
+ oops
- 0
- Infinity
- 1
! Integer division by zero throws.
Q> What is the output?
| try {
|     System.out.print("a");
| } catch (Exception e) {
|     System.out.print("b");
| } finally {
|     System.out.print("c");
| }
+ ac
- abc
- a
- bc
! No exception, so catch is skipped.
Q What does Integer.parseInt("abc") throw?
+ NumberFormatException
- NullPointerException
- ArithmeticException
- IOException
! Not a number.
Q Which keyword raises an exception?
+ throw
- throws
- raise
- catch
! throws only declares.
Q Which is a checked exception?
+ IOException
- NullPointerException
- ArithmeticException
- ArrayIndexOutOfBoundsException
! It must be handled or declared.
Q> What is the output?
| public class Main {
|     static String f() {
|         try { return "t"; }
|         finally { System.out.print("f "); }
|     }
|     public static void main(String[] args) { System.out.println(f()); }
| }
+ f t
- t f
- t
- f
! finally runs before the value is delivered.
Q To make a checked custom exception, extend
+ Exception
- RuntimeException
- Error
- Object
! Subclasses of Exception (outside RuntimeException) are checked.
Q> What is the output?
| try {
|     String s = null;
|     s.length();
|     System.out.println("A");
| } catch (NullPointerException e) {
|     System.out.println("B");
| }
+ B
- A
- A\nB
- Nothing
! The exception jumps to catch.
`);
