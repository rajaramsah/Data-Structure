let firstName = "Raja";
let middleName = "Ram";
let lastName = "Sah"

let fullName = `${firstName} ${middleName} ${lastName}`;
console.log(fullName);
//output: Raja Ram Sah




let a = 10, b = 20, c = 30;
let numbers = `Number 1 = ${a} Number 2 = ${b} Number 3 = ${c}`;
console.log(numbers);
// Output: Number 1 = 10, Number 2 = 20, Number 3 = 30


//let str = new String("RajaRam");
console.log(str);
console.log(str.length);
// Output: 7



let str = "RajaRam \nSah"
console.log(str);
// Output:
// RajaRam
// Sah


//let str = "hello World";

for (let ch of str) {
    console.log(ch);
}
// Output:
// h
// e  
// l
// l
// o
//  
// W
// o
// r
// l
// d


//let str = "helloWorld";

for (let ch in str) {
    console.log(ch);
}
// Output:
// 0
// 1
// 2




//let str = "helloWorld";
let name = str.length;
// let cap = str.toUpperCase();
// let trm = str.trim()
// let ind = str.includes("W");

// console.log(str.indexOf("l"));
//console.log(str.charAt(5));
//console.log(str.replace("h","H"));
console.log(str.slice(0, 5));

