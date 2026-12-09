// GarbageCollector is a mechanism which clears the unwanted memory.
// some of the modern javascript and V8 engine uses the smart garbage collection.

function a() {
  var x = 14;
  y = 10; // here the variable y is smartly garbage collected.
  function b() {
    console.log(x);
  }
  b();
}

a();
