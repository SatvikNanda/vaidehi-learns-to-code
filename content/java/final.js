addFinal('java', String.raw`
Q Which component runs Java bytecode?
+ JVM
- javac
- JDK installer
- IDE
! The virtual machine executes it.
Q> What is the output?
| System.out.println(1 + 2 + "a" + 1 + 2);
+ 3a12
- 12a12
- 3a3
- 12a3
! Left to right.
Q> What is the output?
| int a = 7, b = 2;
| System.out.println(a / b + " " + a % b + " " + a / 2.0);
+ 3 1 3.5
- 3.5 1 3
- 3 1 3
- 4 1 3.5
! Integer versus decimal division.
Q> What is the output?
| int x = 5;
| int y = x++ + ++x;
| System.out.println(y + " " + x);
+ 12 7
- 11 7
- 10 6
- 12 6
! 5 + 7.
Q> What is the output?
| System.out.println('a' + 1);
+ 98
- a1
- b
- Error
! char is promoted to int.
Q> What is the output?
| System.out.println((byte) 128);
+ -128
- 128
- 127
- 0
! The value wraps around.
Q> What is the output?
| System.out.println(0.1 + 0.2 == 0.3);
+ false
- true
- 0.3
- Error
! Floating point numbers are approximations.
Q> What is the output?
| System.out.println(10 > 3 ? "yes" : "no");
+ yes
- no
- true
- 10
! The condition is true.
Q Which is NOT a keyword in Java?
+ then
- static
- final
- switch
! Java has no then keyword.
Q> What is the output?
| int day = 5;
| switch (day) {
|     case 5: System.out.print("Fri ");
|     case 6: System.out.print("Sat ");
|         break;
|     default: System.out.print("?");
| }
+ Fri Sat
- Fri
- Fri Sat ?
- Sat
! Fall-through until break.
Q> What is the output?
| int s = 0;
| for (int i = 1; i <= 10; i += 3) s += i;
| System.out.println(s);
+ 22
- 55
- 18
- 12
! 1+4+7+10.
Q> What is the output?
| int i = 0;
| do { i++; } while (i < 0);
| System.out.println(i);
+ 1
- 0
- 2
- -1
! The body runs once.
Q> What is the output?
| for (int i = 1; i <= 3; i++) {
|     for (int j = 1; j <= i; j++) System.out.print(j);
|     System.out.print(" ");
| }
+ 1 12 123
- 123 12 1
- 1 2 3
- 111 22 3
! Each row counts up to i.
Q> What is the output?
| public class Main {
|     static void f(String s) { s = s + "!"; }
|     public static void main(String[] args) {
|         String s = "hi";
|         f(s);
|         System.out.println(s);
|     }
| }
+ hi
- hi!
- !
- Error
! Strings are immutable and the reference is passed by value.
Q> What is the output?
| int[] a = {2, 4, 6, 8};
| int t = 0;
| for (int i = 0; i < a.length; i += 2) t += a[i];
| System.out.println(t);
+ 8
- 20
- 12
- 6
! a[0] + a[2].
Q> What is the output?
| int[] a = {1, 2, 3};
| for (int n : a) n *= 2;
| System.out.println(a[1]);
+ 2
- 4
- 6
- Error
! The loop variable is a copy.
Q> What is the output?
| int[][] g = new int[3][4];
| System.out.println(g.length + g[0].length);
+ 7
- 12
- 34
- 3
! 3 rows plus 4 columns.
Q> What is the output?
| String a = "code", b = "code";
| String c = new String("code");
| System.out.println((a == b) + " " + (a == c) + " " + a.equals(c));
+ true false true
- true true true
- false false true
- true false false
! Literals share one object; new creates another.
Q> What is the output?
| System.out.println("Programming".substring(3, 7));
+ gram
- ogra
- gramm
- rogr
! Indexes 3 to 6.
Q> What is the output?
| System.out.println(new StringBuilder("stressed").reverse());
+ desserts
- stressed
- stress
- Error
! Reversed text.
Q> What is the output?
| System.out.println("a1b2".replaceAll("[0-9]", ""));
+ ab
- 12
- a1b2
- b
! Digits are removed.
Q Sum of digits of 4096?
+ 19
- 15
- 13
- 20
! 4+0+9+6.
Q How many primes are between 10 and 30?
+ 6
- 5
- 7
- 8
! 11, 13, 17, 19, 23, 29.
Q GCD of 84 and 36?
+ 12
- 6
- 4
- 18
! 84, 36, 12, 0.
Q What is the 7th term of 1, 1, 2, 3, 5, ... ?
+ 13
- 8
- 21
- 11
! 1,1,2,3,5,8,13.
Q Time complexity of binary search?
+ O(log n)
- O(n)
- O(n log n)
- O(1)
! Halving.
Q Time complexity of two nested loops over n?
+ O(n²)
- O(n)
- O(2n)
- O(log n)
! n times n.
Q Which sort inserts each element into an already sorted part?
+ Insertion sort
- Selection sort
- Bubble sort
- Binary search
! Like sorting cards.
Q> What is the output?
| public class Main {
|     static int f(int n) { return n < 2 ? n : f(n - 1) + f(n - 2); }
|     public static void main(String[] args) { System.out.println(f(7)); }
| }
+ 13
- 8
- 21
- 7
! Recursive Fibonacci.
Q> What is the output?
| public class Main {
|     static void f(int n) {
|         if (n == 0) return;
|         f(n / 2);
|         System.out.print(n % 2);
|     }
|     public static void main(String[] args) { f(10); }
| }
+ 1010
- 0101
- 10
- 1100
! The binary form of 10.
Q Which data structure does method calling use internally?
+ Stack
- Queue
- Map
- Set
! The call stack.
Q> What is the output?
| class A { int x = 1; static int y = 1; }
| public class Main {
|     public static void main(String[] args) {
|         A a = new A(), b = new A();
|         a.x = 5; a.y = 5;
|         System.out.println(b.x + " " + b.y);
|     }
| }
+ 1 5
- 5 5
- 1 1
- 5 1
! y is static and shared.
Q> What is the output?
| class A { int v; A(int v) { v = v; } }
| public class Main {
|     public static void main(String[] args) { System.out.println(new A(5).v); }
| }
+ 0
- 5
- null
- Error
! Without this.v the parameter assigns to itself.
Q Which is true about constructors?
+ They have no return type
- They must be static
- They are inherited
- They must be private
! A return type would make it a method.
Q Which access level is visible everywhere?
+ public
- protected
- private
- default
! No restriction.
Q> What is the output?
| class A { static String s() { return "A"; } String i() { return "a"; } }
| class B extends A { static String s() { return "B"; } String i() { return "b"; } }
| public class Main {
|     public static void main(String[] args) {
|         A x = new B();
|         System.out.println(x.s() + x.i());
|     }
| }
+ Ab
- Bb
- Aa
- Ba
! Static methods are hidden, not overridden.
Q> What is the output?
| class A { A() { show(); } void show() { System.out.print("A"); } }
| class B extends A { void show() { System.out.print("B"); } }
| public class Main {
|     public static void main(String[] args) { new B(); }
| }
+ B
- A
- AB
- Error
! The overridden method runs even from the parent constructor.
Q Which cannot be instantiated?
+ An interface
- A normal class
- A record
- A String
! Interfaces are contracts.
Q Which pillar does overriding support?
+ Polymorphism
- Encapsulation
- Compilation
- Packaging
! One call, many behaviours.
Q> What is the output?
| try {
|     int[] a = new int[1];
|     a[1] = 0;
|     System.out.print("x");
| } catch (ArrayIndexOutOfBoundsException e) {
|     System.out.print("y");
| } finally {
|     System.out.print("z");
| }
+ yz
- xz
- y
- xyz
! Exception, catch, finally.
Q Which order of catch blocks compiles?
+ ArithmeticException then Exception
- Exception then ArithmeticException
- Throwable then Exception
- RuntimeException then ArithmeticException
! Specific before general.
Q Which is unchecked?
+ NullPointerException
- IOException
- SQLException
- InterruptedException
! It extends RuntimeException.
Q> What is the output?
| var list = new java.util.ArrayList<String>();
| list.add("a"); list.add("b"); list.add(0, "c");
| System.out.println(list);
+ [c, a, b]
- [a, b, c]
- [a, c, b]
- [c, b]
! Inserted at the front.
Q> What is the output?
| var q = new java.util.ArrayDeque<Integer>();
| q.offer(1); q.offer(2); q.offer(3);
| q.poll();
| System.out.println(q.peek());
+ 2
- 1
- 3
- null
! 1 left the queue.
Q> What is the output?
| var s = new java.util.ArrayDeque<Integer>();
| s.push(1); s.push(2); s.push(3);
| s.pop();
| System.out.println(s.peek());
+ 2
- 3
- 1
- null
! 3 was popped.
Q Which map keeps its keys sorted?
+ TreeMap
- HashMap
- LinkedHashMap
- ArrayList
! A tree structure orders keys.
Q Average time to look up a key in a HashMap?
+ O(1)
- O(n)
- O(n²)
- O(n log n)
! Hashing.
Q> What is the output?
| System.out.println(java.util.stream.IntStream.rangeClosed(1, 4).map(n -> n * n).sum());
+ 30
- 10
- 100
- 14
! 1+4+9+16.
Q> What is the output?
| Integer a = 1000, b = 1000;
| System.out.println(a.equals(b));
+ true
- false
- 1000
- Error
! Use equals for wrapper objects.
Q What does the var keyword do?
+ Lets the compiler infer a local variable's type
- Makes a variable changeable in type
- Creates a global variable
- Declares a constant
! The type is still fixed.
`);
