addChapter('python', String.raw`
@ inheritance | Advanced | 🧬 | OOP 2: The Four Pillars | Inheritance, polymorphism, encapsulation, abstraction
## The four pillars
:::cards
🧬 | Inheritance | A child class reuses a parent's features.
🎭 | Polymorphism | Same method name, different behaviour.
🔐 | Encapsulation | Protect data behind methods.
🎛️ | Abstraction | Show what it does, hide how.
:::

## Inheritance
:::analogy Family traits
A child gets features from parents and also has their own.
:::

:::code
class Animal:
    def __init__(self, name):
        self.name = name

    def eat(self):
        print(self.name, "is eating")

class Cat(Animal):
    def meow(self):
        print("Meow")

c = Cat("Misu")
c.eat()
c.meow()
===
Misu is eating
Meow
:::

## super(): use the parent's work
:::code
class Person:
    def __init__(self, name):
        self.name = name

class Student(Person):
    def __init__(self, name, roll):
        super().__init__(name)
        self.roll = roll

s = Student("Vaidehi", 7)
print(s.name, s.roll)
print(isinstance(s, Person))
===
Vaidehi 7
True
:::

## Polymorphism and overriding
:::code
class Shape:
    def area(self):
        return 0

class Square(Shape):
    def __init__(self, s):
        self.s = s
    def area(self):
        return self.s * self.s

class Circle(Shape):
    def __init__(self, r):
        self.r = r
    def area(self):
        return round(3.14159 * self.r ** 2, 2)

for shape in [Square(2), Circle(1)]:
    print(shape.area())
===
4
3.14
:::

:::analogy
Press "play" on a music app, a video app and a game. Same button, different behaviour.
:::

**Duck typing**: Python does not care about the class, only whether the object has the method. "If it quacks like a duck, treat it as a duck."

## Encapsulation
:::code
class Wallet:
    def __init__(self):
        self.__money = 0

    @property
    def money(self):
        return self.__money

    def add(self, amount):
        if amount > 0:
            self.__money += amount

w = Wallet()
w.add(100)
w.add(-50)
print(w.money)
===
100
:::

- {{_name}}: "internal, please do not touch" (a convention).
- {{__name}}: Python renames it to make accidental access harder.
- {{@property}}: read it like an attribute, control it like a method.

## Abstraction
:::code
from abc import ABC, abstractmethod

class Payment(ABC):
    @abstractmethod
    def pay(self, amount):
        pass

class UPI(Payment):
    def pay(self, amount):
        print(f"Paid Rs {amount} by UPI")

UPI().pay(250)
try:
    Payment()
except TypeError:
    print("Cannot create an abstract class")
===
Paid Rs 250 by UPI
Cannot create an abstract class
:::

:::real
A payment screen offers UPI, card and wallet. Each is a class with the same {{pay()}} method, so the checkout code never changes when a new one is added.
:::

:::riddle
A car has an engine. A car is a vehicle. Which one should be inheritance?
===
**"is a"** is inheritance (Car → Vehicle). **"has a"** means the car stores an Engine object (composition).
:::

:::challenge Zoo
Make Dog and Cow classes with a sound() method and loop over them.
===
Same method name in both.
===
class Dog:
    def sound(self):
        return "Woof"

class Cow:
    def sound(self):
        return "Moo"

for animal in [Dog(), Cow()]:
    print(animal.sound())
:::
@quiz
Q How do you make Cat inherit from Animal?
+ class Cat(Animal):
- class Cat extends Animal:
- class Cat inherits Animal:
- class Cat -> Animal:
! The parent goes in brackets.
Q> What is the output?
| class A:
|     def hi(self):
|         print("A")
| class B(A):
|     pass
| B().hi()
+ A
- B
- Nothing
- Error
! B inherits hi from A.
Q> What is the output?
| class A:
|     def hi(self):
|         print("A")
| class B(A):
|     def hi(self):
|         print("B")
| B().hi()
+ B
- A
- A\nB
- Error
! The child's method overrides the parent's.
Q> What is the output?
| class A:
|     def hi(self):
|         print("A")
| class B(A):
|     def hi(self):
|         super().hi()
|         print("B")
| B().hi()
+ A\nB
- B\nA
- B
- A
! super() calls the parent version first.
Q Same method name behaving differently in different classes is
+ polymorphism
- encapsulation
- recursion
- iteration
! Many forms.
Q Hiding data and controlling access is
+ encapsulation
- inheritance
- iteration
- compilation
! Data is protected behind methods.
Q> What is the output?
| class A: pass
| class B(A): pass
| print(isinstance(B(), A))
+ True
- False
- B
- Error
! A B object is also an A.
Q Can you create an object of an ABC with an unimplemented abstract method?
+ No, TypeError
- Yes, always
- Yes, but it prints nothing
- Only on Windows
! Subclasses must implement it.
Q Which relationship suits inheritance?
+ A Student is a Person
- A Library has a Book
- A Car has an Engine
- A Phone has a Battery
! "is a" suggests inheritance.
Q What does @property allow?
+ Calling a method like an attribute
- Deleting a class
- Making a variable global
- Importing a module
! obj.money instead of obj.money().
`);
