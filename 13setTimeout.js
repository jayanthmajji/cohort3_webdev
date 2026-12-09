// setTimeout
// basic setTimeout example.
function a() {
  var x = 13;
  setTimeout(() => {
    console.log(x);
  }, 3000);
}

a();

// ex - 2
function b() {
  var y = 11;
  setTimeout(() => {
    console.log(y);
  }, 2000);
  console.log("hello there!");
}

b();

// ex- 3
// print the numbers after every one second.
// in case of var , when this loop runs the value of i becomes 6 and every time the new value points to
// the reference of the same value i , so we are getting 6 printed out here.
function c() {
  for (var i = 0; i <= 5; i++) {
    setTimeout(() => {
      console.log(i);
    }, i * 1000);
  }
}

c();

// fix for the above example.
// use let instead of var , as let is block scoped and every time when the loops runs it points to a
// new value instead of the same value reference , so now we are able to print the numbers after every second.
// the main reason is let is a block scope and it create a new reference of the variable everytime compared to the var.

// ex - 4

// now it works in case of var because we have created a closure and now the reference of the variable x which points out the new value for every time when the loops runs.
function d() {
  for (var x = 0; x <= 5; x++) {
    function closer(x) {
      setTimeout(() => {
        console.log(x);
      }, x * 1000);
    }
    closer(x);
  }
}

d();
