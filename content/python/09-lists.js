addChapter('python', String.raw`
@ lists | Intermediate | 📋 | Lists | Keep many values together, in order
## One name, many values
A **list** is an ordered, changeable collection written with square brackets.

:::analogy A train with coaches
Each coach has a number (index), carries something, and you can add, remove or swap coaches.
:::

:::array fruits = ["apple", "mango", "kiwi"]
apple, mango, kiwi
:::

:::code
fruits = ["apple", "mango", "kiwi"]
print(fruits[0])
print(fruits[-1])
fruits[1] = "banana"
print(fruits)
print(len(fruits))
===
apple
kiwi
['apple', 'banana', 'kiwi']
3
:::

## Adding and removing
:::code
a = [1, 2, 3]
a.append(4)
a.insert(0, 99)
a.extend([5, 6])
print(a)
a.remove(99)
last = a.pop()
del a[0]
print(a, last)
===
[99, 1, 2, 3, 4, 5, 6]
[2, 3, 4, 5] 6
:::

| Method | What it does |
| {{append(x)}} | add x at the end |
| {{insert(i, x)}} | add x at position i |
| {{extend(other)}} | add all items of another list |
| {{remove(x)}} | delete the first x |
| {{pop(i)}} | remove and **return** an item (last by default) |
| {{sort()}} / {{reverse()}} | reorder the list in place |
| {{index(x)}} / {{count(x)}} | position of x / number of x |

## Useful built-ins
:::code
marks = [72, 95, 48, 88]
print(sum(marks), max(marks), min(marks))
print(sum(marks) / len(marks))
print(sorted(marks))
print(marks)
print(95 in marks)
===
303 95 48
75.75
[48, 72, 88, 95]
[72, 95, 48, 88]
True
:::

{{sorted()}} returns a **new** list. {{.sort()}} changes the original and returns {{None}}.

## Looping over lists
:::code
cart = ["pen", "book"]
for item in cart:
    print(item)
for i, item in enumerate(cart, start=1):
    print(i, item)
===
pen
book
1 pen
2 book
:::

## Finding the maximum yourself
:::trace The "best so far" pattern
nums = [4, 9, 2]
best = nums[0]
for n in nums:
    if n > best:
        best = n
print(best)
===
1 ;; nums = [4, 9, 2] ;; ;; Our list.
2 ;; best = 4 ;; ;; Assume the first is best.
3 ;; best = 4 ~ n = 4 ;; ;; Look at 4.
4 ;; best = 4 ~ n = 4 ;; ;; 4 > 4? No.
3 ;; best = 4 ~ n = 9 ;; ;; Look at 9.
5 ;; best = 9 ~ n = 9 ;; ;; 9 > 4, so remember 9.
3 ;; best = 9 ~ n = 2 ;; ;; Look at 2.
4 ;; best = 9 ~ n = 2 ;; ;; 2 > 9? No.
6 ;; best = 9 ~ n = 2 ;; 9 ;; The winner.
:::

## The copy trap
:::code
a = [1, 2]
b = a
b.append(3)
print(a)
c = a.copy()
c.append(4)
print(a, c)
===
[1, 2, 3]
[1, 2, 3] [1, 2, 3, 4]
:::

{{b = a}} gives the **same list a second name**. Use {{copy()}} or {{a[:]}} to duplicate it.

## 2D lists: grids
:::code
grid = [[1, 2, 3],
        [4, 5, 6]]
print(grid[1][2])
for row in grid:
    print(sum(row))
===
6
6
15
:::

## List comprehension (preview)
:::code
squares = [n * n for n in range(1, 6)]
print(squares)
===
[1, 4, 9, 16, 25]
:::

:::real
Playlists, shopping carts, chat messages, leaderboard scores and the pixels of an image are all lists.
:::

:::riddle
A list has 5 items. What is the index of the last one? What happens with {{a[5]}}?
===
The last index is **4**. {{a[5]}} raises an **IndexError**.
:::

:::challenge Second largest
Find the second largest value in [10, 45, 7, 45, 30].
===
Remove duplicates with set(), then sort.
===
nums = [10, 45, 7, 45, 30]
unique = sorted(set(nums))
print(unique[-2])
:::
@quiz
Q> What is the output?
| a = [10, 20, 30]
| print(a[1])
+ 20
- 10
- 30
- 1
! Indexing starts at 0.
Q> What is the output?
| a = [1, 2]
| a.append([3, 4])
| print(len(a))
+ 3
- 4
- 2
- Error
! append adds the whole list as one item.
Q> What is the output?
| a = [1, 2]
| a.extend([3, 4])
| print(a)
+ [1, 2, 3, 4]
- [1, 2, [3, 4]]
- [3, 4]
- [4, 6]
! extend adds items one by one.
Q> What is the output?
| a = [5, 1, 4]
| b = a.sort()
| print(b)
+ None
- [1, 4, 5]
- [5, 1, 4]
- Error
! sort() works in place and returns None.
Q> What is the output?
| x = [1, 2, 3]
| y = x
| y[0] = 100
| print(x[0])
+ 100
- 1
- 0
- Error
! x and y are the same list.
Q> What is the output?
| a = [1, 2, 3, 4, 5]
| print(a[1:4])
+ [2, 3, 4]
- [1, 2, 3, 4]
- [2, 3, 4, 5]
- [1, 4]
! Index 4 is excluded.
Q> What is the output?
| a = [7, 8, 9]
| a.pop(0)
| print(a)
+ [8, 9]
- [7, 8]
- [7, 9]
- []
! pop(0) removes the first item.
Q Which error does a = [1]; a[3] raise?
+ IndexError
- KeyError
- ValueError
- NameError
! The index is outside the list.
Q> What is the output?
| print([0] * 3)
+ [0, 0, 0]
- [3]
- 0
- [000]
! The list is repeated.
Q> What is the output?
| g = [[1, 2], [3, 4]]
| print(g[1][0])
+ 3
- 2
- 1
- 4
! Row 1, column 0.
`);
