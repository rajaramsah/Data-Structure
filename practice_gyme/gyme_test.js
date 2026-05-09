
//  The task is to find the nth number in the Fibonacci series.
// let a = 0, b = 1;
// for (let i = 2; i <= 10; i++) {
//     let c = a + b;
//     console.log(c);
//     a = b;
//     b = c;
// }
// output 
 
1 
2
3
5
8
13
21
34
55




let n = 20;
let a = 0, b = 1;
for (let i = 3; i <= n; i++) {
    let c = a + b;
    if(i==n){
    console.log(c);
    }
    a = b;
    b = c;
}

//output 4181