// example - 1

function Greet() {
  var name = "jayanth";
  function greet2() {
    console.log("Hello " + name + " how are you doing!!");
  }
  greet2();
}

Greet();

// example - 2
// it still forms the closure under the nested functions.
function a() {
  var x = 2;
  function b() {
    var y = 5;
    function c() {
      console.log(x, y);
    }
    c();
  }
  b();
}

a();
