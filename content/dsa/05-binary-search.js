addDsa({
  id: 'binary-search', icon: '🔍', title: 'Binary Search',
  blurb: 'Halve the search space at every step. Finding one item among a million takes about 20 steps instead of a million.',
  problems: [
    {
      n: 704, slug: 'binary-search', title: 'Binary Search', diff: 'Easy',
      ask: 'Find a target in a sorted array and return its position, or -1 if it is missing.',
      example: '[-1, 0, 3, 5, 9, 12], target 9  →  4',
      hint: 'Look at the middle item. Which half can you throw away?',
      concept: 'Binary search needs sorted data. Compare with the middle and discard half of the remaining items every time, so the time is O(log n).',
      trick: 'Compute mid as lo + (hi - lo) / 2, not (lo + hi) / 2. The second form can overflow for huge indexes.',
      time: 'O(log n)', space: 'O(1)',
      java: String.raw`class Solution {
    public int search(int[] nums, int target) {
        int lo = 0, hi = nums.length - 1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (nums[mid] == target) return mid;
            if (nums[mid] < target) lo = mid + 1;
            else hi = mid - 1;
        }
        return -1;
    }
}`,
      test: String.raw`Solution s = new Solution();
check(s.search(new int[]{-1, 0, 3, 5, 9, 12}, 9) == 4, "a");
check(s.search(new int[]{-1, 0, 3, 5, 9, 12}, 2) == -1, "b");
check(s.search(new int[]{5}, 5) == 0, "c");`
    },
    {
      n: 35, slug: 'search-insert-position', title: 'Search Insert Position', diff: 'Easy',
      ask: 'In a sorted array, return the position of the target, or the position where it would be inserted to keep the order.',
      example: '[1, 3, 5, 6], target 2  →  1',
      hint: 'You want the first position whose value is not smaller than the target.',
      concept: 'The "lower bound" form of binary search: find the first position that satisfies a condition. This version is the base of many harder problems.',
      trick: 'Use hi = length (one past the end) and a loop while (lo < hi). If nums[mid] < target, the answer is to the right (lo = mid + 1). Otherwise mid could be the answer (hi = mid).',
      time: 'O(log n)', space: 'O(1)',
      java: String.raw`class Solution {
    public int searchInsert(int[] nums, int target) {
        int lo = 0, hi = nums.length;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (nums[mid] < target) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }
}`,
      test: String.raw`Solution s = new Solution();
int[] a = {1, 3, 5, 6};
check(s.searchInsert(a, 5) == 2, "a");
check(s.searchInsert(a, 2) == 1, "b");
check(s.searchInsert(a, 7) == 4, "c");
check(s.searchInsert(a, 0) == 0, "d");`
    },
    {
      n: 69, slug: 'sqrtx', title: 'Sqrt(x)', diff: 'Easy',
      ask: 'Find the whole-number part of the square root of x without using a built-in square root.',
      example: '8  →  2',
      hint: 'You are searching for the biggest number whose square is not more than x.',
      concept: 'Binary search on the answer. You do not search an array, you search the range of possible answers.',
      trick: 'Test mid * mid <= x as mid <= x / mid to avoid overflow. When the test passes, mid could be the answer so keep it (lo = mid). Use the upper middle, (hi - lo + 1) / 2, so the loop cannot get stuck.',
      time: 'O(log x)', space: 'O(1)',
      java: String.raw`class Solution {
    public int mySqrt(int x) {
        int lo = 0, hi = x;
        while (lo < hi) {
            int mid = lo + (hi - lo + 1) / 2;       // upper middle
            if (mid <= x / mid) lo = mid;           // mid * mid <= x, without overflow
            else hi = mid - 1;
        }
        return lo;
    }
}`,
      test: String.raw`Solution s = new Solution();
check(s.mySqrt(4) == 2, "4");
check(s.mySqrt(8) == 2, "8");
check(s.mySqrt(0) == 0, "0");
check(s.mySqrt(1) == 1, "1");
check(s.mySqrt(2147395599) == 46339, "big");`
    },
    {
      n: 34, slug: 'find-first-and-last-position-of-element-in-sorted-array', title: 'Find First and Last Position of Element in Sorted Array', diff: 'Medium',
      ask: 'In a sorted array with repeats, find where the target starts and where it ends, in O(log n).',
      example: '[5, 7, 7, 8, 8, 10], target 8  →  [3, 4]',
      hint: 'The first position of 8 and the first position of 9 are neighbours of the run of 8s.',
      concept: 'Reuse one lower-bound search twice. The end of a run is "where the next value starts" minus one.',
      trick: 'first = lowerBound(target). If it does not point at the target, the answer is [-1, -1]. Otherwise the last position is lowerBound(target + 1) - 1.',
      time: 'O(log n)', space: 'O(1)',
      java: String.raw`class Solution {
    public int[] searchRange(int[] nums, int target) {
        int first = lowerBound(nums, target);
        if (first == nums.length || nums[first] != target) return new int[]{-1, -1};
        return new int[]{first, lowerBound(nums, target + 1) - 1};
    }

    // first index whose value is >= t
    private int lowerBound(int[] a, int t) {
        int lo = 0, hi = a.length;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (a[mid] < t) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }
}`,
      test: String.raw`Solution s = new Solution();
check(Arrays.equals(s.searchRange(new int[]{5, 7, 7, 8, 8, 10}, 8), new int[]{3, 4}), "a");
check(Arrays.equals(s.searchRange(new int[]{5, 7, 7, 8, 8, 10}, 6), new int[]{-1, -1}), "b");
check(Arrays.equals(s.searchRange(new int[]{}, 0), new int[]{-1, -1}), "c");
check(Arrays.equals(s.searchRange(new int[]{2, 2}, 2), new int[]{0, 1}), "d");`
    },
    {
      n: 74, slug: 'search-a-2d-matrix', title: 'Search a 2D Matrix', diff: 'Medium',
      ask: 'Each row of a grid is sorted, and each row starts higher than the previous row ended. Is the target in the grid?',
      example: '[[1,3,5,7],[10,11,16,20],[23,30,34,60]], target 3  →  true',
      hint: 'If you read the grid row after row, what does the whole thing look like?',
      concept: 'Treat a 2D grid as one long sorted array and convert the flat index back to a row and a column.',
      trick: 'For flat index k in a grid with n columns, the row is k / n and the column is k % n. Then run an ordinary binary search from 0 to rows x columns - 1.',
      time: 'O(log(m * n))', space: 'O(1)',
      java: String.raw`class Solution {
    public boolean searchMatrix(int[][] matrix, int target) {
        int m = matrix.length, n = matrix[0].length;
        int lo = 0, hi = m * n - 1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            int value = matrix[mid / n][mid % n];
            if (value == target) return true;
            if (value < target) lo = mid + 1;
            else hi = mid - 1;
        }
        return false;
    }
}`,
      test: String.raw`Solution s = new Solution();
int[][] g = {{1, 3, 5, 7}, {10, 11, 16, 20}, {23, 30, 34, 60}};
check(s.searchMatrix(g, 3), "a");
check(!s.searchMatrix(g, 13), "b");
check(s.searchMatrix(g, 60), "c");
check(s.searchMatrix(new int[][]{{1}}, 1), "d");`
    },
    {
      n: 153, slug: 'find-minimum-in-rotated-sorted-array', title: 'Find Minimum in Rotated Sorted Array', diff: 'Medium',
      ask: 'A sorted array was rotated (for example 0 1 2 4 5 6 7 became 4 5 6 7 0 1 2). Find the smallest value in O(log n).',
      example: '[3, 4, 5, 1, 2]  →  1',
      hint: 'Compare the middle with the last item. Which side is "broken"?',
      concept: 'Binary search does not need a perfectly sorted array. It only needs a way to tell which half contains the answer.',
      trick: 'If nums[mid] > nums[hi], the drop (the minimum) is to the right of mid, so lo = mid + 1. Otherwise the minimum is at mid or to its left, so hi = mid.',
      time: 'O(log n)', space: 'O(1)',
      java: String.raw`class Solution {
    public int findMin(int[] nums) {
        int lo = 0, hi = nums.length - 1;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (nums[mid] > nums[hi]) lo = mid + 1;   // the drop is on the right
            else hi = mid;
        }
        return nums[lo];
    }
}`,
      test: String.raw`Solution s = new Solution();
check(s.findMin(new int[]{3, 4, 5, 1, 2}) == 1, "a");
check(s.findMin(new int[]{4, 5, 6, 7, 0, 1, 2}) == 0, "b");
check(s.findMin(new int[]{11, 13, 15, 17}) == 11, "c");
check(s.findMin(new int[]{2, 1}) == 1, "d");`
    },
    {
      n: 33, slug: 'search-in-rotated-sorted-array', title: 'Search in Rotated Sorted Array', diff: 'Medium',
      ask: 'The same kind of rotated sorted array. Find a target value and return its position, in O(log n).',
      example: '[4, 5, 6, 7, 0, 1, 2], target 0  →  4',
      hint: 'At any moment, at least one half around mid is properly sorted. Can you tell if the target is inside it?',
      concept: 'Decide which half is sorted, then check whether the target lies in that sorted half. If it does, search there. If not, search the other half.',
      trick: 'If nums[lo] <= nums[mid], the left half is sorted. Test lo <= target < mid to keep it, otherwise go right. Mirror that logic when the right half is the sorted one.',
      time: 'O(log n)', space: 'O(1)',
      java: String.raw`class Solution {
    public int search(int[] nums, int target) {
        int lo = 0, hi = nums.length - 1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (nums[mid] == target) return mid;
            if (nums[lo] <= nums[mid]) {                       // left half is sorted
                if (nums[lo] <= target && target < nums[mid]) hi = mid - 1;
                else lo = mid + 1;
            } else {                                           // right half is sorted
                if (nums[mid] < target && target <= nums[hi]) lo = mid + 1;
                else hi = mid - 1;
            }
        }
        return -1;
    }
}`,
      test: String.raw`Solution s = new Solution();
int[] a = {4, 5, 6, 7, 0, 1, 2};
check(s.search(a, 0) == 4, "a");
check(s.search(a, 3) == -1, "b");
check(s.search(a, 4) == 0, "c");
check(s.search(a, 2) == 6, "d");
check(s.search(new int[]{1}, 0) == -1, "e");
check(s.search(new int[]{3, 1}, 1) == 1, "f");`
    },
    {
      n: 875, slug: 'koko-eating-bananas', title: 'Koko Eating Bananas', diff: 'Medium',
      ask: 'Koko eats bananas from piles at a steady speed, one pile per hour. What is the slowest speed that still finishes within h hours?',
      example: 'piles [3, 6, 7, 11], h = 8  →  4',
      hint: 'If a speed works, does any faster speed work too?',
      concept: 'Binary search on the answer: when "works" turns from false to true at some point, you can search for that point.',
      trick: 'Search speeds from 1 to the biggest pile. For a speed k, the hours needed are the sum of ceil(pile / k), written safely as (pile - 1) / k + 1. If that fits in h, try slower. Otherwise go faster.',
      time: 'O(n log m) for n piles and biggest pile m', space: 'O(1)',
      java: String.raw`class Solution {
    public int minEatingSpeed(int[] piles, int h) {
        int lo = 1, hi = 0;
        for (int p : piles) hi = Math.max(hi, p);
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            long hours = 0;
            for (int p : piles) hours += (p - 1) / mid + 1;   // ceil(p / mid)
            if (hours <= h) hi = mid;                          // fast enough, try slower
            else lo = mid + 1;
        }
        return lo;
    }
}`,
      test: String.raw`Solution s = new Solution();
check(s.minEatingSpeed(new int[]{3, 6, 7, 11}, 8) == 4, "a");
check(s.minEatingSpeed(new int[]{30, 11, 23, 4, 20}, 5) == 30, "b");
check(s.minEatingSpeed(new int[]{30, 11, 23, 4, 20}, 6) == 23, "c");
check(s.minEatingSpeed(new int[]{1000000000}, 2) == 500000000, "d");`
    }
  ]
});
