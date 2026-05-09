//? Q 1. Print this Pattern "1" digits 👍.

// let n = 5;
// for (let i = 1; i <= n; i++) {
//   let row = "";
//   for (let j = 1; j <= i; j++) {
//     row += j;
//   }
//   console.log(row);
// }

//!Output
// 1
// 1 2
// 1 2 3
// 1 2 3 4
// 1 2 3 4 5

//? Q 2. Print this Pattern "*" 👍.
// let n = 7;
// for (let i = 1; i <= n; i++) {
//   let row = "";
//   for (let j = 1; j <= i; j++) {
//     row += "*";
//   }
//   console.log(row);
// }

//!Output
//  *
// **
// ***
// ****
// *****

//? 3. Your code prints a diamond-like increasing–decreasing triangle pattern, also known as a hill pattern (without spaces).

//let n = 5;

// for (let i = 1; i <= 2 * n - 1; i++) {
//   let row = "";
//   let stars;

//   if (i <= n) {
//     stars = i;
//   } else {
//     stars = 2 * n - i;
//   }

//   Inner loop to build the row
//   for (let j = 1; j <= stars; j++) {
//     row += "*";
//   }

//   console.log(row);
// }

//!Output
// *
// **
// ***
// ****
// *****
// ****
// ***
// **
// *

//?Q.4 write a programme for number triangle pattern and continuous number pattern 👍.

// let col = 1;
// let n = 4;

// for (let i = 1; i <= n; i++) {
//   let row = "";
//   for (let j = 1; j <= i; j++) {
//     row += col;
//     col++;
//   }
//   console.log(row);
//}
//!Output
//1
//23
//456
//78910

//? Q5. Check if a string is a palindrome 👍.

// let str = "madam";
// let reversed = str.split("").reverse().join("");

// if (str == reversed) {
//   console.log("Palindrome");
// } else {
//   console.log("Not a palindrome");
// }

//!Output Palindrome

// let str = "121";
//let reverse = "";
//let i = str.length - 1;

// while (i >= 0) {
//   reverse += str[i];
//   i--;
// }

// if (str == reverse) {
//   console.log("Palindrome");
// } else {
//   console.log("Not Palindrome");
// }

//? Q 6 Write a code for the factorial of a number. 👍
// let num = 5;
// let fact = 1;

// for (let i = 1; i <= num; i++) {
//   fact *= i;
// }

//console.log(fact);
//!Output 1*2*3*4*5= 120;

//? 7. 👍Logic - 153 is an Armstrong number because 1^3 + 5^3 + 3^3 = 1 +125 + 27 = 153.

// let n = 153;
// let arm = n;
// let sum = 0;
// let i = 10;

// while (n > 0) {
//   let num = n % i;
//   sum += num ** 3;
//   n = Math.floor(n / i);
// }
// if (sum == arm) {
//   console.log("Armstrong");
// } else {
//   console.log("Not Armstrong");
// }
//!Output Armstrong

//? 8 👍 Print the following series from 1 to n if m is present stop printing the series Note print all the numbers in a separate line

// let n = 10;
// let m = 6;
// for (let i = 1; i <= n; i++) {
//   if (i == m) {
//     break;
//   }
//   console.log(i);
// }
//!Output 1,2,3,4,5

//? 9 👍 Print all even numbers from 1 to n except the ones divisible by 4 use the help of continue statement to leverage this

// n = 10;
// for (let i = 1; i <= n; i++) {
//   if (i % 2 == 0) {
//     if (i % 4 == 0) {
//       continue;
//     }
//     console.log(i);
//   }
// }

//!Output 2,6,10

//? 10 👍 Print numbers from 1 to a except b use the help of continue statement to leverage this
// let a = 10;
// let b = 6;
// for (let i = 1; i <= a; i++) {
//   if (i == b) {
//     continue;
//   }
//   console.log(i);
// }

//!Output 1,2,3,4,5,7,8,9,10

