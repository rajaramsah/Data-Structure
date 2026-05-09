
//?1.👍Bubble sorting descending order


//let arr = [4,3,2,5,1];
function sort_array(arr, length) {


  for (let i = 0; i < arr.length - 1; i++) {
    for (let j = 0; j < arr.length - i - 1; j++) {
      if (arr[j] < arr[j + 1]) {
        //swap
        let temp = arr[j];
        arr[j] = arr[j + 1];
        arr[j + 1] = temp;
      }
    }
  }
  return arr;
}
console.log(sort_array(arr));
//! Output: [ 5, 4, 3, 2, 1 ];



//? 2.👍 Insertion Sort ascending order

//let arr = [4,3,2,5,1];
function sort_array(arr, length) {


  for (let i = 0; i < arr.length; i++) {
    for (let j = 0; j < arr.length - 1; j++) {
      if (arr[j] > arr[j + 1]) {
        let temp = arr[j];
        arr[j] = arr[j + 1];
        arr[j + 1] = temp;
      }
    }
  }

  return arr;




}
console.log(sort_array(arr));
//! Output: [ 1, 2, 3, 4, 5 ];



//Selection Sort

//? 3.👍 Write a program to sort the array in descending order using Selection sort algorithm. After Sorting return the array.

let arr = [4, 3, 2, 5, 1];
function sort_array(arr, length) {

  let x = arr.length;
  for (let i = 0; i < x; i++) {
    let maxIndex = i;
    for (let j = i + 1; j < x; j++) {
      if (arr[j] > arr[maxIndex]) {
        maxIndex = j;
      }
    }
    let temp = arr[i];
    arr[i] = arr[maxIndex];
    arr[maxIndex] = temp;
  }
  return arr;

}
console.log(sort_array(arr));
// ! Output: [ 5, 4, 3, 2, 1 ];