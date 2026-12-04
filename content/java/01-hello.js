addChapter('java', String.raw`
@ hello | Beginner | ☕ | Hello, Java! | What Java is, how it runs, and your first program
## What is Java?
**Java** is a programming language created by **James Gosling** at Sun Microsystems and released in 1995. It is now maintained by Oracle. Its famous promise is **"write once, run anywhere"**.

:::cards
🌍 | Portable | The same compiled program runs on Windows, Mac and Linux.
🛡️ | Strict | Many mistakes are caught before the program runs.
🏛️ | Object-oriented | Code is organised into classes.
🚀 | Fast | Optimised while it runs.
:::

:::real
Android apps, banking systems, large online shops and the game Minecraft (Java Edition) are written in Java.
:::

:::why
Java makes you state things clearly: types, structure, visibility. That discipline teaches you how programming really works, and it appears often in college courses and job interviews.
:::

## How Java runs your code
:::flow From source code to screen
✍️ You write Main.java
🛠️ The compiler (javac) checks it and creates bytecode: Main.class
☕ The Java Virtual Machine (JVM) runs the bytecode
🖥️ Output appears
:::

:::analogy A universal translator
Instead of writing a separate book for each country, you write it once in a common language. Each country has its own translator. The JVM is that translator for each operating system.
:::

| Term | Meaning |
| JDK | Java Development Kit: compiler and tools. **Install this.** |
| JRE | Java Runtime Environment: what is needed to run programs |
| JVM | the virtual machine that executes bytecode |

## What is a compiler?
Deep down, a computer's processor understands only **machine code**: instructions written as 0s and 1s. You write in words like {{System.out.println}}. Someone has to translate.

A **compiler** is a program that translates your **whole** source code into another form **before** the program runs. While translating, it checks your grammar and types. If it finds a mistake, it reports it and produces nothing.

An **interpreter** is a program that reads your code and carries it out as it goes.

:::analogy Translating a book
A **compiler** translates the entire book first, then hands you the finished translation. An **interpreter** sits beside you and translates aloud, sentence by sentence, while you listen.
:::

## What is javac?
{{javac}} is the name of Java's compiler: **Java c**ompiler. It is a program that comes with the JDK. You give it a {{.java}} file and it gives you back a {{.class}} file.

## What is bytecode?
{{javac}} does not produce machine code directly. It produces **bytecode**: a halfway language that no real processor speaks, but every **JVM** understands. The JVM turns it into machine code for the computer it is running on.

:::flow Two steps, two programs
📄 Main.java: source code, written by you, readable by people
🛠️ javac Main.java: the compiler checks and translates
📦 Main.class: bytecode, readable by the JVM
☕ java Main: the JVM runs it, using the interpreter and a just-in-time (JIT) compiler
:::

:::tip
This is why Java can "write once, run anywhere". The same {{Main.class}} works on Windows, Mac and Linux, because each has its own JVM.
:::

## Compile errors and runtime errors
A **compile error** is found by {{javac}}. The program does not run at all. Here a semicolon is missing:

:::code norun
public class Main {
    public static void main(String[] args) {
        System.out.println("Hello")
    }
}
===
Main.java:3: error: ';' expected
:::

Read it as: file {{Main.java}}, line 3, a semicolon was expected.

A **runtime error** happens **while** the program is running. The grammar is fine, so {{javac}} accepts it, but this crashes with an {{ArithmeticException}} because you cannot divide a whole number by zero:

:::code norun
public class Main {
    public static void main(String[] args) {
        System.out.println(10 / 0);
    }
}
:::

:::challenge See the compiler at work
Open a terminal in the folder with your Main.java. Run {{javac Main.java}} and find the new Main.class file. Run {{java Main}}. Then delete one semicolon, compile again and read the message.
===
No new output from javac means success. It only speaks up when something is wrong.
:::

## Setting up
1. Install a **JDK** (version 21 or newer), for example from adoptium.net.
2. Install VS Code with the "Extension Pack for Java", or IntelliJ IDEA Community.
3. Create {{Main.java}}, type the program below and press Run. Or in a terminal: {{javac Main.java}} then {{java Main}}.

## Your first program
:::code
public class Main {
    public static void main(String[] args) {
        System.out.println("Hello, world!");
    }
}
===
Hello, world!
:::

| Part | Plain meaning |
| {{public class Main}} | a container named Main. The file must be {{Main.java}} |
| {{public static void main(String[] args)}} | the front door: Java starts here |
| {{System.out.println}} | print a line on the screen |
| {{;}} | the full stop of a Java statement |
| {{{ }}} | the start and end of a block |

:::tip
Do not worry about {{public static void}} yet. Treat it as the magic doorway. Every word will make sense by the chapter on classes.
:::

:::trace Order of execution
public class Main {
    public static void main(String[] args) {
        System.out.println("Wake up");
        System.out.println("Write Java");
    }
}
===
2 ;; ;; ;; The JVM enters main.
3 ;; ;; Wake up ;; First statement.
4 ;; ;; Write Java ;; Then the next one.
:::

:::warn
Java is case sensitive. {{system.out.println}} fails because the S must be capital. Missing semicolons and braces are the most common first errors.
:::

:::riddle
Your file is {{Hello.java}} but it contains {{public class Main}}. What happens?
===
The compiler complains. A **public class name must match its file name**.
:::

:::challenge Two lines about you
Print your name and your goal on two lines.
===
Two println statements inside main.
===
public class Main {
    public static void main(String[] args) {
        System.out.println("I am Vaidehi");
        System.out.println("I will master Java");
    }
}
:::

:::satvik
Java looks wordy at first. Type this program from memory three times and those words will stop being scary.
:::
@quiz
Q What is a compiler?
+ A program that translates your whole source code before it runs
- A program that only stores your files
- The part of the computer that displays text
- A mistake in your code
! It checks and translates the code; running it is a separate step.
Q What does javac do?
+ Compiles source code into bytecode
- Runs bytecode
- Edits files
- Downloads libraries
! javac is the Java compiler.
Q What executes Java bytecode?
+ JVM
- javac
- The text editor
- HTML
! The Java Virtual Machine.
Q Which file holds compiled bytecode?
+ .class
- .java
- .exe
- .py
! Compilation produces .class files.
Q Where does a Java program start?
+ In the main method
- At the first comment
- At the last line
- In any method
! main is the entry point.
Q What ends a Java statement?
+ A semicolon
- A colon
- A new line only
- A full stop
! Statements end with ;
Q Which prints a line?
+ System.out.println("Hi");
- system.out.println("Hi");
- print("Hi")
- System.Out.Println("Hi");
! Capitalisation matters.
Q What should the file containing public class Student be named?
+ Student.java
- student.txt
- Main.java
- Student.class.java
! The public class name must match the file name.
Q You forget a semicolon and run javac. What happens?
+ A compile error is reported and no new bytecode is produced
- The program runs and crashes halfway
- javac adds the semicolon for you
- The program runs but skips that line
! The compiler rejects the file before anything can run.
Q Which should you install to write Java programs?
+ JDK
- Only a web browser
- Only the JRE
- A spreadsheet
! The JDK includes the compiler.
`);