//? 11 👍 The sequence 1, 8, 27, 64, 125 is called a Cube Numbers sequence (or Perfect Cubes).
// let c = 3; // You can change this value

// for (let i = 1; i <= c; i++) {
//   console.log(i ** 3); // or Math.pow(i, 3)
// }
//1,8,27,64,125

//? 12 👍 Fibonacci Series

// let x = 5; // Number of terms to print

// let a = 0,
//     b = 1;

// for (let i = 0; i <= x; i++) {
//     let c = a + b;
//     console.log(a);
//     a = b;
//     b = c;
// }

//last n number

//let n = 8;
//let a = 0, b = 1;
// for (let i = 3; i <= n; i++) {
//   let c = a + b;
//   if (i == n) {
//     console.log(c);
//   }
//   a = b;
//   b = c;
// }

//! output 34

// ?13 👍 write the code to find the maximum between two numbers below only print the maximum number
// let a = 5;
// let b = 10

// if (a > b) {
//   console.log(a);
// } else if (b > a) {
//   console.log(b);
// } else if (a = b) {
//   console.log(a = b);
//}
//! Output 10

//? 14 👍 Your code prints an “X” pattern made of asterisks.

//let m = 7;

// for (let i = 0; i < m; i++) {
//   let str = "";
//   for (let j = 0; j < m; j++) {
//     if (j == i || j == m - 1 - i) {
//       str += "*";
//     } else {
//       str += " ";
//     }
//   }
//   console.log(str);
// }

//? 15 👍 precedence logics

// let bike = true;
// let car = true;
// let rain = true;

// if (bike && car || rain == false) {
//   console.log("go");
// } else if (bike || car && rain) {
//   console.log("not go");
// }
//!Output go

//? 16 👍 swap number

//let a = 5;
//let b = 10;

// [a, b] = [b, a];

// console.log(a, b);

// (a = 10), (b = 5);

//? 17 👍 Print all even numbers from 1 to n
// for (let i = 1; i <= 10; i++) {
//   if (i % 2 == 0) {
//     console.log(i)
//   }

// }

//! Output 2,4,6,8,10

//? 18 👍 Print the following series

//let n = 6;
// let i = 1;

// while (i <= n) {
//   console.log(i ** 2);
//   i++;
// }

//! output  1,4,9,16,25

//? 19 👍 prime number
// function printPrimes(n) {
//   for (let i = 2; i <= n; i++) {
//     let isPrime = true;

//     for (let j = 2; j < i; j++) {
//       if (i % j == 0) {
//         isPrime = false;
//         break;
//       }
//     }

//     if (isPrime) {
//       console.log(i);
//     }
//   }
// }

// printPrimes(20);
//!Output 2, 3, 5, 7, 11, 13, 17, 19

// ? 20 👍 store number

//let arr = [];

// for (let i = 1; i <= 5; i++) {
//   arr.push(i);
// }
// console.log(arr);

// ? 21 👍 TODO Map & Set;

// let map = new Map();

// map.set("name", "Rahul");
// map.set(1, "Number key");

// console.log(map.get("name")); // Rahul
// console.log(map.has("name")); // true
// console.log(map.delete("name")); // true
// console.log(map.clear("name")); // undefined
// console.log(map.size); // 2

//? 22 👍 Frequency of elements in an array using Map

//let arr = [5, 5, 2, 3, 5, 2];
// let freq = new Map();

// for (let num of arr) {
//   freq.set(num, (freq.get(num) || 0) + 1);
// }
// console.log(freq);

//! Map {5 => 3, 2 => 2, 3 => 1}

// let myArray = [1, 2, 3, 4]
// let set = new Set(myArray);
// set.add(5);
// console.log(set);
//!output {1,2,3,4,5}

//? 23 👍 liner  Search

// function Search(arr, target) {
//     for (let i = 0; i < arr.length; i++) {
//         if (arr[i] == target) {
//             return i;
//         }
//     }

// }
// console.log(Search([1, 2, 3, 4, 5], 4));
//!output -> 3

