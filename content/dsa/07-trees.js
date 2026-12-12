addDsa({
  id: 'trees', icon: '🌳', title: 'Binary Trees',
  blurb: 'Each node has up to two children. Most tree problems are solved by recursion: solve the left, solve the right, then combine. (LeetCode gives you TreeNode with val, left and right.)',
  problems: [
    {
      n: 104, slug: 'maximum-depth-of-binary-tree', title: 'Maximum Depth of Binary Tree', diff: 'Easy',
      ask: 'How many levels does the tree have, counting from the root down to the deepest leaf?',
      example: '[3, 9, 20, null, null, 15, 7]  →  3',
      hint: 'The depth of a tree is 1 plus the larger depth of its two subtrees.',
      concept: 'Recursion on trees. Trust that the function already works for the smaller subtrees, and only describe how to combine their answers.',
      trick: 'Base case: an empty tree has depth 0. Otherwise the answer is 1 + max(depth(left), depth(right)).',
      time: 'O(n)', space: 'O(h) for the recursion, where h is the height',
      java: String.raw`class Solution {
    public int maxDepth(TreeNode root) {
        if (root == null) return 0;
        return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));
    }
}`,
      test: String.raw`Solution s = new Solution();
check(s.maxDepth(T(3, 9, 20, null, null, 15, 7)) == 3, "a");
check(s.maxDepth(T(1, null, 2)) == 2, "b");
check(s.maxDepth(null) == 0, "c");`
    },
    {
      n: 226, slug: 'invert-binary-tree', title: 'Invert Binary Tree', diff: 'Easy',
      ask: 'Flip the tree so that left and right children are swapped everywhere (a mirror image).',
      example: '[4, 2, 7, 1, 3, 6, 9]  →  [4, 7, 2, 9, 6, 3, 1]',
      hint: 'What does the mirror image of a single node with two subtrees look like?',
      concept: 'Do something at this node, then let recursion do the same to the children.',
      trick: 'Swap the two children, then invert each of them. The order does not matter, as long as every node is visited.',
      time: 'O(n)', space: 'O(h)',
      java: String.raw`class Solution {
    public TreeNode invertTree(TreeNode root) {
        if (root == null) return null;
        TreeNode left = invertTree(root.left);
        TreeNode right = invertTree(root.right);
        root.left = right;
        root.right = left;
        return root;
    }
}`,
      test: String.raw`Solution s = new Solution();
TreeNode r = s.invertTree(T(4, 2, 7, 1, 3, 6, 9));
check(r.val == 4 && r.left.val == 7 && r.right.val == 2, "top");
check(r.left.left.val == 9 && r.left.right.val == 6 && r.right.left.val == 3 && r.right.right.val == 1, "bottom");
check(s.invertTree(null) == null, "null");`
    },
    {
      n: 100, slug: 'same-tree', title: 'Same Tree', diff: 'Easy',
      ask: 'Are two trees exactly the same, with the same shape and the same values?',
      example: '[1, 2, 3] and [1, 2, 3]  →  true',
      hint: 'Two trees are the same if their roots match and both pairs of subtrees match.',
      concept: 'Recursion on two trees at once. Handle the "one is empty" cases first.',
      trick: 'Both null: same. Exactly one null: different. Otherwise compare the values and recurse on (left, left) and (right, right).',
      time: 'O(n)', space: 'O(h)',
      java: String.raw`class Solution {
    public boolean isSameTree(TreeNode p, TreeNode q) {
        if (p == null && q == null) return true;
        if (p == null || q == null) return false;
        return p.val == q.val
            && isSameTree(p.left, q.left)
            && isSameTree(p.right, q.right);
    }
}`,
      test: String.raw`Solution s = new Solution();
check(s.isSameTree(T(1, 2, 3), T(1, 2, 3)), "a");
check(!s.isSameTree(T(1, 2), T(1, null, 2)), "b");
check(!s.isSameTree(T(1, 2, 1), T(1, 1, 2)), "c");
check(s.isSameTree(null, null), "d");`
    },
    {
      n: 101, slug: 'symmetric-tree', title: 'Symmetric Tree', diff: 'Easy',
      ask: 'Is the tree a mirror image of itself around its centre?',
      example: '[1, 2, 2, 3, 4, 4, 3]  →  true',
      hint: 'Compare the left subtree with the right subtree, but "outer" with "outer" and "inner" with "inner".',
      concept: 'Recursion over a pair of nodes, mirrored. It is like Same Tree, but the children are crossed over.',
      trick: 'mirror(a, b): both null is true, one null is false. Then a.val == b.val, and mirror(a.left, b.right), and mirror(a.right, b.left).',
      time: 'O(n)', space: 'O(h)',
      java: String.raw`class Solution {
    public boolean isSymmetric(TreeNode root) {
        return root == null || mirror(root.left, root.right);
    }

    private boolean mirror(TreeNode a, TreeNode b) {
        if (a == null && b == null) return true;
        if (a == null || b == null) return false;
        return a.val == b.val
            && mirror(a.left, b.right)
            && mirror(a.right, b.left);
    }
}`,
      test: String.raw`Solution s = new Solution();
check(s.isSymmetric(T(1, 2, 2, 3, 4, 4, 3)), "a");
check(!s.isSymmetric(T(1, 2, 2, null, 3, null, 3)), "b");
check(s.isSymmetric(T(1)), "c");`
    },
    {
      n: 543, slug: 'diameter-of-binary-tree', title: 'Diameter of Binary Tree', diff: 'Easy',
      ask: 'What is the longest path (counted in edges) between any two nodes in the tree?',
      example: '[1, 2, 3, 4, 5]  →  3   (4 → 2 → 1 → 3)',
      hint: 'The longest path that bends at a node uses the depth of its left side plus the depth of its right side.',
      concept: 'One recursive function can do two jobs: it returns a value to its parent (height) and quietly updates a running best answer.',
      trick: 'Compute heights bottom-up. At every node, left height + right height is a candidate for the diameter. Return 1 + max(left, right) upwards.',
      time: 'O(n)', space: 'O(h)',
      java: String.raw`class Solution {
    private int best = 0;

    public int diameterOfBinaryTree(TreeNode root) {
        height(root);
        return best;
    }

    private int height(TreeNode node) {
        if (node == null) return 0;
        int left = height(node.left);
        int right = height(node.right);
        best = Math.max(best, left + right);       // a path that bends here
        return 1 + Math.max(left, right);
    }
}`,
      test: String.raw`Solution s = new Solution();
check(s.diameterOfBinaryTree(T(1, 2, 3, 4, 5)) == 3, "a");
check(new Solution().diameterOfBinaryTree(T(1, 2)) == 1, "b");
check(new Solution().diameterOfBinaryTree(T(1)) == 0, "c");`
    },
    {
      n: 110, slug: 'balanced-binary-tree', title: 'Balanced Binary Tree', diff: 'Easy',
      ask: 'Is the tree height-balanced: at every node, do the left and right heights differ by at most 1?',
      example: '[3, 9, 20, null, null, 15, 7]  →  true',
      hint: 'You can check balance and measure height in the same pass. How could a height signal "unbalanced"?',
      concept: 'Return a special value (here -1) to carry bad news up the recursion, so you never compute heights twice.',
      trick: 'height() returns -1 as soon as any subtree is unbalanced, and that -1 bubbles all the way up. The tree is balanced if the final answer is not -1.',
      time: 'O(n)', space: 'O(h)',
      java: String.raw`class Solution {
    public boolean isBalanced(TreeNode root) {
        return height(root) != -1;
    }

    // returns the height, or -1 if this subtree is not balanced
    private int height(TreeNode node) {
        if (node == null) return 0;
        int left = height(node.left);
        if (left == -1) return -1;
        int right = height(node.right);
        if (right == -1) return -1;
        if (Math.abs(left - right) > 1) return -1;
        return 1 + Math.max(left, right);
    }
}`,
      test: String.raw`Solution s = new Solution();
check(s.isBalanced(T(3, 9, 20, null, null, 15, 7)), "a");
check(!s.isBalanced(T(1, 2, 2, 3, 3, null, null, 4, 4)), "b");
check(s.isBalanced(null), "c");`
    },
    {
      n: 102, slug: 'binary-tree-level-order-traversal', title: 'Binary Tree Level Order Traversal', diff: 'Medium',
      ask: 'List the node values level by level, from the top to the bottom, left to right.',
      example: '[3, 9, 20, null, null, 15, 7]  →  [[3], [9, 20], [15, 7]]',
      hint: 'You need to visit nodes in the order they were discovered. Which structure is first in, first out?',
      concept: 'Breadth-first search (BFS) with a queue. It explores the tree one layer at a time.',
      trick: 'At the start of each round, note how many nodes are in the queue. That is exactly one level. Process that many nodes, adding their children for the next round.',
      time: 'O(n)', space: 'O(n)',
      java: String.raw`class Solution {
    public List<List<Integer>> levelOrder(TreeNode root) {
        List<List<Integer>> levels = new ArrayList<>();
        if (root == null) return levels;
        Queue<TreeNode> queue = new ArrayDeque<>();
        queue.add(root);
        while (!queue.isEmpty()) {
            int size = queue.size();                 // nodes in this level
            List<Integer> level = new ArrayList<>();
            for (int i = 0; i < size; i++) {
                TreeNode node = queue.poll();
                level.add(node.val);
                if (node.left != null) queue.add(node.left);
                if (node.right != null) queue.add(node.right);
            }
            levels.add(level);
        }
        return levels;
    }
}`,
      test: String.raw`Solution s = new Solution();
check(s.levelOrder(T(3, 9, 20, null, null, 15, 7)).toString().equals("[[3], [9, 20], [15, 7]]"), "a");
check(s.levelOrder(T(1)).toString().equals("[[1]]"), "b");
check(s.levelOrder(null).toString().equals("[]"), "c");`
    },
    {
      n: 98, slug: 'validate-binary-search-tree', title: 'Validate Binary Search Tree', diff: 'Medium',
      ask: 'In a binary search tree every value in the left subtree is smaller, and every value in the right subtree is larger. Is this tree one?',
      example: '[5, 1, 4, null, null, 3, 6]  →  false   (3 sits in the right side of 5)',
      hint: 'Checking only parent and child is not enough. What range of values is allowed at each node?',
      concept: 'Pass information down the recursion. Each node must lie strictly between a lower and an upper limit inherited from its ancestors.',
      trick: 'Start with the limits (-infinity, +infinity). Going left tightens the upper limit to the parent value. Going right tightens the lower limit. Use long limits because a node can hold Integer.MIN_VALUE.',
      time: 'O(n)', space: 'O(h)',
      java: String.raw`class Solution {
    public boolean isValidBST(TreeNode root) {
        return valid(root, Long.MIN_VALUE, Long.MAX_VALUE);
    }

    private boolean valid(TreeNode node, long low, long high) {
        if (node == null) return true;
        if (node.val <= low || node.val >= high) return false;
        return valid(node.left, low, node.val)
            && valid(node.right, node.val, high);
    }
}`,
      test: String.raw`Solution s = new Solution();
check(s.isValidBST(T(2, 1, 3)), "a");
check(!s.isValidBST(T(5, 1, 4, null, null, 3, 6)), "b");
check(s.isValidBST(T(Integer.MIN_VALUE)), "c");
check(!s.isValidBST(T(2, 2, 2)), "d");`
    },
    {
      n: 235, slug: 'lowest-common-ancestor-of-a-binary-search-tree', title: 'Lowest Common Ancestor of a Binary Search Tree', diff: 'Medium',
      ask: 'Given two nodes of a binary search tree, find the lowest node that has both of them below it (or is one of them).',
      example: 'nodes 2 and 8 in [6, 2, 8, 0, 4, 7, 9]  →  6',
      hint: 'In a BST, where do both nodes sit relative to the current node if it is NOT the answer?',
      concept: 'Use the ordering property of a BST. You never need to search both sides.',
      trick: 'If both values are smaller than the current node, go left. If both are larger, go right. Otherwise the two nodes are on different sides (or one of them is the current node), so the current node is the answer.',
      time: 'O(h)', space: 'O(1)',
      java: String.raw`class Solution {
    public TreeNode lowestCommonAncestor(TreeNode root, TreeNode p, TreeNode q) {
        TreeNode node = root;
        while (node != null) {
            if (p.val < node.val && q.val < node.val) node = node.left;
            else if (p.val > node.val && q.val > node.val) node = node.right;
            else return node;                // they split here
        }
        return null;
    }
}`,
      test: String.raw`Solution s = new Solution();
TreeNode root = T(6, 2, 8, 0, 4, 7, 9, null, null, 3, 5);
check(s.lowestCommonAncestor(root, root.left, root.right).val == 6, "a");
check(s.lowestCommonAncestor(root, root.left, root.left.right).val == 2, "b");
check(s.lowestCommonAncestor(root, root.left.right.left, root.left.right.right).val == 4, "c");`
    },
    {
      n: 230, slug: 'kth-smallest-element-in-a-bst', title: 'Kth Smallest Element in a BST', diff: 'Medium',
      ask: 'Find the k-th smallest value in a binary search tree (counting from 1).',
      example: '[3, 1, 4, null, 2], k = 1  →  1',
      hint: 'What order does an in-order walk (left, node, right) visit the values of a BST in?',
      concept: 'In-order traversal of a BST visits values in sorted order. That connects tree shape with sorting.',
      trick: 'Walk in order with an explicit stack: go as far left as possible, pop a node (this is the next smallest), then move to its right child. Stop at the k-th pop. No need to visit the whole tree.',
      time: 'O(h + k)', space: 'O(h)',
      java: String.raw`class Solution {
    public int kthSmallest(TreeNode root, int k) {
        Deque<TreeNode> stack = new ArrayDeque<>();
        TreeNode node = root;
        while (node != null || !stack.isEmpty()) {
            while (node != null) {            // go as far left as possible
                stack.push(node);
                node = node.left;
            }
            node = stack.pop();               // next smallest value
            if (--k == 0) return node.val;
            node = node.right;
        }
        return -1;
    }
}`,
      test: String.raw`Solution s = new Solution();
check(s.kthSmallest(T(3, 1, 4, null, 2), 1) == 1, "a");
check(s.kthSmallest(T(5, 3, 6, 2, 4, null, null, 1), 3) == 3, "b");
check(s.kthSmallest(T(5, 3, 6, 2, 4, null, null, 1), 6) == 6, "c");`
    },
    {
      n: 124, slug: 'binary-tree-maximum-path-sum', title: 'Binary Tree Maximum Path Sum', diff: 'Hard',
      ask: 'A path can start and end at any nodes and goes through parent-child links. Find the largest possible sum of node values along a path.',
      example: '[-10, 9, 20, null, null, 15, 7]  →  42   (15 → 20 → 7)',
      hint: 'At each node, a path may "bend" using both children. But what can you hand upwards to the parent?',
      concept: 'The same bottom-up pattern as Diameter. A node reports its best one-sided gain to its parent, while the bent path is recorded separately.',
      trick: 'Ignore negative gains by using max(0, gain). At a node, the best bent path is node.val + leftGain + rightGain, which updates the global best. Return only node.val + max(leftGain, rightGain) upwards, because a parent can use just one side.',
      time: 'O(n)', space: 'O(h)',
      java: String.raw`class Solution {
    private int best = Integer.MIN_VALUE;

    public int maxPathSum(TreeNode root) {
        gain(root);
        return best;
    }

    // best sum of a path that starts at this node and goes down one side
    private int gain(TreeNode node) {
        if (node == null) return 0;
        int left = Math.max(0, gain(node.left));
        int right = Math.max(0, gain(node.right));
        best = Math.max(best, node.val + left + right);   // a path that bends here
        return node.val + Math.max(left, right);
    }
}`,
      test: String.raw`check(new Solution().maxPathSum(T(1, 2, 3)) == 6, "a");
check(new Solution().maxPathSum(T(-10, 9, 20, null, null, 15, 7)) == 42, "b");
check(new Solution().maxPathSum(T(-3)) == -3, "c");
check(new Solution().maxPathSum(T(2, -1)) == 2, "d");`
    }
  ]
});
