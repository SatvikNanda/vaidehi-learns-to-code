addChapter('python', String.raw`
@ classes | Advanced | 🏗️ | OOP 1: Classes and Objects | Model real things in code
## Why object-oriented programming?
As programs grow, loose variables become a mess. OOP bundles **data** and the **actions** on that data together.

:::analogy Blueprint and houses
A **class** is the blueprint. An **object** is a real house built from it. One blueprint, many houses, each with its own paint.
:::

:::flow
Class: Dog (has a name, can bark)
Object 1: name = "Bruno"
Object 2: name = "Luna"
:::

## Your first class
:::code
class Dog:
    def __init__(self, name, age):
        self.name = name
        self.age = age

    def bark(self):
        print(self.name, "says woof")

a = Dog("Bruno", 3)
b = Dog("Luna", 5)
a.bark()
b.bark()
print(a.age + b.age)
===
Bruno says woof
Luna says woof
8
:::

- {{__init__}} is the **constructor**: it runs when an object is created.
- {{self}} means "this particular object".
- Variables on {{self}} are **attributes**; functions in a class are **methods**.

## Objects keep their own state
:::code
class BankAccount:
    def __init__(self, owner):
        self.owner = owner
        self.balance = 0

    def deposit(self, amount):
        self.balance += amount

    def withdraw(self, amount):
        if amount > self.balance:
            print("Not enough funds")
        else:
            self.balance -= amount

acc = BankAccount("Vaidehi")
acc.deposit(500)
acc.withdraw(700)
acc.withdraw(200)
print(acc.balance)
===
Not enough funds
300
:::

## Class attributes versus instance attributes
:::code
class Student:
    college = "ABC College"
    count = 0

    def __init__(self, name):
        self.name = name
        Student.count += 1

s1 = Student("A")
s2 = Student("B")
print(Student.count, s1.college, s2.college)
===
2 ABC College ABC College
:::

A class attribute is **shared** by all objects.

## Making objects print nicely
:::code
class Book:
    def __init__(self, title, price):
        self.title = title
        self.price = price

    def __str__(self):
        return f"{self.title} (Rs {self.price})"

    def __eq__(self, other):
        return self.title == other.title

print(Book("Dune", 399))
print(Book("Dune", 399) == Book("Dune", 250))
===
Dune (Rs 399)
True
:::

Names with double underscores are **special (dunder) methods**.

## Class and static methods
:::code
class Temperature:
    def __init__(self, celsius):
        self.celsius = celsius

    @classmethod
    def from_fahrenheit(cls, f):
        return cls((f - 32) * 5 / 9)

    @staticmethod
    def is_boiling(c):
        return c >= 100

t = Temperature.from_fahrenheit(212)
print(t.celsius, Temperature.is_boiling(t.celsius))
===
100.0 True
:::

:::real
In a game, every player, enemy and coin is an object. In a shopping app: Product, Cart, Order, Customer.
:::

:::riddle
Two cars are built from the same class. You paint one red. Does the other turn red?
===
**No.** Each object has its own instance attributes.
:::

:::challenge Rectangle
Create a Rectangle class with area() and perimeter().
===
Store width and height in __init__.
===
class Rectangle:
    def __init__(self, w, h):
        self.w = w
        self.h = h

    def area(self):
        return self.w * self.h

    def perimeter(self):
        return 2 * (self.w + self.h)

r = Rectangle(4, 5)
print(r.area(), r.perimeter())
:::
@quiz
Q What is a class?
+ A blueprint for creating objects
- A single value
- A loop
- A file type
! Objects are instances of classes.
Q Which method runs when an object is created?
+ __init__
- __start__
- __new_object__
- main
! __init__ initialises the object.
Q What does self refer to?
+ The current object
- The class file
- The parent program
- A global variable
! Each call gets the object it was called on.
Q> What is the output?
| class A:
|     def __init__(self):
|         self.x = 5
| a = A()
| print(a.x)
+ 5
- x
- None
- Error
! The attribute was set in the constructor.
Q> What is the output?
| class C:
|     n = 0
|     def __init__(self):
|         C.n += 1
| C(); C(); C()
| print(C.n)
+ 3
- 0
- 1
- Error
! The class attribute is shared.
Q> What is the output?
| class P:
|     def __init__(self, v):
|         self.v = v
| a = P(1)
| b = P(2)
| a.v = 10
| print(b.v)
+ 2
- 10
- 1
- Error
! Objects are independent.
Q Which method controls what print(obj) shows?
+ __str__
- __print__
- __show__
- __init__
! print uses __str__.
Q A function defined inside a class is called a
+ method
- module
- attribute
- package
! Methods act on objects.
Q> What is the output?
| class D:
|     def speak(self):
|         return "woof"
| print(D().speak())
+ woof
- speak
- D
- Error
! D() creates an object and we call its method.
Q Which decorator makes a method receive the class instead of the object?
+ @classmethod
- @staticmethod
- @property
- @self
! It receives cls.
`);