//?  👍 Binary Search
let search = function (num, target) {
  let l = 0,
    h = num.length - 1;
  while (l < h) {
    let m = l + Math.floor((h - l + 1) / 2);
    if (target < num[m]) {
      h = m - 1;
    } else {
      l = m;
    }
  }
  if (num[l] == target) {
    return l;
  } else {
    return -1;
  }
};

console.log(search([1, 2, 3, 4, 5], 4)); // -> 3

// class Student {
//     constructor(name = "RajaRam", roll = 16) {
//         this.name = name;
//         this.roll = roll;
//     }
// }

// let x = new Student("Dilip", 25);
// console.log(x.name, x.roll);

//? 24 👍 Oops Classes Concept Functions

//

//? 25 👍 Oops Classes Concept Functions and objects

// class Triangle {
//   constructor(side1, side2, side3) {
//     this.sd1 = side1;
//     this.sd2 = side2;
//     this.sd3 = side3;
//   }
//   calculate_area() {
//     return this.sd1 * this.sd2 * this.sd3;
//   }
//   calculate_perimeter() {
//     return this.sd1 + this.sd2 + this.sd3;
//   }
// }

// let t = new Triangle(3, 4, 5);
// console.log(t.calculate_area());
// let per = t.calculate_perimeter();
// console.log(per);
//! Output 60 12

//? 26 👍 Inheritance in js

// class Parent {
//   print() {
//     console.log("this is a parent class");
//   }
// }
// class Child extends Parent {
//   print() {
//     console.log("this is a child class");
//   }
// }

// let pt = new Parent();
// pt.print();

// let cd = new Child();
// cd.print();

//! Output this is a parent class
//! this is a child class

//? 27 👍 Create a class Employee Having 3 attributes (name, year of joining, address), Create a function print_details to print the details of the employee. (it should be just separated by a space).

// class Employee {
//   constructor(name, year, address) {
//     this.n = name;
//     this.y = year;
//     this.a = address;
//   }
//   print_details() {
//     console.log(`${this.n} ${this.y} ${this.a}`);
//   }
// }

// e = new Employee("ram", 1992, "Bangalore");
// e.print_details();
//! Output ram 1992 Bangalore

// ? 28 👍 bubble Sorting without function ascending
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

//? 29 👍 insertion Sorting without function ascending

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

//* Arrays & String

//? 30 👍 Example: Count number of 5’s in a 2D array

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
// !Output 6

//? 31 👍 sum of array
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

// ? 32 👍 Print even numbers from an array

//let arr = [1, 2, 5, 8, 5];

// for (let num of arr) {
//   if (num % 2 == 0) {
//     console.log(num);
//   }
// }

//!Output 2, 8 Even number

//? 33 👍 find max number

//let arr = [3, 7, 2, 15, 4];

// let max = arr[0];

// for (let num of arr) {
//   if (num > max) {
//     max = num;
//   }
// }
// console.log(max); // 15

//? 34 👍 find min number

//let arr = [3, 7, 2, 15, 4];

// let min = arr[0];

// for (let num of arr) {
//   if (num < min) {
//     min = num;
//   }
// }
// console.log(min);
//!Output 2

//? 35 👍 What is a string

// let str = "BruceWayneIsBatman";
// let result = str
//   .replace(/([A-Z])/g, " $1")
//   .trim()
//   .toLowerCase(); // add space before every capital letter

// console.log(result); // bruce wayne is batman

//let str = "Hello World";
// let arr = str.split(" ");
// console.log(arr);

//! [ 'Hello', 'World' ];

//? 36 👍 Check if two strings are anagrams of each other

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

//? 37 👍 two sum problem in js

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

//function twoSum(arr, target) {
//   for (let i = 0; i < arr.length; i++) {
//     for (let j = i + 1; j < arr.length; j++) {
//       if (arr[i] + arr[j] == target) {
//         return [arr[i], arr[j]]; // return values
//       }
//     }
//   }
// }

//let result = twoSum([2, 7, 11, 15], 17);
//console.log(result);
//! Output: [0, 3]
