// Trsut issues with setTimeout
// setTimeout sometimes doesn't wait for the timer to get runed in some cases.
// java Script is a synchronous single threaded language as it has only one callStack and one heapMemory

console.log("start");
setTimeout(() => {
  console.log("timer is called");
}, 3000);
console.log("end");
console.log("end");
console.log("end");
console.log("end");
console.log("end");
var sum = 0;
for (var i = 1; i < 5; i++) {
  sum += i;
}
console.log(sum);
