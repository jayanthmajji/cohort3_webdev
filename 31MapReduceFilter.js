// map , reduce and filter

// map
// which basically transform an array

// double the array

const arr = [2, 4, 6, 8];
const result = arr.map((x) => x * 2);
console.log(result);

// triple the array

const arr2 = [2, 4, 6, 8];
const result2 = arr.map((x) => x * 3);
console.log(result2);

// number to binary array
const arr3 = [2, 4, 6, 8];
const result3 = arr.map((x) => x.toString(2));
console.log(result3);

// filter
// to filter out the values in the array

const array = [1, 2, 3, 4, 5, 6];

const output = array.filter((x) => x > 5);
console.log(output);

const input = [1, 2, 3, 4, 5];

let sum = 0;
for (let i = 0; i < input.length; i++) {
  sum += input[i];
}

console.log(sum);

// reduce
// this is used to find a single value after the iteration over the entire array
// acc is the sum and the curr is the current value

const res = input.reduce((acc, curr) => {
  acc += curr;
  return acc;
}, 0);

console.log(res);
