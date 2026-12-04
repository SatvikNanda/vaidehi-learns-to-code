addChapter('java', String.raw`
@ classes | Intermediate | 🏗️ | OOP 1: Classes and Objects | Blueprints, objects and constructors
## Why objects?
Real systems have students, accounts and orders. Each has **data** and **behaviour**. A class bundles them.

:::analogy Cookie cutter
The **class** is the cutter. The **objects** are cookies. Same shape, different toppings.
:::

:::code
class Dog {
    String name;
    int age;

    void bark() {
        System.out.println(name + " says woof");
    }
}

public class Main {
    public static void main(String[] args) {
        Dog d = new Dog();
        d.name = "Bruno";
        d.age = 3;
        d.bark();
    }
}
===
Bruno says woof
:::

- {{new Dog()}} creates an object.
- Variables in a class are **fields**; functions are **methods**.
- The dot accesses them.

## Constructors
A constructor sets up a new object. It has the class's name and **no return type**.

:::code
class Student {
    String name;
    int roll;

    Student(String name, int roll) {
        this.name = name;
        this.roll = roll;
    }

    Student(String name) {
        this(name, 0);
    }

    void show() {
        System.out.println(roll + ": " + name);
    }
}

public class Main {
    public static void main(String[] args) {
        new Student("Vaidehi", 7).show();
        new Student("Guest").show();
    }
}
===
7: Vaidehi
0: Guest
:::

{{this}} means "the current object". {{this(...)}} calls another constructor.

## Each object has its own state
:::code
class Account {
    int balance;

    void deposit(int amt) {
        balance += amt;
    }

    boolean withdraw(int amt) {
        if (amt > balance) return false;
        balance -= amt;
        return true;
    }
}

public class Main {
    public static void main(String[] args) {
        Account a = new Account();
        Account b = new Account();
        a.deposit(500);
        System.out.println(a.withdraw(700));
        System.out.println(a.balance + " " + b.balance);
    }
}
===
false
500 0
:::

## References
:::code
class Box { int size; }

public class Main {
    public static void main(String[] args) {
        Box x = new Box();
        Box y = x;
        y.size = 9;
        System.out.println(x.size);
        Box z = null;
        System.out.println(z == null);
    }
}
===
9
true
:::

An object variable holds a **reference** (an address). Calling a method on {{null}} throws **NullPointerException**.

:::analogy
A TV remote is a reference. Two remotes can control the same TV.
:::

## toString
:::code
class Book {
    String title;
    Book(String title) { this.title = title; }

    @Override
    public String toString() {
        return "Book: " + title;
    }
}

public class Main {
    public static void main(String[] args) {
        System.out.println(new Book("Dune"));
    }
}
===
Book: Dune
:::

:::real
In a food app: Restaurant, Dish, Cart, Order and DeliveryPartner are all classes.
:::

:::riddle
If you write no constructor, how can {{new Dog()}} work?
===
Java provides a **default constructor** with no arguments. It disappears once you write any constructor of your own.
:::

:::challenge Rectangle
Create a Rectangle with a constructor and area().
===
Store width and height as fields.
===
class Rectangle {
    int w, h;
    Rectangle(int w, int h) { this.w = w; this.h = h; }
    int area() { return w * h; }
}

public class Main {
    public static void main(String[] args) {
        System.out.println(new Rectangle(4, 5).area());
    }
}
:::
@quiz
Q What is an object?
+ An instance of a class
- A kind of loop
- A file
- A comment
! Created from the class blueprint.
Q Which keyword creates an object?
+ new
- make
- create
- object
! new allocates it.
Q Which describes a constructor?
+ Same name as the class and no return type
- Returns void
- Is always static
- Is named init
! It initialises objects.
Q What does this refer to?
+ The current object
- The class file
- The parent class only
- The main method
! Used to reach the object's own members.
Q> What is the output?
| class P { int v; P(int v) { this.v = v; } }
| public class Main {
|     public static void main(String[] args) {
|         P a = new P(1), b = new P(2);
|         a.v = 10;
|         System.out.println(b.v);
|     }
| }
+ 2
- 10
- 1
- 0
! Objects are independent.
Q> What is the output?
| class P { int v; }
| public class Main {
|     public static void main(String[] args) {
|         P a = new P();
|         P b = a;
|         b.v = 5;
|         System.out.println(a.v);
|     }
| }
+ 5
- 0
- null
- Error
! Both variables refer to one object.
Q> What is the output?
| class C { int n; String s; boolean f; }
| public class Main {
|     public static void main(String[] args) {
|         C c = new C();
|         System.out.println(c.n + " " + c.s + " " + c.f);
|     }
| }
+ 0 null false
- 0 "" false
- null null null
- Error
! Fields receive default values.
Q What is thrown when calling a method on null?
+ NullPointerException
- ArrayIndexOutOfBoundsException
- ClassNotFoundException
- StackOverflowError
! There is no object to act on.
Q Which method controls how an object prints?
+ toString()
- print()
- show()
- display()
! println calls toString.
Q Can a class have more than one constructor?
+ Yes, with different parameter lists
- No
- Only two
- Only if static
! Constructors can be overloaded.
`);
