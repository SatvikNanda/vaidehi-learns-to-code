addChapter('python', String.raw`
@ search-sort | Intermediate | 🔍 | Searching, Sorting and Big-O | How to find things fast, and how to measure "fast"
## Linear search: check one by one
:::code
def linear_search(a, target):
    for i, value in enumerate(a):
        if value == target:
            return i
    return -1

print(linear_search([8, 3, 9, 1], 9))
===
2
:::

## Binary search: cut in half
:::analogy A dictionary
To find "mango" you do not read from page 1. You open the middle, decide left or right, and repeat. This only works because the words are **sorted**.
:::

:::array sorted data, looking for 23
2, 5, 8, 12, 16, 23, 38, 56
:::

:::trace Binary search for 23
a = [2, 5, 8, 12, 16, 23, 38, 56]
low, high = 0, len(a) - 1
while low <= high:
    mid = (low + high) // 2
    if a[mid] == 23:
        print("found at", mid)
        break
    elif a[mid] < 23:
        low = mid + 1
    else:
        high = mid - 1
===
2 ;; low = 0 ~ high = 7 ;; ;; Search the whole list.
4 ;; low = 0 ~ high = 7 ~ mid = 3 ;; ;; Look at index 3, value 12.
9 ;; low = 4 ~ high = 7 ;; ;; 12 < 23, throw away the left half.
4 ;; low = 4 ~ high = 7 ~ mid = 5 ;; ;; Look at index 5, value 23.
6 ;; low = 4 ~ high = 7 ~ mid = 5 ;; found at 5 ;; Found in just 2 looks!
:::

## Bubble sort: neighbours swap
:::code
a = [5, 1, 4, 2]
n = len(a)
for p in range(n - 1):
    for i in range(n - 1 - p):
        if a[i] > a[i + 1]:
            a[i], a[i + 1] = a[i + 1], a[i]
    print(a)
===
[1, 4, 2, 5]
[1, 2, 4, 5]
[1, 2, 4, 5]
:::

After each pass the biggest remaining value "bubbles" to the end.

## Selection sort: pick the smallest
:::code
a = [29, 10, 14, 37]
for i in range(len(a)):
    smallest = i
    for j in range(i + 1, len(a)):
        if a[j] < a[smallest]:
            smallest = j
    a[i], a[smallest] = a[smallest], a[i]
print(a)
===
[10, 14, 29, 37]
:::

## Insertion sort: like arranging cards
:::code
a = [7, 3, 5, 2]
for i in range(1, len(a)):
    card = a[i]
    j = i - 1
    while j >= 0 and a[j] > card:
        a[j + 1] = a[j]
        j -= 1
    a[j + 1] = card
print(a)
===
[2, 3, 5, 7]
:::

## In real code, use the built-ins
:::code
words = ["banana", "Apple", "cherry"]
print(sorted(words))
print(sorted(words, key=str.lower))
print(sorted(words, key=len, reverse=True))
===
['Apple', 'banana', 'cherry']
['Apple', 'banana', 'cherry']
['banana', 'cherry', 'Apple']
:::

## Big-O: how does the work grow?
Big-O describes how the number of steps grows as the input size n grows.

| Big-O | Name | 1,000 items needs about | Example |
| O(1) | constant | 1 step | read {{a[5]}}, dictionary lookup |
| O(log n) | logarithmic | 10 steps | binary search |
| O(n) | linear | 1,000 steps | linear search |
| O(n log n) | log-linear | 10,000 steps | Python's {{sorted}} |
| O(n²) | quadratic | 1,000,000 steps | bubble sort, nested loops |

:::real
Searching a product among millions, ranking search results, sorting your email by date. The right algorithm turns hours into milliseconds.
:::

:::riddle Guess my number
I pick a number from 1 to 1000 and say "higher" or "lower". How many guesses do you need at most?
===
**10**, because each guess halves the range and 2¹⁰ = 1024. That is binary search.
:::

:::challenge Count the steps
Write binary search that also counts how many middle values it looked at while finding 1 in the numbers 1 to 100.
===
Add 1 to a counter each time you compute mid.
===
a = list(range(1, 101))
low, high, steps = 0, len(a) - 1, 0
while low <= high:
    mid = (low + high) // 2
    steps += 1
    if a[mid] == 1:
        break
    elif a[mid] < 1:
        low = mid + 1
    else:
        high = mid - 1
print(steps)
:::
@quiz
Q What must be true before using binary search?
+ The data is sorted
- The data has no duplicates
- The list has an even length
- All values are positive
! Halving only makes sense on ordered data.
Q Worst-case time of linear search?
+ O(n)
- O(1)
- O(log n)
- O(n²)
! It may check every item.
Q Worst-case time of binary search?
+ O(log n)
- O(n)
- O(n log n)
- O(1)
! The range halves each step.
Q After the first pass of bubble sort (ascending), what is guaranteed?
+ The largest value is at the end
- The smallest value is at the start
- The list is sorted
- Nothing changes
! The biggest value is carried to the end.
Q> What is the output?
| print(sorted([3, 1, 2], reverse=True))
+ [3, 2, 1]
- [1, 2, 3]
- [3, 1, 2]
- None
! reverse=True sorts from high to low.
Q> What is the output?
| print(sorted(["ccc", "a", "bb"], key=len))
+ ['a', 'bb', 'ccc']
- ['ccc', 'bb', 'a']
- ['a', 'ccc', 'bb']
- [1, 2, 3]
! The key decides the sort order, the items stay the same.
Q Two nested loops, each over n items, are usually
+ O(n²)
- O(2n)
- O(n)
- O(log n)
! n times n steps.
Q Which is the fastest growth class for large n?
+ O(log n) takes the fewest steps
- O(n) takes the fewest steps
- O(n²) takes the fewest steps
- All are equal
! Logarithmic work grows very slowly.
Q Which algorithm resembles arranging playing cards in your hand?
+ Insertion sort
- Binary search
- Linear search
- Selection sort
! Each new card is inserted into its place.
Q About how many steps does binary search need for 1,000,000 items?
+ 20
- 1,000
- 500,000
- 2
! 2 to the power 20 is about a million.
`);
