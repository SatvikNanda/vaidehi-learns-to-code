addChapter('java', String.raw`
@ maths | Intermediate | 🧠 | Think Like a Programmer | Number and array puzzles that build logic
## The problem-solving habit
:::flow
1. What goes in, what comes out?
2. Solve a tiny example on paper
3. Write the steps in plain words
4. Code them
5. Test 0, 1, negative and large cases
:::

## Peeling digits
{{n % 10}} gives the last digit, {{n / 10}} removes it.

:::trace Reverse 123
int n = 123, rev = 0;
while (n > 0) {
    int d = n % 10;
    rev = rev * 10 + d;
    n /= 10;
}
System.out.println(rev);
===
1 ;; n = 123 ~ rev = 0 ;; ;; Start.
3 ;; n = 123 ~ rev = 0 ~ d = 3 ;; ;; Peel 3.
4 ;; rev = 3 ~ d = 3 ;; ;; Attach it.
5 ;; n = 12 ~ rev = 3 ;; ;; Shorten n.
3 ;; n = 12 ~ rev = 3 ~ d = 2 ;; ;; Peel 2.
4 ;; rev = 32 ~ d = 2 ;; ;; 3 * 10 + 2.
5 ;; n = 1 ~ rev = 32 ;; ;; Shorten.
3 ;; n = 1 ~ rev = 32 ~ d = 1 ;; ;; Peel 1.
4 ;; rev = 321 ~ d = 1 ;; ;; Attach.
5 ;; n = 0 ~ rev = 321 ;; ;; Done.
7 ;; rev = 321 ;; 321 ;; Reversed!
:::

## Armstrong numbers
:::code
int n = 153, temp = n, sum = 0;
while (temp > 0) {
    int d = temp % 10;
    sum += d * d * d;
    temp /= 10;
}
System.out.println(sum == n ? "Armstrong" : "Not Armstrong");
===
Armstrong
:::

## Primes
:::code
public class Main {
    static boolean isPrime(int n) {
        if (n < 2) return false;
        for (int d = 2; d * d <= n; d++) {
            if (n % d == 0) return false;
        }
        return true;
    }
    public static void main(String[] args) {
        for (int i = 1; i <= 30; i++) {
            if (isPrime(i)) System.out.print(i + " ");
        }
    }
}
===
2 3 5 7 11 13 17 19 23 29
:::

:::tip
Factors pair up, so checking up to √n is enough.
:::

## GCD and LCM
:::code
int a = 48, b = 18;
int x = a, y = b;
while (y != 0) {
    int r = x % y;
    x = y;
    y = r;
}
System.out.println("GCD " + x);
System.out.println("LCM " + a / x * b);
===
GCD 6
LCM 144
:::

## Fibonacci and factorial
:::code
int a = 0, b = 1;
for (int i = 0; i < 8; i++) {
    System.out.print(a + " ");
    int next = a + b;
    a = b;
    b = next;
}
System.out.println();
long fact = 1;
for (int i = 2; i <= 15; i++) fact *= i;
System.out.println(fact);
===
0 1 1 2 3 5 8 13
1307674368000
:::

## Remember what you saw: Two Sum
:::code
import java.util.HashMap;

public class Main {
    public static void main(String[] args) {
        int[] nums = {2, 11, 7, 15};
        HashMap<Integer, Integer> seen = new HashMap<>();
        for (int i = 0; i < nums.length; i++) {
            Integer other = seen.get(9 - nums[i]);
            if (other != null) {
                System.out.println(other + " " + i);
                break;
            }
            seen.put(nums[i], i);
        }
    }
}
===
0 2
:::

(HashMap is explained in the Collections chapter. For now, notice the idea.)

:::real
Primes secure online payments. GCD simplifies ratios. Digit tricks verify card and account numbers with check digits.
:::

:::riddle Bat and ball
A bat and ball cost 110 together. The bat costs 100 more than the ball. What does the ball cost?
===
**5**, not 10. Bat 105 and ball 5.
:::

:::riddle Two ropes
Each rope burns in 60 minutes but unevenly. How do you measure 45 minutes?
===
Light rope A at **both ends** and rope B at one end. When A is gone (30 min), light B's other end. It finishes 15 minutes later.
:::

:::challenge Digit sum
Find the sum of the digits of 98765.
===
Add n % 10 and divide by 10.
===
int n = 98765, s = 0;
while (n > 0) { s += n % 10; n /= 10; }
System.out.println(s);
:::

:::challenge Missing number
Find the missing value from 1 to 6 in {1, 2, 3, 5, 6}.
===
Expected total is n(n+1)/2.
===
int total = 6 * 7 / 2;
for (int x : new int[]{1, 2, 3, 5, 6}) total -= x;
System.out.println(total);
:::

:::challenge Second largest
Find the second largest in {10, 45, 7, 45, 30}.
===
Track the best and second best as you scan.
===
int first = Integer.MIN_VALUE, second = Integer.MIN_VALUE;
for (int x : new int[]{10, 45, 7, 45, 30}) {
    if (x > first) { second = first; first = x; }
    else if (x > second && x < first) second = x;
}
System.out.println(second);
:::
@quiz
Q> What is the output?
| System.out.println(4567 % 10);
+ 7
- 4
- 456
- 67
! The last digit.
Q> What is the output?
| System.out.println(4567 / 10);
+ 456
- 456.7
- 457
- 7
! Integer division drops the last digit.
Q> What is the output?
| int n = 111, s = 0;
| while (n > 0) { s += n % 10; n /= 10; }
| System.out.println(s);
+ 3
- 111
- 1
- 0
! 1+1+1.
Q Which is a prime number?
+ 29
- 27
- 39
- 49
! The others have extra factors.
Q GCD of 15 and 20?
+ 5
- 60
- 15
- 1
! 5 divides both.
Q LCM of 4 and 6?
+ 12
- 24
- 2
- 10
! 12 is the smallest common multiple.
Q> What is the output?
| int f = 1;
| for (int i = 1; i <= 5; i++) f *= i;
| System.out.println(f);
+ 120
- 15
- 24
- 720
! 5 factorial.
Q Why use long for large factorials?
+ int overflows beyond 12!
- long is faster
- int cannot multiply
- long prints better
! 13! exceeds the int limit.
Q Which number reads the same reversed?
+ 12321
- 12345
- 1231
- 100
! A palindrome.
Q What comes next: 2, 6, 12, 20, 30?
+ 42
- 40
- 36
- 44
! Differences are 4, 6, 8, 10, then 12.
`);
