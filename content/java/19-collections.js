addChapter('java', String.raw`
@ collections | Advanced | 🗃️ | Collections and Generics | Flexible containers that grow as needed
## Beyond arrays
Arrays cannot grow. The **Collections Framework** can.

:::cards
📋 | List | ordered, duplicates allowed
🎯 | Set | unique items only
📖 | Map | key to value pairs
🚶 | Queue | waiting line
:::

## ArrayList
:::code
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<String> fruits = new ArrayList<>();
        fruits.add("mango");
        fruits.add("apple");
        fruits.add(1, "kiwi");
        System.out.println(fruits);
        System.out.println(fruits.get(0));
        fruits.set(0, "banana");
        fruits.remove("kiwi");
        Collections.sort(fruits);
        System.out.println(fruits + " " + fruits.size());
        System.out.println(fruits.contains("apple"));
    }
}
===
[mango, kiwi, apple]
mango
[apple, banana] 2
true
:::

## Generics and wrapper classes
{{<String>}} says what the list may contain. Generics need **objects**, so use {{Integer}}, {{Double}}, {{Character}}, {{Boolean}} instead of primitives. Java converts automatically (**autoboxing**).

:::analogy A labelled box
A box labelled "books only" saves you from finding a shoe inside later.
:::

## Set
:::code
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Set<String> visitors = new HashSet<>();
        System.out.println(visitors.add("amy"));
        visitors.add("raj");
        System.out.println(visitors.add("amy"));
        System.out.println(visitors.size());
        System.out.println(new TreeSet<>(List.of(5, 1, 4, 1)));
    }
}
===
true
false
2
[1, 4, 5]
:::

## Map
:::analogy Phone contacts
Search by name (key), get the number (value).
:::

:::code
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Map<String, Integer> marks = new LinkedHashMap<>();
        marks.put("Asha", 82);
        marks.put("Binu", 95);
        marks.put("Asha", 88);
        System.out.println(marks.get("Asha"));
        System.out.println(marks.getOrDefault("Dev", 0));
        System.out.println(marks.containsKey("Binu"));
        for (Map.Entry<String, Integer> e : marks.entrySet()) {
            System.out.println(e.getKey() + " " + e.getValue());
        }
    }
}
===
88
0
true
Asha 88
Binu 95
:::

## The counting pattern
:::code
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Map<Character, Integer> count = new TreeMap<>();
        for (char c : "banana".toCharArray()) {
            count.put(c, count.getOrDefault(c, 0) + 1);
        }
        System.out.println(count);
    }
}
===
{a=3, b=1, n=2}
:::

## Which one?
| Need | Use |
| index access | {{ArrayList}} |
| many insertions at the ends | {{ArrayDeque}} |
| uniqueness, fast lookup | {{HashSet}} |
| sorted unique values | {{TreeSet}} |
| key lookup | {{HashMap}} |
| sorted keys | {{TreeMap}} |

{{HashSet}} and {{HashMap}} make **no promise about order**.

## Write your own generic
:::code
class Box<T> {
    private T item;
    void put(T item) { this.item = item; }
    T get() { return item; }
}

public class Main {
    public static void main(String[] args) {
        Box<String> b = new Box<>();
        b.put("gift");
        System.out.println(b.get().toUpperCase());
    }
}
===
GIFT
:::

:::real
Contact lists (Map), unique visitors (Set), shopping carts (List), print jobs (Queue).
:::

:::riddle
{{list.remove(1)}} on a {{List<Integer>}}: does it remove the value 1 or the item at index 1?
===
The item at **index 1**. To remove the value use {{list.remove(Integer.valueOf(1))}}.
:::

:::challenge Remove duplicates
Keep the original order while removing duplicates from 3, 1, 3, 2, 1.
===
LinkedHashSet keeps insertion order.
===
var s = new java.util.LinkedHashSet<>(java.util.List.of(3, 1, 3, 2, 1));
System.out.println(s);
:::
@quiz
Q Which collection grows automatically and keeps order?
+ ArrayList
- int[]
- HashSet
- HashMap
! ArrayList is a resizable list.
Q Which does not allow duplicates?
+ Set
- List
- Array
- ArrayList
! Sets are unique.
Q Which stores key-value pairs?
+ Map
- List
- Set
- Stack
! e.g. HashMap.
Q Which is valid?
+ List<Integer> a;
- List<int> a;
- List(Integer) a;
- List[Integer] a;
! Generics require object types.
Q> What is the output?
| var a = new java.util.ArrayList<Integer>();
| a.add(10); a.add(20); a.add(30);
| a.remove(1);
| System.out.println(a);
+ [10, 30]
- [10, 20, 30]
- [20, 30]
- Error
! Index 1 is removed.
Q> What is the output?
| var s = new java.util.HashSet<String>();
| s.add("a"); s.add("a"); s.add("b");
| System.out.println(s.size());
+ 2
- 3
- 1
- 0
! The duplicate is ignored.
Q> What is the output?
| var m = new java.util.HashMap<String, Integer>();
| m.put("k", 1);
| m.put("k", 2);
| System.out.println(m.get("k") + " " + m.size());
+ 2 1
- 1 2
- 2 2
- 1 1
! The same key is overwritten.
Q> What is the output?
| var m = new java.util.HashMap<String, Integer>();
| System.out.println(m.get("x"));
+ null
- 0
- x
- Error
! A missing key returns null.
Q> What is the output?
| System.out.println(new java.util.TreeSet<>(java.util.List.of(3, 1, 2)));
+ [1, 2, 3]
- [3, 1, 2]
- [3, 2, 1]
- 123
! TreeSet is sorted.
Q What is autoboxing?
+ Automatic conversion from a primitive to its wrapper object
- Putting code in a box
- Compressing files
- Sorting a list
! int becomes Integer.
`);
