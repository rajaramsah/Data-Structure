
/**
 * @param {number[][]} arr
 * @return {int}
 */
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




/**
 * @param {number} X,Y,N,R
 * @return {number[]}
**/
function typesOfBurger(X, Y, N, R) {

    //your code here
    if (N * X > R) return [-1];

    if (N * Y <= R) return [0, N];

    let Premium = Math.floor((R - N * X) / (Y - X));
    let normal = N - Premium;

    return [normal, Premium];

}





/**
 * @param {Number} n,l,s
 * @return {String}
**/
function isPossible(n, l, s) {

    // Your code here

    n = BigInt(n);
    l = BigInt(l);
    s = BigInt(s);

    let minSum = (l * (l + 1n)) / 2n;
    let maxSum = (l * (2n * n - l + 1n)) / 2n;

    if (s >= minSum && s <= maxSum) return "YES";

    if (s >= minSum - n && s <= maxSum + n) return "YES";

    return "NO";


}

function solve(input) {
    let lines = input.trim().split("\n");
    let t = Number(lines[0]);
    let result = [];


    for (let i = 1; i <= t; i++){
        let [l, n, s] = lines[i].split(" ").map(BigInt);

        if (n < 1n || l < 1n || l >= n) {
            result.push("NO");
            continue;
        }
        result.push(isPossible(n.l, s));

    }
    console.log(result.join("\n"));


}




// Function to compute greatness of subarrays
function findGreatness(arr) {
    const n = arr.length;
    const maxVal = Math.max(...arr);
    const best = new Array(n + 1).fill(0);
    const maxSegmentFor = new Array(maxVal + 1).fill(0);

    // For each possible divisor, check consecutive multiples
    for (let d = 1; d <= maxVal; d++) {
        let currentLen = 0;
        let maxLen = 0;

        for (let i = 0; i < n; i++) {
            if (arr[i] % d === 0) {
                currentLen++;
                maxLen = Math.max(maxLen, currentLen);
            } else {
                currentLen = 0;
            }
        }

        if (maxLen > 0) {
            maxSegmentFor[d] = maxLen;
            best[maxLen] = Math.max(best[maxLen], d);
        }
    }

    // Propagate greatness backward
    for (let i = n - 1; i >= 1; i--) {
        best[i] = Math.max(best[i], best[i + 1]);
    }

    return best.slice(1); // skip index 0
}

// Example input
const N = 6;
const Arr = [6, 9, 1, 2, 6, 4];

console.log(findGreatness(Arr).join(" "));
// Output: 9 3 2 1 1 1



