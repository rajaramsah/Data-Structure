

function swap(a, b) {
  //write the code to swap two numbers inside this block

  a = a + b;
  b = a - b;
  a = a - b;

  //dont change below code
  console.log("a value is =", a);
  console.log("b value is =", b);
}


let a = 5;
let b = 10;

[a, b] = [b, a];

console.log(a, b); // 10 5

//let a = 5;
//let b = 10;

// [a, b] = [b, a];

// console.log(a, b); // 10 5

a = a + b;
//console.log(a); 15
b = a - b;
//console.log(b); 5

a = a - b;
//console.log(a);10

console.log(a, b);




//let a=10;
//let b = 20;
let c;
c = a;
//console.log(c);
a = b;
//console.log(a);
b = c;
//console.log(b);
console.log(a, b);
