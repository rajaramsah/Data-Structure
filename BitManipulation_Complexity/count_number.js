

// Write a function that takes an unsigned integer and returns the number of '1' bits it has (also known as the Hamming weight).
/**
 * @param {number} n - a positive integer
 * @return {number}
 */

// asked:-tcs

var hammingWeight = function (n) {

    let count = 0;
    while (n !== 0) {
        count += n & 1;
        n >>>= 1;
    }
    return count;
    
};




// Given a positive integer, check whether it has alternating bits: namely, if two adjacent bits will always have different values.

//  

// Example 1:

// Input: n = 5

// Output: true



/**
 * @param {number} n
 * @return {boolean}
 */
var hasAlternatingBits = function (n) {

    let x = n ^ (n >> 1);
    return (x & (x + 1)) === 0;
    
};


// Set Kth Bit

// Asked In :

// Visa
// FactSet
// Qualcomm

/**
 * @param {number} n - a positive integer
 * @param {number} k - a positive integer
 * @return {number}
 */
var setBit = function(n, k) {
    return n | (1 << k);
};


// Asked In :paypal


// Given an array with 2n+1 integers, n elements appear twice in arbitrary places in the array and a single integer appears only once somewhere inside.

// Write a program to find the single integer that appears only once.




// Example 1

// Input : { 1, 1, 2, 2, 3, 3, 4, 4, 5}

// Output : 5




/**
 * @param {number[]} arr
 * @return {number}
 */
var missing_elements = function (arr) {

    let result = 0;
    for (let num of arr) {
        result ^= num;
       
    }
    return result;
    
};




// Given a 32-bit integer num, return a string representing its hexadecimal representation. For negative integers, Two's complement method is used.

// All the letters in the answer string should be lowercase characters, and there should not be any leading zeros in the answer except for the zero itself.




/**
 * @param {number} num
 * @return {string}
 */
var toHex = function (num) {
    if (num === 0) return "0";
    return (num >>> 0).toString(16);
    
    
};



// You are given an integer array arr. Sort the integers in the array in ascending order by the number of 1's in their binary representation and in case of two or more integers have the same number of 1's you have to sort them in ascending order.

// Return the array after sorting it.

//  

// Example 1:

// Input: arr = [0,1,2,3,4,5,6,7,8]

// Output: [0,1,2,4,8,3,5,6,7]



/**
 * @param {number[]} arr
 * @return {number[]}
 */
var sortByBits = function(arr) {
    return arr.sort((a, b) => {
        let countA = a.toString(2).split('1').length - 1;
        let countB = b.toString(2).split('1').length - 1;

        if (countA === countB) return a - b;
        return countA - countB;

    });
};




// Asked In :Amazon Goldman sachs

//DIvide two integers


/**
 * @param {number} dividend
 * @param {number} divisor
 * @return {number}
 */
var divide = function (dividend, divisor) {

    let int_max = 2 ** 31 - 1;
    let int_min = -(2 ** 31);

    if (dividend === int_min && divisor === -1) return int_max;
    if (dividend === int_min && divisor === 1) return int_min;

    let negative = (dividend < 0) !== (divisor < 0);

    let a = Math.abs(dividend);
    let b = Math.abs(divisor);

    let result = 0;

    let i = 31;

    while (a >= b) {
        if (i < 0) break;
        if ((a >>> i) >= b) {
            result += 1 << i;
            a -= b << i;
        }
        i--;

    }
    return negative ? -result : result;
    
};



console.log(divide(10, 3));    // 3
console.log(divide(7, -3));    // -2
console.log(divide(0, 1));     // 0
console.log(divide(1, 1));     // 1
console.log(divide(-2147483648, -1));







//Rotate Array -1

// Given an integer array nums, rotate the array to the right by k steps, where k is non-negative.


/**
 * @param {number[]} nums
 * @param {number} k
 * @return {void} Do not return anything, modify nums in-place instead.
 */
var rotate = function(nums, k) {
    let n = nums.length;
    k = k % n;

    for (let i = 0; i < k; i++){
        let last = nums.pop();

        nums.unshift(last);
    }
    
    return nums;
};



// Rotate Array -2


// Given an integer array nums, rotate the array to the right by k steps, where k is non-negative.


/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number[]} 
 */
var rotate = function(nums, k) {
    let n = nums.length;
    k = k % n;


    let rotated = nums.slice(n - k).concat(nums.slice(0, n - k));

    for (let i = 0; i < n; i++){
        nums[i] = rotated[i];

    }
    return nums;
};



// Rotate Array -3

// Asked In :softtech

// Given an integer array nums, rotate the array to the right by k steps, where k is non-negative.

// Try to Solve in time Complexity 0(n) without any extra Space.



/**
 * @param {number[]} nums
 * @param {number} k
 * @return {void} Do not return anything, modify nums in-place instead.
 */
var rotate = function(nums, k) {

    let n = nums.length;
    k = k % n;
    let reverse = (start, end) => {

        while (start < end) {
            [nums[start], nums[end] ]= [nums[end], nums[start]];
            start++;
            end--;
        }

        return nums;

    };
    reverse(0, n - 1);
    reverse(0, k - 1);
    reverse(k, n - 1);
    
}


// Disappearing Elements

// Asked In :Optum Labs


// Given an Array (arr) of size n. It only contains elements from range [1,n].

// Return an Array of all integers in the range [1,n] that do not appear in the array.




/**
 * @param {number[]} arr
 * @return {number[]}
 */
var missing_elements = function (arr) {


    let n = arr.length;
    let seen = new Set(arr);
    let result = [];

    for (let i = 1; i <= n; i++){
        if (!seen.has(i)) result.push(i);
    }
    return result;
    
};




