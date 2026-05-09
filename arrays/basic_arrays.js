//? 1.👍 Given an array find the maximum in it and return it

// let arr = [3, 10, 6, 21, 8];
// function find_maximum(arr, length) {

//     let max = arr[0];
//     for (let num of arr) {
//         if (num > max) {
//             max = num;
//         }

//     }
//     return max;
// }

// console.log(find_maximum(arr));
//! Output: 21



//? 2.👍 Complete the function to find the minimum in the array and return it

//let arr = [3, 10, 6, 21, 8];
// function find_minimum(arr, length) {


//     let min = arr[0];
//     for (let num of arr) {
//         if (num < min) {
//             min = num;
//         }
//     }
//     return min;

// }

// console.log(find_minimum(arr));
//! output 3


//? 3.👍 Write a program to declare an array of size n and store the numbers 1,2,3,4 ...n in the array and return the array.

// function store_numbers(n) {

//     let arr = [];
//     for (let i = 1; i <= n; i++) {
//         arr.push(i);
//     }
//     return arr;
// }


// console.log(store_numbers(5));
//! Output: [1, 2, 3, 4, 5]



// function delete_numbers(arr) {
//     arr.length = 0; //delete all elements
//     arr.splice(3);
// }

// let arr = [1, 2, 3, 4];
// delete_numbers(arr);

// console.log(arr);



//? 4.👍 Write a program to store first n prime numbers in an array . After storing return the array


// function printPrimes(n) {
//     for (let i = 2; i <= n; i++) {
//         let isPrime = true;

//         for (let j = 2; j < i; j++) {
//             if (i % j == 0) {
//                 isPrime = false;
//                 break;
//             }
//         }

//         if (isPrime) {
//             console.log(i);
//         }
//     }
// }

// printPrimes(20);
// //! Output 2, 3, 5, 7, 11, 13, 17, 19


//? 5.👍 SubArrays

function print_subarray(arr, length) {
    for (let i = 0; i <= arr.length - length; i++) {
        let subarray = [];
        for (let j = i; j < i + length; j++) {
            subarray.push(arr[j]);
        }
        console.log(subarray);
    }
}
let arr = [1, 2, 3, 4, 5];
print_subarray(arr, 3);
//! Output:
// [ 1, 2, 3 ]
// [ 2, 3, 4 ]
// [ 3, 4, 5 ]



//? 6.👍 Given an array find the maximum sum subarray. Return the maximum sum of the subarray


// function find_maximum_subarray(arr, length) {
//     let maxSum = arr[0];
//     let currentSum = arr[0];

//     for (let i = 1; i < length; i++) {

//         currentSum = Math.max(arr[i], currentSum + arr[i]);
//         maxSum = Math.max(maxSum, currentSum);
//     }

//     return maxSum;
// }
// let arr = [-2, 3, -1, 5, -4];
// console.log(find_maximum_subarray(arr, arr.length));
//! Output: 7  (SubArray : [3, -1, 5])


//?7.👍 Given an array of positive integers arr, return the sum of all possible odd-length SubArrays of arr. A subarray is a contiguous subsequence of the array.


// function sumOddLengthSubArrays(arr) {
//     let total = 0;

// start index
//     for (let i = 0; i < arr.length; i++) {

// end index
//         for (let j = i; j < arr.length; j++) {

// check odd length
//             if ((j - i + 1) % 2 !== 0) {

// add subarray sum
//                 for (let k = i; k <= j; k++) {
//                     total += arr[k];
//                 }
//             }
//         }
//     }

//     return total;
// }

// console.log(sumOddLengthSubArrays([1, 4, 2, 5, 3]));
//! Output: 58


// It generates odd-length SubArrays:

// Length 1:
// [1], [4], [2], [5], [3] = 15

// Length 3:
// [1,4,2], [4,2,5], [2,5,3]= 33

// Length 5:
// [1,4,2,5,3]= 10

// It sums everything → 58






// function maxFromBothDiagonals(matrix) {
//     let n = matrix.length;
//     let maxVal = -Infinity;

//     for (let i = 0; i < n; i++) {

//         maxVal = Math.max(maxVal, matrix[i][i]);


//         maxVal = Math.max(maxVal, matrix[i][n - 1 - i]);
//     }

//     return maxVal;
// }
// let m = [
//     [1, 2, 3],
//     [4, 9, 6],
//     [7, 8, 5]
// ];

// console.log(maxFromBothDiagonals(m)); // 9



// let arr = [];

// arr.push(1, 2, 3, 4);
// console.log(arr);
// arr.pop();
// console.log(arr);
// arr.unshift(5); //add first
// console.log(arr);
// arr.shift();// remove first
// console.log(arr)




