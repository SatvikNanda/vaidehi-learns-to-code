addChapter('java', String.raw`
@ methods | Intermediate | 🧩 | Methods | Name a piece of work and reuse it
## What is a method?
A **method** is a named block of code inside a class. (Python calls these functions.)

:::analogy A vending machine
Insert money and choose (parameters), the machine works, a snack drops out (return value).
:::

:::code
public class Main {
    static int add(int a, int b) {
        return a + b;
    }

    static void greet(String name) {
        System.out.println("Hello, " + name);
    }

    public static void main(String[] args) {
        greet("Vaidehi");
        int result = add(2, 3);
        System.out.println(result * 10);
    }
}
===
Hello, Vaidehi
50
:::

## Anatomy of a method
| Part | Meaning |
| {{static}} | can be called without creating an object |
| {{int}} | type of the value returned |
| {{add}} | method name |
| {{(int a, int b)}} | parameters with their types |
| {{return}} | send the result back |
| {{void}} | returns nothing |

:::trace Following a call
public class Main {
    static int square(int n) {
        return n * n;
    }
    public static void main(String[] args) {
        int a = square(4);
        System.out.println(a);
    }
}
===
5 ;; ;; ;; Java starts in main.
6 ;; ;; ;; main calls square(4).
2 ;; n = 4 ;; ;; Jump into square.
3 ;; n = 4 ;; ;; Return 16.
6 ;; a = 16 ;; ;; Back in main, store the result.
7 ;; a = 16 ;; 16 ;; Print it.
:::

## Method overloading
Same name, different parameter lists.

:::code
public class Main {
    static int area(int side) { return side * side; }
    static int area(int w, int h) { return w * h; }
    static double area(double r) { return 3.14 * r * r; }

    public static void main(String[] args) {
        System.out.println(area(4));
        System.out.println(area(3, 5));
        System.out.println(area(1.0));
    }
}
===
16
15
3.14
:::

## Java passes values
:::code
public class Main {
    static void change(int x) {
        x = 99;
    }
    static void changeFirst(int[] a) {
        a[0] = 99;
    }
    public static void main(String[] args) {
        int n = 5;
        int[] arr = {5};
        change(n);
        changeFirst(arr);
        System.out.println(n + " " + arr[0]);
    }
}
===
5 99
:::

The method gets a **copy**. For arrays and objects the copy is of the **reference**, so both point to the same data.

:::analogy
A photocopy of your notes: scribbling on it does not touch the original. But a copy of your **house address** still leads to the same house.
:::

## Scope
A variable declared inside a method or block exists only there.

## Varargs
:::code
public class Main {
    static int sum(int... nums) {
        int total = 0;
        for (int n : nums) total += n;
        return total;
    }
    public static void main(String[] args) {
        System.out.println(sum(1, 2, 3));
        System.out.println(sum());
    }
}
===
6
0
:::

## Reading a LeetCode method
On LeetCode you never write {{main}}. You get an empty method inside a class called {{Solution}} and fill it in. The **first line tells you almost everything**.

:::code norun
class Solution {
    public List<String> fizzBuzz(int n) {
        // your code goes here
    }
}
:::

| Part | What it tells you |
| {{public}} | LeetCode's code must be able to call it, so keep it |
| {{List<String>}} | the **return type**: you must hand back a list of Strings |
| {{fizzBuzz}} | the method name: never rename it |
| {{int n}} | the **input**: one whole number, called n |

The return type is the hint for the **shape of your answer**:
| Return type | Meaning |
| {{int}} / {{long}} | one number, such as a count or a sum |
| {{boolean}} | yes or no: return {{true}} or {{false}} |
| {{String}} | one piece of text |
| {{int[]}} | an array of numbers (its size is fixed) |
| {{List<Integer>}} | a list that can grow while you build it |
| {{void}} | return nothing: change the input itself (in place) |

:::warn The compiler error everyone meets
If the return type is not {{void}}, **every path must end in a return**. Forgetting it gives "missing return statement". This is the reason a freshly pasted empty LeetCode method does not compile.
:::

## From problem statement to method
Before typing, answer four questions about the problem:
:::flow Think before you type
1. Input: what goes in, and what are its type and limits?
2. Output: what must come out? (the return type tells you)
3. Do a small example by hand, and notice each question you ask along the way
4. Turn those questions into a loop plus if / else, then return
:::

A runnable example with a **different** problem. Return the squares of 1 to n as a list:

:::code
import java.util.*;

public class Main {
    static List<Integer> squares(int n) {
        List<Integer> result = new ArrayList<>();
        for (int i = 1; i <= n; i++) {
            result.add(i * i);
        }
        return result;
    }

    public static void main(String[] args) {
        System.out.println(squares(5));
    }
}
===
[1, 4, 9, 16, 25]
:::

:::satvik
Notice the habit: **make an empty result first, fill it in a loop, return it at the end.** A huge number of LeetCode problems follow this shape.
:::

:::tip Constraints are a hint too
"1 <= n <= 10^4" means a simple loop over n is fast enough. If it said 10^9, a plain loop would be too slow and you would need a cleverer idea.
:::

:::real
{{sendOtp()}}, {{calculateInterest()}}, {{validatePassword()}}: real software is a collection of small, well-named methods.
:::

:::riddle
Can two methods differ **only** in return type?
===
**No.** Overloading needs different parameter lists, otherwise Java cannot tell which one you mean.
:::

:::challenge isEven
Write isEven(int n) returning a boolean.
===
Return n % 2 == 0 directly.
===
public class Main {
    static boolean isEven(int n) {
        return n % 2 == 0;
    }
    public static void main(String[] args) {
        System.out.println(isEven(10) + " " + isEven(7));
    }
}
:::
@quiz
Q What does void mean?
+ The method returns nothing
- The method takes nothing
- The method is empty
- The method is private
! No return value.
Q Which keyword sends a value back?
+ return
- send
- break
- output
! return ends the method with a value.
Q> What is the output?
| public class Main {
|     static int f(int x) { return x * 2; }
|     public static void main(String[] args) {
|         System.out.println(f(f(3)));
|     }
| }
+ 12
- 6
- 9
- 36
! f(3)=6, f(6)=12.
Q What is method overloading?
+ Same name with different parameter lists
- Too many lines in a method
- Calling a method twice
- Returning two values
! The parameters distinguish them.
Q> What is the output?
| public class Main {
|     static void f(int a) { a++; }
|     public static void main(String[] args) {
|         int a = 5;
|         f(a);
|         System.out.println(a);
|     }
| }
+ 5
- 6
- 4
- Error
! Only the copy was changed.
Q> What is the output?
| public class Main {
|     static void f(int[] a) { a[0] = 7; }
|     public static void main(String[] args) {
|         int[] x = {1, 2};
|         f(x);
|         System.out.println(x[0]);
|     }
| }
+ 7
- 1
- 2
- Error
! The method changed the shared array.
Q The variables listed in a method definition are called
+ parameters
- returns
- packages
- loops
! They receive the arguments.
Q Where can a local variable be used?
+ Only inside the block where it is declared
- Anywhere in the program
- Only in main
- In every class
! That is its scope.
Q> What is the output?
| public class Main {
|     static String t(int x) { return "int"; }
|     static String t(double x) { return "double"; }
|     public static void main(String[] args) {
|         System.out.println(t(5) + " " + t(5.0));
|     }
| }
+ int double
- double int
- int int
- double double
! The best matching overload is chosen.
Q What must a method declared as int always do on every path?
+ Return an int or throw
- Print an int
- Take an int
- Be named int
! The compiler enforces it.
Q A LeetCode method starts with public List<String> solve(int n). What must it return?
+ A list of Strings
- A single String
- An int
- Nothing
! The return type comes before the method name.
Q What is the usual shape of a solution that returns a list of results?
+ Make an empty list, fill it in a loop, return it
- Return the list before the loop
- Use recursion only
- Print each result instead
! Build, then return.
`);
