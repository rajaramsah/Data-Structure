var countFrequencies = function (arr) {
    let frequency = {};             // Step 1
    for (let num of arr) {         // Step 2
        frequency[num] = (frequency[num] || 0) + 1;  // Step 3
    }
    return frequency;               // Step 4
};
let arr = [1, 3, 2, 1, 3, 1];
console.log(countFrequencies(arr));
// Output: { '1': 3, '2': 1, '3': 2 }


//? 👍 Map Question -1
var twoSum = function (arr, target) {
    for (let i = 0; i < arr.length; i++) {
        for (let j = i + 1; j < arr.length; j++) {
            if (arr[i] + arr[j] == target) {
                return [i, j];
            }
        }
    }
    return [];
};
//let arr = [2, 7, 11, 15];
let target = 9;
console.log(twoSum(arr, target));  // Output → [0, 1]



//? 👍 Lucky Integer in an Array

var findLucky = function (arr) {
    let freq = {};

    // Count frequency of each number
    for (let arr of arr) {
        freq[arr] = (freq[arr] || 0) + 1;
    }

    let lucky = -1;

    // Check for lucky numbers
    for (let num in freq) {
        if (Number(num) == freq[num]) {
            lucky = Math.max(lucky, Number(num));
        }
    }

    return lucky;
};
//let arr = [2,2,3,4];
console.log(findLucky(arr)); // Output → 2



// 👍 Sorting of Objects

class Employee {
    constructor(name, salary) {
        this.name = name;
        this.salary = salary;
    }
}

function sort_array(arr, length) {


    let n = arr.length;
    for (let i = 0; i < n - 1; i++) {
        for (let j = 0; j < n - i - 1; j++) {
            if (arr[j].salary > arr[j + 1].salary) {
                let temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
            }
        }
    }
    return arr;

}
let employees = [
    new Employee("Alice", 5000),

];

let sorted = sort_array(employees, employees.length);
console.log(sorted);
// Output → [ Employee { name: 'Alice', salary: 5000 } ]



// 👍 Count Prime 

var countPrimes = function (n) {
    function isPrime(num) {
        if (num < 2) return false;
        for (let i = 2; i * i <= num; i++) {
            if (num % i === 0) return false;
        }
        return true;
    }

    let count = 0;
    for (let i = 2; i < n; i++) {
        if (isPrime(i)) count++;
    }

    return count;
};
console.log(countPrimes(10));  // Output → 4



// 👍 Jewels and Stones


var numJewelsInStones = function (jewels, stones) {
    let count = 0;

    for (let stone of stones) {
        if (jewels.includes(stone)) {
            count++;
        }
    }

    return count;
};
let jewels = "aA";
let stones = "aAAbbbb";
console.log(numJewelsInStones(jewels, stones)); // Output → 3




// 👍 Me and You will be 0  the output should be true if subarray present in array whose sum is 0 and return false if not.

var twin = function (arr) {
    let sum = 0;
    let set = new Set();
    for (let num of arr) {
        sum += num;

        if (sum == 0 || set.has(sum)) {
            return true;
        }
        set.add(sum);
    }
    return false;
};

//let arr = [4, 2, -3, 1, 6];
console.log(twin(arr)); // true




// 👍 How many swaps ?


var total_swaps = function (arr) {
    let n = arr.length;
    let swaps = 0;

    for (let i = 0; i < n - 1; i++) {
        for (let j = 0; j < n - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                // Swap elements
                let temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;

                swaps++; // Increment swap count
            }
        }
    }

    return swaps;
};
//let arr = [2, 8, 5, 4];
console.log(total_swaps(arr)); // Output → 3








