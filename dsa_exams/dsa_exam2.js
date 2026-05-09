//👉 Arrays Section

let arr = [
  [10, 5],
  [7, 8],
  [3, 5],
];
function min_array(arr) {
  let min = Infinity;

  for (let i = 0; i < arr.length; i++) {
    for (let j = 0; j < arr[i].length; j++) {
      if (arr[i][j] < min) {
        min = arr[i][j];
      }
    }
  }
  return min;
}
console.log(min_array(arr));

// function twoSum(arr, target) {
//     let n = arr.length;
//     for (let i = 0; i < n; i++) {
//         for (let j = i + 1; j < n; j++) {
//             if (arr[i] + arr[j] == target) {
//                 return [i, j]; // return indexes
//             }
//         }
//     }
// }

// let result = twoSum([2, 7, 11, 15], 18);
// console.log(result);
//! Output: [1, 2]

//👉 find min number

//let arr = [3, 7, 2, 15, 4];

// let min = arr[0];

// for (let num of arr) {
//   if (num < min) {
//     min = num;
//   }
// }
// console.log(min);
//!Output 2

//👉 find max number

//let arr = [3, 7, 2, 15, 4];

// let max = arr[0];

// for (let num of arr) {
//   if (num > max) {
//     max = num;
//   }
// }
// console.log(max); // 15

//👉 Print even numbers from an array

//let arr = [1, 2, 5, 8, 5];

// for (let num of arr) {
//   if (num % 2 == 0) {
//     console.log(num);
//   }
// }

//!Output 2, 8 Even number

//👉 sum of array
// let arr = [
//   [1, 2, 5],
//   [5, 2, 1],
// ];
//let n = arr[0].length
//let sum = 0;

// for (let i = 0; i < n; i++) {
//   sum += arr[0][i];
// }
// console.log(sum); // 8

//👉 Example: Count number of 5’s in a 2D array

// let arr = [
//   [1,2,5,8,5],
//   [3,5,5,5,5]
// ];

// let count = 0;

// for (let i = 0; i < arr.length; i++) {
//   for (let j = 0; j < arr[i].length; j++) {
//     if (arr[i][j] == 5) {
//       count++;
//     }
//   }
// }

// console.log(count);
//!Output 6

//👉 insertion Sorting without function ascending

// let arr = [10, 12, 5, 1, 3];
// let n = arr.length;
// for (let i = 0; i < n; i++) {
//   let j = i;
//   while (j > 0 && arr[j] < arr[j - 1]) {
// swap
//     let temp = arr[j];
//     arr[j] = arr[j - 1];
//     arr[j - 1] = temp;
//     j--;
//   }

// }

// console.log(arr);
//! Output [ 1, 3, 5, 10, 12 ]

//👉 bubble Sorting without function ascending
//let arr = [10, 12, 5, 1, 3];
//let n = arr.length;
// for (let i = 0; i < n; i++) {
//   for (let j = 0; j < n - 1; j++) {
//     if (arr[j] > arr[j + 1]) {
//       swap;
//       let temp = arr[j];
//       arr[j] = arr[j + 1];
//       arr[j + 1] = temp;
//     }
//   }
// }

// console.log(arr);

//! Output [1, 3, 5, 10, 12];

//👉 store number

//let arr = [];

// for (let i = 1; i <= 5; i++) {
//   arr.push(i);
// }
// console.log(arr);

//👉 You have been given an array your task is to reverse the array and return the new reversed array.

//let arr = [1, 2, 3, 4, 5];
// function arrayReverse(arr) {
//   // reverse array
//   return arr.reverse();
// }

// console.log(arrayReverse(arr));
// ! Output: [5, 4, 3, 2, 1]

//👉 String Section

// let firstName = "Raja",
//   middleName = "Ram",
//   lastName = "Sah";

// let fullName = `${firstName} ${middleName} ${lastName}`;
// console.log(fullName);

//let str = "hello World";

// for (let ch of str) {
//   console.log(ch);
// }
// Output:
// h
// e
// l
// l
// o
//
// W
// o
// r
// l
// d

// 👉 What is a string

// let str = "BruceWayneIsBatman";
// let result = str
//   .replace(/([A-Z])/g, " $1")
//   .trim()
//   .toLowerCase(); // add space before every capital letter

// console.log(result); // bruce wayne is batman

//let str = "Hello World";
// let arr = str.split(" ");
// console.log(arr);

//! [ 'Hello', 'World' ]

// 👉 Check if two strings are anagrams of each other

// let isAnagram = function (s, t) {
//   if (s.length != t.length) {
//     return false;
//   }

//   let sortedS = s.split("").sort().join("");
//   let sortedT = t.split("").sort().join("");

//   return sortedS == sortedT;
// };
// console.log(isAnagram("anagram", "nagaram"));
//! true

// 👉 TODO Map & Set;

// let map = new Map();

// map.set("name", "Rahul");
// map.set(1, "Number key");

// console.log(map.get("name")); // Rahul
// console.log(map.has("name")); // true
// console.log(map.delete("name")); // true
// console.log(map.clear("name")); // undefined
// console.log(map.size); // 2

const arr = [1, 2, 2, 3, 1, 1];

const freq = new Map();

for (let num of arr) {
  freq.set(num, (freq.get(num) || 0) + 1);
}

console.log(freq);
// Map {1 => 3, 2 => 2, 3 => 1}
