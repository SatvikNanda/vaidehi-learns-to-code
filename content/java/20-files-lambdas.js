addChapter('java', String.raw`
@ files-lambdas | Advanced | ✨ | Files, Lambdas and Streams | Save data and write modern, compact Java
## Files
:::analogy
Variables are short-term memory. Files are your notebook.
:::

:::code
import java.io.IOException;
import java.nio.file.*;
import java.util.List;

public class Main {
    public static void main(String[] args) throws IOException {
        Path p = Path.of("diary.txt");
        Files.writeString(p, "Day 1\n");
        Files.writeString(p, "Day 2\n", StandardOpenOption.APPEND);
        List<String> lines = Files.readAllLines(p);
        System.out.println(lines);
        System.out.println(Files.exists(p));
    }
}
===
[Day 1, Day 2]
true
:::

## Lambdas: short anonymous methods
A lambda implements an interface that has **exactly one** abstract method (a **functional interface**).

:::code
interface Operation {
    int apply(int a, int b);
}

public class Main {
    public static void main(String[] args) {
        Operation add = (a, b) -> a + b;
        Operation mul = (a, b) -> a * b;
        System.out.println(add.apply(2, 3));
        System.out.println(mul.apply(2, 3));
    }
}
===
5
6
:::

:::code
import java.util.*;

public class Main {
    public static void main(String[] args) {
        List<String> names = new ArrayList<>(List.of("Charu", "Al", "Binu"));
        names.sort((a, b) -> a.length() - b.length());
        names.forEach(n -> System.out.println(n));
    }
}
===
Al
Binu
Charu
:::

## Streams: an assembly line for data
:::flow
Source: a list of numbers
filter: keep the evens
map: square each one
collect or sum: produce the result
:::

:::code
import java.util.*;
import java.util.stream.*;

public class Main {
    public static void main(String[] args) {
        List<Integer> nums = List.of(1, 2, 3, 4, 5, 6);
        List<Integer> out = nums.stream()
            .filter(n -> n % 2 == 0)
            .map(n -> n * n)
            .toList();
        System.out.println(out);
        System.out.println(nums.stream().mapToInt(Integer::intValue).sum());
        System.out.println(IntStream.rangeClosed(1, 5).sum());
        System.out.println(Stream.of("a", "b").map(String::toUpperCase).collect(Collectors.joining("-")));
    }
}
===
[4, 16, 36]
21
15
A-B
:::

{{String::toUpperCase}} is a **method reference**, a shortcut for a simple lambda.

## Optional: maybe there is a value
:::code
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Optional<Integer> first = List.of(3, 8).stream().filter(n -> n > 5).findFirst();
        System.out.println(first.orElse(-1));
        System.out.println(Optional.empty().isPresent());
    }
}
===
8
false
:::

## Threads: doing things at once (a peek)
:::code
public class Main {
    public static void main(String[] args) throws InterruptedException {
        Thread t = new Thread(() -> System.out.println("Hello from another thread"));
        t.start();
        t.join();
        System.out.println("Main done");
    }
}
===
Hello from another thread
Main done
:::

## Where to go next
:::cards
🌐 | Backend | Spring Boot
📱 | Mobile | Android
🗄️ | Databases | SQL and JDBC
🧪 | Quality | JUnit testing
:::

:::real
Servers use threads to serve many users at once, and streams to turn thousands of records into a report.
:::

:::riddle
{{List.of(1,2,3).stream().map(n -> n * 2);}} Nothing happens. Why?
===
Streams are **lazy**. Without a final (terminal) operation such as {{toList()}} or {{forEach}}, nothing runs.
:::

:::challenge Top scorers
From 35, 72, 40, 90 keep marks of 40 or more, sorted.
===
filter then sorted then toList.
===
var r = java.util.List.of(35, 72, 40, 90).stream()
    .filter(m -> m >= 40)
    .sorted()
    .toList();
System.out.println(r);
:::

:::satvik
You have walked the whole Java path! Take the Grand Challenge, then build a small project such as a library or marks manager.
:::
@quiz
Q Which class has handy methods for reading and writing files?
+ Files
- Math
- Scanner only
- Screen
! java.nio.file.Files.
Q A functional interface has
+ exactly one abstract method
- no methods
- only fields
- two or more abstract methods
! Lambdas implement that one method.
Q Which is a lambda expression?
+ x -> x * 2
- x => x * 2
- lambda x: x * 2
- def x * 2
! Java uses ->.
Q> What is the output?
| System.out.println(java.util.List.of(1, 2, 3).stream().map(n -> n * 10).toList());
+ [10, 20, 30]
- [1, 2, 3]
- 60
- [11, 12, 13]
! map transforms each element.
Q> What is the output?
| System.out.println(java.util.List.of(5, 8, 2).stream().filter(n -> n > 4).count());
+ 2
- 3
- 13
- 1
! 5 and 8 pass.
Q> What is the output?
| System.out.println(java.util.stream.IntStream.range(1, 4).sum());
+ 6
- 10
- 3
- 4
! range excludes 4.
Q Which operation is terminal?
+ forEach
- filter
- map
- sorted
! It starts the processing.
Q> What is the output?
| java.util.function.Function<Integer, Integer> sq = n -> n * n;
| System.out.println(sq.apply(7));
+ 49
- 14
- 7
- Error
! apply runs the lambda.
Q> What is the output?
| System.out.println(java.util.Optional.ofNullable((String) null).orElse("none"));
+ none
- null
- Error
- empty
! The fallback is used.
Q Which method starts a new thread?
+ start()
- run() only
- begin()
- join()
! calling run() directly stays on the current thread.
`);
