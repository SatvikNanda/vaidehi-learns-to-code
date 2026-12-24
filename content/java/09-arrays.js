addChapter('java', String.raw`
@ arrays | Intermediate | 🚃 | Arrays | Many values of one type, side by side
## What is an array?
An **array** holds a **fixed number** of values of the **same type**, numbered from 0.

:::analogy An egg tray
A tray has a fixed number of slots, each slot has a position, and every slot holds the same kind of thing.
:::

:::array int[] marks = {72, 95, 48, 88}
72, 95, 48, 88
:::

:::code
int[] marks = {72, 95, 48, 88};
System.out.println(marks[0]);
System.out.println(marks[marks.length - 1]);
marks[2] = 60;
System.out.println(marks[2]);
System.out.println(marks.length);
===
72
88
60
4
:::

## Creating with a size
:::code
int[] a = new int[3];
String[] s = new String[2];
boolean[] b = new boolean[1];
System.out.println(a[0] + " " + s[0] + " " + b[0]);
===
0 null false
:::

## Looping
:::code
int[] nums = {4, 9, 2};
for (int i = 0; i < nums.length; i++) {
    System.out.println("index " + i + " = " + nums[i]);
}
int sum = 0;
for (int n : nums) {
    sum += n;
}
System.out.println("sum " + sum);
===
index 0 = 4
index 1 = 9
index 2 = 2
sum 15
:::

The second form is the **for-each** loop.

:::trace Finding the maximum
int[] a = {4, 9, 2};
int best = a[0];
for (int n : a) {
    if (n > best) best = n;
}
System.out.println(best);
===
1 ;; a = {4, 9, 2} ;; ;; The data.
2 ;; best = 4 ;; ;; Assume the first is best.
3 ;; best = 4 ~ n = 4 ;; ;; Check 4.
3 ;; best = 4 ~ n = 9 ;; ;; Check 9.
4 ;; best = 9 ~ n = 9 ;; ;; Bigger, so remember it.
3 ;; best = 9 ~ n = 2 ;; ;; Check 2.
6 ;; best = 9 ;; 9 ;; The answer.
:::

:::warn
Index {{length}} does not exist. Using it throws **ArrayIndexOutOfBoundsException**. Note that {{length}} has no brackets for arrays.
:::

## The Arrays toolbox
:::code
import java.util.Arrays;

public class Main {
    public static void main(String[] args) {
        int[] a = {5, 1, 4};
        System.out.println(Arrays.toString(a));
        Arrays.sort(a);
        System.out.println(Arrays.toString(a));
        System.out.println(Arrays.binarySearch(a, 4));
        int[] copy = Arrays.copyOf(a, 5);
        System.out.println(Arrays.toString(copy));
    }
}
===
[5, 1, 4]
[1, 4, 5]
1
[1, 4, 5, 0, 0]
:::

## The reference trap
:::code
int[] x = {1, 2};
int[] y = x;
y[0] = 100;
System.out.println(x[0]);
int[] z = x.clone();
z[0] = 5;
System.out.println(x[0]);
===
100
100
:::

## 2D arrays
:::code
int[][] grid = {
    {1, 2, 3},
    {4, 5, 6}
};
System.out.println(grid[1][2]);
for (int[] row : grid) {
    for (int v : row) System.out.print(v + " ");
    System.out.println();
}
===
6
1 2 3
4 5 6
:::

## Arrays in LeetCode problems
Most problems hand you an array like {{int[] nums}} and ask a question about it. Your first moves, every time:
:::flow The array routine
Check the edge cases first: what if the array has 1 item, or is empty?
Pick the loop: a normal for loop when you need the index, for-each when you only need the values
Decide what to remember while looping (a sum, a best so far, a count)
Return it after the loop
:::

:::warn Off-by-one
The last valid index is {{nums.length - 1}}. A loop that says {{i <= nums.length}} runs one step too far and crashes. Loop with {{i < nums.length}}.
:::

## Array or List: let the return type decide
| You want to return | Use |
| a **known number** of items | {{new int[size]}} (size is fixed) |
| an **unknown number** of items | {{ArrayList}}, which grows with {{add()}} |

:::code
import java.util.*;

public class Main {
    static List<Integer> evens(int[] nums) {
        List<Integer> out = new ArrayList<>();
        for (int n : nums) {
            if (n % 2 == 0) out.add(n);
        }
        return out;
    }

    static int[] doubled(int[] nums) {
        int[] out = new int[nums.length];
        for (int i = 0; i < nums.length; i++) {
            out[i] = nums[i] * 2;
        }
        return out;
    }

    public static void main(String[] args) {
        int[] data = {3, 8, 10, 5};
        System.out.println(evens(data));
        System.out.println(Arrays.toString(doubled(data)));
    }
}
===
[8, 10]
[6, 16, 20, 10]
:::

The number of evens was **not known in advance**, so a list fit. The doubled array always has the **same size** as the input, so an array fit.

:::warn Printing an array
{{System.out.println(arr)}} prints something like {{[I@1b6d3586}}. Use {{Arrays.toString(arr)}}. A **List** prints nicely by itself.
:::

:::satvik
When a LeetCode answer is a **list of results**, the return type decides the container. Read the first line of the method before you plan anything.
:::

## Think like this on any array problem
1. **Restate it:** "For every element I want to ...".
2. **Hand example:** do it on a tiny array and write down the question you ask at each element.
3. **Pattern:** a loop over the array, with one or two variables remembering things.
4. **Check the edges:** one element, all equal, negatives.
5. **Complexity:** one loop over n items is O(n) time. A new result array of size n is O(n) space.

:::real
Seat maps in cinemas, chess boards, image pixels and monthly sales figures.
:::

:::riddle
An array must hold one more value, but its size is fixed. What do you do?
===
Create a **bigger array** and copy the values over. That is exactly what {{ArrayList}} does for you behind the scenes.
:::

:::challenge Reverse an array
Reverse {1, 2, 3, 4, 5} in place.
===
Swap from both ends towards the middle.
===
int[] a = {1, 2, 3, 4, 5};
for (int l = 0, r = a.length - 1; l < r; l++, r--) {
    int t = a[l];
    a[l] = a[r];
    a[r] = t;
}
System.out.println(java.util.Arrays.toString(a));
:::

:::challenge Count evens
Count the even numbers in {3, 8, 10, 5}.
===
Increase a counter when n % 2 == 0.
===
int count = 0;
for (int n : new int[]{3, 8, 10, 5})
    if (n % 2 == 0) count++;
System.out.println(count);
:::
@quiz
Q What is the first index of an array?
+ 0
- 1
- -1
- It depends
! Indexing starts at 0.
Q> What is the output?
| int[] a = {10, 20, 30};
| System.out.println(a[1]);
+ 20
- 10
- 30
- 1
! Second element.
Q> What is the output?
| int[] a = new int[5];
| System.out.println(a.length + " " + a[4]);
+ 5 0
- 4 0
- 5 null
- Error
! int arrays default to 0.
Q Which error occurs for a[3] when a has 3 elements?
+ ArrayIndexOutOfBoundsException
- NullPointerException
- ArithmeticException
- No error
! Valid indexes are 0 to 2.
Q Can an array's size change after creation?
+ No
- Yes, with add()
- Yes, automatically
- Only for Strings
! Arrays are fixed in size.
Q> What is the output?
| int[] a = {1, 2, 3, 4};
| int s = 0;
| for (int n : a) s += n;
| System.out.println(s);
+ 10
- 4
- 1234
- 24
! The sum.
Q> What is the output?
| int[] a = {1};
| int[] b = a;
| b[0] = 9;
| System.out.println(a[0]);
+ 9
- 1
- 0
- Error
! Both refer to the same array.
Q> What is the output?
| int[] a = {3, 1, 2};
| java.util.Arrays.sort(a);
| System.out.println(java.util.Arrays.toString(a));
+ [1, 2, 3]
- [3, 1, 2]
- [3, 2, 1]
- 123
! sort orders ascending.
Q> What is the output?
| int[][] g = {{1, 2}, {3, 4, 5}};
| System.out.println(g.length + " " + g[1].length);
+ 2 3
- 5 3
- 2 2
- 3 2
! Two rows; the second has three columns.
Q Default value of elements in a new String[] array?
+ null
- ""
- 0
- "null"
! Object references default to null.
Q Which loop condition is correct for visiting every element of nums?
+ i < nums.length
- i <= nums.length
- i < nums.length - 2
- i == nums.length
! The last valid index is length - 1.
Q You must return an unknown number of items. Which container fits best?
+ ArrayList
- int[] with a guessed size
- A single int
- String
! A list grows as you add.
`);
