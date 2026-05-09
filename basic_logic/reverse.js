

function reverse(n){
    /* Function to return the reverse of a number n */

    n;
    let reverse = 0;

    while (n > 0) {
        let digit = n % 10; //Get the last digit
        reverse = reverse * 10 + digit; // Add digit to reversed number
        n = Math.floor(n / 10); // Remove the last digit from n
    }
    return reverse;
    
    
    
}



let num = 4563;
let reversed = parseInt(num.toString().split('').reverse().join(''));
console.log(reversed); // Output: 3654


// Explanation:

// num.toString() – Converts the number to a string: "4563"

// .split('') – Splits the string into an array: ["4", "5", "6", "3"]

// .reverse() – Reverses the array: ["3", "6", "5", "4"]

// .join('') – Joins it back into a string: "3654"

// parseInt(...) – Converts it back to a number: 3654

// Let me know if you want to handle negative numbers or floating points too.




 let reverse = 0;
    let i = 10;
    while (n > 0) {
        let nums = n % i;
        reverse =reverse* i + nums;
        n = Math.floor(n / i); 
    }
    return reverse;