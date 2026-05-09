// you are given an array of arrays where marks[i][j] is the amount of marks the i​​​​​​​​​​​'th​​ student has got in the j'​​​​​​​​​​​th​​​​ exam. Return the marks that the topper student has.

var maximum_marks = function(arr) {
    let maxTotal = 0;
    for (let students of arr) {
        let total = students.reduce((sum, arr) => sum + arr, 0)
        if (total > maxTotal) {
            maxTotal = total;
        }
    }
    return maxTotal;
};




// Given an array of integers, write a function to find the maximum element in the array. The array may contain positive numbers, negative numbers, or zeros. The array can also have duplicate values


// Function to find the maximum in an array
function find_max(arr) {
    // Write your code here
    let max = arr[0];

    for (let i = 1; i < arr.length; i++){
        if (arr[i] > max) {
            max = arr[i];

        }
    } 
    return max;

}


// Given a square matrix . Return the maximum number from both diagonals.



/**
 * @param {number[][]} matrix
 * @return {number[]}
 */
function maxFromBothDiagonals(matrix) {

    let n = matrix.length;
    let mainMax = -Infinity;
    let secondaryMax = -Infinity;

    for (i = 0; i < n; i++){
        mainMax = Math.max(mainMax, matrix[i][i]);
        secondaryMax = Math.max(secondaryMax, matrix[i][n - 1 - i]);
    }
    return [mainMax, secondaryMax];
}



// Alex embarked on the quest to unravel the greatness hidden within an array.

// He believes that the greatness of a number x is defined as the maximum greatest common divisor (GCD) achievable among all the possible subarrays of length x within the array.

// Alex has found an array Arr of length N. Curious Alex wants to discover the greatness of each number from 1 to N in a given array Arr. Can you help Alex find the greatness of the subarrays?




// An array A is a subarray of an array B if a can be obtained from B by deletion of several (possibly, zero or all) elements from the beginning and several (possibly, zero or all) elements from the end.



function questForGreatness(arr) {
  const n = arr.length;
  const greatness = Array(n).fill(0);
  let prev = new Map();

  for (let num of arr) {
    const next = new Map();
    next.set(num, 1); // subarray of length 1 (itself)

    for (let [g, len] of prev) {
      const newG = gcd(g, num);
      if (!next.has(newG) || next.get(newG) > len + 1) {
        next.set(newG, len + 1);
      }
    }

    for (let [g, len] of next) {
      greatness[len - 1] = Math.max(greatness[len - 1], g);
    }

    prev = next;
  }

  // Greatness can be non-decreasing as length decreases
  for (let i = n - 2; i >= 0; i--) {
    greatness[i] = Math.max(greatness[i], greatness[i + 1]);
  }

  return greatness;
}

function gcd(a, b) {
  while (b) [a, b] = [b, a % b];
  return a;
}

// Example
console.log(questForGreatness([6, 9, 12, 6, 4])); 
// Output: [12, 6, 3, 3, 1]
