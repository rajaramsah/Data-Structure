//? 1.👍 A customer's wealth is the amount of money they have in all their bank accounts. The richest customer is the customer that has the maximum wealth.


function maximumWealth(arr) {
  let maxWealth = 0;

  for (let i = 0; i < arr[0].length; i++) {
    maxWealth += arr[0][i];

  }
  return maxWealth;
}
let Wealth = [[1, 2, 3], [1, 2, 3]];
console.log(maximumWealth(Wealth));
//! Output: 6

//? 👍 Write a program to find the minimum element in a 2D Array.

// let arr =  [[10,5],[7,8],[3,5]]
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
};
console.log(min_array(arr));
//! Output: 3

//? 👍 Write a program to transpose a matrix.

let transposeMatrix = (rows, cols, matrix) => {
  let result = [];
  for (let i = 0; i < cols; i++) {
    result.push([]);
  }
  for (let i = 0; i < rows; i++) {
    for (let j = 0; j < cols; j++) {
      result[j][i] = matrix[i][j];
    }
  }
  return result;
};

let matrix = [
  [1, 2, 3],
  [4, 5, 6],
];

console.log(transposeMatrix(2, 3, matrix));
//[ [ 1, 4 ], [ 2, 5 ], [ 3, 6 ] ]
