
// ? 👍 You have been given an array your task is to reverse the array and return the new reversed array.

//let arr = [1, 2, 3, 4, 5];
function arrayReverse(arr) { // reverse array
    return arr.reverse();
}

console.log(arrayReverse(arr));
//! Output: [5, 4, 3, 2, 1]

//? 👍 Given 2 Arrays concatenate both of them and return the final resultant array. Arr1 will be concatenated first followed by Arr2.



// let arr1 = [1, 2];
// let arr2 = [3, 4];
function extract_number(arr1, arr2) { // join the both array in one array

    let result = [];
    for (let i = 0; i < arr1.length; i++) {
        result.push(arr1[i]);
    }
    for (let i = 0; i < arr2.length; i++) {
        result.push(arr2[i]);
    }
    return result;
};

console.log(extract_number(arr1, arr2));
//! Output: [1, 2, 3, 4]






//?👍 There is one element missing from the range[1,n] in the array. Find that missing Number and return it.

function missing_elements(arr) {
    //arr.sort((a,b)=>a-b);
    for (let i = 0; i <= arr.length; i++) {
        if (arr[i] !== i) {
            return i;
        }
    }
}
console.log(missing_elements([0, 1, 3]));
//! Output: 2





//? Find Prefix Sum(add)

//let arr = [1, 2, 3, 4, 5];
function prefixSum(arr) {

    let result = [];
    let sum = 0;

    for (let i = 0; i < arr.length; i++) {
        sum += arr[i];
        result.push(sum);
    }
    return result;
};

console.log(prefixSum(arr))
//! [ 1, 3, 6, 10, 15 ]


//? Find Suffix Sum(subtract)

let num = [1, 2, 3, 4, 5];
function suffixSum(num) {

    let result = [];
    let sum = 0;

    for (let i = num.length - 1; i >= 0; i--) {
        sum += num[i];
        result.push(sum);

    }
    return result.reverse();
};

console.log(suffixSum(num))
//Index:   0  1  2  3  4
//Array:   1  2  3  4  5

//Suffix sums:
//[15, 14, 12, 9, 5];



//? 👍 Given an arr. We define a running sum of an array as runningSum[i] = sum(arr[0]arr[i]).

function runningSum(arr) {
    let result = [];
    let sum = 0;

    for (let i = 0; i < arr.length; i++) {
        sum += arr[i];
        result.push(sum);

    }
    return result;

};
console.log(runningSum([1, 2, 3, 4]));
//! Output: [1, 3, 6, 10]



//?👍 Write a program to extract all the odd numbers that are present in the given array.

var extract_number = function (arr) {

    let result = [];
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] % 2 !== 0) {
            result.push(arr[i]);
        }
    }
    return result;
};
let arr = [1, 2, 3, 4, 5];
console.log(extract_number(arr));
//! Output: [1, 3, 5]


