addChapter('python', String.raw`
@ collections | Intermediate | 🗃️ | Tuples, Sets and Dictionaries | Pick the right container for the job
## Four containers at a glance
| Type | Brackets | Ordered | Changeable | Duplicates |
| list | {{[ ]}} | yes | yes | yes |
| tuple | {{( )}} | yes | no | yes |
| set | {{{ }}} | no | yes | no |
| dict | {{{k: v}}} | yes (insertion) | yes | keys unique |

## Tuples: fixed groups
:::code
point = (3, 7)
x, y = point
print(x, y)
print(point[0])
print(type((5,)), type((5)))
===
3 7
3
<class 'tuple'> <class 'int'>
:::

:::analogy
Your date of birth (day, month, year) belongs together and should not change. That is a tuple. A one-item tuple needs a comma: {{(5,)}}.
:::

## Sets: only unique things
:::code
visitors = ["amy", "raj", "amy", "zoya", "raj"]
unique = set(visitors)
print(len(unique))
print(sorted(unique))
===
3
['amy', 'raj', 'zoya']
:::

:::code
cricket = {"Asha", "Binu", "Charu"}
chess = {"Binu", "Dev"}
print(sorted(cricket & chess))
print(sorted(cricket | chess))
print(sorted(cricket - chess))
===
['Binu']
['Asha', 'Binu', 'Charu', 'Dev']
['Asha', 'Charu']
:::

{{&}} is common to both, {{|}} is everyone, {{-}} is in the first only. An empty set is {{set()}}, because {{{}}} creates an empty dictionary.

## Dictionaries: key to value
:::analogy Your phone contacts
You search by **name** (key) and get the **number** (value). You do not care which position it is in.
:::

:::boxes phone = {"mom": "98100", "dad": "98200"}
"mom" = "98100" : key → value
"dad" = "98200" : key → value
:::

:::code
student = {"name": "Vaidehi", "marks": 91}
print(student["name"])
student["marks"] = 95
student["city"] = "Pune"
print(student)
print(student.get("age", "unknown"))
print("city" in student)
===
Vaidehi
{'name': 'Vaidehi', 'marks': 95, 'city': 'Pune'}
unknown
True
:::

{{d[key]}} raises **KeyError** if the key is missing. {{d.get(key, default)}} does not.

## Looping over a dictionary
:::code
prices = {"tea": 10, "coffee": 25}
for item, price in prices.items():
    print(item, "costs", price)
print(list(prices.keys()))
print(sum(prices.values()))
===
tea costs 10
coffee costs 25
['tea', 'coffee']
35
:::

## The counting pattern
One of the most useful tricks in all of programming.

:::trace Count the letters
count = {}
for ch in "aba":
    count[ch] = count.get(ch, 0) + 1
print(count)
===
1 ;; count = {} ;; ;; An empty dictionary.
2 ;; count = {} ~ ch = "a" ;; ;; First letter.
3 ;; count = {'a': 1} ~ ch = "a" ;; ;; Not seen before, so 0 + 1.
2 ;; count = {'a': 1} ~ ch = "b" ;; ;; Next letter.
3 ;; count = {'a': 1, 'b': 1} ~ ch = "b" ;; ;; New key.
2 ;; count = {'a': 1, 'b': 1} ~ ch = "a" ;; ;; 'a' again.
3 ;; count = {'a': 2, 'b': 1} ~ ch = "a" ;; ;; 1 + 1.
4 ;; count = {'a': 2, 'b': 1} ;; {'a': 2, 'b': 1} ;; Done.
:::

:::real
Vote counting, a username-to-profile lookup, JSON data from websites, removing duplicate email addresses.
:::

:::riddle
You must check millions of times whether a username is already taken. List or set?
===
A **set**. It jumps almost straight to the answer, while a list checks items one by one.
:::

:::challenge First repeated number
Find the first number that appears twice in [5, 3, 8, 3, 5].
===
Keep a set of numbers already seen.
===
seen = set()
for n in [5, 3, 8, 3, 5]:
    if n in seen:
        print(n)
        break
    seen.add(n)
:::
@quiz
Q Which is immutable?
+ tuple
- list
- set
- dict
! A tuple cannot be changed after creation.
Q> What is the output?
| print(len({1, 2, 2, 3, 3, 3}))
+ 3
- 6
- 1
- Error
! Sets drop duplicates.
Q> What is the output?
| d = {"a": 1, "b": 2}
| print(d["b"])
+ 2
- 1
- b
- Error
! Look up the value by its key.
Q> What is the output?
| d = {"a": 1}
| print(d.get("z", 0))
+ 0
- None
- Error
- z
! get returns the default for a missing key.
Q What does {} create?
+ An empty dictionary
- An empty set
- An empty tuple
- An empty list
! Use set() for an empty set.
Q> What is the output?
| a = {1, 2, 3}
| b = {3, 4}
| print(a & b)
+ {3}
- {1, 2, 3, 4}
- {1, 2}
- {4}
! & is intersection.
Q> What is the output?
| d = {"x": 1}
| d["x"] = 5
| d["y"] = 6
| print(len(d))
+ 2
- 3
- 1
- 12
! x is updated, y is added.
Q Which error does d["missing"] raise?
+ KeyError
- IndexError
- TypeError
- NameError
! The key does not exist.
Q> What is the output?
| t = (1, 2, 3)
| a, b, c = t
| print(c + a)
+ 4
- 3
- 6
- 13
! Unpacking gives a=1, c=3.
Q Which loop gives both keys and values?
+ for k, v in d.items():
- for k, v in d:
- for k, v in d.keys():
- for k, v in d.values():
! items() yields pairs.
`);
