// closure
// function along with it's lexical scope which forms a closure.

function a() {
  let x = 20;
  function b() {
    console.log(x);
  }
  b();
}

a();

// example - 1
function x() {
  var c = 11;
  function y() {
    console.log(c);
  }
  return y;
}

var z = x();
z();

// example - 2

function greet() {
  var name = "jayanth";
  function greet2() {
    console.log(name);
  }
  name = "kumar";
  return greet2;
}

var message = greet();
message();
