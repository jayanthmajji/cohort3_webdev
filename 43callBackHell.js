// callBack hell
// inversion of control
// with the use of callBack is the powerfull way to use the Asynchronous operations
console.log("hello there!");

setTimeout(() => {
  console.log("timer started!");
}, 3000);

// ex - 1
// cart items
// when the multiple nested callbacks are in api calls it falls under the callBack Hell
// and the code starts in vertically and the structure is called the pyramid of doom
// this is unmaintainable and unreadable also.
// and this results in the callBackHell situation.
const cart = ["mobiles", "laptops", "shoes"];

api.createOrder(cart, function () {
  api.proceedToPatment(function () {
    api.showOrderSummary(function () {
      api.updateWallet(function () {});
    });
  });
});

// inversion of control
// when a callback is passed as an aurgument to another function and we really don't know what actually going behind the scenes
// and it is very difficult to maintain and we loose the control of our code.
// this process is called inversion of control.
