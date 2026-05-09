//👍 OOPS
//Class and Object in JavaScript

class Student {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  show() {
    console.log(this.name, this.age);
  }
}

let s1 = new Student("Aman", 20);
s1.show();


// A constructor in OOP is a special method that is automatically called when an object is created.

class Student{
    constructor(name="john", a=5){

        this.name = name
        this.roll_no = a; 
    }
}

// Do not touch the Code  Below
let x=new Student("vaibhav",101);
console.log(x.name);
//console.log(x.roll_no);


//Abstraction means hiding complex implementation details and showing only essential features.
class Car {
  start() {
    this.#igniteEngine();
    console.log("Car started");
  }

  #igniteEngine() {
    console.log("Engine ignition process...");
  }
}

let car = new Car();
car.start(); 

// Encapsulation means binding data (variables) and methods together inside a class and controlling access to them.

class BankAccount {
  balance = 0; // private field

  deposit(amount) {
    this.balance += amount;
  }

  getBalance() {
    return this.balance;
  }
}

const acc = new BankAccount();

acc.deposit(1000);

console.log(acc.getBalance()); // 1000




// Inheritance allows one class to reuse properties and methods of another class.

class Animal {
  speak() {
    console.log("Animal makes sound");
  }
}

class Dog extends Animal {
  bark() {
    console.log("Dog barks");
  }
}

const d = new Dog();

d.speak(); // inherited
d.bark();

// Polymorphism means same method behaves differently for different objects.

class Animal {
  sound() {
    console.log("Animal sound");
  }
}

class Cat extends Animal {
  sound() {
    console.log("Meow");
  }
}

class Cow extends Animal {
  sound() {
    console.log("Moo");
  }
}

let animals = [new Cat(), new Cow()];

animals.forEach(a => a.sound());

// Abstraction Hiding internal details.

// reusable
// cleaner
// modular
// easier to debug

class Stack {
  constructor() {
    this.items = [];
  }

  push(element) {
    this.items.push(element);
  }

  pop() {
    return this.items.pop();
  }

  peek() {
    return this.items[this.items.length - 1];
  }
}

const stack = new Stack();

stack.push(10);
stack.push(20);

console.log(stack.pop()); // 20
console.log(stack.peek()); // 10

//👍 Binary Search

function binarySearch(arr, target) {
  let left = 0;
  let right = arr.length - 1;

  while (left <= right) {
    let mid = Math.floor((left + right) / 2);

    if (arr[mid] === target) {
      return mid;
    }

    if (arr[mid] < target) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }

  return -1;
}

const arr = [1, 3, 5, 7, 9];

console.log(binarySearch(arr, 7)); // 3

//👍 Map and Set

const myMap = new Map();
myMap.set("name", "Rahul");
myMap.set(1, "One");
myMap.set(true, "Yes");
console.log(myMap.get("name")); // Rahul
console.log(myMap.has(1)); // true
myMap.delete(true);
console.log(myMap.size);

for (let [key, value] of myMap) {
  console.log(key, value);
}

// name Rahul
// 1 One

const student = new Map();

student.set("name", "Aman");
student.set("age", 22);

console.log(student.get("name")); // Aman

//A Set stores unique values only.

const mySet = new Set();
mySet.add(10);
mySet.add(20);
mySet.add(10); // Duplicate ignored
console.log(mySet);
//Set(2) {10, 20}

//Checking Value
console.log(mySet.has(20)); // true
//Delete Value

mySet.delete(10);
//Size of Set
console.log(mySet.size); // 1

//Loop Through Set
for (let value of mySet) {
  console.log(value);
}

//Remove Duplicates Using Set
const nums = [1, 2, 2, 3, 4, 4];

const uniqueNums = [...new Set(nums)];

console.log(uniqueNums); // [1, 2, 3, 4]

//👍 Queues A queue is a linear data structure FIFO (First In, First Out) The first element added is the first one removed.

let queue = [];
let currentSize = queue.length;
let max = 4;

function enqueue(newVal) {
  if (currentSize >= max) {
    console.log("queue is full", newVal);
  } else {
    queue[currentSize] = newVal;
    currentSize++;
  }
}
function display() {
  console.log(queue);
}

function dequeue() {
  if (currentSize > 0) {
    for (let i = 0; i < queue.length; i++) {
      queue[i] = queue[i + 1];
      //console.log(queue[i]);
    }
    currentSize--;
    queue.length = currentSize;
  } else {
    console.log("queue is already empty");
  }
}

//enqueue(20);
// display();

//👍 Stacks A stack is a linear data structure  LIFO (Last In, First Out) The last element added is the first one removed.

let data = [];
let currentSize = data.length;
let max = 4;

function push(newVal) {
  if (currentSize >= max) {
    console.log("stack is full", newVal);
  }
  data[currentSize] = newVal;
  currentSize++;
}

function pop() {
  if (currentSize > 0) {
    currentSize--;
    data.length = currentSize;
  } else {
    consolelog("stack is already empty");
  }
}

push(20);
push(30);
push(40);
push(50);
push(60);
pop();
pop();
pop();
pop();
pop();

console.log(data);

//👍 Linked List

//Structure of Linked List
//[10 | next] -> [20 | next] -> [30 | null]
// Node Class in JavaScript
class Node {
  constructor(data) {
    this.data = data;
    this.next = null;
  }
}
const node1 = new Node(10);
const node2 = new Node(20);

node1.next = node2;

console.log(node1);

// Creating Nodes
const node1 = new Node(10);
const node2 = new Node(20);

node1.next = node2;

console.log(node1);

// Full Linked List Class
class Node {
  constructor(data) {
    this.data = data;
    this.next = null;
  }
}

class LinkedList {
  constructor() {
    this.head = null;
  }

  // Insert at end
  append(data) {
    const newNode = new Node(data);

    if (!this.head) {
      this.head = newNode;
      return;
    }

    let current = this.head;

    while (current.next) {
      current = current.next;
    }

    current.next = newNode;
  }

  // Print list
  print() {
    let current = this.head;

    while (current) {
      console.log(current.data);
      current = current.next;
    }
  }
}

// Using Linked List
const list = new LinkedList();

list.append(10);
list.append(20);
list.append(30);

list.print();

// Insert at Beginning

// prepend(data) {
//   const newNode = new Node(data);

//   newNode.next = this.head;
//   this.head = newNode;
// }

//Delete First Node

// deleteFirst() {
//   if (!this.head) return;

//   this.head = this.head.next;
// }

//Time Complexity
// Operation	Complexity
// Insert at Beginning	O(1)
// Insert at End	O(n)
// Search	O(n)
// Delete	O(n)

//👍 Recursion

//Simple Example
function printNumbers(n) {
  if (n === 0) return;

  console.log(n);

  printNumbers(n - 1);
}

printNumbers(5);

//Factorial Using Recursion
function factorial(n) {
  if (n === 0) return 1;

  return n * factorial(n - 1);
}

console.log(factorial(5)); // 120 = 5 * 4 * 3 * 2 * 1

// Fibonacci Using Recursion

function fibonacci(n) {
  if (n <= 1) return n;

  return fibonacci(n - 1) + fibonacci(n - 2);
}

console.log(fibonacci(6));

// Interview One-Line Definitions

// Linked List => Nodes connected using references

// Recursion => Function calling itself

//-----------------------------------------------------------------------------------------------------------------
