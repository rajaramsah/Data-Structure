//  Asked In :ORACLE ,Goldman sachs

// Valid Parentheses 

function isValid(s) {
    let stack = [];
    let map = {
        ')': '(',
        '}': '{',
        ']': '['
    };

    for (let char of s) {
        if (char === '(' || char === '{' || char === '[') {
            stack.push(char);
        } else {
            if (stack.pop() != map[char]) {
                return false;
            }
        }
    }

    return stack.length === 0;
}

//Example usage:
console.log(isValid("()"));        // true
// console.log(isValid("()[]{}"));    // true
// console.log(isValid("(]"));        // false
// console.log(isValid("([)]"));      // false
// console.log(isValid("{[]}"));      // true




// Min Stack


// var MinStack = function () {
//     this.stack = [];
//     this.minStack = [];
// };


// MinStack.prototype.push = function (val) {
//     this.stack.push(val);
//
//     if (this.minStack.length == 0 ||val <= this.minStack[this.minStack.length - 1]) {
//         this.minStack.push(val);
//     }
// };


// MinStack.prototype.pop = function () {
//     const removed = this.stack.pop();
//     if (removed == this.minStack[this.minStack.length - 1]) {
//         this.minStack.pop();
//     }
// };


// MinStack.prototype.top = function () {
//     return this.stack[this.stack.length - 1];
// };


// MinStack.prototype.getMin = function () {
//     return this.minStack[this.minStack.length - 1];
// };

//  Example usage:
// const minStack = new MinStack();
// minStack.push(-2);
// minStack.push(0);
// minStack.push(-3);
// console.log(minStack.getMin()); // → -3
// minStack.pop();
// console.log(minStack.top());    // → 0
// console.log(minStack.getMin()); // → -2



// How it works:

// stack: stores all elements normally.

// minStack: keeps track of the minimum element at each step.

// When you push, you also update minStack if the new value is smaller or equal to the current minimum.

// When you pop, you remove from both stacks if the popped value was the minimum.



// Validate Stack Sequence



// var validateStackSequences = function (pushed, popped) {
//     const stack = [];
//     let j = 0;

//     for (let val of pushed) {
//         stack.push(val);

//         while (stack.length && stack[stack.length - 1] == popped[j]) {
//             stack.pop();
//             j++;
//         }
//     }

//     return stack.length == 0;
// };

// console.log(validateStackSequences([1, 2, 3, 4, 5], [4, 5, 3, 2, 1])); // true
// console.log(validateStackSequences([1, 2, 3, 4, 5], [4, 3, 5, 1, 2])); // false




//  Remove Adjacent Duplicates

// var removeDuplicates = function (s) {
//     const stack = [];

//     for (let ch of s) {
//         if (stack.length && stack[stack.length - 1] === ch) {
//             stack.pop(); // remove duplicate
//         } else {
//             stack.push(ch);
//         }
//     }

//     return stack.join('');
// };
// console.log(removeDuplicates("abbaca")); // "ca"
// console.log(removeDuplicates("azxxzy")); // "ay"




//  Decode string


// var decodeString = function (s) {
//     let numStack = [];
//     let strStack = [];
//     let currStr = '';
//     let num = 0;

//     for (let ch of s) {
//         if (!isNaN(ch)) {
//             num = num * 10 + Number(ch); // handle multi-digit numbers
//         } else if (ch === '[') {
//             numStack.push(num);
//             strStack.push(currStr);
//             num = 0;
//             currStr = '';
//         } else if (ch === ']') {
//             let repeatTimes = numStack.pop();
//             let prevStr = strStack.pop();
//             currStr = prevStr + currStr.repeat(repeatTimes);
//         } else {
//             currStr += ch; // build string
//         }
//     }

//     return currStr;
// };
// console.log(decodeString("3[a]2[bc]"));     // "aaabcbc"
// console.log(decodeString("3[a2[c]]"));      // "accaccacc"
// console.log(decodeString("2[abc]3[cd]ef")); // "abcabccdcdcdef"



//  Next Greater Element (Important)


// var nextGreaterElements = function (nums) {
//     const n = nums.length;
//     const res = new Array(n).fill(-1);
//     const stack = [];

//     for (let i = 0; i < 2 * n; i++) {
//         const num = nums[i % n];
//         while (stack.length && nums[stack[stack.length - 1]] < num) {
//             const index = stack.pop();
//             res[index] = num;
//         }
//         if (i < n) stack.push(i);
//     }

