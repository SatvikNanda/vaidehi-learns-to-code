addChapter('java', String.raw`
@ encapsulation | Advanced | 🔐 | Encapsulation, static and Packages | Protect your data and organise your code
## Encapsulation
:::analogy A medicine capsule
The contents are sealed inside. You take it the intended way. An ATM likewise never lets you reach into the cash box.
:::

Make fields {{private}} and offer {{public}} methods that **check** every change.

:::code
class Account {
    private int balance;

    public int getBalance() {
        return balance;
    }

    public void deposit(int amount) {
        if (amount > 0) balance += amount;
    }
}

public class Main {
    public static void main(String[] args) {
        Account a = new Account();
        a.deposit(100);
        a.deposit(-500);
        System.out.println(a.getBalance());
    }
}
===
100
:::

Methods like {{getBalance}} and {{setName}} are called **getters** and **setters**.

## Access modifiers
| Modifier | Same class | Same package | Subclass elsewhere | Everywhere |
| {{private}} | yes | no | no | no |
| (none) | yes | yes | no | no |
| {{protected}} | yes | yes | yes | no |
| {{public}} | yes | yes | yes | yes |

## static: belongs to the class
:::code
class Student {
    static int count = 0;
    static final String COLLEGE = "ABC";
    final int id;

    Student() {
        count++;
        id = count;
    }
}

public class Main {
    public static void main(String[] args) {
        Student a = new Student();
        Student b = new Student();
        System.out.println(Student.count);
        System.out.println(a.id + " " + b.id);
        System.out.println(Student.COLLEGE);
    }
}
===
2
1 2
ABC
:::

:::analogy
A classroom clock is **shared** by everyone (static). Each student's notebook is their **own** (instance).
:::

A {{static}} method cannot use instance fields directly, because it has no {{this}}.

## final, three ways
- {{final}} variable: cannot be reassigned.
- {{final}} method: cannot be overridden.
- {{final}} class: cannot be extended.

## Records: tiny data classes (Java 16+)
:::code
record Point(int x, int y) {}

public class Main {
    public static void main(String[] args) {
        Point p = new Point(2, 3);
        System.out.println(p.x() + p.y());
        System.out.println(p);
        System.out.println(p.equals(new Point(2, 3)));
    }
}
===
5
Point[x=2, y=3]
true
:::

## Enums: a fixed set of choices
:::code
enum Level { EASY, MEDIUM, HARD }

public class Main {
    public static void main(String[] args) {
        Level l = Level.MEDIUM;
        System.out.println(l + " " + l.ordinal());
        for (Level x : Level.values()) System.out.print(x + " ");
    }
}
===
MEDIUM 1
EASY MEDIUM HARD
:::

## Packages
A **package** is a folder for related classes.

- Declare: {{package com.school.library;}}
- Use: {{import java.util.ArrayList;}}
- {{java.lang}} (String, Math, System) is imported automatically.

:::real
Banking software keeps balances private so no other part of the program can set them to anything it likes.
:::

:::riddle
Why not simply make every field public and save typing?
===
Then anyone could set {{balance = -1000000}}. A setter is a **security guard** that rejects bad values, and lets you change the inside later without breaking other code.
:::

:::challenge Safe age
Create a Person whose setAge only accepts 0 to 120.
===
Check the range inside the setter.
===
class Person {
    private int age;
    void setAge(int a) { if (a >= 0 && a <= 120) age = a; }
    int getAge() { return age; }
}

public class Main {
    public static void main(String[] args) {
        Person p = new Person();
        p.setAge(18);
        p.setAge(500);
        System.out.println(p.getAge());
    }
}
:::
@quiz
Q Which modifier limits access to the same class?
+ private
- public
- protected
- static
! private is the strictest.
Q What is encapsulation?
+ Hiding data and controlling access through methods
- Making everything public
- Repeating code
- Compiling twice
! Data is protected.
Q A static field is
+ shared by all objects of the class
- copied into each object
- deleted after use
- always constant
! There is just one.
Q> What is the output?
| class C { static int n; C() { n++; } }
| public class Main {
|     public static void main(String[] args) {
|         new C(); new C(); new C();
|         System.out.println(C.n);
|     }
| }
+ 3
- 1
- 0
- Error
! All constructors increment the same field.
Q Can a static method use this?
+ No
- Yes
- Only in main
- Only if public
! There is no current object.
Q What does final on a class prevent?
+ Extending it
- Creating objects
- Calling methods
- Printing it
! No subclasses.
Q Which package is imported automatically?
+ java.lang
- java.util
- java.io
- java.net
! String and Math live there.
Q> What is the output?
| record R(String a) {}
| public class Main {
|     public static void main(String[] args) {
|         System.out.println(new R("x").a());
|     }
| }
+ x
- a
- R
- Error
! Records generate accessor methods.
Q> What is the output?
| enum D { MON, TUE }
| public class Main {
|     public static void main(String[] args) {
|         System.out.println(D.TUE.ordinal() + " " + D.values().length);
|     }
| }
+ 1 2
- 2 2
- 0 1
- TUE 2
! ordinal starts at 0.
Q What does a getter do?
+ Returns the value of a private field
- Deletes a field
- Creates a package
- Starts the program
! Controlled reading.
`);
