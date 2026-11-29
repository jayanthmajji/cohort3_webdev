// ex-1
var a = 100;

function first() {
  var a = 200;

  function second() {
    console.log(a);
  }

  second();
}

first();
console.log(a);

//ex - 2

let x = 10;

function test() {
  console.log(typeof x);
  let x = 20;
}

// test();

// ex- 3
function test() {
  console.log(a);

  if (false) {
    var a = 50;
  }
  console.log(a);
}
test();

// ex - 4

// let a = 10;

// function outer() {
//   let b = 20;

//   function inner() {
//     let c = 30;
//     console.log(a + b + c);
//   }

// //   inner();
// }
// outer();

// ex - 5

function test() {
  var functions = [];

  for (var i = 0; i < 3; i++) {
    functions.push(function () {
      console.log(i);
    });
  }

  functions[0]();
  functions[1]();
  functions[2]();
}
// test();

// ex- 6

function test() {
  let functions = [];

  for (let i = 0; i < 3; i++) {
    functions.push(() => console.log(i));
  }

  functions[0]();
  functions[1]();
  functions[2]();
}
test();

//ex - 7

console.log(foo);
console.log(bar);

var foo = 10;
function bar() {
  return 20;
}

console.log(foo);
console.log(typeof bar);

// ex - 8

let m = 10;

function print() {
  console.log(m);
}

function run() {
  let m = 50;
  print();
}

run();

// ex- 9

let s = 1;

{
  let s = 2;
  {
    let s = 3;
    console.log(s);
  }
  console.log(s);
}
console.log(s);

// ex- 10

function outer() {
  let count = 10;

  function first() {
    count += 5;
  }

  function second() {
    console.log(count);
  }

  first();
  second();
}
outer();
