addDsa({
  id: 'two-pointers', icon: '👆', title: 'Two Pointers',
  blurb: 'Use two markers that walk through the data, instead of two nested loops. A huge speed-up for sorted data and for in-place edits.',
  problems: [
    {
      n: 125, slug: 'valid-palindrome', title: 'Valid Palindrome', diff: 'Easy',
      ask: 'Ignoring punctuation, spaces and capital letters, does the text read the same forwards and backwards?',
      example: '"A man, a plan, a canal: Panama"  →  true',
      hint: 'Put one finger at each end and walk them towards each other. What do you do when a finger lands on a comma?',
      concept: 'Two pointers moving inwards from both ends. This is the simplest form of the technique.',
      trick: 'Skip anything that is not a letter or digit on each side, compare the two characters in lower case, then move both pointers in. You never build a cleaned-up copy of the string.',
      time: 'O(n)', space: 'O(1)',
      java: String.raw`class Solution {
    public boolean isPalindrome(String s) {
        int l = 0, r = s.length() - 1;
        while (l < r) {
            while (l < r && !Character.isLetterOrDigit(s.charAt(l))) l++;
            while (l < r && !Character.isLetterOrDigit(s.charAt(r))) r--;
            if (Character.toLowerCase(s.charAt(l)) != Character.toLowerCase(s.charAt(r))) return false;
            l++;
            r--;
        }
        return true;
    }
}`,
      test: String.raw`Solution s = new Solution();
check(s.isPalindrome("A man, a plan, a canal: Panama"), "a");
check(!s.isPalindrome("race a car"), "b");
check(s.isPalindrome(" "), "c");`
    },
    {
      n: 344, slug: 'reverse-string', title: 'Reverse String', diff: 'Easy',
      ask: 'Reverse an array of characters in place, using no extra array.',
      example: '["h","e","l","l","o"]  →  ["o","l","l","e","h"]',
      hint: 'Which two positions should swap first?',
      concept: 'Swapping from both ends towards the middle: an in-place algorithm that needs only O(1) extra memory.',
      trick: 'Swap s[l] and s[r], move l up and r down, and stop when they meet. Each swap fixes two positions at once.',
      time: 'O(n)', space: 'O(1)',
      java: String.raw`class Solution {
    public void reverseString(char[] s) {
        int l = 0, r = s.length - 1;
        while (l < r) {
            char tmp = s[l];
            s[l++] = s[r];
            s[r--] = tmp;
        }
    }
}`,
      test: String.raw`Solution s = new Solution();
char[] a = "hello".toCharArray();
s.reverseString(a);
check(new String(a).equals("olleh"), "hello");
char[] b = "Hannah".toCharArray();
s.reverseString(b);
check(new String(b).equals("hannaH"), "Hannah");`
    },
    {
      n: 167, slug: 'two-sum-ii-input-array-is-sorted', title: 'Two Sum II - Input Array Is Sorted', diff: 'Medium',
      ask: 'The array is already sorted. Find two numbers that add to the target and return their positions, counting from 1.',
      example: '[2, 7, 11, 15], target 9  →  [1, 2]',
      hint: 'If the sum is too big, which end should move? If it is too small?',
      concept: 'Sorted order lets you make a decision at every step. Two pointers replace the HashMap and use no extra memory.',
      trick: 'Start at both ends. Sum too small: move the left pointer right (a bigger number). Sum too big: move the right pointer left. One of them always makes progress.',
      time: 'O(n)', space: 'O(1)',
      java: String.raw`class Solution {
    public int[] twoSum(int[] numbers, int target) {
        int l = 0, r = numbers.length - 1;
        while (l < r) {
            int sum = numbers[l] + numbers[r];
            if (sum == target) return new int[]{l + 1, r + 1};
            if (sum < target) l++;
            else r--;
        }
        return new int[0];
    }
}`,
      test: String.raw`Solution s = new Solution();
check(Arrays.equals(s.twoSum(new int[]{2, 7, 11, 15}, 9), new int[]{1, 2}), "a");
check(Arrays.equals(s.twoSum(new int[]{2, 3, 4}, 6), new int[]{1, 3}), "b");
check(Arrays.equals(s.twoSum(new int[]{-1, 0}, -1), new int[]{1, 2}), "c");`
    },
    {
      n: 15, slug: '3sum', title: '3Sum', diff: 'Medium',
      ask: 'Find every different triple of numbers in the array that adds up to zero.',
      example: '[-1, 0, 1, 2, -1, -4]  →  [[-1, -1, 2], [-1, 0, 1]]',
      hint: 'Fix one number. What is left is a Two Sum problem on a sorted array.',
      concept: 'Sort first, then reduce a three-number problem to many two-number problems. Sorting also makes duplicates sit next to each other.',
      trick: 'For each first number, run the two-pointer search on the rest. After a match, move past equal values on the left, and skip a first number that equals the previous one. That avoids duplicate triples.',
      time: 'O(n²)', space: 'O(1) extra (ignoring the sort and the answer)',
      java: String.raw`class Solution {
    public List<List<Integer>> threeSum(int[] nums) {
        Arrays.sort(nums);
        List<List<Integer>> res = new ArrayList<>();
        for (int i = 0; i < nums.length - 2; i++) {
            if (nums[i] > 0) break;                          // all later numbers are positive
            if (i > 0 && nums[i] == nums[i - 1]) continue;   // same first number as before
            int l = i + 1, r = nums.length - 1;
            while (l < r) {
                int sum = nums[i] + nums[l] + nums[r];
                if (sum < 0) l++;
                else if (sum > 0) r--;
                else {
                    res.add(Arrays.asList(nums[i], nums[l], nums[r]));
                    l++;
                    r--;
                    while (l < r && nums[l] == nums[l - 1]) l++;
                }
            }
        }
        return res;
    }
}`,
      test: String.raw`Solution s = new Solution();
check(s.threeSum(new int[]{-1, 0, 1, 2, -1, -4}).toString().equals("[[-1, -1, 2], [-1, 0, 1]]"), "a");
check(s.threeSum(new int[]{0, 1, 1}).toString().equals("[]"), "b");
check(s.threeSum(new int[]{0, 0, 0}).toString().equals("[[0, 0, 0]]"), "c");`
    },
    {
      n: 11, slug: 'container-with-most-water', title: 'Container With Most Water', diff: 'Medium',
      ask: 'Vertical lines have different heights. Pick two of them to hold as much water as possible.',
      example: '[1, 8, 6, 2, 5, 4, 8, 3, 7]  →  49',
      hint: 'The water level is set by the shorter line. Which line is worth moving?',
      concept: 'A greedy two-pointer argument: start with the widest container, then only try to improve the height.',
      trick: 'Area = min(height) x width. Moving the taller line can only make things worse (width shrinks and the shorter line still limits you), so always move the shorter line inwards.',
      time: 'O(n)', space: 'O(1)',
      java: String.raw`class Solution {
    public int maxArea(int[] height) {
        int l = 0, r = height.length - 1, best = 0;
        while (l < r) {
            best = Math.max(best, Math.min(height[l], height[r]) * (r - l));
            if (height[l] < height[r]) l++;
            else r--;
        }
        return best;
    }
}`,
      test: String.raw`Solution s = new Solution();
check(s.maxArea(new int[]{1, 8, 6, 2, 5, 4, 8, 3, 7}) == 49, "a");
check(s.maxArea(new int[]{1, 1}) == 1, "b");`
    },
    {
      n: 26, slug: 'remove-duplicates-from-sorted-array', title: 'Remove Duplicates from Sorted Array', diff: 'Easy',
      ask: 'Remove repeated values from a sorted array in place, and return how many different values there are.',
      example: '[0, 0, 1, 1, 1, 2, 2, 3, 3, 4]  →  5   (array starts 0, 1, 2, 3, 4)',
      hint: 'Use a "slow" pointer for where the next new value goes and a "fast" pointer to look ahead.',
      concept: 'Slow and fast pointers: the fast one explores, the slow one builds the answer in the same array.',
      trick: 'Because the array is sorted, a value is new exactly when it differs from the last value you kept. Copy it to the slow position and advance.',
      time: 'O(n)', space: 'O(1)',
      java: String.raw`class Solution {
    public int removeDuplicates(int[] nums) {
        if (nums.length == 0) return 0;
        int slow = 1;
        for (int fast = 1; fast < nums.length; fast++) {
            if (nums[fast] != nums[slow - 1]) nums[slow++] = nums[fast];
        }
        return slow;
    }
}`,
      test: String.raw`Solution s = new Solution();
int[] a = {0, 0, 1, 1, 1, 2, 2, 3, 3, 4};
int k = s.removeDuplicates(a);
check(k == 5, "count");
check(Arrays.equals(Arrays.copyOf(a, k), new int[]{0, 1, 2, 3, 4}), "values");
check(s.removeDuplicates(new int[]{1, 1, 2}) == 2, "b");`
    },
    {
      n: 75, slug: 'sort-colors', title: 'Sort Colors', diff: 'Medium',
      ask: 'An array contains only 0s, 1s and 2s. Sort it in place in a single pass.',
      example: '[2, 0, 2, 1, 1, 0]  →  [0, 0, 1, 1, 2, 2]',
      hint: 'Imagine three zones: zeros on the left, twos on the right, and the unknown in the middle.',
      concept: 'The Dutch National Flag algorithm: three pointers partition the array into zones in one pass.',
      trick: 'Keep lo (end of the zeros), hi (start of the twos) and mid (the scanner). A 0 swaps to the left zone, a 2 swaps to the right zone, a 1 stays. Do not advance mid after swapping with hi, because the swapped-in value is still unchecked.',
      time: 'O(n)', space: 'O(1)',
      java: String.raw`class Solution {
    public void sortColors(int[] nums) {
        int lo = 0, mid = 0, hi = nums.length - 1;
        while (mid <= hi) {
            if (nums[mid] == 0) swap(nums, lo++, mid++);
            else if (nums[mid] == 1) mid++;
            else swap(nums, mid, hi--);
        }
    }

    private void swap(int[] a, int i, int j) {
        int t = a[i];
        a[i] = a[j];
        a[j] = t;
    }
}`,
      test: String.raw`Solution s = new Solution();
int[] a = {2, 0, 2, 1, 1, 0};
s.sortColors(a);
check(Arrays.equals(a, new int[]{0, 0, 1, 1, 2, 2}), "a");
int[] b = {2, 0, 1};
s.sortColors(b);
check(Arrays.equals(b, new int[]{0, 1, 2}), "b");`
    },
    {
      n: 42, slug: 'trapping-rain-water', title: 'Trapping Rain Water', diff: 'Hard',
      ask: 'Bars of different heights stand side by side. After it rains, how much water is trapped between them?',
      example: '[0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]  →  6',
      hint: 'The water above one bar depends on the tallest bar to its left and the tallest bar to its right.',
      concept: 'Water above a bar = min(tallest on the left, tallest on the right) - the bar itself. Two pointers let you track both maximums at once.',
      trick: 'Move the pointer on the shorter side. That side\'s limit is already known to be its own running maximum, because the other side is at least as tall. Add the difference between that maximum and the current bar.',
      time: 'O(n)', space: 'O(1)',
      java: String.raw`class Solution {
    public int trap(int[] height) {
        int l = 0, r = height.length - 1;
        int leftMax = 0, rightMax = 0, water = 0;
        while (l < r) {
            if (height[l] < height[r]) {
                if (height[l] >= leftMax) leftMax = height[l];
                else water += leftMax - height[l];
                l++;
            } else {
                if (height[r] >= rightMax) rightMax = height[r];
                else water += rightMax - height[r];
                r--;
            }
        }
        return water;
    }
}`,
      test: String.raw`Solution s = new Solution();
check(s.trap(new int[]{0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1}) == 6, "a");
check(s.trap(new int[]{4, 2, 0, 3, 2, 5}) == 9, "b");
check(s.trap(new int[]{1, 2, 3}) == 0, "c");`
    }
  ]
});
