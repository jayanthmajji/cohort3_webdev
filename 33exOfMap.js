// some examples on map , reduce and filter

// ex - 1
// Given an array of numbers, create a new array where every number is multiplied by 2.
const array = [2, 4, 6, 8, 10];

const result = array.map((x) => x * 2);
console.log(result);

// ex - 2
// Given an array of ages, get only the ages of people who are 18 or older.

const ages = [12, 18, 25, 15, 30, 16, 40];
// reduce method
const res = ages.reduce((acc, curr) => {
  if (curr > 18) {
    acc.push(curr);
  }
  return acc;
}, []);

console.log(res);

// filter method

const res2 = ages.filter((x) => x > 18);
console.log(res2);

// ex - 3

// Given an array of numbers, calculate their total sum.

const numbers = [10, 20, 30, 40, 50];

const sum = numbers.reduce((acc, curr) => {
  acc += curr;
  return acc;
}, 0);

console.log(sum);

// ex - 4
// Given an array of names, convert every name into uppercase.

const names = ["jayanth", "rahul", "kiran", "arjun"];

const upperCase = names.map((x) => x.toUpperCase());
console.log(upperCase);

// ex - 5
// Given an array of positive and negative numbers, get only the positive numbers.
const nums = [-10, 20, -5, 30, 0, 15];

// filter method
const output = nums.filter((x) => x > 0);
console.log(output);

// reduce method
const output2 = nums.reduce((acc, curr) => {
  if (curr > 0) {
    acc.push(curr);
  }
  return acc;
}, []);

console.log(output2);

// ex - 6
// Given an array of employee objects, extract the names of all employees.
const employees = [
  { id: 1, name: "John", salary: 30000 },
  { id: 2, name: "Alex", salary: 45000 },
  { id: 3, name: "David", salary: 25000 },
  { id: 4, name: "Sam", salary: 60000 },
];

const name = employees.map((x) => x.name);
console.log(name);

const name2 = employees.reduce((acc, curr) => {
  acc.push(curr.name);
  return acc;
}, []);
console.log(name2);

// ex - 7
// Get products whose price is greater than ₹10,000.
const products = [
  { name: "Laptop", price: 50000 },
  { name: "Mouse", price: 500 },
  { name: "Mobile", price: 20000 },
  { name: "Keyboard", price: 1500 },
  { name: "Tablet", price: 30000 },
];

const ans = products.reduce((acc, curr) => {
  if (curr.price > 10000) {
    acc.push(curr.name);
  }
  return acc;
}, []);

console.log(ans);

const ans2 = products.filter((x) => x.price > 10000).map((x) => x.name);
console.log(ans2);
