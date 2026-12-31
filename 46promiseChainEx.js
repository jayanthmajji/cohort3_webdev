// create a promise chain by declaring the promise
// the api's are
// createOrder
// proceedToPayment
// showOrderSummary
// UpdateWallet

const cart = ["shoes", "toys", "mobile", "shirts", "pants"];

const promise = createOrder(cart);

// promise chain
createOrder(cart)
  .then((orderId) => {
    console.log("orderId: ", orderId);
    return proceedToPayment(orderId);
  })
  .then((paymentInfo) => {
    return showOrderSummary(paymentInfo);
  })
  .then((summary) => {
    return updateWallet(summary);
  })
  .then((walletResult) => {
    console.log(walletResult);
  })
  .catch((err) => {
    console.log(err.message);
  });

// toCreateTheOrder
function createOrder(cart) {
  return new Promise((resolve, reject) => {
    if (!validateCart(cart)) {
      const err = new Error("cart is not valid!");
      reject(err);
    }
    const orderId = "12345";
    if (orderId) {
      resolve(orderId);
    }
  });
}

// proceedToPayment
function proceedToPayment(orderId) {
  return new Promise((resolve, reject) => {
    if (!orderId) {
      const err = new Error("Payment failed!");
      reject(err);
    } else {
      resolve({
        orderId,
        paymentStatus: "Successful",
        amount: 25000,
      });
    }
  });
}
// to showOrderSummary
function showOrderSummary(paymentInfo) {
  return new Promise((resolve, reject) => {
    if (!paymentInfo || paymentInfo.paymentStatus !== "Successful") {
      const err = new Error("Payment is not Successful!");
      reject(err);
    } else {
      resolve({
        orderId: paymentInfo.orderId,
        paymentStatus: paymentInfo.paymentStatus,
        amount: paymentInfo.amount,
        OrderSummaryStatus: "Confirmed!!!",
      });
    }
  });
}

// update the wallet
function updateWallet(summary) {
  return new Promise((resolve, reject) => {
    if (summary || summary.OrderSummaryStatus !== "confirmed") {
      reject(new Error("You can't update the wallet!"));
      return;
    } else {
      resolve(
        `wallet updated : ${summary.amount} detucted for order ${summary.orderId}`,
      );
    }
  });
}

// validate the cart

function validateCart(cart) {
  return true;
}
