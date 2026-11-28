// scope
// where we can access a specific variable or a function inside the code is called as a scope.
// scope depends on the lexical environment.
// lexical scope - it means the lexical memory along with it's local space.
// basic examples of how scope is initialised and works

function x() {
  console.log(b);
}
var b = 12;
x();

// note
// here in the first example is tells us where we can access the scope and what is the scope of variable b.
// and also tells that is the variable inside the scope.

// example-2
// we are having a nested functions here where we are accessing the variable greet which is declared out of the local scope .
function name() {
  insidename();
  function insidename() {
    console.log(greet);
  }
}

var greet = "hey there!!";
name();

// example -3
// in this case we are trying to access the variable c which is not defined in the scope and which is also outside the function invocation.

function a() {
  var c = 13;
  function b() {}
  b();
}

a();
console.log(c);

// example -4
// basic funtion how the scope of the variable allows to access the variable .
// ways to see a scope -- where to access the variable and is the variable inside the scope of the function.
function add() {
  console.log(result);
}

var result = "new";
add();
