// implementation of promises

const cart = ["shoes", "pants", "shirts"];

// consumer part
const promise = createOrder(cart);
console.log(promise);

// this sequence is called as promise chaining
// this chaining helps us in get rid of callBack hell
// this sequence is more readable and maintainable so we are using promises
// there will be only once reject and resolve in the promise.
// the catch are used to handle the erros in the promise , as the callback function is attached to the promise and then it handle the errors.
createOrder(cart)
  .then((orderId) => {
    console.log("order: ", orderId);
    return orderId;
  })
  .then((orderId) => {
    return paymentGateway(orderId);
  })
  .then((paymentInfo) => {
    console.log(paymentInfo);
  })
  .catch((err) => {
    console.log(err.message);
  });

// producer part
function createOrder(cart) {
  const pr = new Promise((resolve, reject) => {
    if (!validateCart(cart)) {
      const err = new Error("cart is not valid!");
      reject(err);
    }
    const orderId = "2468";
    if (orderId) {
      setTimeout(() => {
        resolve(orderId);
      }, 3000);
    }
  });
  return pr;
}

function paymentGateway(orderId) {
  return new Promise((resolve, reject) => {
    if (orderId) {
      resolve("Payment successful!");
    } else {
      reject(new Error("Payment failed!"));
    }
  });
}

function validateCart(cart) {
  return true;
}
