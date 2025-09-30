// Iteration
function fibs(num) {
  let fibArray = [0, 1];

  let num1 = 0;
  let num2 = 1;

  for (let i = 0; i < num - 2; i++) {
    let num3 = num1 + num2;
    fibArray.push(num3);

    num1 = num2;
    num2 = num3;
  }

  console.log(fibArray);
}

let fibArray = [];

// Recursive
function fibsRecursive(n) {
  if (n === 1) return [0];
  if (n === 2) return [0, 1];

  const arr = fibsRecursive(n - 1);
  arr.push(arr[arr.length - 1] + arr[arr.length - 2]);
  return arr;
}

fibs(10);
fibsRecursive(10);
