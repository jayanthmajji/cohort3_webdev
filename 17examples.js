// ex -1

function test() {
  console.log(a);

  var a = 20;
}

//test();

// ex - 2
var x = 10;

function test() {
  let x = 20;

  console.log(x);
}

test();

console.log(x);

// ex - 3

//let a = 1;

{
  let a = 2;

  {
    let a = 3;

    console.log(a);
  }

  console.log(a);
}

//console.log(a);

// ex- 4

function outer() {
  let x = 10;

  function inner() {
    let y = 20;

    console.log(x + y);
  }

  inner();
}

outer();

// ex - 5

let a = 1;

function show() {
  console.log(a);

  let a = 2;
}

// show();

// ex - 6

console.log(x);

var x = 1;

function x() {}

console.log(typeof x);

// ex - 7

console.log("Start");

setTimeout(() => console.log("Timer"), 0);

console.log("End");

// ex - 8

for (var i = 0; i < 10; i++) {
  setTimeout(() => {
    console.log(i);
  }, 1000);
}

// ex - 9

for (let i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 0);
}
