// assigning a function to a variable

let a = function () {
  console.log("calling function a");
};
a();

// passing the function as aurguments.

function greet() {
  console.log("this is greet message!");
}

function name(callback) {
  callback();
}

name(greet);

// returning a function from another functions

function add(x, y) {
  return function output() {
    console.log(x + y);
  };
}

var res = add(4, 6);
res();

// ex - 1
function greet() {
  return "Hi";
}
const x = greet;
console.log(x());

// ex - 2
function test(fn) {
  return fn;
}
function greet() {
  return "Hello";
}
//console.log(test(greet)());
greet(test());

// ex - 3

function execute(fn) {
  console.log(fn);
}
function greet() {
  return "Hi";
}
execute(greet());

// ex - 4
function outer() {
  return function value() {
    console.log(5);
  };
}
var result = outer();
result();

// console.log(typeof result);

// ex - 5

const arr = [1, 2, 3];
function double(n) {
  return n * 2;
}
console.log(arr.map(double));

// ex - 6

function create() {
  let x = 10;
  return function () {
    return x;
  };
}
const fn = create();
console.log(fn());

//ex - 7
function run(fn) {
  return fn(3);
}
console.log(run((x) => x + 7));

// ex - 8

const fn2 = () => 100;
const value = fn2;
console.log(value === fn2);

// ex - 9
function process(callback) {
  return callback();
}

//ex - 10

function greet2() {
  console.log("Hello");
}
function execute(fn3 = greet2) {
  fn3();
}
execute();
