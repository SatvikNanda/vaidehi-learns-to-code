addDsa({
  id: 'heap', icon: '⛰️', title: 'Heap / Priority Queue',
  blurb: 'A heap always hands you the smallest (or biggest) item first, in O(log n). In Java it is called PriorityQueue. Perfect for "top k" and "keep the best so far" problems.',
  problems: [
    {
      n: 703, slug: 'kth-largest-element-in-a-stream', title: 'Kth Largest Element in a Stream', diff: 'Easy',
      ask: 'Design a class that receives numbers one at a time and can always tell you the k-th largest number seen so far.',
      example: 'k = 3, start [4, 5, 8, 2], add 3 → 4, add 5 → 5, add 10 → 5',
      hint: 'You only ever care about the k biggest numbers. Which one of those k is the smallest?',
      concept: 'A min-heap of fixed size k. The top of a min-heap is the smallest item, so with k items inside it, that top is exactly the k-th largest.',
      trick: 'Add every new number. If the heap grows above k, remove the smallest. The top is then always the answer.',
      time: 'O(log k) for each add', space: 'O(k)',
      java: String.raw`class KthLargest {
    private final PriorityQueue<Integer> heap = new PriorityQueue<>();   // min-heap
    private final int k;

    public KthLargest(int k, int[] nums) {
        this.k = k;
        for (int x : nums) add(x);
    }

    public int add(int val) {
        heap.offer(val);
        if (heap.size() > k) heap.poll();      // drop the smallest
        return heap.peek();
    }
}`,
      test: String.raw`KthLargest kl = new KthLargest(3, new int[]{4, 5, 8, 2});
check(kl.add(3) == 4, "3");
check(kl.add(5) == 5, "5");
check(kl.add(10) == 5, "10");
check(kl.add(9) == 8, "9");
check(kl.add(4) == 8, "4");`
    },
    {
      n: 1046, slug: 'last-stone-weight', title: 'Last Stone Weight', diff: 'Easy',
      ask: 'Repeatedly smash the two heaviest stones together. Equal stones vanish, otherwise the difference remains. What is left at the end?',
      example: '[2, 7, 4, 1, 8, 1]  →  1',
      hint: 'You need the heaviest two stones again and again, even as new stones appear.',
      concept: 'A max-heap gives you the biggest item quickly while still allowing new items to be added. Java\'s PriorityQueue is a min-heap by default, so reverse the order.',
      trick: 'new PriorityQueue<>(Collections.reverseOrder()) makes it a max-heap. Poll two, push back their difference if it is not zero.',
      time: 'O(n log n)', space: 'O(n)',
      java: String.raw`class Solution {
    public int lastStoneWeight(int[] stones) {
        PriorityQueue<Integer> heap = new PriorityQueue<>(Collections.reverseOrder());
        for (int s : stones) heap.offer(s);
        while (heap.size() > 1) {
            int a = heap.poll();       // heaviest
            int b = heap.poll();       // second heaviest
            if (a != b) heap.offer(a - b);
        }
        return heap.isEmpty() ? 0 : heap.peek();
    }
}`,
      test: String.raw`Solution s = new Solution();
check(s.lastStoneWeight(new int[]{2, 7, 4, 1, 8, 1}) == 1, "a");
check(s.lastStoneWeight(new int[]{1}) == 1, "b");
check(s.lastStoneWeight(new int[]{3, 3}) == 0, "c");`
    },
    {
      n: 215, slug: 'kth-largest-element-in-an-array', title: 'Kth Largest Element in an Array', diff: 'Medium',
      ask: 'Find the k-th largest value in an unsorted array (the k-th in sorted order from the top).',
      example: '[3, 2, 1, 5, 6, 4], k = 2  →  5',
      hint: 'You do not need to sort everything. Which items could ever be in the top k?',
      concept: 'Keeping a heap of size k costs O(n log k), which beats a full sort of O(n log n) when k is small.',
      trick: 'Push each number into a min-heap and drop the smallest whenever the size exceeds k. What remains are the k largest, and the top is the k-th largest.',
      time: 'O(n log k)', space: 'O(k)',
      java: String.raw`class Solution {
    public int findKthLargest(int[] nums, int k) {
        PriorityQueue<Integer> heap = new PriorityQueue<>();
        for (int x : nums) {
            heap.offer(x);
            if (heap.size() > k) heap.poll();
        }
        return heap.peek();
    }
}`,
      test: String.raw`Solution s = new Solution();
check(s.findKthLargest(new int[]{3, 2, 1, 5, 6, 4}, 2) == 5, "a");
check(s.findKthLargest(new int[]{3, 2, 3, 1, 2, 4, 5, 5, 6}, 4) == 4, "b");
check(s.findKthLargest(new int[]{1}, 1) == 1, "c");`
    },
    {
      n: 973, slug: 'k-closest-points-to-origin', title: 'K Closest Points to Origin', diff: 'Medium',
      ask: 'Given points on a plane, return the k points nearest to the origin (0, 0).',
      example: '[[3, 3], [5, -1], [-2, 4]], k = 2  →  [[3, 3], [-2, 4]]',
      hint: 'To compare distances you do not need the square root. Why?',
      concept: 'A max-heap of size k holding the k best so far, ordered so that the WORST of them is on top and is the first to be removed.',
      trick: 'Compare squared distances (x*x + y*y), which keeps the same order and avoids square roots. Keep a max-heap by distance, and poll the farthest whenever it holds more than k points.',
      time: 'O(n log k)', space: 'O(k)',
      java: String.raw`class Solution {
    public int[][] kClosest(int[][] points, int k) {
        // max-heap: the farthest of the kept points is on top
        PriorityQueue<int[]> heap = new PriorityQueue<>((a, b) -> Integer.compare(dist(b), dist(a)));
        for (int[] p : points) {
            heap.offer(p);
            if (heap.size() > k) heap.poll();
        }
        return heap.toArray(new int[0][]);
    }

    private int dist(int[] p) {
        return p[0] * p[0] + p[1] * p[1];
    }
}`,
      test: String.raw`Solution s = new Solution();
int[][] r = s.kClosest(new int[][]{{3, 3}, {5, -1}, {-2, 4}}, 2);
Arrays.sort(r, (a, b) -> a[0] - b[0]);
check(Arrays.deepToString(r).equals("[[-2, 4], [3, 3]]"), "a");
check(Arrays.deepToString(s.kClosest(new int[][]{{1, 3}, {-2, 2}}, 1)).equals("[[-2, 2]]"), "b");`
    },
    {
      n: 621, slug: 'task-scheduler', title: 'Task Scheduler', diff: 'Medium',
      ask: 'Tasks are letters. The same letter needs n idle slots of cooldown between two runs. What is the shortest total time to finish all tasks?',
      example: '[A, A, A, B, B, B], n = 2  →  8   (A B _ A B _ A B)',
      hint: 'The most frequent task decides the skeleton of the schedule. Everything else fills in the gaps.',
      concept: 'A greedy counting argument, the idea behind a heap-based scheduler: always run the task with the most work left.',
      trick: 'Let max be the highest count and countMax how many tasks share it. The skeleton has (max - 1) blocks of size n + 1, plus a final row of countMax tasks. If there are more tasks than that, there are no idle slots and the answer is just the number of tasks.',
      time: 'O(n)', space: 'O(1)',
      java: String.raw`class Solution {
    public int leastInterval(char[] tasks, int n) {
        int[] freq = new int[26];
        for (char c : tasks) freq[c - 'A']++;
        int max = 0;
        for (int f : freq) max = Math.max(max, f);
        int countMax = 0;
        for (int f : freq) if (f == max) countMax++;
        return Math.max(tasks.length, (max - 1) * (n + 1) + countMax);
    }
}`,
      test: String.raw`Solution s = new Solution();
check(s.leastInterval(new char[]{'A', 'A', 'A', 'B', 'B', 'B'}, 2) == 8, "a");
check(s.leastInterval(new char[]{'A', 'A', 'A', 'B', 'B', 'B'}, 0) == 6, "b");
check(s.leastInterval(new char[]{'A', 'A', 'A', 'A', 'A', 'A', 'B', 'C', 'D', 'E', 'F', 'G'}, 2) == 16, "c");`
    },
    {
      n: 767, slug: 'reorganize-string', title: 'Reorganize String', diff: 'Medium',
      ask: 'Rearrange the letters so that no two equal letters sit next to each other. Return "" if that is impossible.',
      example: '"aab"  →  "aba"      "aaab"  →  ""',
      hint: 'Always place the letter with the most copies left, but not the one you just placed.',
      concept: 'A greedy strategy driven by a max-heap on remaining counts.',
      trick: 'Poll the most frequent letter, append it, and hold it out for one round (it cannot be placed twice in a row). After the next letter is placed, put the held-out one back in the heap if it still has copies. If the string ends up too short, it was impossible.',
      time: 'O(n log k) for k different letters', space: 'O(k)',
      java: String.raw`class Solution {
    public String reorganizeString(String s) {
        int[] count = new int[26];
        for (char c : s.toCharArray()) count[c - 'a']++;
        PriorityQueue<int[]> heap = new PriorityQueue<>((a, b) -> b[1] - a[1]);   // {letter, copies left}
        for (int i = 0; i < 26; i++) {
            if (count[i] > 0) heap.offer(new int[]{i, count[i]});
        }
        StringBuilder sb = new StringBuilder();
        int[] held = null;                                  // the letter we just used
        while (!heap.isEmpty()) {
            int[] cur = heap.poll();
            sb.append((char) ('a' + cur[0]));
            cur[1]--;
            if (held != null && held[1] > 0) heap.offer(held);
            held = cur;
        }
        return sb.length() == s.length() ? sb.toString() : "";
    }
}`,
      test: String.raw`Solution s = new Solution();
check(s.reorganizeString("aab").equals("aba"), "a");
check(s.reorganizeString("aaab").equals(""), "b");
String r = s.reorganizeString("vvvlo");
boolean ok = r.length() == 5;
for (int i = 1; i < r.length(); i++) if (r.charAt(i) == r.charAt(i - 1)) ok = false;
check(ok, "c");`
    },
    {
      n: 23, slug: 'merge-k-sorted-lists', title: 'Merge k Sorted Lists', diff: 'Hard',
      ask: 'Merge k sorted linked lists into one sorted list.',
      example: '[1→4→5, 1→3→4, 2→6]  →  1→1→2→3→4→4→5→6',
      hint: 'At any moment, the next node of the answer is the smallest of the k front nodes.',
      concept: 'A min-heap holding the current front node of every list always has the overall smallest node on top.',
      trick: 'Put the head of each non-empty list into the heap. Repeatedly poll the smallest node, attach it to the answer, and push its next node. The heap never holds more than k nodes.',
      time: 'O(N log k) for N nodes in total', space: 'O(k)',
      java: String.raw`class Solution {
    public ListNode mergeKLists(ListNode[] lists) {
        PriorityQueue<ListNode> heap = new PriorityQueue<>((a, b) -> Integer.compare(a.val, b.val));
        for (ListNode node : lists) {
            if (node != null) heap.offer(node);
        }
        ListNode dummy = new ListNode(), tail = dummy;
        while (!heap.isEmpty()) {
            ListNode smallest = heap.poll();
            tail.next = smallest;
            tail = smallest;
            if (smallest.next != null) heap.offer(smallest.next);
        }
        return dummy.next;
    }
}`,
      test: String.raw`Solution s = new Solution();
ListNode r = s.mergeKLists(new ListNode[]{L(1, 4, 5), L(1, 3, 4), L(2, 6)});
check(Arrays.equals(A(r), new int[]{1, 1, 2, 3, 4, 4, 5, 6}), "a");
check(s.mergeKLists(new ListNode[]{}) == null, "b");
check(s.mergeKLists(new ListNode[]{null}) == null, "c");`
    },
    {
      n: 295, slug: 'find-median-from-data-stream', title: 'Find Median from Data Stream', diff: 'Hard',
      ask: 'Design a class that receives numbers one by one and can report the median of all numbers so far at any time.',
      example: 'add 1, add 2 → median 1.5, add 3 → median 2.0',
      hint: 'The median sits between the smaller half and the larger half. What if you kept each half in its own heap?',
      concept: 'Two heaps: a max-heap for the smaller half and a min-heap for the larger half. The middle values are the two tops.',
      trick: 'Add every number to the low half, then move the largest of the low half to the high half, then rebalance so the low half has the same size or one more. The median is the low top (odd count) or the average of the two tops (even count).',
      time: 'O(log n) to add, O(1) to find the median', space: 'O(n)',
      java: String.raw`class MedianFinder {
    private final PriorityQueue<Integer> low = new PriorityQueue<>(Collections.reverseOrder()); // smaller half
    private final PriorityQueue<Integer> high = new PriorityQueue<>();                          // larger half

    public void addNum(int num) {
        low.offer(num);
        high.offer(low.poll());                       // keep every low value <= every high value
        if (high.size() > low.size()) low.offer(high.poll());
    }

    public double findMedian() {
        if (low.size() > high.size()) return low.peek();
        return (low.peek() + (long) high.peek()) / 2.0;
    }
}`,
      test: String.raw`MedianFinder m = new MedianFinder();
m.addNum(1);
check(m.findMedian() == 1.0, "1");
m.addNum(2);
check(m.findMedian() == 1.5, "2");
m.addNum(3);
check(m.findMedian() == 2.0, "3");
m.addNum(10);
check(m.findMedian() == 2.5, "4");
MedianFinder big = new MedianFinder();
big.addNum(Integer.MAX_VALUE);
big.addNum(Integer.MAX_VALUE);
check(big.findMedian() == (double) Integer.MAX_VALUE, "overflow");`
    }
  ]
});
