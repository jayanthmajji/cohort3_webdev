// ex - 1
function test(a) {
  console.log(a);

  var a = 50;

  console.log(a);
}

test();

// ans - undefided , 50

// ex - 2
// let value = 10;

// {
//   console.log(value);
//   let value = 20;
// }

// ans - reference error in case of let and const also

// ex- 3

console.log(typeof user);

var user = "Jayanth";

function user() {
  return "Developer";
}

console.log(typeof user);
// ans - function , string

// ex - 4
//const [first = second, second = 100] = [];

//console.log(first, second);

// ans - reference error as can't access  the second

// ex- 5
let score = 100;

function calculate() {
  let score = 50;

  function display() {
    console.log(score);
  }

  return display;
}

const result = calculate();

score = 200;

result();

// ans - 50

// ex- 6
var x = 10;

function example() {
  if (true) {
    let x = 20;
    console.log(x);
  }

  console.log(x);
}

example();
console.log(x);
// ans - 20,10,10

// ex- 7

function outer() {
  let message = "Hello";

  return function inner() {
    let message = "Welcome";

    return function final() {
      console.log(message);
    };
  };
}

//outer()()();

// ans - welcome

// ex - 8
function createCounter() {
  let count = 0;

  return {
    increment: () => ++count,
    decrement: () => --count,
    getValue: () => count,
  };
}

const counter1 = createCounter();

console.log(counter1.increment());
console.log(counter1.increment());
console.log(counter1.decrement());

console.log(counter1.getValue());

// ans - 1 , 2 , 1, 1

// ex -9
function createFunctions() {
  let result = [];

  for (var i = 0; i < 3; i++) {
    result.push(function () {
      return i;
    });
  }

  return result;
}

const functions = createFunctions();

console.log(functions[0](), functions[1](), functions[2]());

// ex - 10
let nums = [1, 2, 3, 4, 5];
let sum = 0;

for (let i = 0; i < nums.length; i++) {
  sum += nums[i];
}

console.log(sum);

// ex - 11

let arr = [];
let sum2 = 0;

for (let i = 0; i < 5; i++) {
  arr.push(i);
  sum2 += arr[i];
}

console.log(arr);
console.log(sum2);

// ex - 12

function outer() {
  let value = 10;

  return function inner() {
    value += 5;
    console.log(value);
  };
}

const first = outer();

first();
first();

const second = outer();

second();

// ex - 15
console.log("A");

setTimeout(() => {
  console.log("B");
}, 0);

Promise.resolve().then(() => {
  console.log("C");
});

console.log("D");
// ans - a , d , c , b

// ex - 16

let number = 1;

setTimeout(() => {
  console.log(number);

  number = 10;
}, 0);

setTimeout(() => {
  console.log(number);
}, 0);

number = 5;
// ans - 5 , 10
