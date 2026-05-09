function print_output(n) {
  /*Print all even numbers from 1 to n except the ones divisible by 4
    use the help of continue statement to leverage this */


  for (let i = 1; i <= n; i++) {
    if (i % 2 === 0) {
      if (i % 4 === 0) {
        continue;
      }
      console.log(i);
    }
  }
}
print_output(10)

// for loop break

function print_series(n, m) {
  /* Print the following series from 1 to n if m is present stop printing the series 
            Note print all the numbers in a separated line */

  let n = 10;
  let m = 6;
  for (let i = 1; i <= n; i++) {
    if (i == m) {
      break;
    }
    console.log(i);
  }
}

function print_pattern() {
  /* Function to print the pattern */

  let i = 5;

  while (i > 0) {
    let j = 0;
    let line = "";
    while (j < i) {
      line += "*";
      j++;
    }
    console.log(line);
    i--;
  }

  i = 1;
  while (i <= 5) {
    let j = 0;
    let line = "";
    while (j < i) {
      line += "*";
      j++;
    }
    console.log(line);
    i++;
  }
}
