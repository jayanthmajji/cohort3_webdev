// some examples on reduce

// ex - 1
// Find the product with the highest price.
const products = [
  { name: "Laptop", price: 50000 },
  { name: "Mobile", price: 20000 },
  { name: "Camera", price: 75000 },
  { name: "Tablet", price: 30000 },
];

const highestPrice = products.reduce((max, curr) => {
  return curr.price > max.price ? curr : max;
});

console.log(highestPrice);

// ex - 2
// Create an object containing two arrays: students who passed (marks greater than or equal to 40) and students who failed.
const students = [
  { name: "John", marks: 80 },
  { name: "Alex", marks: 30 },
  { name: "David", marks: 65 },
  { name: "Sam", marks: 25 },
  { name: "Mike", marks: 45 },
];

const output = students.reduce(
  (acc, curr) => {
    acc[curr.marks >= 40 ? "passed" : "failed"].push(curr.marks);
    return acc;
  },
  { passed: [], failed: [] },
);

console.log(output);

// ex - 3
// Group employees by department and calculate the total salary for each department.
const employees = [
  { name: "John", department: "IT", salary: 40000 },
  { name: "Alex", department: "HR", salary: 30000 },
  { name: "David", department: "IT", salary: 50000 },
  { name: "Sam", department: "HR", salary: 35000 },
  { name: "Mike", department: "Finance", salary: 45000 },
];

const salary = employees.reduce((acc, curr) => {
  acc[curr.department] = (acc[curr.department] || 0) + curr.salary;
  return acc;
}, []);

console.log(salary);

// ex - 4

// Find the numbers that are present in both arrays.

const arr1 = [1, 2, 3, 4, 5, 6];
const arr2 = [3, 4, 5, 6, 7, 8];

const res = arr1.filter((x) => arr2.includes(x));
console.log(res);

// ex - 5
// Calculate the total value of all orders, considering both price and quantity.
const orders = [
  { id: 1, price: 500, quantity: 2 },
  { id: 2, price: 1000, quantity: 3 },
  { id: 3, price: 200, quantity: 5 },
  { id: 4, price: 1500, quantity: 1 },
];

const totalValue = orders.reduce((acc, curr) => {
  return acc + curr.price * curr.quantity;
}, 0);

console.log(totalValue);
