// quick final examples practice on map , reduce and filter

// questions on map
// ex-1
// Given an array of numbers [2, 4, 6, 8, 10], create a new array containing the square of each number.

const numbers = [2, 4, 6, 8, 10];

const squareOfNumbers = numbers.map((x) => x ** 2);
console.log("the square of each numbers: ", squareOfNumbers);

// ex -2
// Given an array of names ["jayanth", "rahul", "priya", "arun"], convert every name into uppercase.

const names = ["jayanth", "rahul", "priya", "arun"];
const upperCase = names.map((x) => x.toUpperCase());
console.log("the upperCase for each of the name in the array: ", upperCase);

// ex - 3
// Given an array of employees containing id, name, and salary, create a new array containing only employee names.
const employees = [
  { id: 1, name: "jayanth", salary: "27000" },
  { id: 2, name: "arun", salary: "32000" },
  { id: 3, name: "priya", salary: "43000" },
];

const filterName = employees.map((x) => x.name);
console.log("names of the array: ", filterName);

// ex - 4
// Given an array of products with name and price, create a new array where every product's price is increased by 10%.

const products = [
  { name: "laptop", price: "75000" },
  { name: "monitor", price: "95000" },
  { name: "keyboard", price: "10000" },
  { name: "chair", price: "40000" },
];

const productsPrice = products.map((x) => Number(x.price) * 1.1);
console.log("the new array with increased price :", productsPrice);

// ex - 5
// Given an array of numbers [10, 15, 20, 25, 30], create a new array where each number is multiplied by its index position.

const arr = [10, 15, 20, 25, 30];

const multiply = arr.map((x, i) => x * i);
console.log("the new array values:", multiply);
