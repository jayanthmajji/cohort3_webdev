// callBack function
// A callBack function is when a function passed as an aurgument to another function

function a() {
  console.log("this function calls a");
}

function b(callback) {
  callback();
}

b(a);

// ex - 2
// this setTimeout takes a callback and stores it some where in the memory and then executes the code.

setTimeout(() => {
  console.log("timer has started!");
}, 3000);

function x(y) {
  console.log("this calls x");
  y();
}

x(function y() {
  console.log("this calls y");
});

// closure with Event listeners

function eventListeners() {
  let count = 0;
  document.getElementById("btn").addEventListener("click", () => {
    console.log("user has signed in", count++);
  });
}

eventListeners();

// if we remove the closures and then the memory space will be ocupied and clean up by Garbage collector.
