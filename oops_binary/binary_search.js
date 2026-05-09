// let arr = [2, 5, 8, 9, 12, 18, 20, 25, 67, 101, 125];
// let index = binarySearch(arr, 0, arr.length - 1, 67);

// if (index == -1) console.log("not found");
// else console.log(index);

// function binarySearch(arr, first, last, target) {
//   while (first <= last) {
//     let mid = Math.floor((first + last) / 2);
//     if (arr[mid] == target) return mid;
//     else if (arr[mid] > target) last = mid - 1;
//     else first = mid + 1;
//   }
//   return -1;
// }

// ? 👍 Searching

let search = function (num, target) {
  let l = 0,
    r = num.length - 1;
  while (l < r) {
    let m = l + Math.floor((r - l + 1) / 2);
    if (target < num[m]) {
      r = m - 1;
    } else {
      l = m;
    }
  }
  if (num[l] == target) {
    return l;
  } else {
    return -1;
  }
};

console.log(search([1, 2, 3, 4, 5], 4)); // -> 3

//  A peak element is an element that is strictly greater than its neighbors.

//  Given a 0-indexed integer array nums, find a peak element, and return its index. If the array contains multiple peaks, return the index to any of the peaks.

//  You may imagine that nums[-1] = nums[n] = -∞. In other words, an element is always considered to be strictly greater than a neighbor that is outside the array.

//  You must write an algorithm that runs in O(log n) time.

//? 👍 Important Interview Question

// function findPeakElement(nums) {
//   let left = 0,
//   right = nums.length - 1;

//   while (left < right) {
//     const mid = Math.floor((left + right) / 2);

//     if (nums[mid] < nums[mid + 1]) {
//        Peak lies to the right

//       left = mid + 1;
//     } else {
//        Peak lies to the left (including mid)
//       right = mid;
//     }
//   }

//    left == right
//   return left;
// }

//  Example
// console.log(findPeakElement([1, 2, 3, 1])); // Output: 2
// console.log(findPeakElement([1, 2, 1, 3, 5, 6, 4])); // Output: 1 or 5

//  First and Last Occurrence of Element

//  Asked In :Amazon, Goldman, sachs, Infosys, ORACLE

// function searchRange(nums, target) {

//   function findFirst(nums, target) {
//     let left = 0, right = nums.length - 1, first = -1;
//     while (left <= right) {
//       let mid = Math.floor((left + right) / 2);
//       if (nums[mid] === target) {
//         first = mid;
//         right = mid - 1; // search in left half
//       } else if (nums[mid] < target) {
//         left = mid + 1;
//       } else {
//         right = mid - 1;
//       }
//     }
//     return first;
//   }

//   function findLast(nums, target) {
//     let left = 0, right = nums.length - 1, last = -1;
//     while (left <= right) {
//       let mid = Math.floor((left + right) / 2);
//       if (nums[mid] === target) {
//         last = mid;
//         left = mid + 1; // search in right half
//       } else if (nums[mid] < target) {
//         left = mid + 1;
//       } else {
//         right = mid - 1;
//       }
//     }
//     return last;
//   }

//   return [findFirst(nums, target), findLast(nums, target)];
// }

// console.log(searchRange([5,7,7,8,8,10], 8));  // [3, 4]
// console.log(searchRange([5,7,7,8,8,10], 6));  // [-1, -1]
// console.log(searchRange([], 0));              // [-1, -1]
// console.log(searchRange([2,2,2,2,2], 2));     // [0, 4]

// There is an integer array nums sorted in ascending order (with distinct values).

// Prior to being passed to your function, nums is possibly rotated at an unknown pivot index k (1 <= k < nums.length) such that the resulting array is

// [nums[k], nums[k+1], ..., nums[n-1], nums[0], nums[1], ..., nums[k-1]] (0-indexed).

// For example, [0,1,2,4,5,6,7] might be rotated at pivot index 3 and become [4,5,6,7,0,1,2].

// function search(nums, target) {
//   let left = 0;
//   let right = nums.length - 1;

//   while (left <= right) {
//     const mid = Math.floor((left + right) / 2);

//      Found the target
//     if (nums[mid] === target) return mid;

//      Left half is sorted

//     if (nums[left] <= nums[mid]) {

//        Target lies within left half

//       if (target >= nums[left] && target < nums[mid]) {
//         right = mid - 1;
//       } else {
//         left = mid + 1;
//       }
//     }
//      Right half is sorted
//     else {
//       if (target > nums[mid] && target <= nums[right]) {
//         left = mid + 1;
//       } else {
//         right = mid - 1;
//       }
//     }
//   }

//   return -1; // Not found
// }

// console.log(search([4,5,6,7,0,1,2], 0)); // 4
// console.log(search([4,5,6,7,0,1,2], 3)); // -1
// console.log(search([1], 0));             // -1
// console.log(search([6,7,8,1,2,3,4,5], 3)); // 5
