// Higher order functins
// A function which takes another function as an argument or which returns another function.

// A callBack function is a function when passed as an aurgument to another function.
//ex - 1

function a() {
  console.log("this function calls a");
}

function b(callback) {
  callback();
}
b(a);
