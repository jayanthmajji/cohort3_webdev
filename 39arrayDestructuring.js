// array destructuring
// to extract the values and keep them inside another variables

// ex - 1

const numbers = [2, 5, 6, 7];
const [first, second, third, fourth] = numbers;
console.log(first);
console.log(second);
console.log(third);
console.log(fourth);

// ex - 2
// skipping elements

const cars = ["BWM", "Maruthi", "Benz", "RangeRover"];
const [first2, , third2, fourth2] = cars;
console.log(first2);
console.log(third2);
console.log(fourth2);

// default values
// what if the array doesn't contain the value
// we can have some default value for undefined , but not null
// The default is used when the value is undefined, not when it is null.

const nums = [1, 3, 4];
const [a, c, d, b = 2] = nums;
console.log(b);

// examples on destructuring

// ex - 1
// Create an array containing your name, age, and city. Extract all three into separate variables.

const userInfo = ["jayanth", 25, "hyderabad"];

const [name, age, city] = userInfo;
console.log(name);
console.log(age);
console.log(city);

// ex - 2
// Given [100, 200, 300, 400, 500], extract only the first, third, and fifth values.

const arr = [100, 200, 300, 400, 500];

const [one, , three, , five] = arr;
console.log(one);
console.log(three);
console.log(five);

// ex - 3
// Given [10, 20], extract three variables and assign 50 as the default value for the third.

const values = [10, 20];

const [x, y, z = 50] = values;
console.log(x);
console.log(y);
console.log(z);

// ex - 4
// Swap the values of two variables without using a temporary variable.

let p = 5;
let q = 10;

[p, q] = [q, p];

console.log(p);
console.log(q);

// ex - 5
// Create a function that returns an array containing a product name, price, and category. Destructure the returned values.

const elements = () => {
  return ["laptop", 75000, "Electronics"];
};

const [name2, price, category] = elements();
console.log(name2);
console.log(price);
console.log(category);
