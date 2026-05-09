// function print_series(n) {
/* Print all odd numbers from 1 to n (including)
          . Note print all the numbers in a separate line */

//   for (let x = 1; x <= n; x++) {
//     if (x % 2 != 0) {
//       console.log(x);
//     }
//   }
// }
// print_series(10)

// function print_series(n) {
/* Print the following series
1 8 27 64 125 to n(including).Note print all the numbers in a separate line */
//   for (let i = 1; i <= n; i++) {
//     console.log(i ** 3);
//   }
// }
// print_series(10);


// Normal  Series

// let n = 7; // You can change this value

// for (let i = 1; i <= n; i++) {
//   console.log(i ** 3); // or Math.pow(i, 3)
// }

//  Write a program to print even numbers from 1 to n except numbers which are divisible by 4.
// let n = 10;
// for (let i = 1; i <= n; i++) {
//   if (i % 2 == 0) if (i % 4 !== 0) console.log(i);
// }
//  2,6,10

// Write a program to print all the numbers from 1 to n .If m is present in between the sequence then stop printing any other number and break out of the loop

// let n = 10;
// let m = 6;
// for (let i = 1; i <= n; i++) {
//   if (i == m) continue;
//   console.log(i);
// }

// 1,2,3

// Fibonacci Series

let m = 8; // Number of terms to print

let a = 0;
let b = 1;

for (let i = 0; i < m; i++) {
  console.log(a); // Print current number
  let c = a + b;
  a = b;
  b = c;
}

//  let max = 100;
//  let a = 0, b = 1;

//  while (a <= max) {
//      console.log(a);
//      let next = a + b;
//      a = b;
//      b = next;
//  }
