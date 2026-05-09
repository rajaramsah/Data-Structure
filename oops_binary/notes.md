OOPS (Object-Oriented Programming System) concepts are the core principles that make programming with objects efficient, modular, and reusable.
They are used in many languages — like JavaScript, Java, Python, C++, and C#.

Here are the main OOPS concepts 👇

🧱 1. Class

# A class is a blueprint or template for creating objects.

It defines properties (variables) and methods (functions).

Think of it like a “design plan” for an object.

Example (JavaScript):

class Car {
constructor(name, model) {
this.name = name;
this.model = model;
}

start() {
console.log(`${this.name} is starting...`);
}
}

🚗 2. Object

# An object is an instance of a class.

It has its own data (state) and behavior (methods).

Example:

const car1 = new Car("Tesla", "Model X");
car1.start(); // Tesla is starting...

🧬 3. Encapsulation

# Encapsulation means binding data and methods together and restricting direct access to some components.

Achieved by making data private and using getters/setters.

Prevents accidental modification.

Example:

class Account {
#balance = 0; // private property

deposit(amount) {
this.#balance += amount;
}

getBalance() {
return this.#balance;
}
}

const acc = new Account();
acc.deposit(500);
console.log(acc.getBalance()); // 500

🧩 4. Abstraction

# Abstraction means showing only essential features and hiding the background details.

Focus on what an object does, not how it does it.

Example:

class CoffeeMachine {
start() {
console.log("Starting the machine...");
}

brewCoffee() {
console.log("Brewing coffee...");
}
}

const machine = new CoffeeMachine();
machine.start(); // hides internal details of how coffee is brewed

🧬 5. Inheritance

# Inheritance allows a class to inherit properties and methods from another class.

Promotes code reusability.

Example:

class Animal {
eat() {
console.log("Eating...");
}
}

class Dog extends Animal {
bark() {
console.log("Barking...");
}
}

const d = new Dog();
d.eat(); // Inherited from Animal
d.bark(); // Defined in Dog

🎭 6. Polymorphism

# Polymorphism means one interface, many forms — a single function behaves differently depending on the object that calls it.

Example:

class Animal {
speak() {
console.log("Animal sound");
}
}

class Dog extends Animal {
speak() {
console.log("Bark");
}
}

class Cat extends Animal {
speak() {
console.log("Meow");
}
}

const animals = [new Dog(), new Cat()];
animals.forEach(a => a.speak());
// Bark
// Meow

⚙️ Summary Table
Concept Description Example
Class Blueprint for objects class Car {}
Object Instance of class const c = new Car()
Encapsulation Hiding internal data #balance with getter/setter
Abstraction Hiding implementation details Only show start()
Inheritance Reuse parent class features class Dog extends Animal
Polymorphism Same method, different behavior speak() in Dog/Cat

Excellent 👍 — understanding Map and Set in JavaScript is very important for writing clean, efficient code.
They were introduced in ES6 (ECMAScript 2015) and are very useful for storing collections of data with special properties.

Let’s break it down 👇

🗺️ 1. Map in JavaScript
🔹 What is a Map?

A Map is a collection of key–value pairs, like an object —
but keys can be of any type (not just strings).

✅ Creating a Map
let map = new Map();

🧱 Adding values
map.set("name", "Raj");
map.set(1, "One");
map.set(true, "Boolean Key");

🔍 Getting values
console.log(map.get("name")); // Raj
console.log(map.get(1)); // One

❓ Checking existence
console.log(map.has("name")); // true
console.log(map.has("age")); // false

🗑️ Deleting values
map.delete(1);

🚮 Clear all entries
map.clear();

🧮 Map size
console.log(map.size);

🔁 Iterating through a Map
let map = new Map([
["name", "Raj"],
["age", 25],
["country", "India"]
]);

// Loop with for...of
for (let [key, value] of map) {
console.log(key, "→", value);
}

// Only keys
for (let key of map.keys()) {
console.log(key);
}

// Only values
for (let value of map.values()) {
console.log(value);
}

// Using forEach
map.forEach((value, key) => {
console.log(`${key}: ${value}`);
});

⚡ Example:
let scores = new Map();
scores.set("Alice", 90);
scores.set("Bob", 85);
scores.set("Charlie", 95);

// Find average score
let total = 0;
for (let val of scores.values()) total += val;
console.log(total / scores.size); // 90

🧩 2. Set in JavaScript
🔹 What is a Set?

