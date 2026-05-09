//Basic Structure

function printNumbers(n) {
  if (n === 0) return; // base case (stop)

  console.log(n);
  printNumbers(n - 1); // recursive call
}

printNumbers(5);

function recursiveFunction(params) {
  if (baseCondition) {
    return result;
  }

  return recursiveFunction(smallerInput);
}

//Factorial

function factorial(n) {
  if (n === 0) return 1; // base case
  return n * factorial(n - 1);
}
console.log(factorial(5));

//Fibonacci
function fib(n) {
  if (n <= 1) return n;
  return fib(n - 1) + fib(n - 2);
}
console.log(fib(8));
