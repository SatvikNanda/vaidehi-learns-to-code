addChapter('python', String.raw`
@ maths | Intermediate | 🧠 | Think Like a Programmer | Classic number and array puzzles that sharpen your logic
## How to attack any problem
:::flow The five-step habit
1. Understand: what goes in, what comes out?
2. Solve one small example by hand
3. Write the steps in plain English
4. Turn the steps into code
5. Test with tricky cases: 0, 1, negative, empty
:::

:::satvik
Do not jump to the keyboard. A minute with pen and paper saves ten minutes of confusion.
:::

## Pattern 1: peeling digits
{{n % 10}} gets the last digit, {{n // 10}} removes it.

:::trace Reverse the number 123
n = 123
rev = 0
while n > 0:
    d = n % 10
    rev = rev * 10 + d
    n //= 10
print(rev)
===
1 ;; n = 123 ;; ;; The number.
2 ;; n = 123 ~ rev = 0 ;; ;; Build the answer here.
4 ;; n = 123 ~ rev = 0 ~ d = 3 ;; ;; Peel the last digit.
5 ;; n = 123 ~ rev = 3 ~ d = 3 ;; ;; Attach it to rev.
6 ;; n = 12 ~ rev = 3 ;; ;; Drop it from n.
4 ;; n = 12 ~ rev = 3 ~ d = 2 ;; ;; Peel again.
5 ;; n = 12 ~ rev = 32 ~ d = 2 ;; ;; 3 * 10 + 2.
6 ;; n = 1 ~ rev = 32 ;; ;; Drop.
4 ;; n = 1 ~ rev = 32 ~ d = 1 ;; ;; Last digit.
5 ;; n = 1 ~ rev = 321 ~ d = 1 ;; ;; 32 * 10 + 1.
6 ;; n = 0 ~ rev = 321 ;; ;; n is 0, loop stops.
7 ;; rev = 321 ;; 321 ;; Reversed!
:::

The same peeling gives the **digit sum**, **digit count**, **palindrome numbers** and **Armstrong numbers** (153 = 1³ + 5³ + 3³).

:::code
n = 153
total = sum(int(d) ** 3 for d in str(n))
print(total == n)
===
True
:::

## Pattern 2: factors and primes
A **prime** has exactly two factors: 1 and itself. You only need to test divisors up to the square root.

:::code
def is_prime(n):
    if n < 2:
        return False
    d = 2
    while d * d <= n:
        if n % d == 0:
            return False
        d += 1
    return True

print([n for n in range(1, 31) if is_prime(n)])
===
[2, 3, 5, 7, 11, 13, 17, 19, 23, 29]
:::

:::tip Why the square root?
Factors come in pairs: for 36 they are (2,18), (3,12), (4,9), (6,6). One of each pair is never larger than √36.
:::

## Pattern 3: GCD and LCM
**Euclid's algorithm**, over 2000 years old: replace (a, b) by (b, a % b) until b is 0.

:::code
a, b = 48, 18
x, y = a, b
while y:
    x, y = y, x % y
print("GCD", x)
print("LCM", a * b // x)
===
GCD 6
LCM 144
:::

## Pattern 4: building sequences
:::code
a, b = 0, 1
for _ in range(8):
    print(a, end=" ")
    a, b = b, a + b
print()
fact = 1
for i in range(1, 6):
    fact *= i
print(fact)
===
0 1 1 2 3 5 8 13
120
:::

## Pattern 5: a formula beats a loop
:::code
n = 100
print(sum(range(1, n + 1)))
print(n * (n + 1) // 2)
===
5050
5050
:::

Young Gauss paired 1+100, 2+99 and so on: 50 pairs of 101.

## Pattern 6: two pointers
:::code
a = [1, 2, 3, 4, 5]
left, right = 0, len(a) - 1
while left < right:
    a[left], a[right] = a[right], a[left]
    left += 1
    right -= 1
print(a)
===
[5, 4, 3, 2, 1]
:::

## Pattern 7: remember what you saw
**Two Sum**: which two numbers add to 9?

:::code
nums = [2, 11, 7, 15]
seen = {}
for i, n in enumerate(nums):
    if 9 - n in seen:
        print(seen[9 - n], i)
        break
    seen[n] = i
===
0 2
:::

:::real
Primes protect online banking through encryption. GCD simplifies screen aspect ratios (1920×1080 becomes 16:9).
:::

:::riddle The 100 lockers
100 closed lockers. Student 1 toggles every locker, student 2 every 2nd, and so on up to 100. Which stay open?
===
**1, 4, 9, 16, 25, 36, 49, 64, 81, 100**, the perfect squares. Only they have an odd number of factors.
:::

:::riddle The odd coin
9 coins look identical, one is heavier. What is the fewest weighings on a balance scale to surely find it?
===
**2.** Weigh 3 against 3 to find the heavy group, then 1 against 1 within it.
:::

:::challenge FizzBuzz
Print 1 to 15, but "Fizz" for multiples of 3, "Buzz" for 5, "FizzBuzz" for both.
===
Check the "both" case first.
===
for i in range(1, 16):
    if i % 15 == 0:
        print("FizzBuzz")
    elif i % 3 == 0:
        print("Fizz")
    elif i % 5 == 0:
        print("Buzz")
    else:
        print(i)
:::

:::challenge Missing number
Numbers 1 to 6 with one missing: [1, 2, 3, 5, 6]. Find it.
===
Compare the expected sum with the actual sum.
===
nums = [1, 2, 3, 5, 6]
n = 6
print(n * (n + 1) // 2 - sum(nums))
:::

:::challenge Perfect number
A perfect number equals the sum of its proper divisors. Check 28.
===
Add every d from 1 to n-1 that divides n.
===
n = 28
total = sum(d for d in range(1, n) if n % d == 0)
print(total == n)
:::

:::challenge Anagram check
Are "listen" and "silent" anagrams?
===
Sorted letters of anagrams are identical.
===
print(sorted("listen") == sorted("silent"))
:::
@quiz
Q What does n % 10 give for a positive n?
+ Its last digit
- Its first digit
- The number of digits
- n divided by 10
! The remainder after dividing by 10.
Q> What is the output?
| n = 505
| s = 0
| while n > 0:
|     s += n % 10
|     n //= 10
| print(s)
+ 10
- 505
- 3
- 5
! Digit sum 5+0+5.
Q Which of these is prime?
+ 31
- 21
- 51
- 1
! 21 = 3x7, 51 = 3x17, and 1 is not prime.
Q To test whether 97 is prime, up to which divisor must you check?
+ 9
- 96
- 48
- 2
! 10 x 10 is already larger than 97.
Q What is the GCD of 24 and 36?
+ 12
- 6
- 72
- 4
! 12 is the largest number dividing both.
Q What are the next two terms of 1, 1, 2, 3, 5, 8?
+ 13, 21
- 11, 14
- 12, 17
- 16, 32
! Each term is the sum of the previous two.
Q> What is the output?
| f = 1
| for i in range(1, 5):
|     f *= i
| print(f)
+ 24
- 10
- 120
- 4
! 4! = 24.
Q What is 1 + 2 + ... + 50?
+ 1275
- 2550
- 1250
- 5050
! 50 x 51 / 2.
Q Why should a total of products start at 1 and not 0?
+ Multiplying by 0 keeps the result 0 forever
- Python forbids 0
- 1 is faster to compute
- It makes no difference
! 1 is the neutral value for multiplication.
Q A snail doubles the covered area of a pond every day and covers it fully on day 30. When was it half covered?
+ Day 29
- Day 15
- Day 20
- Day 28
! It doubles each day, so the day before full was half.
`);
