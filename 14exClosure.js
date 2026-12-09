// ex - 1
// closure
function outer() {
  var x = 12;
  function inner() {
    console.log(x);
  }
  inner();
}

//outer();

// ex - 2
function outer() {
  var x = 8;
  function inner() {
    console.log(x);
  }
  return inner;
}
var name = outer();
console.log(name);
//name();

// variables in closure
// ex- 3
// it also still forms closure if we add the parameter on the outer function.
// it also forms closure in all variables like var , let and const

function a(y) {
  var z = 4;
  function b() {
    var x = 15;
    function c() {
      console.log(x, y, z);
    }
    c();
  }
  return b;
}

var p = a(7);
p();

// data hiding using closure
// we can access only through only the functions.
function counter() {
  let count = 0;
  function increaseCounter() {
    count++;
    console.log(count + 1);
  }
  return increaseCounter;
}

var c = counter();
c();
c();
c();
