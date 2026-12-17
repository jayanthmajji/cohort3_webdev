// some examples on callStack and Event Loop

// ex - 1
console.log("Start");

setTimeout(() => {
  console.log("Timer");
}, 0);

console.log("End");

// ex - 2
console.log("A");

new Promise((resolve) => {
  console.log("B");
  resolve();
}).then(() => {
  console.log("D");
});

console.log("C");

// ex - 3

console.log("Start");

setTimeout(() => {
  console.log("Timeout");
}, 0);

Promise.resolve().then(() => {
  console.log("Promise");
});

console.log("End");

// ex - 4
console.log("One");

Promise.resolve().then(() => {
  console.log("Two");
});

queueMicrotask(() => {
  console.log("Three");
});

console.log("Four");
