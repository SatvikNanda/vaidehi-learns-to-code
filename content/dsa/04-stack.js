addDsa({
  id: 'stack', icon: '🥞', title: 'Stack',
  blurb: 'Last in, first out, like a pile of plates. Stacks are perfect for matching pairs, undoing things and "what is the next bigger one?" questions.',
  problems: [
    {
      n: 20, slug: 'valid-parentheses', title: 'Valid Parentheses', diff: 'Easy',
      ask: 'A text contains only brackets: ( ) [ ] { }. Is every bracket closed by the right kind, in the right order?',
      example: '"()[]{}"  →  true      "(]"  →  false',
      hint: 'The most recently opened bracket must be the first one to close. What structure works like that?',
      concept: 'A stack gives you the most recent item first (LIFO). Nested structures such as brackets, HTML tags and function calls all behave this way.',
      trick: 'When you see an opening bracket, push the closing bracket you expect. When you see a closing bracket, it must equal the one on top of the stack. At the end the stack must be empty.',
      time: 'O(n)', space: 'O(n)',
      java: String.raw`class Solution {
    public boolean isValid(String s) {
        Deque<Character> stack = new ArrayDeque<>();
        for (char c : s.toCharArray()) {
            if (c == '(') stack.push(')');
            else if (c == '[') stack.push(']');
            else if (c == '{') stack.push('}');
            else if (stack.isEmpty() || stack.pop() != c) return false;
        }
        return stack.isEmpty();
    }
}`,
      test: String.raw`Solution s = new Solution();
check(s.isValid("()[]{}"), "a");
check(!s.isValid("(]"), "b");
check(!s.isValid("([)]"), "c");
check(s.isValid("{[]}"), "d");
check(!s.isValid("("), "e");
check(!s.isValid("]"), "f");`
    },
    {
      n: 155, slug: 'min-stack', title: 'Min Stack', diff: 'Medium',
      ask: 'Design a stack that supports push, pop, top and also tells you the smallest value in it, all in constant time.',
      example: 'push -2, push 0, push -3, getMin → -3, pop, top → 0, getMin → -2',
      hint: 'When something is popped, how could you know what the minimum was before it was pushed?',
      concept: 'Store extra information with each item. Here every item remembers "the minimum so far" at the moment it was pushed.',
      trick: 'Push a pair {value, minimumSoFar}. The minimum of the whole stack is always in the top pair, and popping automatically restores the previous minimum.',
      time: 'O(1) for every operation', space: 'O(n)',
      java: String.raw`class MinStack {
    private final Deque<int[]> stack = new ArrayDeque<>();   // {value, min so far}

    public void push(int val) {
        int min = stack.isEmpty() ? val : Math.min(val, stack.peek()[1]);
        stack.push(new int[]{val, min});
    }

    public void pop() {
        stack.pop();
    }

    public int top() {
        return stack.peek()[0];
    }

    public int getMin() {
        return stack.peek()[1];
    }
}`,
      test: String.raw`MinStack m = new MinStack();
m.push(-2); m.push(0); m.push(-3);
check(m.getMin() == -3, "min1");
m.pop();
check(m.top() == 0, "top");
check(m.getMin() == -2, "min2");`
    },
    {
      n: 150, slug: 'evaluate-reverse-polish-notation', title: 'Evaluate Reverse Polish Notation', diff: 'Medium',
      ask: 'Evaluate a maths expression written with the operator AFTER its numbers, like "2 1 + 3 *".',
      example: '["2", "1", "+", "3", "*"]  →  9   ((2 + 1) x 3)',
      hint: 'When you meet an operator, which two numbers does it use?',
      concept: 'A stack evaluates postfix expressions directly. This is how many calculators and compilers work.',
      trick: 'Push numbers. On an operator, pop two numbers, apply it, and push the result. The order matters for - and /: the first number popped is the RIGHT operand.',
      time: 'O(n)', space: 'O(n)',
      java: String.raw`class Solution {
    public int evalRPN(String[] tokens) {
        Deque<Integer> stack = new ArrayDeque<>();
        for (String t : tokens) {
            switch (t) {
                case "+": stack.push(stack.pop() + stack.pop()); break;
                case "*": stack.push(stack.pop() * stack.pop()); break;
                case "-": { int b = stack.pop(), a = stack.pop(); stack.push(a - b); break; }
                case "/": { int b = stack.pop(), a = stack.pop(); stack.push(a / b); break; }
                default: stack.push(Integer.parseInt(t));
            }
        }
        return stack.pop();
    }
}`,
      test: String.raw`Solution s = new Solution();
check(s.evalRPN(new String[]{"2", "1", "+", "3", "*"}) == 9, "a");
check(s.evalRPN(new String[]{"4", "13", "5", "/", "+"}) == 6, "b");
check(s.evalRPN(new String[]{"10", "6", "9", "3", "+", "-11", "*", "/", "*", "17", "+", "5", "+"}) == 22, "c");`
    },
    {
      n: 739, slug: 'daily-temperatures', title: 'Daily Temperatures', diff: 'Medium',
      ask: 'For each day, how many days must you wait for a warmer temperature? Use 0 if it never happens.',
      example: '[73, 74, 75, 71, 69, 72, 76, 73]  →  [1, 1, 4, 2, 1, 1, 0, 0]',
      hint: 'Days that are still waiting for a warmer day are the ones to remember.',
      concept: 'A monotonic stack: it holds items in sorted order, and a new item removes everything it "beats".',
      trick: 'Keep a stack of day indexes whose temperatures are falling. When today is warmer than the day on top, that day has found its answer (today - that day). Pop it, and repeat, then push today.',
      time: 'O(n)', space: 'O(n)',
      java: String.raw`class Solution {
    public int[] dailyTemperatures(int[] temperatures) {
        int n = temperatures.length;
        int[] wait = new int[n];
        Deque<Integer> stack = new ArrayDeque<>();      // indexes still waiting
        for (int i = 0; i < n; i++) {
            while (!stack.isEmpty() && temperatures[i] > temperatures[stack.peek()]) {
                int day = stack.pop();
                wait[day] = i - day;
            }
            stack.push(i);
        }
        return wait;
    }
}`,
      test: String.raw`Solution s = new Solution();
check(Arrays.equals(s.dailyTemperatures(new int[]{73, 74, 75, 71, 69, 72, 76, 73}), new int[]{1, 1, 4, 2, 1, 1, 0, 0}), "a");
check(Arrays.equals(s.dailyTemperatures(new int[]{30, 40, 50, 60}), new int[]{1, 1, 1, 0}), "b");
check(Arrays.equals(s.dailyTemperatures(new int[]{30, 60, 90}), new int[]{1, 1, 0}), "c");`
    },
    {
      n: 84, slug: 'largest-rectangle-in-histogram', title: 'Largest Rectangle in Histogram', diff: 'Hard',
      ask: 'Bars of width 1 stand in a row. Find the area of the largest rectangle that fits inside them.',
      example: '[2, 1, 5, 6, 2, 3]  →  10   (the bars 5 and 6, width 2, height 5)',
      hint: 'For each bar, how far can a rectangle of that bar\'s height stretch to the left and right?',
      concept: 'A monotonic stack of increasing heights. When a shorter bar arrives, taller bars on the stack are finished and their rectangles can be measured.',
      trick: 'Pop each taller bar when a shorter one comes. Its rectangle runs from just after the new stack top to just before the current index. Add a final bar of height 0 so everything gets popped.',
      time: 'O(n)', space: 'O(n)',
      java: String.raw`class Solution {
    public int largestRectangleArea(int[] heights) {
        int n = heights.length, best = 0;
        Deque<Integer> stack = new ArrayDeque<>();      // indexes with increasing heights
        for (int i = 0; i <= n; i++) {
            int h = (i == n) ? 0 : heights[i];          // the extra 0 flushes the stack
            while (!stack.isEmpty() && heights[stack.peek()] > h) {
                int height = heights[stack.pop()];
                int left = stack.isEmpty() ? -1 : stack.peek();
                best = Math.max(best, height * (i - left - 1));
            }
            stack.push(i);
        }
        return best;
    }
}`,
      test: String.raw`Solution s = new Solution();
check(s.largestRectangleArea(new int[]{2, 1, 5, 6, 2, 3}) == 10, "a");
check(s.largestRectangleArea(new int[]{2, 4}) == 4, "b");
check(s.largestRectangleArea(new int[]{1}) == 1, "c");
check(s.largestRectangleArea(new int[]{2, 2, 2}) == 6, "d");`
    }
  ]
});
