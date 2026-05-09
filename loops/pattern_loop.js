

// function print_pattern() {
//   /* Function to print the pattern */

//   for (let i = 5; i >= 1; i--) {
//rows
//     let row = "";
//     for (let j = 1; j <= i; j++) {
// columns
//       row += "*";
//     }
//     console.log(row);
//   }
// }
// print_pattern();


/*

 *****
 ****
 ***
 **
 *


 */



// function print_pattern() {
//     /* Function to print the pattern */

//     let i = 5;
//     while (i >= 1) {
//         let j = 1;
//         let str = "";
//         while (j <= i) {
//             str += "*";
//             j++;
//         }
//         console.log(str);
//         i--;
//     }
// }
// print_pattern();

// !output

/*
 *
 **
 ***
 ****
 *****
 */

// let i = 5;
// while (i >= 1) {
//   let j = 5;
//   let str = "";
//   while (j <= 4 + i) {
//     str += j;
//     j++;
//   }
//   console.log(str);
//   i--;
// }

//! output
// 56789
//  5678
//  567
//  56
//  5

// let i = 5;
// while (i >= 1) {
//   let j = 1;
//   let str = "";
//   while (j <= i) {
//     str += j;
//     j++;
//   }
//   console.log(str);
//   i--;
// }

//   !Output:

//  12345
//  1234
//  123
//  12
//  1

// let n = 5;

// while (n >= 1) {
//   let j = 0;
//   let str = "";

//   while (j < n) {
//     str += String.fromCharCode(65 + j); // 65 is 'A' in ASCII
//     j++;
//   }

//   console.log(str);
//   n--;
// }

// function print_pattern() {
//   /* Function to print the pattern */

//   for (let i = 5; i >= 1; i--) {
//     let str = "";
//     for (let j = 1; j <= i; j++) {
//       str += "*";
//     }
//     console.log(str);
//   }

//   console.log("");

//   for (let i = 1; i <= 5; i++) {
//     let str = "";
//     for (let j = 1; j <= i; j++) {
//       str += "*";
//     }
//     console.log(str);
//   }
// }

// for (let i = 1; i <= 11; i++) {
//   let stars = "";
//   let count;

//   if (i <= 6) {
// First half: decreasing pattern (5 to 0 stars)
//     count = 6 - i;
//   } else {
// Second half: increasing pattern (1 to 5 stars)
//     count = i - 6;
//   }

//   for (let j = 1; j <= count; j++) {
//     stars += "*";
//   }

//   console.log(stars);
// }


// function print_pattern(n) {
//   /* Function to print the pattern */

//   n = 5;

//   for (let i = 1; i <= n; i++) {
//     for (let j = n; j >= i; j--) {
//       process.stdout.write("*");
//     }
//     console.log();
//   }

//   for (let i = 1; i <= n; i++) {
//     for (let j = 1; j <= i; j++) {
//       process.stdout.write("*");
//     }
//     console.log();
//   }
// }


// n = 5;

// for (let i = n; i >= 1; i--) {
//   console.log("*".repeat(i));
// }

//  Ascending part
// for (let i = 1; i <= n; i++) {
//   console.log("*".repeat(i));
// }

// /******
//  ****
//  ***
//  **
//  *
//  *
//  **
//  ***
//  ****
//  *****
//  */


// function print_pattern(n) {
//   for (let i = 1; i <= n; i++) {
// First triangle
//     for (let j = 1; j <= i; j++) {
//       process.stdout.write("*");
//     }

// Space between triangles (can adjust if needed)
//     process.stdout.write("  "); // Two spaces

// Second triangle
//     for (let j = 1; j <= i; j++) {
//       process.stdout.write("*");
//     }

// Move to next line
//     console.log();
//   }
// }



// for (let i = 0; i < 5; i++) {
//   let row = "";
//   for (let j = 0; j <= i; j++) {
//     row += "*";
//   }
//   for (let j = 5; j > i + 1; j--) {
//     row += " ";
//   }
//   for (let j = 0; j <= i; j++) {
//     row += "*";
//   }
//   console.log(row);
// }

// function print_pattern(n) {
//   /* Function to print the pattern */

//   symmetric star pattern

//   n = 5;
//   for (let i = 0; i < n; i++) {
//     let str = "";

//     for (let j = 0; j <= i; j++) {
//       str += "*";
//     }
//     let space = "";
//     for (let j = 5; j > i + 1; j--) {
//       space += " ";
//     }

//     console.log(str + space + str);
//   }
// }


// // Let’s simulate the output line by line:

// // When i = 0:

// // str = "*"

// // space = " " (4 spaces)

// // Output: * *

// // When i = 1:

// // str = "**"

// // space = " " (3 spaces)

// // Output: ** **

// // When i = 2:

// // str = "***"

// // space = " " (2 spaces)

// // Output: *** ***

// // When i = 3:

// // str = "****"

// // space = " " (1 space)

// // Output: **** ****

// // When i = 4:

// // str = "*****"

// // space = "" (0 spaces)

// // Output: **********

// let m = 7;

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







// let x = 5;

// Upper half of the pattern
// for (let i = 1; i <= x; i++) {
//   console.log("*".repeat(i));
// }

// Lower half of the pattern
// for (let i = x - 1; i >= 1; i--) {
//   console.log("*".repeat(i));
// }

// Your code prints a diamond-like increasing–decreasing triangle pattern, also known as a hill pattern (without spaces).

//let n = 5;

// for (let i = 1; i <= 2 * n - 1; i++) {
//   let row = "";
//   let stars;   // ⭐ declare here so it is accessible everywhere

//   if (i <= n) {
//     stars = i;
//   } else {
//     stars = 2 * n - i;
//   }

// Inner loop to build the row
//   for (let j = 1; j <= stars; j++) {
//     row += "*";
//   }

//   console.log(row);
// }



// *
// **
// ***
// ****
// *****
// ****
// ***
// **
// *




// function print_pattern() {
//   /* Function to print the pattern */

//   let i = 5;
//   while (i >= 1) {
//     let row = "";
//     let j = 1;
//     while (j <= i) {
//       row += "*";
//       j++;
//     }
//     console.log(row);
//     i--;
//   }
//   i = 1;
//   while (i <= 5) {
//     let row = "";
//     let j = 1;
//     while (j <= i) {
//       row += "*";
//       j++;
//     }
//     console.log(row);
//     i++;

//   }



// }



// function hollowSquareStarPattern(n) {
//   for (i = 1; i <= n; i++) {
//     let row = "";
//     for (j = 1; j <= n; j++) {
//       if (i === 1 || i === n || j === 1 || j === n) {
//         row += "*";
//       } else {
//         row += " ";
//       }
//     }
//     console.log(row);
//   }

// }


//Asked In :ORACLE SAP LABS


// for (i = 1; i <= 5; i++) {

//   for (j = 1; j <= 5; j++) {

// output= 30;

//   }

// }


// let num = 1;

// for (let i = 1; i <= 4; i++) {
//   let row = "";

//   for (let j = 1; j <= i; j++) {
//     row += num;
//     num++;
//   }

//   console.log(row);
// }

// output
// 1
// 23
// 456
// 78910




