addChapter('java', String.raw`
@ recursion | Intermediate | 🪆 | Recursion, Stacks and Queues | Methods that call themselves
## Recursion
:::analogy Mirrors and dolls
Russian dolls: open one, find a smaller one, until the tiny solid doll. That last doll is the **base case**.
:::

:::code
public class Main {
    static int factorial(int n) {
        if (n <= 1) return 1;
        return n * factorial(n - 1);
    }
    public static void main(String[] args) {
        System.out.println(factorial(5));
    }
}
===
120
:::

:::flow factorial(3)
3 × factorial(2)
2 × factorial(1)
factorial(1) returns 1 (base case)
back up: 2 × 1 = 2, then 3 × 2 = 6
:::

:::code
public class Main {
    static int fib(int n) {
        return n < 2 ? n : fib(n - 1) + fib(n - 2);
    }
    static int digitSum(int n) {
        return n == 0 ? 0 : n % 10 + digitSum(n / 10);
    }
    static String reverse(String s) {
        return s.length() <= 1 ? s : reverse(s.substring(1)) + s.charAt(0);
    }
    public static void main(String[] args) {
        System.out.println(fib(10));
        System.out.println(digitSum(987));
        System.out.println(reverse("code"));
    }
}
===
55
24
edoc
:::

:::warn
Missing base case causes **StackOverflowError**.
:::

## The call stack
Each call is placed on a **stack**. The last call finishes first.

## Stack: last in, first out
:::code
import java.util.ArrayDeque;
import java.util.Deque;

public class Main {
    public static void main(String[] args) {
        Deque<String> stack = new ArrayDeque<>();
        stack.push("page1");
        stack.push("page2");
        System.out.println(stack.peek());
        System.out.println(stack.pop());
        System.out.println(stack.pop());
        System.out.println(stack.isEmpty());
    }
}
===
page2
page2
page1
true
:::

## Queue: first in, first out
:::code
import java.util.ArrayDeque;
import java.util.Queue;

public class Main {
    public static void main(String[] args) {
        Queue<String> q = new ArrayDeque<>();
        q.offer("Asha");
        q.offer("Binu");
        System.out.println(q.poll());
        System.out.println(q.size());
    }
}
===
Asha
1
:::

:::analogy
Stack: a pile of plates. Queue: a line at a ticket counter.
:::

:::real
Undo and Back buttons (stack), printer jobs (queue), exploring folders inside folders (recursion).
:::

:::riddle Stairs
You climb 1 or 2 steps at a time. How many ways to climb 4 steps?
===
**5**. ways(n) = ways(n-1) + ways(n-2): 1, 2, 3, 5.
:::

:::challenge Count the ways
Write a recursive method for the stairs riddle, for 10 steps.
===
Base cases: ways(1) = 1, ways(2) = 2.
===
public class Main {
    static int ways(int n) {
        if (n <= 2) return n;
        return ways(n - 1) + ways(n - 2);
    }
    public static void main(String[] args) {
        System.out.println(ways(10));
    }
}
:::
@quiz
Q What is a base case?
+ The condition that ends recursion
- The first method in a class
- The main method
- A type of loop
! It returns without recursing.
Q> What is the output?
| public class Main {
|     static int f(int n) { return n == 0 ? 0 : n + f(n - 1); }
|     public static void main(String[] args) {
|         System.out.println(f(5));
|     }
| }
+ 15
- 5
- 120
- 0
! 5+4+3+2+1.
Q Which error results from infinite recursion?
+ StackOverflowError
- NullPointerException
- ArithmeticException
- IOException
! The call stack fills up.
Q> What is the output?
| public class Main {
|     static void f(int n) {
|         if (n == 0) return;
|         f(n - 1);
|         System.out.print(n);
|     }
|     public static void main(String[] args) { f(3); }
| }
+ 123
- 321
- 3
- 0123
! Printing happens while returning.
Q> What is the output?
| public class Main {
|     static int p(int a, int b) { return b == 0 ? 1 : a * p(a, b - 1); }
|     public static void main(String[] args) { System.out.println(p(3, 4)); }
| }
+ 81
- 12
- 64
- 7
! 3 to the power 4.
Q A stack is
+ last in, first out
- first in, first out
- sorted
- random
! LIFO.
Q Which adds to the front of a stack?
+ push
- poll
- peek
- remove
! push adds, pop removes.
Q What does peek() do?
+ Looks at the next item without removing it
- Removes the item
- Adds an item
- Clears everything
! Read only.
Q You offer 1, 2, 3 to a queue, then poll once. What was returned?
+ 1
- 3
- 2
- nothing
! First in, first out.
Q Which problem is naturally recursive?
+ Walking through folders inside folders
- Adding two numbers
- Printing one line
- Declaring a variable
! The structure repeats inside itself.
`);
