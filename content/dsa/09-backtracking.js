addDsa({
  id: 'backtracking', icon: '🧭', title: 'Backtracking',
  blurb: 'Try a choice, explore what follows, then undo the choice and try the next one. It is how you generate every subset, arrangement or solution to a puzzle.',
  problems: [
    {
      n: 78, slug: 'subsets', title: 'Subsets', diff: 'Medium',
      ask: 'Return every possible subset of a list of different numbers (including the empty one).',
      example: '[1, 2, 3]  →  [], [1], [1,2], [1,2,3], [1,3], [2], [2,3], [3]',
      hint: 'For each number there are two choices: take it, or leave it. How can recursion walk through all the choices?',
      concept: 'The backtracking template: choose, explore, un-choose. A shared "path" list is built up and then trimmed back after each recursive call.',
      trick: 'Every path you build IS a subset, so record a copy at the start of each call. A start index makes sure you only pick numbers that come later, which prevents the same subset in a different order.',
      time: 'O(n * 2^n)', space: 'O(n) for the recursion (the answer holds 2^n lists)',
      java: String.raw`class Solution {
    public List<List<Integer>> subsets(int[] nums) {
        List<List<Integer>> res = new ArrayList<>();
        build(nums, 0, new ArrayList<>(), res);
        return res;
    }

    private void build(int[] nums, int start, List<Integer> path, List<List<Integer>> res) {
        res.add(new ArrayList<>(path));                  // every path is a subset
        for (int i = start; i < nums.length; i++) {
            path.add(nums[i]);                           // choose
            build(nums, i + 1, path, res);               // explore
            path.remove(path.size() - 1);                // un-choose
        }
    }
}`,
      test: String.raw`Solution s = new Solution();
check(s.subsets(new int[]{1, 2, 3}).toString().equals("[[], [1], [1, 2], [1, 2, 3], [1, 3], [2], [2, 3], [3]]"), "a");
check(s.subsets(new int[]{0}).toString().equals("[[], [0]]"), "b");`
    },
    {
      n: 90, slug: 'subsets-ii', title: 'Subsets II', diff: 'Medium',
      ask: 'The same as Subsets, but the numbers may repeat. Return every different subset once.',
      example: '[1, 2, 2]  →  [], [1], [1,2], [1,2,2], [2], [2,2]',
      hint: 'If you sort the numbers, equal ones are neighbours. When is it a mistake to pick a number that equals its left neighbour?',
      concept: 'Avoiding duplicates in backtracking: sort first, then at each level never use the same value twice as the "first choice".',
      trick: 'Inside the loop, skip nums[i] when i > start and nums[i] == nums[i - 1]. That removes repeated branches but still allows [2, 2], where the second 2 is picked at a deeper level.',
      time: 'O(n * 2^n)', space: 'O(n) for the recursion',
      java: String.raw`class Solution {
    public List<List<Integer>> subsetsWithDup(int[] nums) {
        Arrays.sort(nums);
        List<List<Integer>> res = new ArrayList<>();
        build(nums, 0, new ArrayList<>(), res);
        return res;
    }

    private void build(int[] nums, int start, List<Integer> path, List<List<Integer>> res) {
        res.add(new ArrayList<>(path));
        for (int i = start; i < nums.length; i++) {
            if (i > start && nums[i] == nums[i - 1]) continue;   // same choice as before at this level
            path.add(nums[i]);
            build(nums, i + 1, path, res);
            path.remove(path.size() - 1);
        }
    }
}`,
      test: String.raw`Solution s = new Solution();
check(s.subsetsWithDup(new int[]{1, 2, 2}).toString().equals("[[], [1], [1, 2], [1, 2, 2], [2], [2, 2]]"), "a");
check(s.subsetsWithDup(new int[]{2, 1, 2}).size() == 6, "b");
check(s.subsetsWithDup(new int[]{0}).toString().equals("[[], [0]]"), "c");`
    },
    {
      n: 46, slug: 'permutations', title: 'Permutations', diff: 'Medium',
      ask: 'Return every possible ordering of a list of different numbers.',
      example: '[1, 2, 3]  →  [1,2,3], [1,3,2], [2,1,3], [2,3,1], [3,1,2], [3,2,1]',
      hint: 'At each position you may choose any number you have not used yet. How do you remember what is used?',
      concept: 'Backtracking with a "used" marker. Unlike subsets, order matters, so every unused number is available at every step.',
      trick: 'A boolean array tracks used numbers. Choose an unused number, mark it, recurse, then unmark it. When the path has n numbers, record a copy.',
      time: 'O(n * n!)', space: 'O(n) for the recursion',
      java: String.raw`class Solution {
    public List<List<Integer>> permute(int[] nums) {
        List<List<Integer>> res = new ArrayList<>();
        build(nums, new boolean[nums.length], new ArrayList<>(), res);
        return res;
    }

    private void build(int[] nums, boolean[] used, List<Integer> path, List<List<Integer>> res) {
        if (path.size() == nums.length) {
            res.add(new ArrayList<>(path));
            return;
        }
        for (int i = 0; i < nums.length; i++) {
            if (used[i]) continue;
            used[i] = true;                      // choose
            path.add(nums[i]);
            build(nums, used, path, res);        // explore
            path.remove(path.size() - 1);        // un-choose
            used[i] = false;
        }
    }
}`,
      test: String.raw`Solution s = new Solution();
check(s.permute(new int[]{1, 2, 3}).toString().equals("[[1, 2, 3], [1, 3, 2], [2, 1, 3], [2, 3, 1], [3, 1, 2], [3, 2, 1]]"), "a");
check(s.permute(new int[]{0, 1}).toString().equals("[[0, 1], [1, 0]]"), "b");
check(s.permute(new int[]{1}).toString().equals("[[1]]"), "c");`
    },
    {
      n: 39, slug: 'combination-sum', title: 'Combination Sum', diff: 'Medium',
      ask: 'Using numbers from a list, where each number may be used as many times as you like, find all different combinations that add up to the target.',
      example: '[2, 3, 6, 7], target 7  →  [[2, 2, 3], [7]]',
      hint: 'After picking a number, may you pick the same number again? What index should the next call start from?',
      concept: 'Backtracking where a choice can be repeated: recurse with the same index instead of i + 1.',
      trick: 'Pass the remaining target down. When it reaches 0, record the path. Skip numbers bigger than what remains. Starting the next call at index i (not 0) stops [2, 3] and [3, 2] from both appearing.',
      time: 'O(N^(T/M)) where T is the target and M the smallest number', space: 'O(T/M) for the recursion',
      java: String.raw`class Solution {
    public List<List<Integer>> combinationSum(int[] candidates, int target) {
        List<List<Integer>> res = new ArrayList<>();
        build(candidates, 0, target, new ArrayList<>(), res);
        return res;
    }

    private void build(int[] c, int start, int remain, List<Integer> path, List<List<Integer>> res) {
        if (remain == 0) {
            res.add(new ArrayList<>(path));
            return;
        }
        for (int i = start; i < c.length; i++) {
            if (c[i] > remain) continue;
            path.add(c[i]);
            build(c, i, remain - c[i], path, res);     // i, not i + 1: the same number can be reused
            path.remove(path.size() - 1);
        }
    }
}`,
      test: String.raw`Solution s = new Solution();
check(s.combinationSum(new int[]{2, 3, 6, 7}, 7).toString().equals("[[2, 2, 3], [7]]"), "a");
check(s.combinationSum(new int[]{2, 3, 5}, 8).toString().equals("[[2, 2, 2, 2], [2, 3, 3], [3, 5]]"), "b");
check(s.combinationSum(new int[]{2}, 1).isEmpty(), "c");`
    },
    {
      n: 40, slug: 'combination-sum-ii', title: 'Combination Sum II', diff: 'Medium',
      ask: 'Each number in the list may be used at most once, and the list can contain repeats. Find all different combinations that add up to the target.',
      example: '[10, 1, 2, 7, 6, 1, 5], target 8  →  [1,1,6], [1,2,5], [1,7], [2,6]',
      hint: 'This mixes two earlier ideas: skip duplicates (like Subsets II) and move on after each pick (like Subsets).',
      concept: 'Sort, then combine "no reuse" (recurse with i + 1) with "no duplicate branches" (skip equal neighbours at the same level).',
      trick: 'Because the array is sorted, once a number is bigger than what remains, every later number is too, so you can break out of the loop. That prunes lots of useless work.',
      time: 'O(2^n)', space: 'O(n) for the recursion',
      java: String.raw`class Solution {
    public List<List<Integer>> combinationSum2(int[] candidates, int target) {
        Arrays.sort(candidates);
        List<List<Integer>> res = new ArrayList<>();
        build(candidates, 0, target, new ArrayList<>(), res);
        return res;
    }

    private void build(int[] c, int start, int remain, List<Integer> path, List<List<Integer>> res) {
        if (remain == 0) {
            res.add(new ArrayList<>(path));
            return;
        }
        for (int i = start; i < c.length; i++) {
            if (c[i] > remain) break;                          // sorted: nothing later fits either
            if (i > start && c[i] == c[i - 1]) continue;       // skip duplicate branches
            path.add(c[i]);
            build(c, i + 1, remain - c[i], path, res);         // i + 1: each number is used once
            path.remove(path.size() - 1);
        }
    }
}`,
      test: String.raw`Solution s = new Solution();
check(s.combinationSum2(new int[]{10, 1, 2, 7, 6, 1, 5}, 8).toString().equals("[[1, 1, 6], [1, 2, 5], [1, 7], [2, 6]]"), "a");
check(s.combinationSum2(new int[]{2, 5, 2, 1, 2}, 5).toString().equals("[[1, 2, 2], [5]]"), "b");`
    },
    {
      n: 22, slug: 'generate-parentheses', title: 'Generate Parentheses', diff: 'Medium',
      ask: 'Write every valid combination of n pairs of round brackets.',
      example: 'n = 3  →  ((())), (()()), (())(), ()(()), ()()()',
      hint: 'When can you safely add an opening bracket? When can you add a closing one?',
      concept: 'Backtracking with rules that prune invalid branches early, so you never build a wrong string.',
      trick: 'Track how many "(" and ")" are used. You may add "(" while open < n. You may add ")" only while close < open. Every string that reaches length 2n is valid.',
      time: 'O(4^n / sqrt(n)) (the Catalan number)', space: 'O(n) for the recursion',
      java: String.raw`class Solution {
    public List<String> generateParenthesis(int n) {
        List<String> res = new ArrayList<>();
        build(n, 0, 0, new StringBuilder(), res);
        return res;
    }

    private void build(int n, int open, int close, StringBuilder sb, List<String> res) {
        if (sb.length() == 2 * n) {
            res.add(sb.toString());
            return;
        }
        if (open < n) {
            sb.append('(');
            build(n, open + 1, close, sb, res);
            sb.deleteCharAt(sb.length() - 1);
        }
        if (close < open) {
            sb.append(')');
            build(n, open, close + 1, sb, res);
            sb.deleteCharAt(sb.length() - 1);
        }
    }
}`,
      test: String.raw`Solution s = new Solution();
check(s.generateParenthesis(3).toString().equals("[((())), (()()), (())(), ()(()), ()()()]"), "a");
check(s.generateParenthesis(1).toString().equals("[()]"), "b");
check(s.generateParenthesis(4).size() == 14, "c");`
    },
    {
      n: 17, slug: 'letter-combinations-of-a-phone-number', title: 'Letter Combinations of a Phone Number', diff: 'Medium',
      ask: 'On an old phone keypad each digit 2-9 stands for letters (2 = abc, 3 = def ...). List every letter combination a digit string could spell.',
      example: '"23"  →  ad, ae, af, bd, be, bf, cd, ce, cf',
      hint: 'Each digit is a small menu of letters. Choosing one letter per digit is a recursion that is as deep as the number of digits.',
      concept: 'Backtracking over a fixed lookup table: one level of recursion per digit, one branch per letter.',
      trick: 'Store the letters in an array indexed by digit. At position i, loop over the letters of digits[i], append, recurse to i + 1, then remove the last letter. Handle the empty input separately.',
      time: 'O(4^n * n)', space: 'O(n) for the recursion',
      java: String.raw`class Solution {
    private static final String[] LETTERS =
        {"", "", "abc", "def", "ghi", "jkl", "mno", "pqrs", "tuv", "wxyz"};

    public List<String> letterCombinations(String digits) {
        List<String> res = new ArrayList<>();
        if (digits.isEmpty()) return res;
        build(digits, 0, new StringBuilder(), res);
        return res;
    }

    private void build(String digits, int i, StringBuilder sb, List<String> res) {
        if (i == digits.length()) {
            res.add(sb.toString());
            return;
        }
        for (char c : LETTERS[digits.charAt(i) - '0'].toCharArray()) {
            sb.append(c);
            build(digits, i + 1, sb, res);
            sb.deleteCharAt(sb.length() - 1);
        }
    }
}`,
      test: String.raw`Solution s = new Solution();
check(s.letterCombinations("23").toString().equals("[ad, ae, af, bd, be, bf, cd, ce, cf]"), "a");
check(s.letterCombinations("").isEmpty(), "b");
check(s.letterCombinations("2").toString().equals("[a, b, c]"), "c");
check(s.letterCombinations("79").size() == 16, "d");`
    },
    {
      n: 131, slug: 'palindrome-partitioning', title: 'Palindrome Partitioning', diff: 'Medium',
      ask: 'Cut a string into pieces so that every piece is a palindrome. Return all the ways to do it.',
      example: '"aab"  →  [a, a, b] and [aa, b]',
      hint: 'Try every possible first piece. Only continue if that piece is a palindrome.',
      concept: 'Backtracking over cut positions. The "choice" is where the next piece ends.',
      trick: 'From position start, try every end. If s[start..end] is a palindrome, add it to the path and recurse from end + 1. When start reaches the end of the string, the path is a complete answer.',
      time: 'O(n * 2^n)', space: 'O(n) for the recursion',
      java: String.raw`class Solution {
    public List<List<String>> partition(String s) {
        List<List<String>> res = new ArrayList<>();
        build(s, 0, new ArrayList<>(), res);
        return res;
    }

    private void build(String s, int start, List<String> path, List<List<String>> res) {
        if (start == s.length()) {
            res.add(new ArrayList<>(path));
            return;
        }
        for (int end = start; end < s.length(); end++) {
            if (!isPalindrome(s, start, end)) continue;
            path.add(s.substring(start, end + 1));
            build(s, end + 1, path, res);
            path.remove(path.size() - 1);
        }
    }

    private boolean isPalindrome(String s, int l, int r) {
        while (l < r) {
            if (s.charAt(l++) != s.charAt(r--)) return false;
        }
        return true;
    }
}`,
      test: String.raw`Solution s = new Solution();
check(s.partition("aab").toString().equals("[[a, a, b], [aa, b]]"), "a");
check(s.partition("a").toString().equals("[[a]]"), "b");
check(s.partition("aaa").size() == 4, "c");`
    },
    {
      n: 79, slug: 'word-search', title: 'Word Search', diff: 'Medium',
      ask: 'Can a word be traced in a grid of letters by moving up, down, left or right, without using the same cell twice?',
      example: 'ABCCED in [[A,B,C,E],[S,F,C,S],[A,D,E,E]]  →  true',
      hint: 'Start at every cell that matches the first letter, then explore the four neighbours. How do you avoid reusing a cell?',
      concept: 'Backtracking on a grid (a form of depth-first search). Mark the cell as visited, explore, then restore it.',
      trick: 'Temporarily overwrite the current cell with a symbol like "#" so it cannot be reused, then put the real letter back after exploring. This avoids a separate visited array.',
      time: 'O(m * n * 3^L) for a word of length L', space: 'O(L) for the recursion',
      java: String.raw`class Solution {
    public boolean exist(char[][] board, String word) {
        for (int r = 0; r < board.length; r++) {
            for (int c = 0; c < board[0].length; c++) {
                if (search(board, word, 0, r, c)) return true;
            }
        }
        return false;
    }

    private boolean search(char[][] b, String word, int i, int r, int c) {
        if (i == word.length()) return true;
        if (r < 0 || c < 0 || r >= b.length || c >= b[0].length || b[r][c] != word.charAt(i)) return false;
        char saved = b[r][c];
        b[r][c] = '#';                                   // mark as used
        boolean found = search(b, word, i + 1, r + 1, c) || search(b, word, i + 1, r - 1, c)
                     || search(b, word, i + 1, r, c + 1) || search(b, word, i + 1, r, c - 1);
        b[r][c] = saved;                                 // restore
        return found;
    }
}`,
      test: String.raw`Solution s = new Solution();
char[][] b = {{'A', 'B', 'C', 'E'}, {'S', 'F', 'C', 'S'}, {'A', 'D', 'E', 'E'}};
check(s.exist(b, "ABCCED"), "a");
check(s.exist(b, "SEE"), "b");
check(!s.exist(b, "ABCB"), "c");
check(s.exist(new char[][]{{'a'}}, "a"), "d");`
    },
    {
      n: 51, slug: 'n-queens', title: 'N-Queens', diff: 'Hard',
      ask: 'Place n chess queens on an n x n board so that no two queens attack each other. Return every arrangement.',
      example: 'n = 4  →  2 solutions, for example  .Q.. / ...Q / Q... / ..Q.',
      hint: 'Place one queen per row. Which columns and diagonals are already taken?',
      concept: 'A classic backtracking puzzle: place a queen row by row, and abandon a branch as soon as a placement is impossible.',
      trick: 'Two cells share a diagonal when row + col is equal (one direction) or row - col is equal (the other). Keep three boolean arrays for columns and the two diagonals, so each placement check takes O(1).',
      time: 'O(n!)', space: 'O(n)',
      java: String.raw`class Solution {
    public List<List<String>> solveNQueens(int n) {
        List<List<String>> res = new ArrayList<>();
        place(0, n, new int[n], new boolean[n], new boolean[2 * n], new boolean[2 * n], res);
        return res;
    }

    private void place(int row, int n, int[] colOf, boolean[] cols, boolean[] diag1, boolean[] diag2,
                       List<List<String>> res) {
        if (row == n) {
            List<String> board = new ArrayList<>();
            for (int r = 0; r < n; r++) {
                char[] line = new char[n];
                Arrays.fill(line, '.');
                line[colOf[r]] = 'Q';
                board.add(new String(line));
            }
            res.add(board);
            return;
        }
        for (int c = 0; c < n; c++) {
            int d1 = row + c, d2 = row - c + n;          // the two diagonals through (row, c)
            if (cols[c] || diag1[d1] || diag2[d2]) continue;
            cols[c] = diag1[d1] = diag2[d2] = true;      // choose
            colOf[row] = c;
            place(row + 1, n, colOf, cols, diag1, diag2, res);
            cols[c] = diag1[d1] = diag2[d2] = false;     // un-choose
        }
    }
}`,
      test: String.raw`Solution s = new Solution();
check(s.solveNQueens(4).toString().equals("[[.Q.., ...Q, Q..., ..Q.], [..Q., Q..., ...Q, .Q..]]"), "n4");
check(s.solveNQueens(1).toString().equals("[[Q]]"), "n1");
check(s.solveNQueens(6).size() == 4, "n6");
check(s.solveNQueens(8).size() == 92, "n8");`
    }
  ]
});
