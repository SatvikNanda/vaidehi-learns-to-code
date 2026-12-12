addDsa({
  id: 'warmup', icon: '🌱', title: 'Warm-up: Maths & Basics',
  blurb: 'Loops, remainders and simple maths. No fancy structures yet. Win these first and the rest feels easier.',
  problems: [
    {
      n: 412, slug: 'fizz-buzz', title: 'Fizz Buzz', diff: 'Easy',
      ask: 'List the numbers 1 to n as text, but multiples of 3 become "Fizz", multiples of 5 become "Buzz", and multiples of both become "FizzBuzz".',
      example: 'n = 5  →  1, 2, Fizz, 4, Buzz',
      hint: 'Which check must come first so that 15 does not stop at just "Fizz"?',
      concept: 'The remainder operator % tells you whether one number divides another evenly: i % 3 == 0 means "i is a multiple of 3". A loop plus a few conditions is all you need.',
      trick: 'Build the word piece by piece: add "Fizz" if i % 3 == 0, then add "Buzz" if i % 5 == 0. If the word is still empty, use the number. The "both" case then happens by itself.',
      time: 'O(n)', space: 'O(1) extra (the answer list itself is O(n))',
      java: String.raw`class Solution {
    public List<String> fizzBuzz(int n) {
        List<String> out = new ArrayList<>();
        for (int i = 1; i <= n; i++) {
            String word = "";
            if (i % 3 == 0) word += "Fizz";
            if (i % 5 == 0) word += "Buzz";
            out.add(word.isEmpty() ? String.valueOf(i) : word);
        }
        return out;
    }
}`,
      test: String.raw`Solution s = new Solution();
check(s.fizzBuzz(5).toString().equals("[1, 2, Fizz, 4, Buzz]"), "n=5");
check(s.fizzBuzz(15).get(14).equals("FizzBuzz"), "n=15");
check(s.fizzBuzz(1).toString().equals("[1]"), "n=1");`
    },
    {
      n: 9, slug: 'palindrome-number', title: 'Palindrome Number', diff: 'Easy',
      ask: 'Is a whole number the same when read backwards? (-121 is not, because of the minus sign.)',
      example: '121  →  true      10  →  false',
      hint: 'You can peel digits off the end with % 10 and / 10. Do you really need to reverse the whole number?',
      concept: 'Digit tricks: x % 10 gives the last digit and x / 10 removes it. Reversing a number this way is a core maths pattern.',
      trick: 'Reverse only the second half of the digits. When the reversed half grows to be at least as big as what is left, you have reached the middle, and the two halves are compared. This also avoids overflow.',
      time: 'O(log n)', space: 'O(1)',
      java: String.raw`class Solution {
    public boolean isPalindrome(int x) {
        if (x < 0 || (x % 10 == 0 && x != 0)) return false;
        int rev = 0;
        while (x > rev) {
            rev = rev * 10 + x % 10;
            x /= 10;
        }
        return x == rev || x == rev / 10;   // even or odd digit count
    }
}`,
      test: String.raw`Solution s = new Solution();
check(s.isPalindrome(121), "121");
check(!s.isPalindrome(-121), "-121");
check(!s.isPalindrome(10), "10");
check(s.isPalindrome(0), "0");
check(s.isPalindrome(1221), "1221");
check(s.isPalindrome(12321), "12321");`
    },
    {
      n: 66, slug: 'plus-one', title: 'Plus One', diff: 'Easy',
      ask: 'A big number is stored as an array of digits. Add one to it.',
      example: '[1, 2, 9]  →  [1, 3, 0]      [9, 9]  →  [1, 0, 0]',
      hint: 'Think of adding 1 on paper. When does a "carry" happen, and when can you stop early?',
      concept: 'Simulating school-style addition with a carry. Arrays let you handle numbers too big for an int.',
      trick: 'Walk from the right. A digit below 9 just becomes one bigger and you are done. A 9 turns into 0 and the carry moves left. If every digit was 9, the answer is 1 followed by zeros.',
      time: 'O(n)', space: 'O(1) extra (O(n) only when every digit is 9)',
      java: String.raw`class Solution {
    public int[] plusOne(int[] digits) {
        for (int i = digits.length - 1; i >= 0; i--) {
            if (digits[i] < 9) {
                digits[i]++;
                return digits;
            }
            digits[i] = 0;
        }
        int[] bigger = new int[digits.length + 1];
        bigger[0] = 1;
        return bigger;
    }
}`,
      test: String.raw`Solution s = new Solution();
check(Arrays.equals(s.plusOne(new int[]{1, 2, 3}), new int[]{1, 2, 4}), "123");
check(Arrays.equals(s.plusOne(new int[]{9, 9}), new int[]{1, 0, 0}), "99");
check(Arrays.equals(s.plusOne(new int[]{4, 9, 9}), new int[]{5, 0, 0}), "499");`
    },
    {
      n: 268, slug: 'missing-number', title: 'Missing Number', diff: 'Easy',
      ask: 'An array holds n different numbers taken from 0 to n. Exactly one number is missing. Find it.',
      example: '[3, 0, 1]  →  2',
      hint: 'What would the total of 0..n be if nothing were missing?',
      concept: 'Gauss\'s formula: 1 + 2 + ... + n = n(n+1)/2. Comparing an expected value with an actual value finds what is different.',
      trick: 'Expected sum minus actual sum is exactly the missing number. (A bonus trick: XOR every index and every value; pairs cancel and the missing number is left.)',
      time: 'O(n)', space: 'O(1)',
      java: String.raw`class Solution {
    public int missingNumber(int[] nums) {
        int n = nums.length;
        int expected = n * (n + 1) / 2;
        int actual = 0;
        for (int x : nums) actual += x;
        return expected - actual;
    }
}`,
      test: String.raw`Solution s = new Solution();
check(s.missingNumber(new int[]{3, 0, 1}) == 2, "a");
check(s.missingNumber(new int[]{0, 1}) == 2, "b");
check(s.missingNumber(new int[]{9, 6, 4, 2, 3, 5, 7, 0, 1}) == 8, "c");`
    },
    {
      n: 13, slug: 'roman-to-integer', title: 'Roman to Integer', diff: 'Easy',
      ask: 'Convert a Roman numeral such as "MCMXCIV" into a normal number.',
      example: '"LVIII"  →  58      "MCMXCIV"  →  1994',
      hint: 'In "IV" a small symbol comes before a bigger one. What does that mean for the value?',
      concept: 'A lookup table (Map) turns symbols into numbers. Looking one step ahead lets you decide what to do with the current item.',
      trick: 'If a symbol is smaller than the one after it, subtract it. Otherwise add it. So IV = -1 + 5 = 4.',
      time: 'O(n)', space: 'O(1)',
      java: String.raw`class Solution {
    public int romanToInt(String s) {
        Map<Character, Integer> v = Map.of(
            'I', 1, 'V', 5, 'X', 10, 'L', 50, 'C', 100, 'D', 500, 'M', 1000);
        int total = 0;
        for (int i = 0; i < s.length(); i++) {
            int cur = v.get(s.charAt(i));
            if (i + 1 < s.length() && cur < v.get(s.charAt(i + 1))) total -= cur;
            else total += cur;
        }
        return total;
    }
}`,
      test: String.raw`Solution s = new Solution();
check(s.romanToInt("III") == 3, "III");
check(s.romanToInt("LVIII") == 58, "LVIII");
check(s.romanToInt("MCMXCIV") == 1994, "MCMXCIV");`
    },
    {
      n: 202, slug: 'happy-number', title: 'Happy Number', diff: 'Easy',
      ask: 'Replace a number by the sum of the squares of its digits, again and again. Does it reach 1, or does it loop forever?',
      example: '19  →  82  →  68  →  100  →  1   (happy)',
      hint: 'If a value shows up a second time, what does that tell you about the future?',
      concept: 'Detecting a cycle. A HashSet remembers what you have already seen, so a repeat means you are going round in circles.',
      trick: 'Keep a set of seen numbers. Stop when you reach 1 (happy) or when add() fails because the number is already in the set (a loop). Floyd\'s slow and fast pointers do the same with no extra memory.',
      time: 'O(log n)', space: 'O(log n)',
      java: String.raw`class Solution {
    public boolean isHappy(int n) {
        Set<Integer> seen = new HashSet<>();
        while (n != 1 && seen.add(n)) n = next(n);
        return n == 1;
    }

    private int next(int n) {
        int sum = 0;
        while (n > 0) {
            int d = n % 10;
            sum += d * d;
            n /= 10;
        }
        return sum;
    }
}`,
      test: String.raw`Solution s = new Solution();
check(s.isHappy(19), "19");
check(!s.isHappy(2), "2");
check(s.isHappy(1), "1");`
    },
    {
      n: 204, slug: 'count-primes', title: 'Count Primes', diff: 'Medium',
      ask: 'How many prime numbers are strictly smaller than n?',
      example: 'n = 10  →  4   (2, 3, 5, 7)',
      hint: 'Checking each number one by one is slow. What if each prime crossed out its own multiples?',
      concept: 'The Sieve of Eratosthenes: a boolean array marks numbers as "crossed out". It is one of the oldest algorithms and still one of the best for primes.',
      trick: 'For each prime i, start crossing out at i * i (smaller multiples were already crossed out by smaller primes) and step by i. Use long for i * i so it cannot overflow.',
      time: 'O(n log log n)', space: 'O(n)',
      java: String.raw`class Solution {
    public int countPrimes(int n) {
        if (n < 3) return 0;
        boolean[] composite = new boolean[n];
        int count = 0;
        for (int i = 2; i < n; i++) {
            if (composite[i]) continue;
            count++;
            for (long j = (long) i * i; j < n; j += i) composite[(int) j] = true;
        }
        return count;
    }
}`,
      test: String.raw`Solution s = new Solution();
check(s.countPrimes(10) == 4, "10");
check(s.countPrimes(0) == 0, "0");
check(s.countPrimes(1) == 0, "1");
check(s.countPrimes(2) == 0, "2");
check(s.countPrimes(3) == 1, "3");
check(s.countPrimes(100) == 25, "100");`
    },
    {
      n: 50, slug: 'powx-n', title: 'Pow(x, n)', diff: 'Medium',
      ask: 'Compute x raised to the power n, where n can be negative, without multiplying n times.',
      example: '2.0 ^ 10  →  1024.0      2.0 ^ -2  →  0.25',
      hint: 'x^10 = (x^5)^2. What happens to the work if you keep halving the power?',
      concept: 'Fast exponentiation (binary exponentiation): look at the power in binary and square the base at each step.',
      trick: 'If the current bit of n is 1, multiply the result by the base. Then square the base and shift n right by one. Convert n to long first, because -Integer.MIN_VALUE does not fit in an int.',
      time: 'O(log n)', space: 'O(1)',
      java: String.raw`class Solution {
    public double myPow(double x, int n) {
        long e = n;
        if (e < 0) { x = 1 / x; e = -e; }
        double result = 1;
        while (e > 0) {
            if ((e & 1) == 1) result *= x;
            x *= x;
            e >>= 1;
        }
        return result;
    }
}`,
      test: String.raw`Solution s = new Solution();
check(Math.abs(s.myPow(2, 10) - 1024) < 1e-9, "2^10");
check(Math.abs(s.myPow(2.1, 3) - 9.261) < 1e-9, "2.1^3");
check(Math.abs(s.myPow(2, -2) - 0.25) < 1e-9, "2^-2");
check(s.myPow(1, Integer.MIN_VALUE) == 1.0, "min");`
    }
  ]
});
