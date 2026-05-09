//Asked In :Infosys



function print_digits(n) {
  /*Function to print the digits of the number n 
        Note Print all the digits in a new line*/

  let n = 125; // Number to check
  let original = n; // Store original number for comparison
  let sum = 0; // Initialize sum of cubes of digits

  while (n > 0) {
    let digits = n % 10; // Get the last digit
    sum += digits * digits * digits; // Add cube of the digit to sum
    n = Math.floor(n / 10); // Remove last digit
  }

  if (sum === original) {
    console.log(true);
  } else {
    console.log(false);
  }
}


//Logic - 153 is an Armstrong number because 1^3 + 5^3 + 3^3 = 1 +125 + 27 = 153 which is equal to the original number )

let sum = 0;
let original = n;
let i = 10;
while (n > 0) {
  let nums = n % i;
  sum += nums ** 3;
  n = Math.floor(n / i);
}
if (sum === original) {
  console.log(true);
} else {
  console.log(false);
}
