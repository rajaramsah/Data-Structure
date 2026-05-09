var removeElements = function (head, val) {
  let dummy = new ListNode(0);
  dummy.next = head;

  let cuurent = dummy;

  while (cuurent.next !== null) {
    if (cuurent.next.val == val) {
      cuurent.next = cuurent.next.next;
    } else {
      cuurent = cuurent.next;
    }
  }
  return dummy.next;
};

function ListNode(val, next = null) {
  this.val = val;
  this.next = next;
}

var removeElements = function (head, val) {
  let dummy = new ListNode(0);
  dummy.next = head;
  let current = dummy;

  while (current.next !== null) {
    if (current.next.val === val) {
      current.next = current.next.next;
    } else {
      current = current.next;
    }
  }

  return dummy.next;
};

let head = new ListNode(
  1,
  new ListNode(2, new ListNode(6, new ListNode(3, new ListNode(6)))),
);

let result = removeElements(head, 6);
console.log(result);

//! Output: 1 → 2 → 3

var deleteNode = function (node) {
  node.val = node.next.val;
  node.next = node.next.next;
};

var getIntersectionNode = function (headA, headB) {
  if (!headA || !headB) return null;

  let pA = headA;
  let pB = headB;

  while (pA !== pB) {
    if (pA == null) {
      pA = headB;
    } else {
      pA = pA.next;
    }

    if (pB == null) {
      pB = headA;
    } else {
      pB = pB.next;
    }
  }
  return pA;
};

var reverseList = function (head) {
  let prev = null;
  let current = head;

  while (current !== null) {
    let nextTemp = current.next;
    current.next = prev;
    prev = current;
    current = nextTemp;
  }
  return prev;
};

var isPalindrome = function (head) {
  let arr = [];

  while (head) {
    arr.push(head.val);
    head = head.next;
  }
  let left = 0,
    right = arr.length - 1;

  while (left < right) {
    if (arr[left] !== arr[right]) {
      return false;
    }

    left++;
    right--;
  }
  return true;
};

var rotateRight = function (head, k) {
  if (!head || !head.next || k == 0) return head;

  // Step 1: Find length and tail
  let length = 1;
  let tail = head;

  while (tail.next) {
    tail = tail.next;
    length++;
  }

  // Step 2: Make it circular
  tail.next = head;

  // Step 3: Normalize k
  k = k % length;

  // Step 4: Find new tail (length - k - 1 steps)
  let stepsToNewTail = length - k - 1;
  let newTail = head;

  for (let i = 0; i < stepsToNewTail; i++) {
    newTail = newTail.next;
  }

  // Step 5: Set new head and break circle
  let newHead = newTail.next;
  newTail.next = null;

  return newHead;
};

var mergeTwoLists = function (list1, list2) {
  let dummy = new ListNode(-1);
  let current = dummy;

  while (list1 && list2) {
    if (list1.val <= list2.val) {
      current.next = list1;
      list1 = list1.next;
    } else {
      current.next = list2;
      list2 = list2.next;
    }
    current = current.next;
  }

  // Attach remaining nodes
  current.next = list1 || list2;

  return dummy.next;
};

var removeNthFromEnd = function (head, n) {
  let dummy = new ListNode(0);
  dummy.next = head;

  let fast = dummy;
  let slow = dummy;

  for (let i = 0; i <= n; i++) {
    fast = fast.next;
  }
  while (fast) {
    fast = fast.next;
    slow = slow.next;
  }

  slow.next = slow.next.next;
  return dummy.next;
};

var detectCycle = function (head) {
  if (!head || !head.next) return null;

  let slow = head;
  let fast = head;

  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;

    if (slow == fast) {
      let entry = head;

      while (entry !== slow) {
        entry = entry.next;
        slow = slow.next;
      }
      return entry;
    }
  }
  return null;
};
