// when a javaScript program runs then the execution context is created and then pushed into the call stack.
// ex - 1

function a() {
  console.log("a is called!");
}
//a();
//console.log("the end!");

function greet() {
  console.log("hello there!");
}
setTimeout(() => {
  console.log("timer!");
}, 1000);
function message() {
  console.log("Thanks for the end!");
}

// ex - 2

console.log("start");

setTimeout(() => {
  console.log("timer function");
}, 3000);

fetch("https://api/netflix.com").then(() => {
  console.log("welcome to Netflix");
});

console.log("end");
