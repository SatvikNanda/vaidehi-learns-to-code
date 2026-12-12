addDsa({
  id: 'arrays', icon: '🧱', title: 'Arrays & Hashing',
  blurb: 'The most common interview topic. Master looping over arrays and using a HashMap or HashSet to remember things.',
  problems: [
    {
      n: 217, slug: 'contains-duplicate', title: 'Contains Duplicate', diff: 'Easy',
      ask: 'Does any value appear at least twice in the array?',
      example: '[1, 2, 3, 1]  →  true',
      hint: 'What data structure answers "have I seen this before?" instantly?',
      concept: 'A HashSet stores unique items and checks membership in constant time on average.',
      trick: 'set.add(x) returns false when x is already there. That single call both checks and records.',
      time: 'O(n)', space: 'O(n)',
      java: String.raw`class Solution {
    public boolean containsDuplicate(int[] nums) {
        Set<Integer> seen = new HashSet<>();
        for (int x : nums) {
            if (!seen.add(x)) return true;
        }
        return false;
    }
}`,
      test: String.raw`Solution s = new Solution();
check(s.containsDuplicate(new int[]{1, 2, 3, 1}), "dup");
check(!s.containsDuplicate(new int[]{1, 2, 3, 4}), "nodup");`
    },
    {
      n: 242, slug: 'valid-anagram', title: 'Valid Anagram', diff: 'Easy',
      ask: 'Can the letters of one word be rearranged to make the other word?',
      example: '"anagram", "nagaram"  →  true',
      hint: 'Two words are anagrams if every letter appears the same number of times.',
      concept: 'Frequency counting. For lowercase letters, an int[26] is faster and simpler than a HashMap.',
      trick: 'Add 1 for each letter of the first word and subtract 1 for each letter of the second. If anything is not zero at the end, they differ.',
      time: 'O(n)', space: 'O(1)',
      java: String.raw`class Solution {
    public boolean isAnagram(String s, String t) {
        if (s.length() != t.length()) return false;
        int[] count = new int[26];
        for (int i = 0; i < s.length(); i++) {
            count[s.charAt(i) - 'a']++;
            count[t.charAt(i) - 'a']--;
        }
        for (int c : count) if (c != 0) return false;
        return true;
    }
}`,
      test: String.raw`Solution s = new Solution();
check(s.isAnagram("anagram", "nagaram"), "yes");
check(!s.isAnagram("rat", "car"), "no");
check(!s.isAnagram("a", "ab"), "len");`
    },
    {
      n: 1, slug: 'two-sum', title: 'Two Sum', diff: 'Easy',
      ask: 'Find the positions of two numbers that add up to a target.',
      example: '[2, 7, 11, 15], target 9  →  [0, 1]',
      hint: 'For each number, what other number would complete the target? Have you already seen it?',
      concept: 'Trade memory for speed. A HashMap from value to index lets you look up the "partner" in one step instead of scanning the array again.',
      trick: 'For each x, check whether (target - x) is already in the map. If yes, you found the pair. If not, store x and move on.',
      time: 'O(n)', space: 'O(n)',
      java: String.raw`class Solution {
    public int[] twoSum(int[] nums, int target) {
        Map<Integer, Integer> seen = new HashMap<>();   // value -> index
        for (int i = 0; i < nums.length; i++) {
            Integer j = seen.get(target - nums[i]);
            if (j != null) return new int[]{j, i};
            seen.put(nums[i], i);
        }
        return new int[0];
    }
}`,
      test: String.raw`Solution s = new Solution();
check(Arrays.equals(s.twoSum(new int[]{2, 7, 11, 15}, 9), new int[]{0, 1}), "a");
check(Arrays.equals(s.twoSum(new int[]{3, 2, 4}, 6), new int[]{1, 2}), "b");
check(Arrays.equals(s.twoSum(new int[]{3, 3}, 6), new int[]{0, 1}), "c");`
    },
    {
      n: 49, slug: 'group-anagrams', title: 'Group Anagrams', diff: 'Medium',
      ask: 'Put words that are anagrams of each other into the same group.',
      example: '["eat","tea","tan","ate","nat","bat"]  →  [["eat","tea","ate"],["tan","nat"],["bat"]]',
      hint: 'What do "eat", "tea" and "ate" have in common if you sort their letters?',
      concept: 'Use a canonical form as a HashMap key. Words that mean "the same thing" get the same key.',
      trick: 'Sort the letters of each word. "eat", "tea", "ate" all become "aet", so they land in the same list.',
      time: 'O(n * k log k) for n words of length k', space: 'O(n * k)',
      java: String.raw`class Solution {
    public List<List<String>> groupAnagrams(String[] strs) {
        Map<String, List<String>> groups = new HashMap<>();
        for (String w : strs) {
            char[] letters = w.toCharArray();
            Arrays.sort(letters);
            groups.computeIfAbsent(new String(letters), k -> new ArrayList<>()).add(w);
        }
        return new ArrayList<>(groups.values());
    }
}`,
      test: String.raw`Solution s = new Solution();
List<List<String>> r = s.groupAnagrams(new String[]{"eat", "tea", "tan", "ate", "nat", "bat"});
List<String> flat = new ArrayList<>();
for (List<String> g : r) { Collections.sort(g); flat.add(g.toString()); }
Collections.sort(flat);
check(flat.toString().equals("[[ate, eat, tea], [bat], [nat, tan]]"), "groups");`
    },
    {
      n: 347, slug: 'top-k-frequent-elements', title: 'Top K Frequent Elements', diff: 'Medium',
      ask: 'Return the k values that appear most often.',
      example: '[1,1,1,2,2,3], k = 2  →  [1, 2]',
      hint: 'Count first. Then how can you pick the biggest counts without sorting everything?',
      concept: 'Frequency map plus bucket sort. A count can never be larger than the array length, so counts can be used as bucket indexes.',
      trick: 'Make buckets where bucket[f] holds the numbers that appear exactly f times. Walk the buckets from the highest frequency down and collect k numbers. That is O(n), better than sorting.',
      time: 'O(n)', space: 'O(n)',
      java: String.raw`class Solution {
    public int[] topKFrequent(int[] nums, int k) {
        Map<Integer, Integer> count = new HashMap<>();
        for (int x : nums) count.merge(x, 1, Integer::sum);

        List<List<Integer>> bucket = new ArrayList<>();
        for (int i = 0; i <= nums.length; i++) bucket.add(new ArrayList<>());
        for (Map.Entry<Integer, Integer> e : count.entrySet()) {
            bucket.get(e.getValue()).add(e.getKey());
        }

        int[] res = new int[k];
        int idx = 0;
        for (int f = nums.length; f >= 0 && idx < k; f--) {
            for (int x : bucket.get(f)) {
                if (idx < k) res[idx++] = x;
            }
        }
        return res;
    }
}`,
      test: String.raw`Solution s = new Solution();
int[] r = s.topKFrequent(new int[]{1, 1, 1, 2, 2, 3}, 2);
Arrays.sort(r);
check(Arrays.equals(r, new int[]{1, 2}), "a");
check(Arrays.equals(s.topKFrequent(new int[]{1}, 1), new int[]{1}), "b");`
    },
    {
      n: 238, slug: 'product-of-array-except-self', title: 'Product of Array Except Self', diff: 'Medium',
      ask: 'For every position, find the product of all the other numbers. Division is not allowed.',
      example: '[1, 2, 3, 4]  →  [24, 12, 8, 6]',
      hint: 'For position i, the answer is (product of everything to its left) times (product of everything to its right).',
      concept: 'Prefix and suffix products. Splitting a problem into "left of me" and "right of me" is a very reusable idea.',
      trick: 'First pass left to right: store the product of everything before i. Second pass right to left: multiply by a running product of everything after i. No division, and no extra arrays.',
      time: 'O(n)', space: 'O(1) extra (the answer array is not counted)',
      java: String.raw`class Solution {
    public int[] productExceptSelf(int[] nums) {
        int n = nums.length;
        int[] res = new int[n];
        res[0] = 1;
        for (int i = 1; i < n; i++) res[i] = res[i - 1] * nums[i - 1];   // product of the left side
        int right = 1;
        for (int i = n - 1; i >= 0; i--) {
            res[i] *= right;                                           // times the right side
            right *= nums[i];
        }
        return res;
    }
}`,
      test: String.raw`Solution s = new Solution();
check(Arrays.equals(s.productExceptSelf(new int[]{1, 2, 3, 4}), new int[]{24, 12, 8, 6}), "a");
check(Arrays.equals(s.productExceptSelf(new int[]{-1, 1, 0, -3, 3}), new int[]{0, 0, 9, 0, 0}), "b");`
    },
    {
      n: 128, slug: 'longest-consecutive-sequence', title: 'Longest Consecutive Sequence', diff: 'Medium',
      ask: 'Find the length of the longest run of consecutive numbers (like 1, 2, 3, 4) hidden in an unsorted array.',
      example: '[100, 4, 200, 1, 3, 2]  →  4   (1, 2, 3, 4)',
      hint: 'Sorting works but costs O(n log n). Can a set help you find only the START of each run?',
      concept: 'Use a HashSet for instant lookups, and make sure every number is walked over only once.',
      trick: 'A number is the start of a run only if (x - 1) is not in the set. Start counting upward only from such numbers. Each number is then visited at most twice, so the total work is O(n).',
      time: 'O(n)', space: 'O(n)',
      java: String.raw`class Solution {
    public int longestConsecutive(int[] nums) {
        Set<Integer> set = new HashSet<>();
        for (int x : nums) set.add(x);
        int best = 0;
        for (int x : set) {
            if (set.contains(x - 1)) continue;        // not the start of a run
            int len = 1;
            while (set.contains(x + len)) len++;
            best = Math.max(best, len);
        }
        return best;
    }
}`,
      test: String.raw`Solution s = new Solution();
check(s.longestConsecutive(new int[]{100, 4, 200, 1, 3, 2}) == 4, "a");
check(s.longestConsecutive(new int[]{0, 3, 7, 2, 5, 8, 4, 6, 0, 1}) == 9, "b");
check(s.longestConsecutive(new int[]{}) == 0, "empty");`
    },
    {
      n: 169, slug: 'majority-element', title: 'Majority Element', diff: 'Easy',
      ask: 'One value appears more than n/2 times. Find it.',
      example: '[2, 2, 1, 1, 1, 2, 2]  →  2',
      hint: 'If the majority "votes" and every other value votes against it, who still has votes left?',
      concept: 'The Boyer-Moore voting algorithm: cancel out different pairs, and the majority always survives.',
      trick: 'Keep a candidate and a count. A matching number adds one, a different number subtracts one. When the count hits zero, pick the next number as the new candidate.',
      time: 'O(n)', space: 'O(1)',
      java: String.raw`class Solution {
    public int majorityElement(int[] nums) {
        int candidate = 0, count = 0;
        for (int x : nums) {
            if (count == 0) candidate = x;
            count += (x == candidate) ? 1 : -1;
        }
        return candidate;
    }
}`,
      test: String.raw`Solution s = new Solution();
check(s.majorityElement(new int[]{3, 2, 3}) == 3, "a");
check(s.majorityElement(new int[]{2, 2, 1, 1, 1, 2, 2}) == 2, "b");`
    },
    {
      n: 136, slug: 'single-number', title: 'Single Number', diff: 'Easy',
      ask: 'Every value appears twice except one. Find the one that appears once, using no extra memory.',
      example: '[4, 1, 2, 1, 2]  →  4',
      hint: 'Is there an operation where doing the same thing twice cancels out?',
      concept: 'XOR (^) is its own opposite: a ^ a = 0 and a ^ 0 = a. It is also commutative, so the order does not matter.',
      trick: 'XOR every number together. Pairs cancel to zero and only the single number is left.',
      time: 'O(n)', space: 'O(1)',
      java: String.raw`class Solution {
    public int singleNumber(int[] nums) {
        int result = 0;
        for (int x : nums) result ^= x;
        return result;
    }
}`,
      test: String.raw`Solution s = new Solution();
check(s.singleNumber(new int[]{2, 2, 1}) == 1, "a");
check(s.singleNumber(new int[]{4, 1, 2, 1, 2}) == 4, "b");`
    },
    {
      n: 283, slug: 'move-zeroes', title: 'Move Zeroes', diff: 'Easy',
      ask: 'Push all zeros to the end while keeping the order of the other numbers. Do it inside the same array.',
      example: '[0, 1, 0, 3, 12]  →  [1, 3, 12, 0, 0]',
      hint: 'Keep one pointer for "where the next non-zero belongs".',
      concept: 'In-place editing with a write pointer. One pointer reads, the other writes.',
      trick: 'Copy each non-zero value to the write position and advance it. When the loop ends, fill the rest with zeros.',
      time: 'O(n)', space: 'O(1)',
      java: String.raw`class Solution {
    public void moveZeroes(int[] nums) {
        int write = 0;
        for (int x : nums) {
            if (x != 0) nums[write++] = x;
        }
        while (write < nums.length) nums[write++] = 0;
    }
}`,
      test: String.raw`Solution s = new Solution();
int[] a = {0, 1, 0, 3, 12};
s.moveZeroes(a);
check(Arrays.equals(a, new int[]{1, 3, 12, 0, 0}), "a");
int[] b = {0};
s.moveZeroes(b);
check(Arrays.equals(b, new int[]{0}), "b");`
    },
    {
      n: 121, slug: 'best-time-to-buy-and-sell-stock', title: 'Best Time to Buy and Sell Stock', diff: 'Easy',
      ask: 'Given daily prices, find the best profit from one buy followed by one later sell.',
      example: '[7, 1, 5, 3, 6, 4]  →  5   (buy at 1, sell at 6)',
      hint: 'On any day, the best you can do is today\'s price minus the cheapest price so far.',
      concept: 'Track a running minimum while scanning once. You never need to compare every pair of days.',
      trick: 'For each price: update the lowest price seen so far, and update the best profit with (price - lowest).',
      time: 'O(n)', space: 'O(1)',
      java: String.raw`class Solution {
    public int maxProfit(int[] prices) {
        int lowest = Integer.MAX_VALUE, best = 0;
        for (int p : prices) {
            lowest = Math.min(lowest, p);
            best = Math.max(best, p - lowest);
        }
        return best;
    }
}`,
      test: String.raw`Solution s = new Solution();
check(s.maxProfit(new int[]{7, 1, 5, 3, 6, 4}) == 5, "a");
check(s.maxProfit(new int[]{7, 6, 4, 3, 1}) == 0, "b");`
    },
    {
      n: 53, slug: 'maximum-subarray', title: 'Maximum Subarray', diff: 'Medium',
      ask: 'Find the contiguous part of the array with the biggest sum.',
      example: '[-2, 1, -3, 4, -1, 2, 1, -5, 4]  →  6   ([4, -1, 2, 1])',
      hint: 'When does carrying the sum so far stop being helpful?',
      concept: 'Kadane\'s algorithm, your first taste of dynamic programming: the best sum ending here depends only on the best sum ending at the previous position.',
      trick: 'At each number, either extend the previous run (running + x) or start fresh (x). A negative running sum can only hurt, so drop it.',
      time: 'O(n)', space: 'O(1)',
      java: String.raw`class Solution {
    public int maxSubArray(int[] nums) {
        int running = nums[0], best = nums[0];
        for (int i = 1; i < nums.length; i++) {
            running = Math.max(nums[i], running + nums[i]);
            best = Math.max(best, running);
        }
        return best;
    }
}`,
      test: String.raw`Solution s = new Solution();
check(s.maxSubArray(new int[]{-2, 1, -3, 4, -1, 2, 1, -5, 4}) == 6, "a");
check(s.maxSubArray(new int[]{1}) == 1, "b");
check(s.maxSubArray(new int[]{-3, -1, -2}) == -1, "c");`
    },
    {
      n: 560, slug: 'subarray-sum-equals-k', title: 'Subarray Sum Equals K', diff: 'Medium',
      ask: 'Count the contiguous parts of the array whose sum is exactly k.',
      example: '[1, 1, 1], k = 2  →  2',
      hint: 'If the running total is S now, and was S - k earlier, what do the numbers in between add up to?',
      concept: 'Prefix sums with a HashMap. The sum of a subarray is a difference of two prefix sums.',
      trick: 'Keep a map of how many times each prefix sum has occurred. At each step, add map[prefix - k] to the answer. Start the map with {0: 1} so subarrays that begin at index 0 are counted.',
      time: 'O(n)', space: 'O(n)',
      java: String.raw`class Solution {
    public int subarraySum(int[] nums, int k) {
        Map<Integer, Integer> seen = new HashMap<>();
        seen.put(0, 1);
        int prefix = 0, count = 0;
        for (int x : nums) {
            prefix += x;
            count += seen.getOrDefault(prefix - k, 0);
            seen.merge(prefix, 1, Integer::sum);
        }
        return count;
    }
}`,
      test: String.raw`Solution s = new Solution();
check(s.subarraySum(new int[]{1, 1, 1}, 2) == 2, "a");
check(s.subarraySum(new int[]{1, 2, 3}, 3) == 2, "b");
check(s.subarraySum(new int[]{1, -1, 0}, 0) == 3, "c");`
    }
  ]
});
