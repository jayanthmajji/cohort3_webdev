// promises :
// promises are used to handle the aysnchronous functions
// the three states of the promises - pending , (fulfilled) and rejected
// promises objecta are immutable
// A promise is an obejct which represents the eventual completion on failure of an aysnchronous operation.

// ex
const GITHUB_API = "https://api.github.com/users/jayanthmajji";
const userId = fetch(GITHUB_API);
console.log(userId);

userId.then((data) => {
  console.log(data);
});

// ex - 1
// here after the promise is defined and stored in an object , and then the callback function is attached into the promise object.
const products = ["mobile", "toys", "laptop"];

addToCart(products, (orderId) => {
  proceedToPayment(orderId);
});

const promise = addToCart(products);
promise.then((orderId) => {
  proceedToPayment(orderId);
});

// another way
// this sequence of the chaining is called promise chaining
// now this is in the meaning full chaining fashion
addToCart(products)
  .then((orderId) => {
    proceedToPayment(orderId);
  })
  .then((paymentInfo) => {
    showOrderSummary(paymentInfo);
  })
  .then((paymentInfo) => {
    updateWallet(paymentInfo);
  });