//     return res;
// };
// console.log(nextGreaterElements([1, 2, 1])); // [2, -1, 2]
// console.log(nextGreaterElements([5, 4, 3, 2, 1])); // [-1,5,5,5,5]



//  Trapping Rain Water (Important) Logic – Two Pointer Approach (Efficient O(n))Asked In :

//  Asked In :Amazon Google


// var trap = function (height) {
//     let left = 0, right = height.length - 1;
//     let leftMax = 0, rightMax = 0, water = 0;

//     while (left < right) {
//         if (height[left] < height[right]) {
//             if (height[left] >= leftMax) {
//                 leftMax = height[left];
//             } else {
//                 water += leftMax - height[left];
//             }
//             left++;
//         } else {
//             if (height[right] >= rightMax) {
//                 rightMax = height[right];
//             } else {
//                 water += rightMax - height[right];
//             }
//             right--;
//         }
//     }

//     return water;
// };
// console.log(trap([0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1])); // 6
// console.log(trap([4, 2, 0, 3, 2, 5]));             // 9



//  Stock Span This gives O(1) amortized time per query.


// var StockSpanner = function () {
//     this.stack = []; // each element: [price, span]
// };

// StockSpanner.prototype.next = function (price) {
//     let span = 1;

//     while (this.stack.length && this.stack[this.stack.length - 1][0] <= price) {
//         span += this.stack.pop()[1];
//     }

//     this.stack.push([price, span]);
//     return span;
// };
// const stockSpanner = new StockSpanner();
// console.log(stockSpanner.next(100)); // 1
// console.log(stockSpanner.next(80));  // 1
// console.log(stockSpanner.next(60));  // 1
// console.log(stockSpanner.next(70));  // 2
// console.log(stockSpanner.next(60));  // 1
// console.log(stockSpanner.next(75));  // 4
// console.log(stockSpanner.next(85));  // 6


// Maximum area in Histogram (Important)

// Asked In :softtech Qualcomm ORACLE Google


// ✅ Problem
// Given an array heights where each element represents the height of a histogram bar,
// find the largest rectangle area that can be formed inside the histogram.

// 💡 Example
// Input: heights = [2,1,5,6,2,3]
// Output: 10

// Explanation:
// The rectangle formed by bars [5,6] gives area 5×2 = 10.

// 🧠 Logic – Monotonic Stack (Efficient O(n))
// We use a stack to store indices of bars in increasing height order.
// Algorithm:


// Iterate through all bars.


// For each bar:


// While the current bar is shorter than the top of the stack:


// Pop from the stack → that bar’s height forms a rectangle.


// Compute area = height[top] × width,
// where width = currentIndex - stackTopAfterPop - 1.




// Push the current index.




// After loop, pop remaining bars and calculate areas.


// Track the maximum area found.



// ✅ Complete JavaScript Solution

// var largestRectangleArea = function (heights) {
//     const stack = []; // stores indices
//     let maxArea = 0;

//     for (let i = 0; i <= heights.length; i++) {
//         const currHeight = i === heights.length ? 0 : heights[i];

//         while (stack.length && currHeight < heights[stack[stack.length - 1]]) {
//             const top = stack.pop();
//             const height = heights[top];
//             const width = stack.length === 0 ? i : i - stack[stack.length - 1] - 1;
//             maxArea = Math.max(maxArea, height * width);
//         }

//         stack.push(i);
//     }

//     return maxArea;
// };


// 🧩 Example Run
// console.log(largestRectangleArea([2, 1, 5, 6, 2, 3])); // 10
// console.log(largestRectangleArea([2, 4]));         // 4
// console.log(largestRectangleArea([6, 2, 5, 4, 5, 1, 6])); // 12


// 🧮 How it works (for [2,1,5,6,2,3])


// Push 0 → [0]


// At i=1, 1 < 2 → pop 2 → area = 2*1 = 2


// Push 1 → [1]


// At i=2, push → [1,2]


// At i=3, push → [1,2,3]


// At i=4, 2 < 6 → pop 6 (area=6×1=6), then 5 (area=5×2=10) ✅


// Continue until done → maxArea = 10



// Would you like me to show a step-by-step stack visualization for [2,1,5,6,2,3] to make it crystal clear?






