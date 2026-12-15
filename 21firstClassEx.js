// Assign a function to a variable.
// first class citizen is like the same as the fisrt class functions , the ability to use functions as values
// assigning a variable to a function
// returning a function from another function
// passing functions as the aurguments

var a = function () {
  return "this is a function calling a!";
};
console.log(a());

// ex - 2

let c = () => {
  console.log("c is called here!");
};
c();

// Pass a function as an argument to another function.

function outer() {
  var x = 10;
  console.log(x);
}

function inner(nums) {
  nums();
}

inner(outer);

// ex - 2

let myfunction = () => {
  console.log("my function is called here!");
};

let myfunction2 = (output) => {
  output();
};

myfunction2(myfunction);

// ex - 3

function handleClick() {
  console.log("Button clicked!");
}

//button.addEventListener("click", handleClick);

// Return a function from another function.

function greet() {
  return function message() {
    console.log("hello there!");
  };
}

var message = greet();
//message();

// ex - 2

function sum(a, b) {
  return function () {
    console.log(a + b);
  };
}

//var result = sum(4, 5);
//result();

// ex - 3

const numbers = [1, 2, 3, 4];

function square(number) {
  return number * number;
}

const result = numbers.map(square);

console.log(result);

// ex - 4

function execute(callback) {
  return callback(10);
}

const result2 = execute(function (number) {
  return number * 2;
});

console.log(result2);

// ex - 5

function greet() {
  console.log("Hello");
}

function execute(callback) {
  console.log("Start");
  callback();
  console.log("End");
}

execute(greet());
