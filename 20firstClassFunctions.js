// function statement
// where the normal function keyword with a name is declared.
function a() {
  console.log("this function calls a");
}
a();

// function expression.
// where we declare function with a variable by assigning to it.

var x = function () {
  console.log("this function calls x");
};
x();

// the main difference b/w them is hositing.

// function declaration.
// function declaration and function statement both are the same.

function b() {
  console.log("this function calls b");
}
b();

// anonymous functions
// functions statement with no name is known as the anonymous functions.

// function (){
//     console.log("empty function");

// }

// we can use them as values by adding the variables to it.

var c = function () {
  console.log("empty function");
};
c();

// named function expression
// it is same as the function expression with adding the name to the function.
var name = function newFunction() {
  console.log(newFunction);
};

name();

// parameters
// these are the values or the identfiers which are listed in the function defination.
// these get the values once the aurguments pass the values when calling the function

// aurguments
// these are the actual values which are passed when calling the function

// ex
// here x and y are the parameters which are listed in the function defination
// the values 4 and 5 are the aurguments which are passed to a function by calling it.
function add(x, y) {
  console.log(x + y);
}

add(4, 5);

// First Class Functions

// the ability to use the functions as the values is known as first class functions.

var m = function xyz() {
  console.log(xyz);
};

m();

// we can pass the function as an aurgument

function name3() {
  return "hello there!";
}

function aurg(callback) {
  return callback;
}

console.log(name3(aurg()));

// ex -1
// note - here greet is taking the reference of the function and then exucutes it.
const sayHello = function () {
  return "Hello!";
};

const greet = sayHello;

console.log(greet());

// ans - hello

// ex- 2
function add(a, b) {
  return a + b;
}

function calculate(callback) {
  console.log(callback(10, 20));
}

calculate(add);

// ex - 3

function multiplier(factor) {
  return function (number) {
    return number * factor;
  };
}

const double = multiplier(2);
const triple = multiplier(3);

console.log(double(5));
console.log(triple(5));

// ex - 4

const tasks = [
  function () {
    return "Login";
  },
  function () {
    return "Logout";
  },
  function () {
    return "Register";
  },
];

console.log(tasks[0]());
console.log(tasks[2]());

// ex - 5
const calculator = {
  add: (a, b) => a + b,
  subtract: (a, b) => a - b,
  multiply: (a, b) => a * b,
};

console.log(calculator.add(10, 5));
console.log(calculator.subtract(10, 5));
console.log(calculator.multiply(10, 5));

// ex -6
function car() {
  return function newCar() {
    console.log("this is newcar!");
  };
}

var newCar = car();
newCar();
