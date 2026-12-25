// final practice examples on reduce

// ex -1
// Given an array [10, 20, 30, 40, 50], calculate the total sum.

const array = [10, 20, 30, 40, 50];

const sum = array.reduce((sum, curr) => {
  sum += curr;
  return sum;
}, 0);

console.log(sum);

// ex - 2
// Given an array of shopping cart items, calculate the total cart price.
const cart = [
  { name: "Laptop", price: 50000, quantity: 1 },
  { name: "Mouse", price: 500, quantity: 2 },
  { name: "Keyboard", price: 1500, quantity: 1 },
];

const totalPrice = cart.reduce((sum, curr) => {
  sum += curr.price * curr.quantity;
  return sum;
}, 0);
console.log(totalPrice);

// ex - 3
// Given an array [15, 45, 8, 90, 32, 67], find the maximum number.

const arr = [15, 45, 8, 90, 32, 67, 90, 67];

const maxValue = arr.reduce((max, curr) => {
  return curr > max ? curr : max;
}, 0);

console.log(maxValue);

// ex - 4
//Given an array ["apple", "banana", "apple", "orange", "banana", "apple"], count how many times each fruit appear
const fruits = ["apple", "banana", "apple", "orange", "banana", "apple"];

const count = fruits.reduce((acc, curr) => {
  acc[curr] = (acc[curr] || 0) + 1;
  return acc;
}, {});
console.log(count);

// ex - 5
// Given an array of student marks [80, 75, 90, 85, 70], calculate the average marks.

// avg = totalmarks / no.of students

const students = [80, 75, 90, 85, 70];

const totalMarks = students.reduce((acc, curr) => {
  acc += curr;
  return acc;
}, 0);

const averageMarks = totalMarks / students.length;
console.log(averageMarks);

// ex - 6
// Given the following products, return the names of products priced below ₹2,000.
const products = [
  { id: 1, name: "Laptop", price: 50000 },
  { id: 2, name: "Mouse", price: 500 },
  { id: 3, name: "Keyboard", price: 1500 },
  { id: 4, name: "Monitor", price: 12000 },
  { id: 5, name: "Headphones", price: 1800 },
];

const pricedProducts = products.filter((x) => x.price < 2000);
console.log(pricedProducts);

// ex - 7
// Given an array of employees, return the names of employees whose salary is above ₹40,000, converting each returned name into uppercase.
const employees = [
  { id: 1, name: "jayanth", age: "25", salary: "27000" },
  { id: 2, name: "arun", age: "30", salary: "55000" },
  { id: 3, name: "priya", age: "26", salary: "43000" },
  { id: 4, name: "vartika", age: "25", salary: "30000" },
  { id: 5, name: "vaibhav", age: "24", salary: "60000" },
];

const salary = employees
  .filter((x) => Number(x.salary > 40000))
  .map((x) => x.name.toUpperCase());
console.log(salary);

// ex - 8
// Given an array of users containing name, age, and isActive, return the names of users who are active and older than 21.
const users = [
  { id: 1, name: "jayanth", age: "25", status: "isActive" },
  { id: 2, name: "arun", age: "18", status: "inActive" },
  { id: 3, name: "priya", age: "19", status: "inActive" },
  { id: 4, name: "vartika", age: "25", status: "isActive" },
  { id: 5, name: "vaibhav", age: "24", status: "isActive" },
];

const userNames = users
  .filter((x) => x.status === "isActive" && x.age >= 21)
  .map((x) => x.name);
console.log(userNames);

// ex - 9
// Given an array of shopping cart items, calculate the total price only for items whose quantity is greater than 1.
const cart2 = [
  { name: "Laptop", price: 50000, quantity: 1 },
  { name: "Mouse", price: 500, quantity: 2 },
  { name: "Keyboard", price: 1500, quantity: 3 },
];

const calculatePrice = cart2
  .filter((x) => x.quantity > 1)
  .reduce((acc, curr) => {
    acc += curr.price * curr.quantity;
    return acc;
  }, 0);

console.log(calculatePrice);

// ex - 10
// 20. Given an array of products containing name, category, price, and rating, return the names of products belonging to the "Electronics" category with a rating above 4.
const products2 = [
  { name: "Laptop", category: "Electronics", price: 50000, rating: 4.5 },
  { name: "Chair", category: "Furniture", price: 8000, rating: 4.7 },
  { name: "Headphones", category: "Electronics", price: 3000, rating: 4.2 },
  { name: "Desk Lamp", category: "Furniture", price: 1200, rating: 3.9 },
  { name: "Mobile", category: "Electronics", price: 25000, rating: 3.8 },
];

const productsRating = products2
  .filter((x) => x.category === "Electronics" && x.rating > 4)
  .map((x) => x.name);
console.log(productsRating);
