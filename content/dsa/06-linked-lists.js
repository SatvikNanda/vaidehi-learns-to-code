addDsa({
  id: 'linked-lists', icon: '🔗', title: 'Linked Lists',
  blurb: 'Nodes joined by pointers, like train carriages. Learn to rewire the links without losing any carriage. (LeetCode gives you the ListNode class: it has val and next.)',
  problems: [
    {
      n: 206, slug: 'reverse-linked-list', title: 'Reverse Linked List', diff: 'Easy',
      ask: 'Reverse a singly linked list and return the new head.',
      example: '1 → 2 → 3 → 4 → 5  becomes  5 → 4 → 3 → 2 → 1',
      hint: 'Walk along the list and point each node backwards. What must you save before you change a link?',
      concept: 'Pointer rewiring. This tiny routine is a building block for many harder linked list problems.',
      trick: 'Use three names: prev, cur and nxt. Save cur.next in nxt, point cur.next at prev, then slide both prev and cur forward. When cur becomes null, prev is the new head.',
      time: 'O(n)', space: 'O(1)',
      java: String.raw`class Solution {
    public ListNode reverseList(ListNode head) {
        ListNode prev = null, cur = head;
        while (cur != null) {
            ListNode nxt = cur.next;   // save the rest of the list
            cur.next = prev;           // turn the arrow around
            prev = cur;
            cur = nxt;
        }
        return prev;
    }
}`,
      test: String.raw`Solution s = new Solution();
check(Arrays.equals(A(s.reverseList(L(1, 2, 3, 4, 5))), new int[]{5, 4, 3, 2, 1}), "a");
check(Arrays.equals(A(s.reverseList(L(1, 2))), new int[]{2, 1}), "b");
check(s.reverseList(null) == null, "c");`
    },
    {
      n: 21, slug: 'merge-two-sorted-lists', title: 'Merge Two Sorted Lists', diff: 'Easy',
      ask: 'Join two sorted linked lists into one sorted list.',
      example: '1 → 2 → 4  and  1 → 3 → 4  gives  1 → 1 → 2 → 3 → 4 → 4',
      hint: 'Always take the smaller front node. What helps you avoid special-casing the very first node?',
      concept: 'The merge step of merge sort. A dummy head node removes the "is the list empty yet?" special case.',
      trick: 'Start with a dummy node and a tail pointer. Repeatedly attach the smaller of the two front nodes to the tail. When one list ends, attach the rest of the other. Return dummy.next.',
      time: 'O(n + m)', space: 'O(1)',
      java: String.raw`class Solution {
    public ListNode mergeTwoLists(ListNode list1, ListNode list2) {
        ListNode dummy = new ListNode(), tail = dummy;
        while (list1 != null && list2 != null) {
            if (list1.val <= list2.val) { tail.next = list1; list1 = list1.next; }
            else { tail.next = list2; list2 = list2.next; }
            tail = tail.next;
        }
        tail.next = (list1 != null) ? list1 : list2;
        return dummy.next;
    }
}`,
      test: String.raw`Solution s = new Solution();
check(Arrays.equals(A(s.mergeTwoLists(L(1, 2, 4), L(1, 3, 4))), new int[]{1, 1, 2, 3, 4, 4}), "a");
check(s.mergeTwoLists(null, null) == null, "b");
check(Arrays.equals(A(s.mergeTwoLists(null, L(0))), new int[]{0}), "c");`
    },
    {
      n: 141, slug: 'linked-list-cycle', title: 'Linked List Cycle', diff: 'Easy',
      ask: 'Does the list loop back on itself somewhere, so that following next never ends?',
      example: '3 → 2 → 0 → -4 → (back to 2)  →  true',
      hint: 'Picture two runners on a circular track, one faster than the other.',
      concept: 'Floyd\'s tortoise and hare. A fast pointer and a slow pointer must meet if there is a loop, and the fast one falls off the end if there is not.',
      trick: 'Move slow by 1 and fast by 2. If fast reaches null, there is no cycle. If they ever point at the same node, there is one. No HashSet is needed, so it uses O(1) memory.',
      time: 'O(n)', space: 'O(1)',
      java: String.raw`class Solution {
    public boolean hasCycle(ListNode head) {
        ListNode slow = head, fast = head;
        while (fast != null && fast.next != null) {
            slow = slow.next;
            fast = fast.next.next;
            if (slow == fast) return true;
        }
        return false;
    }
}`,
      test: String.raw`Solution s = new Solution();
ListNode a = L(3, 2, 0, -4);
ListNode tail = a;
while (tail.next != null) tail = tail.next;
tail.next = a.next;              // loop back to the node holding 2
check(s.hasCycle(a), "cycle");
check(!s.hasCycle(L(1, 2, 3)), "none");
check(!s.hasCycle(null), "empty");
ListNode self = L(1);
self.next = self;
check(s.hasCycle(self), "self");`
    },
    {
      n: 876, slug: 'middle-of-the-linked-list', title: 'Middle of the Linked List', diff: 'Easy',
      ask: 'Return the middle node of the list. If there are two middles, return the second one.',
      example: '1 → 2 → 3 → 4 → 5  →  node 3',
      hint: 'If one runner goes twice as fast as another, where is the slow one when the fast one finishes?',
      concept: 'The slow and fast pointer trick again, this time to find a position without counting the length first.',
      trick: 'Move slow one step and fast two steps. When fast cannot move any more, slow is standing in the middle.',
      time: 'O(n)', space: 'O(1)',
      java: String.raw`class Solution {
    public ListNode middleNode(ListNode head) {
        ListNode slow = head, fast = head;
        while (fast != null && fast.next != null) {
            slow = slow.next;
            fast = fast.next.next;
        }
        return slow;
    }
}`,
      test: String.raw`Solution s = new Solution();
check(Arrays.equals(A(s.middleNode(L(1, 2, 3, 4, 5))), new int[]{3, 4, 5}), "odd");
check(Arrays.equals(A(s.middleNode(L(1, 2, 3, 4, 5, 6))), new int[]{4, 5, 6}), "even");
check(Arrays.equals(A(s.middleNode(L(7))), new int[]{7}), "one");`
    },
    {
      n: 19, slug: 'remove-nth-node-from-end-of-list', title: 'Remove Nth Node From End of List', diff: 'Medium',
      ask: 'Delete the n-th node counted from the end of the list, in one pass.',
      example: '1 → 2 → 3 → 4 → 5, n = 2  →  1 → 2 → 3 → 5',
      hint: 'How can two pointers that are n steps apart help you, when the front one reaches the end?',
      concept: 'A fixed gap between two pointers. The gap converts "from the end" into "from the front".',
      trick: 'Add a dummy node before the head (so removing the head is not a special case). Move fast n steps ahead, then move both until fast is on the last node. Now slow is just before the node to delete.',
      time: 'O(n)', space: 'O(1)',
      java: String.raw`class Solution {
    public ListNode removeNthFromEnd(ListNode head, int n) {
        ListNode dummy = new ListNode(0, head);
        ListNode slow = dummy, fast = dummy;
        for (int i = 0; i < n; i++) fast = fast.next;       // open a gap of n
        while (fast.next != null) {
            slow = slow.next;
            fast = fast.next;
        }
        slow.next = slow.next.next;                         // unlink the target
        return dummy.next;
    }
}`,
      test: String.raw`Solution s = new Solution();
check(Arrays.equals(A(s.removeNthFromEnd(L(1, 2, 3, 4, 5), 2)), new int[]{1, 2, 3, 5}), "a");
check(s.removeNthFromEnd(L(1), 1) == null, "b");
check(Arrays.equals(A(s.removeNthFromEnd(L(1, 2), 1)), new int[]{1}), "c");
check(Arrays.equals(A(s.removeNthFromEnd(L(1, 2), 2)), new int[]{2}), "d");`
    },
    {
      n: 2, slug: 'add-two-numbers', title: 'Add Two Numbers', diff: 'Medium',
      ask: 'Two numbers are stored as linked lists with the digits in reverse order. Add them and return the sum in the same form.',
      example: '2 → 4 → 3  plus  5 → 6 → 4  =  7 → 0 → 8   (342 + 465 = 807)',
      hint: 'Reversed digits mean the first node is the ones place, exactly where school addition starts.',
      concept: 'Simulating addition with a carry, while walking two lists at once.',
      trick: 'Loop while either list has a node or a carry is left. Add the digits and the carry, store sum % 10 in a new node, and carry sum / 10. Treat a missing node as 0.',
      time: 'O(max(n, m))', space: 'O(1) extra (the answer list is new)',
      java: String.raw`class Solution {
    public ListNode addTwoNumbers(ListNode l1, ListNode l2) {
        ListNode dummy = new ListNode(), tail = dummy;
        int carry = 0;
        while (l1 != null || l2 != null || carry > 0) {
            int sum = carry;
            if (l1 != null) { sum += l1.val; l1 = l1.next; }
            if (l2 != null) { sum += l2.val; l2 = l2.next; }
            tail.next = new ListNode(sum % 10);
            tail = tail.next;
            carry = sum / 10;
        }
        return dummy.next;
    }
}`,
      test: String.raw`Solution s = new Solution();
check(Arrays.equals(A(s.addTwoNumbers(L(2, 4, 3), L(5, 6, 4))), new int[]{7, 0, 8}), "a");
check(Arrays.equals(A(s.addTwoNumbers(L(0), L(0))), new int[]{0}), "b");
check(Arrays.equals(A(s.addTwoNumbers(L(9, 9, 9, 9), L(9, 9))), new int[]{8, 9, 0, 0, 1}), "c");`
    },
    {
      n: 234, slug: 'palindrome-linked-list', title: 'Palindrome Linked List', diff: 'Easy',
      ask: 'Does the list read the same forwards and backwards? Try to use no extra memory.',
      example: '1 → 2 → 2 → 1  →  true',
      hint: 'You cannot walk backwards in a singly linked list, so what could you reverse?',
      concept: 'Combine three tools you already know: find the middle, reverse a list, and compare two lists.',
      trick: 'Find the middle with slow/fast, reverse the second half in place, then walk the first half and the reversed second half together, comparing values.',
      time: 'O(n)', space: 'O(1)',
      java: String.raw`class Solution {
    public boolean isPalindrome(ListNode head) {
        ListNode slow = head, fast = head;
        while (fast != null && fast.next != null) {
            slow = slow.next;
            fast = fast.next.next;
        }
        ListNode second = reverse(slow);                 // second half, reversed
        ListNode first = head;
        while (second != null) {
            if (first.val != second.val) return false;
            first = first.next;
            second = second.next;
        }
        return true;
    }

    private ListNode reverse(ListNode head) {
        ListNode prev = null;
        while (head != null) {
            ListNode nxt = head.next;
            head.next = prev;
            prev = head;
            head = nxt;
        }
        return prev;
    }
}`,
      test: String.raw`Solution s = new Solution();
check(s.isPalindrome(L(1, 2, 2, 1)), "a");
check(!s.isPalindrome(L(1, 2)), "b");
check(s.isPalindrome(L(1)), "c");
check(s.isPalindrome(L(1, 2, 3, 2, 1)), "d");
check(!s.isPalindrome(L(1, 2, 3, 4)), "e");`
    },
    {
      n: 143, slug: 'reorder-list', title: 'Reorder List', diff: 'Medium',
      ask: 'Rearrange L0 → L1 → ... → Ln into L0 → Ln → L1 → Ln-1 → L2 → ... in place.',
      example: '1 → 2 → 3 → 4 → 5  becomes  1 → 5 → 2 → 4 → 3',
      hint: 'You need to take nodes alternately from the front and from the back. How can you get at the back easily?',
      concept: 'A combination problem: find the middle, reverse the second half, then merge the two halves alternately.',
      trick: 'Split at the middle, reverse the second half, then weave: take one node from the first half, one from the reversed second half, and so on. Save the next pointers before you change any link.',
      time: 'O(n)', space: 'O(1)',
      java: String.raw`class Solution {
    public void reorderList(ListNode head) {
        if (head == null || head.next == null) return;
        ListNode slow = head, fast = head;
        while (fast.next != null && fast.next.next != null) {
            slow = slow.next;
            fast = fast.next.next;
        }
        ListNode second = reverse(slow.next);     // back half, reversed
        slow.next = null;                         // cut the list in two
        ListNode first = head;
        while (second != null) {
            ListNode a = first.next, b = second.next;
            first.next = second;
            second.next = a;
            first = a;
            second = b;
        }
    }

    private ListNode reverse(ListNode head) {
        ListNode prev = null;
        while (head != null) {
            ListNode nxt = head.next;
            head.next = prev;
            prev = head;
            head = nxt;
        }
        return prev;
    }
}`,
      test: String.raw`Solution s = new Solution();
ListNode a = L(1, 2, 3, 4, 5);
s.reorderList(a);
check(Arrays.equals(A(a), new int[]{1, 5, 2, 4, 3}), "odd");
ListNode b = L(1, 2, 3, 4);
s.reorderList(b);
check(Arrays.equals(A(b), new int[]{1, 4, 2, 3}), "even");`
    }
  ]
});
