addChapter('java', String.raw`
@ search-sort | Intermediate | 🔍 | Searching, Sorting and Big-O | Find things fast and measure efficiency
## Linear search
:::code
int[] a = {8, 3, 9, 1};
int index = -1;
for (int i = 0; i < a.length; i++) {
    if (a[i] == 9) {
        index = i;
        break;
    }
}
System.out.println(index);
===
2
:::

## Binary search
:::analogy The phone book
Open the middle. Too far? Go left. Not far enough? Go right. The data must be **sorted**.
:::

:::array sorted data
2, 5, 8, 12, 16, 23, 38, 56
:::

:::trace Looking for 23
int[] a = {2, 5, 8, 12, 16, 23, 38, 56};
int low = 0, high = a.length - 1;
while (low <= high) {
    int mid = (low + high) / 2;
    if (a[mid] == 23) {
        System.out.println("found at " + mid);
        break;
    } else if (a[mid] < 23) low = mid + 1;
    else high = mid - 1;
}
===
2 ;; low = 0 ~ high = 7 ;; ;; The whole array.
4 ;; low = 0 ~ high = 7 ~ mid = 3 ;; ;; Value 12.
8 ;; low = 4 ~ high = 7 ;; ;; Too small, go right.
4 ;; low = 4 ~ high = 7 ~ mid = 5 ;; ;; Value 23.
6 ;; low = 4 ~ high = 7 ~ mid = 5 ;; found at 5 ;; Found!
:::

## Bubble sort
:::code
int[] a = {5, 1, 4, 2};
for (int p = 0; p < a.length - 1; p++) {
    for (int i = 0; i < a.length - 1 - p; i++) {
        if (a[i] > a[i + 1]) {
            int t = a[i];
            a[i] = a[i + 1];
            a[i + 1] = t;
        }
    }
    System.out.println(java.util.Arrays.toString(a));
}
===
[1, 4, 2, 5]
[1, 2, 4, 5]
[1, 2, 4, 5]
:::

## Selection sort
:::code
int[] a = {29, 10, 14, 37};
for (int i = 0; i < a.length; i++) {
    int min = i;
    for (int j = i + 1; j < a.length; j++)
        if (a[j] < a[min]) min = j;
    int t = a[i];
    a[i] = a[min];
    a[min] = t;
}
System.out.println(java.util.Arrays.toString(a));
===
[10, 14, 29, 37]
:::

## Insertion sort
:::code
int[] a = {7, 3, 5, 2};
for (int i = 1; i < a.length; i++) {
    int card = a[i], j = i - 1;
    while (j >= 0 && a[j] > card) {
        a[j + 1] = a[j];
        j--;
    }
    a[j + 1] = card;
}
System.out.println(java.util.Arrays.toString(a));
===
[2, 3, 5, 7]
:::

In real projects use {{Arrays.sort}} or {{Collections.sort}}.

## Big-O
| Big-O | n = 1000 needs about | Example |
| O(1) | 1 step | array access |
| O(log n) | 10 steps | binary search |
| O(n) | 1,000 steps | linear search |
| O(n log n) | 10,000 steps | merge sort |
| O(n²) | 1,000,000 steps | bubble sort |

:::real
Online stores sort millions of products by price, and databases search with tree structures based on the halving idea.
:::

:::riddle
1024 players play a knockout tournament. How many rounds, and how many matches?
===
**10 rounds** (halving), and **1023 matches** (every match removes exactly one player).
:::

:::challenge Sorted check
Check whether {1, 3, 3, 8} is sorted ascending.
===
Look for any neighbour pair in the wrong order.
===
int[] a = {1, 3, 3, 8};
boolean sorted = true;
for (int i = 1; i < a.length; i++)
    if (a[i - 1] > a[i]) sorted = false;
System.out.println(sorted);
:::
@quiz
Q Binary search requires the array to be
+ sorted
- unsorted
- of even length
- full of positives
! Order lets us discard half.
Q Worst case of linear search?
+ O(n)
- O(1)
- O(log n)
- O(n²)
! Every element may be checked.
Q Worst case of binary search?
+ O(log n)
- O(n)
- O(n²)
- O(1)
! Halving.
Q Worst case of bubble sort?
+ O(n²)
- O(n)
- O(log n)
- O(1)
! Nested passes.
Q Which sort finds the minimum and places it next?
+ Selection sort
- Insertion sort
- Binary sort
- Merge sort
! It selects the smallest.
Q Reading arr[500] directly is
+ O(1)
- O(n)
- O(500)
- O(log n)
! Array access is constant time.
Q> What is the output?
| int[] a = {10, 20, 30, 40};
| System.out.println(java.util.Arrays.binarySearch(a, 30));
+ 2
- 3
- 30
- -1
! 30 is at index 2.
Q After one ascending bubble sort pass over {3, 2, 1} we get
+ {2, 1, 3}
- {1, 2, 3}
- {3, 1, 2}
- {2, 3, 1}
! 3 moves to the end.
Q About how many halvings reduce 1024 items to 1?
+ 10
- 512
- 100
- 32
! 2 to the power 10.
Q Which grows fastest as n increases?
+ O(n²)
- O(n log n)
- O(n)
- O(log n)
! Quadratic work explodes.
`);
