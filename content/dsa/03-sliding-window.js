addDsa({
  id: 'sliding-window', icon: '🪟', title: 'Sliding Window',
  blurb: 'Look at a "window" of the data and slide it along, adding the new item and removing the old one, instead of recounting everything.',
  problems: [
    {
      n: 643, slug: 'maximum-average-subarray-i', title: 'Maximum Average Subarray I', diff: 'Easy',
      ask: 'Find the contiguous part of length k with the highest average.',
      example: '[1, 12, -5, -6, 50, 3], k = 4  →  12.75',
      hint: 'When the window moves one step, only two numbers change. Do you need to add up all k numbers again?',
      concept: 'A fixed-size sliding window. The running total updates in O(1) per step.',
      trick: 'Add up the first k numbers once. For every step after that, add the new number on the right and subtract the one that just left on the left. Track the best sum and divide by k only at the end.',
      time: 'O(n)', space: 'O(1)',
      java: String.raw`class Solution {
    public double findMaxAverage(int[] nums, int k) {
        long sum = 0;
        for (int i = 0; i < k; i++) sum += nums[i];
        long best = sum;
        for (int i = k; i < nums.length; i++) {
            sum += nums[i] - nums[i - k];
            best = Math.max(best, sum);
        }
        return (double) best / k;
    }
}`,
      test: String.raw`Solution s = new Solution();
check(Math.abs(s.findMaxAverage(new int[]{1, 12, -5, -6, 50, 3}, 4) - 12.75) < 1e-9, "a");
check(s.findMaxAverage(new int[]{5}, 1) == 5.0, "b");`
    },
    {
      n: 3, slug: 'longest-substring-without-repeating-characters', title: 'Longest Substring Without Repeating Characters', diff: 'Medium',
      ask: 'Find the length of the longest piece of the text in which no character repeats.',
      example: '"abcabcbb"  →  3   ("abc")',
      hint: 'When a character repeats, where must the window start from now on?',
      concept: 'A variable-size sliding window: grow it on the right, and shrink it from the left only when the rule is broken.',
      trick: 'Remember the last position of every character. If the current character was last seen inside the window, jump the window start to just after that position. The window never moves backwards.',
      time: 'O(n)', space: 'O(1) (a fixed-size table of characters)',
      java: String.raw`class Solution {
    public int lengthOfLongestSubstring(String s) {
        int[] last = new int[128];
        Arrays.fill(last, -1);
        int best = 0, start = 0;
        for (int i = 0; i < s.length(); i++) {
            char c = s.charAt(i);
            if (last[c] >= start) start = last[c] + 1;   // repeat inside the window
            last[c] = i;
            best = Math.max(best, i - start + 1);
        }
        return best;
    }
}`,
      test: String.raw`Solution s = new Solution();
check(s.lengthOfLongestSubstring("abcabcbb") == 3, "a");
check(s.lengthOfLongestSubstring("bbbbb") == 1, "b");
check(s.lengthOfLongestSubstring("pwwkew") == 3, "c");
check(s.lengthOfLongestSubstring("") == 0, "d");
check(s.lengthOfLongestSubstring("abba") == 2, "e");`
    },
    {
      n: 424, slug: 'longest-repeating-character-replacement', title: 'Longest Repeating Character Replacement', diff: 'Medium',
      ask: 'You may change at most k letters. What is the longest stretch of one repeated letter you can make?',
      example: '"AABABBA", k = 1  →  4',
      hint: 'In a window, which letters would you NOT change?',
      concept: 'A window is valid if (its length - count of its most common letter) <= k, because everything else must be replaced.',
      trick: 'Keep counts of letters in the window and the highest count seen so far. If the window needs more than k replacements, slide it (move the left end by one). The answer is the largest window size reached. The max count never needs to go down.',
      time: 'O(n)', space: 'O(1)',
      java: String.raw`class Solution {
    public int characterReplacement(String s, int k) {
        int[] count = new int[26];
        int left = 0, maxCount = 0, best = 0;
        for (int right = 0; right < s.length(); right++) {
            maxCount = Math.max(maxCount, ++count[s.charAt(right) - 'A']);
            while (right - left + 1 - maxCount > k) {      // too many letters to replace
                count[s.charAt(left) - 'A']--;
                left++;
            }
            best = Math.max(best, right - left + 1);
        }
        return best;
    }
}`,
      test: String.raw`Solution s = new Solution();
check(s.characterReplacement("ABAB", 2) == 4, "a");
check(s.characterReplacement("AABABBA", 1) == 4, "b");
check(s.characterReplacement("A", 0) == 1, "c");`
    },
    {
      n: 567, slug: 'permutation-in-string', title: 'Permutation in String', diff: 'Medium',
      ask: 'Does the second text contain some rearrangement of the first text as one continuous piece?',
      example: '"ab", "eidbaooo"  →  true   ("ba")',
      hint: 'A rearrangement has the same letter counts. What size must the window be?',
      concept: 'Fixed-size window plus letter frequency tables. Comparing two 26-slot arrays is a constant-time check.',
      trick: 'Slide a window of length len(s1) across s2. Add the entering letter, remove the leaving letter, and compare the window counts with the counts of s1.',
      time: 'O(n)', space: 'O(1)',
      java: String.raw`class Solution {
    public boolean checkInclusion(String s1, String s2) {
        int m = s1.length();
        if (m > s2.length()) return false;
        int[] need = new int[26], win = new int[26];
        for (int i = 0; i < m; i++) {
            need[s1.charAt(i) - 'a']++;
            win[s2.charAt(i) - 'a']++;
        }
        if (Arrays.equals(need, win)) return true;
        for (int i = m; i < s2.length(); i++) {
            win[s2.charAt(i) - 'a']++;
            win[s2.charAt(i - m) - 'a']--;
            if (Arrays.equals(need, win)) return true;
        }
        return false;
    }
}`,
      test: String.raw`Solution s = new Solution();
check(s.checkInclusion("ab", "eidbaooo"), "a");
check(!s.checkInclusion("ab", "eidboaoo"), "b");
check(!s.checkInclusion("abc", "ab"), "c");`
    },
    {
      n: 209, slug: 'minimum-size-subarray-sum', title: 'Minimum Size Subarray Sum', diff: 'Medium',
      ask: 'All numbers are positive. Find the shortest contiguous part whose sum is at least the target.',
      example: 'target 7, [2, 3, 1, 2, 4, 3]  →  2   ([4, 3])',
      hint: 'Once the window is big enough, how much of the left side can you throw away?',
      concept: 'A shrinking window. Because all numbers are positive, adding makes the sum bigger and removing makes it smaller, so the window can always be adjusted.',
      trick: 'Grow the right end until the sum reaches the target. Then shrink from the left for as long as the sum stays at or above the target, recording the length each time.',
      time: 'O(n)', space: 'O(1)',
      java: String.raw`class Solution {
    public int minSubArrayLen(int target, int[] nums) {
        int left = 0, sum = 0, best = Integer.MAX_VALUE;
        for (int right = 0; right < nums.length; right++) {
            sum += nums[right];
            while (sum >= target) {
                best = Math.min(best, right - left + 1);
                sum -= nums[left++];
            }
        }
        return best == Integer.MAX_VALUE ? 0 : best;
    }
}`,
      test: String.raw`Solution s = new Solution();
check(s.minSubArrayLen(7, new int[]{2, 3, 1, 2, 4, 3}) == 2, "a");
check(s.minSubArrayLen(4, new int[]{1, 4, 4}) == 1, "b");
check(s.minSubArrayLen(11, new int[]{1, 1, 1, 1, 1, 1, 1, 1}) == 0, "c");`
    },
    {
      n: 239, slug: 'sliding-window-maximum', title: 'Sliding Window Maximum', diff: 'Hard',
      ask: 'For every window of size k, report the largest number in it.',
      example: '[1, 3, -1, -3, 5, 3, 6, 7], k = 3  →  [3, 3, 5, 5, 6, 7]',
      hint: 'Which numbers can never be the maximum again once a bigger number arrives after them?',
      concept: 'A monotonic deque (double-ended queue) that keeps indexes of useful candidates in decreasing order of value.',
      trick: 'For each new number, throw away smaller numbers from the back of the deque, since they can never win. Remove the front if it has slid out of the window. The front is always the maximum.',
      time: 'O(n)', space: 'O(k)',
      java: String.raw`class Solution {
    public int[] maxSlidingWindow(int[] nums, int k) {
        int n = nums.length;
        int[] res = new int[n - k + 1];
        Deque<Integer> dq = new ArrayDeque<>();      // indexes, values decreasing
        for (int i = 0; i < n; i++) {
            if (!dq.isEmpty() && dq.peekFirst() <= i - k) dq.pollFirst();      // left the window
            while (!dq.isEmpty() && nums[dq.peekLast()] < nums[i]) dq.pollLast();
            dq.addLast(i);
            if (i >= k - 1) res[i - k + 1] = nums[dq.peekFirst()];
        }
        return res;
    }
}`,
      test: String.raw`Solution s = new Solution();
check(Arrays.equals(s.maxSlidingWindow(new int[]{1, 3, -1, -3, 5, 3, 6, 7}, 3), new int[]{3, 3, 5, 5, 6, 7}), "a");
check(Arrays.equals(s.maxSlidingWindow(new int[]{1}, 1), new int[]{1}), "b");
check(Arrays.equals(s.maxSlidingWindow(new int[]{9, 8, 7}, 2), new int[]{9, 8}), "c");`
    }
  ]
});
