// some final examples on filter method

// ex -1
// Given an array of numbers [12, 5, 18, 7, 25, 30, 3], return only numbers greater than 15.
const numbers = [12, 5, 18, 7, 25, 30, 3];

const greater = numbers.filter((x) => x > 15);
console.log("the values greater then 15: ", greater);

// ex- 2
// Given an array of students containing name and marks, return students who scored at least 60 marks.

const students = [
  { id: 1, name: "jayanth", marks: "85" },
  { id: 2, name: "arun", marks: "55" },
  { id: 3, name: "tom", marks: "75" },
  { id: 4, name: "priya", marks: "55" },
];

const highestMarks = students.filter((x) => x.marks >= 60);
console.log(highestMarks);

// ex - 3
// Given an array of products containing name, price, and category, return products belonging to the "Electronics" category.
const products = [
  { id: 1, name: "laptop", price: "45000", category: "Electronics" },
  { id: 2, name: "mobile", price: "50000", category: "Electronics" },
  { id: 3, name: "table", price: "30000", category: "wood" },
  { id: 4, name: "chair", price: "20000", category: "wood" },
  { id: 4, name: "desktop", price: "70000", category: "Electronics" },
];

const electronicsProducts = products.filter(
  (x) => x.category === "Electronics",
);
console.log(electronicsProducts);

// ex - 4
// Given an array of employees containing name, age, and salary, return employees whose salary is above ₹50,000.
const employees = [
  { id: 1, name: "jayanth", age: "25", salary: "27000" },
  { id: 2, name: "arun", age: "30", salary: "55000" },
  { id: 3, name: "priya", age: "26", salary: "43000" },
];

const salary = employees.filter((x) => x > 5000).map((x) => x.name);
console.log(salary);

// ex - 5
// Given an array of numbers [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], return only even numbers.

const nums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

const evenNumbers = nums.filter((x) => x % 2 === 0);
console.log("even numbers: ", evenNumbers);
