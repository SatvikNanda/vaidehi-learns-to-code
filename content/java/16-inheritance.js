addChapter('java', String.raw`
@ inheritance | Advanced | 🧬 | OOP 2: Inheritance and Polymorphism | Reuse and extend existing classes
## Inheritance
:::analogy Family traits
Children inherit features from parents and add their own.
:::

:::code
class Animal {
    String name;
    void eat() {
        System.out.println(name + " is eating");
    }
}

class Cat extends Animal {
    void meow() {
        System.out.println("Meow");
    }
}

public class Main {
    public static void main(String[] args) {
        Cat c = new Cat();
        c.name = "Misu";
        c.eat();
        c.meow();
    }
}
===
Misu is eating
Meow
:::

{{extends}} means "is a". A Cat **is an** Animal.

## super
:::code
class Person {
    String name;
    Person(String name) {
        this.name = name;
        System.out.println("Person built");
    }
}

class Student extends Person {
    int roll;
    Student(String name, int roll) {
        super(name);
        this.roll = roll;
        System.out.println("Student built");
    }
}

public class Main {
    public static void main(String[] args) {
        Student s = new Student("Vaidehi", 7);
        System.out.println(s.name + " " + s.roll);
    }
}
===
Person built
Student built
Vaidehi 7
:::

The parent is constructed **first**.

## Overriding
:::code
class Animal {
    String sound() { return "..."; }
}
class Dog extends Animal {
    @Override
    String sound() { return "Woof"; }
}
class Cow extends Animal {
    @Override
    String sound() { return "Moo"; }
}

public class Main {
    public static void main(String[] args) {
        Animal[] zoo = { new Dog(), new Cow(), new Animal() };
        for (Animal a : zoo) {
            System.out.println(a.sound());
        }
    }
}
===
Woof
Moo
...
:::

This is **runtime polymorphism**: the **object's real type** decides which method runs, not the variable's type.

:::flow Which sound() runs?
Variable type: Animal (what you may call)
Object type: Dog (what actually runs)
Result: "Woof"
:::

## Overloading versus overriding
| | Overloading | Overriding |
| Where | same class | parent and child |
| Parameters | different | the same |
| Decided | at compile time | at run time |

## instanceof
:::code
Object o = "hello";
if (o instanceof String s) {
    System.out.println(s.length());
}
===
5
:::

## Rules to remember
- Java has **single inheritance** for classes: one parent only.
- Every class ultimately extends {{Object}}.
- {{private}} members are not directly accessible in the child.

:::real
A payment system: {{Payment}} parent with {{UpiPayment}} and {{CardPayment}} children. Checkout code calls {{pay()}} without caring which one it is.
:::

:::riddle
Is a square a rectangle? Should class Square extend Rectangle?
===
In geometry yes. In code, careful: if Rectangle allows changing width alone, a Square would break. "**Is a**" must hold for **behaviour**, not just names.
:::

:::challenge Shapes
Create Shape with area(), then Square and Circle that override it.
===
Use an array of Shape and loop.
===
class Shape {
    double area() { return 0; }
}
class Square extends Shape {
    double area() { return 4; }
}
class Circle extends Shape {
    double area() { return 3.14; }
}

public class Main {
    public static void main(String[] args) {
        for (Shape s : new Shape[]{ new Square(), new Circle() })
            System.out.println(s.area());
    }
}
:::
@quiz
Q Which keyword creates a subclass?
+ extends
- implements
- inherits
- super
! class B extends A.
Q How many direct parent classes can a Java class have?
+ One
- Two
- Any number
- Zero always
! Single inheritance.
Q Which class is at the top of every hierarchy?
+ Object
- Class
- Main
- System
! All classes extend Object.
Q What does super() do in a constructor?
+ Calls the parent constructor
- Calls the child constructor
- Makes the class final
- Ends the program
! The parent part is built first.
Q> What is the output?
| class A { String hi() { return "A"; } }
| class B extends A { String hi() { return "B"; } }
| public class Main {
|     public static void main(String[] args) {
|         A x = new B();
|         System.out.println(x.hi());
|     }
| }
+ B
- A
- AB
- Error
! The object's type decides.
Q> What is the output?
| class A { A() { System.out.print("A"); } }
| class B extends A { B() { System.out.print("B"); } }
| public class Main {
|     public static void main(String[] args) { new B(); }
| }
+ AB
- BA
- B
- A
! Parent constructor runs first.
Q> What is the output?
| class A { String t() { return "base"; } }
| class B extends A { String t() { return super.t() + "+child"; } }
| public class Main {
|     public static void main(String[] args) { System.out.println(new B().t()); }
| }
+ base+child
- child
- base
- child+base
! super.t() calls the parent version.
Q Overriding requires
+ the same method signature in a child class
- different parameters in the same class
- a static method
- a private method
! Same name and parameters.
Q What does @Override help with?
+ The compiler checks that you really override something
- It makes code faster
- It hides the method
- It creates an object
! It catches typos.
Q> What is the output?
| class A {} class B extends A {}
| public class Main {
|     public static void main(String[] args) {
|         System.out.println(new B() instanceof A);
|     }
| }
+ true
- false
- B
- Error
! A B is an A.
`);
