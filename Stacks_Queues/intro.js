// 👍 Let’s go over Stacks and Queues in JavaScript, step by step

// 🥞 Stacks
// A stack is a Last In, First Out (LIFO) data structure.
// Think of a stack like a pile of plates — the last plate you put on is the first one you take off.
// ✨ Core Operations

// push() → add to the top

// pop() → remove from the top

// peek() / top() → see the top element

// isEmpty() → check if empty

// size() → number of elements

// ✅ Example: Implementing a Stack using an Array

class Stack {
  constructor() {
    this.items = [];
  }

  // Add element to the top
  push(element) {
    this.items.push(element);
  }

  //   // Remove the top element
  //   pop() {
  //     if (this.isEmpty()) return "Stack is empty";
  //     return this.items.pop();
  //   }

  //   // Peek top element
  //   peek() {
  //     return this.items[this.items.length - 1];
  //   }

  //   // Check if stack is empty
  //   isEmpty() {
  //     return this.items.length == 0;
  //   }

  //   // Get size
  //   size() {
  //     return this.items.length;
  //   }

  //   // Print stack
  // print() {
  //   console.log(items);
  // }
}

// Example usage
const stack = new Stack();
stack.push(10);
// stack.push(20);
// stack.push(30);
// console.log(stack.peek()); // 30
// stack.pop();
//stack.print(); // 10,20

console.log();

// 🚶‍♂️ Queues 👍
// A queue is a First In, First Out (FIFO) data structure.
// Think of a queue like a line at the ticket counter — the first person in line is served first.
// ✨ Core Operations

// enqueue() → add to the back

// dequeue() → remove from the front

// front() → view the front element

// isEmpty() → check if empty

// size() → number of elements

// ✅ Example: Implementing a Queue using an Array

// class Queue {
//   constructor() {
//     this.items = [];
//   }

//   // Add to the queue
//   enqueue(element) {
//     this.items.push(element);
//   }

//   // Remove from the queue
//   dequeue() {
//     if (this.isEmpty()) return "Queue is empty";
//     return this.items.shift(); // removes from front
//   }

//   // Peek front element
//   front() {
//     if (this.isEmpty()) return "Queue is empty";
//     return this.items[0];
//   }

//   // Check if queue is empty
//   isEmpty() {
//     return this.items.length === 0;
//   }

//   // Get size
//   size() {
//     return this.items.length;
//   }

//   // Print queue
//   print() {
//     console.log(this.items.toString());
//   }
// }

// // Example usage
// const queue = new Queue();
// queue.enqueue(10);
// queue.enqueue(20);
// queue.enqueue(30);
// console.log(queue.front()); // 10
// queue.dequeue();
// queue.print(); // 20,30

// // ⚡ Bonus: Queue using Two Stacks
// // This is a common interview question.

// class QueueUsingStacks {
//   constructor() {
//     this.stack1 = [];
//     this.stack2 = [];
//   }

//   enqueue(element) {
//     this.stack1.push(element);
//   }

//   dequeue() {
//     if (this.stack2.length === 0) {
//       while (this.stack1.length > 0) {
//         this.stack2.push(this.stack1.pop());
//       }
//     }
//     return this.stack2.pop();
//   }

//   isEmpty() {
//     return this.stack1.length === 0 && this.stack2.length === 0;
//   }

//   size() {
//     return this.stack1.length + this.stack2.length;
//   }
// }

// // Would you like me to show real-world use cases of stacks and queues (like undo/redo, task scheduling, etc.) next?