A Set is a collection of unique values —
no duplicates allowed!

✅ Creating a Set
let set = new Set();

🧱 Adding values
set.add(1);
set.add(2);
set.add(2); // ignored (duplicate)
set.add("Hello");

📋 Contents
console.log(set); // Set(3) {1, 2, "Hello"}

🔍 Check existence
console.log(set.has(1)); // true
console.log(set.has(3)); // false

🗑️ Delete values
set.delete(2);

🚮 Clear all
set.clear();

🧮 Set size
console.log(set.size);

🔁 Iterating through a Set
let set = new Set(["apple", "banana", "mango"]);

for (let item of set) {
console.log(item);
}

// or
set.forEach(value => console.log(value));

⚡ Example: Remove Duplicates from an Array
let arr = [1, 2, 3, 2, 4, 1, 5];
let unique = [...new Set(arr)];
console.log(unique); // [1, 2, 3, 4, 5]

🧠 Map vs Object | Set vs Array
Feature Map Object
Key type Any (objects, functions, etc.) String or Symbol only
Order Preserves insertion order No guaranteed order
Size map.size Must count manually
Iteration Easy with for...of Needs Object.keys()
Feature Set Array
Duplicates ❌ No ✅ Yes
Order ✅ Maintains insertion order ✅ Maintains order
Access by index ❌ No ✅ Yes
Search speed ⚡ Faster for lookups Slower for large data
🔧 Practical Use-Cases
Use Case Use
Counting frequency Map
Storing unique items Set
Caching results Map
Removing duplicates Set
Keeping visited nodes (graphs) Set

Perfect 👌 — Binary Search is one of the most important and efficient algorithms in programming and DSA.
Let’s go step-by-step through the concept, logic, and JavaScript code.

⚙️ What is Binary Search?

Binary Search is an algorithm to find an element’s position in a sorted array.

It works by repeatedly dividing the search range by half —
much faster than linear search.

🔍 Concept (Step-by-Step)

Given a sorted array, we:

Find the middle element.

If the middle element equals the target → ✅ found.

If the target is smaller → search in the left half.

If the target is greater → search in the right half.

Repeat until found or search range becomes empty.

🧠 Algorithm

Let:

low = 0

high = arr.length - 1

While low <= high:

mid = Math.floor((low + high) / 2)

Compare arr[mid] with target

💻 Binary Search (Iterative Method)
function binarySearch(arr, target) {
let low = 0;
let high = arr.length - 1;

while (low <= high) {
let mid = Math.floor((low + high) / 2);

    if (arr[mid] === target) {
      return mid; // found
    }
    else if (arr[mid] < target) {
      low = mid + 1; // search right half
    }
    else {
      high = mid - 1; // search left half
    }

}

return -1; // not found
}

// Example
let nums = [2, 4, 6, 8, 10, 12, 14];
console.log(binarySearch(nums, 10)); // 4
console.log(binarySearch(nums, 5)); // -1

🧩 Binary Search (Recursive Method)
function binarySearchRecursive(arr, target, low = 0, high = arr.length - 1) {
if (low > high) return -1; // not found

let mid = Math.floor((low + high) / 2);

if (arr[mid] === target) return mid;

if (arr[mid] < target)
return binarySearchRecursive(arr, target, mid + 1, high);
else
return binarySearchRecursive(arr, target, low, mid - 1);
}

// Example
let arr = [1, 3, 5, 7, 9, 11];
console.log(binarySearchRecursive(arr, 7)); // 3
console.log(binarySearchRecursive(arr, 8)); // -1

⏱️ Time & Space Complexity
Case Time Complexity Space Complexity
Best O(1) O(1)
Average O(log n) O(1)
Worst O(log n) O(1)

✅ Recursive version has O(log n) space because of call stack.
✅ Array must be sorted — otherwise binary search won’t work.

⚡ Example Problem

👉 Find the index of the first occurrence of a number in a sorted array with duplicates.

function firstOccurrence(arr, target) {
let low = 0, high = arr.length - 1, ans = -1;

while (low <= high) {
let mid = Math.floor((low + high) / 2);

    if (arr[mid] === target) {
      ans = mid;      // possible answer
      high = mid - 1; // keep searching left
    } else if (arr[mid] < target) {
      low = mid + 1;
    } else {
      high = mid - 1;
    }

}

return ans;
}

console.log(firstOccurrence([1,2,2,2,3,4], 2)); // 1
