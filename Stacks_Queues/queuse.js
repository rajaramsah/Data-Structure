//Create a class Queue and implement the following operations to create a Queue from scratch
// Enqueue
// Dequeue
// is_empty
// get_first_element - element present in the front of the the Queue.


class Queue {
    constructor() {
        this.items = [];  // Array to store queue elements
    }

    // Add element at the end
    enqueue(element) {
        this.items.push(element);
    }

    // Remove element from the front
    dequeue() {
        if (this.is_empty()) {
            return "Queue is empty";
        }
        return this.items.shift();
    }

    // Check if the queue is empty
    is_empty() {
        return this.items.length === 0;
    }

    // Get the element at the front
    get_first_element() {
        if (this.is_empty()) {
            return "Queue is empty";
        }
        return this.items[0];
    }

    // Optional: display all elements
    print() {
        console.log(this.items.join(" <- "));
    }
}



let q = new Queue();

q.enqueue(10);
q.enqueue(20);
q.enqueue(30);

q.print();               // Output: 10 <- 20 <- 30

console.log(q.get_first_element()); // Output: 10

console.log(q.dequeue());           // Output: 10
q.print();                          // Output: 20 <- 30

console.log(q.is_empty());          // Output: false

q.dequeue();
q.dequeue();
console.log(q.is_empty());          // Output: true



//Circular Queue


var MyCircularQueue = function(k) {
    this.queue = new Array(k);  // fixed size array
    this.head = -1;              // points to the front
    this.tail = -1;              // points to the rear
    this.size = k;
};

/** Enqueue an element into the circular queue. Return true if successful. */
MyCircularQueue.prototype.enQueue = function(value) {
    if (this.isFull()) return false;
    
    if (this.isEmpty()) this.head = 0;      // first element
    this.tail = (this.tail + 1) % this.size;
    this.queue[this.tail] = value;
    return true;
};

/** Dequeue an element from the circular queue. Return true if successful. */
MyCircularQueue.prototype.deQueue = function() {
    if (this.isEmpty()) return false;
    
    if (this.head === this.tail) {
        // Queue becomes empty after removing the element
        this.head = -1;
        this.tail = -1;
    } else {
        this.head = (this.head + 1) % this.size;
    }
    return true;
};

/** Get the front item from the queue. */
MyCircularQueue.prototype.Front = function() {
    if (this.isEmpty()) return -1;
    return this.queue[this.head];
};

/** Get the last item from the queue. */
MyCircularQueue.prototype.Rear = function() {
    if (this.isEmpty()) return -1;
    return this.queue[this.tail];
};

/** Checks whether the circular queue is empty or not. */
MyCircularQueue.prototype.isEmpty = function() {
    return this.head === -1;
};

/** Checks whether the circular queue is full or not. */
MyCircularQueue.prototype.isFull = function() {
    return ((this.tail + 1) % this.size) === this.head;
};


let cq = new MyCircularQueue(3);
console.log(cq.enQueue(1)); // true
console.log(cq.enQueue(2)); // true
console.log(cq.enQueue(3)); // true
console.log(cq.enQueue(4)); // false, queue full
console.log(cq.Rear());     // 3
console.log(cq.isFull());   // true
console.log(cq.deQueue());  // true
console.log(cq.enQueue(4)); // true
console.log(cq.Rear());     // 4



// Implement Queue Using Stacks


var MyQueue = function() {
    this.stack1 = [];
    this.stack2 = [];
};

/** 
 * @param {number} x
 * @return {void}
 */
MyQueue.prototype.push = function(x) {
    this.stack1.push(x);
};

/**
 * @return {number}
 */
MyQueue.prototype.pop = function() {
    // Move elements only when stack2 is empty
    if (this.stack2.length === 0) {
        while (this.stack1.length > 0) {
            this.stack2.push(this.stack1.pop());
        }
    }
    return this.stack2.pop();
};

/**
 * @return {number}
 */
MyQueue.prototype.peek = function() {
    if (this.stack2.length === 0) {
        while (this.stack1.length > 0) {
            this.stack2.push(this.stack1.pop());
        }
    }
    return this.stack2[this.stack2.length - 1];
};

/**
 * @return {boolean}
 */
MyQueue.prototype.empty = function() {
    return this.stack1.length === 0 && this.stack2.length === 0;
};




/** 
 * Your MyQueue object will be instantiated and called as such:
 * var obj = new MyQueue()
 * obj.push(x)
 * var param_2 = obj.pop()
 * var param_3 = obj.peek()
 * var param_4 = obj.empty()
 */




//Stack Using Queues



var MyStack = function() {
    this.arr = [];
};

/** 
 * @param {number} x
 * @return {void}
 */
MyStack.prototype.push = function(x) {
    this.arr.push(x);
};

/**
 * @return {number}
 */
MyStack.prototype.pop = function() {
    return this.arr.pop();
};

/**
 * @return {number}
 */
MyStack.prototype.top = function() {
    return this.arr[this.arr.length - 1];
};

/**
 * @return {boolean}
 */
MyStack.prototype.empty = function() {
    return this.arr.length === 0;
};



//Non Repeating characters

function solve(A) {
    let freq = {};       // frequency of characters
    let queue = [];      // queue of possible non-repeating chars
    let B = "";          // result string

    for (let ch of A) {
        // update frequency
        freq[ch] = (freq[ch] || 0) + 1;

        // push character into queue
        queue.push(ch);

        // remove characters from front until first non-repeating
        while (queue.length > 0 && freq[queue[0]] > 1) {
            queue.shift();
        }

        // append result
        if (queue.length === 0) {
            B += '#';
        } else {
            B += queue[0];
        }
    }

    return B;
}


//Sliding Window Maxmimum (Important)

var maxSlidingWindow = function(nums, k) {
    let dq = [];   // will store indexes, and maintain decreasing order of values
    let res = [];

    for (let i = 0; i < nums.length; i++) {

        // 1. Remove elements out of the current window (i - k)
        if (dq.length && dq[0] === i - k) {
            dq.shift();
        }

        // 2. Remove smaller elements from back (they can't be max)
        while (dq.length && nums[dq[dq.length - 1]] < nums[i]) {
            dq.pop();
        }

        // 3. Add current index
        dq.push(i);

        // 4. Window starts producing answers from i >= k - 1
        if (i >= k - 1) {
            res.push(nums[dq[0]]); // front of deque is max
        }
    }

    return res;
};


