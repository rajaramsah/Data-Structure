// function node(data) {
//   ((this.data = data), (this.next = null));
// }
// let head = new node(5);
// let mid = new node(10);
// let tail = new node(15);
// head.next = mid;
// mid.next = tail;
// console.log(head);

// 👍 linklist insertion

// function node(data) {
//   ((this.data = data), (this.next = null));
// }

// function inseratend(val, head) {
//   let current = head;
//   while (current.next != null) {
//     current = current.next;
//   }
//   current.next = val;
// }

// function traversal(head) {
//   let current = head;
//   while (current != null) {
//     console.log(current.data);
//     current = current.next;
//   }
// }

// let head = new node(10);
// let mid = new node(20);

// head.next = mid;
// let tailnode = new node(900);

// let newnode = new node(25);
// newnode.next = head;

// head = newnode;

// //console.log(newnode.next);
// // console.log(head.data);

// inseratend(tailnode, head);
// traversal(head);

//👍 Deletion in linklist

function node(data) {
  ((this.data = data), (this.next = null));
}

function inseratend(val, head) {
  let current = head;
  while (current.next != null) {
    current = current.next;
  }
  current.next = val;
}

function traversal(head) {
  let current = head;
  while (current != null) {
    console.log(current.data);
    current = current.next;
  }
}

function deletatfirst(head) {
  return head.next;
}
function deletatend(head) {
  let current = head;
  while (current.next.next != null) {
    current = current.next;
  }
  current.next = null;
  return head;
}
let head = new node(10);
let mid = new node(20);
let tail = new node(900);

head.next = mid;
mid.next = tail;

// head = deletatfirst(head);
head = deletatend(head);

traversal(head);

//👍 linklist RemoveElement

function ListNode(val, next = null) {
  this.val = val;
  this.next = next;
}
var removeElements = function (head, val) {
  let dummy = new ListNode(0);
  dummy.next = head;

  let current = dummy;

  while (current.next !== null) {
    if (current.next.val == val) {
      current.next = current.next.next;
    } else {
      current = current.next;
    }
  }
  return dummy.next;
};
let head = new ListNode(1);
head.next = new ListNode(2);
head.next.next = new ListNode(6);
head.next.next.next = new ListNode(3);
head.next.next.next.next = new ListNode(6);

let result = removeElements(head, 6);
let current = result;

while (current !== null) {
  console.log(current.val);
  current = current.next;
}
