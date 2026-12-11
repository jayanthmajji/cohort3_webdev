// ex -1
function calculate(a = b, b = 10) {
  return a + b;
}

//console.log(calculate());
// ans- undefined

// ex -2
let count = 10;

function update(count) {
  count += 5;
  return count;
}

console.log(update(3));
console.log(count);
// ans - 8, 10

// ex - 3
function example() {
  if (true) {
    var message = "Hello";
  }

  console.log(message);
}

example();
// ans - hello

// ex - 4
const user = {
  name: "Jayanth",
  age: 25,
};

user.age = 26;

console.log(user.age);
// ans - 26

// ex - 5
let value = "Global";

function first() {
  let value = "First";

  return function second() {
    console.log(value);
  };
}

function third(callback) {
  let value = "Third";
  callback();
}

third(first());
// first

// ex - 6
const callbacks = [];

for (let i = 1; i <= 3; i++) {
  callbacks.push(() => {
    console.log(i * 2);
  });
}

callbacks[2]();
callbacks[0]();
// ans - 6,2

// ex - 7
//console.log(greet());

var greet = function () {
  return "Hello";
};
// ans - typeError

// ex - 8
let x = 5;

{
  let x = 10;

  {
    let x = 15;
    console.log(x);
  }

  console.log(x);
}

console.log(x);
// ans - 15,10,5

// ex - 9

function createTimers() {
  let value = 1;

  setTimeout(() => {
    console.log(value);
  }, 100);

  value = 2;

  setTimeout(() => {
    console.log(value);
  }, 0);
}

//createTimers();
// ans - 2,2

//  ex - 10
function counter() {
  let number = 0;

  return {
    increment() {
      number++;
    },
    display() {
      console.log(number);
    },
  };
}

//const result = counter();

// result.increment();
// result.increment();
// result.display();
// ans - 2

// ex - 11

let price = 100;
price = 200;

console.log(price);

// ans - 200

// ex - 12
// let result = 10;

// switch (result) {
//   case 10:
//     let message = "Ten";
//     console.log(message);
//     break;

//   case 20:
//     let message = "Twenty";
//     console.log(message);
//     break;
// }
// syntax error as we can't re-declare the let variable.

// ex - 13
function run() {
  let status = "Started";

  setTimeout(() => {
    console.log(status);
  }, 0);

  status = "Completed";
}

run();
// ans - completed

// ex - 14
let error = "Outer";

try {
  throw "Inner";
} catch (error) {
  console.log(error);
}

console.log(error);

// ans - inner , outer

// ex - 15

function createTasks() {
  let task = 1;

  const first = () => {
    console.log(task);
  };

  const second = () => {
    task += 10;
  };

  setTimeout(first, 0);
  setTimeout(second, 0);
  setTimeout(first, 0);
}

createTasks();

// ans - 1,11
