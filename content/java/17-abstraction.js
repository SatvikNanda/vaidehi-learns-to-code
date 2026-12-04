addChapter('java', String.raw`
@ abstraction | Advanced | 🎛️ | Abstraction and Interfaces | Describe what must be done, not how
## Abstraction
:::analogy A TV remote
You press "volume up". You neither see nor care about the circuits. Abstraction shows **what**, and hides **how**.
:::

## Abstract classes
:::code
abstract class Shape {
    abstract double area();

    void describe() {
        System.out.println("Area is " + area());
    }
}

class Square extends Shape {
    double side;
    Square(double side) { this.side = side; }
    double area() { return side * side; }
}

public class Main {
    public static void main(String[] args) {
        Shape s = new Square(3);
        s.describe();
    }
}
===
Area is 9.0
:::

- An abstract class **cannot** be instantiated with {{new}}.
- Abstract methods have no body; subclasses must provide one.
- It may also have fields, constructors and normal methods.

## Interfaces
An **interface** is a contract: "anything that implements me can do these things".

:::code
interface Playable {
    void play();
    default void stop() {
        System.out.println("Stopped");
    }
}

class Song implements Playable {
    public void play() { System.out.println("Playing song"); }
}

class Video implements Playable {
    public void play() { System.out.println("Playing video"); }
}

public class Main {
    public static void main(String[] args) {
        Playable[] items = { new Song(), new Video() };
        for (Playable p : items) p.play();
        items[0].stop();
    }
}
===
Playing song
Playing video
Stopped
:::

:::analogy
A wall socket is an interface. Any device with the right plug works, whether it is a fan or a charger.
:::

## Many interfaces at once
:::code
interface Flyer { default String fly() { return "flying"; } }
interface Swimmer { default String swim() { return "swimming"; } }
class Duck implements Flyer, Swimmer {}

public class Main {
    public static void main(String[] args) {
        Duck d = new Duck();
        System.out.println(d.fly() + " and " + d.swim());
    }
}
===
flying and swimming
:::

## Which should I use?
| | abstract class | interface |
| Keyword | {{extends}} | {{implements}} |
| How many | one | many |
| Instance fields | yes | no (constants only) |
| Best for | related classes sharing code | a capability across unrelated classes |

## Comparable: a built-in interface
:::code
import java.util.Arrays;

class Player implements Comparable<Player> {
    String name;
    int score;
    Player(String n, int s) { name = n; score = s; }
    public int compareTo(Player other) {
        return Integer.compare(score, other.score);
    }
}

public class Main {
    public static void main(String[] args) {
        Player[] p = { new Player("A", 50), new Player("B", 20) };
        Arrays.sort(p);
        System.out.println(p[0].name);
    }
}
===
B
:::

## The four pillars, together
:::cards
🔐 | Encapsulation | private data, public methods
🧬 | Inheritance | extends
🎭 | Polymorphism | one call, many behaviours
🎛️ | Abstraction | abstract classes and interfaces
:::

:::real
Database drivers implement the same interfaces, so an application can switch databases with little change.
:::

:::riddle
A bird flies and an aeroplane flies. Should one extend the other?
===
No. They are unrelated but share an ability: both **implement** a {{Flyer}} interface.
:::

:::challenge Payments
Create a Payment interface with pay(int) and a UPI implementation.
===
The implementing method must be public.
===
interface Payment { void pay(int amount); }

class UPI implements Payment {
    public void pay(int amount) {
        System.out.println("Paid " + amount + " by UPI");
    }
}

public class Main {
    public static void main(String[] args) {
        Payment p = new UPI();
        p.pay(250);
    }
}
:::
@quiz
Q Can you write new on an abstract class directly?
+ No
- Yes
- Only in main
- Only once
! It is incomplete.
Q Which keyword does a class use for an interface?
+ implements
- extends
- uses
- imports
! class X implements Y.
Q How many interfaces can a class implement?
+ Many
- Only one
- Two at most
- None
! Java allows multiple.
Q An abstract method has
+ no body
- no name
- no return type
- two bodies
! Subclasses supply it.
Q Fields declared in an interface are
+ public static final
- private
- ordinary instance fields
- not allowed to have values
! They are constants.
Q What is a default method?
+ An interface method that already has a body
- The main method
- A constructor
- A private field
! Implementers may keep or override it.
Q> What is the output?
| interface G { String hi(); }
| class E implements G { public String hi() { return "hello"; } }
| public class Main {
|     public static void main(String[] args) {
|         G g = new E();
|         System.out.println(g.hi());
|     }
| }
+ hello
- hi
- G
- Error
! The implementation runs.
Q> What is the output?
| abstract class A { abstract int v(); int twice() { return v() * 2; } }
| class B extends A { int v() { return 21; } }
| public class Main {
|     public static void main(String[] args) { System.out.println(new B().twice()); }
| }
+ 42
- 21
- 2
- Error
! The parent uses the child's v().
Q Which interface lets objects define their natural sort order?
+ Comparable
- Runnable
- Cloneable
- Serializable
! It declares compareTo.
Q Abstraction mainly means
+ exposing what something does while hiding how
- copying code
- using many loops
- making all fields public
! It reduces complexity.
`);
