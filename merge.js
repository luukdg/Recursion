const testArr = [3, 2, 1, 13, 8, 5, 0, 1];

function mergeSort(arr) {
  if (arr.length <= 1) {
    return arr;
  } else {
    // Calculate half
    const half = Math.ceil(arr.length / 2);

    const leftHalf = mergeSort(arr.slice(0, half));
    const rightHalf = mergeSort(arr.slice(half));

    console.log("Left: ", leftHalf);
    console.log("Right: ", rightHalf);

    return merge(leftHalf, rightHalf);
  }
}

function merge(leftHalf, rightHalf) {
  let result = [];
  let indexLeft = 0;
  let indexRight = 0;

  while (indexLeft < leftHalf.length && indexRight < rightHalf.length) {
    if (leftHalf[indexLeft] <= rightHalf[indexRight]) {
      result.push(leftHalf[indexLeft]);
      indexLeft++;
    } else {
      result.push(rightHalf[indexRight]);
      indexRight++;
    }
  }

  while (indexLeft < leftHalf.length) {
    result.push(leftHalf[indexLeft]);
    indexLeft++;
  }

  while (indexRight < rightHalf.length) {
    result.push(rightHalf[indexRight]);
    indexRight++;
  }

  console.log("Result array: ", result);
  return result;
}

mergeSort(testArr);
