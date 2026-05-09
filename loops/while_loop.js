// let i = 1;

// while (i <= 10) {
//   console.log(i);
//   i++;
// }



// function print_even(n) {
//   /*write the code to Print all even numbers from 1 to n*/

//   let i = 1;
//   while (i <= n) {
//     if (i % 2 == 0) {
//       console.log(i);
//     }
//     i++;
//   }
// }
// print_even(20);




// perfect squire Series using While Loop

// function print_series(n) {
//   /* Print the following series 1 4 9 16 25 36 to n. Note print all the numbers in a separate line*/


//   let i = 1;

//   while (i <= n) {
//     console.log(i * i);
//     i++;
//   }
// }

// print_series(8);



//  Series except 5 multiples

//  1 to n print without 5

// function print_output(n) {
//   /*Print all numbers from 1 to n except the ones divisible by 5
//     use the help of continue statement to leverage this */


//   let i = 1;
//   while (i <= n) {
//     if (i % 5 != 0) {
//       console.log(i);
//     }
//     i++;
//   }
// }

// print_output(20);


// Reverse number

function print_digits(n) {
  /*Function to print the digits of the number n
        Note Print all the digits in a new line*/


  let i = 10;

  while (n > 0) {
    let digits = n % i;
    console.log(digits);
    n = Math.floor(n / i);
  }
}
print_digits(123);


