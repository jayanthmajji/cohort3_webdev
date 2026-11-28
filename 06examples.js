let value = 100;

function test() {
  console.log(value);
  let value = 200;
}

// test();

function createCounter() {
  let count = 0;
  return () => ++count;
}

const first = createCounter();
const second = createCounter();

console.log(first());
console.log(second());
console.log(first());

let x = 10;

function test(x) {
  console.log(x);
}

test(50);
console.log(x);

const functions = [];

for (let i = 0; i < 3; i++) {
  functions.push(() => i);
}

console.log(functions[0]());
console.log(functions[1]());
console.log(functions[2]());

function ab() {
  cd();
  function cd() {
    console.log(s);
  }
}

ab();
var s = 13;
