addChapter('java', String.raw`
@ input | Beginner | ⌨️ | Input and Type Casting | Read what the user types, and convert between types
## The Scanner
Java reads keyboard input with a ready-made class called {{Scanner}}.

:::code
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Name: ");
        String name = sc.nextLine();
        System.out.print("Age: ");
        int age = sc.nextInt();
        System.out.println();
        System.out.println(name + " will be " + (age + 1));
    }
}
===
Name: Age:
Vaidehi will be 19
===
Vaidehi
18
:::

| Method | Reads |
| {{nextInt()}} | a whole number |
| {{nextDouble()}} | a decimal |
| {{next()}} | one word |
| {{nextLine()}} | a whole line |
| {{nextBoolean()}} | true or false |

:::analogy A receptionist
The Scanner waits at the desk and collects what you hand over, in the form you asked for.
:::

:::warn The famous nextLine trap
{{nextInt()}} reads the number but leaves the Enter key behind. A following {{nextLine()}} returns an empty line. Call {{sc.nextLine();}} once to clear it.
:::

## Widening: automatic and safe
:::flow Small box into bigger box
byte → short → int → long → float → double
:::

:::code
int a = 10;
double d = a;
System.out.println(d);
===
10.0
:::

## Narrowing: you must ask for it
:::code
double price = 99.99;
int rupees = (int) price;
System.out.println(rupees);
System.out.println(Math.round(price));
System.out.println((byte) 130);
===
99
100
-126
:::

The cast {{(int)}} **chops** the decimals. Casting to a too-small type can give surprising values.

:::analogy
Pouring a big bottle into a small cup: you must decide to do it, and something may spill.
:::

## Integer division surprise
:::code
System.out.println(7 / 2);
System.out.println(7 / 2.0);
System.out.println((double) 7 / 2);
===
3
3.5
3.5
:::

## Text to number and back
:::code
int n = Integer.parseInt("42");
double d = Double.parseDouble("2.5");
String s = String.valueOf(100);
System.out.println(n + 1);
System.out.println(d * 2);
System.out.println(s + 1);
===
43
5.0
1001
:::

:::real
ATM amounts, form fields and file contents arrive as raw input and must be converted to the right type.
:::

:::riddle
{{int total = 5, count = 2; double avg = total / count;}} What is avg?
===
**2.0**, not 2.5. The division happens between two ints first. Cast one side to double.
:::

:::challenge Simple calculator
Read two integers and print their sum and product.
===
Use sc.nextInt() twice.
===
Scanner sc = new Scanner(System.in);
int a = sc.nextInt();
int b = sc.nextInt();
System.out.println("Sum " + (a + b));
System.out.println("Product " + a * b);
:::
@quiz
Q Which class is commonly used for keyboard input?
+ Scanner
- Printer
- Reader3000
- System.out
! java.util.Scanner.
Q Which import is needed for Scanner?
+ import java.util.Scanner;
- import java.io.Scanner;
- include Scanner;
- import Scanner from java;
! It lives in java.util.
Q Which method reads a full line?
+ nextLine()
- next()
- nextInt()
- readAll()
! next() reads only one word.
Q> What is the output?
| System.out.println(9 / 2);
+ 4
- 4.5
- 5
- 4.0
! int divided by int gives int.
Q> What is the output?
| System.out.println((int) 5.9);
+ 5
- 6
- 5.9
- Error
! Casting truncates.
Q> What is the output?
| double d = 7;
| System.out.println(d);
+ 7.0
- 7
- 7.00
- Error
! int widens to double.
Q Which needs an explicit cast?
+ double to int
- int to long
- int to double
- byte to int
! Narrowing may lose data.
Q> What is the output?
| System.out.println(Integer.parseInt("12") + 8);
+ 20
- 128
- 12 8
- Error
! parseInt converts the text.
Q> What is the output?
| System.out.println(String.valueOf(5) + 5);
+ 55
- 10
- 5
- Error
! The first is now a String.
Q> What is the output?
| int a = 7, b = 2;
| System.out.println((double) a / b);
+ 3.5
- 3.0
- 3
- 4
! a becomes a double before dividing.
`);
