//?1.👍 Validate String and Palindrome

let str = "madam";

var isValid = function (str) {
  let reversed = str.split("").reverse().join("");

  if (str == reversed) {
    return "Palindrome";
  } else {
    return "Not a palindrome";
  }
};

console.log(isValid(str)); // Palindrome



//?2.👍 Maximum Number of Words  Return the maximum number of words that appear in a single sentence.

function mostWordsFound(sentences) {
  let maxWords = 0;
  for (let str of sentences) {
    maxWords = Math.max(maxWords, str.split(" ").length);
  }
  return maxWords;
};
console.log(
  mostWordsFound(["I love coding", "This is easy problem", "JavaScript is fun"])
);
// Output: 4



//?3.👍 You have given a string , You have to add characters at start of string to make it a palindrome .

function minimum_count(str) {

  let n = str.length;

  function isPalindrome(str, start, end) {

    while (start < end) {
      if (str[start] !== str[end]) return false;
      start++;
      end--;
    }
    return true;

  }

  let prefix = 0;
  for (let i = n - 1; i >= 0; i--) {
    if (isPalindrome(str, 0, i)) {
      prefix = i + 1;
      break;
    }
  }
  return n - prefix;

};
console.log(minimum_count("abc"));
//! Output: 2

// ?4.👍 Given a String Extract all numbers from it and store it inside an array. Return the Array Once extraction is completed.

function extract_number(s) {
  let num = "";

  for (let ch of s) {
    if (ch >= "0" && ch <= "9") {
      num += ch;
    } else if (num.length > 0) {
      break; // stop when the number ends
    }
  }

  if (num == "") {
    return null;
  } else {
    return Number(num);
  }
};
console.log(extract_number("abc123def"));
// Output: 123

//?5.👍 In A exam with negative marking the passing criteria is you have to score zero or positive marks, you have to move all the failed students to last of the array .

function arrange(arr) {

  let n = arr.length;
  let j = 0;

  for (let i = 0; i < n; i++) {
    if (arr[i] >= 0) {
      [arr[i], arr[j]] = [arr[j], arr[i]];
      j++;
    }
  }
  return arr;
};
console.log(arrange([-1, 2, -3, 4, 5, -6]));
// Output: [2, 4, 5, -3, -1, -6]


// ?6.👍 Given a string, create an array of size 26, where each element represents the frequency of a character from 'a' to 'z' in the given string.

function charFrequency(s) {

  let freq = new Array(26).fill(0);
  for (let ch of s) {
    if (ch >= 'a' && ch <= 'z') {
      let index = ch.charCodeAt(0) - 'a'.charCodeAt(0);
      freq[index]++;
    }
  }
  return freq;
};
console.log(charFrequency("hello world"));
// Output: [0, 0, 0, 1, 1, 0, 0, 1, 0, 0, 0, 3, 0, 1, 2, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0]


